// The Qarmatians 930: this film's own shot templates (T(options) -> Shot). Every shot moves the camera and every figure
// acts; events land on a cue word (o.w, or `at` in Video.tsx). Respect: the Kaaba is shown only from outside; no blows,
// no bodies: the living flee, the courtyard is shown empty.
//   Haram    the courtyard: Kaaba, Hijr, Maqam, colonnade, Mecca's hills; tawaf ring; modes calm / attack / empty / touch
//   Valley   Mecca in its valley from a ridge: houses, the Haram small in the middle, a camp, riders, a garrison at the pass
//   Corner   close on the Kaaba's corner: the stone in / crack / gone / frame, pilgrims beside it
//   Walled   a walled city (Basra, Kufa, Baghdad): riders at the walls, smoke, the iron gates taken, a column leaving
//   Caravan  the desert road: a camel column; raid, turn back, captives, loot, a sack on a camel, an ambush in a pass
//   KMosque  the Kufa mosque at night: the sack falls between the columns, a man opens it, a note
//   QMapS    the Arabia map with pins and routes drawn on cue
//   Sky2     the night sky over the desert: the two planets draw together, riders below
//   Smith    the goldsmiths' bench: hammering the silver frame, sparks
//   QProp    close objects: pieces, frame, bowl, sack, note, letter, chest, sandals, verse, book, gate, compound
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Sky } from '../engine/nature';
import { Ground, OilLamp } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { Fire, Letter, LN, Rocks } from './gulfkit';
import { Dunes, Dust, MudFort, MudHouse, Sheet, Shield, Sword, Tent } from './bbkit';
import { Grove, Mosque } from './duwkit';
import { Book } from './rkkit';
import { Camel, Chest, Rider } from './qkit';
import { Arcade, ArabiaMap, Bowl, Bridge, City, Colonnade, HHouse, Hijr, IronGate, Kaaba, Maqam, MHills, Pieces, Planets, Sack, Sandals, isFighter, mapXY, qlook } from './qmkit';
import { O, SK, act, dark, move, sandC, tw, words } from './shots';
import { zlook } from './znkit';

