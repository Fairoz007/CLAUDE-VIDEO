// Al Wajbah 1893: this story's shot templates (T(options) -> Shot). Every shot moves the camera, every figure acts,
// the ship bobs, flags wave, dust and smoke drift. Events land on a cue word when given (o.w, or `at` in Video.tsx).
//   Hold    the dark hold of the corvette Merrikh: captives seated, a guard, a swinging lantern
//   Bay     Al Bidda from the shore: the corvette at anchor (fires on cue), the garrison fort, houses, boats, people
//   Desert  the open desert: Al Wajbah fort, wells, camels and horses, riders gathering or rising over a dune
//   QBattle the fight: 'march' (the column walks west), 'fire' (both sides fire, smoke), 'retreat', 'shaqab' (the small fort)
//   Siege   the Al Bidda fort ringed by Qatari fighters; soldiers on the wall with empty skins; a white cloth on cue
//   QMapS   the Gulf map (QMap) with pins and routes drawn on cue
//   QProp   close objects: chest (count of liras), well (rope cut on cue), skins, flag (folded Ottoman flag), decree
//   QTitle  the title card over the fort
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground, Lantern } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, LN } from './gulfkit';
import { CoralHouse } from './fjkit';
import { Dunes, Dust, GunSmoke, Longboat, MudHouse, Sheet, look } from './bbkit';
import { Warship, ZFlag } from './zzkit';
import { BFort, Chest, QMap, Rider, Rifle, Skin, WFort, Well } from './qkit';
import { O, SK, act, cast, dark, move, sandC, tw, words } from './shots';

const sea = (k: SkyKey) => (k === 'night' ? 'night' : k) as SkyKey;
const qGun = (f: number, i: number, aim = false) => <Rifle rot={aim ? -78 : -8} s={0.9} flash={aim ? Math.max(0, 1 - ((f + i * 23) % 50) / 6) : 0} />;
/** Qatari men standing in a row with rifles; aim makes them fire in turn */
const qMen = (n: number, x0: number, y: number, f: number, dx = 170, aim = false, s = 1, seed = 0) => Array.from({ length: n }, (_, i) => <Puppet key={'q' + i} look={look(-(i + 1 + seed))} pose={aim ? act(f, 'aim', i, 0) : act(f, i % 3 === 0 ? 'raise' : 'guard', i, 0)} x={x0 + i * dx} y={y + (i % 2) * 40} s={s} frame={f + i * 5} holdR={qGun(f, i, aim)} />);
const soldiers = (n: number, x0: number, y: number, f: number, mode: 'aim' | 'walk' | 'stand' | 'back' | 'thirst', dx = 150, s = 1) => Array.from({ length: n }, (_, i) => {
  const wk = mode === 'walk' ? walk(f + i * 11, { dir: -1, cps: 1 }) : mode === 'back' ? walk(f + i * 9, { dir: 1, cps: 1.2 }) : null;
  const pose = wk ? { ...(mode === 'back' ? EMO.worried : EMO.determined), ...wk.pose, sweat: 0.4 } : mode === 'aim' ? act(f, 'aim', i, 0) : mode === 'thirst' ? { ...EMO.worried, sweat: 0.8, ...G.chest, headTilt: 8 + Math.sin(f / 20 + i) * 4 } : act(f, 'stand', i, 0);
  const xx = x0 + i * dx + (mode === 'walk' ? -f * 2.4 : mode === 'back' ? f * 2.6 : 0);
  return <Puppet key={'o' + i} look={i === 1 && mode !== 'thirst' ? look('effendi') : look(i)} pose={pose} x={xx} y={y + (i % 2) * 50} s={s} frame={f + i * 4} holdR={<Rifle rot={mode === 'aim' ? -80 : mode === 'thirst' ? 10 : -4} s={0.9} flash={mode === 'aim' ? Math.max(0, 1 - ((f + i * 17) % 44) / 6) : 0} />} />;
});

