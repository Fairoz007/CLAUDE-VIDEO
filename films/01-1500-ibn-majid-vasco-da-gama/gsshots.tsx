// Ganj-i-Sawai 1695: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every figure acts,
// ships bob, flags wave, smoke and water move. Events land on a cue word (o.w, or per item).
// Chase (the open sea, ships, the fight), GDeck (on the great ship's deck or in its hold), Harbour (Surat, Mocha, Corunna, Nassau,
// Reunion, Ireland, Plymouth), Room (Mughal court, Company factory, study, cabin, office, London hall and court, stage, poor room),
// GMap (the world map), Obj (things on a dark table), GTitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Rain, Sea, Sky } from '../engine/nature';
import { Barrel, Crate, Lantern, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, run, walk } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, Rocks } from './gulfkit';
import { Musket, Sloop, Sword } from './bbkit';
import { Book, CoinChest, Sack } from './bskit';
import { Tusks, WorldMap } from './sukit';
import { O, SK, act, dark, move, tw, words } from './shots';
import { Bale, Coin, CoinHeap, CorunnaSky, Fancy, Farman, Flash, GanjShip, GFlag, Grapples, Hills, Jewels, Left, LN, MapExtra, Mist, MochaSky, NassauSky, Poster, PostLetter, Puff, Scope, SuratSky, Thread, gk, ll, SPINS } from './gskit';

