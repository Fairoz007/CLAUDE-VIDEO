// Er-Rahmani 1775: shot templates for this film (river and chain, Basra's walls, streets, quays, courts, the Gulf map, objects, title).
// Same rules as shots.tsx: every shot moves the camera, figures act, water and flags move, events land on cue words.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Rain, Sea, Sky } from '../engine/nature';
import { Ground, Lantern, Wall } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, walk, run } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, Fire, Fort, LN, Rocks } from './gulfkit';
import { Musket, Sloop, Tent, GunSmoke, look } from './bbkit';
import { O, tw, words, move, cast, act, SK, dark, crowd } from './shots';
import { Battery, BasraWall, Book, Chain, CoinChest, FK, Flag2, Gallivat, Ghanja, GMAPF, GulfMap, Kaftan, Key, Log, Sack, Sparks } from './bskit';

const swapFlag = (o: O, f: number, tE: number, def: FK): [FK, number] => {
  if (typeof o.flag === 'string' && o.flag.includes('>')) {
    const [a, b] = o.flag.split('>') as [FK, FK]; const sw = clamp((f - tE) / 30);
    return sw < 0.5 ? [a, 1 - sw * 2] : [b, (sw - 0.5) * 2];
  }
  return [(o.flag ?? def) as FK, 1];
};
/** a soldier column walking (pe = Persian, ot = Ottoman, so = Omani); dir 1 right, -1 left */
const column = (f: number, n: number, key: string, x0: number, y: number, sc: number, dir: 1 | -1, speed = 2.4, gun = true) => Array.from({ length: n }, (_, i) => {
  const wk = walk(f + i * 11, { dir, cps: 1 });
  return <Puppet key={key + i} look={look(key + i)} pose={{ ...EMO.determined, ...wk.pose }} x={x0 + dir * (i * -210 * sc) + f * speed * dir} y={y + (i % 2) * 24} s={sc} frame={f + i * 5} holdR={gun ? <Musket rot={-4} s={0.9} /> : undefined} />;
});

// ---------- R1. the river: Shatt al-Arab, side view, upriver to the right ----------
/** o: k; chain true|'break'|'drift'|'mend'; gx (chain x); rahmani 'charge'|'sail'|'moor'; rx; fleet n (dhows follow, through the gap after a break);
 *  gallivats n (Ka'b boats, 'sneak' at night); pboats n (Persian boats moored across); batteries true|'fire'; walls (Basra far right); camp (tents on far bank);
 *  ferry (boats carry soldiers across); sloops n ('fight' smoke | 'leave' sail off left); smoke; lanterns; who (on the near bank) */
