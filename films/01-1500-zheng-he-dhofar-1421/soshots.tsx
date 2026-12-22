// The Sohar voyage: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every figure acts,
// ships bob, sails fill, water moves. Events land on a cue word (o.w).
// SSea (the open sea with the Sohar: calm, storm, the yard snapping, sharks, tankers, the navy escort, the leather boat),
// SDeck (on deck by day or night), SYard (the Sur yard: the hull grows), SForest (India: the elephant and the log, rope
// making), SPortM (Sur, Sabang, Singapore, Canton, Hong Kong), SRound (the Muscat roundabout), SDeep (underwater: the
// diver and the shark, the Belitung wreck), SObj (things: the stitched seam, tale pictures, the scale, the sealed
// letter, the sketch, food and water, the empty chair, rope coils, husks), SMap (the world map with China), STitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Rain, Sea, Sky } from '../engine/nature';
import { Lantern } from '../engine/sets';
import { ARAB } from '../engine/text';
import { Dhow, LN, Rocks } from './gulfkit';
import { WorldMap } from './sukit';
import { O, SK, dark, move, tw, words } from './shots';
import { MapExtra } from './gskit';
import { fig } from './gsshots';
import { CalicutSky, JulfarSky, MapPlus, Manuscript } from './ibkit';
import { Boxer, Coils, Diver, Elephant, Fins, Husks, MapChina, Patrol, Roundabout, Seam, SealLetter, Shark, SingaporeSky, CantonSky, SoharShip, TalePic, Tanker, Wreck } from './sokit';

type Who = [string | number, string, number, number?, number?];
const cueF = (o: O, at: (s: number) => number, w: string | undefined, fr: number) => at(tw(o.n, w, fr));
const camB = (o: O, y: number, w: number) => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const crowd = (f: number, n: number, x0: number, y: number, gap: number, sc: number, kind: string, acts: string[], tE: number) =>
  fig(Array.from({ length: n }, (_, i) => [kind + (i % 13), acts[i % acts.length], x0 + i * gap + Math.sin(i * 5) * 30, y + (i % 2) * 30, sc] as Who), f, tE);

// ---------- 1. SSea ----------
/** o: k, shipX, ss (scale), sail (moves), dir, calm, storm, snap (the main yard breaks on the cue), spare, strobe, crew, sharks, tanker 'far'|'near'|'pass',
 *  boxer, navy, old (an old dhow on the same line), leather (a small leather boat in a grey sea instead), hull (close on the stitched hull), gulls, night */
