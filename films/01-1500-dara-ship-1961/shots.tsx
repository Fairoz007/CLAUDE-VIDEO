// MV Dara, 1961: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts, the sea bobs. Events land on a cue word when one is given.
import React from 'react';
import { E, clamp, kfPose, noise, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Lightning, Motes, Rain, Sea, Sky, SkyKey, Splash, Wind } from '../engine/nature';
import { Desk, Ground, Lantern, OilLamp, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { Cam } from '../engine/stage';
import { camAt } from './common';
import { Dhow, Rocks } from './gulfkit';
import { Barjeel, Boat, CaseFile, Clock, Cot, CourtRoom, Crane, DC, Diver, Floater, Flotsam, GulfMap, HullCut, Liner, PaperList, Skyline, Under, pax } from './darakit';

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
const HUD: React.FC<{ o: O; at: (s: number) => number }> = () => null;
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
    [{ ...c, w: c.w * 1.12, h: c.h * 1.12 }, { ...c, w: c.w * 0.9, h: c.h * 0.9 }],            // push in
    [{ ...c, x: c.x - c.w * 0.1 }, { ...c, x: c.x + c.w * 0.1 }],                               // pan right
    [{ ...c, w: c.w * 0.88, h: c.h * 0.88 }, { ...c, w: c.w * 1.08, h: c.h * 1.08 }],           // pull out
    [{ ...c, x: c.x + c.w * 0.1, y: c.y + c.h * 0.04 }, { ...c, x: c.x - c.w * 0.08, y: c.y - c.h * 0.04, r: -1.5 }], // pan left, rise
  ][v % 4];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
const SEAK: Record<string, SkyKey> = { day: 'noon', peach: 'peach', storm: 'storm', night: 'night', dawn: 'dawn', dusk: 'dusk', gold: 'gold', morning: 'morning', clear: 'clear' };

