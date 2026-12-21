// Gwadar 1958: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every figure acts,
// boats bob, flags wave, smoke and water move. Events land on a cue word (o.w, or per item).
// Shore (the Gwadar beach and fort, flags that lower and rise), GMap (the regional map), Sail (dhows or a steamer at sea),
// Court (the Khan's hall at Kalat, a British office, the telegraph office, a Karachi office, the radio studio, a home and a
// tea stall with a radio, the wali's room at night), Mount (riders on the mountain road to Kalat), Cliff (the surveyor on
// the headland), Deal (the 1958 agreement and its clauses), GTitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky } from '../engine/nature';
import { Lantern, Wall, Window } from '../engine/sets';
import { ARAB } from '../engine/text';
import { Dhow, LN, Letter, Rocks } from './gulfkit';
import { Arish, Smoke } from './duwkit';
import { MudHouse, Sheet } from './bbkit';
import { Rider } from './qkit';
import { lk } from './sukit';
import { who } from './sushots';
import { O, SK, dark, move, tw, words } from './shots';
import { Boat, Cranes, GFort, GMapArt, Headland, Level, Mic, Net, PFlag, Poles, Radio, Steamer, gll } from './gwkit';

const camB = (o: O, y = -400, w = 2200): Cam => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const prog = (f: number, t: number, d: number) => clamp((f - t) / Math.max(10, d));
/** a row of Baloch fishermen/women: n figures from x0 */
const folk = (f: number, n: number, x0: number, y: number, gap: number, sc: number, mode: string, tE: number, seed = 0) => Array.from({ length: n }, (_, i) => {
  const k = (i + seed) % 5; const key = k === 2 ? 'bw' + (i + seed) : k === 4 ? 'bk' + (i + seed) : 'bl' + (i + seed);
  const a = mode === 'mix' ? ['watch', 'listen', 'nod', 'watch', 'stand'][(i + seed) % 5] : mode;
  return <g key={'fk' + i}>{who([[key, a, x0 + i * gap + Math.sin(i * 7) * 25, y + (i % 2) * 30, sc]], f + i * 7, tE)}</g>;
});