export const River = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'night'] ?? 'night';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.4));
  const gx = o.gx ?? 300;
  const rs = o.rs ?? 0.75;
  // the charge: the bow (local +470) meets the chain line at gx at tE
  const chargeX = (t: number) => t < 0 ? gx - 470 * rs - 60 + t * 9 : gx - 470 * rs - 60 + Math.min(t, 50) * 4 + Math.max(0, t - 50) * 2.4;
  const rx = o.rahmani === 'charge' ? chargeX(f - tE) : o.rahmani === 'sail' ? (o.rx ?? -900) + f * 3.2 : (o.rx ?? -200);
  const brk = o.chain === 'break' ? clamp((f - tE) / 22) : o.chain === 'broken' ? 1 : o.chain === 'drift' ? clamp((f - tE - 20) / 20) : 0;
  const fire = o.batteries === 'fire' ? ((f - tE + 400) % 70) / 70 : 0;
  const vc: Cam = { x: o.cx ?? 0, y: o.cy ?? -330, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 };
  const shake = o.chain === 'break' && f - tE >= 0 && f - tE < 14 ? 6 : 0;
  return (
    <Scene cam={move(f, len, vc, o.v ?? 0)} shake={shake} vignette={nt ? 0.6 : 0.38}>
      <Sky k={k} horizon={-170} sun={nt ? null : [900, -650, 80]} moon={nt ? [-800, -820] : null} stars={nt} />
      <Clouds k={k} y={-940} n={4} speed={7} />
      {/* far bank: palms, Persian camp, Basra far off */}
      <L p={0.3}>
        <rect x={-3000} y={-200} width={6000} height={60} fill={nt ? '#2A2A3A' : '#A89A6A'} />
        {Array.from({ length: 16 }, (_, i) => <Palm key={i} x={-2600 + i * 340 + rnd(i) * 80} y={-170} s={0.45 + rnd(i * 2.2) * 0.2} seed={i} dark={nt ? '#1E1A2E' : undefined} />)}
        {o.walls && <g transform="translate(1500,-170) scale(0.35)"><BasraWall y={0} w={2400} f={f} flag={o.wflag ?? 'ot'} dark={nt ? 0.5 : 0} palms={false} /></g>}
        {o.camp && [-1700, -1350, -1000, -650].map((x, i) => <g key={'tc' + i}><Tent x={x} y={-150} s={0.3} seed={i} lit={nt ? 1 : 0} />{nt && <Glow x={x + 90} y={-160} r={150} color="#FFA040" o={0.35} />}</g>)}
      </L>
      <L p={0.45}><Sea k={k} y={-150} rows={5} gap={46} amp={4} speed={0.6} /></L>
      {o.batteries && <L p={0.5}><Battery x={gx - 250} y={-150} s={0.6} dir={-1} f={f} fire={fire} dark={nt ? 0.4 : 0} />{o.pboats !== undefined && <Battery x={gx + 750} y={-150} s={0.55} dir={-1} f={f} fire={fire > 0 ? (fire + 0.5) % 1 : 0} dark={nt ? 0.4 : 0} />}</L>}
      <L p={0.7}>
        {o.pboats && Array.from({ length: o.pboats }, (_, i) => <Gallivat key={'pb' + i} x={-900 + i * 560} y={-20 + (i % 2) * 30} s={0.42} f={f + i * 7} seed={i + 3} dark={nt ? 0.2 : 0} />)}
        {o.ferry && [0, 1, 2].map((i) => { const p = clamp((f + i * 30) / Math.max(40, len)); return <g key={'fr' + i} transform={`translate(${-900 + i * 650},${-120 + p * 260})`}><Gallivat x={0} y={0} s={0.3} f={f} seed={i} dark={nt ? 0.3 : 0} /></g>; })}
        {o.logs && [0, 1, 2].map((i) => { const lx = -1500 + ((f * 4 + i * 700) % 3000); return <Log key={'lg' + i} x={lx} y={-20 + i * 40} s={0.5} rot={Math.sin(f / 20 + i) * 6} />; })}
      </L>
      {o.chain && <L p={0.85}>{null}</L>}
      {false && <L p={0.85}><g transform={`translate(${gx + 120},430) rotate(-104)`}><Chain x0={0} x1={640} y={0} f={f} brk={brk} gap={300} s={0.9} /></g>
        {o.chain === 'drift' && <Log x={gx - 900 + Math.min(f, tE + 20) * 9} y={150} s={0.8} rot={Math.sin(f / 15) * 5} />}
        {o.chain === 'mend' && [0, 1].map((i) => <Puppet key={'mn' + i} look={look('pe' + (i + 2))} pose={act(f, 'pull', i, 0)} x={gx + 60 - i * 70} y={360 - i * 330} s={0.42} frame={f + i * 9} />)}
      </L>}
      <L p={1}>
        <Sea k={k} y={60} rows={3} gap={70} amp={7} speed={0.8} o={0.9} />
        {o.chain && <g transform={`translate(${gx + 130},470) rotate(-103)`}><Chain x0={0} x1={700} y={0} f={f} brk={brk} gap={330} s={1.9} light={nt} /></g>}
        {o.chain === 'drift' && <Log x={gx - 900 + Math.min(f, tE + 20) * 9} y={150} s={0.8} rot={Math.sin(f / 15) * 5} />}
        {o.chain === 'mend' && [0, 1].map((i) => <Puppet key={'mn' + i} look={look('pe' + (i + 2))} pose={act(f, 'pull', i, 0)} x={gx + 40 - i * 90} y={330 - i * 260} s={0.5 - i * 0.1} frame={f + i * 9} />)}
        {o.fleet && Array.from({ length: o.fleet }, (_, i) => { const behind = rx - 620 - i * 380; const x = o.rahmani ? behind + (brk > 0.5 ? 0 : 0) : (o.fx ?? -1200) + i * 420 + f * 3; return <Dhow key={'fd' + i} x={x} y={100 + (i % 3) * 50} s={0.46} f={f + i * 6} seed={i + 1} crew={2} />; })}
        {o.rahmani && <Ghanja x={rx} y={150} s={rs} f={f} lights={nt} charge={o.rahmani === 'charge' ? clamp((f - tE + 40) / 40) : 0} />}
        {o.rahmani === 'charge' && <Sparks x={gx + 10} y={110} t={f - tE} s={1.1} />}
        {o.gallivats && Array.from({ length: o.gallivats }, (_, i) => { const p = o.sneak ? 1300 - (f - Math.max(0, tE - 40)) * 4 - i * 380 : 900 - f * 2.2 - i * 380; return <Gallivat key={'gv' + i} x={p} y={190 + (i % 2) * 60} s={0.42} f={f + i * 5} seed={i} dir={-1} dark={nt ? 0.15 : 0} />; })}
        {o.sloops && Array.from({ length: o.sloops }, (_, i) => { const lv = o.sloops && o.leave ? clamp((f - tE) / Math.max(40, len - tE)) : 0; return <Sloop key={'sl' + i} x={(o.slx ?? 200) + i * 640 - lv * 1500} y={160 + i * 40} s={0.5} f={f + i * 8} seed={i + 1} dir={-1} dark={nt ? 0.4 : 0} />; })}
        {o.sloops && o.fight && <g opacity={0.45}><GunSmoke x0={-300} x1={900} y={0} f={f} t={clamp((f - tE) / 60)} /></g>}
      </L>
      {o.smoke && <L p={1.1}><g opacity={0.16}><GunSmoke x0={-1400} x1={1400} y={-60} f={f} t={0.6 + Math.sin(f / 40) * 0.1} /></g></L>}
      <L p={1.35} blur={2}>
        <path d="M-3000,420 Q-1500,380 0,410 Q1500,440 3000,400 L3000,1400 L-3000,1400 Z" fill={nt ? '#1E1A28' : '#7A6A3A'} />
        {[-2300, -1900, 1900, 2300].map((x, i) => <Palm key={'np' + i} x={x} y={430} s={0.95} seed={i + 9} dark={nt ? '#141020' : '#2A3A22'} />)}
        {o.lanterns && [-600, 700].map((x, i) => <g key={'ln' + i}><Lantern x={x} y={260} s={1.6} seed={i} /><Glow x={x} y={300} r={300} color="#FFC060" o={0.3} /></g>)}
      </L>
      <L p={1.2}>{cast(o, f, tE, 420, 0.95)}</L>
      {nt && <Wash color="#1a1440" o={0.24} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- R2. Basra's walls from outside ----------
/** o: k; flag 'ot'|'pe'|'om' or 'ot>pe' / 'pe>ot' (swap on cue); gate 'open'|'shut'|0..1; camp (tents ring); siege n (Persian soldiers waiting);
 *  wallCrowd n (people on the wall walk), cheer (they wave); sails (Omani sails arrive on the river in front, on cue); river (water strip in front);
 *  march 'in'|'out' (Persian column through the gate), rain, smoke (thin plumes from the city), who */
export const City = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const [flag, up] = swapFlag(o, f, tE, 'ot');
  const gate = o.gate === 'open' ? clamp((f - tE) / 30) : o.gate === 'shut' ? 1 - clamp((f - tE) / 24) : (o.gate ?? 0);
  const wy = -40;
  const sailP = o.sails ? clamp((f - tE + 20) / Math.max(40, len - tE)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -430, w: o.cw ?? 2500, h: (o.cw ?? 2500) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-300} sun={nt ? null : [-900, -720, 80]} moon={nt ? [800, -860] : null} stars={nt} />
      <Clouds k={k} y={-950} n={4} speed={6} />
      {o.smoke && <L p={0.4}>{[-900, 200, 1100].map((x, i) => <path key={i} d={`M${x},-420 C${x - 60 + Math.sin(f / 20 + i) * 30},-600 ${x + 80},-760 ${x + Math.sin(f / 25 + i) * 60},-950`} stroke="#8A8090" strokeWidth={60} fill="none" opacity={0.35} strokeLinecap="round" />)}</L>}
      <L p={0.55}>
        <BasraWall y={wy} w={4200} f={f} flag={flag} flagUp={up} gate={gate} dark={nt ? 0.45 : 0} />
        {(o.wallCrowd ?? 0) > 0 && Array.from({ length: o.wallCrowd }, (_, i) => <Puppet key={'wc' + i} look={look(i % 3 === 1 ? 'bw' + i : i % 4 === 0 ? 'ot' + i : 'ba' + i)} pose={o.cheer && f > tE ? act(f, 'cheer', i, 0) : act(f, i % 2 ? 'watch' : 'stand', i, 0)} x={-1500 + i * (3000 / Math.max(1, o.wallCrowd - 1))} y={wy - 380 + 10} s={0.36} frame={f + i * 6} />)}
      </L>
      <L p={0.8}>
        <Ground y={60} color={nt ? '#5A5060' : '#C8A86E'} lip={nt ? '#7A7080' : '#E8CC90'} />
        {o.camp && [-1700, -1150, 1150, 1700].map((x, i) => <g key={'t' + i}><Tent x={x} y={90} s={0.55} seed={i} lit={nt ? 1 : 0} /><Flag2 x={x + 160} y={90} h={260} f={f + i * 5} kind="pe" s={0.8} />{nt && <><Fire x={x + 260} y={140} s={0.7} f={f + i * 6} seed={i} /><Glow x={x + 260} y={100} r={300} color="#FFA040" o={0.35} /></>}</g>)}
      </L>
      {o.river && <L p={0.95}><Sea k={k} y={200} rows={3} gap={60} amp={6} speed={0.7} />{o.sails && <g>{[0, 1, 2, 3].map((i) => <Dhow key={'sd' + i} x={-2100 + sailP * 1500 + i * 420} y={260 + (i % 2) * 40} s={0.32} f={f + i * 5} seed={i} crew={2} />)}<Ghanja x={-1200 + sailP * 1600} y={300} s={0.42} f={f} /></g>}</L>}
      <L>
        {o.siege && Array.from({ length: o.siege }, (_, i) => <Puppet key={'sg' + i} look={look('pe' + i)} pose={act(f, i % 3 === 0 ? 'point' : 'guard', i, tE)} x={-1500 + i * (3000 / Math.max(1, o.siege - 1))} y={260 + (i % 2) * 60} s={0.85} frame={f + i * 5} holdR={<Musket rot={-4} s={0.9} />} />)}
        {o.march === 'in' && column(Math.max(0, f - tE + 40), 6, 'pe', -1900, 220, 0.8, 1, 4.2)}
        {o.march === 'out' && column(f, 6, 'pe', 0, 220, 0.8, -1, 4.2)}
        {cast(o, f, tE, 250, 0.95)}
      </L>
      {o.rain && <><Rain amount={0.8} /><Wash color="#2a3450" o={0.18} /></>}
      {nt && <Wash color="#1a1440" o={0.24} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- R3. a Basra street inside the walls ----------
/** o: k; shut (doors closed, one lamp), market (a stall with loaves; price on cue), crowd n, queue n (people wait at the stall), lit, rain, empty, who */
export const Street = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const wc = nt ? '#7A6458' : '#E0C28E', sd = nt ? '#5A4A44' : '#C49E66';
  const houses = [-1800, -1050, -300, 450, 1200, 1950];
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -440, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={k} horizon={-700} sun={null} moon={nt ? [700, -900] : null} stars={nt} />
      <L p={0.6}>
        {houses.map((x, i) => { const h = 760 + (i % 3) * 90; return (
          <g key={i}>
            <rect x={x - 360} y={40 - h} width={720} height={h} fill={i % 2 ? wc : sd} stroke={LN} strokeWidth={5} />
            <rect x={x - 360} y={40 - h - 30} width={720} height={30} fill={sd} stroke={LN} strokeWidth={4} />
            {/* the wooden shanasheel (closed balcony) */}
            <rect x={x - 220} y={40 - h + 120} width={440} height={240} fill="#6A3E22" stroke={LN} strokeWidth={5} />
            {Array.from({ length: 7 }, (_, j) => <rect key={j} x={x - 200 + j * 60} y={40 - h + 140} width={40} height={200} fill={nt && o.lit && i === 2 ? '#FFD07A' : '#3A2418'} />)}
            <path d={`M${x - 120},40 L${x - 120},-220 Q${x},-320 ${x + 120},-220 L${x + 120},40 Z`} fill={o.shut ? '#6A3E22' : '#2A1A20'} stroke={LN} strokeWidth={5} />
            {o.shut && <path d={`M${x},40 L${x},-280`} stroke={LN} strokeWidth={4} />}
          </g>); })}
        {o.lit && <><Lantern x={-300} y={-380} s={1.3} /><Glow x={-300} y={-340} r={420} color="#FFC060" o={0.35} /></>}
      </L>
      <L p={0.85}><Ground y={40} color={nt ? '#5A4A50' : '#C89A68'} lip={nt ? '#7A6A70' : '#E8C08A'} />
        {o.market && <g transform="translate(500,40)">
          <rect x={-320} y={-200} width={640} height={200} fill="#8A5A34" stroke={LN} strokeWidth={5} />
          <path d="M-380,-420 L380,-420 L340,-340 L-340,-340 Z" fill="#B8202E" stroke={LN} strokeWidth={5} />
          {[-360, 340].map((px, i) => <rect key={i} x={px} y={-420} width={20} height={420} fill="#5A3A2A" />)}
          {Array.from({ length: Math.max(1, Math.round((o.loaves ?? 5) * (o.fewer ? 1 - clamp((f - tE) / 40) * 0.7 : 1))) }, (_, i) => <ellipse key={i} cx={-220 + i * 110} cy={-220} rx={50} ry={26} fill="#D8A050" stroke={LN} strokeWidth={4} />)}
          {o.price && <g transform={`translate(240,-300) rotate(${-6 + Math.sin(f / 10) * 3}) scale(${E.back(clamp((f - tE) / 12))})`}><rect x={-110} y={-50} width={220} height={100} rx={10} fill="#FFF4DC" stroke={LN} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={62} fill="#B8202E">{o.price}</text></g>}
        </g>}
      </L>
      <L>
        {o.crowd && crowd(f, o.crowd, o.crx ?? -1200, 170, 240, ['ba1', 'bw0', 'kid', 'ba3', 'bw2', 'ba5'], o.sit !== false)}
        {o.queue && Array.from({ length: o.queue }, (_, i) => <Puppet key={'q' + i} look={look(i % 2 ? 'bw' + i : 'ba' + i)} pose={act(f, i === 0 ? 'talk' : 'watch', i, 0)} x={120 - i * 210} y={170} s={0.85} frame={f + i * 6} />)}
        {cast(o, f, tE, 170)}
      </L>
      {o.rain && <><Rain amount={0.8} /><Wash color="#2a3450" o={0.2} /></>}
      {nt && <Wash color="#1a1440" o={0.22} />}
      <Motes o={0.3} n={10} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- R4. a quay: Basra or Muscat ----------
/** o: k; place 'basra'|'muscat'|'bushehr'; dhows n; ghanja (moored big ship); loading (porters carry sacks on board); sacks; factory (the English house with its flag);
 *  sloops n; crowd n; who */
export const Quay = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const place = o.place ?? 'basra';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.36}>
      <Sky k={k} horizon={-160} sun={nt ? null : [700, -700, 80]} moon={nt ? [700, -800] : null} stars={nt} />
      <Clouds k={k} y={-930} n={4} speed={8} />
      <L p={0.35}>
        {place === 'muscat' && <><Rocks y={-150} h={620} color={k === 'dusk' ? '#8A5A4A' : '#A86B45'} seed={5} /><Fort x={-900} y={-380} s={0.5} f={f} flag="om" /><Fort x={900} y={-420} s={0.5} f={f + 9} flag="om" /></>}
        {place === 'basra' && Array.from({ length: 14 }, (_, i) => <Palm key={i} x={-2400 + i * 360} y={-150} s={0.55 + rnd(i) * 0.2} seed={i} dark={nt ? '#1E1A2E' : undefined} />)}
        {place === 'bushehr' && <><rect x={-3000} y={-200} width={6000} height={60} fill="#C9A26A" />{[-600, -300, 0, 300].map((x, i) => <rect key={i} x={x} y={-330} width={220} height={140} fill="#E0C28E" stroke={LN} strokeWidth={4} />)}<Flag2 x={500} y={-200} h={260} f={f} kind="pe" s={0.7} /></>}
      </L>
      <L p={0.5}><Sea k={k} y={-150} rows={4} gap={46} amp={5} />
        {o.far && Array.from({ length: o.far }, (_, i) => <Dhow key={'fa' + i} x={-1400 + i * 300 + f * 1.6} y={-150 + (i % 3) * 16} s={0.16} f={f} seed={i + 4} crew={1} />)}
        {o.farGhanja && <Ghanja x={-500 + f * 1.6} y={-120} s={0.2} f={f} />}
      </L>
      <L p={0.75}>
        {o.dhows && Array.from({ length: o.dhows }, (_, i) => <Dhow key={'d' + i} x={-1500 + i * 620} y={20 + (i % 2) * 30} s={0.45} f={f + i * 5} seed={i} crew={o.loading ? 1 : 2} dir={i % 2 ? -1 : 1} />)}
        {o.ghanja && <Ghanja x={o.gx ?? 600} y={60} s={0.6} f={f} />}
        {o.sloops && Array.from({ length: o.sloops }, (_, i) => <Sloop key={'s' + i} x={700 + i * 600} y={40} s={0.5} f={f + i * 7} seed={i + 1} dir={-1} />)}
      </L>
      <L p={0.92}>
        <rect x={-3000} y={140} width={6000} height={1200} fill={place === 'muscat' ? '#B89A70' : '#9C7A50'} stroke={LN} strokeWidth={6} />
        <rect x={-3000} y={140} width={6000} height={26} fill={place === 'muscat' ? '#D8BA8A' : '#BE9C6A'} />
        {o.factory && <g transform="translate(-1500,140)"><rect x={-360} y={-520} width={720} height={520} fill="#E8DCC4" stroke={LN} strokeWidth={6} />{[-220, 0, 220].map((x, i) => <rect key={i} x={x - 60} y={-420} width={120} height={160} fill="#3A4A6A" stroke={LN} strokeWidth={4} />)}<rect x={-80} y={-200} width={160} height={200} fill="#5A3A2A" stroke={LN} strokeWidth={4} /><Flag2 x={300} y={-520} h={300} f={f} kind="en" s={0.9} /></g>}
        {(o.sacks ?? 0) > 0 && Array.from({ length: o.sacks }, (_, i) => <Sack key={'sk' + i} x={-300 + i * 120 + (i % 2) * 30} y={200 + (i % 2) * 20} s={0.9} c={i % 3 ? '#C9A26A' : '#8A5A34'} />)}
      </L>
      <L>
        {o.loading && Array.from({ length: 4 }, (_, i) => { const wk = walk(f + i * 13, { dir: 1, cps: 1 }); const x = -1400 + ((f * 3 + i * 420) % 1800); return <g key={'ld' + i}><Puppet look={look('ba' + i)} pose={{ ...EMO.determined, ...wk.pose, lhx: -30, lhy: -440, rhx: 40, rhy: -440 }} x={x} y={260} s={0.85} frame={f + i * 5} /><Sack x={x} y={-150 + 260 - 300} s={0.7} /></g>; })}
        {o.crowd && crowd(f, o.crowd, o.crx ?? -1000, 260, 260, ['ba0', 'bw1', 'ba2', 'kid', 'ba4'], false)}
        {cast(o, f, tE, 270)}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={520} rows={2} gap={80} amp={10} /></L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- R5. courts: Shiraz garden, Istanbul hall, Baghdad hall ----------
/** o: kind 'shiraz'|'istanbul'|'baghdad'|'factory'; who; flag; pool; lamp */
export const Court = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const kind = o.kind ?? 'shiraz';
  const wallC = kind === 'shiraz' ? '#E8D8B8' : kind === 'istanbul' ? '#EDE3D0' : kind === 'factory' ? '#F2EADA' : '#E2C89A';
  const tile = kind === 'shiraz' ? '#2E7D8A' : kind === 'istanbul' ? '#2E4A8A' : '#8E2638';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 1950, h: (o.cw ?? 1950) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}>
        <Wall color={wallC} stripe={mixStripe(wallC)} floorY={60} wain={kind === 'factory' ? '#5A4A3A' : '#7A4A2A'} />
        {kind !== 'factory' && [-760, 0, 760].map((x, i) => (
          <g key={i}>
            <path d={`M${x - 220},-80 L${x - 220},-640 Q${x},-900 ${x + 220},-640 L${x + 220},-80 Z`} fill={kind === 'shiraz' ? '#BFE6D8' : '#BFDDF2'} stroke={LN} strokeWidth={6} />
            <path d={`M${x - 220},-640 Q${x},-900 ${x + 220},-640`} stroke={tile} strokeWidth={22} fill="none" />
            {kind === 'shiraz' && <><path d={`M${x},-120 q-40,-180 0,-420 q40,240 0,420 Z`} fill="#2F6B4A" stroke={LN} strokeWidth={4} transform={`rotate(${Math.sin(f / 30 + i) * 1.5} ${x} -120)`} /></>}
            {kind === 'istanbul' && i === 1 && <><path d={`M${x - 150},-160 Q${x},-460 ${x + 150},-160 Z`} fill="#8A9AAA" stroke={LN} strokeWidth={4} /><rect x={x - 200} y={-500} width={18} height={340} fill="#AAB4BE" stroke={LN} strokeWidth={3} /><rect x={x + 182} y={-500} width={18} height={340} fill="#AAB4BE" stroke={LN} strokeWidth={3} /></>}
            {kind === 'baghdad' && <Palm x={x} y={-100} s={0.5} seed={i} />}
          </g>))}
        {kind === 'factory' && <><rect x={-260} y={-760} width={520} height={360} fill="#C9A24A" stroke={LN} strokeWidth={6} /><rect x={-230} y={-730} width={460} height={300} fill="#5A6A80" /><Sloop x={0} y={-500} s={0.22} f={f} seed={2} /></>}
        {o.flag && <Flag2 x={-1150} y={-280} h={360} f={f} kind={o.flag} />}
      </L>
      <L>
        <rect x={-2400} y={60} width={4800} height={1200} fill={kind === 'factory' ? '#6A4A36' : '#8E3A2E'} />
        {kind !== 'factory' && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2400,${100 + i * 70} L2400,${100 + i * 70}`} stroke={i % 2 ? '#C9A24A' : '#5A1E2E'} strokeWidth={10} />)}
        {kind === 'factory' && <rect x={-700} y={-60} width={1400} height={100} fill="#5A3A22" stroke={LN} strokeWidth={6} />}
        {o.pool && <ellipse cx={0} cy={160} rx={520} ry={70} fill="#7FC3D4" stroke={LN} strokeWidth={5} />}
        {o.chest && <CoinChest x={o.chestX ?? 500} y={40} s={0.8} f={f} open={clamp((f - tE) / 20)} />}
        {cast(o, f, tE)}
      </L>
      <L p={1.3}><Lantern x={-850} y={-120} s={1.4} /><Lantern x={860} y={-100} s={1.3} seed={3} /></L>
      {words(o, at)}
    </Scene>
  );
};
const mixStripe = (c: string) => c === '#F2EADA' ? '#E2D6C0' : '#D8C8A6';

// ---------- R6. the Gulf map ----------
/** o: focus (all|north|south|persia|route), zoom, pins [], routes {fleet|army|rivers|ot|trade: 'draw'|n}, persia ('grow' on cue | n), stop (red X on cue) */
export const GMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = GMAPF[o.focus ?? 'all'] ?? [0, 0];
  const zoom = o.zoom ?? 4600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const persia = o.persia === 'grow' ? clamp((f - tE) / 40) : (o.persia ?? 0);
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} ts={zoom / 2600} pins={pins} routes={routes} persia={persia} stop={o.stop ? clamp((f - at(tw(o.n, o.stop, 0.7))) / 12) : 0} /></L>
      {o.fleetIcon && (() => { const p = clamp((f - tE) / Math.max(20, len * 0.7)); const x = 1520 + (-1270 - 1520) * p, y = 560 + (-600 - 560) * p; return <L><Dhow x={x} y={y} s={0.25} f={f} crew={0} dir={-1} /></L>; })()}
      {words(o, at)}
    </Scene>
  );
};

// ---------- R7. objects close up ----------
/** o: kind 'book'|'kaftan'|'chest'|'key'|'sacks'|'chainlinks'|'letter2'; rev on cue */
export const Obj = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'book';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'book' && <Book x={0} y={-60} s={1.05} f={f} hi={o.hi === false ? 0.2 : rev} />}
        {kind === 'kaftan' && <Kaftan x={0} y={60} s={1.6} unfold={0.4 + rev * 0.6} />}
        {kind === 'chest' && <CoinChest x={0} y={40} s={2} f={f} open={rev} />}
        {kind === 'key' && <g transform={`rotate(${Math.sin(f / 20) * 4} 0 -300)`}><Key x={-150} y={-300} s={2} rot={-8} /></g>}
        {kind === 'sacks' && [0, 1, 2].map((i) => <Sack key={i} x={-400 + i * 400} y={40} s={2} empty={o.empty ? rev * (0.6 + i * 0.15) : 0} />)}
        {kind === 'chainlinks' && <g transform="translate(-900,-300)"><Chain x0={0} x1={1800} y={0} f={f} brk={o.snap ? rev : 0} gap={900} s={2.2} /></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- R8. title card ----------
export const BTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#141022" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.45}><Ghanja x={-150} y={420} s={0.8} f={f} dark={0.55} /><g transform="translate(-200,250)"><Chain x0={0} x1={1400} y={0} f={f} brk={o.broken ? 1 : 0} gap={150} s={1} /></g></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'الرحماني'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'ER-RAHMANI · BASRA 1775'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- R9. on the deck of the Rahmani (Omani crew) ----------
/** o: k; who; chainAhead (the chain and floats ahead on the water); lanterns; haul (sailors pull ropes) */
export const ODeck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'night'] ?? 'night';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const tilt = Math.sin(f / 31) * 1.2 + (o.lean ? -2 : 0);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 }, o.v ?? 0)} vignette={0.55}>
      <Sky k={k} horizon={-60} stars={nt} moon={nt ? [700, -820] : null} sun={nt ? null : [-600, -700, 70]} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} />
        {Array.from({ length: 10 }, (_, i) => <Palm key={i} x={-1800 + i * 400} y={-70} s={0.35} seed={i} dark={nt ? '#1E1A2E' : undefined} />)}
        {o.chainAhead && <g transform="translate(-200,-40)"><Chain x0={-900} x1={900} y={0} f={f} s={0.5} /></g>}
        {o.banksFire && [-700, 800].map((x, i) => { const ff = ((f + i * 35) % 70) / 70; return <Battery key={i} x={x} y={-70} s={0.25} f={f} fire={ff} dark={0.4} dir={i ? -1 : 1} />; })}
      </L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          <rect x={-140} y={-1400} width={40} height={1250} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
          <path d={`M-900,-300 L-60,-1380 Q${300 + Math.sin(f / 9) * 30},-800 200,-220 Z`} fill={nt ? '#B8AE98' : '#F6EBD2'} stroke={LN} strokeWidth={5} />
          <path d="M-900,-300 L-60,-1380" stroke="#5A3A2A" strokeWidth={12} />
          <path d="M-900,-200 L-120,-1350 M700,-200 L-100,-1350" stroke="#3A2A22" strokeWidth={5} />
        </g>
        <rect x={-2000} y={-200} width={4000} height={1200} fill="#8C6040" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2000,${-200 + i * 40} L2000,${-200 + i * 40}`} stroke="#6A4430" strokeWidth={4} />)}
        <g transform="translate(900,-380)"><Flag2 x={0} y={0} h={300} f={f} kind="om" /></g>
        {o.lanterns && [-700, 500].map((x, i) => <g key={i}><Lantern x={x} y={-320} s={1.3} seed={i} /><Glow x={x} y={-280} r={360} color="#FFC060" o={0.35} /></g>)}
      </L>
      <L>{cast(o, f, tE)}</L>
      <L p={1.3}><rect x={-2200} y={260} width={4400} height={40} fill="#3A2A26" stroke={LN} strokeWidth={4} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2200 + i * 210} y={290} width={30} height={300} fill="#3A2A26" stroke={LN} strokeWidth={3} />)}<rect x={-2200} y={292} width={4400} height={18} fill="#C8102E" /></L>
      {nt && <Wash color="#1a1440" o={0.26} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- R10. the road (to Shiraz, back to Basra) ----------
/** o: k; who (walk along), riders (a small escort), dir */
export const Road = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'dusk'] ?? 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 1)} vignette={0.45}>
      <Sky k={k} horizon={-200} sun={dark(k) ? null : [800, -500, 90]} stars={dark(k)} />
      <Clouds k={k} y={-900} n={4} speed={6} />
      <L p={0.3}><Rocks y={-200} h={300} color={k === 'dusk' ? '#8A6A6A' : '#B8946A'} seed={6} /></L>
      <L p={0.7}><Ground y={-40} color={k === 'dusk' ? '#B88A60' : '#D8B880'} lip="#E8C890" /><path d="M-3000,120 Q0,40 3000,120" stroke="#C8A070" strokeWidth={90} fill="none" /></L>
      <L>{o.guards && column(f, 2, 'pe', o.gx ?? -500, 130, 0.9, 1, 2.2)}{cast(o, f, tE, 120)}</L>
      {words(o, at)}
    </Scene>
  );
};