// ---------- acting ----------
type Who = [string | number, string, number, number?, number?];
const holdsQ = (c: string | number, a: string) => (isFighter(c) && !['sit', 'talk', 'listen', 'grieve', 'read', 'nod', 'walk'].includes(a) ? { holdR: <Sword rot={a === 'raise' || a === 'charge' ? -30 : -8} />, holdL: <Shield s={0.8} c="#5A3A2A" /> } : {});
/** a row of figures (o.who); walk/run/charge/flee move them; x is the start */
export const castQ = (o: O, f: number, tE: number, ys = 40, scale = 1) => (o.who ?? []).map(([c, a, x, y, s]: Who, i: number) => {
  const go = a === 'walk' || a === 'run' || a === 'charge' || a === 'flee';
  const dirX = a === 'flee' ? (o.fleeDir ?? -1) : (o.dirX ?? (x < 0 ? 1 : -1));
  const wk = go ? (a === 'walk' ? walk(f + i * 9, { dir: dirX }) : run(f + i * 7, { dir: dirX })) : null;
  const pose = wk ? { ...(a === 'charge' ? { ...EMO.determined, browIn: 8, open: 0.5 } : a === 'flee' ? EMO.scared : EMO.determined), ...wk.pose, ...(a === 'charge' ? { rhx: 70, rhy: -470 } : {}) } : act(f, a, i, tE);
  const speed = a === 'walk' ? 2.2 : a === 'charge' ? 9 : 7;
  const t0 = a === 'charge' || a === 'flee' ? Math.max(0, f - Math.max(0, tE)) : f;
  const dx = go ? dirX * Math.min(t0 * speed, o.maxRun ?? 1e9) : Math.sin(f / 40 + i) * 10;
  return <Puppet key={i} look={zlook(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * scale} frame={f + i * 5} {...holdsQ(c, a)} />;
});
const frame16 = (c: number, w: number, y: number) => ({ x: c, y, w, h: w * 0.5625 });

// ---------- the Haram ----------
/** o: k, mode calm|attack|empty|touch, door (1/0, or 'off' to remove on cue), stone in|crack|gone|frame (animates on cue),
 *  n (pilgrims in the ring), raiders, cx/cy/cw, sandals, lit (night lamps) */
export const Haram = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k) || k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  const mode = o.mode ?? 'calm';
  const doorV = o.door === 'off' ? 1 - clamp((f - tE) / 20) : (o.door ?? 1);
  const st = o.stone ?? 'in';
  const stT = st === 'in' ? 1 : o.stoneAnim ? clamp((f - tE) / 24) : 1;
  const KX = 0, KY = 0, KS = 1;
  const n = mode === 'empty' ? 0 : (o.pilgrims ?? 22);
  const ring = (front: boolean) => Array.from({ length: n }, (_, i) => {
    const th0 = (i / n) * Math.PI * 2;
    const flee = mode === 'attack' ? clamp((f - tE - (i % 5) * 3) / 30) : 0;
    const th = th0 - (mode === 'attack' ? 0 : f * 0.006);
    const R = 1050 + (i % 3) * 140 + flee * 900, r = 330 + (i % 3) * 50 + flee * 260;
    const px = KX + 200 + Math.cos(th) * R, py = KY + 80 + Math.sin(th) * r;
    const isFront = Math.sin(th) > 0;
    if (isFront !== front) return null;
    const sc = 0.24 + (Math.sin(th) + 1) * 0.03;
    const dir = Math.cos(th) > 0 ? 1 : -1;
    const wk = mode === 'attack' ? run(f + i * 7, { dir }) : walk(f + i * 9, { dir: -Math.sin(th) > 0 ? 1 : -1, cps: 0.8 });
    const pose = mode === 'touch' ? { ...EMO.tender, headTilt: Math.sin(f / 20 + i) * 4, ...G.reach } : mode === 'attack' ? { ...EMO.scared, ...wk.pose } : { ...EMO.tender, ...wk.pose, lids: 0.35 };
    return <Puppet key={i} look={qlook('p' + i)} pose={pose} x={px} y={py} s={sc} frame={f + i * 5} />;
  });
  const raiders = mode === 'attack' ? Array.from({ length: o.raiders ?? 6 }, (_, i) => {
    const side = i % 2 ? 1 : -1; const p = clamp((f - tE + 10 - i * 4) / 50);
    const x = side * (2300 - p * 700) + side * (i * 60), y = 260 + (i % 3) * 60;
    const wk = walk(f + i * 9, { dir: -side });
    return <Puppet key={'r' + i} look={qlook('q' + i)} pose={{ ...EMO.determined, browIn: 8, ...wk.pose, rhx: 70, rhy: -440 }} x={x} y={y} s={0.34} frame={f + i * 5} holdR={<Sword rot={-20} />} holdL={<Shield s={0.8} c="#5A3A2A" />} />;
  }) : null;
  const c = o.cw ? frame16(o.cx ?? 0, o.cw, o.cy ?? -560) : frame16(o.cx ?? 150, 4200, o.cy ?? -560);
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-500} sun={nt ? null : [-900, -1500, 90]} moon={dark(k) ? [900, -1500] : null} stars={dark(k)} />
      <Clouds k={k} y={-1700} n={4} speed={5} />
      <L p={0.25}><MHills y={-520} h={700} dark={nt ? 0.8 : 0} seed={5} /></L>
      <L p={0.4}><MHills y={-420} h={420} dark={nt ? 0.7 : 0} seed={9} color="#8A6A54" />{[-2200, -1500, 1600, 2300].map((x, i) => <HHouse key={i} x={x} y={-400} s={0.8} seed={i} dark={nt ? 0.6 : 0} lit={dark(k) ? 1 : 0} />)}</L>
      <L p={0.6}><Colonnade y={-260} s={1.2} dark={nt ? 0.6 : 0} lit={o.lit ? 1 : 0} x0={-3200} x1={3400} /></L>
      <L p={0.85}><rect x={-3600} y={-260} width={7200} height={1400} fill={nt ? '#8A8296' : '#EDE2CC'} />
        <ellipse cx={200} cy={80} rx={1500} ry={430} fill={nt ? '#9A92A6' : '#F6EEDC'} opacity={0.8} />
        {ring(false)}
        <Hijr x={480} y={-150} s={0.8} />
        <Kaaba x={KX} y={KY} s={KS} door={doorV} stone={st} t={stT} f={f} dark={nt ? 0.6 : 0} />
        <Maqam x={-260} y={230} s={1.1} f={f} />
        {ring(true)}
        {raiders}
        {(o.sandals || mode === 'empty') && [[-900, 420, 10], [700, 520, -30], [1300, 380, 50], [-300, 600, -10]].map(([x, y, r], i) => <Sandals key={i} x={x} y={y} s={0.9} rot={r} />)}
        {castQ(o, f, tE, 300, o.scale ?? 0.34)}
      </L>
      {mode === 'empty' && <Motes o={0.35} n={10} color="#E8E0D0" />}
      {k === 'dusk' && <Wash color="#6A3A6A" o={0.12} />}
      {dark(k) && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- Mecca from a ridge ----------
/** o: k, riders (a column entering from the right on cue: 'enter', or 'wait' on the ridge), camp (fires outside at night), garrison (men at the pass), flee (people leaving with bundles), empty */
export const Valley = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const rp = o.riders === 'enter' ? clamp((f - tE + 20) / Math.max(40, len - tE)) : 0;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? 0, o.cw ?? 3600, o.cy ?? -500), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-600} sun={nt ? null : [900, -1300, 90]} moon={nt ? [-900, -1400] : null} stars={nt} />
      <Clouds k={k} y={-1500} n={4} speed={5} />
      <L p={0.25}><MHills y={-520} h={760} dark={nt ? 0.8 : 0} seed={2} /></L>
      <L p={0.45}>
        <rect x={-3200} y={-540} width={6400} height={700} fill={nt ? '#5A4E62' : '#C8A880'} />
        {Array.from({ length: 16 }, (_, i) => <HHouse key={i} x={-2300 + i * 300 + (i % 2) * 60} y={-330 - (i % 3) * 70} s={0.5} seed={i} dark={nt ? 0.6 : 0} lit={nt ? (i % 3 ? 1 : 0) : 0} />)}
        <g transform="translate(0,-200)"><rect x={-700} y={-170} width={1400} height={200} fill={nt ? '#6A6278' : '#EDE2CC'} stroke={LN} strokeWidth={5} /><Colonnade y={-130} x0={-700} x1={700} s={0.3} dark={nt ? 0.6 : 0} /><Kaaba x={-40} y={0} s={0.17} dark={nt ? 0.6 : 0} door={o.door ?? 1} stone={o.stone ?? 'in'} f={f} /></g>
        {Array.from({ length: 6 }, (_, i) => <HHouse key={'f' + i} x={-1900 + i * 760} y={-40} s={0.55} seed={i + 5} dark={nt ? 0.6 : 0} lit={nt ? (i % 2) : 0} />)}
        <path d="M-3200,160 L-3200,-760 L-2300,-420 L-1700,160 Z" fill={nt ? '#3A3048' : '#7A5E4E'} stroke={LN} strokeWidth={6} />
        <path d="M3400,160 L3400,-760 L2500,-420 L1900,160 Z" fill={nt ? '#3A3048' : '#7A5E4E'} stroke={LN} strokeWidth={6} />
        {o.camp && [-1700, -1350, 1350, 1700].map((x, i) => <g key={i}><Tent x={x} y={120} s={0.5} seed={i} lit={nt ? 1 : 0} /><Fire x={x + 160} y={130} s={0.6} f={f + i * 7} seed={i} /></g>)}
      </L>
      <L p={0.9}><Ground y={60} color={nt ? '#6A5A6A' : '#C8A880'} lip={nt ? '#8A7A8A' : '#E2C8A0'} />
        {o.riders && Array.from({ length: o.nr ?? 6 }, (_, i) => <Rider key={i} x={(o.riders === 'wait' ? 400 : 2200 - rp * 1900) + i * 300} y={200 + (i % 2) * 40} s={0.6} f={f} look={qlook('q' + i)} mount={i % 3 ? 'camel' : 'horse'} seed={i} dir={-1} walk={o.riders === 'enter'} raise={o.raise && i % 2 === 0} dark={nt ? 0.5 : 0} />)}
        {o.garrison && Array.from({ length: 4 }, (_, i) => <Puppet key={'g' + i} look={qlook(i === 0 ? 'governor' : 'guard')} pose={act(f, i === 0 ? 'order' : 'guard', i, tE)} x={-1300 + i * 200} y={180} s={0.6} frame={f + i * 4} holdR={i ? <Sword rot={-10} /> : undefined} />)}
        {o.flee && Array.from({ length: 5 }, (_, i) => { const wk = walk(f + i * 9, { dir: -1 }); return <Puppet key={'f' + i} look={qlook(i === 2 ? 'woman' : 'm' + i)} pose={{ ...EMO.worried, ...wk.pose, lhx: -40, lhy: -300 }} x={-200 - i * 240 - f * 2.2} y={220 + (i % 2) * 30} s={0.6} frame={f + i * 5} holdL={<g transform="translate(-10,-30)"><ellipse rx={60} ry={42} fill="#C9B48A" stroke={LN} strokeWidth={4} /></g>} />; })}
        {castQ(o, f, tE, 220, o.scale ?? 0.6)}
      </L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the corner ----------