// ---------- 1. Shore: the Gwadar beach with the fort ----------
/** o: k, fort {x, s} | false, om ('up'|'lower'|'down'|number), pk ('none'|'raise'|'up'), lowerW (cue for lowering), raiseW,
 *  head (headland behind), huts, boats (n beached), afloat (n boats at sea), net (fishermen pull a net), folk (n onlookers),
 *  fmode, steamer ('far'|'anchor'), poles ('stand'|'raise'), cranes, who, dhows (sail off), night */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k) || !!o.night;
  const tE = at(tw(o.n, o.w, 0.3));
  const tl = o.lowerW ? at(tw(o.n, o.lowerW, 0.2)) : tE;
  const tr = o.raiseW ? at(tw(o.n, o.raiseW, 0.3)) : tE;
  const om = o.om === 'lower' ? 1 - E.inOut(prog(f, tl - 6, len * 0.75)) : o.om === 'down' ? null : typeof o.om === 'number' ? o.om : o.om === 'none' ? null : 1;
  const pk = o.pk === 'raise' ? E.inOut(prog(f, tr, len * 0.7)) : o.pk === 'up' ? 1 : null;
  const fx = o.fort?.x ?? 650, fs = o.fort?.s ?? 0.62;
  return (
    <Scene cam={move(f, len, camB(o), o.v ?? 0)} vignette={nt ? 0.62 : 0.38}>
      <Sky k={nt ? 'night' : k} horizon={-150} sun={nt ? null : [o.sunX ?? -800, -660, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={nt ? 'night' : k} y={-940} n={4} speed={8} />
      <L p={0.25}>{o.head !== false && <Headland x={o.headX ?? -300} y={-150} s={o.headS ?? 0.9} dark={nt ? 0.5 : k === 'dusk' ? 0.2 : 0} />}</L>
      <L p={0.5}>
        <Sea k={nt ? 'night' : k} y={-150} rows={4} gap={44} amp={5} />
        {o.steamer && <Steamer x={(o.stx ?? 1300) + (o.steamer === 'far' ? -f * 1.2 : 0)} y={o.steamer === 'far' ? -120 : -60} s={o.steamer === 'far' ? 0.28 : 0.5} f={f} dark={nt ? 0.4 : 0} />}
        {Array.from({ length: o.afloat ?? 0 }, (_, i) => <Boat key={'af' + i} x={-1400 + i * 520 + (o.dhows ? f * 2 : 0)} y={-90} s={0.3} f={f} seed={i + 4} float />)}
        {o.dhows && [0, 1].map((i) => <Dhow key={'dh' + i} x={-600 + i * 700 + f * 2.4} y={-110} s={0.32} f={f} seed={i + 2} crew={2} />)}
      </L>
      <L p={0.8}>
        {o.cranes && <Cranes x={o.crx ?? 300} y={-40} s={0.55} f={f} />}
        {o.huts !== false && <>{[-2000, -1550, -1100].map((x, i) => <MudHouse key={'mh' + i} x={x} y={10} s={0.7} seed={i + 3} lit={nt ? 1 : 0} dark={nt ? 0.4 : 0} />)}<Arish x={-700} y={10} s={0.75} seed={4} lit={nt ? 1 : 0} /><Palm x={-1800} y={10} s={0.9} seed={2} /></>}
        {o.fort !== false && <GFort x={fx} y={30} s={fs} f={f} om={om} pk={pk} dark={nt ? 0.45 : 0} />}
        {o.poles && <Poles x0={-2200} x1={2200} y={30} n={6} h={460} f={f} up={o.poles === 'raise' ? prog(f, tE - 10, len * 0.7) : 1} wire={o.poles === 'raise' ? prog(f, tE + 10, len * 0.8) : 1} />}
      </L>
      <L>
        <rect x={-3200} y={40} width={6400} height={1400} fill={nt ? '#6A5A6A' : k === 'dusk' ? '#C89868' : '#E2C48E'} />
        <path d="M-3200,40 L3200,40" stroke={nt ? '#8A7A8A' : '#F2DCA8'} strokeWidth={10} />
        {Array.from({ length: o.boats ?? 2 }, (_, i) => <Boat key={'bt' + i} x={(o.bx ?? -900) + i * 640} y={150 + (i % 2) * 40} s={0.55} f={f} seed={i + 1} dir={i % 2 ? -1 : 1} />)}
        {o.net && <><Net x0={-260} x1={420} y={-10} f={f} t={prog(f, tE, len)} />{who([['bl1', 'pull', -360, 190, 0.9], ['bl3', 'pull', 520, 190, 0.9], ['bk0', 'watch', 120, 260, 0.9]], f, tE)}</>}
        {(o.folk ?? 0) > 0 && folk(f, o.folk, o.folkX ?? -1300, 200, o.folkGap ?? 200, 0.85, o.fmode ?? 'mix', tE)}
        {who(o.who, f, tE, 210, 0.95, o.dirX, o.maxWalk)}
      </L>
      {nt && <Wash color="#1a1440" o={0.28} />}
      {k === 'dusk' && <Wash color="#C8642E" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. GMap: the regional map ----------
const MF: Record<string, [number, number]> = { all: [120, 120], gulf: [-400, 380], gwadar: [165, 176], gwadarx: [178, 196], kalat: [800, -300], coast: [500, 200], pak: [900, -100] };
/** o: focus, zoom, pins [], routes {k: 'draw'|n}, boat [route, 'go'|n], pk ('fill'|n), red ('on'|n), hammer, kalatLand */
export const GMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = MF[o.focus ?? 'all'] ?? MF.all;
  const z = o.zoom ?? 3400;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10 + 6) / 12)); });
  const pv = (v: any, d = 0.7) => (v === 'draw' || v === 'fill' || v === 'on' ? clamp((f - tE) / Math.max(20, len * d)) : (v ?? 0) as number);
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = pv(v); });
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GMapArt f={f} pins={pins} routes={routes} pk={pv(o.pk, 0.5)} red={o.red === 'on' ? E.back(clamp((f - tE) / 14)) : (o.red ?? 0)} hammer={o.hammer ? clamp((f - tE) / 20) : 0} boat={o.boat ? [o.boat[0], o.boat[1] === 'go' ? pv('draw', 0.8) : o.boat[1]] : undefined} kalatLand={pv(o.kalatLand, 0.5)} labels={o.labels ?? true} dimNorth={o.dim ?? 0} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. Sail: at sea ----------
/** o: k, dhows (n, default 1), who aboard (first dhow carries o.boss), steamer, coast ('makran'|'muscat'|'none'), dir, gulls */
export const Sail = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'dusk'] ?? 'dusk';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const dir = o.dir ?? 1;
  const sx = (o.sx ?? -200) + f * 2.2 * dir;
  return (
    <Scene cam={move(f, len, camB(o, -380, o.cw ?? 2300), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-120} sun={nt ? null : [o.sunX ?? 700, -560, 90]} moon={nt ? [-600, -780] : null} stars={nt} />
      <Clouds k={k} y={-900} n={4} speed={8} />
      <L p={0.3}>
        {o.coast === 'makran' && <Headland x={900} y={-120} s={0.6} dark={nt ? 0.5 : 0.1} />}
        {o.coast === 'muscat' && <Rocks y={-120} h={360} color="#A86B45" seed={5} />}
      </L>
      <L p={0.45}><Sea k={k} y={-120} rows={5} gap={46} amp={6} /></L>
      <L p={0.8}>
        {Array.from({ length: o.dhows ?? 1 }, (_, i) => <Dhow key={i} x={sx - i * 620} y={20 + i * 30} s={i ? 0.6 : 0.85} f={f} seed={i + 1} dir={dir} crew={i ? 2 : 3} />)}
        {o.boss && who([[o.boss, o.bact ?? 'watch', sx + 60 * dir, -40, 0.55]], f, tE)}
        {o.steamer && <Steamer x={(o.stx ?? 600) - f * 1.5} y={10} s={0.7} f={f} />}
      </L>
      <L p={1.3}><Sea k={k} y={230} rows={3} gap={90} amp={10} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. Court: rooms ----------
/** o: kind 'kalat'|'brit'|'tele'|'karachi'|'radio'|'home'|'cafe'|'wali', who, letters (pile grows), key (telegraph sparks),
 *  radio (a radio on the table), map (wall map of the coast), onair, scroll (two seals that do not meet), lamp */
export const Court = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const kind = o.kind ?? 'kalat';
  const rev = clamp((f - tE) / 30);
  const floor = { kalat: '#7A3A2E', brit: '#6A4A36', tele: '#5A4A3A', karachi: '#8A7A6A', radio: '#5A4A3A', home: '#9A7A5A', cafe: '#B8986A', wali: '#5A3A2A' }[kind as string] ?? '#6A4A36';
  const night = kind === 'wali';
  const cb = o;
  return (
    <Scene cam={move(f, len, camB(cb, -420 + Math.max(0, 1800 - (cb.cw ?? 1900)) * 0.55, 1900), o.v ?? 0)} vignette={night ? 0.7 : 0.5}>
      <L p={0.5}>
        {kind === 'kalat' && <><Wall color="#C9A880" stripe="#B8946A" floorY={60} wain="#6A3A2A" />{[-700, 0, 700].map((x, i) => <g key={i}><path d={`M${x - 200},-120 L${x - 200},-640 Q${x},-860 ${x + 200},-640 L${x + 200},-120 Z`} fill="#BFD8E8" stroke={LN} strokeWidth={6} /><g transform={`translate(${x},-130)`}><path d={`M-200,0 L-120,-180 L-60,-110 L20,-260 L120,-120 L200,0 Z`} fill="#8A7A8A" stroke={LN} strokeWidth={4} /><path d="M20,-260 L60,-200 L-10,-190 Z" fill="#F4F0E6" /></g></g>)}{[-350, 350].map((x, i) => <Lantern key={i} x={x} y={-760} s={1.3} swing={8} seed={i} />)}<Glow x={0} y={-500} r={900} color="#FFD98A" o={0.2} /></>}
        {kind === 'brit' && <><Wall color="#E8DCC0" stripe="#D8C8A6" floorY={60} wain="#5A3A2A" /><Window x={-650} y={-600} w={360} h={460} curtain="#2B3A67"><rect x={-830} y={-830} width={360} height={460} fill="#BFE6F2" /></Window><rect x={300} y={-800} width={520} height={360} fill="#E8D8B0" stroke="#7A4B2A" strokeWidth={16} /><g transform="translate(560,-620) scale(0.16)"><path d="M-1500,600 L-600,0 L800,-200 L1500,600 Z" fill="#C9A06A" /></g><text x={560} y={-480} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={40} fill="#5A3A22">MEKRAN COAST</text></>}
        {kind === 'tele' && <><Wall color="#D8C8A8" stripe="#C8B898" floorY={60} wain="#4A3A2A" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-1400,${-900 + i * 30} L1400,${-880 + i * 30}`} stroke="#2A2230" strokeWidth={4} />)}<rect x={500} y={-760} width={300} height={300} fill="#F2E6C8" stroke={LN} strokeWidth={5} /><circle cx={650} cy={-610} r={110} fill="#F4F0E6" stroke={LN} strokeWidth={5} /><path d={`M650,-610 L${650 + Math.cos(f / 20) * 80},${-610 + Math.sin(f / 20) * 80}`} stroke={LN} strokeWidth={6} /><Lantern x={-400} y={-720} s={1.3} swing={6} /><Glow x={-400} y={-600} r={700} color="#FFD98A" o={0.3} /></>}
        {kind === 'karachi' && <><Wall color="#E8E2D0" stripe="#D8D0BC" floorY={60} wain="#6A5A4A" /><Window x={-700} y={-600} w={380} h={460} curtain="#2F6B55"><rect x={-890} y={-830} width={380} height={460} fill="#BFE6F2" /></Window><g transform={`translate(200,-900) rotate(${f * 12})`}>{[0, 1, 2].map((i) => <rect key={i} x={-12} y={0} width={24} height={220} rx={10} fill="#5A4A3A" transform={`rotate(${i * 120})`} />)}</g><circle cx={200} cy={-900} r={30} fill="#3A3A44" /><rect x={420} y={-780} width={560} height={380} fill="#BFD8E8" stroke="#5A4A3A" strokeWidth={14} /><g transform="translate(700,-590) scale(0.18)"><path d="M-1500,-200 L-1500,800 L1500,800 L1500,-1100 Z" fill="#2E8A4A" opacity={0.8} /><circle cx={-300} cy={300} r={60} fill="#C8102E" /></g></>}
        {kind === 'radio' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#6A4A30" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-1800 + i * 300} y={-1300} width={280} height={1360} fill={i % 2 ? '#7A5A3A' : '#6A4A30'} stroke="#4A3020" strokeWidth={4} />)}<g transform="translate(500,-690)"><rect x={-200} y={-60} width={400} height={120} rx={14} fill={(f % 40) < 30 ? '#D8202E' : '#8A1A22'} stroke={LN} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={60} fill="#FFF4DC">ON AIR</text></g><Glow x={500} y={-690} r={300} color="#FF4A3A" o={0.25} /><text x={-600} y={-680} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={54} fill="#E8D8B0" opacity={0.8}>RADIO PAKISTAN</text></>}
        {kind === 'home' && <><Wall color="#E8D8B8" stripe="#D8C4A0" floorY={60} wain="#7A5A3A" /><Window x={-650} y={-600} w={360} h={460} curtain="#B5473C"><rect x={-830} y={-830} width={360} height={460} fill="#F2C88A" /></Window>{[300, 700].map((x, i) => <rect key={i} x={x} y={-760} width={220} height={170} fill={['#8A6A4A', '#5A6A7A'][i]} stroke="#C9A24A" strokeWidth={10} />)}</>}
        {kind === 'cafe' && <><Wall color="#D8C49A" stripe="#C8B08A" floorY={60} wain="#6A4A2A" /><path d="M-1600,-900 L1600,-900 L1500,-760 L-1500,-760 Z" fill="#B5473C" stroke={LN} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-1500 + i * 400},-760 l200,0 l-100,60 Z`} fill="#F4F0E6" stroke={LN} strokeWidth={3} />)}{[-900, -700].map((x, i) => <g key={i} transform={`translate(${x},-300)`}><path d="M-60,0 L-50,-120 L50,-120 L60,0 Z" fill="#C9A24A" stroke={LN} strokeWidth={4} /></g>)}<Smoke x={-800} y={-440} f={f} len={300} o={0.4} /></>}
        {kind === 'wali' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3A2A30" /><path d="M-300,-120 L-300,-620 Q0,-800 300,-620 L300,-120 Z" fill="#1A1A3A" stroke={LN} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-220 + rnd(i) * 440} cy={-650 + rnd(i + 3) * 450} r={4 + (Math.sin(f / 6 + i) + 1) * 2} fill="#FFF6D0" />)}<Lantern x={600} y={-620} s={1.5} swing={5} /><Glow x={600} y={-520} r={800} color="#FFC870" o={0.35} /></>}
      </L>
      <L>
        <rect x={-2400} y={60} width={4800} height={1200} fill={floor} />
        {kind === 'kalat' && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2400,${100 + i * 70} L2400,${100 + i * 70}`} stroke={i % 2 ? '#C9A24A' : '#3A1E2E'} strokeWidth={10} />)}
        {(kind === 'brit' || kind === 'karachi' || kind === 'tele') && <rect x={-520} y={-40} width={1040} height={100} fill="#5A3A22" stroke={LN} strokeWidth={6} />}
        {kind === 'tele' && <g transform="translate(-200,-60)"><rect x={-70} y={-20} width={140} height={30} fill="#7A5A3A" stroke={LN} strokeWidth={3} /><g transform={`rotate(${Math.sin(f / 2.5) > 0.3 ? -8 : 0} 40 -20)`}><rect x={-10} y={-40} width={110} height={14} fill="#C9A24A" stroke={LN} strokeWidth={3} /><circle cx={100} cy={-40} r={16} fill="#1A1210" /></g>{Math.sin(f / 2.5) > 0.3 && <circle cx={-80} cy={-10} r={10} fill="#FFE68A" />}{Array.from({ length: 6 }, (_, i) => { const kk = ((f * 2 + i * 40) % 240) / 240; return <text key={i} x={-80 - kk * 900} y={-200 - i * 30} fontFamily="Alfa Slab One" fontSize={50} fill="#FFE68A" opacity={(1 - kk) * 0.9}>{i % 2 ? '·−' : '−·'}</text>; })}</g>}
        {o.letters && Array.from({ length: Math.round(2 + rev * 10) }, (_, i) => <rect key={'lt' + i} x={-300 + (i % 4) * 30 + rnd(i) * 20} y={-60 - i * 9} width={200} height={140} fill="#F2E6C8" stroke={LN} strokeWidth={3} transform={`rotate(${(rnd(i + 3) - 0.5) * 16} -200 -60)`} />)}
        {o.radio && <Radio x={o.rx ?? 300} y={o.ry ?? -20} s={o.rs ?? 0.8} f={f} on={o.radio === 'cue' ? rev : 1} />}
        {(kind === 'home' || kind === 'cafe') && o.radio && <rect x={(o.rx ?? 300) - 260} y={-20} width={520} height={40} fill="#6A4A2A" stroke={LN} strokeWidth={4} />}
        {kind === 'radio' && <Mic x={o.mx ?? -40} y={30} s={1.1} />}
        {o.scroll && <g transform="translate(0,-260)"><Sheet x={-200} y={-200} s={0.6} rot={-3} head={o.head ?? ''} seed={7} />{[-1, 1].map((d) => <circle key={d} cx={d * (260 - rev * 30)} cy={180} r={40} fill={d < 0 ? '#2E5E2E' : '#A8202E'} stroke={LN} strokeWidth={4} />)}<text x={0} y={200} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#FFF4DC" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={rev}>?</text></g>}
        {who(o.who, f, tE, 170, 1, o.dirX, o.maxWalk)}
      </L>
      {night && <Wash color="#1a1440" o={0.2} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. Mount: the road to Kalat ----------
/** o: k, riders [[key, x]], walkers who, dir */
export const Mount = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const tE = at(tw(o.n, o.w, 0.3));
  const dir = o.dir ?? 1;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2300), o.v ?? 0)} vignette={0.42}>
      <Sky k={k} horizon={-120} sun={[o.sunX ?? -700, -620, 80]} />
      <Clouds k={k} y={-900} n={4} speed={6} />
      <L p={0.2}><Rocks y={-120} h={700} color="#8A6A5A" seed={31} /></L>
      <L p={0.45}><Rocks y={-40} h={460} color="#A8785A" seed={8} /></L>
      <L>
        <path d="M-3000,60 Q0,20 3000,80 L3000,1400 L-3000,1400 Z" fill="#C9A06A" />
        <path d="M-3000,140 Q0,100 3000,160" stroke="#B88A5A" strokeWidth={60} fill="none" opacity={0.6} />
        {(o.riders ?? [['sultanb', -400], ['cr1', -900]]).map(([c, x]: [string, number], i: number) => <Rider key={i} x={x + f * 2.4 * dir} y={150 + i * 20} s={0.8 - i * 0.05} f={f + i * 9} look={lk(c)} mount="horse" dir={dir} seed={i + 1} walk />)}
        {Array.from({ length: 6 }, (_, i) => <circle key={'d' + i} cx={-900 + f * 2.4 * dir - i * 60} cy={170 - i * 10} r={30 + i * 10} fill="#E2C48E" opacity={0.25 - i * 0.03} />)}
        {who(o.who, f, tE, 200, 0.9, o.dirX)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. Cliff: the surveyor on the headland ----------
/** o: k, depth (a plumb line drops into deep water on cue), ships (big ships ghost in on cue), write (he writes), who */
export const Cliff = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const dp = E.out(prog(f, tE, len * 0.5));
  const sp = E.inOut(prog(f, tE, len * 0.6));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? -350, y: o.cy ?? -220, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-100} sun={[700, -640, 80]} />
      <Clouds k={k} y={-900} n={4} speed={7} />
      <L p={0.4}><Sea k={k} y={-100} rows={5} gap={46} amp={5} />{o.ships && [0, 1].map((i) => <g key={i} opacity={0.75 * sp}><Steamer x={700 + i * 700 - f * 0.8} y={-40 + i * 30} s={0.45 + i * 0.1} f={f} /></g>)}</L>
      <L>
        <path d="M-3000,40 L-200,40 L-120,140 L-60,600 L-3000,1400 Z" fill="#B8906A" stroke={LN} strokeWidth={5} />
        <path d="M-200,40 L-120,140 L-60,600 L-300,700 Z" fill="#8A6A4A" />
        <rect x={-120} y={120} width={3200} height={1400} fill="#2A6A8A" />
        <rect x={-120} y={120} width={3200} height={18} fill="#9FE0F2" opacity={0.7} />
        {o.depth && <g><path d={`M300,130 L300,${130 + dp * 950}`} stroke="#F4F0E6" strokeWidth={6} strokeDasharray="20 12" /><circle cx={300} cy={130 + dp * 950} r={18} fill="#C9A24A" stroke={LN} strokeWidth={4} />{[0.25, 0.5, 0.75].map((m, i) => dp > m && <text key={i} x={340} y={130 + m * 950} fontFamily="Alfa Slab One" fontSize={40} fill="#F4F0E6">{['5 m', '10 m', '15 m'][i]}</text>)}</g>}
        <Level x={-700} y={160} s={0.9} f={f} />
        {who(o.who ?? [['condrick', o.write ? 'write' : 'point', -900], ['helper', 'stand', -1350]], f, tE, 190, 0.95)}
      </L>
      <L p={1.2}>{[0, 1].map((i) => <Gull key={i} x={-200 + i * 300} y={-600 + i * 60} s={0.7} seed={i + 3} />)}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. Deal: the 1958 agreement ----------
/** o: items (cue words, one per clause), clauses (texts), head, seal (two seals meet on cue) */
export const Deal = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const cl: string[] = o.clauses ?? [];
  const pt = (i: number) => { const w = (o.items ?? [])[i]; return E.back(clamp((f - at(w ? tw(o.n, w, 0.2 + i * 0.25) : tw(o.n, undefined, 0.15 + i * 0.25)) + 4) / 12)); };
  const sl = E.out(prog(f, tE, 24));
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2100, h: 1181 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#22202E" /><Glow x={0} y={-340} r={850} color="#FFD98A" o={0.28 + Math.sin(f / 20) * 0.04} /></L>
      <L>
        <rect x={-2000} y={60} width={4000} height={1200} fill="#4A3428" />
        <g transform={`rotate(${-2 + Math.sin(f / 40)} 0 -340)`}>
          <rect x={-520} y={-820} width={1040} height={860} fill="#F2E6C8" stroke={LN} strokeWidth={6} />
          <text x={0} y={-720} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={60} fill="#1A1220">{o.head ?? 'GWADAR · 1958'}</text>
          <path d="M-460,-690 L460,-690" stroke="#1A1220" strokeWidth={4} />
          {cl.map((c, i) => { const p = pt(i); return <g key={i} opacity={clamp(p * 2)} transform={`translate(0,${(1 - p) * 30})`}><circle cx={-420} cy={-590 + i * 160} r={22} fill="#2E8A4A" stroke={LN} strokeWidth={3} /><text x={-380} y={-574 + i * 160} fontFamily="Alfa Slab One" fontSize={52} fill="#1A1220">{c}</text></g>; })}
          {Array.from({ length: 6 }, (_, i) => <rect key={'ln' + i} x={-460} y={-110 + i * 26} width={700 + rnd(i) * 220} height={10} fill="#8A7A6A" opacity={0.5} />)}
          {o.seal && [-1, 1].map((d) => <circle key={d} cx={d * (300 - sl * 150)} cy={-30} r={50} fill={d < 0 ? '#A8202E' : '#01411C'} stroke={LN} strokeWidth={5} />)}
        </g>
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. title card ----------
export const GTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#121A2A" /><Glow x={0} y={-320} r={760 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.6}><g opacity={0.5}><Headland x={-200} y={300} s={0.7} dark={0.6} /><GFort x={500} y={300} s={0.45} f={f} om={o.om ?? 1} pk={o.pk ?? null} dark={0.55} /></g><Sea k="dusk" y={300} rows={3} gap={60} amp={8} /></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'جوادر'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'GWADAR · 1784-1958'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { gll, PFlag, Letter };
