// Al-Sultanah 1840: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every figure acts,
// ships bob, flags wave, smoke and water move. Events land on a cue word (o.w, or per item).
// Port (New York pier, Muscat quay, Zanzibar shore, the Navy Yard), Voyage (open sea, storm, reef, islands, coasts),
// Under (divers raise a cannon), WMapS (world map), Inside (majlis, hall, studio, congress, cabin, hold, shop, museum,
// office), Show (cargo and gifts on a dark table), Rail (the steam train), STitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Rain, Sea, Sky, Splash } from '../engine/nature';
import { Barrel, Crate, Ground, Lantern, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { walk } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, Fort, LN, Letter, Rocks } from './gulfkit';
import { CoralHouse } from './fjkit';
import { Sheet, Sword } from './bbkit';
import { CloveTree } from './zzkit';
import { Horse } from './qkit';
import { O, SK, act, dark, move, tw, words } from './shots';
import { Barge, Brick, Carpet, Chandelier, Colt, Easel, Logbook, Masts, Mirror, Pearls, PierDeck, Portrait, Reef, Rowboat, Sack, SeaGun, SFlag, Sultanah, Train, Tusks, Waterfront, WorldMap, ll, lk, SPINS } from './sukit';

type Who = [string | number, string, number, number?, number?];
/** figures: [key, act, x, y?, scale?]; walk moves them (o.dirX or toward centre) */
export const who = (list: Who[] | undefined, f: number, tE: number, ys = 120, sc = 1, dirX?: number, maxWalk = 1e9) => (list ?? []).map(([c, a, x, y, s], i) => {
  const go = a === 'walk' || a === 'run';
  const d = dirX ?? (x < 0 ? 1 : -1);
  const wk = go ? walk(f + i * 9, { dir: d }) : null;
  const pose = wk ? { ...wk.pose, smile: 0.3 } : a === 'wave' ? { smile: 0.8, headTilt: Math.sin(f / 9 + i) * 6, lhx: -70, lhy: -210, rhx: 80, rhy: -450 + Math.sin(f / 4 + i) * 30 } : a === 'write' ? { lids: 0.4, headTilt: 14, lhx: -40, lhy: -230, rhx: 60 + Math.sin(f / 3) * 14, rhy: -230 + Math.cos(f / 3) * 6 } : a === 'paint' ? { browIn: 3, lhx: -80, lhy: -260, rhx: 120 + Math.sin(f / 7) * 30, rhy: -380 + Math.cos(f / 5) * 30, eyeX: 4 } : a === 'hammer' ? { browIn: 4, lhx: 40, lhy: -260, rhx: 70, rhy: -300 - Math.abs(Math.sin(f / 5 + i)) * 160 } : a === 'carry' ? { ...walk(f + i * 9, { dir: d }).pose, lhx: -40, lhy: -430, rhx: 40, rhy: -430 } : a === 'sign' ? { lids: 0.35, headTilt: 10, lhx: -40, lhy: -230, rhx: 90 + Math.sin(f / 5) * 20, rhy: -220 } : act(f, a, i, tE);
  const sp = a === 'run' ? 6 : a === 'carry' ? 1.8 : 2.2;
  const dx = go || a === 'carry' ? d * Math.min(f * sp, maxWalk) : Math.sin(f / 40 + i) * 10;
  const hold = a === 'carry' ? <g transform="translate(0,-40)"><Crate x={0} y={0} s={0.9} /></g> : a === 'write' || a === 'read' ? <rect x={-30} y={-50} width={70} height={90} fill="#F2E6C8" stroke={LN} strokeWidth={3} /> : a === 'paper' ? <rect x={-50} y={-90} width={100} height={130} fill="#F2E6C8" stroke={LN} strokeWidth={3} /> : undefined;
  return <Puppet key={i} look={lk(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * sc} frame={f + i * 5} holdR={a === 'carry' ? undefined : hold} holdL={a === 'carry' ? hold : undefined} />;
});
/** a crowd row of New Yorkers: n figures from x0 with gap; cheer = waving */
const crowd = (f: number, n: number, x0: number, y: number, gap: number, sc = 0.85, mode: 'watch' | 'wave' | 'mix' = 'mix', seed = 0) => Array.from({ length: n }, (_, i) => {
  const k = (i + seed) % 7; const key = k === 2 || k === 5 ? 'nw' + (i + seed) : k === 6 ? 'nk' + (i + seed) : 'ny' + (i + seed);
  const a = mode === 'wave' || (mode === 'mix' && (i + seed) % 3 === 0) ? 'wave' : (i % 2 ? 'watch' : 'listen');
  return <g key={'cw' + i}>{who([[key, a, x0 + i * gap + Math.sin(i * 5) * 30, y + (i % 2) * 34, sc * (k === 6 ? 1 : 1)]], f + i * 7, 0)}</g>;
});
const camB = (o: O, y = -400, w = 2200): Cam => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });

// ---------- 1. Port: New York pier, Muscat quay, Zanzibar shore, Navy Yard ----------
/** o: place 'ny'|'muscat'|'zanzibar'|'yard', k, ship 'moored'|'arrive'|'leave'|'none', sx, ss, furl, crowd (n), cmode, who,
 *  gang (Ahmad walks down the gangway on cue), police, dhows, repair, flagUS, crate (porters carry), shipCrew */