// ---------- 1. the ship at sea ----------
/** o: k sky, fire 0..1 (or 'grow' from cue w), list, lit, storm, boats, tow, sink, far, glow, rain */
export const SeaShip = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'day'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const fire = o.fire === 'grow' ? clamp((f - tE) / 40) : (o.fire ?? 0);
  const sink = o.sink ? clamp((f - tE) / Math.max(30, len - tE)) : 0;
  const list = (o.list ?? 0) + sink * 40;
  const far = o.far ? 0.45 : 1;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -380, w: (o.cw ?? 2300) * (o.far ? 1.2 : 1), h: (o.cw ?? 2300) * 0.5625 * (o.far ? 1.2 : 1) };
  const shake = o.shakeOn && f > tE && f < tE + 24 ? 26 * (1 - (f - tE) / 24) : 0;
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} shake={shake} vignette={k === 'night' || k === 'storm' ? 0.6 : 0.35}>
      <Sky k={k} horizon={-120} sun={k === 'noon' || k === 'peach' || k === 'gold' ? [700, -700, 80] : null} moon={k === 'night' ? [-700, -800] : null} stars={k === 'night'} />
      <Clouds k={k} y={-900} n={o.storm ? 9 : 5} speed={o.storm ? 40 : 10} />
      {o.glow && <Glow x={-80} y={-260} r={900} color="#FF7A2E" o={0.55 * (o.fire === 'grow' ? fire : 1)} />}
      <L p={0.35}><Sea k={k} y={-120} rows={5} gap={44} amp={o.storm ? 18 : 6} /></L>
      {o.coast && <L p={0.3}><g opacity={0.9}>{[-900, -500, -100].map((x, i) => <Barjeel key={i} x={x} y={-120} s={0.35} seed={i + 2} lit={k === 'night' ? 0.8 : 0} />)}</g></L>}
      {o.cargo && <L p={0.7}><g transform={`translate(${-900 + clamp((f - 10) / 50) * 260},-90) scale(0.55)`}><Liner x={0} y={0} f={f + 40} lit={0.2} dir={-1} /></g></L>}
      <L p={o.far ? 0.6 : 0.9}>
        <g transform={`translate(${o.sx ?? 0},${(o.sy ?? 0) + sink * 260}) scale(${far})`} opacity={1 - clamp((sink - 0.85) / 0.15)}>
          <Liner x={0} y={0} f={f} fire={fire} list={list} lit={o.lit ?? (k === 'night' ? 0.9 : 0.4)} burnt={o.burnt ?? fire * 0.6} smoke={o.storm ? 1 : 0} />
        </g>
        {o.tow && <g transform={`translate(${900 + Math.sin(f / 30) * 10},${20}) scale(0.55)`}><path d={`M-700,-120 Q-300,${-40 + Math.sin(f / 12) * 20} 0,-80`} stroke="#3A2A22" strokeWidth={10} fill="none" /><Boat x={160} y={0} s={1.5} f={f} n={2} color="#2F4A5A" oars={false} /></g>}
      </L>
      {(o.boats ?? 0) > 0 && <L p={1.05}>{Array.from({ length: o.boats }, (_, i) => <Boat key={i} x={-1000 + i * 520 + ((f * (0.8 + rnd(i) * 0.6)) % 300)} y={180 + (i % 2) * 70} s={0.75} f={f} seed={i + 3} n={2 + (i % 3)} />)}</L>}
      {o.dhows && <L p={1}>{[0, 1, 2].map((i) => <Dhow key={i} x={-1100 + i * 700 + f * 2.4} y={140 + i * 40} s={0.45} f={f} seed={i} crew={3} />)}</L>}
      <L p={1.3}><Sea k={k} y={230} rows={3} gap={90} amp={o.storm ? 30 : 12} /></L>
      {o.flot && <L p={1.2}><Flotsam f={f} y={240} /></L>}
      {o.rain && <Rain amount={0.8} />}
      {o.storm && <Wind amount={0.8} leaves={false} />}
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {o.lightning && <Lightning at={[Math.round(len * 0.4)]} x={0.8} />}
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. on deck ----------
/** o: k, mood calm|storm|panic|smoke|hug|look, n people, wave (someone waves to shore) */
export const Deck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'day'] ?? 'noon';
  const mood = o.mood ?? 'calm';
  const tE = at(tw(o.n, o.w, 0.35));
  const panic = mood === 'panic' || mood === 'smoke';
  const n = o.people ?? 5;
  const c: Cam = { x: o.cx ?? 0, y: -380, w: 2000, h: 1125 };
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} shake={o.shakeOn && f > tE && f < tE + 20 ? 22 : mood === 'storm' ? 4 : 0} vignette={0.5}>
      <Sky k={k} horizon={-60} stars={k === 'night'} moon={k === 'night' ? [600, -800] : null} sun={k === 'noon' || k === 'peach' ? [-600, -700, 70] : null} />
      <Clouds k={k} y={-900} n={6} speed={mood === 'storm' ? 40 : 8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={mood === 'storm' ? 16 : 6} />{o.shore && <g>{[-700, -200, 400].map((x, i) => <Barjeel key={i} x={x + f * 0.4} y={-60} s={0.28} seed={i + 5} />)}</g>}</L>
      {/* deck: planks, the white wall of the superstructure, portholes */}
      <L p={0.85}>
        <rect x={-2000} y={-760} width={4000} height={560} fill={mood === 'smoke' ? '#8A7E78' : '#EDE6D6'} stroke="#2a1420" strokeWidth={5} transform={`rotate(${Math.sin(f / 31) * 1.2})`} />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-1800 + i * 280} cy={-560} r={36} fill={k === 'night' || k === 'storm' ? '#FFD98A' : '#3A4A5A'} stroke="#2a1420" strokeWidth={4} opacity={mood === 'smoke' && f > tE ? 0.3 : 1} />)}
        <rect x={-2000} y={-200} width={4000} height={1200} fill="#B9754A" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2000,${-200 + i * 40} L2000,${-200 + i * 40}`} stroke="#9C5F3A" strokeWidth={4} />)}
      </L>
      <L>
        {Array.from({ length: n }, (_, i) => {
          const x = -760 + (i * 1520) / Math.max(1, n - 1) + (rnd(i * 3) - 0.5) * 80;
          const wk = panic ? run(f + i * 7, { dir: i % 2 ? 1 : -1, cps: 1.4 }) : null;
          const base = mood === 'storm' ? EMO.worried : panic ? EMO.scared : mood === 'hug' ? EMO.tender : mood === 'sad' ? EMO.grieving : EMO.warm;
          const pose = kfPose(f, [[0, { ...base, ...(mood === 'look' ? G.point : mood === 'hug' && i % 2 ? G.reach : mood === 'storm' ? G.protect : {}) }], [Math.max(1, tE), { ...base, ...(panic ? G.face : mood === 'calm' ? G.chest : {}) }]]);
          const p = wk ? { ...pose, ...wk.pose } : { ...pose, headTilt: Math.sin(f / 20 + i) * 4, talk: mood === 'calm' && i % 2 ? 1 : 0 };
          const dx = wk ? ((wk.dx + i * 200) % 1800) - 900 : Math.sin(f / 40 + i) * 14;
          return <Puppet key={i} look={pax(i + (o.seed ?? 0))} pose={p} x={wk ? dx : x + dx} y={(i % 2) * 40} s={pax(i + (o.seed ?? 0)).child ? 0.95 : 1} frame={f + i * 5} />;
        })}
      </L>
      {mood === 'smoke' && <L p={0.95}>{Array.from({ length: 8 }, (_, i) => { const ph = ((f / 40 + rnd(i)) % 1); return <circle key={i} cx={-1200 + rnd(i * 2) * 2400} cy={-200 - ph * 900} r={140 + ph * 200} fill="#3A3238" opacity={0.5 * (1 - ph) * clamp((f - tE + 20) / 20)} />; })}<Glow x={-500} y={-300} r={700} color="#FF7A2E" o={0.4} /></L>}
      {/* railing in the foreground */}
      <L p={1.3}><rect x={-2200} y={260} width={4400} height={22} fill="#F4F0E6" stroke="#2a1420" strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-2200 + i * 180} y={270} width={14} height={300} fill="#F4F0E6" stroke="#2a1420" strokeWidth={3} />)}</L>
      {mood === 'storm' && <><Rain amount={0.9} /><Wind amount={0.8} leaves={false} /></>}
      {k === 'night' && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the bridge ----------
/** o: k, storm, spin (wheel spins loose after cue), order (captain shouts), emo */
export const Bridge = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'storm'] ?? 'storm';
  const tE = at(tw(o.n, o.w, 0.35));
  const spin = o.spin ? Math.max(0, f - tE) * 9 : Math.sin(f / 18) * 12;
  const dark = o.dark && f > tE ? 0.6 : 0;
  const pose = kfPose(f, [[0, { ...(EMO[o.emo ?? 'determined']), lhx: -60, lhy: -300, rhx: 70, rhy: -300 }], [Math.max(1, tE), { ...(o.order ? EMO.shocked : EMO[o.emo ?? 'determined']), ...(o.order ? G.raise : { lhx: -60, lhy: -300, rhx: 70, rhy: -300 }), talk: o.order ? 1 : 0 }]]);
  return (
    <Scene cam={move(f, len, { x: 60, y: -380, w: 1500, h: 845 }, o.v ?? 0)} shake={o.spin && f > tE && f < tE + 20 ? 20 : 3}>
      <L p={0.5}>
        <Wall color="#3A4A5A" stripe="#2E3C4A" floorY={60} wain="#2B3440" />
        <Window x={0} y={-520} w={1400} h={420} curtain="#2B3440" frame="#1E2A34">
          <g transform="translate(0,-520)"><rect x={-700} y={-210} width={1400} height={420} fill={k === 'night' ? '#141A3A' : '#3A4E6E'} />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-700,${-20 + i * 40 + Math.sin(f / 10 + i) * 16} Q0,${-50 + i * 40 + Math.sin(f / 12 + i) * 22} 700,${-20 + i * 40}`} stroke="#9FC8D8" strokeWidth={5} fill="none" opacity={0.6} />)}
            {o.storm && <Rain amount={0.7} />}
          </g>
        </Window>
      </L>
      <L>
        <Puppet look={DC.captain} pose={pose} x={-40} y={40} frame={f} />
        <g transform={`translate(-40,-260) rotate(${spin})`}>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0,0 L0,-170" stroke="#6A4630" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}<circle r={130} fill="none" stroke="#8A5636" strokeWidth={26} /><circle r={30} fill="#C9A24A" stroke="#2a1420" strokeWidth={4} /></g>
        {o.officer && <Puppet look={DC.officer} pose={kfPose(f, [[0, { ...EMO.worried, ...G.point }], [Math.max(1, tE), { ...EMO.scared, ...G.face }]])} x={460} y={60} frame={f + 9} />}
      </L>
      <L p={1.3}><OilLamp x={-620} y={180} s={1.6} /></L>
      {dark > 0 && <Wash color="#0a0618" o={dark} mode="normal" />}
      {o.spin && f > tE && f < tE + 30 && <Glow x={0} y={-300} r={1200} color="#FF9A2E" o={0.45 * (1 - (f - tE) / 30)} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. map ----------
/** o: route 'draw' (draws over the shot), pins (names), focus key, oman, uk, blasts */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = { bombay: [900, 300], dubai: [330, -120], gulf: [0, -300], oman: [500, 0], all: [300, -100] }[(o.focus ?? 'all') as string] ?? [300, -100];
  const zoom = o.zoom ?? 3600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={o.route === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (o.route ?? 0)} pins={pins} oman={o.oman ? clamp((f - tE) / 20) : 0} uk={o.uk ? clamp((f - tE) / 30) : 0} blasts={o.blasts ? clamp((f - tE) / Math.max(30, len * 0.8)) : 0} /></L>
      {o.ship && <L><g transform={`translate(${1100 - clamp(f / len) * 700},${520 - clamp(f / len) * 520}) scale(0.18)`}><Liner x={0} y={0} f={f} dir={-1} /></g></L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. hull cross-section ----------
export const Hull = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const blast = o.blast ? clamp((f - tE) / 10) : 0;
  const fire = o.fire ? clamp((f - tE - (o.blast ? 10 : 0)) / 50) : 0;
  const lights = o.dark ? 1 - clamp((f - tE) / 6) : 1;
  return (
    <Scene cam={move(f, len, { x: -200, y: -260, w: 3200, h: 1800 }, o.v ?? 0)} shake={o.blast && f > tE && f < tE + 18 ? 30 * (1 - (f - tE) / 18) : 0} vignette={0.45}>
      <L><HullCut f={f} blast={blast} fire={fire} lights={lights} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the shore ----------
/** o: k, glow (fire on the horizon), launch (boats push off), people pointing, town */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'dawn'] ?? 'dawn';
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -360, w: 2100, h: 1180 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={k} horizon={-200} stars={k === 'night'} />
      {o.glow && <Glow x={600} y={-260} r={500} color="#FF7A2E" o={0.6 + Math.sin(f / 6) * 0.08} />}
      <L p={0.3}><Sea k={k} y={-200} rows={4} gap={40} amp={5} />{o.glow && <g transform="translate(600,-230) scale(0.16)"><Liner x={0} y={0} f={f} fire={1} burnt={0.6} /></g>}</L>
      <L p={0.6}>{o.town !== false && [-1200, -800, -380].map((x, i) => <Barjeel key={i} x={x} y={-40} s={0.75} seed={i + 1} lit={k === 'night' || k === 'dawn' ? 0.7 : 0} tower={i !== 1} />)}</L>
      <L><Ground y={40} color="#E7C48A" lip="#FFE6B0" />
        {o.launch && [0, 1, 2].map((i) => { const go = clamp((f - tE - i * 12) / 60); return <Boat key={i} x={200 + i * 380 + go * 500} y={60 + i * 30 - go * 40} s={0.8} f={f} seed={i + 1} n={2} />; })}
        {Array.from({ length: o.people ?? 4 }, (_, i) => {
          const pose = kfPose(f, [[0, { ...EMO.worried }], [Math.max(1, tE + i * 5), { ...EMO.shocked, ...(i % 2 ? G.point : G.face) }]]);
          const wk = o.launch && i < 2 ? walk(f + i * 9, { dir: 1, cps: 1.3 }) : null;
          return <Puppet key={i} look={i === 0 && o.sheikh ? DC.sheikhman : i % 3 === 2 ? DC.fisher : pax(i * 2 + 2)} pose={wk ? { ...pose, ...wk.pose } : { ...pose, headTilt: Math.sin(f / 25 + i) * 3 }} x={-560 + i * 260 + (wk ? wk.dx % 400 : 0)} y={60 + (i % 2) * 30} frame={f + i * 6} />;
        })}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={330} rows={2} gap={80} amp={10} /></L>
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. rescue on the water ----------
/** o: k, lifeboats (lowered, tip one), pull (hands pull people in), jump (splashes) */
export const Water = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'dawn'] ?? 'dawn';
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={k} horizon={-420} />
      <Glow x={-600} y={-500} r={800} color="#FF7A2E" o={0.35} />
      <L p={0.4}><g transform="translate(-700,-420) scale(0.5)"><Liner x={0} y={0} f={f} fire={1} burnt={0.6} list={o.list ?? 6} /></g></L>
      <L p={0.7}><Sea k={k} y={-300} rows={6} gap={50} amp={14} /></L>
      <L>
        {o.lower && <g>{[0, 1].map((i) => <Boat key={i} x={-200 + i * 620} y={-420 + clamp((f - i * 15) / 50) * 360} s={0.8} f={f} seed={i + 4} n={3} color="#E8B84A" oars={false} tip={i === 1 ? clamp((f - tE) / 25) : 0} />)}</g>}
        {o.pull && <g><Boat x={0} y={40} s={1.15} f={f} seed={2} n={3} /><Puppet look={DC.fisher} pose={kfPose(f, [[0, { ...EMO.determined, ...G.reach }], [tE, { ...EMO.determined, ...G.brace }], [tE + 20, { ...EMO.determined, ...G.reach }]])} x={-80} y={0} s={0.8} frame={f} /><Puppet look={pax(o.seed ?? 3)} pose={{ ...EMO.scared, ...G.reach, lhy: -380, rhy: -380 }} x={260} y={300 - clamp((f - tE) / 30) * 260} s={0.8} frame={f + 4} legs={false} /></g>}
        {o.jump && [0, 1, 2].map((i) => <Splash key={i} x={-500 + i * 420} y={-60} at={Math.round(len * 0.2) + i * 14} s={1.3} />)}
        {o.boats && [0, 1, 2].map((i) => <Boat key={'r' + i} x={-900 + i * 700 + f * 1.4} y={140 + (i % 2) * 60} s={0.7} f={f} seed={i + 8} n={3} />)}
      </L>
      <L p={1.25}><Sea k={k} y={240} rows={3} gap={90} amp={18} />{o.flot && <Flotsam f={f} y={250} />}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. ward: hospital, customs house, unfinished hotel ----------
export const Ward = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -360, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><Wall color={o.bare ? '#BFA98A' : '#E9E2D2'} stripe={o.bare ? '#A8916E' : '#D8CFBE'} floorY={60} wain={o.bare ? '#7A6650' : '#B8AE9C'} />
        {[-700, 0, 700].map((x, i) => <Window key={i} x={x} y={-560} w={260} h={300} curtain="#6E8C8A"><rect x={x - 130} y={-710} width={260} height={300} fill="#FFCF8A" /></Window>)}
      </L>
      <L>{[-760, -120, 520].map((x, i) => <Cot key={i} x={x} y={40 + (i % 2) * 40} s={1.3} />)}
        {[-760, -120, 520].map((x, i) => <g key={'pt' + i} transform={`translate(${x - 120},${-40 + (i % 2) * 40 + Math.sin(f / 30 + i) * 3})`}><circle r={30} fill={['#B87D55', '#C98A62', '#8E5B40'][i]} stroke="#2a1420" strokeWidth={3} /><rect x={20} y={-30} width={200} height={50} rx={20} fill="#D8E2E8" stroke="#2a1420" strokeWidth={3} /></g>)}
        {(() => { const wk = walk(f, { dir: 1, cps: 1.1 }); return <Puppet look={DC.nurse} pose={{ ...EMO.worried, ...wk.pose }} x={-900 + (wk.dx % 1800)} y={120} frame={f} />; })()}
        <Puppet look={o.helper ? DC.sheikhman : DC.fisher} pose={kfPose(f, [[0, { ...EMO.tender, ...G.reach }], [Math.round(len / 2), { ...EMO.worried, ...G.chest }]])} x={300} y={140} frame={f + 7} />
      </L>
      <L p={1.3}><Lantern x={-700} y={-80} s={1.4} /><Lantern x={760} y={-60} s={1.3} seed={3} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. the court ----------
/** o: who 'judge'|'lawyer'|'divers'|'clerk' (who talks), emo */
export const Court = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const who = o.who ?? 'judge';
  const talk = (w: string) => (who === w ? 1 : 0);
  return (
    <Scene cam={move(f, len, { x: who === 'lawyer' ? 300 : 0, y: -420, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><CourtRoom f={f} /></L>
      <L>
        <Puppet look={DC.judge} pose={kfPose(f, [[0, { ...EMO.neutral, ...G.paper, talk: talk('judge') }], [Math.max(1, tE), { ...EMO.determined, ...(who === 'judge' ? G.point : G.paper), talk: talk('judge') }]])} x={0} y={-280} s={0.9} frame={f} />
        <Puppet look={DC.lawyer} pose={kfPose(f, [[0, { ...EMO.neutral, ...G.lapel, talk: talk('lawyer') }], [Math.max(1, tE), { ...EMO.determined, ...(who === 'lawyer' ? G.dismiss : G.lapel), talk: talk('lawyer') }]])} x={720} y={120} frame={f + 5} />
        <Puppet look={who === 'divers' ? DC.diver : DC.clerk} pose={kfPose(f, [[0, { ...EMO.neutral, ...G.paper, talk: talk('divers') || talk('clerk') }], [Math.max(1, tE), { ...EMO.worried, ...G.chest, talk: talk('divers') || talk('clerk') }]])} x={-720} y={120} frame={f + 11} />
      </L>
      <L p={1.3}><Desk x={0} y={330} w={2400} color="#4A2418" /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. underwater: the wreck ----------
export const Wreck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -200, w: 2200, h: 1240 }, o.v ?? 0)} vignette={0.55}>
      <L p={0.3}><Under f={f} dark={o.dark ?? 0.3} /></L>
      <L p={0.8}><g transform="translate(-100,100) rotate(-82) scale(0.8)" opacity={0.95}><Liner x={0} y={0} f={0} burnt={1} lit={0} /></g><rect x={-2600} y={420} width={5200} height={900} fill="#C9B48A" opacity={0.8} /></L>
      <L>{o.diver !== false && <Diver x={o.dx ?? -500} y={-300} s={0.9} f={f} />}{o.plate && <g transform={`translate(200,330) rotate(${Math.sin(f / 30) * 3})`}><ellipse rx={70} ry={26} fill="#F4F0E6" stroke="#2a1420" strokeWidth={4} /><ellipse rx={40} ry={14} fill="none" stroke="#2C8C99" strokeWidth={4} /></g>}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. dark card: numbers, clocks, dates, questions ----------
/** o: clock [h,m], arabic text, bg color, floaters (memorial lanterns), question */
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const bg = o.bg ?? '#1C1430';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#2A2046" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FF7A2E'} o={0.3 + Math.sin(f / 20) * 0.05} /></L>
      {o.floaters && <L>{Array.from({ length: o.floaters }, (_, i) => <Floater key={i} x={-900 + (i % 6) * 360 + (Math.floor(i / 6) % 2) * 180} y={-80 + Math.floor(i / 6) * 160} f={f} seed={i} s={0.8 + rnd(i) * 0.3} />)}</L>}
      {o.clock && <L><g transform={`translate(${o.big ? -500 : 0},-300) scale(${E.back(clamp(f / 12))})`}><Clock x={0} y={0} r={240} h={o.clock[0]} m={o.clock[1] + clamp(f / len) * 2} /></g></L>}
      {o.ship && <L><g transform={`translate(0,${-120 + Math.sin(f / 30) * 10}) scale(0.7)`}><Liner x={0} y={0} f={f} lit={0.9} /></g></L>}
      {o.ar && <AbsoluteAr text={o.ar} f={f} />}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#D7263D" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.5} n={18} />
      {words(o, at)}
    </Scene>
  );
};
const AbsoluteAr: React.FC<{ text: string; f: number }> = ({ text, f }) => (
  <g><text x="50%" y="46%" textAnchor="middle" fontFamily={ARAB} fontWeight={800} fontSize={110} fill="#FFF4DC" opacity={clamp(f / 12)} style={{ direction: 'rtl' } as any}>{text}</text></g>
);

