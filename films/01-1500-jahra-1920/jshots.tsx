// The Battle of Jahra 1920: this story's shot templates (T(options) -> Shot). Every shot moves the camera, every figure
// acts, palms and banners wave, smoke and dust drift. Events land on a cue word (o.w, or `at` in Video.tsx).
//   JFort   the Red Fort at Jahra: built course by course, the ring of the Ikhwan, the gate shutting, night attacks with
//           flashes from the slits, sails on the bay behind, the ring leaving, the fort today
//   JIn     inside the fort: the courtyard, the one well, water rationed, men on the parapet
//   JTown   Kuwait town on the bay: houses, dhows, the old short wall, the new wall rising, workers, the gate
//   JFight  open ground among Jahra's palms: dawn flashes, the Ikhwan advance, the Kuwaitis falling back, house to house, night fires
//   JCamp   the Ikhwan camp in the desert: tents, fires, banners; a biplane drops leaflets; the camp packs up
//   JBay    Kuwait Bay: boats loading and sailing for Jahra; British warships arriving with a biplane
//   JMap    the Gulf map with the Kuwait-Najd overlay (pins, routes, the 1913 and 1922 areas)
//   JProp   close objects: clock, terms scroll, sealed letter, bucket, leaflets, plan, coins, cups
//   JTitle  the title card over the Red Fort
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground, Lantern } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, Fire, LN } from './gulfkit';
import { Dunes, Dust, GunSmoke, MudHouse, Sheet, Tent, look } from './bbkit';
import { Warship } from './zzkit';
import { Camel, Chest, QMap, Rider, Rifle, Skin, Well } from './qkit';
import { O, SK, act, dark, move, sandC, tw, words } from './shots';
import { Banner, Basket, Biplane, Bucket, ClockFace, JOverlay, Leaflets, RedFort, Spade, TownWall } from './jkit';

const sea = (k: SkyKey) => (k === 'night' ? 'night' : k) as SkyKey;
const gun = (aim: boolean, f = 0, i = 0) => <Rifle rot={aim ? -78 : -8} s={0.9} flash={aim ? Math.max(0, 1 - ((f + i * 23) % 50) / 6) : 0} />;
const armed = (c: string | number) => typeof c === 'string' && (/^(kw|ik)\d/.test(c) || ['salim', 'duwaish', 'dhari', 'dri', 'duaij'].includes(c));
type Who = [string | number, string, number, number?, number?];
/** like shots.cast, with rifles for fighters, tools for workers and night tint */
const jcast = (o: O, f: number, tE: number, ys = 40, tint?: string) => (o.who ?? []).map(([c, a, x, y, s]: Who, i: number) => {
  const go = a === 'walk' || a === 'run' || a === 'charge' || a === 'flee' || a === 'carry';
  const dirX = a === 'flee' ? -1 : (o.dirX ?? (x < 0 ? 1 : -1));
  const wk = go ? (a === 'run' || a === 'charge' || a === 'flee' ? run(f + i * 7, { dir: dirX }) : walk(f + i * 9, { dir: dirX })) : null;
  let pose: any = wk ? { ...(a === 'flee' ? EMO.worried : EMO.determined), ...wk.pose } : act(f, a === 'dig' ? 'pull' : a === 'tread' ? 'stand' : a, i, tE);
  if (a === 'carry') pose = { ...pose, lhx: 40, lhy: -470, rhx: 70, rhy: -480 };
  if (a === 'dig') pose = { ...pose, lean: 14 + Math.sin(f / 6 + i) * 10, lhx: 60, lhy: -300 + Math.sin(f / 6 + i) * 40, rhx: 90, rhy: -250 + Math.sin(f / 6 + i) * 40 };
  if (a === 'tread') pose = { ...EMO.warm, hipY: Math.abs(Math.sin(f / 5 + i)) * 20, lhx: -90, lhy: -300, rhx: 90, rhy: -300 };
  const speed = a === 'walk' || a === 'carry' ? 2.2 : 7;
  const dx = go ? dirX * Math.min(f * speed, o.maxRun ?? 1e9) : Math.sin(f / 40 + i) * 10;
  const hold = a === 'carry' ? { holdR: <g transform="translate(-20,-60)"><Basket s={0.9} load={i % 2 ? 'stone' : 'mud'} /></g> } : a === 'dig' ? { holdR: <Spade rot={-150} s={0.9} /> } : armed(c) && ['guard', 'raise', 'aim', 'point', 'order', 'run', 'charge', 'walk', 'stand', 'watch'].includes(a) ? { holdR: gun(a === 'aim', f, i) } : {};
  return <Puppet key={'j' + i} look={look(c)} pose={pose} x={x + dx} y={y ?? ys} s={s ?? 1} frame={f + i * 5} {...hold} tint={tint} tintK={tint ? 0.3 : undefined} />;
});
/** a row of fighters (kw or ik); mode stand | aim | run (left/right by dir) | walk */
const row = (pre: 'kw' | 'ik', n: number, x0: number, y: number, f: number, mode: 'stand' | 'aim' | 'run' | 'walk' | 'raise', dx = 200, dir = -1, s = 1, tint?: string, seed = 0) => Array.from({ length: n }, (_, i) => {
  const wk = mode === 'run' ? run(f + i * 7, { dir }) : mode === 'walk' ? walk(f + i * 9, { dir }) : null;
  const pose = wk ? { ...EMO.determined, ...wk.pose } : act(f, mode === 'raise' ? 'raise' : mode === 'aim' ? 'aim' : 'guard', i, 0);
  const xx = x0 + i * dx + (wk ? dir * f * (mode === 'run' ? 6 : 2.2) : 0);
  return <Puppet key={pre + i} look={look(pre + ((i + seed) % 24))} pose={pose} x={xx} y={y + (i % 2) * 44} s={s} frame={f + i * 5} holdR={gun(mode === 'aim', f, i)} tint={tint} tintK={tint ? 0.35 : undefined} />;
});
const palms = (xs: number[], y: number, s: number, nt: boolean, seed = 1) => xs.map((x, i) => <Palm key={'p' + i} x={x} y={y} s={s} seed={seed + i} dark={nt ? '#1E1830' : undefined} />);
const NIGHT = '#1A1440';