// ---------- the corvette's hold ----------
export const Hold = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const n = o.captives ?? 5;
  const roll = Math.sin(f / 30) * 1.2;
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: o.cw ?? 1800, h: (o.cw ?? 1800) * 0.5625 }, o.v ?? 0)} vignette={0.7}>
      <L p={0.5}><g transform={`rotate(${roll} 0 -400)`}><rect x={-2600} y={-1700} width={5200} height={1800} fill="#3A2A26" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-2600} y={-1700 + i * 130} width={5200} height={10} fill="#2A1C1A" />)}
        {[-1300, -400, 500, 1400].map((x, i) => <g key={i}><rect x={x - 40} y={-1700} width={80} height={1800} fill="#4A3228" stroke={LN} strokeWidth={5} /><path d={`M${x - 40},-900 L${x - 260},-1200 M${x + 40},-900 L${x + 260},-1200`} stroke="#4A3228" strokeWidth={30} /></g>)}
        <circle cx={900} cy={-820} r={70} fill="#9FD0E8" stroke={LN} strokeWidth={10} opacity={0.8} />
        <Glow x={900} y={-820} r={260} color="#BFE6F2" o={0.18} /></g></L>
      <L><rect x={-2400} y={60} width={4800} height={1200} fill="#2A1C18" />
        {Array.from({ length: n }, (_, i) => <Puppet key={i} look={i === 0 ? look('ahmed') : look(-(i + 2))} pose={i === 0 ? (o.talk ? act(f, 'tell', 0, tE) : { ...EMO.determined, ...G.clasp, headTilt: Math.sin(f / 30) * 4 }) : act(f, i % 2 ? 'sit' : 'listen', i, tE)} x={-700 + i * 300} y={140 + (i % 2) * 40} s={0.95} frame={f + i * 6} tint="#1A1030" tintK={0.25} />)}
        {o.guard !== false && <Puppet look={look(3)} pose={act(f, 'guard', 0, tE)} x={1000} y={100} s={1} frame={f} holdR={<Rifle rot={-4} s={0.9} />} tint="#1A1030" tintK={0.2} />}
        {cast(o, f, tE)}
      </L>
      <L p={1.2}><Lantern x={-200} y={-640} s={1.4} swing={12} seed={2} /></L>
      <Glow x={-200} y={-500} r={900} color="#FFB45A" o={0.22 + Math.sin(f / 9) * 0.03} />
      <Wash color="#14102A" o={0.25} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- Al Bidda from the shore ----------
/** o: k, ship (corvette at x sx), fire (the ship's guns fire from cue: smoke over the houses), fort (garrison fort), boat (a longboat
 *  rows from shore to ship), dhows, flee (families walk inland, left), arrive (the ship glides in), who */