// ---------- 12. the Glasgow shipyard ----------
export const Yard = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 2300, h: 1295 }, o.v ?? 0)} vignette={0.4}>
      <Sky k="morning" horizon={-100} />
      <Clouds k="morning" y={-900} n={7} speed={6} />
      <L p={0.35}><Skyline y={-100} color="#7A8496" seed={5} lit={0} /></L>
      <L p={0.7}><Crane x={-900} y={0} f={f} /><Crane x={800} y={0} s={0.9} f={f} seed={4} /></L>
      <L><Ground y={0} color="#7A7068" lip="#9A9088" /><g transform="translate(0,-20) scale(1.05)"><Liner x={0} y={0} f={0} lit={0} /></g>
        {[0, 1, 2].map((i) => { const ph = (f / 8 + i * 3) % 6; return ph < 2 ? <circle key={i} cx={-300 + i * 260} cy={-60} r={10 + ph * 10} fill="#FFE07A" opacity={1 - ph / 2} /> : null; })}
        {[0, 1].map((i) => { const wk = walk(f + i * 20, { dir: i ? -1 : 1, cps: 1 }); return <Puppet key={i} look={{ ...DC.clerk, outfit: 'vest', top: '#4A5A6A', vest: '#3A4A5A', hat: 'flatcap', hatColor: '#3A3A44' }} pose={{ ...EMO.neutral, ...wk.pose }} x={(i ? 600 : -600) + (wk.dx % 300)} y={160} s={0.9} frame={f} />; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 13. the Omani mountains ----------
export const Hills = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2300, h: 1295 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={o.k === 'dusk' ? 'dusk' : 'peach'} horizon={-160} sun={[600, -500, 70]} />
      <L p={0.25}><Rocks y={-120} h={620} color="#A86B45" seed={11} /></L>
      <L p={0.55}><Rocks y={20} h={360} color="#B07A58" seed={4} /></L>
      {o.smoke && <L p={0.6}>{Array.from({ length: 6 }, (_, i) => { const ph = ((f / 70 + i / 6) % 1); return <circle key={i} cx={-200 + ph * 1400} cy={-300 - ph * 200} r={80 + ph * 140} fill="#5A4A50" opacity={0.4 * (1 - ph)} />; })}</L>}
      <L><Ground y={80} color="#D9B07A" lip="#F2D3A0" />{Array.from({ length: 3 }, (_, i) => { const wk = walk(f + i * 13, { dir: 1, cps: 0.9 }); return <Puppet key={i} look={pax(i * 5 + 2)} pose={{ ...EMO.determined, ...wk.pose }} x={-700 + i * 260 + (wk.dx % 600)} y={100} s={0.8} frame={f} />; })}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 14. the father far away ----------
export const Father = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.55}>
      <L p={0.4}><Sky k="dusk" horizon={-100} /><Skyline y={-60} color="#4A3A5A" seed={8} /></L>
      <L p={0.7}><Wall color="#6A4A5A" stripe="#5A3A4A" floorY={60} wain="#4A2A3A" /><Window x={0} y={-560} w={900} h={560} curtain="#8E3355"><g /></Window></L>
      <L><Puppet look={DC.father} pose={{ ...EMO.grieving, lhx: -52, lhy: -262, rhx: 52, rhy: -262, headTilt: Math.sin(f / 30) * 4, lids: 0.5 + Math.sin(f / 40) * 0.1 }} x={-120} y={60} frame={f} />
        <g transform={`translate(-120,${-250 + Math.sin(f / 30) * 4}) scale(0.8)`}><rect x={-70} y={-50} width={140} height={100} fill="#8A5636" stroke="#2a1420" strokeWidth={4} /><rect x={-56} y={-38} width={112} height={76} fill="#E9E2D2" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-38 + i * 25} cy={-4} r={9} fill="#B87D55" />)}</g>
      </L>
      <L p={1.3}><OilLamp x={520} y={140} s={1.7} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 15. evidence desk: file, list, suspects under a lamp ----------