export const SSea = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const storm = !!o.storm;
  const nt = dark(k) || o.night;
  const tE = cueF(o, at, o.w, 0.35);
  const snap = o.snap ? E.out(clamp((f - tE) / 16)) : 0;
  const glassy = !!o.calm;
  const sx = (o.shipX ?? 0) + (o.sail ? f * 1.6 * (o.dir ?? 1) : 0);
  const ss = o.ss ?? 0.55;
  const skyK = storm ? 'storm' : k;
  if (o.hull) return (
    <Scene cam={move(f, len, { x: 0, y: -160, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={skyK} horizon={-500} sun={null} moon={null} stars={nt} />
      <L p={0.5}><Sea k={skyK} y={-420} rows={3} gap={40} amp={4} /></L>
      <L><SoharShip x={-200} y={240} s={1.7} f={f} masts={false} dark={nt ? 0.35 : 0} /></L>
      <L p={1.3}><Sea k={skyK} y={300} rows={3} gap={70} amp={12} /></L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
  return (
    <Scene cam={move(f, len, camB(o, -420, 2400), o.v ?? 0)} shake={storm ? 1.4 : snap > 0 && snap < 0.4 ? 3 : 0} vignette={nt || storm ? 0.62 : 0.36}>
      <Sky k={o.leather ? 'storm' : skyK} horizon={-120} sun={nt || storm || o.leather ? null : [o.sunX ?? 800, glassy ? -760 : -620, glassy ? 110 : 80]} moon={nt && !storm ? [-700, -800] : null} stars={nt && !storm} />
      {!glassy && <Clouds k={storm || o.leather ? 'storm' : skyK} y={-900} n={storm ? 8 : 4} speed={storm ? 30 : 8} />}
      <L p={0.3}>
        {o.tanker === 'far' && <Tanker x={900 - f * 1.2} y={-150} s={0.16} f={f} dir={-1} lit={nt} />}
        {o.boxer && <Boxer x={-900 + f * 1.5} y={-150} s={0.16} f={f} lit={nt} />}
      </L>
      <L p={0.45}><Sea k={storm || o.leather ? 'storm' : skyK} y={-120} rows={5} gap={46} amp={storm ? 22 : glassy ? 1 : 5} speed={storm ? 3 : glassy ? 0.2 : 1} /></L>
      {glassy && <L p={0.6}><g opacity={0.35} transform={`translate(${sx},40) scale(1,-0.55)`}><SoharShip x={0} y={0} s={ss} f={f} calm still /></g></L>}
      <L p={0.8}>
        {o.tanker === 'pass' && <Tanker x={1600 - f * 4} y={-60} s={0.42} f={f} dir={-1} lit={nt} />}
        {o.navy && <Patrol x={sx + (o.navyX ?? -1100) + f * 1.6} y={10} s={0.5} f={f} />}
        {o.old && <g opacity={0.55}><Dhow x={sx - 1300} y={-30} s={0.7} f={f} crew={2} /></g>}
        {o.leather ? <g transform={`translate(${sx},${Math.sin(f / 9) * 18}) rotate(${Math.sin(f / 13) * 6})`}><path d="M-300,-60 Q0,-40 300,-80 L260,20 Q0,70 -260,30 Z" fill="#8A6A4A" stroke={LN} strokeWidth={6} /><rect x={-8} y={-480} width={16} height={420} fill="#5A3A2A" /><path d="M-160,-440 L150,-440 L170,-120 L-170,-120 Z" fill="#C8B898" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-300} r={60} fill="none" stroke="#B5202E" strokeWidth={10} /></g>
          : !o.noShip && <SoharShip x={sx} y={o.shipY ?? 0} s={ss} f={f} dir={o.dir ?? 1} calm={glassy} snap={snap} spare={o.spare} strobe={o.strobe} crew={o.crew ?? 0} dark={nt ? 0.35 : storm ? 0.15 : 0} still={glassy} heel={storm ? Math.sin(f / 7) * 5 : 0} />}
        {o.sharks && <Fins cx={sx} cy={120} f={f} n={o.sharks === true ? 3 : o.sharks} r={o.finR ?? 900} s={1} />}
      </L>
      <L p={1.3}>
        {o.tanker === 'near' && <g transform={`translate(${900 - E.out(clamp(f / Math.max(30, len))) * 500},-60)`}><path d="M-200,-1600 L1800,-1600 L1800,400 L400,400 Q-100,0 -200,-1600 Z" fill={nt ? '#2A1E22' : '#5A2A2A'} stroke={LN} strokeWidth={10} /><path d="M-200,-1600 Q-120,-700 400,400" stroke="#1A1218" strokeWidth={40} fill="none" />{nt && <><circle cx={300} cy={-1400} r={30} fill="#FF4040" /><Glow x={300} y={-1400} r={260} color="#FF4040" o={0.55} /></>}</g>}
        <Sea k={storm || o.leather ? 'storm' : skyK} y={230} rows={3} gap={90} amp={storm ? 34 : glassy ? 2 : 10} speed={storm ? 3 : glassy ? 0.2 : 1} />
      </L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 220} y={-720 + i * 50} s={0.8} seed={i} />)}</L>}
      {(storm || o.leather) && <><Rain amount={storm ? 1 : 0.5} /><Wash color="#1a2440" o={0.25} /></>}
      {glassy && <Wash color="#FFE6B0" o={0.12} mode="screen" />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. SDeck ----------
/** o: k, who, jars (water jars that empty over the shot), food (a plate of dates, rice and a fish), yard (the broken yard on the deck), raise (a spare spar
 *  rises on the cue), lamp, buckets, calm (limp sail overhead), sea behind */
export const SDeck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = cueF(o, at, o.w, 0.3);
  const jar = o.jars ? 1 - 0.65 * clamp(f / Math.max(30, len)) : 1;
  const up = o.raise ? E.inOut(clamp((f - tE) / 40)) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -440, 2100), o.v ?? 0)} vignette={nt ? 0.6 : 0.42}>
      <Sky k={o.storm ? 'storm' : k} horizon={-80} sun={nt || o.storm ? null : [o.sunX ?? -800, -700, 90]} moon={nt ? [700, -820] : null} stars={nt} />
      <L p={0.35}><Sea k={o.storm ? 'storm' : k} y={-80} rows={4} gap={46} amp={o.calm ? 1 : 6} speed={o.calm ? 0.2 : 1} /></L>
      <L p={0.8}>
        <g transform={`rotate(${o.calm ? 0 : Math.sin(f / 31) * 1.2})`}>
          <rect x={-60} y={-1500} width={46} height={1500} fill="#5A3A2A" stroke={LN} strokeWidth={4} transform="rotate(-4 -40 0)" />
          {!o.yard && !o.raise && <path d={o.calm ? 'M-1200,-1350 L700,-1500 Q500,-900 520,-300 Q-200,-700 -1200,-1350 Z' : `M-1200,-1350 L700,-1500 Q${300 + Math.sin(f / 14) * 30},-800 520,-300 Z`} fill={o.calm ? '#E6DCC4' : '#F6EBD2'} stroke={LN} strokeWidth={6} />}
          {o.calm && [0, 1, 2].map((i) => <path key={i} d={`M${-600 + i * 380},${-1340 - i * 40} q40,300 -20,${600 - i * 100}`} stroke="#D0C4A8" strokeWidth={8} fill="none" />)}
          {o.raise && <g transform={`translate(0,${(1 - up) * 700})`}><path d="M-800,-1100 L600,-1250" stroke="#6A4A30" strokeWidth={26} strokeLinecap="round" /><path d={`M-800,-1100 L600,-1250 Q${200 + Math.sin(f / 12) * 30},-800 400,-500 Z`} fill="#EDE2C6" stroke={LN} strokeWidth={6} opacity={clamp(up * 2)} /></g>}
          <rect x={-2400} y={-160} width={4800} height={1300} fill="#8A6040" />
          {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M-2400,${-160 + i * 44} L2400,${-160 + i * 44}`} stroke="#6A4A30" strokeWidth={4} />)}
          {o.yard && <g transform={`rotate(${-8 + Math.sin(f / 20) * 1})`}><path d="M-1500,-40 L200,-120" stroke="#6A4A30" strokeWidth={34} strokeLinecap="round" /><path d="M260,-130 L1300,-260" stroke="#6A4A30" strokeWidth={34} strokeLinecap="round" /><path d="M200,-120 l40,-40 l30,30 l30,-50" stroke="#F2D58A" strokeWidth={8} fill="none" /><path d="M-1400,-60 Q-300,140 1200,-240 L1200,-120 Q-300,240 -1400,40 Z" fill="#E6DCC4" stroke={LN} strokeWidth={5} opacity={0.9} /></g>}
          {o.jars && [-900, -650, -400].map((x, i) => <g key={i} transform={`translate(${(o.jarsX ?? 0) + x},40)`}><path d="M-90,0 Q-120,-160 -60,-240 L60,-240 Q120,-160 90,0 Z" fill="#B8784A" stroke={LN} strokeWidth={5} /><rect x={-70} y={-200 * jar} width={140} height={8} fill="#9FD0E8" opacity={0.9} /><text x={0} y={-90} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={40} fill="#F4E6C8" opacity={0.8}>{Math.round(jar * 100)}%</text></g>)}
          {o.food && <g transform={`translate(${o.foodX ?? 500},40)`}><ellipse cx={0} cy={0} rx={260} ry={60} fill="#E8E0D0" stroke={LN} strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-170 + i * 26} cy={-24 + (i % 2) * 10} rx={20} ry={12} fill="#5A2A1A" stroke={LN} strokeWidth={2} />)}<ellipse cx={30} cy={-30} rx={80} ry={34} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><path d="M100,-30 L230,-50 L260,-20 L230,0 Z" fill="#8A9AAA" stroke={LN} strokeWidth={4} /></g>}
          {o.buckets && [-300, 300].map((x, i) => <g key={i} transform={`translate(${x + Math.sin(f / 6 + i) * 30},${-60 + Math.abs(Math.sin(f / 6 + i)) * -60})`}><path d="M-50,0 L-40,-100 L40,-100 L50,0 Z" fill="#8A6A4A" stroke={LN} strokeWidth={4} />{Math.sin(f / 6 + i) > 0.6 && <path d="M40,-100 q60,-20 90,40" stroke="#9FD0E8" strokeWidth={14} fill="none" />}</g>)}
          {o.lamp && <><Lantern x={o.lampX ?? 900} y={-560} s={1.3} swing={10} /><Glow x={o.lampX ?? 900} y={-460} r={600} color="#FFC060" o={0.35} /></>}
        </g>
      </L>
      <L>{fig(o.who, f, tE, 140, 1, o.dirX, o.maxWalk)}</L>
      <L p={1.3}><rect x={-2600} y={300} width={5200} height={40} fill="#4A3020" stroke={LN} strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-2600 + i * 210} y={330} width={30} height={300} fill="#4A3020" stroke={LN} strokeWidth={3} />)}</L>
      {o.storm && <><Rain amount={1} /><Wash color="#1a2440" o={0.3} /></>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {o.calm && <Wash color="#FFD890" o={0.12} mode="screen" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. SYard: the Sur yard ----------
/** o: k, build [b0, b1] (the hull grows over the shot) or a number, masts (the rig), rig (sails), who, measure (a length line pops on the cue), trestles */
export const SYard = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = cueF(o, at, o.w, 0.3);
  const b = Array.isArray(o.build) ? o.build[0] + (o.build[1] - o.build[0]) * E.inOut(clamp(f / Math.max(30, len))) : (o.build ?? 1);
  const ms = o.masts ? (o.mastsUp ? E.out(clamp((f - tE) / 30)) : 1) : 0;
  const meas = o.measure ? E.out(clamp((f - tE) / 20)) : 0;
  const sx = o.shipX ?? 0;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2400), o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-150} sun={[o.sunX ?? -800, -680, 80]} moon={null} />
      <Clouds k={k} y={-950} n={4} speed={8} />
      <L p={0.28}><Sea k={k} y={-150} rows={3} gap={40} amp={4} /></L>
      <L p={0.36}><JulfarSky y={-150} s={0.45} f={f} /></L>
      <L p={0.55}><Sea k={k} y={-130} rows={3} gap={40} amp={5} />{[-1700, 1500].map((x, i) => <Dhow key={i} x={x} y={-120} s={0.3} f={f + i * 20} crew={1} />)}</L>
      <L p={0.8}>
        <rect x={-3000} y={-60} width={6000} height={1500} fill="#E8D2A2" />
        {(o.trestles ?? true) && [-500, 0, 500].map((x) => <path key={x} d={`M${sx + x - 80},70 L${sx + x},-10 L${sx + x + 80},70`} stroke="#6A4A30" strokeWidth={18} fill="none" />)}
        {b >= 1 && ms > 0 ? <g transform={`translate(0,${(1 - ms) * 0})`}><SoharShip x={sx} y={-10} s={o.ss ?? 0.62} f={f} still masts={true} furl={!o.rig} /></g>
          : <SoharShip x={sx} y={-10} s={o.ss ?? 0.62} f={f} still build={Math.min(b, 0.999)} />}
        {meas > 0 && <g opacity={meas}><path d={`M${sx - 460 * meas},120 L${sx + 490 * meas},120`} stroke="#C8102E" strokeWidth={10} /><path d={`M${sx - 460 * meas},90 v60 M${sx + 490 * meas},90 v60`} stroke="#C8102E" strokeWidth={10} /></g>}
      </L>
      <L>
        {fig(o.who, f, tE, 190, 0.9, o.dirX, o.maxWalk)}
        {o.planks && [0, 1, 2].map((i) => <rect key={i} x={-1700 + i * 30} y={150 - i * 26} width={700} height={24} fill="#A8754A" stroke={LN} strokeWidth={3} />)}
        {o.coils && <Coils x={1500} y={200} s={0.5} n={6} />}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. SForest: India ----------
/** o: kind 'forest' (the elephant hauls a log through the jungle) | 'rope' (husks soaking at the shore, men rolling rope, coils that grow) */
export const SForest = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.3);
  const kind = o.kind ?? 'forest';
  if (kind === 'rope') {
    const n = Math.round(2 + clamp((f - tE) / 50) * 8);
    return (
      <Scene cam={move(f, len, camB(o, -420, 2300), o.v ?? 0)} vignette={0.4}>
        <Sky k="morning" horizon={-150} sun={[700, -700, 80]} moon={null} />
        <L p={0.3}><Sea k="morning" y={-150} rows={3} gap={40} amp={4} /></L>
        <L p={0.6}>{[-2000, -1200, 900, 1700, 2400].map((x, i) => <Palm key={i} x={x} y={-80} s={1.3} seed={i + 5} />)}</L>
        <L p={0.8}><rect x={-3000} y={-80} width={6000} height={1500} fill="#E8D2A2" />
          <g transform="translate(-900,40)"><ellipse cx={0} cy={0} rx={520} ry={110} fill="#5A9AB0" stroke={LN} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-380 + i * 70} cy={-10 + Math.sin(f / 10 + i) * 8} rx={44} ry={26} fill="#A8783E" stroke={LN} strokeWidth={3} />)}</g>
          <Coils x={900} y={120} s={0.7} n={n} />
        </L>
        <L>{fig(o.who ?? [['in1', 'pull', -100, 190, 0.9], ['in3', 'pull', 250, 200, 0.9]], f, tE, 190, 1)}<path d={`M-150,${-200 + Math.sin(f / 4) * 10} Q50,-120 300,${-210 + Math.cos(f / 4) * 10}`} stroke="#C8A870" strokeWidth={12} fill="none" /></L>
        {words(o, at)}
      </Scene>
    );
  }
  return (
    <Scene cam={move(f, len, camB(o, -420, 2300), o.v ?? 0)} vignette={0.5}>
      <rect x={-4000} y={-3000} width={8000} height={4000} fill="#5A8A5A" />
      <L p={0.3}>{Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-2600 + i * 480},-120)`}><rect x={-40} y={-900} width={80} height={900} fill="#4A3A2A" /><circle cx={0} cy={-950} r={280 + (i % 3) * 40} fill={['#2E6A3A', '#3A7A44', '#285E34'][i % 3]} /></g>)}</L>
      <L p={0.6}>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-2400 + i * 620},-40)`}><rect x={-50} y={-1100} width={100} height={1100} fill="#5A4030" stroke={LN} strokeWidth={4} /><circle cx={0} cy={-1150} r={340} fill={['#3A7A44', '#2E6A3A'][i % 2]} stroke={LN} strokeWidth={4} /></g>)}</L>
      <L p={0.8}><rect x={-3000} y={-40} width={6000} height={1500} fill="#7A6A3A" /><path d="M-3000,-40 Q0,-70 3000,-40" stroke="#5A4A2A" strokeWidth={14} fill="none" /></L>
      <L><Elephant x={-300 + f * 1.8} y={160} s={0.75} f={f} />{fig(o.who ?? [['in2', 'walk', -200, 190, 0.85]], f, tE, 190, 1, 1, 900)}</L>
      <L p={1.3}>{[-1800, 1600].map((x, i) => <path key={i} d={`M${x - 400},600 Q${x},${-300 + Math.sin(f / 20 + i) * 20} ${x + 400},600 Z`} fill="#285E34" stroke={LN} strokeWidth={5} />)}</L>
      <Motes o={0.35} n={12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. SPortM: harbours ----------
/** o: place 'sur'|'sabang'|'singapore'|'canton'|'hongkong', k, arrive (the Sohar comes in), shipX, crowd n, ckind, cacts, who, flags, river (Canton),
 *  lift (Hong Kong: the Sohar is lifted onto a cargo ship's deck on the cue), navy, minaret */
export const SPortM = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = cueF(o, at, o.w, 0.3);
  const place = o.place ?? 'sur';
  const arr = o.arrive ? 1300 * (1 - E.out(clamp(f / Math.max(40, len * 0.85)))) : 0;
  const lift = o.lift ? E.inOut(clamp((f - tE) / 40)) : 0;
  const sx = (o.shipX ?? 600) + arr;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2400), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-160} sun={nt ? null : [o.sunX ?? -700, -660, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={k} y={-950} n={4} speed={8} />
      <L p={0.28}><Sea k={k} y={-160} rows={3} gap={40} amp={4} /></L>
      <L p={0.36}>
        {place === 'sur' && <JulfarSky y={-150} s={0.5} f={f} dark={nt ? 0.45 : 0} />}
        {(place === 'calicut' || place === 'galle') && <CalicutSky y={-150} s={0.5} f={f} dark={nt ? 0.45 : k === 'dusk' ? 0.1 : 0} />}
        {place === 'sabang' && <g><path d="M-3000,-150 Q-1800,-560 -800,-380 Q200,-640 1300,-420 Q2200,-560 3000,-150 Z" fill="#3A7A44" stroke={LN} strokeWidth={5} />{[-1600, -1100, -400, 300, 900].map((x, i) => <g key={i}><rect x={x} y={-260} width={300} height={110} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><path d={`M${x - 30},-260 L${x + 150},-340 L${x + 330},-260 Z`} fill="#A8442E" stroke={LN} strokeWidth={4} /></g>)}{[-1900, -700, 1300].map((x, i) => <Palm key={i} x={x} y={-150} s={0.7} seed={i + 3} />)}</g>}
        {place === 'singapore' && <SingaporeSky y={-150} s={0.45} f={f} dark={nt ? 0.5 : 0} />}
        {(place === 'canton') && <CantonSky y={-150} s={0.45} f={f} dark={nt ? 0.5 : 0} minaret={o.minaret ?? true} />}
        {place === 'hongkong' && <g><path d="M-3000,-150 Q-1500,-800 0,-560 Q1500,-900 3000,-150 Z" fill="#4A7A5A" stroke={LN} strokeWidth={5} /><SingaporeSky y={-150} s={0.4} f={f} dark={nt ? 0.5 : 0} /></g>}
      </L>
      <L p={0.55}><Sea k={k} y={-140} rows={4} gap={44} amp={5} />
        {place === 'singapore' && <Tanker x={-1200} y={-110} s={0.2} f={f} lit={nt} />}
        {place === 'hongkong' && <Boxer x={-1300} y={-110} s={0.18} f={f} />}
      </L>
      <L p={0.8}>
        {o.lift ? <g><path d="M-900,-60 L900,-60 L1000,-200 L-1000,-200 Z" fill="#2B3A4A" stroke={LN} strokeWidth={6} /><rect x={-1000} y={-60} width={2000} height={120} fill="#2B3A4A" stroke={LN} strokeWidth={6} /><rect x={1200} y={-1400} width={60} height={1400} fill="#E8B84A" stroke={LN} strokeWidth={4} /><path d="M-200,-1400 L1260,-1400" stroke="#E8B84A" strokeWidth={36} /><path d={`M${600 - lift * 600},-1400 L${600 - lift * 600},${-900 + lift * 400}`} stroke={LN} strokeWidth={5} /><SoharShip x={600 - lift * 600} y={-200 - (1 - lift) * 300 * Math.sin(lift * Math.PI) - (1 - lift) * 0 + (lift < 1 ? -80 * Math.sin(lift * Math.PI) : 0)} s={0.38} f={f} still={lift > 0} furl /></g>
          : <SoharShip x={sx} y={-30} s={o.ss ?? 0.42} f={f} dir={-1} crew={o.crewS ?? 4} furl={o.furl} />}
        {o.navy && <Patrol x={sx - 900} y={-20} s={0.35} f={f} />}
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={place === 'singapore' || place === 'canton' || place === 'hongkong' ? '#A8A49A' : '#E8D2A2'} />
        <path d="M-3000,60 L3000,60" stroke={place === 'singapore' || place === 'canton' ? '#7A7670' : '#F4E8C8'} strokeWidth={14} />
        {o.flags && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-1500 + i * 220},${-260 + Math.sin(i) * 20} l60,${80 + Math.sin(f / 6 + i) * 10} l60,${-80 - Math.sin(f / 6 + i) * 10} Z`} fill={['#C8102E', '#E8B84A', '#2E7A4A', '#F4F0E6'][i % 4]} stroke={LN} strokeWidth={3} />)}
        {o.flags && <path d="M-1500,-260 Q-60,-160 1580,-260" stroke={LN} strokeWidth={4} fill="none" />}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -1500, 120, o.crowdGap ?? 210, 0.78, o.ckind ?? 'om', o.cacts ?? ['wave', 'cheer', 'wave', 'watch'], tE)}
        {fig(o.who, f, tE, 190, 0.95, o.dirX, o.maxWalk)}
        {o.drums && [-300, 300].map((x, i) => <g key={i} transform={`translate(${x},180)`}><rect x={-80} y={-150} width={160} height={150} rx={20} fill="#C8102E" stroke={LN} strokeWidth={5} /><ellipse cx={0} cy={-150} rx={80} ry={24} fill="#F4E6C8" stroke={LN} strokeWidth={4} /><path d={`M-60,${-200 - Math.abs(Math.sin(f / 4 + i)) * 40} L-10,-160`} stroke="#5A3A2A" strokeWidth={10} /></g>)}
      </L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. SRound: Muscat today ----------
