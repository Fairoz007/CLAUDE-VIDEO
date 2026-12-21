// Zanzibar 1896: this story's shot templates (factories T(options) -> Shot), built on the helpers of shots.tsx.
// Every shot moves the camera; ships bob and smoke; flags wave; figures act. Events land on a cue word when given.
import React from 'react';
import { clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { ARAB } from '../engine/text';
import { Dhow, Galleon } from './gulfkit';
import { CoralHouse } from './fjkit';
import { FieldGun, Longboat, look } from './bbkit';
import { O, SK, act, cast, dark, move, tw, words } from './shots';
import { ClockFace, CloveTree, Consulate, Glasgow, Palace, Warship, ZFlag } from './zzkit';

const sky = (o: O, d = 'noon'): SkyKey => SK[o.k ?? d] ?? (d as SkyKey);
/** repeated firing: every `gap` frames from t0, with a per-ship offset */
const volley = (t0: number, len: number, gap = 28, off = 0) => { const out: number[] = []; for (let t = t0 + off; t < len + 10; t += gap) out.push(t); return out; };
const SHIPX = [-1300, -500, 350, 1150, 1900];

// ---------- 1. the harbour seen from the sea: the palace on the shore, warships in front ----------
/** o: k, ships n (warships in the foreground, 0..5), fire (they fire from the cue on), burn (palace burns: true from the cue, or 0..1),
 *  hit 0..1, flag 'up'|'fall' (on cue)|'none', glasgow 'anchor'|'fire'|'sink'|'wreck'|'surrender', boats (rescue boats row out),
 *  merchants (merchant ships sail out), salute (palace guns fire a salute on cue), gone 'cue'|1, clock, lit, wonders, px, ps, arrive */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = sky(o);
  const nt = dark(k) || k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.3));
  const burn = o.burn === true ? clamp(0.15 + (f - tE) / 90) : (o.burn ?? 0);
  const fall = o.flag === 'fall' ? clamp((f - tE) / 26) : 0;
  const gone = o.gone === 'cue' ? clamp((f - tE) / 50) : (o.gone ?? 0);
  const n = o.ships ?? 0;
  const seaC = k === 'night' ? '#1E3A5A' : k === 'dusk' ? '#3A6A8A' : '#2FA3B5';
  const gk = o.glasgow;
  const sink = gk === 'sink' ? clamp((f - tE - 10) / 70) : gk === 'wreck' || gk === 'surrender' ? 1 : 0;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2600, h: (o.cw ?? 2600) * 0.5625 };
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} shake={o.fire && f > tE && (f - tE) % 28 < 4 ? 3 : 0} vignette={nt ? 0.55 : 0.35}>
      <Sky k={k} horizon={-150} sun={nt ? null : [-900, -700, 80]} moon={k === 'night' ? [800, -820] : null} stars={k === 'night'} />
      <Clouds k={k} y={-950} n={4} speed={8} />
      <L p={0.35}>
        {[-2300, -1900, 1700, 2100, 2500].map((x, i) => <CoralHouse key={i} x={x} y={-150} s={0.55} seed={i + 3} dark={nt ? 0.45 : 0} />)}
        <Palm x={-1600} y={-150} s={0.9} seed={2} dark={nt ? '#201A30' : undefined} /><Palm x={1450} y={-150} s={0.85} seed={6} dark={nt ? '#201A30' : undefined} />
        <Palace x={o.px ?? -200} y={-150} s={o.ps ?? 0.62} f={f} burn={burn} hit={o.hit ?? (burn > 0 ? 0.5 : 0)} flag={o.flag === 'none' ? 'none' : 'up'} flagFall={fall} gone={gone} clock={o.clock} lit={o.lit ? clamp((f - tE) / 30) : 0} dark={nt ? (k === 'night' ? 0.6 : 0.3) : 0} salute={o.salute ? clamp((f - tE) / 50) : 0} wonders={o.wonders !== false} />
        {burn > 0.05 && <Glow x={-400} y={-500} r={900} color="#FF7A3A" o={0.25 * burn} />}
      </L>
      <L p={0.55}><Sea k={k} y={-150} rows={5} gap={44} amp={5} />
        {gk && <Glasgow x={o.gx ?? 500} y={-60} s={o.gs ?? 0.5} f={f} sink={sink} fire={gk === 'fire' ? volley(tE, len, 40) : []} surrender={gk === 'surrender' ? clamp((f - 10) / 30) : 0} dark={nt ? 0.4 : 0} seaColor={seaC} />}
        {o.merchants && [0, 1, 2].map((i) => i === 1 ? <Galleon key={i} x={300 + i * 500 + f * 3} y={-120} s={0.16} f={f} seed={i + 4} /> : <Dhow key={i} x={200 + i * 520 + f * 3.5} y={-110 + i * 10} s={0.22} f={f} seed={i} crew={2} />)}
      </L>
      <L p={0.8}><Sea k={k} y={60} rows={3} gap={60} amp={8} /></L>
      <L p={1}>
        {Array.from({ length: n }, (_, i) => <Warship key={i} x={(o.shipX ?? SHIPX)[i] ?? 0} y={290 + (i % 2) * 50} s={(o.ss ?? 0.8) * (i === (o.bigShip ?? -1) ? 1.15 : 1)} f={f + i * 7} kind={i === (o.bigShip ?? -1) ? 'big' : i % 2 ? 'small' : 'mid'} dir={(o.dirs ?? [])[i] ?? (i % 2 ? -1 : 1)} fire={o.fire ? volley(tE, len, 30, i * 9) : []} dark={nt ? 0.4 : 0} lights={k === 'night'} seed={i} signal={o.signal ? clamp((f - tE) / 30) : 0} />)}
        {o.arrive && <Warship x={1900 - clamp(f / Math.max(30, len)) * 1500} y={300} s={o.ss ?? 0.55} f={f} kind={o.arrive === 'big' ? 'big' : 'mid'} dir={-1} dark={nt ? 0.4 : 0} />}
        {o.boats && [0, 1].map((i) => <Longboat key={'b' + i} x={(o.bx ?? 900) - clamp(f / len) * 400 + i * 380} y={180 + i * 40} s={0.6} f={f} seed={i} />)}
        {cast(o, f, tE, 320)}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={430} rows={2} gap={80} amp={10} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 260} y={-760 + i * 50} s={0.8} seed={i} />)}</L>}
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the palace square, land side ----------
/** o: k, who, crowd n (armed men in rows), guns (field guns), cannon (old bronze cannon dragged in on cue), gate 'shut' (on cue),
 *  burn, hit, flee (people run across through smoke), smoke, flag 'up'|'fall'|'none', gone, clock, lit, wonders */