/** o: file, list (passenger list with a highlighted line), suspects (silhouettes), open */
export const Evidence = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: 0, y: -260, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.65}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#2A1A24" /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.45} /></L>
      <L><rect x={-2000} y={-60} width={4000} height={1200} fill="#5A3428" />
        {o.suspects && [0, 1, 2].map((i) => <g key={i} transform={`translate(${-500 + i * 500},${-280 + Math.sin(f / 26 + i) * 4})`} opacity={0.9}><circle cx={0} cy={-200} r={70} fill="#120A14" /><path d="M-130,0 Q-120,-130 0,-130 Q120,-130 130,0 Z" fill="#120A14" /></g>)}
        {o.file && <CaseFile x={o.list ? -420 : 0} y={180} s={1.1} rot={-4} open={o.open ? clamp((f - tE) / 20) : 0} />}
        {o.list && <PaperList x={o.file ? 460 : 0} y={120} s={0.75} f={f} hi={o.hi ?? 7} />}
        {o.tray && <g transform="translate(0,200)"><rect x={-300} y={-40} width={600} height={80} rx={10} fill="#8A8E96" stroke="#2a1420" strokeWidth={5} /><text x={0} y={18} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={36} fill="#2a1420">EVIDENCE</text></g>}
        <g transform="translate(0,-760)"><path d="M0,-400 L0,0" stroke="#2a1420" strokeWidth={6} /><path d="M-110,60 L110,60 L60,0 L-60,0 Z" fill="#3A5A4A" stroke="#2a1420" strokeWidth={5} transform={`rotate(${Math.sin(f / 35) * 4})`} /></g>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 16. title card with the channel's Arabic line ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#0E0A1C" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#FF7A2E" o={0.35} /></L>
      <L p={0.7}><g transform={`translate(0,${-40 + Math.sin(f / 30) * 8}) scale(0.6)`} opacity={0.5}><Liner x={0} y={0} f={f} fire={0.6} lit={0.8} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'سفينة دارا'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#FFC93C" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'M.V. DARA · 1961'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