// ---------- the Red Fort ----------
/** o: k, fx, fs, build (0..1 or 'grow'), shut ('cue': the gate shuts at the cue), open (gate open), flash (slits fire), men (on the parapet),
 *  ring (n Ikhwan before the fort, riders and banners), attack (night: figures with torches move to the walls), leave (the ring walks off right),
 *  enter (n Kuwaitis run to the gate), sails (boats on the bay behind, approaching on cue), houses, today, dunefire, who */
export const JFort = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const build = o.build === 'grow' ? E.soft(clamp(f / Math.max(30, len * 0.85))) : (o.build ?? 1);
  const gate = o.shut === 'cue' ? 1 - clamp((f - tE) / 18) : o.open ? 1 : 0;
  const sailT = o.sails ? E.soft(clamp((f - tE + 20) / Math.max(40, len))) : 0;
  const tint = nt ? NIGHT : undefined;
  const fx = o.fx ?? 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? fx, y: o.cy ?? -420, w: o.cw ?? 2600, h: (o.cw ?? 2600) * 0.5625 }, o.v ?? 0)} shake={o.attack && f > tE ? 1.5 : 0} vignette={nt ? 0.65 : 0.4}>
      <Sky k={k} horizon={-170} sun={nt ? null : [o.sunX ?? 900, -700, 90]} moon={nt ? [-900, -820] : null} stars={nt} />
      <Clouds k={k} y={-950} n={3} speed={5} />
      <L p={0.25}><Sea k={sea(k)} y={-170} rows={2} gap={34} amp={4} />
        {o.sails && [0, 1, 2].map((i) => <Dhow key={i} x={-2000 + sailT * 900 + i * 380} y={-140 + i * 10} s={0.3} f={f} seed={i + 3} crew={2} />)}</L>
      <L p={0.4}>{!o.sails && <Dunes y={-120} color={nt ? '#4E4664' : k === 'dusk' ? '#B98A64' : '#D9B07A'} seed={9} h={70} />}
        {o.dunefire && Array.from({ length: 8 }, (_, i) => ((f + i * 17) % 40) < 5 ? <g key={i}><circle cx={-1500 + i * 420} cy={-150 - (i % 3) * 20} r={20} fill="#FFE08A" /><Glow x={-1500 + i * 420} y={-150} r={90} color="#FFC04A" o={0.6} /></g> : null)}</L>
      <L p={0.55}>{palms([-1900, -1650, -1350, 1350, 1650, 1950], -60, 0.75, nt, 3)}
        {(o.houses ?? !o.today) && [-1150, 1150].map((x, i) => <MudHouse key={i} x={x} y={-30} s={0.55} seed={i + 2} dark={nt ? 0.5 : 0} lit={nt ? 0.6 : 0} />)}
        <RedFort x={fx} y={30} s={o.fs ?? 0.8} f={f} build={build} gate={gate} flash={o.flash ? clamp((f - tE) / 6) : 0} dark={nt ? 0.6 : k === 'dusk' ? 0.2 : 0} men={o.men ?? 0} today={o.today} />
        {o.attack && Array.from({ length: 7 }, (_, i) => { const p = clamp((f - i * 6) / Math.max(40, len * 0.8)); const xx = (i < 4 ? -1250 : 1250) + (i < 4 ? 1 : -1) * p * 520 + (i % 4) * 90 * (i < 4 ? 1 : -1); return <g key={'a' + i}><Puppet look={look('ik' + i)} pose={{ ...EMO.determined, ...walk(f + i * 9, { dir: i < 4 ? 1 : -1 }).pose, rhx: 60, rhy: -470 }} x={xx} y={160 + (i % 2) * 30} s={0.62} frame={f + i * 5} tint={NIGHT} tintK={0.45} holdR={<g><rect x={-6} y={-150} width={12} height={150} fill="#6A4A2A" /><g transform="translate(0,-160)"><Fire x={0} y={0} s={0.35} f={f} seed={i} /></g></g>} /><Glow x={xx + 40} y={-130} r={180} color="#FFB04A" o={0.35} /></g>; })}
      </L>
      <L p={0.85}><Ground y={140} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F7DDA8'} />
        {o.enter && Array.from({ length: o.enter }, (_, i) => { const side = i % 2 ? 1 : -1; const p = clamp((f - i * 5) / Math.max(30, len * 0.7)); return <Puppet key={'e' + i} look={look('kw' + i)} pose={{ ...EMO.worried, ...run(f + i * 7, { dir: -side }).pose }} x={fx + side * (1200 - p * 1100) + side * i * 40} y={210 + (i % 3) * 30} s={0.8 - p * 0.15} frame={f + i * 5} holdR={gun(false)} tint={tint} tintK={tint ? 0.3 : undefined} />; })}
      </L>
      {o.ring && <L p={0.95}>{(() => { const go = o.leave ? clamp((f - tE) / Math.max(40, len)) * 1400 : 0; return <g transform={`translate(${go},0)`}>
        {row('ik', o.ring, -1900, 330, f, o.leave ? 'walk' : 'stand', 330, o.leave ? 1 : -1, 0.85, tint)}
        {[-1300, 1300].map((bx, i) => <Banner key={i} x={bx} y={300} s={0.9} f={f} seed={i} />)}
        {[0, 1, 2].map((i) => <Rider key={'r' + i} x={(i === 1 ? 1500 : -1600 + i * 300) + (o.leave ? 0 : Math.sin(f / 50 + i) * 60)} y={260} s={0.62} f={f} look={look('ik' + (i + 9))} mount={i % 2 ? 'horse' : 'camel'} seed={i + 2} dir={o.leave ? 1 : (i === 1 ? -1 : 1)} walk={!!o.leave} dark={nt ? 0.5 : 0} gun={gun(false)} />)}
      </g>; })()}</L>}
      <L>{jcast(o, f, tE, 300, tint)}</L>
      <L p={1.3} blur={3}><Palm x={-1700} y={700} s={1.6} seed={51} dark={nt ? '#120E20' : undefined} /></L>
      {o.attack && f > tE && <L p={1.1}><g opacity={0.35}><GunSmoke x0={-900} x1={900} y={-360} f={f} t={clamp((f - tE) / 40)} /></g></L>}
      {nt && <Wash color={NIGHT} o={0.28} />}{k === 'noon' && <Wash color="#FFF2C0" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- inside the fort ----------
/** o: k, ration (a man draws the bucket; full drops over the shot if o.drop), full, wall (n men on the parapet aim), cups (men hold cups), who */
export const JIn = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const c = nt ? '#5A3A40' : '#B8704E';
  const full = o.drop ? 1 - clamp((f - tE) / 40) * 0.85 : (o.full ?? 0.6);
  const pull = o.ration ? Math.sin(f / 10) * 30 : 0;
  const tint = nt ? NIGHT : undefined;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={0.55}>
      <Sky k={k} horizon={-200} sun={nt ? null : [700, -800, 80]} moon={nt ? [700, -850] : null} stars={nt} />
      <L p={0.45}><rect x={-2600} y={-640} width={5200} height={700} fill={c} stroke={LN} strokeWidth={6} />
        {Array.from({ length: 52 }, (_, i) => <path key={i} d={`M${-2580 + i * 100},-640 l18,-34 l30,0 l18,34 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
        {[-1500, -700, 700, 1500].map((x, i) => <g key={i}><path d={`M${x - 110},60 L${x - 110},-240 Q${x},-320 ${x + 110},-240 L${x + 110},60 Z`} fill="#3A2218" stroke={LN} strokeWidth={6} />{nt && <Glow x={x} y={-120} r={160} color="#FFB04A" o={0.25} />}</g>)}
        {[-2200, 2200].map((x, i) => <path key={'t' + i} d={`M${x - 160},60 L${x - 140},-900 Q${x},-960 ${x + 140},-900 L${x + 160},60 Z`} fill={c} stroke={LN} strokeWidth={6} />)}
        {(o.wall ?? 0) > 0 && Array.from({ length: o.wall }, (_, i) => <g key={'wm' + i} transform={`translate(${-1800 + i * (3600 / o.wall)},-640)`}><Puppet look={look('kw' + (i + 4))} pose={act(f, i % 2 ? 'aim' : 'guard', i, 0)} x={0} y={60} s={0.45} frame={f + i * 6} holdR={gun(i % 2 === 1, f, i)} tint={tint} tintK={tint ? 0.3 : undefined} /></g>)}
      </L>
      <L p={0.8}><Ground y={60} color={nt ? '#5A4A5A' : '#C9946A'} lip={nt ? '#7A6A7A' : '#E2B48A'} /></L>
      <L>
        <g transform="translate(950,200)"><ellipse cx={0} cy={0} rx={260} ry={70} fill="#7A5A40" stroke={LN} strokeWidth={6} /><path d="M-260,0 L-260,-120 L260,-120 L260,0" fill="#9A7A58" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-120} rx={260} ry={60} fill="#2A1A12" stroke={LN} strokeWidth={6} />
          <path d="M-220,-120 L-220,-520 L220,-520 L220,-120" stroke="#6A4A2A" strokeWidth={22} fill="none" /><path d="M-240,-520 L240,-520" stroke="#6A4A2A" strokeWidth={26} />
          {o.ration && <Bucket x={0} y={-160 - Math.max(0, pull)} s={0.8} full={full} />}</g>
        {o.cups && [0, 1, 2].map((i) => <g key={'cu' + i} transform={`translate(${-1500 + i * 260},${120 + Math.sin(f / 9 + i) * 10})`}><path d="M-30,-40 L-24,20 L24,20 L30,-40 Z" fill="#C9B07A" stroke={LN} strokeWidth={4} /><ellipse cx={0} cy={-34} rx={26} ry={8} fill="#5AB4C2" opacity={0.8} /></g>)}
        {jcast(o, f, tE, 260, tint)}
      </L>
      <Motes o={nt ? 0.2 : 0.45} n={16} />
      {nt && <Wash color={NIGHT} o={0.3} />}{k === 'noon' && <Wash color="#FFE6A0" o={0.12} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- Kuwait town ----------
/** o: k, view ('bay' houses and dhows behind | 'wall' close on the wall with workers | 'gate' the gate), wall (0..1, 'grow', 'old' a short wall
 *  among the houses, or false), gate (gate in the wall), open (0..1), work (workers carry baskets / dig / tread mud), camels (loaded beasts walk),
 *  crowd (n people gathered), lit (lanterns at the gate), dhows, who */
export const JTown = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const view = o.view ?? 'bay';
  const wb0 = o.wall === 'grow' ? 0.08 + 0.92 * E.soft(clamp(f / Math.max(30, len * 0.9))) : typeof o.wall === 'number' ? o.wall : o.wall === false || o.wall === 'old' || (o.wall === undefined && view === 'bay') ? 0 : 1;
  const wb = view === 'bay' ? wb0 * 0.55 : wb0;
  const tint = nt ? NIGHT : undefined;
  const hs = view === 'bay' ? 0.8 : 0.6;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2600, h: (o.cw ?? 2600) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-200} sun={nt ? null : [o.sunX ?? -800, -720, 90]} moon={nt ? [800, -820] : null} stars={nt} />
      <Clouds k={k} y={-960} n={4} speed={6} />
      <L p={0.3}><Sea k={sea(k)} y={-200} rows={3} gap={40} amp={5} />
        {(o.dhows ?? view === 'bay') && [0, 1, 2].map((i) => <Dhow key={i} x={-1600 + i * 900 + (o.sail ? f * 3 : 0)} y={-170 + i * 12} s={0.24} f={f} seed={i + 1} crew={2} dir={1} />)}</L>
      <L p={0.5}><Ground y={-60} color={nt ? '#5E5068' : '#DDB984'} lip={nt ? '#7A6A7A' : '#F2D7A4'} />{Array.from({ length: view === 'bay' ? 9 : 6 }, (_, i) => <MudHouse key={i} x={-2300 + i * (view === 'bay' ? 560 : 800)} y={-20 + (i % 2) * 24} s={hs} seed={i + 1} dark={nt ? 0.5 : 0} lit={nt ? 0.7 : 0} />)}
        {o.wall === 'old' && <TownWall x0={-900} x1={900} y={10} build={0.45} gap={600} gx={null} dark={nt ? 0.5 : 0} />}
        {view === 'bay' && <Palm x={1900} y={-40} s={0.8} seed={9} dark={nt ? '#1E1830' : undefined} />}</L>
      <L p={0.75}>
        {wb > 0.02 && <TownWall y={view === 'gate' ? 160 : 80} build={wb} gap={view === 'gate' ? 1400 : 1000} gx={o.gate || view === 'gate' ? (o.gx ?? 0) : null} open={o.shut === 'cue' ? 1 - clamp((f - tE) / 20) : (o.open ?? 1)} dark={nt ? 0.5 : k === 'dusk' ? 0.15 : 0} f={f} lit={o.lit ? 1 : 0} />}
        <Ground y={view === 'gate' ? 170 : 100} color={nt ? '#6A5A6A' : '#E3C08C'} lip={nt ? '#8A7A8A' : '#F7DDA8'} />
        {o.camels && [0, 1].map((i) => <Camel key={'c' + i} x={-1700 + i * 500 + f * 2.2} y={260} s={0.6} f={f} dir={1} seed={i + 1} walk dark={nt ? 0.5 : 0} />)}
      </L>
      <L>
        {o.work && <>{Array.from({ length: 4 }, (_, i) => <Puppet key={'w' + i} look={look(['diver', 'boy', 'kw2', 'sailor'][i])} pose={{ ...EMO.determined, ...walk(f + i * 9, { dir: 1 }).pose, lhx: 40, lhy: -470, rhx: 70, rhy: -480, sweat: 0.4 }} x={-1900 + i * 360 + ((f * 2.2 + i * 200) % 1600)} y={300 + (i % 2) * 40} s={i === 1 ? 0.75 : 0.9} frame={f + i * 5} holdR={<g transform="translate(-20,-60)"><Basket s={0.9} load={i % 2 ? 'stone' : 'mud'} /></g>} tint={tint} tintK={tint ? 0.3 : undefined} />)}
          {[0, 1].map((i) => <Puppet key={'d' + i} look={look(i ? 'kw5' : 'merchant')} pose={{ ...EMO.determined, lean: 14 + Math.sin(f / 6 + i) * 10, lhx: 60, lhy: -300 + Math.sin(f / 6 + i * 2) * 40, rhx: 90, rhy: -250 + Math.sin(f / 6 + i * 2) * 40, sweat: 0.5 }} x={700 + i * 420} y={330} s={0.9} frame={f + i * 6} holdR={<Spade rot={-150} s={0.9} />} tint={tint} tintK={tint ? 0.3 : undefined} />)}
          <g transform="translate(1600,360)"><ellipse cx={0} cy={0} rx={300} ry={60} fill="#8A5E3A" stroke={LN} strokeWidth={5} /><Puppet look={look('kw7')} pose={{ ...EMO.warm, hipY: Math.abs(Math.sin(f / 5)) * 20, lhx: -90, lhy: -300, rhx: 90, rhy: -300 }} x={0} y={-10} s={0.8} frame={f} tint={tint} tintK={tint ? 0.3 : undefined} /></g></>}
        {(o.crowd ?? 0) > 0 && Array.from({ length: o.crowd }, (_, i) => <Puppet key={'cr' + i} look={look(['merchant', 'diver', 'kw1', 'sailor', 'kw3', 'boy', 'kw6', 'kw8'][i % 8])} pose={act(f, i % 3 === 0 ? 'nod' : 'listen', i, 0)} x={-1500 + i * (2400 / o.crowd)} y={360 + (i % 2) * 40} s={i % 5 === 5 ? 0.7 : 0.85} frame={f + i * 6} tint={tint} tintK={tint ? 0.3 : undefined} />)}
        {jcast(o, f, tE, 260, tint)}
      </L>
      {o.lantern && <L p={1.2}><Lantern x={-900} y={-200} s={1.3} /><Lantern x={900} y={-180} s={1.2} seed={3} /></L>}
      {nt && <Wash color={NIGHT} o={0.26} />}{o.hot && <Wash color="#FFE0A0" o={0.16} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the fight at Jahra ----------
/** mode: 'dawn' (flashes on the dunes, Kuwaitis look out from the palms), 'advance' (the Ikhwan run in from the right, banners, riders on the flanks),
 *  'fallback' (Kuwaitis walk back left through the palms, looking back), 'houses' (smoke over mud walls, men moving between houses),
 *  'fires' (night: campfires on the far dunes seen through palms), 'fire' (both lines fire) */
export const JFight = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const mode = o.mode ?? 'advance';
  const k = SK[o.k ?? (mode === 'fires' ? 'night' : mode === 'dawn' ? 'dawn' : 'morning')] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const tint = nt ? NIGHT : undefined;
  const smoke = mode === 'houses' || mode === 'fire' || mode === 'advance' ? clamp((f + 20) / 60) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -400, w: o.cw ?? 2500, h: (o.cw ?? 2500) * 0.5625 }, o.v ?? 0)} shake={mode === 'fire' ? 1.5 : 0} vignette={nt ? 0.65 : 0.45}>
      <Sky k={k} horizon={-150} sun={nt ? null : [mode === 'dawn' ? 900 : 700, mode === 'dawn' ? -250 : -650, 90]} moon={nt ? [-800, -800] : null} stars={nt} />
      <Clouds k={k} y={-920} n={3} speed={6} />
      <L p={0.3}><Dunes y={-120} color={nt ? '#4E4664' : k === 'dawn' ? '#C9A07A' : '#D9B07A'} seed={14} h={110} />
        {(mode === 'dawn' || mode === 'fire') && Array.from({ length: 9 }, (_, i) => ((f + i * 13) % 36) < 5 ? <g key={i}><circle cx={-1600 + i * 400} cy={-160 - (i % 3) * 24} r={18} fill="#FFE08A" /><Glow x={-1600 + i * 400} y={-160} r={90} color="#FFC04A" o={0.6} /></g> : null)}
        {mode === 'fires' && Array.from({ length: 10 }, (_, i) => <g key={i}><g transform={`translate(${-1800 + i * 400},${-150 - (i % 3) * 20}) scale(0.25)`}><Fire x={0} y={0} f={f} seed={i} /></g><Glow x={-1800 + i * 400} y={-170} r={120} color="#FF9A3A" o={0.55 + Math.sin(f / 5 + i) * 0.1} /></g>)}</L>
      <L p={0.55}>{mode === 'houses' ? [-1500, -800, 0, 800, 1500].map((x, i) => <MudHouse key={i} x={x} y={-20} s={0.62} seed={i + 4} />) : palms([-1800, -1300, -700, 600, 1200, 1800], -40, 0.85, nt, 6)}</L>
      <L p={0.85}><Ground y={60} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F7DDA8'} /></L>
      <L>
        {mode === 'dawn' && row('kw', 4, -1300, 300, f, 'stand', 380, 1, 0.95, undefined, 2)}
        {mode === 'advance' && <>{row('ik', o.men ?? 6, 600, 260, f, 'run', 260, -1, 0.9)}{[0, 1].map((i) => <Banner key={i} x={900 + i * 700 - f * 6} y={240} s={0.85} f={f} seed={i} />)}{[0, 1].map((i) => <Rider key={'r' + i} x={(i ? 1900 : -1900) + (i ? -1 : 1) * f * 5} y={160 - i * 30} s={0.6} f={f} look={look('ik' + (i + 12))} mount="horse" seed={i} dir={i ? -1 : 1} run gun={gun(false)} />)}</>}
        {mode === 'fallback' && row('kw', o.men ?? 5, 300, 280, f, 'walk', 300, -1, 0.95, undefined, 5)}
        {mode === 'houses' && <>{row('kw', 3, -900, 320, f, 'aim', 300, -1, 0.9, undefined, 8)}{row('ik', 3, 600, 300, f, 'run', 280, -1, 0.85, undefined, 3)}</>}
        {mode === 'fire' && <>{row('kw', 4, -1500, 300, f, 'aim', 260, 1, 0.9)}{row('ik', 4, 500, 290, f, 'aim', 280, -1, 0.9, undefined, 6)}</>}
        {mode === 'fires' && row('kw', 3, -900, 330, f, 'stand', 420, 1, 0.95, NIGHT, 10)}
        {jcast(o, f, tE, 300, tint)}
      </L>
      {(mode === 'advance' || mode === 'houses') && <L p={1.05}><Dust x0={-1600} x1={1600} y={260} f={f} o={0.45} /></L>}
      {smoke > 0 && <L p={1.1}><g opacity={0.45}><GunSmoke x0={-1400} x1={1400} y={-380} f={f} t={smoke} /></g></L>}
      <L p={1.3} blur={3}>{mode !== 'houses' && <Palm x={1800} y={720} s={1.5} seed={61} dark={nt ? '#120E20' : undefined} />}</L>
      {nt && <Wash color={NIGHT} o={0.3} />}{k === 'dawn' && <Wash color="#FFB080" o={0.1} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the Ikhwan camp ----------
/** o: k, plane (a biplane crosses and drops leaflets from cue), leave (riders move off right), hijra (mud houses rising beside tents: 'grow'),
 *  wells, pray (men in a row bowing at dusk; shown from behind, small), who */
export const JCamp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const px = -2200 + clamp(f / Math.max(40, len)) * 4400;
  const tint = nt ? NIGHT : undefined;
  const hb = o.hijra === 'grow' ? E.soft(clamp(f / Math.max(30, len * 0.85))) : o.hijra ? 1 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2500, h: (o.cw ?? 2500) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-150} sun={nt ? null : [-700, -700, 90]} moon={nt ? [700, -820] : null} stars={nt} />
      <Clouds k={k} y={-930} n={3} speed={6} />
      <L p={0.3}><Dunes y={-120} color={nt ? '#4E4664' : k === 'dusk' ? '#C49068' : '#D9B07A'} seed={21} h={100} /></L>
      <L p={0.55}>{(o.tents ?? true) && [-1400, -600, 300, 1200].map((x, i) => <g key={i} transform={o.leave ? `translate(0,${clamp((f - tE) / 30 - i * 0.2) * 60})` : undefined} opacity={o.leave ? 1 - clamp((f - tE) / 40 - i * 0.15) * 0.8 : 1}><Tent x={x} y={-20} s={0.6} seed={i + 1} lit={nt ? 1 : 0} /></g>)}
        {hb > 0 && [-1000, 800].map((x, i) => <g key={'h' + i} transform={`translate(${x},20) scale(1,${hb})`}><MudHouse x={0} y={0} s={0.5} seed={i + 7} /></g>)}
        {o.wells && <Well x={-200} y={40} s={0.5} f={f} />}
        {[-1800, 1800].map((x, i) => <Banner key={'b' + i} x={x} y={40} s={0.75} f={f} seed={i + 3} />)}</L>
      <L p={0.85}><Ground y={60} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F7DDA8'} />
        {nt && [-900, 700].map((x, i) => <g key={'fi' + i}><g transform={`translate(${x},120) scale(0.5)`}><Fire x={0} y={0} f={f} seed={i + 2} /></g><Glow x={x} y={80} r={260} color="#FF9A3A" o={0.5} /></g>)}
      </L>
      <L>
        {o.pray && Array.from({ length: 6 }, (_, i) => <Puppet key={'pr' + i} look={look('ik' + i)} pose={{ ...EMO.neutral, turn: 1, lean: 10 + Math.max(0, Math.sin(f / 20)) * 30, lhx: -40, lhy: -230, rhx: 40, rhy: -230 }} x={-900 + i * 300} y={280} s={0.7} frame={f + i * 3} tint={tint} tintK={tint ? 0.3 : undefined} />)}
        {(o.riders ?? 0) > 0 && Array.from({ length: o.riders }, (_, i) => <Rider key={'r' + i} x={-1500 + i * 520 + (o.leave ? clamp((f - tE) / Math.max(30, len)) * 1600 : 0)} y={240 - (i % 2) * 40} s={0.68} f={f} look={look('ik' + (i + 5))} mount={i % 2 ? 'horse' : 'camel'} seed={i} dir={o.leave ? 1 : -1} walk={!!o.leave} dark={nt ? 0.5 : 0} gun={gun(false)} />)}
        {jcast(o, f, tE, 300, tint)}
      </L>
      {o.plane && <L p={1}><Biplane x={px} y={-720} s={0.7} f={f} /><Leaflets x={0} y0={-700} f={f} t={clamp((f - tE) / Math.max(40, len * 0.8))} /></L>}
      {nt && <Wash color={NIGHT} o={0.28} />}{k === 'noon' && <Wash color="#FFF2C0" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- Kuwait Bay ----------
/** o: k, boats (dhows sail across, laden, from cue), load (men carry skins and rifles onto a boat at the shore), warships (n grey warships glide in),
 *  plane (a biplane on the lead ship's deck lifts off from cue), town (Kuwait town on the far shore), who */
export const JBay = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const arrive = E.soft(clamp(f / Math.max(30, len * 0.9)));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2600, h: (o.cw ?? 2600) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-260} sun={nt ? null : [-900, -760, 90]} moon={nt ? [800, -820] : null} stars={nt} />
      <Clouds k={k} y={-950} n={4} speed={6} />
      <L p={0.3}>{(o.town ?? true) && Array.from({ length: 9 }, (_, i) => <MudHouse key={i} x={-2200 + i * 520} y={-262} s={0.28} seed={i + 2} dark={nt ? 0.5 : 0.1} />)}{o.town !== false && <g transform="translate(0,-250) scale(0.32)"><TownWall y={0} build={0.9} x0={-7500} x1={7500} gap={1400} gx={null} /></g>}</L>
      <L p={0.45}><Sea k={sea(k)} y={-240} rows={5} gap={60} amp={8} /></L>
      <L p={0.6}>
        {(o.warships ?? 0) > 0 && Array.from({ length: o.warships }, (_, i) => <Warship key={'w' + i} x={1900 - arrive * 1300 + i * 900} y={-120 + i * 40} s={0.55 - i * 0.1} f={f} kind="mid" dir={-1} ensign seed={i + 3} />)}
        {o.boats && [0, 1, 2].map((i) => <Dhow key={'b' + i} x={-1700 + clamp((f - tE + 10) / Math.max(30, len)) * 1500 + i * 520} y={-100 + i * 50} s={0.4 - i * 0.05} f={f} seed={i + 5} crew={4} dir={1} />)}
      </L>
      {o.plane && <L p={0.8}><Biplane x={500 - arrive * 300 + clamp((f - tE) / 40) * 1400} y={-260 - clamp((f - tE) / 40) * 500} s={0.5} f={f} dir={-1} /></L>}
      <L p={0.85}>{o.load && <><Ground y={220} color={sandC(k)} lip="#F7DDA8" /><Dhow x={900} y={170} s={0.55} f={f} seed={2} crew={2} dir={1} />
        {Array.from({ length: 4 }, (_, i) => <Puppet key={'l' + i} look={look(['sailor', 'kw3', 'kw9', 'diver'][i])} pose={{ ...EMO.determined, ...walk(f + i * 9, { dir: 1 }).pose, lhx: 40, lhy: -460, rhx: 70, rhy: -470 }} x={-1400 + i * 300 + ((f * 2.4) % 900)} y={330 + (i % 2) * 30} s={0.85} frame={f + i * 5} holdR={i % 2 ? <Rifle rot={-30} s={0.9} /> : <g transform="translate(-20,-80)"><Skin x={0} y={0} s={0.5} /></g>} />)}</>}</L>
      <L>{jcast(o, f, tE, 320)}</L>
      {nt && <Wash color={NIGHT} o={0.26} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the map ----------
/** o: mx, my, zoom; pins [..] (appear in turn from cue); routes {k: 'draw' | n}; a1913 ('on' from cue | n); a1922; cut (word: shade the 1913 area); najd */
export const JMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const zoom = o.zoom ?? 2600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const on = (v: any, fr = 0.3) => (v === 'on' ? clamp((f - tE) / 15) : v === 'cue' ? clamp((f - at(tw(o.n, o.cw2, fr))) / 15) : (v ?? 0));
  return (
    <Scene cam={move(f, len, { x: o.mx ?? -850, y: o.my ?? -1150, w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><QMap f={f} ts={zoom / 3600} labels={zoom > 2200} />
        <JOverlay f={f} pins={pins} routes={routes} a1913={on(o.a1913)} a1922={on(o.a1922, 0.5)} cut={o.cut ? clamp((f - at(tw(o.n, o.cut, 0.5))) / 15) : 0} najd={on(o.najd)} ts={Math.max(0.5, zoom / 3600)} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- close objects ----------
/** kind: clock (o.from [h, m] -> o.to [h, m]), scroll (the terms; tags carry the words), letter (a sealed sheet, ink on cue), bucket (full drops),
 *  leaflets, plan (a rolled plan), coins (a chest filling), cups, spade */
export const JProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'letter';
  const tt = clamp(f / Math.max(20, len * 0.8));
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color={o.glow ?? '#FFD98A'} o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'clock' && (() => { const a = o.from ?? [6, 0], b = o.to ?? a; const m0 = a[0] * 60 + a[1], m1 = b[0] * 60 + b[1]; const m = m0 + (m1 - m0) * E.soft(tt); return <ClockFace x={0} y={-320} r={300} h={Math.floor(m / 60)} m={m % 60} />; })()}
        {kind === 'scroll' && <g transform={`translate(0,-320) rotate(${Math.sin(f / 30) * 2})`}><rect x={-420} y={-360 * clamp(f / 14)} width={840} height={720 * clamp(f / 14)} fill="#F2E6C8" stroke={LN} strokeWidth={6} />{[-360, 360].map((y, i) => <rect key={i} x={-460} y={y * clamp(f / 14) - 26} width={920} height={52} rx={26} fill="#8A6A3A" stroke={LN} strokeWidth={5} />)}{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-330,${-260 + i * 70} L${330 - (i % 3) * 60},${-260 + i * 70}`} stroke="#8A7A6A" strokeWidth={8} opacity={clamp(f / 14)} />)}</g>}
        {kind === 'letter' && <Sheet x={0} y={-320} s={0.95} rot={-2} head={o.head ?? ''} seed={o.seed ?? 2} />}
        {kind === 'bucket' && <Bucket x={0} y={40} s={1.6} full={o.drop ? 1 - rev * 0.85 : (o.full ?? 1)} />}
        {kind === 'leaflets' && <Leaflets x={0} y0={-900} f={f} t={tt} n={24} spread={1400} />}
        {kind === 'plan' && <g transform="translate(0,-260)"><g transform={`scale(${1 - rev * 0.85},1)`}><rect x={-520} y={-300} width={1040} height={600} fill="#E9DFC4" stroke={LN} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-420 + i * 230} y={-120 + (i % 2) * 80} width={160} height={120} fill="none" stroke="#5A6A8A" strokeWidth={6} />)}<path d="M-480,200 L480,200" stroke="#5A6A8A" strokeWidth={8} strokeDasharray="30 20" /></g><rect x={-30} y={-320} width={60} height={640} rx={30} fill="#C9B88A" stroke={LN} strokeWidth={5} opacity={rev} /></g>}
        {kind === 'coins' && <Chest x={0} y={60} s={1.2} f={f} n={0.3 + rev * 0.7} />}
        {kind === 'cups' && [0, 1, 2].map((i) => <g key={i} transform={`translate(${-420 + i * 420},${-40 + Math.sin(f / 9 + i) * 8})`}><path d="M-90,-120 L-70,60 L70,60 L90,-120 Z" fill="#C9B07A" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-110 + (o.drop ? rev * 120 : 20)} rx={80} ry={20} fill="#5AB4C2" opacity={o.drop ? 1 - rev * 0.7 : 0.9} /></g>)}
        {kind === 'spade' && <g transform="translate(-200,-500)"><Spade rot={-30} s={2.2} /><g transform="translate(520,420)"><Basket s={2.4} /></g></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- title card ----------
export const JTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#1E1418" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.5}><RedFort x={0} y={420} s={0.75} f={f} dark={0.55} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'معركة الجهراء'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'THE BATTLE OF JAHRA · 1920'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { G };