export const Square = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = sky(o);
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const burn = o.burn === true ? clamp(0.25 + (f - tE) / 80) : (o.burn ?? 0);
  const gate = o.gate === 'shut' ? 1 - clamp((f - tE) / 20) : o.gate === 'open' ? clamp((f - tE) / 20) : 1;
  const nc = o.crowd ?? 0;
  const drag = o.cannon ? clamp((f - tE) / 60) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -480, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} shake={o.shake && f > tE && (f - tE) % 26 < 4 ? 5 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-100} sun={nt ? null : [900, -800, 70]} moon={nt ? [800, -820] : null} stars={nt} />
      <Clouds k={k} y={-1000} n={3} speed={8} />
      <L p={0.55}>
        <Palace x={o.px ?? 0} y={-40} s={o.ps ?? 0.95} f={f} burn={burn} hit={o.hit ?? (burn > 0 ? 0.6 : 0)} flag={o.flag === 'none' ? 'none' : 'up'} flagFall={o.flag === 'fall' ? clamp((f - tE) / 26) : 0} gone={o.gone ?? 0} clock={o.clock} lit={o.lit ? 1 : 0} dark={nt ? 0.5 : k === 'dusk' ? 0.25 : 0} wonders={o.wonders !== false} />
        {/* the palace gate */}
        {o.gate && <g transform={`translate(${(o.px ?? 0) - 120},-40)`}><rect x={-150} y={-300} width={300} height={300} fill="#2A1E1A" stroke="#2a1420" strokeWidth={5} />{[-1, 1].map((d) => { const wd = 150 * (0.15 + 0.85 * (1 - gate)); return <rect key={d} x={d < 0 ? -150 : 150 - wd} y={-300} width={wd} height={300} fill="#7A4A2E" stroke="#2a1420" strokeWidth={4} />; })}</g>}
        {burn > 0.05 && <Glow x={0} y={-500} r={1000} color="#FF7A3A" o={0.22 * burn} />}
      </L>
      <L p={0.85}><Ground y={40} color={nt ? '#6A5A6A' : '#D9C49A'} lip={nt ? '#8A7A8A' : '#F2E2BC'} />
        {o.guns && [-700, 640].map((x, i) => <FieldGun key={i} x={x + (i ? -1 : 1) * (1 - clamp(f / 40)) * (o.roll ? 200 : 0)} y={110} s={0.9} dir={i ? -1 : 1} fire={o.fireGuns ? (((f - tE) % 30) < 6 && f > tE ? 1 : 0) : 0} />)}
        {o.cannon && <g transform={`translate(${-900 + drag * 500},150) scale(0.9)`}><rect x={-120} y={-60} width={260} height={56} rx={26} fill="#A8762E" stroke="#2a1420" strokeWidth={5} /><rect x={120} y={-66} width={30} height={68} rx={8} fill="#8A5A1E" stroke="#2a1420" strokeWidth={4} /><circle cx={-30} cy={0} r={46} fill="#5A3422" stroke="#2a1420" strokeWidth={5} /></g>}
        {Array.from({ length: nc }, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return <Puppet key={'cr' + i} look={look(row % 2 ? -(col + 2) : col + row)} pose={act(f, i % 5 === 0 ? 'raise' : 'guard', i, tE)} x={-950 + col * 380 + row * 120} y={-20 + row * 50} s={0.62 + row * 0.06} frame={f + i * 5} />; })}
      </L>
      <L>
        {o.flee && Array.from({ length: 6 }, (_, i) => { const dir = i % 2 ? -1 : 1; const x = (dir > 0 ? -1500 : 1500) + dir * ((f * (8 + i) + i * 300) % 3200); return <Puppet key={'fl' + i} look={look(i % 3 === 2 ? 'wo' + i : 'sw' + i)} pose={{ ...act(f, 'scared', i, 0), lean: 12 * dir }} x={x} y={120 + (i % 3) * 40} s={0.9} frame={f * 2 + i * 7} />; })}
        {cast(o, f, tE, 140)}
      </L>
      {(o.smoke || burn > 0.2) && <L p={1.2}>{Array.from({ length: 6 }, (_, i) => { const ph = ((f / 60 + i / 6) % 1); return <circle key={i} cx={-1400 + i * 560 + ph * 300} cy={-200 - ph * 300} r={200 + ph * 200} fill="#4A3E46" opacity={0.35 * (1 - ph)} />; })}</L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the deck of a British warship ----------
/** o: k, who, far ('palace' on the shore far off; burn), signal (flags rise on cue), gun (a big gun fires on cue, repeat 'fire'),
 *  boats (families rowed across) */
export const Steel = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = sky(o);
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const shots = o.fire ? volley(tE, len, 32) : o.gun === 'cue' ? [tE] : [];
  const last = shots.filter((t) => t <= f).pop();
  const since = last === undefined ? 999 : f - last;
  const rec = since < 10 ? (1 - since / 10) * 40 : 0;
  const sig = o.signal ? clamp((f - tE) / 36) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 }, o.v ?? 0)} shake={since < 6 ? 6 : 0} vignette={0.5}>
      <Sky k={k} horizon={-80} stars={nt} sun={nt ? null : [-700, -750, 70]} moon={nt ? [-700, -800] : null} />
      <Clouds k={k} y={-950} n={5} speed={8} />
      <L p={0.3}><Sea k={k} y={-80} rows={4} gap={44} amp={5} />
        {o.far !== false && <Palace x={o.fx ?? -500} y={-90} s={0.2} f={f} burn={o.burn === true ? clamp(0.2 + (f - tE) / 80) : (o.burn ?? 0)} flag={o.flag === 'none' ? 'none' : 'up'} flagFall={o.flag === 'fall' ? clamp((f - tE) / 26) : 0} dark={nt ? 0.6 : 0} />}
        {o.boats && [0, 1].map((i) => <Longboat key={i} x={300 + i * 420 - clamp(f / len) * 300} y={-40 + i * 20} s={0.35} f={f} seed={i} />)}
        {o.otherShips && [0, 1].map((i) => <Warship key={i} x={400 + i * 700} y={-70} s={0.18} f={f + i * 9} kind={i ? 'small' : 'mid'} dir={-1} fire={o.fire ? volley(tE, len, 30, 10 + i * 8) : []} dark={nt ? 0.4 : 0} lights={nt} />)}
      </L>
      <L p={0.8}>
        {/* funnel and mast at the back of the deck */}
        <rect x={(o.funnelX ?? 700) - 90} y={-1200} width={180} height={1060} fill="#D8B26A" stroke="#2a1420" strokeWidth={6} /><rect x={(o.funnelX ?? 700) - 90} y={-1200} width={180} height={90} fill="#151515" />
        <rect x={-1100} y={-1500} width={30} height={1360} fill="#3A3A42" stroke="#2a1420" strokeWidth={4} />
        {sig > 0.01 && [0, 1, 2, 3].map((i) => <path key={i} d={`M-1070,${-1400 + i * 110} l${150 + Math.sin(f / 6 + i) * 12},28 l${-150 - Math.sin(f / 6 + i) * 12},28 Z`} fill={['#C8102E', '#E8B84A', '#1F3A7A', '#F4F0E6'][i]} stroke="#2a1420" strokeWidth={4} opacity={clamp(sig * 4 - i)} transform={`translate(0,${(1 - clamp(sig * 4 - i)) * 300})`} />)}
        <rect x={-2400} y={-140} width={4800} height={1200} fill="#8A8E96" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-2400 + i * 220},-140 L${-2400 + i * 220},1000`} stroke="#6E727A" strokeWidth={4} />)}
        {Array.from({ length: 26 }, (_, i) => <circle key={'r' + i} cx={-2380 + i * 190} cy={-120} r={6} fill="#5A5E66" />)}
        {/* the big gun */}
        {o.gun && <g transform={`translate(${o.gunX ?? -1650},-160)`}><path d="M-200,40 Q-200,-160 0,-180 Q200,-160 200,40 Z" fill="#9AA0A8" stroke="#2a1420" strokeWidth={6} /><rect x={-rec + 60} y={-130} width={820} height={70} rx={20} fill="#4A4E56" stroke="#2a1420" strokeWidth={6} transform="rotate(-4)" />
          {since < 9 && <><circle cx={960} cy={-160} r={80 + (9 - since) * 22} fill="#FFE9A0" opacity={(9 - since) / 9} /><circle cx={960} cy={-160} r={40 + (9 - since) * 10} fill="#FFFFFF" opacity={(9 - since) / 9} /></>}
          {since < 80 && <circle cx={1000 + since * 4} cy={-220 - since * 2.5} r={90 + since * 3} fill="#EDE8F0" opacity={0.7 * (1 - since / 80)} stroke="#2a1420" strokeWidth={2} />}
        </g>}
      </L>
      <L>{cast(o, f, tE, 40)}</L>
      <L p={1.3}><rect x={-2600} y={240} width={5200} height={30} fill="#5A5E66" stroke="#2a1420" strokeWidth={4} />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={-2600 + i * 230} y={260} width={22} height={300} fill="#5A5E66" stroke="#2a1420" strokeWidth={3} />)}</L>
      {nt && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the clock ----------
/** o: from [h, m], to [h, m] (moves over the shot), bg, glow, stamp/big via words; pend (pendulum) */
export const Clock = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const [h0, m0] = o.from ?? [9, 0];
  const [h1, m1] = o.to ?? o.from ?? [9, 0];
  const t = clamp(f / Math.max(1, len));
  const tot = (h0 * 60 + m0) + ((h1 * 60 + m1) - (h0 * 60 + m0)) * t;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#1E1A2A'} /><Glow x={0} y={-380} r={800} color={o.glow ?? '#E8B84A'} o={0.25 + Math.sin(f / 15) * 0.05} /></L>
      <L><ClockFace x={o.x ?? (o.big ? -380 : 0)} y={-380} s={o.s ?? 1.05} h={Math.floor(tot / 60)} m={tot % 60} f={f} /></L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the clove groves ----------
/** o: k, who (pickers), sacks */
export const Cloves = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = sky(o, 'morning');
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-150} sun={[700, -700, 80]} />
      <Clouds k={k} y={-950} n={4} speed={8} />
      <L p={0.4}>{Array.from({ length: 9 }, (_, i) => <CloveTree key={i} x={-2000 + i * 500} y={-140} s={0.55} f={f} seed={i + 1} />)}</L>
      <L p={0.7}><Ground y={0} color="#B8704A" lip="#D89A6A" />{Array.from({ length: 5 }, (_, i) => <CloveTree key={i} x={-1700 + i * 850} y={20} s={0.95} f={f} seed={i + 20} />)}</L>
      <L>{o.sacks && [0, 1, 2].map((i) => <g key={i} transform={`translate(${-500 + i * 170},170)`}><path d="M-70,0 Q-90,-150 -40,-170 L40,-170 Q90,-150 70,0 Z" fill="#D8C49A" stroke="#2a1420" strokeWidth={4} /><ellipse cx={0} cy={-170} rx={40} ry={12} fill="#A8423A" /></g>)}
        {cast(o, f, tE, 120)}
      </L>
      <L p={1.3} blur={2}><CloveTree x={-1300} y={500} s={1.5} f={f} seed={40} /></L>
      <Motes o={0.35} n={14} color="#F2C0B0" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the German consulate ----------
/** o: k, who, gate 'open' (on cue), seaGate (water and a boat behind the gate), sentries n (British sailors outside), ship (German warship far off) */
export const Gate = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = sky(o);
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -480, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-200} stars={nt} sun={nt ? null : [-800, -760, 70]} moon={nt ? [-800, -820] : null} />
      <Clouds k={k} y={-1000} n={3} speed={8} />
      <L p={0.4}><Sea k={k} y={-200} rows={3} gap={40} amp={5} />{o.ship && <Warship x={900} y={-170} s={0.2} f={f} kind="mid" dir={-1} ensign={false} dark={nt ? 0.4 : 0} />}</L>
      <L p={0.7}><Palm x={-1300} y={20} s={1.1} seed={4} /><Palm x={1350} y={20} s={1} seed={7} />
        <Consulate x={0} y={20} s={0.95} f={f} gate={o.gate === 'open' ? clamp((f - tE) / 24) : o.gate ?? 0} seaGate={o.seaGate} dark={nt ? 0.5 : 0} />
        {o.seaGate && o.boat && <g transform="translate(0,-10) scale(0.32)"><Longboat x={0} y={0} s={1} f={f} seed={2} /></g>}
      </L>
      <L p={0.9}><Ground y={60} color={nt ? '#6A5A6A' : '#D9C49A'} lip="#F2E2BC" /></L>
      <L>{Array.from({ length: o.sentries ?? 0 }, (_, i) => <Puppet key={'s' + i} look={look('jack' + i)} pose={act(f, 'stand', i, 0)} x={(i % 2 ? 1 : -1) * (520 + Math.floor(i / 2) * 260)} y={150} s={0.95} frame={f + i * 6} />)}
        {cast(o, f, tE, 150)}
      </L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. title card ----------
export const ZTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#141A26" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.35}><Palace x={-150} y={420} s={0.75} f={f} dark={0.6} wonders /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={160} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'ثمانٍ وثلاثون دقيقة'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'ZANZIBAR · 1896'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};

export { ZFlag };
