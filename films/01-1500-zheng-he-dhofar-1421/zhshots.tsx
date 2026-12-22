// Zheng He's treasure fleet: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every
// figure acts, ships bob, sails fill, water and banners move. Events land on a cue word (o.w).
// ZSea (the fleet at sea or off a coast: Dhofar, Hormuz, Ceylon; a beach with watchers; night; ghost fleet; the
// Portuguese), ZHall (the Ming throne hall, the palace gate with the giraffe, the archive), ZLand (Yunnan, the war,
// the banners, the northern wall), ZDock (the Nanjing dock: ribs grow, the launch), ZTown (Zafar's market and shore,
// Hormuz market), ZObj (things: frankincense tree, trade swap, shards, coin, rudder, Galle stone, book, edict, tomb,
// size comparison, empty chair, coins, giraffe scroll, the gangway), ZTitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky } from '../engine/nature';
import { Lantern } from '../engine/sets';
import { ARAB } from '../engine/text';
import { Dhow, Galleon, LN } from './gulfkit';
import { O, SK, dark, move, tw, words } from './shots';
import { fig } from './gsshots';
import { Banner, Bowl, Caravel, DockSet, Edict, FrankTree, GalleStone, Giraffe, LionCage, MingHall, NorthWall, Ostrich, PalaceGate, Rudder, Shards, SqCoin, Stall, Tomb, TreasureShip, YunnanHills, ZafarSky, ZBook, Zebra } from './zhkit';

type Who = [string | number, string, number, number?, number?];
const cueF = (o: O, at: (s: number) => number, w: string | undefined, fr: number) => at(tw(o.n, w, fr));
const camB = (o: O, y: number, w: number) => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const crowd = (f: number, n: number, x0: number, y: number, gap: number, sc: number, kind: string, acts: string[], tE: number) =>
  fig(Array.from({ length: n }, (_, i) => [kind + (i % 13), acts[i % acts.length], x0 + i * gap + Math.sin(i * 5) * 30, y + (i % 2) * 30, sc] as Who), f, tE);
const Smoke: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => t <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={i * 60 - 80 + t * 40} cy={-i * 50 - t * 120} r={80 + i * 30 + t * 60} fill="#E8E2DA" opacity={clamp(0.8 - t * 0.5)} stroke={LN} strokeWidth={3} />)}</g>;

// ---------- 1. ZSea ----------
/** o: k, ships [[x, s?, mode 'moor'|'sail'|'arrive', masts?]], fleet n (far junks), coast 'dhofar'|'hormuz'|'ceylon'|'calicut', beach (sand + who in front),
 *  dhows [x...], lights, ghost (0..1 fades the fleet), fade (the fleet fades over the shot), portu [x...] (Portuguese galleons), fire (smoke on cue),
 *  caravels [x...], storm, gulls, rowers (small boats rowing in) */