export const Port = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const place = o.place ?? 'ny';
  const shipMode = o.ship ?? 'moored';
  const sxBase = o.sx ?? 700;
  const sxx = shipMode === 'arrive' ? sxBase + 1400 * (1 - E.out(clamp(f / Math.max(40, len * 0.85)))) : shipMode === 'leave' ? sxBase + 1500 * E.inOut(clamp((f - 10) / Math.max(40, len))) : sxBase;
  const stone = place === 'muscat' || place === 'zanzibar';
  return (
    <Scene cam={move(f, len, camB(o), o.v ?? 0)} vignette={nt ? 0.6 : 0.38}>
      <Sky k={k} horizon={-160} sun={nt ? null : [-700, -680, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={k} y={-940} n={4} speed={8} />
      <L p={0.3}>
        {place === 'ny' && <><Masts y={-150} f={f} n={10} dark={nt ? 0.5 : 0} /><Waterfront y={-130} s={0.55} x0={-2800} x1={2800} lit={nt ? 1 : 0} dark={nt ? 0.4 : 0} signs={false} /></>}
        {place === 'muscat' && <><Rocks y={-140} h={560} color={k === 'dusk' ? '#8A5A4A' : '#A86B45'} seed={21} /><Fort x={-900} y={-260} s={0.55} f={f} flag="om" color="#E8D8B8" /><Fort x={1000} y={-300} s={0.5} f={f} flag="om" color="#E8D8B8" />{[-300, 0, 300].map((x, i) => <g key={i}><rect x={x - 90} y={-300} width={180} height={150} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><rect x={x + 60} y={-300} width={30} height={150} fill="#D8D0C0" />{[-60, -20, 20].map((dx, j) => <rect key={j} x={x + dx - 8} y={-322} width={16} height={22} fill="#F4F0E6" stroke={LN} strokeWidth={3} />)}<path d={`M${x - 20},-150 L${x - 20},-215 Q${x},-240 ${x + 20},-215 L${x + 20},-150 Z`} fill="#7A4B2A" stroke={LN} strokeWidth={3} /><rect x={x - 70} y={-270} width={34} height={40} fill="#2E5E7E" stroke={LN} strokeWidth={3} /><rect x={x + 30} y={-270} width={34} height={40} fill="#2E5E7E" stroke={LN} strokeWidth={3} /></g>)}</>}
        {place === 'zanzibar' && <>{[-1400, -950, -500, -60, 380, 820].map((x, i) => <CoralHouse key={i} x={x} y={-140} s={0.6} seed={i + 2} dark={nt ? 0.45 : 0} />)}<Palm x={-1700} y={-140} s={0.9} seed={3} /><Palm x={1200} y={-140} s={1} seed={5} /></>}
        {place === 'yard' && <><Masts y={-150} f={f} n={6} /><Waterfront y={-130} s={0.5} signs={false} />{[-800, 300].map((x, i) => <g key={i}><rect x={x} y={-700} width={500} height={560} fill="#8A7A6A" stroke={LN} strokeWidth={5} /><path d={`M${x - 40},-700 L${x + 250},-900 L${x + 540},-700 Z`} fill="#5A4A3A" stroke={LN} strokeWidth={5} /><text x={x + 250} y={-600} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={44} fill="#F2E6C8">{i ? 'NAVY YARD' : 'RIGGING'}</text></g>)}<SFlag x={-1200} y={-140} h={560} w={260} f={f} kind="us" /></>}
      </L>
      <L p={0.55}><Sea k={k} y={-140} rows={4} gap={44} amp={5} />{o.dhows && [0, 1].map((i) => <Dhow key={i} x={-900 + i * 600 + f * 1.5} y={-110} s={0.3} f={f} seed={i + 3} crew={2} />)}</L>
      <L p={0.8}>
        {shipMode !== 'none' && <Sultanah x={sxx} y={10} s={o.ss ?? 0.7} f={f} furl={o.furl ?? (shipMode === 'moored')} dark={nt ? 0.35 : 0} crew={o.shipCrew ?? 3} dir={shipMode === 'leave' ? 1 : -1} flag={o.shipFlag ?? 'om'} />}
        {place === 'yard' && o.repair && <g>{[-1, 1].map((d) => <path key={d} d={`M${sxx + d * 260},-20 L${sxx + d * 340},-500`} stroke="#7A5A3A" strokeWidth={20} />)}<rect x={sxx - 380} y={-330} width={760} height={18} fill="#7A5A3A" stroke={LN} strokeWidth={3} />{who([['carp', 'hammer', sxx - 200, -330, 0.5], ['carp2', 'hammer', sxx + 180, -330, 0.5]], f, tE)}</g>}
        {o.cloves && [-1300, -800, -300, 250].map((x, i) => <CloveTree key={'cl' + i} x={x} y={60} s={1.1} f={f} seed={i} />)}
        {o.gang && shipMode === 'moored' && <path d={`M${sxx - 180},-120 L${sxx - 620},60`} stroke="#7A4B2A" strokeWidth={26} strokeLinecap="round" />}
        {o.gang && shipMode === 'moored' && (() => { const p = E.inOut(clamp((f - tE + 10) / Math.max(30, len * 0.6))); const gx = sxx - 200 - p * 460, gy = -130 + p * 190; return <Puppet look={lk('ahmad')} pose={{ ...walk(f, { dir: -1 }).pose, smile: 0.4 }} x={gx} y={gy + 120} s={0.8} frame={f} />; })()}
      </L>
      <L>
        {stone ? <><rect x={-3000} y={60} width={3600 + (o.quay ?? 0)} height={1400} fill={place === 'muscat' ? '#C9B08A' : '#D8C49A'} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-3000,${100 + i * 60} L${600 + (o.quay ?? 0)},${100 + i * 60}`} stroke="#A88E6A" strokeWidth={4} />)}<rect x={-3000} y={52} width={3600 + (o.quay ?? 0)} height={16} fill="#E8D8B8" stroke={LN} strokeWidth={3} /></> : <PierDeck y={60} x1={o.pierX ?? 700} dark={nt ? 0.4 : 0} />}
        {o.horses && [0, 1].map((i) => <Horse key={'h' + i} x={(o.hx ?? 500) + i * 420} y={160 + i * 20} s={0.9} f={f} seed={i + 2} dir={-1} />)}
        {o.cargo && <>{[0, 1, 2].map((i) => <Sack key={i} x={-700 + i * 160} y={140 + (i % 2) * 20} s={0.7} word={['DATES', 'COFFEE', 'CLOVES'][i]} seed={i} />)}<Barrel x={-200} y={150} s={1.3} /><Crate x={-1000} y={150} s={1.2} /></>}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -1500, 110, o.crowdGap ?? 170, 0.78, o.cmode ?? 'mix')}
        {o.police && who([['police', 'guard', o.policeX ?? 200, 190, 0.9]], f, tE)}
        {who(o.who, f, tE, 190, 0.95, o.dirX, o.maxWalk)}
        {(o.crowd ?? 0) > 0 && crowd(f, Math.ceil(o.crowd * 0.6), (o.crowdX ?? -1500) + 80, 300, (o.crowdGap ?? 170) * 1.3, 1.05, o.cmode ?? 'mix', 3)}
      </L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. Voyage: the ship at sea ----------
/** o: k, ship (bool, default true), sx, ss, dir, storm, island 'helena'|'cape'|'coast'|'muscat'|'zanzibar', peacock ('sail'|'reef'|'free'),
 *  guns (cannons splash on cue), rescue (Sultanah sails in), boat (rowboat leaves), deck (on-deck figures), night stars, cheer */
export const Voyage = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const storm = !!o.storm;
  const isl = o.island;
  const sailX = (o.sx ?? 0) + (o.sail === false ? 0 : f * 1.6 * (o.dir ?? -1));
  const pc = o.peacock;
  const rescueX = 1700 - 1100 * E.out(clamp((f - tE + 20) / Math.max(40, len * 0.8)));
  return (
    <Scene cam={move(f, len, camB(o, -380, o.cw ?? 2300), o.v ?? 0)} shake={storm ? 1.5 : 0} vignette={nt || storm ? 0.6 : 0.35}>
      <Sky k={storm ? 'storm' : k} horizon={-120} sun={nt || storm ? null : [o.sunX ?? 700, -620, 80]} moon={nt ? [-600, -780] : null} stars={nt} />
      {nt && Array.from({ length: 5 }, (_, i) => <circle key={'st' + i} cx={-900 + i * 420} cy={-880 + Math.sin(i * 3) * 120} r={9 + Math.sin(f / 8 + i) * 3} fill="#FFF6D0" />)}
      <Clouds k={storm ? 'storm' : k} y={-900} n={storm ? 8 : 4} speed={storm ? 30 : 8} />
      <L p={0.3}>
        {isl === 'helena' && <g><path d="M-200,-120 L-120,-420 L40,-520 L220,-440 L340,-260 L420,-120 Z" fill={nt ? '#3A3448' : '#6A5A4A'} stroke={LN} strokeWidth={5} /><path d="M-120,-420 L40,-520 L60,-380 Z" fill="#8A7A5A" /><path d="M200,-300 Q260,-240 300,-130" stroke="#5A8A4A" strokeWidth={30} fill="none" /></g>}
        {isl === 'cape' && <g><path d="M-1600,-120 L-1400,-300 L-1300,-560 L-500,-580 L-380,-420 L-200,-380 L0,-120 Z" fill={storm ? '#4A4A5A' : '#7A6A5A'} stroke={LN} strokeWidth={5} /><path d="M-1300,-560 L-500,-580 L-540,-540 L-1280,-520 Z" fill="#E8E2DA" opacity={0.7} /></g>}
        {isl === 'coast' && <g><path d="M-2600,-120 Q-1200,-200 0,-170 Q900,-160 1400,-120 Z" fill="#5A7A4A" stroke={LN} strokeWidth={4} /><rect x={-640} y={-330} width={50} height={170} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><path d="M-650,-330 L-580,-330 L-615,-370 Z" fill="#B22234" stroke={LN} strokeWidth={3} /><Glow x={-615} y={-340} r={70} color="#FFE6A8" o={0.4 + Math.sin(f / 6) * 0.2} /></g>}
        {isl === 'muscat' && <Rocks y={-120} h={380} color="#A86B45" seed={5} />}
      </L>
      <L p={0.45}><Sea k={storm ? 'storm' : k} y={-120} rows={5} gap={46} amp={storm ? 22 : 5} speed={storm ? 3 : 1} /></L>
      <L p={0.8}>
        {pc && <g>
          {pc !== 'reef' && null}
          {pc === 'reef' && <Reef x={(o.px ?? -200) - 40} y={40} s={0.9} f={f} />}
          <Sultanah x={(o.px ?? -200) + (pc === 'sail' ? f * 1.4 : 0)} y={pc === 'reef' ? -10 : 0} s={o.ps ?? 0.6} f={f} flag="us" hull="#2A2A34" tilt={pc === 'reef' ? -9 - Math.sin(f / 20) * 1.5 : 0} dir={1} crew={2} dark={k === 'dawn' ? 0.15 : 0} />
          {o.guns && [0, 1, 2].map((i) => { const tt = tE + i * 14; const p = clamp((f - tt) / 18); return <g key={i}>{p > 0 && p < 1 && <g transform={`translate(${(o.px ?? -200) + 120 + i * 60 + p * 120},${-80 + p * p * 120})`}><SeaGun x={0} y={0} s={0.3} rot={40 * p} /></g>}<Splash x={(o.px ?? -200) + 250 + i * 60} y={40} at={tt + 18} s={0.9} /></g>; })}
        </g>}
        {o.reef && <Reef x={o.rx ?? 0} y={60} s={1.1} f={f} />}
        {o.ship !== false && <Sultanah x={o.rescue ? rescueX : sailX} y={o.sy ?? 0} s={o.ss ?? 0.75} f={f} dir={o.rescue ? -1 : (o.dir ?? -1)} storm={storm} dark={nt ? 0.4 : 0} crew={o.crewN ?? 3} />}
        {o.boat && <Rowboat x={(o.bx ?? 200) + f * 2.2} y={110} s={0.7} f={f} n={3} />}
      </L>
      <L p={1.3}><Sea k={storm ? 'storm' : k} y={230} rows={3} gap={90} amp={storm ? 34 : 10} speed={storm ? 3 : 1} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {storm && <><Rain amount={1} /><Wash color="#1a2440" o={0.25} /></>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. Under: Omani divers raise a cannon ----------
export const Under = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const up = E.inOut(clamp((f - tE) / Math.max(40, len * 0.7)));
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#1E5A7A" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-900 + i * 300 + Math.sin(f / 30 + i) * 40},-1300 L${-1100 + i * 300},400 L${-1000 + i * 300},400 Z`} fill="#BFF0FF" opacity={0.12} />)}<rect x={-3000} y={-1300} width={6000} height={60} fill="#9FE0F2" opacity={0.5} /></L>
      <L p={0.6}><Reef x={-700} y={160} s={1.2} f={f} /><Reef x={800} y={180} s={1} f={f + 30} /></L>
      <L>
        <rect x={-3000} y={150} width={6000} height={1200} fill="#C9B08A" />
        <path d={`M120,${-1300} L120,${120 - up * 700}`} stroke="#C9A46A" strokeWidth={10} />
        <g transform={`translate(120,${130 - up * 700})`}><SeaGun x={0} y={0} s={1.1} rot={-4} weed /></g>
        {[-1, 1].map((d, i) => { const dx = d * 260, dy = 60 - up * 650 + Math.sin(f / 10 + i) * 20; return <g key={i}><Puppet look={lk('diver')} pose={{ lhx: -d * 120, lhy: -380, rhx: d * 30, rhy: -420, lean: d * 6, headTilt: -10, open: 0.2 }} x={120 + dx} y={dy} s={0.75} frame={f + i * 9} rot={d * 8} />{Array.from({ length: 4 }, (_, j) => <circle key={j} cx={120 + dx + Math.sin(f / 6 + j) * 10} cy={dy - 420 - ((f * 3 + j * 40) % 300)} r={8 + j * 2} fill="#E6FAFF" opacity={0.6} />)}</g>; })}
        {Array.from({ length: 5 }, (_, i) => <path key={'fish' + i} d={`M${-1200 + ((f * 3 + i * 400) % 2600)},${-500 + i * 120} q30,-20 60,0 q-30,20 -60,0 l-20,-12 l0,24 Z`} fill="#F2C14E" stroke={LN} strokeWidth={2} />)}
      </L>
      <Motes o={0.35} n={20} color="#E6FAFF" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the world map ----------
const FOC: Record<string, [number, number]> = { all: [-60, 250], oman: [1050, 0], arabia: [900, -80], africa: [560, 400], atlantic: [-500, 150], ny: [-1050, -480], helena: [60, 420], cape: [480, 700], masirah: [1170, -170], gulf: [1080, -230], suez: [760, -260], capex: [640, 640] };
/** o: focus, zoom, routes {k: 'draw'|n}, pins [], ship [route, 'go'|n], suez, realm, labels */
export const WMapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = FOC[o.focus ?? 'all'] ?? FOC.all;
  const z = o.zoom ?? 4200;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10) / 12)); });
  const prog = (v: any, d = 0.75) => (v === 'draw' ? clamp((f - tE) / Math.max(20, len * d)) : (v as number));
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = prog(v); });
  const ship: [string, number] | undefined = o.ship ? [o.ship[0], o.ship[1] === 'go' ? prog('draw') : o.ship[1]] : undefined;
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><WorldMap f={f} routes={routes} pins={pins} ship={ship} suez={o.suez ? clamp((f - tE) / 12) : 0} labels={o.labels ?? true} realm={o.realm ? clamp((f - tE) / 20) : 0} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. Inside: rooms ----------
/** o: kind 'majlis'|'hall'|'studio'|'congress'|'cabin'|'hold'|'shop'|'museum'|'office', who, paint (0..1 or 'cue'), log (write on cue), vote */
export const Inside = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const kind = o.kind ?? 'majlis';
  const rev = clamp((f - tE) / 40);
  const floor = { majlis: '#8E3A2E', hall: '#6A4A36', studio: '#7A5A3A', congress: '#5A3A2A', cabin: '#6A4A30', hold: '#5A3A26', shop: '#7A5A3A', museum: '#8A7A6A', office: '#6A4A36' }[kind as string] ?? '#6A4A36';
  return (
    <Scene cam={move(f, len, camB(o, -420 + Math.max(0, 1800 - (o.cw ?? 1900)) * 0.55, 1900), o.v ?? 0)} vignette={0.5}>
      <L p={0.5}>
        {kind === 'majlis' && <><Wall color="#E9DCC0" stripe="#D8C8A6" floorY={60} wain="#7A4A2A" />{[-700, 0, 700].map((x, i) => <g key={i}><path d={`M${x - 180},-120 L${x - 180},-620 Q${x},-820 ${x + 180},-620 L${x + 180},-120 Z`} fill="#9FD0E8" stroke={LN} strokeWidth={6} /><path d={`M${x - 180},-560 Q${x},-700 ${x + 180},-560`} stroke="#E8B84A" strokeWidth={8} fill="none" />{i !== 1 && <g transform={`translate(${x},-300)`}><Dhow x={0} y={0} s={0.2} f={f} crew={1} /></g>}</g>)}<SFlag x={-1100} y={-100} h={420} w={230} f={f} kind="om" /></>}
        {(kind === 'hall' || kind === 'shop') && <><Wall color="#E8D8C0" stripe="#D8C4A6" floorY={60} wain="#5A3A2A" />{[-900, -300, 300, 900].map((x, i) => <g key={i}><rect x={x - 50} y={-1200} width={100} height={1260} fill="#F4ECDC" stroke={LN} strokeWidth={5} /><rect x={x - 70} y={-1200} width={140} height={60} fill="#E8DCC8" stroke={LN} strokeWidth={4} /></g>)}{kind === 'hall' && <><Chandelier x={-600} y={-820} s={0.9} f={f} /><Chandelier x={600} y={-840} s={0.9} f={f + 20} /><SFlag x={-1150} y={-100} h={460} w={230} f={f} kind="us" /><SFlag x={1100} y={-100} h={460} w={230} f={f} kind="om" /></>}{kind === 'shop' && <><Chandelier x={-450} y={-760} s={0.8} f={f} lit={0.4} /><Chandelier x={150} y={-800} s={0.7} f={f + 15} lit={0.4} /><Mirror x={700} y={40} s={1} f={f} /><Mirror x={1050} y={40} s={0.9} f={f + 30} /></>}</>}
        {kind === 'studio' && <><Wall color="#D8C8A8" stripe="#C8B898" floorY={60} wain="#5A4A3A" /><Window x={-700} y={-640} w={420} h={560} curtain="#7A2A3A"><rect x={-910} y={-920} width={420} height={560} fill="#BFE6F2" /></Window><Glow x={-700} y={-500} r={700} color="#FFF4DC" o={0.3} />{[300, 750].map((x, i) => <rect key={i} x={x} y={-760} width={260} height={200} fill={['#8A6A4A', '#5A6A7A'][i]} stroke="#C9A24A" strokeWidth={14} />)}</>}
        {kind === 'congress' && <><Wall color="#E2D6C0" stripe="#D2C4AA" floorY={60} wain="#4A3A2A" /><path d="M-1300,-200 Q0,-1300 1300,-200" fill="#C8BBA0" stroke={LN} strokeWidth={6} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0,-1020 L${-1250 + i * 312},-210`} stroke="#A89A80" strokeWidth={6} />)}<SFlag x={-200} y={-300} h={560} w={300} f={f} kind="us" /><rect x={-260} y={-300} width={520} height={260} fill="#5A3A22" stroke={LN} strokeWidth={6} /></>}
        {kind === 'cabin' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#6A4A30" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 100} L3000,${-1300 + i * 100}`} stroke="#5A3A22" strokeWidth={6} />)}<circle cx={600} cy={-600} r={170} fill="#1E3A5A" stroke="#C9A24A" strokeWidth={26} />{o.night !== true && <path d={`M440,${-600 + Math.sin(f / 12) * 30} Q600,${-640 + Math.sin(f / 12) * 30} 760,${-600 + Math.sin(f / 12) * 30} L760,-440 L440,-440 Z`} fill="#3A7E9E" />}<Lantern x={-500} y={-700} s={1.6} swing={10} /><Glow x={-500} y={-600} r={800} color="#FFD98A" o={0.35} /></>}
        {kind === 'hold' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#4A3424" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-1600 + i * 460},-1400 Q${-1400 + i * 460},-700 ${-1600 + i * 460},60`} stroke="#3A2618" strokeWidth={40} fill="none" />)}<Lantern x={0} y={-760} s={1.4} swing={12} /><Glow x={0} y={-600} r={900} color="#FFD98A" o={0.3} />{[-1100, -900].map((x, i) => <Barrel key={i} x={x} y={60} s={1.6} />)}</>}
        {kind === 'museum' && <><Wall color="#E8E2D6" stripe="#DCD4C4" floorY={60} wain="#8A7A6A" /><Portrait x={0} y={40} s={0.92} f={f} />{[-900, 900].map((x, i) => <rect key={i} x={x - 160} y={-720} width={320} height={240} fill={['#6A7A5A', '#7A5A4A'][i]} stroke="#C9A24A" strokeWidth={16} />)}<Glow x={0} y={-500} r={600} color="#FFF4DC" o={0.3} /></>}
        {kind === 'office' && <><Wall color="#F2EADA" stripe="#E2D6C0" floorY={60} wain="#5A4A3A" />{[-650, 650].map((x, i) => <Window key={i} x={x} y={-600} w={300} h={420} curtain="#2B3A67"><rect x={x - 150} y={-810} width={300} height={420} fill="#BFE6F2" /></Window>)}<SFlag x={0} y={-160} h={460} w={230} f={f} kind="us" /></>}
      </L>
      <L>
        <rect x={-2400} y={60} width={4800} height={1200} fill={floor} />
        {kind === 'majlis' && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2400,${100 + i * 70} L2400,${100 + i * 70}`} stroke={i % 2 ? '#C9A24A' : '#5A1E2E'} strokeWidth={10} />)}
        {kind === 'studio' && <Easel x={o.ex ?? 250} y={140} s={0.9} f={f} paint={o.paint === 'cue' ? rev : (o.paint ?? 1)} />}
        {kind === 'hold' && [0, 1].map((i) => <Horse key={i} x={300 + i * 520} y={150} s={0.9} f={f} dir={i ? -1 : 1} seed={i + 1} />)}
        {kind === 'cabin' && <><rect x={-700} y={-20} width={900} height={90} fill="#5A3A22" stroke={LN} strokeWidth={5} />{o.log !== false && <Logbook x={-260} y={0} s={0.45} write={o.log === 'done' ? 1 : rev} />}</>}
        {kind === 'congress' && [-1, 1].map((d) => [0, 1, 2].map((r) => <rect key={d + '' + r} x={d * (500 + r * 260) - 110} y={80 + r * 80} width={220} height={60} fill="#5A3A22" stroke={LN} strokeWidth={4} />))}
        {kind === 'office' && <rect x={-500} y={-40} width={1000} height={100} fill="#5A3A22" stroke={LN} strokeWidth={6} />}
        {o.papers && <Sheet x={o.paperX ?? 0} y={-70} s={0.22} rot={-6} head="" seed={4} />}
        {who(o.who, f, tE, 170, 1, o.dirX)}
        {o.vote && Array.from({ length: 8 }, (_, i) => { const up = clamp((f - tE - i * 4) / 10); return <g key={'v' + i}>{who([[i % 3 ? 'senator' : 'senator2', 'listen', -1500 + i * 420, 320, 0.8]], f + i * 11, 0)}<rect x={-1500 + i * 420 + 30} y={320 - 300 - up * 140} width={22} height={60} rx={10} fill="#F0C6A0" stroke={LN} strokeWidth={3} opacity={up} /></g>; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. Show: things on a dark table ----------
/** o: kind 'cargo'|'ivory'|'carpets'|'gifts'|'pearls'|'sword'|'retgifts'|'logbook'|'ledger'|'treaty'|'letter'|'horses'|'water'|'guns',
 *  items cue words (a list, one per item), gone (pearls), found */
export const Show = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'cargo';
  const it = (i: number) => { const w = (o.items ?? [])[i]; const t = w ? at(tw(o.n, w, 0.2 + i * 0.2)) : at(tw(o.n, undefined, 0.15 + i * 0.18)); return E.back(clamp((f - t + 4) / 12)); };
  const pop = (i: number, el: React.ReactNode, x: number, y: number) => { const p = it(i); return <g key={i} transform={`translate(${x},${y + (1 - p) * 60}) scale(${0.3 + 0.7 * p})`} opacity={clamp(p * 2)}>{el}</g>; };
  return (
    <Scene cam={move(f, len, { x: 0, y: -320, w: 1800, h: 1012 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={850} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'cargo' && [pop(0, <Sack x={0} y={0} s={1.2} word="DATES" color="#C9A46A" seed={1} />, -520, 80), pop(1, <Sack x={0} y={0} s={1.25} word="COFFEE" color="#8A6A4A" seed={2} />, 0, 90), pop(2, <Sack x={0} y={0} s={1.2} word="CLOVES" color="#B88A5A" seed={3} />, 520, 80)]}
        {kind === 'ivory' && [pop(0, <Tusks x={0} y={0} s={1.3} />, -380, 0), pop(1, <g>{[0, 1, 2, 3].map((j) => <circle key={j} cx={j * 60 - 90} cy={-40 - (j % 2) * 40} r={44} fill="#E8B84A" stroke={LN} strokeWidth={4} opacity={0.85} />)}</g>, 300, 60), pop(2, <g><path d="M-160,0 L-140,-200 L140,-210 L160,0 Z" fill="#8A5A3A" stroke={LN} strokeWidth={5} /><path d="M-140,-200 L140,-210 L150,-150 L-150,-140 Z" fill="#A0704A" /></g>, 620, 60)]}
        {kind === 'carpets' && [pop(0, <Crate x={0} y={0} s={2.4} />, -500, 80), pop(1, <Carpet x={0} y={0} s={0.9} open={0.15 + rev * 0.85} seed={1} />, 150, 60)]}
        <g transform={kind === 'gifts' || kind === 'retgifts' || kind === 'ivory' ? 'translate(0,-40) scale(1.22)' : undefined}>
        {kind === 'gifts' && [pop(0, <g><Horse x={-60} y={0} s={0.75} f={f} seed={2} /><Horse x={90} y={30} s={0.75} f={f + 9} seed={3} /></g>, -620, 40), pop(1, <Pearls x={0} y={0} s={0.55} f={f} />, -80, -20), pop(2, <g transform="rotate(-70)"><Sword rot={0} s={2} glint={(Math.sin(f / 8) + 1) / 2} /></g>, 400, -10), pop(3, <Carpet x={0} y={0} s={0.5} seed={0} />, 650, 40)]}
        {kind === 'pearls' && <Pearls x={0} y={-60} s={1.4} f={f} gone={o.gone ? (o.found ? 1 - clamp((f - at(tw(o.n, o.found, 0.7))) / 20) : rev) : 0} />}
        {kind === 'sword' && <g transform="translate(0,-60) rotate(-70)"><Sword rot={0} s={3} glint={(Math.sin(f / 8) + 1) / 2} /></g>}
        {kind === 'retgifts' && [pop(0, <Barge x={0} y={0} s={0.5} f={f} />, -560, 20), pop(1, <g><Colt x={-60} y={0} s={0.7} rot={-8} /><Colt x={60} y={60} s={0.7} rot={6} /></g>, -80, -60), pop(2, <g><Mirror x={-90} y={0} s={0.55} f={f} /><Mirror x={90} y={0} s={0.55} f={f + 20} /></g>, 300, 80), pop(3, <Chandelier x={0} y={0} s={0.6} f={f} />, 650, -200)]}
        </g>
        {kind === 'logbook' && <Logbook x={0} y={-40} s={1.1} write={o.full ? 1 : rev} />}
        {kind === 'ledger' && <Logbook x={0} y={-40} s={1.1} write={rev} ledger />}
        {kind === 'treaty' && <g><Sheet x={-60} y={-330} s={0.9} rot={-3} head={o.head ?? 'TREATY · 1833'} />{[0, 1].map((i) => <circle key={i} cx={-140 + i * 220} cy={-40} r={38 * clamp(rev * 3 - i)} fill={i ? '#2E3A67' : '#A8202E'} stroke={LN} strokeWidth={4} />)}</g>}
        {kind === 'letter' && <Letter x={0} y={-240} s={2} rot={-4} seal={1} f={f} />}
        {kind === 'herald' && <g transform={`rotate(${-3 + Math.sin(f / 40) * 1})`}><rect x={-560} y={-720} width={1120} height={760} fill="#EFE6D0" stroke={LN} strokeWidth={6} /><text x={0} y={-600} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={88} fill="#1A1220">THE NEW YORK HERALD</text><path d="M-520,-570 L520,-570 M-520,-556 L520,-556" stroke="#1A1220" strokeWidth={4} /><text x={0} y={-520} textAnchor="middle" fontFamily="Fraunces" fontSize={34} fill="#1A1220">NEW YORK · TUESDAY, MAY 5, 1840</text><text x={-500} y={-440} fontFamily="Alfa Slab One" fontSize={44} fill="#1A1220" opacity={clamp(rev * 2)}>THE ARAB SHIP</text>{Array.from({ length: 22 }, (_, i) => <rect key={i} x={i % 2 ? 20 : -500} y={-400 + Math.floor(i / 2) * 36} width={480 * (0.6 + rnd(i) * 0.4)} height={14} fill="#5A5048" opacity={0.6} />)}</g>}
        {kind === 'water' && <g><Barrel x={-200} y={60} s={3} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 160},${20})`}><path d="M-40,0 L-50,-120 L50,-120 L40,0 Z" fill="#C9B08A" stroke={LN} strokeWidth={4} /><rect x={-46} y={-110 + 80 * clamp(rev * 3 - i)} width={92} height={10} fill="#6ACAE8" opacity={1 - clamp(rev * 3 - i)} /></g>)}</g>}
        {kind === 'guns' && [0, 1, 2].map((i) => pop(i, <SeaGun x={0} y={0} s={1.1} rot={-3 + i * 3} weed={i === 1} />, -500 + i * 500, -40 + (i % 2) * 60))}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. Rail: the steam train ----------