/** o: k ('morning'|'dusk'), lights, who (a boy pointing from a car is drawn as a figure in front) */
export const SRound = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = cueF(o, at, o.w, 0.3);
  const lights = o.lights ? clamp((f - tE) / 30) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -480, 2600), o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-200} sun={k === 'dusk' ? [900, -260, 110] : [-800, -700, 80]} moon={null} />
      <L p={0.25}><Rocks y={-200} h={620} /></L>
      <L p={0.45}>{[-2200, -1600, 1700, 2300].map((x, i) => <Palm key={i} x={x} y={-80} s={1.1} seed={i + 2} />)}<rect x={-3000} y={-200} width={6000} height={140} fill="#C8B898" /></L>
      <L><Roundabout f={f} dark={k === 'dusk' ? 0.25 : 0} lights={lights} />{fig(o.who, f, tE, 420, 0.9, o.dirX)}</L>
      {k === 'dusk' && <Wash color="#3A1A40" o={0.15} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. SDeep: underwater ----------
/** o: mode 'shark' (a diver by the hull; a shark comes in and turns away on the cue in a burst of bubbles) | 'wreck' (the Belitung wreck; divers; the cargo
 *  shows from the cue) | 'shadow' (the wreck below and the Sohar's hull passing on the surface above) */
export const SDeep = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.35);
  const mode = o.mode ?? 'wreck';
  const flee = mode === 'shark' ? clamp((f - tE) / 30) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: mode === 'shark' ? -450 : -220, w: 2300, h: 1294 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-4000} y={-3000} width={8000} height={5000} fill="#1E5A7A" />
      <rect x={-4000} y={-3000} width={8000} height={1800} fill="#2E7A9A" opacity={0.7} />
      <L p={0.3}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-1800 + i * 700 + Math.sin(f / 40 + i) * 80},-1300 L${-2100 + i * 700},400 L${-1700 + i * 700},400 Z`} fill="#BFE8F4" opacity={0.08} />)}</L>
      {(mode === 'shark' || mode === 'shadow') && <L p={0.6}><g transform={`translate(${mode === 'shadow' ? -1800 + f * 4 : -200},-1150) scale(1,-1)`} opacity={mode === 'shadow' ? 0.45 : 1}><path d="M-730,-290 L-650,-150 L620,-150 L790,-350 L720,-120 Q320,70 -320,60 Q-620,40 -730,-290 Z" fill={mode === 'shadow' ? '#0E2A3A' : '#7A5034'} stroke={LN} strokeWidth={6} transform="scale(0.9)" /></g></L>}
      <L p={0.8}>
        {mode !== 'shark' && <><path d="M-3000,150 Q-1500,60 0,120 Q1500,180 3000,90 L3000,1200 L-3000,1200 Z" fill="#C8B080" /><Wreck x={0} y={170} s={1.05} t={mode === 'shadow' ? 1 : clamp((f - tE) / 40)} f={f} /></>}
        {mode === 'shark' && <g><Diver x={-200 + Math.sin(f / 30) * 40} y={-600} s={0.8} f={f} dir={1} /><g transform={`translate(${900 - clamp(f / 40) * 600 + flee * 1600},${-380 - flee * 200})`}><Shark x={0} y={0} s={0.8} f={f} dir={flee > 0.15 ? 1 : -1} /></g>{flee > 0 && flee < 1 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={100 + Math.cos(i) * 200 * flee} cy={-640 - flee * 400 - i * 30} r={14 + (i % 3) * 8} fill="#E8F8FF" opacity={0.7 * (1 - flee)} />)}</g>}
        {mode === 'wreck' && <><Diver x={-1100 + f * 1.4} y={-420} s={0.6} f={f} /><Diver x={900 - f * 1.0} y={-600} s={0.5} f={f + 20} dir={-1} /></>}
      </L>
      <L p={1.2}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 3600} cy={600 - ((f * (2 + (i % 3)) + i * 120) % 2200)} r={6 + (i % 4) * 3} fill="#E8F8FF" opacity={0.4} />)}</L>
      <Wash color="#0E3A5A" o={0.15} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. SObj: things on a dark table ----------
/** o: kind 'seam' (stitches go in from the cue) | 'swell' (water touches the seam; the wadding swells) | 'tale' (pic 'whale'|'roc'|'rubies'; two pics: pics []) |
 *  'scale' (TALE and TRUTH; tips on the cue) | 'letter' (title; the seal stamps on the cue) | 'sketch' (a ship drawing on paper) | 'coils' (rope coils grow) |
 *  'husks' (the pile grows) | 'chair' (an empty chair and an open notebook by a window over the sea) | 'page' (an old traveller's page with a ship) | 'book' (the tale book closes on the cue) */
export const SObj = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.35);
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'seam';
  return (
    <Scene cam={move(f, len, { x: 0, y: -320, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} />
        {kind === 'chair' && <g><rect x={-800} y={-1200} width={1100} height={900} fill="#7AB0D0" stroke="#E8DCC4" strokeWidth={30} /><path d="M-800,-560 Q-250,-590 300,-560 L300,-300 L-800,-300 Z" fill="#3A7AA0" /><path d="M-250,-1200 V-300 M-800,-750 H300" stroke="#E8DCC4" strokeWidth={20} /><g transform={`translate(${-400 + f * 1.5},-640) scale(0.12)`}><SoharShip x={0} y={0} f={f} /></g></g>}
      </L>
      <L>
        <rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'seam' && <Seam x={0} y={-330} s={0.9} t={clamp((f - tE + 20) / Math.max(40, len - 10))} f={f} />}
        {kind === 'swell' && <Seam x={0} y={-330} s={0.9} t={1} f={f} swell={clamp((f - tE) / 40)} wet={clamp((f - tE + 10) / 20)} />}
        {kind === 'tale' && (o.pics ?? [o.pic ?? 'whale']).map((p: string, i: number, a: string[]) => <g key={i} transform={`translate(${a.length > 1 ? (i - (a.length - 1) / 2) * 1150 : 0},${-60 + (1 - E.out(clamp((f - i * 10 - (a.length > 1 ? tE - 15 : 0)) / 18))) * 80})`} opacity={clamp((f - i * 10 - (a.length > 1 ? tE - 15 : 0)) / 10)}><TalePic x={0} y={0} s={a.length > 1 ? 0.95 : 1.15} kind={p} f={f} /></g>)}
        {kind === 'scale' && (() => { const tilt = Math.sin(f / 15) * 6 + rev * (o.tip ?? 12); return <g transform="translate(0,40)"><rect x={-20} y={-560} width={40} height={560} fill="#C9A24A" stroke={LN} strokeWidth={5} /><rect x={-260} y={-40} width={520} height={60} fill="#8A6A3A" stroke={LN} strokeWidth={5} /><g transform={`translate(0,-540) rotate(${tilt})`}><rect x={-760} y={-14} width={1520} height={28} fill="#C9A24A" stroke={LN} strokeWidth={5} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 700},0) rotate(${-tilt})`}><path d="M0,0 L-200,320 M0,0 L200,320" stroke={LN} strokeWidth={4} /><path d="M-260,320 Q0,420 260,320 Z" fill="#E8C870" stroke={LN} strokeWidth={5} /><text x={0} y={300} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#F2D58A" stroke="#2a1420" strokeWidth={6} paintOrder="stroke">{d < 0 ? (o.left ?? 'TALE') : (o.right ?? 'TRUTH')}</text></g>)}</g></g>; })()}
        {kind === 'letter' && <g transform={`translate(0,${100 + (1 - E.out(clamp(f / 20))) * 80})`}><SealLetter x={0} y={0} s={1} seal={rev} title={o.title} /></g>}
        {kind === 'sketch' && <g transform="translate(0,40) rotate(-3)"><rect x={-800} y={-760} width={1600} height={800} fill="#F2E6C8" stroke={LN} strokeWidth={6} /><g opacity={0.85} transform="translate(0,-160) scale(0.45)"><SoharShip x={0} y={0} f={f} still dark={0.55} /></g>{Array.from({ length: 5 }, (_, j) => <rect key={j} x={-700} y={-700 + j * 40} width={300 + rnd(j) * 200} height={10} fill="#5A5048" opacity={0.5} />)}<path d={`M${500 + Math.sin(f / 5) * 30},-120 l60,-160`} stroke="#3A2A20" strokeWidth={14} strokeLinecap="round" /></g>}
        {kind === 'coils' && <Coils x={0} y={160} s={1.1} n={Math.round(2 + clamp((f - tE + 10) / 40) * 10)} />}
        {kind === 'husks' && <Husks x={0} y={160} s={1.2} t={Math.max(0.25, clamp((f - tE + 15) / 40))} />}
        {kind === 'chair' && <g><rect x={420} y={-420} width={60} height={480} fill="#6A4A30" stroke={LN} strokeWidth={5} /><rect x={420} y={-140} width={380} height={50} fill="#7A5A3A" stroke={LN} strokeWidth={5} /><rect x={760} y={-140} width={40} height={200} fill="#6A4A30" stroke={LN} strokeWidth={4} /><rect x={-700} y={-60} width={900} height={60} fill="#5A3A2A" stroke={LN} strokeWidth={5} /><g transform="translate(-260,-70)"><path d="M-230,0 L-230,-30 Q-115,-50 0,-26 Q115,-50 230,-30 L230,0 Q115,-20 0,6 Q-115,-20 -230,0 Z" fill="#F4ECD4" stroke={LN} strokeWidth={4} />{Array.from({ length: 4 }, (_, j) => <path key={j} d={`M${-200},${-20 + j * 0} l160,0`} stroke="#5A5048" strokeWidth={3} opacity={0.5} />)}</g></g>}
        {kind === 'page' && <g transform="rotate(-3)"><rect x={-560} y={-780} width={1120} height={840} fill="#F2E6C8" stroke={LN} strokeWidth={6} /><text x={0} y={-680} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={50} fill="#2a1420">{o.title ?? 'TRAVELLERS'}</text>{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-480} y={-600 + j * 44} width={960 * (0.6 + rnd(j + 7) * 0.4)} height={11} fill="#5A5048" opacity={0.55} />)}<g transform="translate(0,-130) scale(0.55)"><path d="M-500,-60 Q0,40 520,-80 L480,40 Q0,120 -460,40 Z" fill="none" stroke="#7A2A2A" strokeWidth={8} />{Array.from({ length: 14 }, (_, j) => <path key={j} d={`M${-440 + j * 66},-30 l10,30`} stroke="#7A2A2A" strokeWidth={6} />)}<path d="M0,-60 L0,-500 M-300,-120 L200,-520 Q100,-300 60,-100" stroke="#7A2A2A" strokeWidth={8} fill="none" /></g></g>}
        {kind === 'book' && (() => { const c = clamp((f - tE) / 20); return <g transform="translate(0,40)"><Manuscript x={0} y={0} s={1} title={o.title} kind="verse" flip={c > 0 && c < 1 ? c : 0} f={f} />{c >= 1 && <rect x={-620} y={-560} width={1240} height={600} rx={20} fill="#6A3A22" stroke={LN} strokeWidth={6} />}</g>; })()}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. SMap: the world map with China ----------
