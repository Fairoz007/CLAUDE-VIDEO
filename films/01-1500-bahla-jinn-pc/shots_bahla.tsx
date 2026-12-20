// Bahla, part 1: shot types. Each type is drawn once and dressed per beat with options; every shot moves its camera,
// every figure acts, and the thing the voice names fills the frame.
import React from 'react';
import { E, clamp, kfPose, noise, ramp, rnd, frac } from '../engine/core';
import { Shot, cue, useShot } from '../engine/time';
import { Glow, L, Scene, Wash, Cam } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sky, SkyKey, Grass } from '../engine/nature';
import { Ground, Lantern, OilLamp, Wall, Window, Pot } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, walk, nod } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Rocks, Fort, Fire } from './gulfkit';
import { BC, BahlaFort, Book, Camel, Camp, Carpet, Cup, Dallah, Falaj, FalajSection, Hills, Jar, Kiln, MudWall, OMAP, OmanMap, Pin, Ram, Sidr, Stall, Sundial, WindLines, Wheel, hillY, villager, LN } from './bahlakit';

export type O = { n: number; v?: number; [k: string]: any };
type K = React.FC<{ start: number; end: number; o: O }>;
const reg: Record<string, K> = {};
/** make a Shot from a type and its options */
export const S = (kind: string, o: O): Shot => { const Kd = reg[kind]; const C: Shot = (p) => <Kd {...p} o={o} />; (C as any).displayName = `${kind}${o.n}`; return C; };

// ---------- helpers ----------
/** a cue that never throws: the word's time if found, else the part's start + d */
const cw = (n: number, w?: string, d = 0.4) => { if (!w) return NaN; try { return cue(n, w); } catch { return NaN; } };
const at0 = (at: (s: number) => number, n: number, w?: string, fb = 8) => { const t = cw(n, w); return isNaN(t) ? fb : at(t); };
/** camera move by variant: 0 push in, 1 pull out, 2 pan right, 3 pan left, 4 rise, 5 drift down */
const move = (f: number, len: number, b: Cam, v = 0, k = 1): Cam => {
  const z = 0.82, d = b.w * 0.12 * k;
  const A: Cam[] = [
    [b, { ...b, w: b.w * z, h: b.h * z, y: b.y + b.h * 0.03 }],
    [{ ...b, w: b.w * z, h: b.h * z }, b],
    [{ ...b, x: b.x - d }, { ...b, x: b.x + d }],
    [{ ...b, x: b.x + d }, { ...b, x: b.x - d }],
    [{ ...b, y: b.y + b.h * 0.1 }, { ...b, y: b.y - b.h * 0.06, w: b.w * 0.92, h: b.h * 0.92 }],
    [{ ...b, y: b.y - b.h * 0.08 }, { ...b, y: b.y + b.h * 0.04, w: b.w * 0.94, h: b.h * 0.94 }],
  ][v % 6] as unknown as Cam[];
  return camAt(f, [[0, A[0]], [len + 6, A[1], E.soft]]);
};
const SZ: Record<string, number> = { wide: 1, med: 0.62, close: 0.38 };
const box = (x: number, y: number, size = 'wide', base = 2000): Cam => ({ x, y, w: base * (SZ[size] ?? 1), h: base * (SZ[size] ?? 1) * 0.5625 });
/** text overlays common to every type */
const Words: React.FC<{ o: O; at: (s: number) => number }> = ({ o, at }) => (
  <>
    {o.big && <Big text={o.big} sub={o.bigSub} count={o.count} suffix={o.suffix} at={at0(at, o.n, o.bigW, 6)} x={o.bigX} y={o.bigY ?? 0.12} />}
    {o.tag && <Tag text={o.tag} at={at0(at, o.n, o.tagW, 8)} x={o.tagX ?? 0.5} y={o.tagY ?? 0.2} />}
    {o.tag2 && <Tag text={o.tag2} at={at0(at, o.n, o.tag2W, 14)} x={o.tag2X ?? 0.5} y={o.tag2Y ?? 0.3} />}
    {o.name && <NameCard name={o.name} sub={o.nameSub} at={at0(at, o.n, o.nameW, 6)} x={o.nameX ?? 0.72} y={o.nameY ?? 0.12} />}
    {o.stamp && <Stamp text={o.stamp} at={at0(at, o.n, o.stampW, 10)} x={o.stampX ?? 0.7} y={o.stampY ?? 0.3} rot={o.stampRot ?? -8} />}
  </>
);
const SKYS: Record<string, SkyKey> = { night: 'night', dusk: 'dusk', dawn: 'dawn', day: 'noon', gold: 'gold', peach: 'peach', morning: 'morning', clear: 'clear' };
const isNight = (t?: string) => t === 'night';
const NIGHT_RIM = '#8FB8FF', GOLD_RIM = '#FFE0A0';

/** a walking villager with a phase, at ground level */
const Walker: React.FC<{ f: number; look: any; x: number; y: number; s?: number; dir?: number; cps?: number; phase?: number; emo?: string; rim?: string; carry?: boolean }> = ({ f, look, x, y, s = 1, dir = 1, cps = 0.9, phase = 0, emo = 'neutral', rim, carry }) => {
  const w = walk(f, { cps, dir, phase, stride: 80 });
  const pose = carry ? { ...w.pose, ...EMO[emo], lhx: -40, lhy: -470, rhx: 40, rhy: -470 } : { ...w.pose, ...EMO[emo] };
  return <Puppet look={look} pose={pose} x={x + w.dx} y={y} s={s} frame={f} rim={rim}
    holdL={carry ? <g transform="translate(40,-520)"><ellipse cx={0} cy={0} rx={70} ry={30} fill="#9C6B40" stroke={LN} strokeWidth={4} /><ellipse cx={0} cy={-12} rx={60} ry={18} fill="#C9965E" /></g> : undefined} />;
};