/** o: k, stone in|crack|gone|frame, anim (animate on cue), who (pilgrims beside, scale ~0.9), shake on crack */
export const Corner = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k) || k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.4));
  const st = o.stone ?? 'in';
  const t = o.anim ? clamp((f - tE) / 24) : 1;
  const shake = st === 'crack' && f > tE && f < tE + 14 ? 5 : 0;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? -420, o.cw ?? 1500, o.cy ?? -260), o.v ?? 0)} shake={shake} vignette={0.55}>
      <Sky k={k} horizon={-500} sun={nt ? null : [-900, -900, 70]} stars={dark(k)} />
      <L p={0.5}><Colonnade y={-200} s={1} dark={nt ? 0.6 : 0} x0={-2400} x1={-500} /></L>
      <L p={0.85}><rect x={-3000} y={-200} width={6000} height={1400} fill={nt ? '#8A8296' : '#EDE2CC'} />
        <Kaaba x={150} y={60} s={1} stone={st} t={t} f={f} dark={nt ? 0.5 : 0} spout={false} />
        {castQ(o, f, tE, 120, o.scale ?? 0.6)}
      </L>
      {st === 'frame' && <Glow x={-300} y={-110} r={300} color="#FFFFFF" o={0.25 * t} />}
      {dark(k) && <Wash color="#1a1440" o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- a walled city ----------
/** o: k, city basra|kufa|baghdad (colours), riders ('arrive' / 'wait'), burn (on cue), gate shut|open|gone, leave (a loaded column goes left), gates (iron gates on camels) */
export const Walled = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'dawn'] ?? 'dawn';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const col = o.city === 'baghdad' ? ['#E2CC9E', '#2E6E9E'] : o.city === 'kufa' ? ['#C8A878', '#3E8E8A'] : ['#D8B48A', '#4A8A6A'];
  const burn = o.burn ? clamp((f - tE) / 40) : 0;
  const rp = o.riders === 'arrive' ? clamp((f + 10) / Math.max(40, len * 0.9)) : 1;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? 0, o.cw ?? 3200, o.cy ?? -500), o.v ?? 0)} shake={burn > 0 && burn < 0.3 ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-300} sun={nt ? null : [-1000, -900, 90]} moon={nt ? [900, -1200] : null} stars={nt} />
      <Clouds k={k} y={-1300} n={4} speed={5} />
      <L p={0.35}>{o.city !== 'kufa' && <Grove y={-280} n={10} s={1.1} seed={6} dark={nt ? '#2A2440' : undefined} />}</L>
      <L p={0.55}><City x={0} y={-150} s={0.9} f={f} dark={nt ? 0.6 : 0} burn={burn} gate={o.gate ?? 'shut'} color={col[0]} dome={col[1]} /></L>
      <L p={0.85}><Ground y={30} color={nt ? '#6A5A6A' : sandC(k)} lip={nt ? '#8A7A8A' : '#F2D3A0'} />
        {o.riders && Array.from({ length: o.nr ?? 6 }, (_, i) => <Rider key={i} x={-2400 + rp * 1500 + i * 330} y={180 + (i % 2) * 50} s={0.75} f={f} look={qlook('q' + i)} mount={i % 3 === 1 ? 'camel' : 'horse'} seed={i} dir={1} walk={o.riders === 'arrive' && rp < 1} raise={o.raise && i % 2 === 0} dark={nt ? 0.5 : 0} />)}
        {(o.leave || o.gates) && Array.from({ length: 4 }, (_, i) => { const x = 600 + i * 420 - f * 2.4; return <g key={'c' + i}><Camel x={x} y={220} s={0.75} f={f} dir={-1} seed={i} walk />{o.gates && i === 0 ? <IronGate x={x} y={20} s={0.55} rot={-4} /> : <g transform={`translate(${x},40)`}><rect x={-70} y={-60} width={140} height={70} rx={10} fill={['#8A6A4A', '#6A5A3A', '#9A7A5A'][i % 3]} stroke={LN} strokeWidth={4} /></g>}</g>; })}
        {castQ(o, f, tE, 200, o.scale ?? 0.8)}
      </L>
      {o.dust && <L p={1.05}><Dust x0={-2000} x1={1600} y={260} f={f} o={0.45} /></L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the desert road ----------
/** o: k, mode walk|raid|turn|captives|loot|ambush, camels n, guards, sack (a dark bundle on the lead camel), gate (iron gates), pass (rocky pass), lone (a single camel), alone */
export const Caravan = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'walk';
  const dir = mode === 'turn' ? -1 : (o.dir ?? 1);
  const nc = o.camels ?? (o.lone ? 1 : 5);
  const sp = 2.2;
  const raidP = mode === 'raid' ? Math.max(0, f - tE) : 0;
  const amb = mode === 'ambush' ? E.soft(clamp((f - tE) / 30)) : 0;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? 0, o.cw ?? 2300, o.cy ?? -380), o.v ?? 0)} shake={mode === 'raid' && raidP > 0 && raidP < 30 ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-180} sun={nt ? null : [dir > 0 ? 900 : -900, -700, 90]} moon={nt ? [700, -800] : null} stars={nt} />
      <Clouds k={k} y={-940} n={3} speed={5} />
      <L p={0.3}>{o.pass ? <Rocks y={-160} h={520} color={nt ? '#4A3A5A' : '#8A6A54'} seed={17} /> : <Dunes y={-140} color={nt ? '#5E5672' : k === 'dusk' ? '#C49068' : '#D9B07A'} seed={5} h={130} />}</L>
      {o.palms && <L p={0.5}><Grove y={-90} x0={1000} x1={2600} n={5} s={1} seed={4} dark={nt ? '#201A30' : undefined} /></L>}
      <L p={0.85}><Ground y={30} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F7DDA8'} />
        {Array.from({ length: nc }, (_, i) => {
          const x = (o.lone ? -200 : -1600 + i * 520) * dir + f * sp * dir - (dir < 0 ? 0 : 0);
          const lk = (mode === 'walk' || mode === 'raid' || mode === 'turn') && !o.sack && !o.gate ? qlook('p' + i) : qlook('q' + i);
          const cy0 = 180 + (i % 2) * 30 - 215 + Math.abs(Math.sin(f / 9 + i)) * 4;
          const ld = (o.sack && i === 0) ? <Sack x={x - 10 * dir} y={cy0 + 20} s={0.5} /> : (o.gate && i === 1) ? <IronGate x={x} y={cy0 - 40} s={0.45} /> : (mode === 'loot' && i % 2) ? <g transform={`translate(${x},${cy0})`}><rect x={-80} y={-60} width={160} height={70} rx={10} fill="#8A6A4A" stroke={LN} strokeWidth={4} /></g> : null;
          return <g key={i}>{ld ? <><Camel x={x} y={180 + (i % 2) * 30} s={0.8} f={f} dir={dir as 1 | -1} seed={i} walk dark={nt ? 0.5 : 0} />{ld}</> : <Rider x={x} y={180 + (i % 2) * 30} s={0.8} f={f} look={lk} mount="camel" seed={i} dir={dir as 1 | -1} walk dark={nt ? 0.5 : 0} pose={{ ...(mode === 'raid' && raidP > 0 ? EMO.scared : EMO.warm), headTilt: Math.sin(f / 30 + i) * 5, lhx: 40, lhy: -240, rhx: 60, rhy: -250 }} />}</g>;
        })}
        {o.guards && Array.from({ length: 3 }, (_, i) => <Rider key={'g' + i} x={(-1300 + i * 900) * dir + f * sp * dir} y={300} s={0.75} f={f} look={qlook('guard')} mount="horse" seed={i + 4} dir={dir as 1 | -1} walk dark={nt ? 0.5 : 0} />)}
        {mode === 'raid' && Array.from({ length: o.raiders ?? 5 }, (_, i) => <Rider key={'r' + i} x={2600 + i * 260 - raidP * 14} y={260 + (i % 2) * 60} s={0.8} f={f} look={qlook('q' + i)} mount={i % 2 ? 'camel' : 'horse'} seed={i + 2} dir={-1} run raise={i % 2 === 0} dark={nt ? 0.5 : 0} />)}
        {mode === 'raid' && raidP > 0 && Array.from({ length: 4 }, (_, i) => { const r = run(f + i * 7, { dir: -1 }); return <Puppet key={'p' + i} look={qlook('p' + (i + 3))} pose={{ ...EMO.scared, ...r.pose }} x={-200 - i * 220 - raidP * 7} y={340 + (i % 2) * 30} s={0.6} frame={f + i * 5} />; })}
        {mode === 'captives' && Array.from({ length: 5 }, (_, i) => { const wk = walk(f + i * 9, { dir: 1 }); return <Puppet key={'c' + i} look={qlook(i % 2 ? 'courtier' : 'm' + i)} pose={{ ...EMO.grieving, ...wk.pose, lhx: -10, lhy: -250, rhx: 10, rhy: -250 }} x={-1200 + i * 260 + f * 2.2} y={330} s={0.6} frame={f + i * 5} />; })}
        {mode === 'captives' && <Rider x={-1500 + f * 2.2} y={300} s={0.75} f={f} look={qlook('q2')} mount="horse" seed={3} dir={1} walk />}
        {castQ(o, f, tE, 300, o.scale ?? 0.65)}
      </L>
      {mode === 'ambush' && <L p={0.95}>{Array.from({ length: 6 }, (_, i) => <Puppet key={'h' + i} look={qlook('h' + i)} pose={act(f, i % 2 ? 'raise' : 'guard', i, 0)} x={-1500 + i * 560} y={-30 + (1 - amb) * 500 + (i % 2) * 40} s={0.6} frame={f + i * 4} holdR={<Sword rot={-30} />} holdL={<Shield s={0.8} c="#6A4A2A" />} />)}</L>}
      {mode === 'ambush' && <L p={1.0}><Rocks y={180} h={200} color={nt ? '#3A2E40' : '#7A5A48'} seed={23} /></L>}
      {(mode === 'raid' && raidP > 0) && <L p={1.05}><Dust x0={0} x1={2600} y={300} f={f} o={0.5} /></L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      <L p={1.3} blur={3}><Dunes y={480} color={sandC(k)} seed={11} h={100} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- the Kufa mosque ----------
/** o: drop (the sack falls on cue), open (it is opened on cue), who (a man finds it), day */
export const KMosque = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const night = !o.day;
  const dp = o.drop ? E.out(clamp((f - tE) / 12)) : 1;
  const op = o.open ? clamp((f - tE) / 24) : 0;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? 150, o.cw ?? 2000, o.cy ?? -380), o.v ?? 0)} shake={o.drop && f > tE + 10 && f < tE + 18 ? 4 : 0} vignette={0.6}>
      <L p={0.5}><Arcade y={60} f={f} night={night} /></L>
      <L><rect x={-2600} y={60} width={5200} height={1000} fill={night ? '#7A6E8A' : '#D8C8A6'} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2600,${120 + i * 70} L2600,${120 + i * 70}`} stroke={night ? '#3A3048' : '#C8B890'} strokeWidth={4} />)}
        <Sack x={o.sx ?? 300} y={250 - (1 - dp) * 900} s={1} rot={(1 - dp) * 30} open={op} />
        {castQ(o, f, tE, 260, o.scale ?? 0.9)}
      </L>
      {night && <Wash color="#1a1440" o={0.12} />}<Glow x={300} y={0} r={500} color="#FFC870" o={0.18} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- the map ----------
/** o: pins [], routes {key: 'draw'|n}, focus all|iraq|east|hijaz|wide, news, bahrayn, ifriqiya, iraq */
export const QMapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const F: Record<string, [number, number, number]> = { all: [-100, -350, 3900], iraq: [-50, -950, 2300], east: [350, -350, 2400], hijaz: [-500, -100, 2600], wide: [-300, -500, 4800], gulf: [300, -500, 2600] };
  const [fx, fy, zoom] = F[o.focus ?? 'all'] ?? F.all;
  const pins: Record<string, number> = {}; (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {}; Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const z = o.zoom ?? zoom;
  return (
    <Scene cam={move(f, len, { x: fx, y: fy, w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><ArabiaMap f={f} pins={pins} routes={routes} news={o.news ? clamp((f - tE) / 90) : 0} bahrayn={o.bahrayn ? clamp((f - tE) / 20) : 0} ifriqiya={o.ifriqiya ? clamp((f - tE) / 15) : 0} iraq={o.iraq ? clamp((f - tE) / 20) : 0} /></L>
      {o.marker && (() => { const v = clamp((f - tE) / Math.max(20, len * 0.8)); return null; })()}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the night sky ----------
/** o: planets (draw together on cue), riders (a column below), star (one bright star) */
export const Sky2 = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, frame16(0, o.cw ?? 2600, -700), o.v ?? 0)} vignette={0.6}>
      <Sky k="night" horizon={-150} moon={null} stars />
      {o.planets && <L p={0.15}><Planets x={0} y={-280} t={E.inOut(clamp((f - tE + 20) / Math.max(30, len - tE)))} f={f} /></L>}
      {o.star && <L p={0.15}><Glow x={250} y={-300} r={160 + Math.sin(f / 10) * 20} color="#FFF6E0" o={0.6} /><circle cx={250} cy={-300} r={14} fill="#FFFFFF" /></L>}
      <L p={0.4}><Dunes y={-120} color="#4E4662" seed={8} h={140} /></L>
      <L p={0.85}><Ground y={30} color="#5A4E66" lip="#7A6E86" />
        {o.riders && Array.from({ length: 5 }, (_, i) => <Rider key={i} x={-1400 + i * 420 + f * 2} y={180} s={0.7} f={f} look={qlook('q' + i)} mount={i % 2 ? 'camel' : 'horse'} seed={i} dir={1} walk dark={0.55} />)}
        {castQ(o, f, tE, 200, o.scale ?? 0.7)}
      </L>
      <Wash color="#1a1440" o={0.25} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- the goldsmiths ----------
export const Smith = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const fr = clamp((f - tE + 30) / Math.max(30, len));
  const hit = (Math.sin(f / 4) + 1) / 2;
  return (
    <Scene cam={move(f, len, frame16(0, 1800, -380), o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={2100} fill="#4A3428" />{[-700, 700].map((x, i) => <path key={i} d={`M${x - 140},-200 L${x - 140},-700 Q${x},-860 ${x + 140},-700 L${x + 140},-200 Z`} fill="#2A1E24" stroke={LN} strokeWidth={5} />)}<OilLamp x={0} y={-640} s={1.4} /><Glow x={0} y={-500} r={700} color="#FFB860" o={0.3} /></L>
      <L><rect x={-3000} y={60} width={6000} height={1200} fill="#3A2A22" /><rect x={-520} y={-80} width={1040} height={140} fill="#6A4A30" stroke={LN} strokeWidth={6} />
        <Pieces x={0} y={-150} s={0.45} gap={0} frame={fr} f={f} />
        <Puppet look={qlook('smith1')} pose={{ ...EMO.determined, lids: 0.3, headTilt: 10, lhx: 120, lhy: -230, rhx: 160, rhy: -300 - hit * 80 }} x={-480} y={60} s={0.95} frame={f} />
        <Puppet look={qlook('smith2')} pose={{ ...EMO.neutral, lids: 0.35, headTilt: -8, ...G.reach, lhy: -240, rhy: -250 }} x={500} y={60} s={0.95} frame={f + 7} />
        {hit > 0.85 && [0, 1, 2].map((i) => <circle key={i} cx={-200 + i * 30} cy={-210 - i * 20} r={6} fill="#FFF2C8" />)}
      </L>
      <Motes o={0.4} n={12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- close objects ----------
/** kind: pieces (pull apart on cue), frame (silver frame closes on cue), bowl (stone floats), sack (opens on cue), note (the note with o.line),
 *  letter (ink on cue, seal), chest (coins), sandals, verse (a page of verse), book (o.title), gate (the iron gates), compound (the fortified house), treaty */
export const QProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'pieces';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color={o.glow ?? '#FFD98A'} o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'pieces' && <Pieces x={0} y={-220} s={1.1} gap={o.gap === false ? 0 : rev} f={f} />}
        {kind === 'frame' && <Pieces x={0} y={-220} s={1.1} gap={0} frame={rev} f={f} />}
        {kind === 'bowl' && <Bowl x={0} y={-120} s={1.4} f={f} drop={E.out(clamp((f - tE) / 14))} />}
        {kind === 'sack' && <Sack x={0} y={40} s={1.6} open={o.open ? rev : 0} rot={Math.sin(f / 30) * 2} />}
        {kind === 'note' && <g transform={`rotate(${-3 + Math.sin(f / 40)})`}><path d="M-560,-520 L560,-520 L540,0 L-540,0 Z" fill="#EFE2C2" stroke={LN} strokeWidth={6} /><text x={0} y={-340} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={50} fill="#3A2418" opacity={clamp(rev * 2)}>{o.line1 ?? 'BY COMMAND WE TOOK IT,'}</text><text x={0} y={-220} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={50} fill="#3A2418" opacity={clamp(rev * 2 - 0.6)}>{o.line2 ?? 'BY COMMAND WE BROUGHT IT BACK.'}</text>{Array.from({ length: 2 }, (_, i) => <path key={i} d={`M-420,${-120 + i * 50} L${360 - i * 120},${-120 + i * 50}`} stroke="#B89A70" strokeWidth={8} />)}</g>}
        {kind === 'letter' && <Letter x={0} y={-240} s={2} rot={-4} seal={o.seal === false ? 0 : 1} ink={o.ink ? rev : 1} f={f} />}
        {kind === 'chest' && <g><Chest x={0} y={-60} s={1.5} f={f} n={1} />{o.push && <g transform={`translate(${-500 + rev * 200},-40)`}><path d="M0,0 l120,-30 l20,40 l-120,30 Z" fill="#C98A62" stroke={LN} strokeWidth={4} /></g>}</g>}
        {kind === 'sandals' && [[-300, -80, 10], [200, 0, -30], [500, -120, 50]].map(([x, y, r], i) => <Sandals key={i} x={x} y={y} s={2.2} rot={r} />)}
        {kind === 'verse' && <g><Sheet x={0} y={-340} s={0.95} rot={-2} head={o.head ?? 'A VERSE: "I WILL RETURN"'} /></g>}
        {kind === 'book' && <Book x={0} y={-300} s={1.4} title={o.title ?? 'SAFARNAMA'} sub={o.sub ?? 'Nasir Khusraw · 1051'} old />}
        {kind === 'gate' && <IronGate x={0} y={-220} s={2} rot={Math.sin(f / 30) * 2} />}
        {kind === 'treaty' && <Sheet x={0} y={-330} s={0.9} rot={-3} head={o.head ?? 'PEACE · 939'} />}
        {kind === 'lamp' && <g><OilLamp x={0} y={-80} s={3 - rev * 0.5} /><Glow x={0} y={-200} r={500 * (1 - rev * 0.8)} color="#FFB860" o={0.5} /></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- the compound / mosque in the oasis ----------
/** o: k, kind 'compound' (a fortified house: dar al-hijra) | 'mosque' (a mosque in the palms) | 'fade' (the fort fading), who, riders leave */
export const Ahsa = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const fade = o.kind === 'fade' ? clamp((f - tE) / 60) : 0;
  return (
    <Scene cam={move(f, len, frame16(o.cx ?? 0, o.cw ?? 2400, o.cy ?? -420), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-150} sun={nt ? null : [-700, -620, 80]} moon={nt ? [600, -760] : null} stars={nt} />
      <L p={0.35}><Grove y={-120} n={12} s={1.2} seed={8} dark={nt ? '#2A2440' : undefined} /></L>
      <L p={0.55}><g opacity={1 - fade * 0.7}>{o.kind === 'mosque' ? <Mosque x={300} y={-60} s={1.2} lit={nt ? 1 : 0} /> : <MudFort x={200} y={-60} s={o.kind === 'compound' ? 1.1 : 0.9} dark={nt ? 0.5 : 0} f={f} />}</g>
        {[-1000, -600, 1100].map((x, i) => <MudHouse key={i} x={x} y={-50} s={0.7} seed={i + 2} lit={nt ? 1 : 0} dark={nt ? 0.45 : 0} />)}</L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F2D3A0'} />
        {o.leave && Array.from({ length: 4 }, (_, i) => <Rider key={i} x={-300 - i * 360 - f * 2.4} y={200} s={0.7} f={f} look={qlook('q' + i)} mount={i % 2 ? 'camel' : 'horse'} seed={i} dir={-1} walk dark={nt ? 0.5 : 0} />)}
        {castQ(o, f, tE, 170, o.scale ?? 0.85)}
      </L>
      <L p={1.3} blur={2}><Palm x={-1150} y={380} s={1.6} seed={21} dark={nt ? '#201A30' : undefined} /><Palm x={1250} y={400} s={1.5} seed={22} dark={nt ? '#201A30' : undefined} /></L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {k === 'dusk' && <Wash color="#6A3A6A" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- flooded fields and a broken bridge ----------
export const Flood = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const b = clamp((f - tE) / 30);
  return (
    <Scene cam={move(f, len, frame16(0, 2600, -380), o.v ?? 0)} vignette={0.45}>
      <Sky k="morning" horizon={-150} sun={[700, -700, 80]} />
      <L p={0.35}><Grove y={-130} n={10} s={1.1} seed={12} /></L>
      <L p={0.6}><rect x={-3000} y={-150} width={6000} height={300} fill={b > 0 ? '#5AA8B8' : '#9AB86A'} opacity={0.4 + b * 0.6} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-2600 + i * 700 + (f * 1.5) % 700},${-60 + (i % 3) * 50} q40,-10 80,0`} stroke="#CFEFF5" strokeWidth={6} fill="none" opacity={b} />)}</L>
      <L p={0.85}><Ground y={150} color="#B89A6A" lip="#D8BA8A" /><Bridge x={0} y={150} s={0.9} t={b} f={f} />
        {Array.from({ length: 4 }, (_, i) => <Rider key={i} x={-1500 + i * 300 + Math.min(f, tE + 10) * 2} y={300} s={0.7} f={f} look={qlook('q' + i)} mount={i % 2 ? 'camel' : 'horse'} seed={i} dir={1} walk={f < tE + 10} />)}
        {castQ(o, f, tE, 300, 0.7)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

export { mapXY };