const FOC: Record<string, [number, number]> = {
  gulf: [1110, -270], oman: [1180, -230], ocean: [1350, 60], route: [1500, 0], india: [1400, 0], east: [1850, 60], malacca: [1890, 100], china: [2000, -120], all: [1650, 0], wreck: [1950, 160], home: [1500, 0],
};
/** o: focus, zoom, routes {k: 'draw'|n}, pins [] (pop in order on cue), left [], below [], ship [route, 'go'|n], wind 'ne'|'sw' (arrows), traffic (ship dots in the strait), mx, my */
export const SMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.2);
  const fc = FOC[o.focus ?? 'all'] ?? FOC.all;
  const z = o.zoom ?? 2600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10) / 12)); });
  const prog = (v: any, d = 0.75) => (v === 'draw' ? clamp((f - tE) / Math.max(20, len * d)) : (v as number));
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = prog(v); });
  const ship: [string, number] | undefined = o.ship ? [o.ship[0], o.ship[1] === 'go' ? prog('draw') : o.ship[1]] : undefined;
  const wind = o.wind ? clamp((f - tE) / 20) : 0;
  return (
    <Scene cam={move(f, len, { x: o.mx ?? fc[0], y: o.my ?? fc[1], w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><WorldMap f={f} routes={routes} pins={{}} ship={ship} labels={false} />
        <MapPlus f={f} />
        <MapChina />
        {o.traffic && Array.from({ length: 16 }, (_, i) => { const t = ((f / 200) + rnd(i)) % 1; const a = [1785 + 0 * i, 69]; const x = 1785 + (1935 - 1785) * (i % 2 ? t : 1 - t); const y = 69 + (148 - 69) * (i % 2 ? t : 1 - t) + (rnd(i + 3) - 0.5) * 30; void a; return <circle key={i} cx={x} cy={y} r={9} fill={i % 3 ? '#1E1A22' : '#C8402E'} stroke="#FFF4DC" strokeWidth={3} />; })}
        {wind > 0 && [0, 1, 2, 3].map((i) => { const ph = (f / 70 + i / 4) % 1; const dir = o.wind === 'ne' ? -1 : 1; const x0 = (o.windX ?? 1300) + i * 140, y0 = (o.windY ?? -40) + i * 60; return <g key={i} opacity={wind * (1 - Math.abs(ph - 0.5) * 1.5)}><path d={`M${x0 - 220 * dir},${y0 - 120 * dir} Q${x0},${y0 - 60} ${x0 + 220 * dir},${y0 + 120 * dir}`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeDasharray="26 18" strokeDashoffset={-f * 3} strokeLinecap="round" /><circle cx={x0 + 220 * dir} cy={y0 + 120 * dir} r={14} fill="#FFFFFF" /></g>; })}
        <MapExtra f={f} ps={Math.max(0.12, z / 3600)} pins={pins} left={o.left ?? []} below={o.below ?? []} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. STitle ----------
export const STitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><Sky k={o.k ?? 'dusk'} horizon={200} sun={o.k === 'night' ? null : [600, 120, 120]} moon={null} stars={o.k === 'night'} /></L>
      <L p={0.6}><Sea k={o.k ?? 'dusk'} y={260} rows={3} gap={60} amp={8} /><g opacity={0.85}><SoharShip x={-600 + f * 1.4} y={330} s={0.32} f={f} dark={0.45} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'سفينة صحار'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={78} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'THE SOHAR · 1980-1981'}</text>
      </L>
      <Motes o={0.5} n={20} />
      {words(o, at)}
    </Scene>
  );
};