// ===================== 1. WALL over the hills =====================
reg.wall = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const t = o.time ?? 'day', night = isNight(t), sky = SKYS[t];
  const rise = o.rise ? ramp(f, 4, len - 4, E.inOut) : o.riseTo ?? 1;
  const size = o.size ?? 'wide';
  const cam = move(f, len, box(o.cx ?? 0, o.cy ?? (size === 'close' ? -200 : -330), size, 2400), o.v ?? o.n, 1);
  const rim = night ? NIGHT_RIM : GOLD_RIM;
  return (
    <Scene cam={cam} vignette={night ? 0.55 : 0.25}>
      <Sky k={sky} horizon={-260} sun={night ? null : [700, -700, 70]} moon={night && o.moon !== false ? [-600, -720] : null} stars={night} />
      {!night && <Clouds k={sky} y={-900} n={5} speed={10} />}
      <L p={0.25}><Rocks y={-260} h={460} color={night ? '#4A3A5A' : '#A86B45'} seed={o.seed ?? 4} /></L>
      <L p={0.5}><Hills y={-180} seed={2} amp={70} color={night ? '#5A4A5E' : '#C49A68'} />{[-900, -500, 300, 800].map((x, i) => <Palm key={i} x={x} y={-150 + hillY(x, 2, 70)} s={0.55} seed={i} dark={night ? '#1A2A2A' : undefined} />)}</L>
      <L p={0.8}><MudWall y={0} seed={1} amp={95} h={170} rise={rise} layers={o.layers ? ramp(f, 6, 30) : 0} dark={night ? 0.55 : 0} gates={o.gates} /></L>
      <L>
        <Hills y={140} seed={5} amp={40} color={night ? '#3A3048' : '#B08050'} />
        {o.who === 'guard' && <Walker f={f} look={BC.guard} x={-500} y={140 + hillY(-500, 5, 40)} s={0.7} rim={rim} emo="neutral" />}
        {o.who === 'travellers' && [0, 1].map((i) => <Walker key={i} f={f} look={i ? BC.trader : villager(i)} x={-700 + i * 170} y={150 + hillY(-650, 5, 40)} s={0.65} phase={i * 0.4} rim={rim} emo={o.emo ?? 'worried'} />)}
        {o.who === 'caravan' && [0, 1, 2].map((i) => <Camel key={i} x={-900 + i * 360 + f * 1.6} y={160 + hillY(-800 + i * 360, 5, 40)} s={0.55} f={f} seed={i} dark={night ? 0.5 : 0} />)}
        {o.who === 'builders' && [0, 1, 2].map((i) => <Walker key={i} f={f} look={villager(i + 2)} x={-650 + i * 260} y={150 + hillY(-500, 5, 40)} s={0.62} phase={i * 0.33} carry rim={rim} emo="determined" />)}
        {o.who === 'looker' && <Puppet look={BC.trader} pose={{ ...EMO[o.emo ?? 'shocked'], ...(o.point ? G.point : G.face), headTilt: noise(f / 20, 3) * 6, turn: -0.3 }} x={-560} y={150 + hillY(-560, 5, 40)} s={0.9} frame={f} rim={rim} />}
      </L>
      {night && <Motes o={0.35} n={14} color="#CFE3FF" />}
      {o.shadow && <Wash color="#0A0820" o={0.35} />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 2. FORT on the rock =====================
reg.fort = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const t = o.time ?? 'day', night = isNight(t), sky = SKYS[t];
  const size = o.size ?? 'wide';
  const cam = move(f, len, box(o.cx ?? 0, o.cy ?? (size === 'close' ? -560 : -420), size, 2600), o.v ?? o.n, 0.8);
  const crumble = o.crumble === 'grow' ? ramp(f, 4, len) : o.crumble ?? 0;
  const scaffold = o.scaffold === 'grow' ? ramp(f, 4, 30) : o.scaffold ?? 0;
  const rim = night ? NIGHT_RIM : GOLD_RIM;
  return (
    <Scene cam={cam} vignette={night ? 0.55 : 0.25}>
      <Sky k={sky} horizon={-200} sun={night ? null : [-800, -760, 70]} moon={night ? [700, -760] : null} stars={night} />
      {!night && <Clouds k={sky} y={-950} n={6} speed={12} />}
      <L p={0.3}><Rocks y={-200} h={520} color={night ? '#4A3A5A' : '#A86B45'} seed={9} /></L>
      <L p={0.7}><BahlaFort x={0} y={-60} s={1} dark={night ? 0.55 : 0} crumble={crumble} scaffold={scaffold} glow={night ? 1 : 0} f={f} /></L>
      <L>
        <Ground y={160} color={night ? '#4A3A48' : '#C49A68'} lip={night ? '#6A5A6A' : '#E6BE86'} />
        {[-1100, -820, 900, 1150].map((x, i) => <Palm key={i} x={x} y={170} s={0.85} seed={i + 3} dark={night ? '#1A2A2A' : undefined} />)}
        {o.who === 'tourists' && [BC.tourist, BC.tourist2, villager(1)].map((lk, i) => <Walker key={i} f={f} look={lk} x={-700 + i * 220} y={200} s={0.55} phase={i * 0.3} emo="happy" rim={rim} />)}
        {o.who === 'guards' && [0, 1].map((i) => <Walker key={i} f={f} look={BC.guard} x={-400 + i * 700} y={200} s={0.55} dir={i ? -1 : 1} phase={i * 0.5} rim={rim} />)}
        {o.who === 'workers' && [0, 1].map((i) => <Walker key={i} f={f} look={villager(i + 4)} x={-300 + i * 420} y={200} s={0.55} dir={i ? -1 : 1} carry rim={rim} emo="determined" />)}
      </L>
      {night && <Motes o={0.3} n={12} color="#CFE3FF" />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 3. MAJLIS around the fire =====================
reg.majlis = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const mood = o.mood ?? 'story';
  const night = o.time !== 'day';
  const focus = o.focus ?? 'all';
  const b = focus === 'teller' ? { x: -300, y: -330, w: 1150, h: 647 } : focus === 'listeners' ? { x: 380, y: -320, w: 1250, h: 703 } : { x: 0, y: -330, w: 2100, h: 1181 };
  const cam = move(f, len, b, o.v ?? o.n, 0.6);
  const tH = at0(at, o.n, o.hitW, 12);
  const tellerPose = kfPose(f, [[0, { ...EMO[mood === 'laugh' ? 'happy' : 'warm'], talk: 1, ...G.chest }], [Math.max(1, tH - 4), { ...EMO[mood === 'scared' ? 'worried' : 'proud'], talk: 1, ...(mood === 'laugh' ? G.dismiss : mood === 'scared' ? G.raise : G.point) }, E.back], [len, { ...EMO.warm, talk: 1, ...G.raise }]]);
  const lE = mood === 'laugh' ? 'happy' : mood === 'scared' ? 'scared' : mood === 'listen' ? 'warm' : 'worried';
  return (
    <Scene cam={cam} vignette={0.6}>
      {night ? <Sky k="night" horizon={-200} moon={[700, -760]} stars /> : <Sky k="gold" horizon={-200} sun={[600, -700, 60]} />}
      <L p={0.3}><Rocks y={-180} h={420} color={night ? '#3A2E4A' : '#A86B45'} seed={12} /></L>
      <L p={0.6}>{[-1000, -700, 700, 1000].map((x, i) => <Palm key={i} x={x} y={-120} s={0.7} seed={i + 9} dark={night ? '#12201E' : undefined} />)}<Ground y={-110} color={night ? '#3A3040' : '#C49A68'} lip={night ? '#5A4A5A' : '#E6BE86'} /></L>
      <L>
        <Ground y={0} color={night ? '#4A3A42' : '#C9A070'} lip={night ? '#6A5050' : '#E6BE86'} />
        <Carpet x={0} y={40} w={1500} />
        {night && <Glow x={0} y={-80} r={900} color="#FF9A3A" o={0.45 + 0.08 * noise(f / 6, 1)} />}
        <Puppet look={BC.teller} pose={{ ...tellerPose, headTilt: noise(f / 18, 2) * 5 }} x={-420} y={70} s={0.95} frame={f} legs={false} rim="#FFB060" handR={mood === 'story' ? 'point' : 'open'} />
        {[0, 1, 2].map((i) => {
          const lk = [BC.elder, villager(i), i === 2 ? BC.boy : villager(i + 3)][i];
          const p = { ...EMO[lE], ...(mood === 'laugh' ? { ...G.belly, headY: Math.abs(Math.sin(f / 4 + i)) * 6 } : mood === 'scared' && i === 2 ? G.protect : {}), eyeX: -0.6, headTilt: noise(f / 24, i + 4) * 6, ...nod(f, 10 + i * 12) };
          return <Puppet key={i} look={lk} pose={p} x={160 + i * 260} y={80} s={i === 2 ? 0.8 : 0.9} frame={f} legs={false} rim="#FFB060" />;
        })}
        {night ? <Camp x={-110} y={110} s={0.9} f={f} /> : null}
        <Dallah x={-150} y={120} s={0.9} steam={1} f={f} /><Cup x={-40} y={120} /><Cup x={10} y={124} />
      </L>
      {night && <Motes o={0.45} n={16} color="#FFCF8A" />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 4. SOUQ =====================
reg.souq = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const focus = o.focus ?? 'all';
  const b = focus === 'ram' ? { x: 380, y: -250, w: 1100, h: 619 } : focus === 'elder' ? { x: -380, y: -340, w: 1100, h: 619 } : { x: 0, y: -360, w: 2200, h: 1238 };
  const cam = move(f, len, b, o.v ?? o.n, 0.6);
  const tH = at0(at, o.n, o.hitW, 14);
  const ep = kfPose(f, [[0, { ...EMO.warm, talk: 1, ...G.chest }], [tH, { ...EMO[o.mood ?? 'proud'], talk: 1, ...(o.wag ? { rhx: 120, rhy: -420 + Math.sin(f / 3) * 14 } : G.point) }, E.back]]);
  return (
    <Scene cam={cam} vignette={0.25}>
      <Sky k={o.time === 'dusk' ? 'dusk' : 'morning'} horizon={-200} sun={[800, -700, 70]} />
      <Clouds k="morning" y={-900} n={4} speed={8} />
      <L p={0.35}><Rocks y={-200} h={360} color="#A86B45" seed={6} /></L>
      <L p={0.65}><BahlaFort x={-200} y={-150} s={0.45} /><Stall x={-700} y={-60} s={0.6} awn="#2F6B55" goods="dates" f={f} /><Stall x={760} y={-60} s={0.6} awn="#7C2E6B" f={f} /></L>
      <L>
        <Ground y={0} color="#D4A874" lip="#EAC896" />
        <Stall x={-60} y={20} s={0.95} awn="#B5473C" goods={o.goods ?? 'jars'} f={f} />
        <Puppet look={BC.elder} pose={{ ...ep, headTilt: noise(f / 20, 1) * 5 }} x={-560} y={60} s={0.95} frame={f} handR={o.wag ? 'point' : 'open'} />
        {o.ram !== false && <Ram x={520} y={70} s={0.95} f={f} dir={-1} look={o.ramLook ? Math.sin(f / 10) : 0} />}
        {o.buyer && <Puppet look={BC.trader} pose={{ ...EMO[o.buyerEmo ?? 'worried'], ...G.chin, eyeX: 0.6, ...nod(f, 20) }} x={180} y={60} s={0.9} frame={f} />}
        {[0, 1].map((i) => <Walker key={i} f={f} look={i ? BC.woman : villager(6)} x={i ? 900 : -1100} y={90} s={0.75} dir={i ? -1 : 1} phase={i * 0.5} />)}
      </L>
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 5. KILNS by night (or day) =====================
reg.kiln = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.time !== 'day';
  const size = o.size ?? 'wide';
  const cam = move(f, len, size === 'close' ? { x: -100, y: -260, w: 1100, h: 619 } : { x: 0, y: -360, w: 2300, h: 1294 }, o.v ?? o.n, 0.6);
  const heat = o.light ? ramp(f, 4, 26) : 1;
  return (
    <Scene cam={cam} vignette={0.6}>
      <Sky k={night ? 'night' : 'gold'} horizon={-220} moon={night ? [-700, -780] : null} stars={night} sun={night ? null : [700, -700, 60]} />
      <L p={0.3}><Rocks y={-220} h={420} color={night ? '#3A2E4A' : '#A86B45'} seed={14} /></L>
      <L p={0.55}><Hills y={-160} seed={3} amp={60} color={night ? '#3A3048' : '#C49A68'} />
        {o.caravan && [0, 1, 2].map((i) => <Camel key={i} x={-1100 + i * 220 + f * 1.2} y={-170 + hillY(-1000, 3, 60)} s={0.32} f={f} seed={i} dark={0.75} />)}
        {[-900, 900].map((x, i) => <Palm key={i} x={x} y={-120} s={0.6} seed={i + 2} dark={night ? '#12201E' : undefined} />)}
      </L>
      <L>
        <Ground y={0} color={night ? '#3E3040' : '#C49A68'} lip={night ? '#5A4650' : '#E6BE86'} />
        {night && <Glow x={-100} y={-100} r={1000} color="#FF7A2A" o={0.5 * heat} />}
        <Kiln x={-420} y={20} s={1.1} f={f} heat={heat} seed={1} dark={night ? 0.3 : 0} />
        <Kiln x={260} y={20} s={0.85} f={f} heat={heat * 0.9} seed={2} dark={night ? 0.3 : 0} />
        {o.potter !== false && <Puppet look={BC.potter} pose={{ ...EMO.determined, ...(o.carry ? { lhx: -40, lhy: -300, rhx: 60, rhy: -300 } : G.reach), headTilt: noise(f / 20, 4) * 5, ...walk(f, { cps: 0.2, stride: 20 }).pose, turn: -0.5 }} x={-60 + Math.sin(f / 30) * 20} y={50} s={0.85} frame={f} rim="#FFB060" />}
        {[-760, 620, 760].map((x, i) => <Jar key={i} x={x} y={40} s={0.5 - i * 0.05} color={['#B9684A', '#C9774A', '#A8603A'][i]} />)}
      </L>
      <Motes o={night ? 0.55 : 0.2} n={20} color="#FFB060" />
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 6. POTTER at the wheel / tapping a jar =====================
reg.potter = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const tT = at0(at, o.n, o.hitW, 16);
  const tap = o.tap ? clamp((f - tT) / 24) : 0;
  const cam = move(f, len, { x: 0, y: -300, w: 1300, h: 731 }, o.v ?? o.n, 0.5);
  const pose = o.tap ? kfPose(f, [[0, { ...EMO.warm, ...G.chin }], [tT - 3, { ...EMO.proud, rhx: 150, rhy: -250 }, E.back], [tT + 4, { ...EMO.happy, rhx: 140, rhy: -240 }]]) : { ...EMO.determined, lhx: 90, lhy: -250 + Math.sin(f / 5) * 6, rhx: 150, rhy: -250 + Math.cos(f / 5) * 6, headY: 8 };
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.3}><Wall color="#C9A070" stripe="#B88A5A" floorY={60} /><Window x={-450} y={-520} w={220} h={300}><rect x={-110} y={-150} width={220} height={300} fill="#F7D38A" /></Window><Glow x={-450} y={-500} r={500} color="#FFD58A" o={0.35} /></L>
      <L p={0.6}>{[520, 650, 760].map((x, i) => <Jar key={i} x={x} y={-80 - (i % 2) * 120} s={0.45} color={['#B9684A', '#C9774A', '#D08A5A'][i]} />)}<rect x={420} y={-80} width={420} height={20} fill="#8A5A36" stroke={LN} strokeWidth={3} /><rect x={420} y={-200} width={420} height={20} fill="#8A5A36" stroke={LN} strokeWidth={3} /></L>
      <L>
        <Ground y={60} color="#A9784C" lip="#C9965E" />
        {o.tap ? <Jar x={160} y={80} s={0.8} ring={tap} color="#C9774A" /> : <Wheel x={160} y={80} s={1} f={f} grow={ramp(f, 0, len)} />}
        <Puppet look={BC.potter} pose={pose} x={-120} y={110} s={1} frame={f} legs={false} rim="#FFD58A" handR="open" />
      </L>
      <Motes o={0.35} n={14} color="#FFE3A6" />
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 7. FALAJ: channel, cut-away, sundial, stars =====================
reg.falaj = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const mode = o.mode ?? 'channel';
  if (mode === 'section') {
    const cam = move(f, len, { x: -200, y: -100, w: 3000, h: 1688 }, o.v ?? o.n, 0.8);
    return (
      <Scene cam={cam} vignette={0.3}>
        <Sky k="noon" horizon={-300} sun={[900, -800, 80]} />
        <L p={0.4}><Rocks y={-150} h={500} color="#A86B45" seed={2} /></L>
        <L><FalajSection f={f} flow={1} />{o.diggers && [0, 1].map((i) => <Puppet key={i} look={villager(i + 1)} pose={{ ...EMO.determined, lhx: -60, lhy: -380 + Math.sin(f / 4 + i) * 40, rhx: 60, rhy: -380 + Math.sin(f / 4 + i) * 40 }} x={-1200 + i * 600} y={-40 - (i ? 0 : 150)} s={0.6} frame={f} />)}
          {[900, 1300, 1700].map((x, i) => <Palm key={i} x={x} y={-10} s={0.8} seed={i} />)}</L>
        <Words o={o} at={at} />
      </Scene>
    );
  }
  if (mode === 'sundial' || mode === 'stars') {
    const stars = mode === 'stars';
    const cam = move(f, len, { x: 0, y: -330, w: 1500, h: 844 }, o.v ?? o.n, 0.5);
    return (
      <Scene cam={cam} vignette={stars ? 0.6 : 0.25}>
        <Sky k={stars ? 'night' : 'noon'} horizon={-200} sun={stars ? null : [-700 + f * 2, -760, 70]} moon={stars ? [700, -760] : null} stars={stars} />
        {stars && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-500 + i * 220} cy={-760 + Math.sin(i * 2) * 60} r={10 + 6 * Math.abs(Math.sin(f / 10 + i))} fill="#FFF6C8" />)}
        <L p={0.5}>{[-900, -600, 600, 900].map((x, i) => <Palm key={i} x={x} y={-100} s={0.75} seed={i + 5} dark={stars ? '#12201E' : undefined} />)}<Ground y={-80} color={stars ? '#3A3048' : '#7AA05A'} lip={stars ? '#5A4A5A' : '#9AC07A'} /></L>
        <L>
          <Ground y={40} color={stars ? '#4A3A48' : '#C9A070'} lip={stars ? '#6A5A6A' : '#E6BE86'} />
          <Falaj x0={-1400} x1={1400} y={120} f={f} flow={1} />
          {!stars && <Sundial x={350} y={40} s={1} t={ramp(f, 0, len)} />}
          <Puppet look={BC.elder} pose={{ ...EMO.warm, ...(stars ? G.pointUp : G.point), eyeX: stars ? 0 : 0.5, eyeY: stars ? -1 : 0.4, headTilt: stars ? -10 : 6, ...nod(f, 20) }} x={-280} y={60} s={0.95} frame={f} rim={stars ? NIGHT_RIM : GOLD_RIM} handR="point" />
          <Puppet look={villager(3)} pose={{ ...EMO.neutral, ...G.behind, eyeX: -0.5, ...walk(f, { cps: 0.3, stride: 20, dir: -1 }).pose }} x={-620} y={60} s={0.85} frame={f} />
        </L>
        <Words o={o} at={at} />
      </Scene>
    );
  }
  // channel between palms, people at the water
  const cam = move(f, len, mode === 'spring' ? { x: 300, y: -260, w: 1300, h: 731 } : { x: 0, y: -330, w: 2100, h: 1181 }, o.v ?? o.n, 0.7);
  return (
    <Scene cam={cam} vignette={0.25}>
      <Sky k={o.time === 'dusk' ? 'dusk' : 'morning'} horizon={-220} sun={[700, -720, 70]} />
      <Clouds k="morning" y={-950} n={4} speed={8} />
      <L p={0.3}><Rocks y={-220} h={560} color="#A86B45" seed={7} /></L>
      <L p={0.6}>{Array.from({ length: 9 }, (_, i) => <Palm key={i} x={-1300 + i * 330} y={-100 - (i % 2) * 30} s={0.7 + (i % 3) * 0.1} seed={i} />)}<Ground y={-80} color="#7AA05A" lip="#9AC07A" /></L>
      <L>
        <Ground y={40} color="#8AAE60" lip="#A8CC7A" />
        {mode === 'spring' && <g><path d="M500,-180 C600,-260 760,-260 860,-160 L860,140 L480,140 Z" fill="#8A6A4A" stroke={LN} strokeWidth={4} /><path d="M560,40 C560,-60 640,-100 700,-60" stroke="#BFEAF4" strokeWidth={22} fill="none" strokeLinecap="round" strokeDasharray="30 20" strokeDashoffset={-f * 3} /></g>}
        <Falaj x0={-1500} x1={mode === 'spring' ? 560 : 1500} y={110} f={f} flow={1} />
        <Grass x={-800} y={40} n={10} color="#5E8A3A" />
        {o.people !== false && <>
          <Puppet look={BC.woman} pose={{ ...EMO.warm, lhx: -40, lhy: -200 + Math.sin(f / 8) * 20, rhx: 40, rhy: -200, headY: 12 }} x={-420} y={90} s={0.85} frame={f} />
          <Puppet look={BC.girl} pose={{ ...EMO.happy, ...G.cheer, headTilt: Math.sin(f / 9) * 8 }} x={-180} y={90} s={0.85} frame={f} />
          <Walker f={f} look={villager(5)} x={-1100} y={90} s={0.85} cps={0.8} />
        </>}
      </L>
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 8. OASIS wide: palms sea, mountains =====================
reg.oasis = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const t = o.time ?? 'morning', night = isNight(t), sky = SKYS[t] ?? 'morning';
  const cam = move(f, len, { x: o.cx ?? 0, y: -380, w: 2800, h: 1575 }, o.v ?? o.n, 0.7);
  return (
    <Scene cam={cam} vignette={night ? 0.55 : 0.2}>
      <Sky k={sky} horizon={-260} sun={night ? null : [800, -760, 80]} moon={night ? [-700, -780] : null} stars={night} />
      {!night && <Clouds k={sky} y={-950} n={6} speed={10} />}
      <L p={0.2}><Rocks y={-300} h={700} color={night ? '#3A2E4A' : '#9A6040'} seed={21} n={18} /></L>
      <L p={0.4}><Rocks y={-220} h={420} color={night ? '#4A3A5A' : '#B07A50'} seed={22} /></L>
      <L p={0.6}>{Array.from({ length: 16 }, (_, i) => <Palm key={i} x={-1700 + i * 230} y={-120 - (i % 3) * 20} s={0.55 + (i % 4) * 0.08} seed={i} dark={night ? '#12201E' : undefined} />)}
        <MudWall y={-60} seed={4} amp={40} h={90} dark={night ? 0.55 : 0} towers={700} /></L>
      <L>
        <Ground y={120} color={night ? '#3E3040' : '#D9B07A'} lip={night ? '#5A4650' : '#F0CC94'} />
        {o.caravan && [0, 1, 2, 3].map((i) => <Camel key={i} x={-1300 + i * 300 + f * 2} y={180} s={0.6} f={f} seed={i} dark={night ? 0.5 : 0} />)}
        {o.caravan && <Walker f={f} look={BC.trader} x={-50} y={190} s={0.7} cps={0.9} rim={night ? NIGHT_RIM : GOLD_RIM} />}
        {o.road && [0, 1].map((i) => <Walker key={i} f={f} look={villager(i + 8)} x={-1000 + i * 200} y={190} s={0.62} phase={i * 0.5} />)}
      </L>
      {night && <Motes o={0.3} n={12} color="#CFE3FF" />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 9. MAP of Oman and the Gulf =====================
reg.map = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const c = o.focus ?? 'oman';
  const b = c === 'gulf' ? { x: 0, y: 0, w: 2600, h: 1462 } : c === 'bahla' ? { x: 520, y: 250, w: 1300, h: 731 } : { x: 450, y: 200, w: 1900, h: 1069 };
  const cam = move(f, len, b, o.v ?? 1, 0.4);
  const pins: string[] = o.pins ?? ['bahla'];
  const routes: string[] = o.routes ?? [];
  return (
    <Scene cam={cam} vignette={0.35}>
      <L><OmanMap f={f} oman={o.oman ?? 1} routes={routes} route={routes.length ? ramp(f, 6, len - 10, E.inOut) : 0} />
        {pins.map((p, i) => <Pin key={p} at={OMAP[p]} k={E.back(clamp((f - 4 - i * 8) / 12))} color={p === 'bahla' ? '#C8102E' : '#2E5E7E'} />)}
      </L>
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 10. CORRIDOR inside the fort: wind and whispers =====================
reg.corridor = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.time !== 'day';
  const cam = move(f, len, { x: 0, y: -320, w: 1500, h: 844 }, o.v ?? o.n, 0.5);
  const wind = o.wind ? 1 : 0;
  const tH = at0(at, o.n, o.hitW, 14);
  const p = kfPose(f, [[0, { ...EMO.neutral, eyeX: 0.4 }], [tH, { ...EMO[o.emo ?? 'scared'], ...(o.emo === 'happy' ? G.point : G.protect), eyeX: 0.8 }, E.back]]);
  return (
    <Scene cam={cam} vignette={0.75}>
      <L p={0.3}><rect x={-2000} y={-1400} width={4000} height={2800} fill={night ? '#3A2A30' : '#8A6A4E'} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-1600 + i * 400} y={-900} width={360} height={980} fill={night ? '#4A3438' : '#A07A58'} stroke={LN} strokeWidth={4} />)}
        {[-700, 0, 700].map((x, i) => <g key={i}><rect x={x - 26} y={-620} width={52} height={140} rx={24} fill={night ? '#0E0A1A' : '#F7D38A'} stroke={LN} strokeWidth={4} />{wind ? <WindLines x={x + 200} y={-550} f={f + i * 20} n={4} w={600} o={0.7} /> : null}</g>)}
      </L>
      <L p={0.6}><path d="M-2000,80 L2000,80 L2000,1400 L-2000,1400 Z" fill={night ? '#2A1E24' : '#7A5A42'} /><path d="M-400,-700 L-400,80 L400,80 L400,-700 Q0,-860 -400,-700 Z" fill={night ? '#120C18' : '#3A2A2A'} stroke={LN} strokeWidth={5} /></L>
      <L>
        {night && <Glow x={o.today ? 300 : -300} y={-300} r={700} color="#FFB04A" o={0.5} />}
        <Puppet look={o.today ? BC.tourist2 : BC.guard} pose={{ ...p, headTilt: noise(f / 14, 6) * 6 }} x={o.today ? 300 : -300} y={140} s={1.05} frame={f} rim="#FFB060"
          holdL={night ? <Lantern x={-40} y={-260} s={0.8} /> : undefined} />
        {wind ? <WindLines x={0} y={-350} f={f} n={7} w={1600} o={0.6} /> : null}
      </L>
      <Motes o={0.35} n={16} color="#FFE3A6" />
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 11. SIDR tree =====================
reg.sidr = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.time !== 'day';
  const cam = move(f, len, { x: 0, y: -420, w: 2000, h: 1125 }, o.v ?? o.n, 0.6);
  return (
    <Scene cam={cam} vignette={night ? 0.7 : 0.25}>
      <Sky k={night ? 'night' : 'gold'} horizon={-180} stars={night} moon={null} sun={night ? null : [800, -700, 60]} />
      <L p={0.35}><Hills y={-140} seed={7} amp={50} color={night ? '#2E2638' : '#C49A68'} /></L>
      <L p={0.7}><MudWall y={-40} seed={6} amp={30} h={80} dark={night ? 0.7 : 0} towers={900} /></L>
      <L>
        <Ground y={60} color={night ? '#2E2632' : '#C9A070'} lip={night ? '#4A3E48' : '#E6BE86'} />
        <Sidr x={200} y={70} s={1.1} f={f} dark={night ? 0.65 : 0} />
        {night && o.hurry && <Walker f={f} look={villager(2)} x={-1000} y={120} s={0.8} cps={1.5} emo="scared" rim={NIGHT_RIM} />}
        {night && o.eyes && [0, 1].map((i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f / 10 + i)}><circle cx={60 + i * 200} cy={-380 + i * 40} r={9} fill="#FFE58A" /><circle cx={84 + i * 200} cy={-380 + i * 40} r={9} fill="#FFE58A" /></g>)}
        {!night && [0, 1, 2].map((i) => <Puppet key={i} look={i ? villager(i + 1) : BC.elder} pose={{ ...EMO.warm, talk: i === 0 ? 1 : 0, ...(i === 0 ? G.chest : {}), headTilt: noise(f / 20, i) * 6, ...nod(f, 15 + i * 10) }} x={-40 + i * 220} y={120} s={0.8} frame={f} legs={false} />)}
        {!night && <Carpet x={180} y={150} w={700} />}
      </L>
      {night && <Motes o={0.3} n={10} color="#CFE3FF" />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 12. DARK CARD: an Arabic line =====================
reg.card = ({ start, end, o }) => {
  const { f, len } = useShot(start, end);
  const k = ramp(f, 2, 14), g = 0.4 + 0.15 * Math.sin(f / 12);
  const cam = move(f, len, { x: 0, y: 0, w: 1800, h: 1012 }, 0, 0.3);
  return (
    <Scene cam={cam} vignette={0.8}>
      <rect x={-2000} y={-1400} width={4000} height={2800} fill="#140C1E" />
      <Glow x={0} y={0} r={900} color={o.glow ?? '#C8642E'} o={g} />
      <Motes o={0.5} n={20} color="#FFCF8A" />
      <text x={0} y={30} textAnchor="middle" fontFamily={ARAB} fontWeight={800} fontSize={o.size ?? 120} fill="#F7E6C8" opacity={k} style={{ direction: 'rtl' } as any}>{o.text}</text>
      {o.sub && <text x={0} y={170} textAnchor="middle" fontFamily={ARAB} fontSize={64} fill="#E8B84A" opacity={ramp(f, 14, 26)} style={{ direction: 'rtl' } as any}>{o.sub}</text>}
    </Scene>
  );
};

// ===================== 13. SCHOLARS by the lamp =====================
reg.scholars = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const cam = move(f, len, { x: 0, y: -330, w: 1700, h: 956 }, o.v ?? o.n, 0.6);
  return (
    <Scene cam={cam} vignette={0.65}>
      <L p={0.3}><Wall color="#B98A5E" stripe="#A87A50" floorY={60} /><Window x={500} y={-560} w={220} h={320}><rect x={-110} y={-160} width={220} height={320} fill={o.time === 'day' ? '#F7D38A' : '#1A2448'} /></Window>
        {[-700, -560, -420].map((x, i) => <rect key={i} x={x} y={-640 + i * 0} width={110} height={30} fill={['#7A2E2E', '#2E5E4E', '#5A3A7A'][i]} stroke={LN} strokeWidth={3} />)}
        <rect x={-760} y={-610} width={420} height={14} fill="#6A4A2A" /></L>
      <L>
        <Ground y={60} color="#8A5E3E" lip="#A87A50" />
        <Carpet x={0} y={80} w={1200} />
        <Glow x={-60} y={-160} r={700} color="#FFC060" o={0.55} />
        <OilLamp x={-60} y={60} s={1.4} />
        <Book x={140} y={60} s={1.2} open={1} />
        <Puppet look={BC.scholar} pose={{ ...EMO.warm, talk: o.teach ? 1 : 0, ...(o.teach ? G.pointUp : G.paper), headY: o.teach ? 0 : 10, eyeY: o.teach ? 0 : 0.6, ...nod(f, 18) }} x={-380} y={110} s={1} frame={f} legs={false} rim="#FFC060" />
        {o.teach && [0, 1].map((i) => <Puppet key={i} look={i ? BC.boy : villager(i + 5)} pose={{ ...EMO.warm, eyeX: -0.7, ...nod(f, 25 + i * 9) }} x={420 + i * 240} y={130} s={i ? 0.75 : 0.85} frame={f} legs={false} rim="#FFC060" />)}
        {o.copy && <Puppet look={villager(9)} pose={{ ...EMO.determined, rhx: 110, rhy: -230 + Math.sin(f / 3) * 6, headY: 14, eyeY: 0.8 }} x={420} y={130} s={0.9} frame={f} legs={false} rim="#FFC060" />}
      </L>
      <Motes o={0.35} n={12} color="#FFE3A6" />
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 14. CARAVAN on the road =====================
reg.caravan = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const t = o.time ?? 'dusk', night = isNight(t), sky = SKYS[t] ?? 'dusk';
  const cam = move(f, len, { x: 0, y: -300, w: o.close ? 1300 : 2200, h: o.close ? 731 : 1238 }, o.v ?? 2, 0.6);
  const dir = o.dir ?? 1;
  return (
    <Scene cam={cam} vignette={night ? 0.6 : 0.3}>
      <Sky k={sky} horizon={-200} sun={night ? null : [-700, -500, 90]} moon={night ? [700, -760] : null} stars={night} />
      <L p={0.25}><Rocks y={-200} h={380} color={night ? '#3A2E4A' : '#8A5A48'} seed={30} /></L>
      <L p={0.5}><Hills y={-120} seed={9} amp={60} color={night ? '#3A3048' : '#C08A58'} /></L>
      <L>
        <Ground y={60} color={night ? '#3E3040' : '#D9A86A'} lip={night ? '#5A4650' : '#F0C88A'} />
        {[0, 1, 2].map((i) => <Camel key={i} x={(-700 + i * 380) * dir + f * 1.8 * dir} y={90} s={0.85} f={f} seed={i} dir={dir} dark={night ? 0.45 : 0} />)}
        <Walker f={f} look={o.who === 'trader' ? BC.trader : villager(1)} x={-1050 * dir} y={110} s={0.85} dir={dir} cps={0.8} rim={night ? NIGHT_RIM : GOLD_RIM} emo={o.emo ?? 'neutral'} />
        {o.glow && <Glow x={900} y={-300} r={600} color="#FF7A2A" o={0.45 + 0.1 * noise(f / 6, 3)} />}
      </L>
      {night && <Motes o={0.3} n={10} color="#CFE3FF" />}
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 15. NIGHT QUESTION: the wall under the moon, a big "?" =====================
reg.question = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const cam = move(f, len, { x: 0, y: -360, w: 2200, h: 1238 }, o.v ?? 0, 0.8);
  const k = E.back(clamp((f - 8) / 14));
  return (
    <Scene cam={cam} vignette={0.7}>
      <Sky k="night" horizon={-220} moon={[0, -720]} stars />
      <L p={0.3}><Rocks y={-240} h={420} color="#2E2440" seed={17} /></L>
      <L p={0.7}><MudWall y={0} seed={1} amp={95} h={170} dark={0.7} /></L>
      <L><Hills y={160} seed={5} amp={40} color="#2A2236" /></L>
      <g opacity={k} transform={`translate(0,${-700}) scale(${0.6 + 0.4 * k})`}><text x={0} y={0} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={300} fill="#FFD34E" stroke={LN} strokeWidth={10} paintOrder="stroke">?</text></g>
      <Motes o={0.35} n={14} color="#CFE3FF" />
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 16. JABRIN castle =====================
reg.jabrin = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const cam = move(f, len, { x: 0, y: -420, w: 2400, h: 1350 }, o.v ?? o.n, 0.7);
  return (
    <Scene cam={cam} vignette={0.2}>
      <Sky k="gold" horizon={-200} sun={[-700, -700, 70]} />
      <Clouds k="gold" y={-950} n={5} speed={10} />
      <L p={0.3}><Rocks y={-200} h={480} color="#A86B45" seed={33} /></L>
      <L p={0.7}><Fort x={0} y={-60} s={1.1} f={f} flag="om" color="#E2C08A" /></L>
      <L><Ground y={160} color="#D4A874" lip="#EAC896" />{[-1100, -850, 900, 1150].map((x, i) => <Palm key={i} x={x} y={170} s={0.85} seed={i + 13} />)}
        {[0, 1].map((i) => <Walker key={i} f={f} look={i ? BC.tourist : BC.tourist2} x={-700 + i * 220} y={200} s={0.55} phase={i * 0.4} emo="happy" />)}</L>
      <Words o={o} at={at} />
    </Scene>
  );
};

// ===================== 17. HOSPITALITY today: coffee for a visitor =====================
reg.welcome = ({ start, end, o }) => {
  const { f, at, len } = useShot(start, end);
  const cam = move(f, len, { x: 0, y: -330, w: 1500, h: 844 }, o.v ?? o.n, 0.5);
  const tP = at0(at, o.n, o.hitW, 14);
  const pour = ramp(f, tP - 4, tP + 12);
  return (
    <Scene cam={cam} vignette={0.35}>
      <Sky k="gold" horizon={-200} sun={[700, -700, 60]} />
      <L p={0.3}><BahlaFort x={0} y={-200} s={0.55} /></L>
      <L p={0.6}>{[-900, 900].map((x, i) => <Palm key={i} x={x} y={-100} s={0.8} seed={i + 21} />)}<Ground y={-80} color="#C49A68" lip="#E6BE86" /></L>
      <L>
        <Ground y={40} color="#C9A070" lip="#E6BE86" />
        <Carpet x={0} y={70} w={1300} />
        <Puppet look={BC.elder} pose={{ ...EMO.happy, talk: 1, rhx: 120 + pour * 40, rhy: -300 - pour * 30, lhx: 90, lhy: -240, headTilt: 6 }} x={-260} y={110} s={1} frame={f} legs={false}
          holdR={<g transform="translate(20,-20) rotate(-30)"><Dallah x={0} y={0} s={0.7} /></g>} />
        <Puppet look={o.guest === 2 ? BC.tourist2 : BC.tourist} pose={{ ...EMO.happy, lhx: -110, lhy: -260, eyeX: -0.6, ...nod(f, tP + 10) }} x={300} y={110} s={1} frame={f} legs={false} />
        <Cup x={120} y={70} s={1.4} />
        <ellipse cx={-40} cy={78} rx={70} ry={20} fill="#7A3A22" stroke={LN} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-80 + i * 16} cy={70 + (i % 2) * 5} rx={9} ry={6} fill="#5A2410" />)}
      </L>
      <Words o={o} at={at} />
    </Scene>
  );
};