export const Rail = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const tx = -1600 + f * 9;
  return (
    <Scene cam={move(f, len, { x: -600 + f * 7, y: -380, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, 1)} vignette={0.35}>
      <Sky k={k} horizon={-150} sun={[-600, -650, 80]} />
      <Clouds k={k} y={-900} n={5} speed={6} />
      <L p={0.3}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-2600 + i * 700},-140 Q${-2250 + i * 700},${-420 - (i % 3) * 80} ${-1900 + i * 700},-140 Z`} fill="#6A8A5A" stroke={LN} strokeWidth={4} />)}</L>
      <L p={0.6}>{Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${-2400 + i * 420},-60)`}><rect x={-10} y={-180} width={20} height={180} fill="#6A4A2A" /><circle cx={0} cy={-220} r={90 + (i % 3) * 20} fill={['#4A7A3A', '#5A8A4A', '#3A6A3A'][i % 3]} stroke={LN} strokeWidth={4} /></g>)}</L>
      <L><Ground y={40} color="#B8A878" lip="#D8C898" />
        <rect x={-4000} y={60} width={12000} height={14} fill="#5A5A64" /><rect x={-4000} y={96} width={12000} height={14} fill="#5A5A64" />
        {Array.from({ length: 80 }, (_, i) => <rect key={i} x={-4000 + i * 150} y={56} width={30} height={60} fill="#6A4A2A" />)}
        <Train x={tx} y={60} s={0.9} f={f} n={2} looks={[lk('ahmad'), lk('cr1'), lk('ny1'), lk('cr2'), lk('ny3'), lk('cr4')]} />
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7b. on the Sultanah's deck ----------
/** o: k, who, wheel (a ship's wheel at x), crowdN (Omani sailors along the rail), storm */
export const Deck2 = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const tilt = Math.sin(f / 31) * 1.4;
  return (
    <Scene cam={move(f, len, camB(o, -400, 2000), o.v ?? 0)} vignette={0.5}>
      <Sky k={k} horizon={-60} sun={dark(k) ? null : [-600, -700, 70]} stars={dark(k)} />
      <Clouds k={k} y={-900} n={6} speed={8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} />{o.coast === 'ny' && <g transform="translate(0,-60) scale(0.3)"><Waterfront y={0} signs={false} /></g>}</L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          <rect x={-130} y={-1500} width={44} height={1350} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
          {[0, 1].map((i) => <g key={i}><rect x={-600 + i * 80} y={-1100 + i * 280} width={1000 - i * 160} height={18} fill="#5A3A2A" /><path d={`M${-580 + i * 80},${-1086 + i * 280} L${400 - i * 80},${-1086 + i * 280} Q${420 - i * 80 + 20},${-950 + i * 280} ${400 - i * 80},${-820 + i * 280} Q-100,${-790 + i * 280 + Math.sin(f / 14 + i) * 6} ${-580 + i * 80},${-820 + i * 280} Z`} fill="#F6EBD2" stroke={LN} strokeWidth={4} /></g>)}
          <path d="M-900,-200 L-120,-1450 M800,-200 L-80,-1450" stroke="#3A2A22" strokeWidth={5} />
          <g transform="translate(-108,-1500) scale(1,1)"><SFlag x={0} y={0} h={0} w={160} f={f} kind={o.flag ?? 'om'} /></g>
        </g>
        <rect x={-2000} y={-200} width={4000} height={1200} fill="#9C6B45" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2000,${-200 + i * 40} L2000,${-200 + i * 40}`} stroke="#7A4E32" strokeWidth={4} />)}
        {Array.from({ length: o.crowdN ?? 0 }, (_, i) => <g key={'cr' + i}>{who([['cr' + (i + 1), i % 2 ? 'listen' : 'nod', -1100 + i * 230, -60, 0.7]], f + i * 9, tE)}</g>)}
        {o.wheel !== false && <g transform={`translate(${o.wheelX ?? 260},-60) rotate(${Math.sin(f / 20) * 25})`}><circle r={130} fill="none" stroke="#7A4B2A" strokeWidth={22} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0,0 L${Math.cos(i * Math.PI / 4) * 175},${Math.sin(i * Math.PI / 4) * 175}`} stroke="#7A4B2A" strokeWidth={14} strokeLinecap="round" />)}<circle r={26} fill="#C9A24A" stroke={LN} strokeWidth={4} /></g>}
      </L>
      <L>{who(o.who, f, tE, 120)}</L>
      <L p={1.3}><rect x={-2200} y={260} width={4400} height={40} fill="#3A2A26" stroke={LN} strokeWidth={4} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2200 + i * 210} y={290} width={30} height={300} fill="#3A2A26" stroke={LN} strokeWidth={3} />)}<rect x={-2200} y={292} width={4400} height={18} fill="#E8B84A" /></L>
      {dark(k) && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. title card ----------
export const STitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#121A2A" /><Glow x={0} y={-320} r={760 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.6}><Sea k="dusk" y={260} rows={3} gap={60} amp={8} /><g opacity={0.55}><Sultanah x={-120 + f * 0.8} y={300} s={0.55} f={f} dark={0.5} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'السلطانة'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'AL-SULTANAH · 1840'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { ll, SPINS, rnd };