export const Bay = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const fires = o.fire ? [0, 1, 2, 3, 4, 5].map((i) => tE + i * 26).filter((t) => t < len + 30) : [];
  const hitT = o.fire ? clamp((f - tE - 10) / 40) : 0;
  const sx = (o.sx ?? 900) + (o.arrive ? (1 - E.soft(clamp(f / Math.max(30, len * 0.8)))) * 900 : 0);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} shake={o.fire && f > tE && f < tE + 90 ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-120} sun={nt ? null : [-800, -700, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={k} y={-920} n={4} speed={7} />
      <L p={0.35}><Sea k={sea(k)} y={-120} rows={4} gap={46} amp={6} />{(o.ship ?? true) && <Warship x={sx} y={-40} s={o.ss ?? 0.62} f={f} kind="small" dir={-1} fire={fires} ensign ot dark={nt ? 0.5 : 0} lights={nt} seed={2} />}
        {o.dhows && [0, 1].map((i) => <Dhow key={i} x={-1300 + i * 600} y={-80 + i * 20} s={0.32} f={f} seed={i + 2} crew={2} />)}</L>
      <L p={0.6}>
        {(o.fort ?? true) && <BFort x={o.fx ?? -1200} y={60} s={0.55} f={f} dark={nt ? 0.5 : 0} />}
        {[-600, -250, 120, 480].map((x, i) => <CoralHouse key={i} x={x} y={70} s={0.6} seed={i + 4} dark={nt ? 0.45 : 0} burn={o.fire ? hitT * (i % 2 ? 0.4 : 0.2) : 0} />)}
        {o.fire && hitT > 0 && [-420, 300].map((x, i) => Array.from({ length: 5 }, (_, j) => { const ph = ((f - tE) / 50 + j / 5 + i * 0.4) % 1; return <circle key={i + '' + j} cx={x + Math.sin(ph * 6 + i) * 60} cy={-120 - ph * 520} r={60 + ph * 140} fill="#6A5A62" opacity={0.45 * (1 - ph) * hitT} />; }))}
        {o.boat && <Longboat x={-200 + clamp((f - tE) / Math.max(40, len)) * 900} y={-30} s={0.5} f={f} n={4} />}
      </L>
      <L p={0.85}><Ground y={160} color={nt ? '#6A5A6A' : '#E9D2A4'} lip="#FFF0C8" /></L>
      <L>
        {o.flee && Array.from({ length: 5 }, (_, i) => { const w = walk(f + i * 9, { dir: -1 }); return <Puppet key={'fl' + i} look={i % 2 ? look('wo' + i) : look(-(i + 4))} pose={{ ...EMO.worried, ...w.pose, ...(i % 2 ? {} : { lhx: -40, lhy: -380, rhx: 40, rhy: -380 }) }} x={600 + i * 220 - f * 2.4} y={300 + (i % 2) * 50} s={i === 4 ? 0.7 : 1} frame={f + i * 5} />; })}
        {cast(o, f, tE, 300)}
      </L>
      <L p={1.3} blur={3}><Palm x={-1500} y={560} s={1.5} seed={41} /></L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the desert and Al Wajbah fort ----------
/** o: k, fort (show WFort at fx), wells, riders n (camels and horses standing), arrive (riders walk in from the right),
 *  ridge (riders rise over the dune line on cue), men n (standing with rifles), camels n (no riders), who */
export const Desert = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const rise = o.ridge ? E.soft(clamp((f - tE) / 40)) : 1;
  const nr = o.riders ?? 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -400, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-150} sun={nt ? null : [o.sunX ?? 700, -650, 90]} moon={nt ? [600, -800] : null} stars={nt} />
      <Clouds k={k} y={-940} n={3} speed={5} />
      <L p={0.3}><Dunes y={-130} color={nt ? '#5E5672' : k === 'dusk' ? '#C49068' : '#D9B07A'} seed={7} h={120} /></L>
      <L p={0.5}>{(o.fort ?? true) && <WFort x={o.fx ?? 0} y={-40} s={o.fs ?? 0.55} f={f} dark={nt ? 0.6 : k === 'dusk' ? 0.2 : 0} gate={o.gate ?? 0} flag={o.flag} today={o.today} />}
        {o.palms && [-1500, -1250, 1400].map((x, i) => <Palm key={i} x={x} y={-20} s={0.8} seed={i + 3} dark={nt ? '#201A30' : undefined} />)}</L>
      <L p={0.8}><Ground y={30} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F7DDA8'} />
        {o.wells && [-900, 1000].map((x, i) => <Well key={i} x={x} y={130} s={0.5} f={f} />)}
        {(o.camels ?? 0) > 0 && Array.from({ length: o.camels }, (_, i) => <Rider key={'c' + i} x={-1200 + i * 480} y={200} s={0.75} f={f} look={look(-(i + 5))} mount="camel" seed={i} dir={i % 2 ? -1 : 1} dark={nt ? 0.5 : 0} pose={{ ...EMO.warm, headTilt: Math.sin(f / 30 + i) * 5, lhx: 40, lhy: -240, rhx: 60, rhy: -250 }} />)}
      </L>
      {nr > 0 && <L p={0.9}><g transform={`translate(0,${(1 - rise) * 420})`}>{Array.from({ length: nr }, (_, i) => {
        const arrive = o.arrive ? Math.max(0, (1 - clamp((f - i * 6) / Math.max(40, len * 0.8))) * 1500) : 0;
        return <Rider key={'r' + i} x={(o.rx ?? -1500) + i * (o.rdx ?? 330) + arrive} y={(o.ry ?? 170) - (i % 2) * 40} s={o.rs ?? 0.85} f={f} look={look(-(i + 1))} mount={i % 3 === 1 ? 'horse' : 'camel'} seed={i} dir={o.arrive ? -1 : (o.rdir ?? -1)} walk={!!o.arrive} raise={o.raise && i % 2 === 0} dark={nt ? 0.5 : 0} gun={<Rifle rot={o.raise && i % 2 === 0 ? -30 : -8} s={0.9} />} />;
      })}</g></L>}
      <L>{(o.men ?? 0) > 0 && qMen(o.men, o.mx ?? -700, o.my ?? 230, f, 200, !!o.aim)}{cast(o, f, tE, 170)}</L>
      {o.dust && <L p={1.05}><Dust x0={-1600} x1={1600} y={260} f={f} o={0.45} /></L>}
      {k === 'noon' && <Wash color="#FFF2C0" o={0.1} />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      <L p={1.3} blur={3}><Dunes y={460} color={sandC(k)} seed={11} h={110} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- the fight ----------
/** mode 'march' (the column walks left across open sand), 'fire' (the Ottoman line kneels left, the Qatari line fires from the dunes right),
 *  'retreat' (the column walks back right through smoke), 'shaqab' (soldiers behind a small fort wall, riders circle). o.sun moves the sun across */
export const QBattle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'fire';
  const sunX = o.sun ? -900 + clamp(f / len) * 1800 : 700;
  const smoke = mode === 'fire' || mode === 'shaqab' ? clamp((f - tE + 30) / 60) : mode === 'retreat' ? 0.6 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} shake={mode === 'fire' ? 2 : 0} vignette={0.45}>
      <Sky k={k} horizon={-140} sun={[sunX, -650 + Math.abs(sunX) * 0.12, 80]} />
      <Clouds k={k} y={-900} n={3} speed={6} />
      <L p={0.3}><Dunes y={-120} color={k === 'dusk' ? '#C49068' : '#D9B07A'} seed={18} h={140} /></L>
      <L p={0.5}>{mode === 'march' && o.fort !== false && <WFort x={1700} y={-60} s={0.3} f={f} />}{mode === 'shaqab' && <BFort x={-200} y={40} s={0.5} f={f} flag={false} />}</L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip="#F7DDA8" /></L>
      <L>
        {mode === 'march' && soldiers(o.sold ?? 7, 400, 140, f, 'walk', 210)}
        {mode === 'fire' && <>{soldiers(o.sold ?? 6, -1300, 120, f, 'aim', 140)}<g>{Array.from({ length: o.riders ?? 4 }, (_, i) => <Rider key={'r' + i} x={350 + i * 330} y={100 - (i % 2) * 40} s={0.78} f={f} look={look(-(i + 1))} mount={i % 2 ? 'horse' : 'camel'} seed={i} dir={-1} gun={qGun(f, i, true)} pose={{ ...act(f, 'aim', i, 0), turn: -0.3 }} />)}</g>{qMen(o.men ?? 3, 250, 320, f, 240, true)}</>}
        {mode === 'retreat' && soldiers(o.sold ?? 6, -1500, 140, f, 'back', 200)}
        {mode === 'shaqab' && <>{soldiers(4, -650, -20, f, 'aim', 140, 0.8)}{Array.from({ length: 4 }, (_, i) => { const a = f / 40 + i * 1.57; return <Rider key={'c' + i} x={Math.cos(a) * 1100} y={260 + Math.sin(a) * 80} s={0.6} f={f} look={look(-(i + 2))} mount={i % 2 ? 'horse' : 'camel'} seed={i} dir={Math.sin(a) > 0 ? -1 : 1} run gun={qGun(f, i, i % 2 === 0)} />; })}</>}
        {cast(o, f, tE, 200)}
      </L>
      {(mode === 'march' || mode === 'fire' || mode === 'shaqab') && <L p={1.05}><Dust x0={-1600} x1={1600} y={260} f={f} o={mode === 'march' ? 0.35 : 0.6} /></L>}
      {smoke > 0 && <L p={1.1}><g opacity={0.5}><GunSmoke x0={-1400} x1={1400} y={-380} f={f} t={smoke} /></g></L>}
      {o.hot && <Wash color="#FFE6A0" o={0.14} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the siege of the Al Bidda fort ----------
/** o: k, ring (Qatari fighters before the walls), wall (soldiers on the wall with empty skins), white (a white cloth on cue), well (cut on cue), who */
export const Siege = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={k} horizon={-150} sun={nt ? null : [700, -700, 90]} moon={nt ? [700, -800] : null} stars={nt} />
      <L p={0.3}><Sea k={sea(k)} y={-150} rows={2} gap={40} amp={4} /><Warship x={1600} y={-110} s={0.25} f={f} kind="small" dir={-1} ensign ot dark={nt ? 0.5 : 0} seed={3} /></L>
      <L p={0.55}><BFort x={o.fx ?? 0} y={40} s={o.fs ?? 0.75} f={f} dark={nt ? 0.5 : 0} white={o.white ? clamp((f - tE) / 20) : 0} />
        {o.wall && Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${(o.fx ?? 0) - 300 + i * 190},${40 - 0.75 * 400})`}><Puppet look={look(i)} pose={{ ...EMO.worried, sweat: 0.8, ...G.chest, headTilt: 8 + Math.sin(f / 20 + i) * 5 }} x={0} y={0} s={0.5} frame={f + i * 6} /><Skin x={60} y={-140} s={0.35} full={0.1} rot={20 + Math.sin(f / 15 + i) * 8} /></g>)}
      </L>
      <L p={0.85}><Ground y={60} color={sandC(k)} lip="#F7DDA8" />{o.well && <Well x={o.wx ?? 900} y={200} s={0.75} f={f} cut={clamp((f - tE) / 25)} />}</L>
      <L>{o.ring && <>{qMen(o.ring, -1500, 320, f, 260, false, 1, 1)}{Array.from({ length: 2 }, (_, i) => <Rider key={'r' + i} x={900 + i * 420} y={260} s={0.6} f={f} look={look(-(i + 6))} mount={i ? 'horse' : 'camel'} seed={i + 4} dir={-1} gun={<Rifle rot={-8} s={0.9} />} />)}</>}{cast(o, f, tE, 300)}</L>
      {nt && <Wash color="#1a1440" o={0.25} />}{k === 'noon' && <Wash color="#FFF2C0" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the map ----------
const FOCUS: Record<string, [number, number]> = { gulf: [0, -500], all: [-100, -700], qatar: [470, 250], doha: [585, 260], south: [300, 200], north: [-500, -1100] };
export const QMapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = FOCUS[o.focus ?? 'gulf'] ?? [0, 0];
  const zoom = o.zoom ?? 3600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><QMap f={f} q={o.q === 'on' ? clamp((f - tE) / 15) : (o.q ?? 0)} pins={pins} routes={routes} cut={o.cut ? clamp((f - at(tw(o.n, o.cut, 0.6))) / 10) : 0} ts={o.ts ?? zoom / 3600} labels={o.labels ?? zoom > 1500} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- close objects ----------
/** kind: chest (coins; o.count big number via words), well, skins, flag (the folded Ottoman flag unfolds on cue), decree (a sheet with a seal), report, letter */
export const QProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'chest';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'chest' && <Chest x={0} y={60} s={1.2} f={f} n={o.fill ? 0.3 + rev * 0.7 : 1} />}
        {kind === 'well' && <Well x={0} y={60} s={1.3} f={f} cut={o.cut ? rev : 0} />}
        {kind === 'skins' && [0, 1, 2].map((i) => <Skin key={i} x={-420 + i * 420} y={-200} s={1.6} full={o.empty ? 1 - rev * 0.9 : 1} rot={Math.sin(f / 20 + i) * 6} />)}
        {kind === 'flag' && <g transform={`translate(0,40) scale(${2})`}><ZFlag x={-80} y={0} h={360} f={f} kind="ot" up={o.raise ? rev : 1} /></g>}
        {kind === 'decree' && <Sheet x={0} y={-320} s={0.95} rot={-2} head={o.head ?? ''} />}
        {kind === 'letter' && [0, 1].map((i) => <Sheet key={i} x={-260 + i * 520} y={-300 + i * 30} s={0.7} rot={-6 + i * 10} head={o.heads ? o.heads[i] : ''} seed={i + 2} />)}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- title card ----------
export const QTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#1E1418" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.45}><WFort x={0} y={420} s={0.75} f={f} dark={0.55} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'معركة الوجبة'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'AL WAJBAH · 1893'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