export const ZSea = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = cueF(o, at, o.w, 0.35);
  const fadeK = o.fade ? 1 - clamp(f / Math.max(30, len)) : 1;
  const gh = (o.ghost ?? 1) * fadeK;
  const fire = o.fire ? clamp((f - tE) / 40) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2400), o.v ?? 0)} vignette={nt ? 0.62 : 0.38}>
      <Sky k={k} horizon={-150} sun={nt ? null : [o.sunX ?? 700, -640, 90]} moon={nt ? [-700, -820] : null} stars={nt} />
      <Clouds k={k} y={-940} n={4} speed={7} />
      <L p={0.3}>
        {o.coast === 'dhofar' && <g transform={`translate(${o.coastX ?? -900},0)`}><ZafarSky y={-150} s={0.22} f={f} dark={nt ? 0.45 : 0} /></g>}
        {o.coast === 'hormuz' && <g transform={`translate(${o.coastX ?? -900},0)`}><ZafarSky y={-150} s={0.22} f={f} hormuz dark={nt ? 0.45 : 0} /></g>}
        {(o.coast === 'ceylon' || o.coast === 'calicut') && <g>{[-1600, -1200, -800, -400, 0].map((x, i) => <Palm key={i} x={x + (o.coastX ?? 0)} y={-150} s={0.55} seed={i + 3} />)}<path d={`M${-2400 + (o.coastX ?? 0)},-150 Q${-1000 + (o.coastX ?? 0)},-360 ${400 + (o.coastX ?? 0)},-150 Z`} fill="#5A8A4A" stroke={LN} strokeWidth={4} /></g>}
        {(o.fleet ?? 0) > 0 && <g opacity={gh}>{Array.from({ length: o.fleet }, (_, i) => <TreasureShip key={i} x={(o.fleetX ?? -1400) + i * (o.fleetGap ?? 300) + (o.sailFleet ? f * 0.8 : 0)} y={-150 + (i % 3) * 14} s={0.06 + (i % 3) * 0.015} f={f + i * 13} masts={3 + (i % 3)} dark={nt ? 0.4 : 0.1} lights={nt} seed={i + 2} dir={o.dir ?? -1} />)}</g>}
      </L>
      <L p={0.5}><Sea k={k} y={-150} rows={4} gap={46} amp={5} /></L>
      <L p={0.8}>
        {(o.dhows ?? []).map((x: number, i: number) => <Dhow key={'d' + i} x={x + f * 0.6} y={10} s={0.22} f={f + i * 9} seed={i + 2} crew={2} dir={-1} />)}
        {(o.caravels ?? []).map((x: number, i: number) => <Caravel key={'c' + i} x={x + f * 1.2} y={20} s={0.3} f={f + i * 7} dark={nt ? 0.3 : 0} />)}
        {(o.portu ?? []).map((x: number, i: number) => <g key={'p' + i}><Galleon x={x - f * 0.9} y={0} s={0.42} f={f + i * 9} seed={i + 1} dir={-1} dark={nt ? 0.4 : 0} /><Smoke x={x - f * 0.9 - 200} y={-120} t={clamp(fire - i * 0.2)} s={0.8} /></g>)}
        <g opacity={gh}>{(o.ships ?? []).map(([x0, s, mode0, masts]: [number, number?, string?, number?], i: number) => {
          let mode = mode0;
          if (o.twin && mode === 'arrive') mode = 'moor';
          const xx = mode === 'arrive' ? x0 + 1400 * (1 - E.out(clamp(f / Math.max(40, len * 0.9)))) : mode === 'sail' ? x0 + f * 1.4 * (o.dir ?? -1) * -1 : x0;
          return <TreasureShip key={i} x={xx} y={o.shipY ?? 20} s={s ?? 0.38} f={f + i * 17} masts={masts ?? 5} dark={o.rotten ? 0.4 : nt ? 0.35 : 0} lights={(nt || o.lights) && !o.rotten} crew={o.crew ?? 0} seed={i + 1} dir={o.dir ?? -1} furl={o.rotten ? 0.9 : mode === 'moor' ? 0.55 : 0} rot={o.rotten ? 6 + i * 5 : 0} />;
        })}</g>
        {(o.rowers ?? 0) > 0 && Array.from({ length: o.rowers }, (_, i) => { const p = E.inOut(clamp((f - i * 12) / Math.max(40, len))); const bx = (o.rowX ?? 600) - p * 900 + i * 260; const by = 120 + i * 30 + Math.sin(f / 9 + i) * 6; return <g key={'r' + i}><path d={`M${bx - 160},${by} Q${bx},${by + 50} ${bx + 160},${by} L${bx + 140},${by - 40} L${bx - 140},${by - 40} Z`} fill="#7A4A2A" stroke={LN} strokeWidth={5} /><path d={`M${bx - 100},${by - 30} l-60,${50 + Math.sin(f / 5 + i) * 20} M${bx + 60},${by - 30} l-60,${50 + Math.sin(f / 5 + i) * 20}`} stroke="#5A3A22" strokeWidth={8} /></g>; })}
      </L>
      <L p={1.2}><Sea k={k} y={200} rows={3} gap={80} amp={10} /></L>
      {o.beach && <L>
        <path d="M-3000,300 Q0,240 3000,300 L3000,1400 L-3000,1400 Z" fill={nt ? '#6A5A6A' : '#E8D2A2'} stroke={LN} strokeWidth={6} />
        {o.palm && [-1500, 1500].map((x, i) => <Palm key={i} x={x} y={330} s={1.4} seed={i + 5} />)}
        {fig(o.who, f, tE, 420, 1, o.dirX, o.maxWalk)}
      </L>}
      {!o.beach && o.who && <L>{fig(o.who, f, tE, 300, 1, o.dirX, o.maxWalk)}</L>}
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 220} y={-720 + i * 50} s={0.8} seed={i} />)}</L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {o.warm && <Wash color="#FFD890" o={0.12} mode="screen" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. ZHall ----------
/** o: kind 'hall'|'empty'|'gate'|'archive'|'court', who, envoys n (a line of bowing envoys with gifts), giraffe (walks in through the gate), crowd n,
 *  smoke (archive: papers smoke from the cue), coins (coin pile shrinks), dark */
export const ZHall = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.3);
  const kind = o.kind ?? 'hall';
  const dk = kind === 'archive' ? 0.55 : 0;
  const smoke = o.smoke ? clamp((f - tE) / 50) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -480, 2100), o.v ?? 0)} vignette={kind === 'archive' ? 0.7 : 0.45}>
      <L p={0.5}>
        {(kind === 'hall' || kind === 'empty' || kind === 'court') && <MingHall f={f} throne={kind !== 'court'} empty={kind === 'empty'} cloth={kind === 'empty'} />}
        {kind === 'gate' && <><Sky k="morning" horizon={-150} sun={[-800, -700, 80]} moon={null} /><PalaceGate f={f} open={o.closed ? 0 : 1} /></>}
        {kind === 'archive' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#2E2420" />{[-1500, -500, 500, 1500].map((x, i) => <g key={i}>{Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={x - 380} y={-1100 + r * 220} width={760} height={18} fill="#1E1612" />{Array.from({ length: 7 }, (_, b) => <ellipse key={b} cx={x - 320 + b * 106} cy={-1100 + r * 220 - 50} rx={46} ry={46} fill={['#D8C49A', '#C8B48A', '#E2D2AA'][(b + r + i) % 3]} stroke={LN} strokeWidth={3} />)}</g>)}</g>)}<Glow x={o.candleX ?? 300} y={-300} r={700} color="#FFB060" o={0.4 + Math.sin(f / 6) * 0.05} /></>}
      </L>
      <L>
        <rect x={-2600} y={60} width={5200} height={1300} fill={kind === 'gate' ? '#C8B898' : kind === 'archive' ? '#2A1E18' : '#6A4A3A'} />
        {kind !== 'gate' && kind !== 'archive' && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-2600 + i * 440},60 L${-2600 + i * 440 - 300},1300`} stroke="#5A3A2E" strokeWidth={6} />)}
        {kind === 'archive' && <g transform={`translate(${o.candleX ?? 300},40)`}><rect x={-300} y={-40} width={600} height={60} fill="#4A2A1E" stroke={LN} strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={-220 + i * 150} y={-90 - i * 6} width={130} height={50} fill="#E2D2AA" stroke={LN} strokeWidth={3} />)}<rect x={200} y={-160} width={30} height={120} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><path d={`M215,-160 q${Math.sin(f / 4) * 10},-30 0,-60 q-12,30 0,60`} fill="#FFC060" /><Glow x={215} y={-190} r={90} color="#FFD27A" o={0.6} />{smoke > 0 && [0, 1, 2].map((i) => <circle key={i} cx={-100 + i * 80 + Math.sin(f / 10 + i) * 30} cy={-150 - ((f * 2 + i * 50) % 300) * smoke} r={60 + i * 20} fill="#5A5A64" opacity={0.4 * smoke} />)}</g>}
        {(o.envoys ?? 0) > 0 && Array.from({ length: o.envoys }, (_, i) => <g key={'e' + i}>{fig([[['dh1', 'ho2', 'cm3', 'ho5', 'dh6', 'ho8'][i % 6], 'nod', -1400 + i * 300, 190, 0.85]], f + i * 7, tE)}<g transform={`translate(${-1340 + i * 300},${80})`}><rect x={-50} y={-70} width={100} height={70} fill={['#C9A24A', '#7A2A2A', '#2E4A6A'][i % 3]} stroke={LN} strokeWidth={4} /></g></g>)}
        {o.giraffe && (() => { const p = E.inOut(clamp((f - 5) / Math.max(40, len * 0.9))); return <Giraffe x={-1400 + p * 1300} y={160} s={0.55} f={f} walk={p < 0.98} />; })()}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -1500, 260, o.crowdGap ?? 260, 0.85, o.ckind ?? 'co', o.cacts ?? ['watch', 'shock', 'listen', 'nod'], tE)}
        {fig(o.who, f, tE, 180, 1, o.dirX, o.maxWalk)}
        {o.coins && <g transform="translate(700,120)">{Array.from({ length: Math.max(1, Math.round(14 * (1 - clamp((f - tE) / Math.max(30, len * 0.8))))) }, (_, i) => <ellipse key={i} cx={(i % 4) * 70 - 100} cy={-Math.floor(i / 4) * 40} rx={50} ry={20} fill="#C9A24A" stroke={LN} strokeWidth={4} />)}</g>}
      </L>
      {kind === 'archive' && <Wash color="#1a1020" o={0.2} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. ZLand ----------
/** o: kind 'yunnan'|'war'|'banners'|'wall', who, smoke (from the cue), riders n (soldiers marching in from the right), mongol (the Mongol banner falls,
 *  the Ming banner rises on the cue), build (wall grows over the shot), k */
export const ZLand = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = cueF(o, at, o.w, 0.3);
  const kind = o.kind ?? 'yunnan';
  const sm = o.smoke ? clamp((f - tE) / 40) : 0;
  const sw = o.mongol ? clamp((f - tE) / 24) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2300), o.v ?? 0)} vignette={0.42}>
      <Sky k={kind === 'war' ? 'dusk' : k} horizon={-150} sun={[o.sunX ?? 700, -650, 80]} moon={null} />
      <Clouds k={k} y={-940} n={4} speed={8} />
      <L p={0.5}>
        {(kind === 'yunnan' || kind === 'war' || kind === 'banners') && <YunnanHills f={f} smoke={kind === 'war' ? 1 : sm} dark={kind === 'war' ? 0.15 : 0} />}
        {kind === 'wall' && <NorthWall f={f} build={0.3 + 0.7 * E.inOut(clamp(f / Math.max(30, len)))} />}
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={kind === 'wall' ? '#9A8A6A' : '#7A9A5A'} />
        {o.mongol && <><Banner x={-500} y={140} s={0.9} f={f} kind="mongol" down={sw} /><Banner x={300} y={140} s={0.9} f={f} kind="ming" up={0.05 + 0.95 * E.out(sw)} /></>}
        {kind === 'war' && [-1300, -900, 900, 1300].map((x, i) => <Banner key={i} x={x} y={160} s={0.7} f={f + i * 9} kind={i < 2 ? 'ming' : 'mongol'} />)}
        {(o.riders ?? 0) > 0 && fig(Array.from({ length: o.riders }, (_, i) => ['cs' + (i + 3), 'walk', 900 + i * 220, 200 + (i % 2) * 30, 0.8] as Who), f, tE, 200, 1, -1)}
        {(o.riders ?? 0) > 0 && Array.from({ length: Math.min(3, o.riders) }, (_, i) => <Banner key={'b' + i} x={900 + i * 440 - f * 2.2} y={210} s={0.5} f={f + i * 5} kind="ming" />)}
        {fig(o.who, f, tE, 200, 1, o.dirX, o.maxWalk)}
      </L>
      {sm > 0 && kind !== 'war' && <Wash color="#3A3A44" o={0.12 * sm} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. ZDock ----------
/** o: build [from, to] (ribs grow over the shot), launch (a finished treasure ship slides out on the cue), who, k */
export const ZDock = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = cueF(o, at, o.w, 0.3);
  const b = o.build ? o.build[0] + (o.build[1] - o.build[0]) * E.inOut(clamp(f / Math.max(30, len))) : 1;
  const ln = o.launch ? E.inOut(clamp((f - tE) / 60)) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -440, 2400), o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-160} sun={[o.sunX ?? -700, -650, 80]} moon={null} />
      <Clouds k={k} y={-940} n={3} speed={6} />
      <L p={0.35}><Sea k={k} y={-160} rows={3} gap={40} amp={3} />{[0, 1, 2, 3].map((i) => <TreasureShip key={i} x={-1700 + i * 1100} y={-150} s={0.07} f={f + i * 9} masts={4} seed={i + 4} />)}</L>
      <L p={0.8}>
        {!o.launch && <DockSet f={f} build={b} />}
        {o.launch && <><DockSet f={f} build={0.25} /><TreasureShip x={-200 + ln * 900} y={-20 + ln * 40} s={0.34} f={f} rot={-3 + ln * 3} /></>}
      </L>
      <L>
        <rect x={-3000} y={150} width={6000} height={1300} fill="#B89A6A" />
        {fig(o.who, f, tE, 320, 1, o.dirX, o.maxWalk)}
        {o.logs && [0, 1, 2].map((i) => <rect key={i} x={-1700 + i * 60} y={240 - i * 60} width={900} height={60} rx={28} fill="#8A5A30" stroke={LN} strokeWidth={5} />)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. ZTown ----------
/** o: place 'zafar'|'hormuz', k, stalls [[x, goods, awning?]], who, crowd n, ckind, criers (two criers walk and call), king (the king on a carpet with the
 *  edict opening on the cue), ostrich (walks across), sea (a beach view: sea and anchored ships behind the town on the right), horses */
export const ZTown = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = cueF(o, at, o.w, 0.3);
  const hz = o.place === 'hormuz';
  const pop = (i: number) => E.back(clamp((f - tE - i * 8) / 14));
  return (
    <Scene cam={move(f, len, camB(o, -440, 2300), o.v ?? 0)} vignette={0.42}>
      <Sky k={k} horizon={-150} sun={[o.sunX ?? 700, -650, 80]} moon={null} />
      <Clouds k={k} y={-940} n={4} speed={7} />
      {o.sea && <L p={0.3}><Sea k={k} y={-150} rows={3} gap={40} amp={4} />{[0, 1, 2].map((i) => <TreasureShip key={i} x={500 + i * 500} y={-140} s={0.09 + i * 0.01} f={f + i * 11} masts={5} furl={0.55} seed={i + 1} />)}</L>}
      <L p={0.45}><g transform={o.sea ? 'translate(-1600,0)' : ''}><ZafarSky y={-120} s={0.36} f={f} hormuz={hz} /></g></L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={hz ? '#D8C8A8' : '#E2C08A'} />
        {(o.stalls ?? []).map(([x, g, a]: [number, string, string?], i: number) => <Stall key={i} x={x} y={130} s={0.8} f={f + i * 7} goods={g} awning={a ?? ['#C8402E', '#2E6A9A', '#2F7A5A', '#E39A2B'][i % 4]} pop={o.popGoods ? pop(i) : 1} />)}
        {o.king && <g transform={`translate(${o.kingX ?? -300},0)`}><rect x={-420} y={150} width={840} height={70} rx={10} fill="#8E2638" stroke={LN} strokeWidth={5} />{fig([['dking', 'listen', -150, 180, 1]], f, tE)}<Edict x={300} y={-170} s={0.38} open={E.out(clamp((f - tE) / 24))} />{fig([[o.envoy ?? 'co2', 'read', 330, 190, 0.95]], f, tE)}</g>}
        {o.criers && fig([['dcrier', 'tell', -1500, 260, 1], ['dh5', 'tell', 1400, 250, 0.95]], f, tE, 260, 1, undefined, 500).map((p, i) => <g key={'cr' + i}>{p}</g>)}
        {o.ostrich && <Ostrich x={-1150 + f * 2.6} y={300} s={0.75} f={f} walk />}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -1500, 280, o.crowdGap ?? 260, 0.85, o.ckind ?? (hz ? 'ho' : 'dh'), o.cacts ?? ['talk', 'listen', 'nod', 'watch'], tE)}
        {fig(o.who, f, tE, 300, 1, o.dirX, o.maxWalk)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. ZObj ----------
/** o: kind 'tree'|'trade'|'shards'|'coin'|'rudder'|'stone'|'book'|'edict'|'tomb'|'compare'|'chair'|'scroll'|'gangway'|'animals'|'map7'|'ghost', and options per kind */
export const ZObj = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueF(o, at, o.w, 0.3);
  const kind = o.kind ?? 'trade';
  const p = E.out(clamp((f - tE) / 24));
  const outdoor = ['tree', 'shards', 'rudder', 'stone', 'tomb', 'compare', 'gangway', 'animals'].includes(kind);
  const k = SK[o.k ?? (kind === 'tomb' ? 'dusk' : 'noon')] ?? 'noon';
  return (
    <Scene cam={move(f, len, camB(o, -420, 1900), o.v ?? 0)} vignette={outdoor ? 0.4 : 0.6}>
      {outdoor ? <Sky k={k} horizon={kind === 'compare' || kind === 'gangway' ? -150 : -60} sun={[o.sunX ?? 600, -650, 80]} moon={null} /> : <rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#3A2A24'} />}
      {!outdoor && <Glow x={0} y={-400} r={900} color="#FFC060" o={0.22} />}
      <L p={0.5}>
        {kind === 'tree' && <><path d="M-3000,0 Q-1500,-700 0,-380 Q1500,-760 3000,-300 L3000,100 L-3000,100 Z" fill="#9A8A5A" stroke={LN} strokeWidth={6} /><path d="M-3000,-40 Q-1000,-260 3000,-120 L3000,100 L-3000,100 Z" fill="#B8A06A" /></>}
        {(kind === 'compare' || kind === 'gangway') && <Sea k={k} y={-150} rows={4} gap={46} amp={5} />}
        {kind === 'tomb' && <path d="M-3000,0 Q-1000,-600 600,-500 Q1800,-400 3000,-200 L3000,100 L-3000,100 Z" fill="#6A8A5A" stroke={LN} strokeWidth={6} />}
        {kind === 'stone' && <><Sea k={k} y={-60} rows={3} gap={40} amp={4} />{[-1600, -1100, 1200, 1700].map((x, i) => <Palm key={i} x={x} y={0} s={1.1} seed={i + 2} />)}</>}
      </L>
      <L>
        {outdoor && kind !== 'compare' && kind !== 'gangway' && <rect x={-3000} y={0} width={6000} height={1400} fill={kind === 'tomb' ? '#5A7A4A' : '#D8B888'} />}
        {kind === 'tree' && <><FrankTree x={-200} y={60} s={1.15} f={f} drops={o.drops ? p : 0} />{o.knife && <g transform={`translate(${-60 + Math.sin(f / 6) * 20},-260) rotate(-30)`}><rect x={-10} y={-120} width={20} height={120} fill="#5A3A22" /><path d="M-14,-120 L0,-200 L14,-120 Z" fill="#C8C8D0" stroke={LN} strokeWidth={3} /></g>}</>}
        {kind === 'trade' && <g>
          <g transform="translate(-600,0)"><Stall x={0} y={80} s={1} f={f} goods={o.left ?? 'incense'} awning="#8A5A2A" /></g>
          <g transform="translate(600,0)" opacity={clamp(p * 2)}><Stall x={0} y={80} s={1} f={f} goods={o.right ?? 'bowls'} awning="#2E6A9A" pop={p} /></g>
          {[0, 1].map((i) => <path key={i} d={i ? 'M260,-560 Q0,-700 -260,-560' : 'M-260,-420 Q0,-280 260,-420'} stroke="#F2B04A" strokeWidth={18} fill="none" strokeDasharray={`${600 * p} 900`} markerEnd="" />)}
          {p > 0.9 && [[-250, -560], [250, -420]].map(([ax, ay], i) => <path key={i} d={i ? `M${ax},${ay} l-50,-30 l10,50 Z` : `M${ax},${ay} l50,-30 l-10,50 Z`} fill="#F2B04A" transform={i ? '' : 'scale(-1,1)'} />)}
        </g>}
        {kind === 'shards' && <><Shards x={0} y={60} s={1.6} glint={p} /><g transform={`translate(${200 + Math.sin(f / 7) * 120},-60) rotate(-30)`}><rect x={-20} y={-300} width={40} height={300} fill="#8A6A4A" stroke={LN} strokeWidth={4} /><path d="M-60,0 L60,0 L40,90 L-40,90 Z" fill="#C8C8D0" stroke={LN} strokeWidth={4} /></g></>}
        {kind === 'coin' && <><g transform="translate(-200,120)"><path d="M-600,300 Q-500,-40 -120,-20 L200,-40 Q330,-10 300,80 L-200,120 Q-400,200 -600,300 Z" fill="#C98A62" stroke={LN} strokeWidth={6} /></g><SqCoin x={0} y={-300 + (1 - p) * 120} s={1.2} rot={Math.sin(f / 30) * 8} /><Glow x={0} y={-300} r={300} color="#FFE6A0" o={0.3 * p} /></>}
        {kind === 'rudder' && <><path d="M-2000,40 L2000,40 L1800,400 L-1800,400 Z" fill="#8A6A4A" stroke={LN} strokeWidth={6} /><Rudder x={-1000} y={60} s={0.85} rise={E.inOut(clamp(f / Math.max(30, len)))} />{fig([['cs4', 'pry', -1400, 320, 0.8], ['cs6', 'point', 1300, 320, 0.85]], f, tE)}</>}
        {kind === 'stone' && <GalleStone x={0} y={90} s={0.78} lit={Math.min(3, 1 + Math.floor(clamp((f - tE) / 30) * 3))} />}
        {kind === 'book' && <ZBook x={0} y={0} s={1} fill={o.fillAll ? 1 : clamp(0.15 + (f - tE) / Math.max(30, len * 0.8))} title={o.title} shut={o.shut ? 1 : 0} />}
        {kind === 'edict' && <Edict x={0} y={-380} s={1} open={E.out(clamp((f - tE + 10) / 30))} />}
        {kind === 'tomb' && <Tomb x={300} y={60} s={1.4} dark={0.1} />}
        {kind === 'compare' && <><TreasureShip x={420} y={40} s={o.ts ?? 0.42} f={f} dir={-1} /><Caravel x={-560} y={40} s={(o.ts ?? 0.42) * 0.55} f={f} /></>}
        {kind === 'chair' && <g transform="translate(0,80)"><rect x={-2400} y={0} width={4800} height={1200} fill="#4A2A1E" /><rect x={-220} y={-560} width={60} height={560} fill="#6A3A22" stroke={LN} strokeWidth={4} /><rect x={160} y={-560} width={60} height={560} fill="#6A3A22" stroke={LN} strokeWidth={4} /><rect x={-260} y={-300} width={520} height={60} fill="#7A4A2A" stroke={LN} strokeWidth={4} /><rect x={-220} y={-720} width={440} height={180} fill="#7A4A2A" stroke={LN} strokeWidth={4} /><path d="M-240,-310 Q0,-380 240,-310 L200,-240 Q0,-280 -200,-240 Z" fill="#B5202E" stroke={LN} strokeWidth={4} /><Lantern x={700} y={-700} s={1.2} swing={8} /><Glow x={700} y={-600} r={700} color="#FFC060" o={0.35} /></g>}
        {kind === 'scroll' && <g><rect x={-800} y={-1000} width={1600} height={1050} fill="#F2E6C8" stroke={LN} strokeWidth={8} /><rect x={-860} y={-1040} width={1720} height={60} rx={24} fill="#7A2A2A" stroke={LN} strokeWidth={5} /><rect x={-860} y={20} width={1720} height={60} rx={24} fill="#7A2A2A" stroke={LN} strokeWidth={5} /><g opacity={0.9}><Giraffe x={-150} y={-40} s={0.62} f={f * 0.3} /></g>{fig([['co3', 'stand', 450, -60, 0.6]], f * 0.3, 0)}</g>}
        {kind === 'gangway' && <><TreasureShip x={700} y={60} s={0.6} f={f * 0.4} dir={-1} furl={0.6} /><path d="M100,-180 L-700,150" stroke="#8A5A30" strokeWidth={40} /><rect x={-3000} y={150} width={6000} height={1300} fill="#B89A6A" />{(() => { const q = E.inOut(clamp(f / Math.max(40, len))); return <Giraffe x={60 - q * 700} y={-160 + q * 320} s={0.48} f={f} walk dir={-1} />; })()}{fig([['cs2', 'shock', -1300, 340, 0.95], ['cs5', 'watch', -1000, 360, 0.9], ['co4', 'point', 1300, 350, 0.95]], f, tE)}</>}
        {kind === 'animals' && <><rect x={-3000} y={0} width={6000} height={1400} fill="#8A6040" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M-3000,${i * 44} L3000,${i * 44}`} stroke="#6A4A30" strokeWidth={4} />)}<LionCage x={-900} y={140} s={0.8} f={f} /><Ostrich x={200 + Math.sin(f / 30) * 60} y={160} s={0.8} f={f} walk /><Zebra x={1100 - Math.sin(f / 40) * 80} y={180} s={0.85} f={f} walk dir={-1} />{fig([['cs1', 'scared', -300, 300, 0.85], ['cs7', 'watch', 600, 320, 0.85]], f, tE)}</>}
      </L>
      {kind === 'chair' && <Wash color="#1a1440" o={0.3} />}
      <Motes o={0.35} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. ZTitle ----------
export const ZTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><Sky k={o.k ?? 'dusk'} horizon={200} sun={[600, 120, 120]} moon={null} /></L>
      <L p={0.6}><Sea k={o.k ?? 'dusk'} y={260} rows={3} gap={60} amp={8} /><g opacity={0.85}>{[0, 1, 2].map((i) => <TreasureShip key={i} x={-700 + i * 520 + f * 1.2} y={330 - i * 30} s={0.16 - i * 0.03} f={f + i * 9} dark={0.45} seed={i + 1} dir={-1} />)}</g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={160} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'أسطول تشنغ خه'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={74} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'ZHENG HE · DHOFAR 1421'}</text>
      </L>
      <Motes o={0.5} n={20} />
      {words(o, at)}
    </Scene>
  );
};
export { rnd };