type Who = [string | number, string, number, number?, number?];
const isGuard = (c: string | number) => typeof c === 'string' && /^mg\d/.test(c);
const isPirate = (c: string | number) => typeof c === 'string' && (/^pi\d/.test(c) || c === 'every' || c === 'tew');
/** figures: [key, act, x, y?, scale?]; walk/run/charge move them (o.dirX or toward centre) */
export const fig = (list: Who[] | undefined, f: number, tE: number, ys = 120, sc = 1, dirX?: number, maxWalk = 1e9) => (list ?? []).map(([c, a, x, y, s], i) => {
  const go = a === 'walk' || a === 'run' || a === 'charge' || a === 'flee';
  const d = a === 'flee' ? (dirX ? -dirX : (x < 0 ? -1 : 1)) : (dirX ?? (x < 0 ? 1 : -1));
  const wk = go ? (a === 'walk' ? walk(f + i * 9, { dir: d }) : run(f + i * 7, { dir: d })) : null;
  const pose = wk ? { ...(a === 'charge' ? { ...EMO.determined, browIn: 8, open: 0.5, rhx: 70, rhy: -470 } : a === 'flee' ? EMO.scared : EMO.determined), ...wk.pose, ...(a === 'charge' ? { rhx: 70, rhy: -470 } : {}) }
    : a === 'wave' ? { smile: 0.8, headTilt: Math.sin(f / 9 + i) * 6, lhx: -70, lhy: -210, rhx: 80, rhy: -450 + Math.sin(f / 4 + i) * 30 }
    : a === 'write' ? { lids: 0.4, headTilt: 14, lhx: -40, lhy: -230, rhx: 60 + Math.sin(f / 3) * 14, rhy: -230 + Math.cos(f / 3) * 6 }
    : a === 'fist' ? { ...EMO.determined, browIn: 9, talk: 1, open: 0.5, lhx: -70, lhy: -230, rhx: 60, rhy: -470 + Math.abs(Math.sin(f / 5 + i)) * -60 }
    : a === 'glass' ? { ...EMO.determined, browIn: 4, lhx: 40, lhy: -380, rhx: 70, rhy: -380, eyeX: 5 }
    : a === 'carry' ? { ...walk(f + i * 9, { dir: d }).pose, lhx: -40, lhy: -430, rhx: 40, rhy: -430 }
    : a === 'pry' ? { ...EMO.determined, lean: 14, lhx: 60, lhy: -150 + Math.sin(f / 4) * 20, rhx: 100, rhy: -140 + Math.sin(f / 4) * 20 }
    : a === 'drunk' ? { lids: 0.7, smile: 0.5, headTilt: Math.sin(f / 12) * 14, lean: Math.sin(f / 16) * 8, lhx: -70, lhy: -204, rhx: 80, rhy: -300 }
    : a === 'whisper' ? { ...EMO.determined, lean: 10, talk: 1, headTilt: 10, lhx: -40, lhy: -260, rhx: 60, rhy: -330 }
    : a === 'count' ? { lids: 0.3, smile: 0.4, lhx: -40, lhy: -180, rhx: 50 + Math.sin(f / 4) * 20, rhy: -180 }
    : act(f, a, i, tE);
  const sp = a === 'run' || a === 'charge' || a === 'flee' ? 6 : a === 'carry' ? 1.8 : 2.2;
  const t0 = a === 'charge' ? Math.max(0, f - Math.max(0, tE)) : f;
  const dx = go || a === 'carry' ? d * Math.min(t0 * sp, maxWalk) : Math.sin(f / 40 + i) * 10;
  const weapon = isGuard(c) && a !== 'flee' && a !== 'scared' && a !== 'grieve' ? <Musket rot={a === 'aim' ? -80 : -4} s={0.9} bayonet={false} />
    : isPirate(c) && ['charge', 'raise', 'guard', 'angry', 'order', 'point'].includes(a) ? <Sword rot={a === 'raise' || a === 'charge' ? -30 : -8} s={0.9} />
    : a === 'carry' ? <g transform="translate(0,-40)"><CoinChest x={0} y={60} s={0.35} f={f} open={0} /></g>
    : a === 'write' || a === 'read' ? <rect x={-30} y={-50} width={70} height={90} fill="#F2E6C8" stroke={LN} strokeWidth={3} />
    : a === 'glass' ? <g transform="rotate(-80)"><rect x={-10} y={-120} width={20} height={150} rx={6} fill="#C9A24A" stroke={LN} strokeWidth={3} /></g> : undefined;
  return <Puppet key={i} look={gk(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * sc} frame={f + i * 5} holdR={a === 'carry' ? undefined : weapon} holdL={a === 'carry' ? weapon : undefined} />;
});
/** a crowd row: kinds 'pilgrims'|'surat'|'angry'|'pirates'|'guards'|'london' */
const crowd = (f: number, n: number, x0: number, y: number, gap: number, sc = 0.85, kind = 'pilgrims', seed = 0, tE = 0) => Array.from({ length: n }, (_, i) => {
  const j = i + seed;
  const key = kind === 'pirates' ? 'pi' + j : kind === 'guards' ? 'mg' + j : kind === 'london' ? 'ny' + j : j % 3 === 1 ? 'pw' + j : j % 7 === 5 ? 'pk' + j : 'pm' + j;
  const a = kind === 'angry' ? (j % 2 ? 'fist' : 'angry') : kind === 'pirates' ? (j % 3 === 0 ? 'cheer' : j % 3 === 1 ? 'listen' : 'nod') : kind === 'guards' ? 'guard' : kind === 'london' ? (j % 2 ? 'listen' : 'watch') : (j % 3 === 0 ? 'talk' : j % 3 === 1 ? 'listen' : 'nod');
  return <g key={'cw' + i}>{fig([[key, a, x0 + i * gap + Math.sin(i * 5) * 30, y + (i % 2) * 34, sc]], f + i * 7, tE)}</g>;
});
const camB = (o: O, y = -400, w = 2200): Cam => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const cueT = (o: O, at: (s: number) => number, w: string | undefined, fr: number) => at(tw(o.n, w, fr));

// ---------- 1. Chase: the open sea ----------
/** o: k, ganj (x | false), gs, gdir, gsail (moves), mast 'fall'|'down', burst (on cue), gflag 'down' (lowers on cue), heads,
 *  fancy (x | false), fs, fdir, fsail, close (Fancy closes on the ganj by the cue), fire (broadside on cue), board (grapples on cue),
 *  fateh (x), strike (Fateh lowers sail on cue), sloops [x...], burn (one sloop burning), convoy n (lantern ships at night),
 *  coast 'india'|'mandeb'|'cape'|'madagascar'|'capeverde'|'comoros', storm, scope (spyglass mask), smoke, gulls */
export const Chase = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = cueT(o, at, o.w, 0.35);
  const storm = !!o.storm;
  const gx0 = typeof o.ganj === 'number' ? o.ganj : 500;
  const gx = gx0 + (o.gsail ? f * 1.4 * (o.gdir ?? 1) : 0);
  const fx0 = typeof o.fancy === 'number' ? o.fancy : -900;
  const closeTo = gx - (o.gs ?? 0.8) * 620 - (o.fs ?? 0.7) * 420;
  const fx = o.close ? fx0 + (closeTo - fx0) * E.inOut(clamp((f - 4) / Math.max(30, (tE - 4) * 1.0))) : fx0 + (o.fsail === false ? 0 : f * 2.2 * (o.fdir ?? 1));
  const mast = o.mast === 'down' ? 1 : o.mast === 'fall' ? clamp((f - tE) / 26) : 0;
  const burst = o.burst ? (f - cueT(o, at, o.burstW, 0.5)) / 40 : -1;
  const fire = o.fire ? (f - tE) / 40 : -1;
  const wy = o.wy ?? 0;
  return (
    <Scene cam={move(f, len, camB(o, -380, 2400), o.v ?? 0)} shake={storm ? 1.5 : (o.mast === 'fall' && f - tE > 0 && f - tE < 14) || (burst > 0 && burst < 0.3) ? 5 : 0} vignette={nt || storm ? 0.6 : 0.36}>
      <Sky k={storm ? 'storm' : k} horizon={-120} sun={nt || storm ? null : [o.sunX ?? 800, -620, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={storm ? 'storm' : k} y={-900} n={storm ? 8 : 4} speed={storm ? 30 : 8} />
      <L p={0.3}>
        {o.coast === 'india' && <g><path d="M-2800,-120 Q-1600,-220 -400,-170 Q600,-150 2800,-210 L2800,-120 Z" fill={nt ? '#2A3A3A' : '#5A7A4A'} stroke={LN} strokeWidth={4} />{[-1600, -900, 1300].map((x, i) => <Palm key={i} x={x} y={-160} s={0.35} seed={i} />)}</g>}
        {o.coast === 'mandeb' && <g><Rocks x={-1700} y={-120} w={1800} h={420} color={nt ? '#4A3A44' : '#9A6A4A'} seed={7} /><Rocks x={1800} y={-120} w={1700} h={360} color={nt ? '#4A3A44' : '#A87A54'} seed={11} /></g>}
        {o.coast === 'cape' && <g><path d="M-1600,-120 L-1400,-300 L-1300,-560 L-500,-580 L-380,-420 L-200,-380 L0,-120 Z" fill={storm ? '#4A4A5A' : '#7A6A5A'} stroke={LN} strokeWidth={5} /></g>}
        {(o.coast === 'madagascar' || o.coast === 'comoros') && <g><path d="M-2600,-120 Q-1400,-240 -200,-160 Q500,-130 900,-120 Z" fill="#5A8A4A" stroke={LN} strokeWidth={4} />{[-1800, -1300, -800, -400].map((x, i) => <Palm key={i} x={x} y={-150} s={0.45} seed={i + 2} />)}{o.coast === 'comoros' && <path d="M600,-120 L1100,-480 L1500,-120 Z" fill="#6A6A5A" stroke={LN} strokeWidth={4} />}</g>}
        {o.coast === 'capeverde' && <path d="M300,-120 L700,-380 L900,-300 L1300,-120 Z" fill="#9A7A5A" stroke={LN} strokeWidth={4} />}
      </L>
      <L p={0.45}><Sea k={storm ? 'storm' : k} y={-120} rows={5} gap={46} amp={storm ? 22 : 5} speed={storm ? 3 : 1} /></L>
      {(o.convoy ?? 0) > 0 && <L p={0.55}>{Array.from({ length: o.convoy }, (_, i) => <GanjShip key={i} x={-1800 + i * 520 + f * 1.6} y={-90 + (i % 2) * 20} s={0.22 + (i % 3) * 0.04} f={f + i * 13} seed={i + 2} heads={0} lights={nt} dark={nt ? 0.55 : 0} small={i % 2 === 1} />)}</L>}
      <L p={0.8}>
        {(o.sloops ?? []).map((sx: number, i: number) => <Sloop key={'sl' + i} x={sx + (o.fsail === false ? 0 : f * 1.8 * (o.fdir ?? 1))} y={-20 + wy} s={o.sls ?? 0.5} f={f + i * 9} seed={i + 1} dir={o.fdir ?? 1} dark={nt ? 0.5 : 0} />)}
        {o.burn && <g><Sloop x={o.burn} y={-10 + wy} s={0.5} f={f} seed={7} dir={1} dark={0.35} /><Glow x={o.burn} y={-200} r={300} color="#FF8040" o={0.4 + Math.sin(f / 4) * 0.08} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${o.burn - 120 + i * 45},-120 Q${o.burn - 100 + i * 45 + Math.sin(f / 3 + i) * 20},${-260 - (i % 3) * 60} ${o.burn - 90 + i * 45},${-330 - (i % 2) * 80}`} stroke={i % 2 ? '#FFB347' : '#E2572B'} strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.8} />)}<Puff x={o.burn} y={-420} t={0.6 + Math.sin(f / 30) * 0.1} s={1.4} seed={3} color="#6A5A5A" /></g>}
        {o.fateh !== undefined && o.fateh !== false && <GanjShip x={o.fateh + (o.strike ? 0 : f * 1.2)} y={0 + wy} s={o.ts ?? 0.6} f={f} seed={4} small heads={6} sailDown={o.strike ? clamp((f - tE) / 30) : 0} dark={nt ? 0.4 : 0} />}
        {o.ganj !== false && <GanjShip x={gx} y={10 + wy} s={o.gs ?? 0.8} f={f} dir={o.gdir ?? 1} mast={mast} burst={burst} heads={o.heads ?? 10} flagDown={o.gflag === 'down' ? clamp((f - tE) / 40) : o.gflag === 'low' ? 1 : 0} lights={nt} dark={nt ? 0.35 : 0} />}
        {o.fancy !== false && o.fancy !== undefined && <Fancy x={fx} y={10 + wy} s={o.fs ?? 0.7} f={f} dir={o.fdir ?? 1} fire={fire} dark={nt ? 0.4 : 0} storm={storm} crew={o.fcrew ?? 4} />}
        {o.board && <Grapples x0={fx + (o.fs ?? 0.7) * 300} x1={gx - (o.gs ?? 0.8) * 300} y={-90 + wy} t={(f - tE) / 30} />}
        {o.smoke && [0, 1, 2].map((i) => <Puff key={'sm' + i} x={gx - 400 + i * 380} y={-260} t={0.5 + ((f / 90 + i * 0.3) % 0.8)} s={1.3} seed={i + 9} />)}
        {o.boats && [0, 1].map((i) => <g key={'bt' + i}>{fig([['pi' + i, 'nod', (o.boatX ?? 0) + i * 120 + f * 1.6, 140, 0.4]], f, tE)}<path d={`M${(o.boatX ?? 0) - 80 + f * 1.6},140 Q${(o.boatX ?? 0) + 120 + f * 1.6},200 ${(o.boatX ?? 0) + 300 + f * 1.6},140 Z`} fill="#6A4A30" stroke={LN} strokeWidth={4} /></g>)}
      </L>
      <L p={1.3}><Sea k={storm ? 'storm' : k} y={230} rows={3} gap={90} amp={storm ? 34 : 10} speed={storm ? 3 : 1} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {storm && <><Rain amount={1} /><Wash color="#1a2440" o={0.25} /></>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {o.red && <Wash color="#5A1020" o={0.3} />}
      {o.scope && <L><Scope /></L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. GDeck: on the great ship ----------
/** o: k, crowd (pilgrims n), guards n, who, mast 'fall' (the mainmast falls across on cue), burst (a gun bursts on cue: flash ramp, smoke),
 *  board (pirates come over the left rail on cue), melee (blades in smoke), flag 'down' (stern flag lowered on cue), hold (the hold:
 *  chests pried), left (a dropped cap and scarf), fancyBy (the dark hull alongside), rail 'right' */
export const GDeck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = cueT(o, at, o.w, 0.35);
  const tilt = Math.sin(f / 31) * 1.2 + (o.list ?? 0);
  const burst = o.burst ? (f - tE) / 40 : -1;
  if (o.hold) return (
    <Scene cam={move(f, len, camB(o, -420, 1900), o.v ?? 0)} vignette={0.65}>
      <L p={0.5}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3A281C" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-1600 + i * 460},-1400 Q${-1400 + i * 460},-700 ${-1600 + i * 460},60`} stroke="#2A1A10" strokeWidth={40} fill="none" />)}<Lantern x={-300} y={-760} s={1.4} swing={14} /><Glow x={-300} y={-600} r={900} color="#FFB060" o={0.32} /></L>
      <L><rect x={-2400} y={60} width={4800} height={1200} fill="#4A3020" />
        {[-700, -150, 400].map((x, i) => <CoinChest key={i} x={x} y={140} s={0.9} f={f} open={o.open ? clamp((f - tE - i * 8) / 18) : 0} />)}
        {[900, 1150].map((x, i) => <Sack key={i} x={x} y={150} s={1.3} />)}
        {fig(o.who, f, tE, 170, 1, o.dirX)}
      </L>
      <Motes o={0.35} n={12} color="#FFD08A" />
      {o.red && <Wash color="#5A1020" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
  const fallen = o.mast === 'fall' ? E.in(clamp((f - tE) / 22)) : o.mast === 'down' ? 1 : 0;
  return (
    <Scene cam={move(f, len, camB(o, -420, 2000), o.v ?? 0)} shake={(o.mast === 'fall' && f - tE > 18 && f - tE < 30) || (burst > 0 && burst < 0.25) ? 6 : 0} vignette={0.5}>
      <Sky k={k} horizon={-60} sun={nt ? null : [700, -700, 70]} moon={nt ? [700, -820] : null} stars={nt} />
      <Clouds k={k} y={-900} n={5} speed={8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} />{o.coast && <path d="M-2600,-60 Q-1200,-130 0,-100 Q1200,-90 2600,-70 L2600,-60 Z" fill="#5A7A4A" stroke={LN} strokeWidth={3} />}{o.sails && [0, 1].map((i) => <g key={i} transform={`translate(${-900 + i * 1500 + f * 1.2},-80) scale(0.18)`}><Fancy x={0} y={0} f={f} /></g>)}</L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          {o.pdeck ? <g transform="translate(150,-200)">
            <rect x={-22} y={-1500} width={44} height={1500} fill="#4A3020" stroke={LN} strokeWidth={4} />
            {[0, 1].map((i) => <g key={i}><rect x={-560 + i * 80} y={-1150 + i * 330} width={1120 - i * 160} height={18} fill="#4A3020" /><path d={`M${-540 + i * 80},${-1136 + i * 330} L${540 - i * 80},${-1136 + i * 330} Q${560 - i * 80 + 24},${-990 + i * 330} ${540 - i * 80},${-850 + i * 330} Q0,${-820 + i * 330 + Math.sin(f / 14 + i) * 8} ${-540 + i * 80},${-850 + i * 330} Z`} fill="#EFE2C6" stroke={LN} strokeWidth={4} /></g>)}
            <GFlag x={0} y={-1500} h={10} w={200} f={f} kind="red" pole={false} />
          </g> : <>
          {/* the mainmast with its lateen yard (can fall) */}
          <g transform={`translate(${o.mastX ?? 150},-200) rotate(${fallen * 70})`}>
            <rect x={-26} y={-1500} width={52} height={1500} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
            <path d="M-700,-500 L500,-1500" stroke="#5A3A2A" strokeWidth={24} />
            <path d={`M-700,-500 L500,-1500 Q${220 + Math.sin(f / 14) * 20},-900 120,-260 Z`} fill="#F6EBD2" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          </g>
          <path d="M-1000,-200 L120,-1600 M900,-200 L180,-1600" stroke="#3A2A22" strokeWidth={5} opacity={1 - fallen} />
          {/* the high stern on the left with its flag */}
          <rect x={-2200} y={-560} width={700} height={360} fill="#5A3420" stroke={LN} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-2120 + i * 160} y={-500} width={90} height={110} rx={18} fill={nt ? '#FFD07A' : '#2a1420'} stroke="#E8B84A" strokeWidth={4} />)}
          <GFlag x={-1600} y={-560} h={520} w={260} f={f} kind="mg" down={o.flag === 'down' ? clamp((f - tE) / 50) : o.flag === 'low' ? 1 : 0} />
          </>}
        </g>
        <rect x={-2400} y={-200} width={4800} height={1200} fill={o.pdeck ? '#8A5E3C' : '#9C6B45'} />
        {o.lamp && <><Lantern x={o.lampX ?? -500} y={-560} s={1.5} swing={10} /><Glow x={o.lampX ?? -500} y={-450} r={700} color="#FFC060" o={0.35} /></>}
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2400,${-200 + i * 40} L2400,${-200 + i * 40}`} stroke="#7A4E32" strokeWidth={4} />)}
        {fallen >= 1 && <path d={`M${(o.mastX ?? 150) - 1300},-120 L${(o.mastX ?? 150) + 200},-170`} stroke="#5A3A2A" strokeWidth={50} strokeLinecap="round" />}
        {o.fancyBy && <g transform="translate(-2300,-140)"><rect x={0} y={-80} width={900} height={140} fill="#2A2630" stroke={LN} strokeWidth={5} /><rect x={0} y={-50} width={900} height={22} fill="#F4F0E6" /></g>}
        {(o.guards ?? 0) > 0 && crowd(f, o.guards, o.gx ?? -1100, -80, 230, 0.7, 'guards', 1, tE)}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -900, -40, o.crowdGap ?? 210, 0.75, 'pilgrims', o.seed ?? 0, tE)}
        {o.gun && <g transform={`translate(${o.gunX ?? 600},-60)`}><rect x={-160} y={-60} width={300} height={70} rx={30} fill="#3A3A44" stroke={LN} strokeWidth={5} transform={burst > 0.1 ? `rotate(${-12})` : undefined} /><circle cx={-60} cy={20} r={40} fill="#6A4A30" stroke={LN} strokeWidth={4} /><circle cx={80} cy={20} r={40} fill="#6A4A30" stroke={LN} strokeWidth={4} /></g>}
        {burst >= 0 && <g transform={`translate(${o.gunX ?? 600},-120)`}><Glow x={0} y={0} r={500} color="#FF9040" o={burst < 0.12 ? burst / 0.12 * 0.55 : clamp(0.55 - (burst - 0.12) * 0.7)} /><Puff x={0} y={0} t={burst * 1.2} s={2} seed={4} color="#CFC6BC" /><Puff x={-300} y={-100} t={burst} s={1.6} seed={8} color="#B8B0A8" /></g>}
        {o.left && <Left x={o.leftX ?? 300} y={120} s={1.2} />}
      </L>
      <L>
        {fig(o.who, f, tE, 120, 1, o.dirX)}
        {o.board && Array.from({ length: o.boardN ?? 5 }, (_, i) => { const t = f - tE - i * 6; if (t < 0) return null; return <g key={'bd' + i}>{fig([['pi' + i, 'charge', -1700 - i * 60, 120 + (i % 2) * 40, 0.95]], f, tE + i * 6, 120, 1, 1, 1100)}</g>; })}
        {o.melee && [0, 1, 2, 3].map((i) => <g key={'ml' + i}>{fig([['pi' + (i + 2), 'raise', -700 + i * 420, 140 + (i % 2) * 30, 0.9], ['mg' + i, 'aim', -520 + i * 420, 150 + (i % 2) * 30, 0.9]], f + i * 13, tE)}</g>)}
        {o.melee && [0, 1].map((i) => <Puff key={'mp' + i} x={-1100 + i * 2200} y={-420} t={0.6 + ((f / 80 + i * 0.33) % 0.6)} s={1.1} seed={i + 2} />)}
      </L>
      <L p={1.3}><rect x={-2600} y={260} width={5200} height={40} fill="#3A2A26" stroke={LN} strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-2600 + i * 210} y={290} width={30} height={300} fill="#3A2A26" stroke={LN} strokeWidth={3} />)}<rect x={-2600} y={292} width={5200} height={18} fill="#E8B84A" /></L>
      {(o.smoke || o.burst) && <L p={1.1}>{[0, 1].map((i) => <Puff key={i} x={-900 + i * 1800} y={-700} t={0.7 + ((f / 120 + i * 0.4) % 0.5)} s={1.2} seed={i + 12} />)}</L>}
      {nt && <Wash color="#1a1440" o={0.3} />}
      {o.red && <Wash color="#5A1020" o={0.3} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. Harbour ----------
/** o: place 'surat'|'mocha'|'corunna'|'nassau'|'reunion'|'ireland'|'plymouth'|'johanna', k, ships [[kind, x, s?, mode?]]
 *  (kind 'ganj'|'fateh'|'fancy'|'sloop'|'dhow'; mode 'moor'|'arrive'|'leave'|'tow'; a mastless ganj with 'tow'), crowd n, ckind,
 *  who, cargo, rain, mist, quay (stone quay) or beach */
export const Harbour = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = cueT(o, at, o.w, 0.3);
  const place = o.place ?? 'surat';
  const beach = ['nassau', 'reunion', 'ireland', 'johanna'].includes(place);
  const grey = place === 'corunna' || place === 'plymouth' || place === 'ireland';
  return (
    <Scene cam={move(f, len, camB(o, -400, 2300), o.v ?? 0)} vignette={nt ? 0.6 : 0.38}>
      <Sky k={grey && k === 'morning' ? 'storm' : k} horizon={-160} sun={nt || grey ? null : [-700, -680, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={grey ? 'storm' : k} y={-940} n={grey ? 7 : 4} speed={8} />
      <L p={0.3}>
        {place === 'surat' && <SuratSky y={-150} s={0.6} f={f} dark={nt ? 0.45 : 0} lit={nt ? 1 : 0} />}
        {place === 'mocha' && <MochaSky y={-150} s={0.6} f={f} dark={nt ? 0.45 : 0} />}
        {place === 'corunna' && <CorunnaSky y={-150} s={0.7} dark={nt ? 0.45 : 0.1} />}
        {place === 'plymouth' && <CorunnaSky y={-150} s={0.6} dark={0.15} />}
        {place === 'nassau' && <NassauSky y={-150} s={0.7} f={f} dark={nt ? 0.45 : 0} />}
        {(place === 'reunion' || place === 'johanna') && <g><path d="M-2600,-150 L-1600,-700 L-900,-900 L-200,-600 L400,-150 Z" fill="#4A6A4A" stroke={LN} strokeWidth={5} /><path d="M-1600,-700 L-900,-900 L-1000,-760 Z" fill="#6A8A5A" />{[-2000, -1500, 600, 1100, 1700].map((x, i) => <Palm key={i} x={x} y={-150} s={0.9} seed={i + 1} />)}</g>}
        {place === 'ireland' && <Hills y={-140} color="#4A7A4A" dark={0.15} seed={3} />}
      </L>
      <L p={0.55}><Sea k={grey ? 'storm' : k} y={-140} rows={4} gap={44} amp={5} />{place === 'nassau' && <rect x={-3000} y={-140} width={6000} height={60} fill="#3AC8C8" opacity={0.35} />}</L>
      <L p={0.8}>
        {(o.ships ?? []).map(([kind, x0, s, mode]: [string, number, number?, string?], i: number) => {
          const xx = mode === 'arrive' ? x0 + 1300 * (1 - E.out(clamp(f / Math.max(40, len * 0.85)))) : mode === 'leave' ? x0 + 1500 * E.inOut(clamp((f - 10) / Math.max(40, len))) : mode === 'tow' ? x0 + 700 * (1 - E.out(clamp(f / Math.max(40, len)))) : x0;
          const dir: 1 | -1 = mode === 'leave' ? 1 : -1;
          if (kind === 'ganj' || kind === 'fateh') return <GanjShip key={i} x={xx} y={10} s={s ?? 0.6} f={f + i * 11} dir={dir} seed={i + 1} small={kind === 'fateh'} mast={mode === 'tow' ? 1 : 0} sailDown={mode === 'moor' ? 0.6 : 0} heads={mode === 'tow' ? 4 : 8} dark={nt ? 0.35 : 0} lights={nt} />;
          if (kind === 'fancy') return <Fancy key={i} x={xx} y={10} s={s ?? 0.6} f={f + i * 11} dir={dir} furl={mode === 'moor'} dark={nt ? 0.4 : grey ? 0.15 : 0} />;
          if (kind === 'sloop') return <Sloop key={i} x={xx} y={0} s={s ?? 0.5} f={f + i * 9} seed={i + 2} dir={dir} dark={nt ? 0.5 : 0} furl={mode === 'moor'} />;
          return <Dhow key={i} x={xx + (mode === 'moor' ? 0 : f * 1.4)} y={-30} s={s ?? 0.35} f={f + i * 7} seed={i + 3} crew={2} />;
        })}
        {o.tow && [0, 1].map((i) => <path key={i} d={`M${(o.towX ?? 400) - 240},-60 L${(o.towX ?? 400) - 600 - i * 120 + f * -0.5},40`} stroke="#3A2A22" strokeWidth={6} />)}
      </L>
      <L>
        {beach ? <><rect x={-3000} y={60} width={6000} height={1400} fill={place === 'ireland' ? '#8A8A6A' : '#E8D6A6'} /><path d="M-3000,60 Q0,30 3000,60" stroke={place === 'ireland' ? '#6A6A5A' : '#F4E8C8'} strokeWidth={14} fill="none" /></>
          : <><rect x={-3000} y={60} width={6000} height={1400} fill={place === 'surat' ? '#C8A07A' : grey ? '#8A8A86' : '#D8C49A'} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-3000,${100 + i * 60} L3000,${100 + i * 60}`} stroke={grey ? '#6A6A66' : '#A88E6A'} strokeWidth={4} />)}<rect x={-3000} y={52} width={6000} height={16} fill={grey ? '#A8A8A4' : '#E8D8B8'} stroke={LN} strokeWidth={3} /></>}
        {o.cargo && <>{[0, 1, 2].map((i) => <Bale key={i} x={-900 + i * 280} y={150 + (i % 2) * 20} s={0.8} c={['#E9DDC4', '#C9D8E0', '#E8C8A0'][i]} />)}<Sack x={-100} y={160} s={1.2} /><Sack x={60} y={170} s={1.1} c="#8A6A4A" /><CoinChest x={500} y={170} s={0.5} f={f} open={0} /></>}
        {o.post && <PostLetter x={o.postX ?? 600} y={200} s={0.7} f={f} />}
        {(o.crowd ?? 0) > 0 && crowd(f, o.crowd, o.crowdX ?? -1500, 110, o.crowdGap ?? 180, 0.78, o.ckind ?? 'pilgrims', 0, tE)}
        {fig(o.who, f, tE, 190, 0.95, o.dirX, o.maxWalk)}
        {(o.crowd ?? 0) > 0 && crowd(f, Math.ceil(o.crowd * 0.6), (o.crowdX ?? -1500) + 80, 300, (o.crowdGap ?? 180) * 1.3, 1.05, o.ckind ?? 'pilgrims', 3, tE)}
      </L>
      {o.rain && <Rain amount={0.8} />}
      {o.mist && <L p={1.2}><Mist y={-100} f={f} o={0.7} /></L>}
      {grey && <Wash color="#3A4A5A" o={0.15} />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. Room ----------
/** o: kind 'mughal'|'factory'|'office'|'study'|'cabin'|'nassau'|'court'|'hall'|'stage'|'poor'|'gayer'|'tavern', who, chest, papers, quill, night */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.3);
  const kind = o.kind ?? 'mughal';
  const floor = ({ mughal: '#8E3A2E', factory: '#6A4A36', office: '#7A5A3A', study: '#6A3A2E', cabin: '#5A3A26', nassau: '#8A6A4A', court: '#4A3A2A', hall: '#5A4A3A', stage: '#5A3A2A', poor: '#4A3A30', gayer: '#6A4A36', tavern: '#5A3A26' } as Record<string, string>)[kind] ?? '#6A4A36';
  const lamp = kind === 'study' || kind === 'cabin' || kind === 'poor' || kind === 'tavern' || o.night;
  return (
    <Scene cam={move(f, len, camB(o, -420 + Math.max(0, 1800 - (o.cw ?? 1900)) * 0.55, 1900), o.v ?? 0)} vignette={lamp ? 0.62 : 0.48}>
      <L p={0.5}>
        {kind === 'mughal' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#C8805A" />{[-1500, -750, 0, 750, 1500].map((x, i) => <g key={i}><path d={`M${x - 300},60 L${x - 300},-700 Q${x - 300},-980 ${x},-1060 Q${x + 300},-980 ${x + 300},-700 L${x + 300},60`} fill="#F4ECDC" stroke={LN} strokeWidth={6} /><path d={`M${x - 230},60 L${x - 230},-660 Q${x - 230},-880 ${x},-940 Q${x + 230},-880 ${x + 230},-660 L${x + 230},60 Z`} fill={i === 2 ? '#E8C890' : '#BFE0E8'} stroke={LN} strokeWidth={4} /></g>)}<path d="M-3000,-1150 L3000,-1150" stroke="#A8603E" strokeWidth={60} /><GFlag x={-1150} y={-100} h={500} w={230} f={f} kind="mg" /></>}
        {(kind === 'factory' || kind === 'gayer') && <><Wall color="#F2EADA" stripe="#E2D6C0" floorY={60} wain="#5A4A3A" />{[-650, 650].map((x, i) => <Window key={i} x={x} y={-600} w={300} h={420} curtain="#2B3A67"><rect x={x - 150} y={-810} width={300} height={420} fill="#BFE6F2" /></Window>)}<GFlag x={0} y={-160} h={460} w={230} f={f} kind="ec" /></>}
        {kind === 'office' && <><Wall color="#E9DCC0" stripe="#D8C8A6" floorY={60} wain="#7A4A2A" />{[-700, 700].map((x, i) => <path key={i} d={`M${x - 180},-120 L${x - 180},-620 Q${x},-820 ${x + 180},-620 L${x + 180},-120 Z`} fill="#9FD0E8" stroke={LN} strokeWidth={6} />)}{[-200, 0, 200].map((x, i) => <Bale key={i} x={x} y={-160} s={0.7} c={['#E9DDC4', '#C9D8E0', '#E8C8A0'][i]} />)}</>}
        {kind === 'study' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A3A2E" />{[-900, 900].map((x, i) => <g key={i}>{Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={x - 300} y={-1000 + r * 200} width={600} height={20} fill="#3A2418" />{Array.from({ length: 8 }, (_, b) => <rect key={b} x={x - 280 + b * 70} y={-1000 + r * 200 - 150} width={50} height={150} fill={['#7A2A2A', '#2E4A3A', '#C9A24A', '#2E3A5A'][(b + r) % 4]} stroke={LN} strokeWidth={2} />)}</g>)}</g>)}<Glow x={0} y={-300} r={800} color="#FFC060" o={0.32} /></>}
        {kind === 'cabin' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A3A26" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 100} L3000,${-1300 + i * 100}`} stroke="#4A2E1C" strokeWidth={6} />)}{[-700, 700].map((x, i) => <g key={i}><circle cx={x} cy={-600} r={160} fill={o.night ? '#1E2A4A' : '#3A7E9E'} stroke="#C9A24A" strokeWidth={24} /></g>)}<Lantern x={0} y={-760} s={1.6} swing={12} /><Glow x={0} y={-600} r={800} color="#FFD98A" o={0.35} /></>}
        {kind === 'nassau' && <><Wall color="#F2E6CC" stripe="#E2D6B8" floorY={60} wain="#7A5A3A" /><Window x={-700} y={-620} w={380} h={460} curtain="#2E6B55"><rect x={-890} y={-850} width={380} height={460} fill="#7AD8E8" /><Palm x={-700} y={-400} s={0.5} seed={2} /></Window><Glow x={-700} y={-500} r={700} color="#FFF4DC" o={0.3} /><GFlag x={800} y={-100} h={440} w={210} f={f} kind="red" /></>}
        {kind === 'court' && <><Wall color="#D8CCB4" stripe="#C8BCA0" floorY={60} wain="#4A3A2A" />{[-1100, 1100].map((x, i) => <rect key={i} x={x - 60} y={-1200} width={120} height={1260} fill="#E8DCC8" stroke={LN} strokeWidth={5} />)}<rect x={-500} y={-560} width={1000} height={420} fill="#4A2A1E" stroke={LN} strokeWidth={6} /><circle cx={0} cy={-760} r={130} fill="#C9A24A" stroke={LN} strokeWidth={5} /></>}
        {kind === 'hall' && <><Wall color="#E2D6C0" stripe="#D2C4AA" floorY={60} wain="#4A3A2A" />{[-900, -300, 300, 900].map((x, i) => <rect key={i} x={x - 50} y={-1200} width={100} height={1260} fill="#F4ECDC" stroke={LN} strokeWidth={5} />)}<GFlag x={1300} y={-100} h={500} w={230} f={f} kind="ec" /></>}
        {kind === 'stage' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#2A1A24" />{[-1, 1].map((d) => <path key={d} d={`M${d * 1500},-1400 Q${d * 1100},-700 ${d * 1300},60 L${d * 3000},60 L${d * 3000},-1400 Z`} fill="#8E1E2E" stroke={LN} strokeWidth={5} />)}<rect x={-1100} y={-1000} width={2200} height={900} fill="#3A5A7A" /><path d="M-1100,-300 Q-500,-380 0,-320 Q600,-260 1100,-340 L1100,-100 L-1100,-100 Z" fill="#2E6E8E" /><g transform="translate(400,-260) scale(0.35)"><Fancy x={0} y={0} f={f} /></g>{[-700, 0, 700].map((x, i) => <Glow key={i} x={x} y={-200} r={420} color="#FFD98A" o={0.3} />)}</>}
        {kind === 'poor' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#4A3A34" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-2000 + i * 420},-1400 L${-2000 + i * 420},60`} stroke="#3A2A24" strokeWidth={10} />)}<Window x={700} y={-640} w={280} h={340} curtain="#5A4A3A"><rect x={560} y={-810} width={280} height={340} fill="#8A9AA8" /></Window><Glow x={-200} y={-300} r={600} color="#FFC060" o={0.28} /></>}
        {kind === 'tavern' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A3A26" />{[-1200, 0, 1200].map((x, i) => <Lantern key={i} x={x} y={-800} s={1.3} swing={8} />)}<Glow x={0} y={-500} r={1200} color="#FFC060" o={0.3} />{[-900, 900].map((x, i) => <Barrel key={i} x={x} y={-150} s={2.2} />)}</>}
      </L>
      <L>
        <rect x={-2400} y={60} width={4800} height={1200} fill={floor} />
        {kind === 'mughal' && <>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2400,${100 + i * 70} L2400,${100 + i * 70}`} stroke={i % 2 ? '#C9A24A' : '#5A1E2E'} strokeWidth={10} />)}<g transform={`translate(${o.throneX ?? 0},40)`}><rect x={-320} y={-200} width={640} height={200} fill="#C9A24A" stroke={LN} strokeWidth={6} /><rect x={-300} y={-260} width={600} height={70} rx={30} fill="#8E2638" stroke={LN} strokeWidth={5} />{[-1, 1].map((d) => <rect key={d} x={d * 300 - 20} y={-700} width={40} height={500} fill="#C9A24A" stroke={LN} strokeWidth={4} />)}<path d="M-340,-700 Q0,-860 340,-700 Z" fill="#8E2638" stroke={LN} strokeWidth={5} /></g></>}
        {(kind === 'factory' || kind === 'gayer' || kind === 'office' || kind === 'nassau') && <rect x={-500} y={-40} width={1000} height={100} fill="#5A3A22" stroke={LN} strokeWidth={6} />}
        {kind === 'study' && <><rect x={-600} y={-20} width={1200} height={80} fill="#4A2A1E" stroke={LN} strokeWidth={5} /><g transform="translate(0,-30) scale(0.42)"><Book x={0} y={0} f={f} /></g></>}
        {kind === 'court' && [-1, 1].map((d) => [0, 1].map((r) => <rect key={d + '' + r} x={d * (600 + r * 300) - 130} y={100 + r * 90} width={260} height={70} fill="#4A2A1E" stroke={LN} strokeWidth={4} />))}
        {kind === 'poor' && <><rect x={-500} y={-30} width={600} height={90} fill="#5A4A3A" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-300 + i * 50} cy={-50} r={16} fill={['#C8102E', '#2F7A4A', '#2E5E9E', '#9A4AC8'][i]} stroke={LN} strokeWidth={3} />)}</>}
        {kind === 'stage' && <rect x={-2400} y={60} width={4800} height={40} fill="#8A5A3A" />}
        {o.chest && <CoinChest x={o.chestX ?? 500} y={140} s={0.7} f={f} open={o.chest === 'open' ? 1 : 0} />}
        {o.papers && <g transform={`translate(${o.paperX ?? 0},-60)`}><rect x={-80} y={-40} width={160} height={110} fill="#F2E6C8" stroke={LN} strokeWidth={3} transform="rotate(-6)" /><rect x={-40} y={-60} width={160} height={110} fill="#F4ECDC" stroke={LN} strokeWidth={3} transform="rotate(5)" /></g>}
        {o.gift && <g>{[-650, -350].map((x, i) => <Barrel key={i} x={x} y={150} s={1.1} />)}<g transform="translate(300,120) scale(0.6)"><Tusks x={0} y={0} s={1} /></g><CoinChest x={700} y={150} s={0.6} f={f} open={1} /></g>}
        {fig(o.who, f, tE, 170, 1, o.dirX)}
        {o.audience && Array.from({ length: 10 }, (_, i) => <g key={'au' + i}>{fig([['ny' + i, i % 3 ? 'cheer' : 'watch', -1800 + i * 400, 420, 0.95]], f + i * 7, tE)}</g>)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the world map ----------
const FOC: Record<string, [number, number]> = { all: [-300, -150], world: [-300, -200], europe: [40, -690], africa: [420, 110], spainc: [-520, -420], west: [130, 120], arabia: [1140, -150], mandeb: [910, -50], india: [1500, -220], gujarat: [1415, -190], eastaf: [1000, 0] };
/** o: focus, zoom, routes {k: 'draw'|n}, pins [] (pop in order on cue), left [], below [], ship [route, 'go'|n], empire 'cue'|n, dim [] (pins go dark on cue) */
export const GMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.2);
  const fc = FOC[o.focus ?? 'all'] ?? FOC.all;
  const z = o.zoom ?? 4200;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10) / 12)); });
  const dim: Record<string, number> = {};
  (o.dim ?? []).forEach((p: string, i: number) => { dim[p] = clamp((f - tE - i * 12) / 14); if (!(p in pins)) pins[p] = 1; });
  const prog = (v: any, d = 0.75) => (v === 'draw' ? clamp((f - tE) / Math.max(20, len * d)) : (v as number));
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = prog(v); });
  const ship: [string, number] | undefined = o.ship ? [o.ship[0], o.ship[1] === 'go' ? prog('draw') : o.ship[1]] : undefined;
  return (
    <Scene cam={move(f, len, { x: o.mx ?? fc[0], y: o.my ?? fc[1], w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><WorldMap f={f} routes={routes} pins={{}} ship={ship} labels={false} />
        <MapExtra f={f} ps={Math.max(0.12, z / 3600)} empire={o.empire === 'cue' ? clamp((f - tE) / 24) : (o.empire ?? 0)} pins={pins} dim={dim} left={o.left ?? []} below={o.below ?? []} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. Obj: things on a dark table ----------
/** o: kind 'chest'|'coins'|'jewels'|'poster'|'letter'|'farman'|'thread'|'purse'|'goods'|'letters'|'book'|'ports'|'gift'|'count2', items (cue words), w */
export const Obj = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.35);
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'chest';
  const it = (i: number) => { const w = (o.items ?? [])[i]; const t = w ? at(tw(o.n, w, 0.2 + i * 0.2)) : at(tw(o.n, undefined, 0.15 + i * 0.18)); return E.back(clamp((f - t + 4) / 12)); };
  const pop = (i: number, el: React.ReactNode, x: number, y: number) => { const p = it(i); return <g key={i} transform={`translate(${x},${y + (1 - p) * 60}) scale(${0.3 + 0.7 * p})`} opacity={clamp(p * 2)}>{el}</g>; };
  return (
    <Scene cam={move(f, len, { x: 0, y: -320, w: o.cw ?? 1800, h: (o.cw ?? 1800) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={850} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'chest' && <g transform="translate(0,40) scale(1.6)"><CoinChest x={0} y={0} s={1} f={f} open={o.closed ? 0 : 0.05 + rev * 0.95} />{rev > 0.3 && Array.from({ length: 8 }, (_, i) => <Coin key={i} x={-260 + i * 70} y={-40 + Math.sin(f / 8 + i) * 4} s={0.8} silver={i % 3 === 0} />)}</g>}
        {kind === 'coins' && <g><CoinHeap x={0} y={60} s={1.6} grow={0.1 + rev * 0.9} seed={o.seed ?? 3} />{Array.from({ length: 10 }, (_, i) => { const t = ((f / 18 + i * 0.37) % 1); return <Coin key={i} x={-120 + i * 26} y={-700 + t * 700} s={0.9} silver={i % 2 === 0} rot={t * 300} />; })}</g>}
        {kind === 'jewels' && <g transform="translate(0,-120) scale(2)"><Jewels x={0} y={0} f={f} /></g>}
        {kind === 'poster' && <Poster x={0} y={80} s={0.95} up={o.up ? clamp((f - at(tw(o.n, o.up, 0.6))) / 20) : 0} />}
        {kind === 'letter' && <PostLetter x={0} y={260} s={1.1} f={f} />}
        {kind === 'farman' && <Farman x={0} y={60} s={1.05} seal={rev} red={o.red} />}
        {kind === 'thread' && <Thread y={-260} t={rev} />}
        {kind === 'purse' && [pop(0, <g><g transform="scale(2.4)"><path d="M-80,0 Q-120,-140 0,-150 Q120,-140 80,0 Z" fill="#7A5A3A" stroke={LN} strokeWidth={5} /><Coin x={0} y={-160} s={0.6} /></g></g>, -500, 40), pop(1, <CoinHeap x={0} y={0} s={1.3} grow={1} seed={8} />, 300, 60)]}
        {kind === 'goods' && [pop(0, <Bale x={0} y={0} s={1.3} />, -560, 80), pop(1, <Sack x={0} y={0} s={1.5} c="#8A6A4A" />, -80, 90), pop(2, <CoinChest x={0} y={0} s={0.8} f={f} open={1} />, 480, 80)]}
        {kind === 'gift' && [pop(0, <CoinHeap x={0} y={0} s={1} grow={1} seed={5} />, -560, 60), pop(1, <Tusks x={0} y={0} s={1.2} />, 0, 0), pop(2, <g><Barrel x={-80} y={0} s={1.4} /><Barrel x={80} y={20} s={1.4} /></g>, 560, 60)]}
        {kind === 'letters' && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${-330 + i * 660},-60) rotate(${-4 + i * 7})`} opacity={it(i)}><rect x={-280} y={-460} width={560} height={500} fill="#F2E6C8" stroke={LN} strokeWidth={5} />{Array.from({ length: 11 }, (_, j) => <rect key={j} x={-240} y={-420 + j * 36} width={480 * (0.5 + rnd(j + i * 9) * 0.5) * clamp(rev * 1.5 - j * 0.05)} height={12} fill="#5A5048" opacity={0.6} />)}<text x={0} y={-10} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontSize={34} fill="#2a1420">{i ? 'Bombay, 12 Oct 1695' : 'Muntakhab al-Lubab'}</text></g>)}<g transform={`translate(${60 + Math.sin(f / 5) * 20},-200) rotate(30)`}><path d="M0,0 L20,-260 L40,0 Z" fill="#F4F0E6" stroke={LN} strokeWidth={3} /></g></g>}
        {kind === 'book' && <g transform="translate(0,20) scale(0.95)"><Book x={0} y={0} f={f} /></g>}
        {kind === 'ports' && <g transform="translate(0,-60)"><rect x={-900} y={-260} width={1800} height={420} fill="#7A4A2A" stroke={LN} strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => { const op = clamp((f - tE - i * 6) / 10); return <g key={i} transform={`translate(${-750 + i * 300},-60)`}><rect x={-90} y={-70} width={180} height={140} fill="#1A1014" stroke={LN} strokeWidth={4} /><rect x={-90} y={-70 - op * 120} width={180} height={50} fill="#9A6A40" stroke={LN} strokeWidth={4} /><rect x={-30} y={-10} width={60 + op * 80} height={40} rx={18} fill="#3A3A44" stroke={LN} strokeWidth={3} /></g>; })}</g>}
        {kind === 'count2' && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${-420 + i * 840},60)`}><CoinHeap x={0} y={0} s={0.9 + i * 0.5} grow={clamp(rev * 2 - i * 0.5)} seed={i + 3} /></g>)}</g>}
      </L>
      <Motes o={0.4} n={14} />
      {o.red && <Wash color="#5A1020" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. title card ----------
export const GTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#121A2A" /><Glow x={0} y={-320} r={760 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.6}><Sea k="dusk" y={260} rows={3} gap={60} amp={8} /><g opacity={0.6}><GanjShip x={300 + f * 0.6} y={300} s={0.4} f={f} dark={0.5} heads={0} /><Fancy x={-500 + f * 1.1} y={310} s={0.3} f={f} dark={0.55} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'غنج سوائي'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'GANJ-I-SAWAI · 1695'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { Flash, Puff, Coin };
