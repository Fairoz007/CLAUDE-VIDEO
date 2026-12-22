// The Battle of Diu 1509: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, ships bob, oars sweep,
// flags wave, smoke drifts; events land on a cue word (o.w, or per item).
// DHarbour (Diu harbour: the fortress headland, the allied line lashed together, Portuguese ships arriving, broadsides, the skipping
// ball, the flagship across the harbour mouth, a sinking ship, boats fleeing, captured ships, planks), DDeck (on Husayn's flagship:
// grapples, Mamluk defenders, Portuguese boarders, a second hull looming, a rolling helmet), DProp (things on a dark table: the
// locket, the chick and the rooster, the scale, the calendar card, the treaty, a fort plan rolled up).
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Sea, Sky } from '../engine/nature';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run } from '../engine/acting';
import { Galleon, LN } from './gulfkit';
import { O, SK, dark, move, tw, words, act } from './shots';
import { Flash, GanjShip, GFlag, Grapples, Puff, SuratSky, gk, Coin, CoinHeap, Farman } from './gskit';
import { Sword, Shield } from './bbkit';
import { fig } from './gsshots';
import { Birds, DiuFort, Galley, Hat, Lashes, Locket, Scale, Skip } from './dikit';

type Who = [string | number, string, number, number?, number?];
const camB = (o: O, y = -400, w = 2200): Cam => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const cueT = (o: O, at: (s: number) => number, w: string | undefined, fr: number) => at(tw(o.n, w, fr));

/** fighters: Mamluks (mm, ar) with sword and shield, Portuguese (ps, rui) with sword; acts 'swing', 'guard', 'charge', 'shoot' (bow) */
export const fighters = (list: Who[] | undefined, f: number, tE: number, ys = 120, sc = 1) => (list ?? []).map(([c, a, x, y, s], i) => {
  const key = String(c); const mam = /^(mm|ar|husayn)/.test(key); const go = a === 'charge';
  const d = x < 0 ? 1 : -1;
  const t0 = go ? Math.max(0, f - Math.max(0, tE)) : f;
  const pose = go ? { ...EMO.determined, ...run(f + i * 7, { dir: d }).pose, rhx: 70, rhy: -470 }
    : a === 'swing' ? { ...EMO.determined, browIn: 8, talk: 1, lhx: -80, lhy: -260, rhx: 60 + Math.sin(f / 5 + i) * 40, rhy: -420 + Math.sin(f / 5 + i) * 120 }
    : a === 'guard' ? { ...EMO.determined, browIn: 6, lhx: -90, lhy: -300, rhx: 70, rhy: -360 + Math.sin(f / 12 + i) * 20 }
    : a === 'shoot' ? { ...EMO.determined, browIn: 4, eyeX: 4, lhx: 140, lhy: -400, rhx: 40 - clamp(((f + i * 13) % 40) / 30) * 60, rhy: -400 }
    : act(f, a, i, tE);
  const dx = go ? d * Math.min(t0 * 6, 900) : Math.sin(f / 40 + i) * 12;
  const holdR = a === 'shoot' ? undefined : a === 'listen' || a === 'watch' ? undefined : <Sword rot={a === 'swing' ? -40 + Math.sin(f / 5 + i) * 40 : -14} s={0.9} />;
  const holdL = a === 'shoot' ? <g transform="rotate(-90)"><path d="M-130,0 Q0,-60 130,0" stroke="#6A4A2A" strokeWidth={10} fill="none" /><path d="M-130,0 L130,0" stroke="#E9DDC4" strokeWidth={3} /></g> : mam && a !== 'listen' && a !== 'watch' ? <Shield s={0.8} c={i % 2 ? '#8E2638' : '#C9A24A'} /> : undefined;
  return <Puppet key={'fg' + i} look={gk(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * sc} frame={f + i * 5} holdR={holdR} holdL={holdL} />;
});

// ---------- 1. DHarbour: the harbour of Diu ----------
/** o: k, fort (true: the fortress on the left headland), line n (allied ships lashed near the shore; ls scale, lx start, lgap),
 *  lash ('cue': the ropes tighten on cue), pships [[x, s?, mode 'arrive'|'moor'|'leave'|'far']] (Portuguese ships), fire (broadsides
 *  from the Portuguese ships on cue, repeating), block [x, s] (the great flagship across the mouth, firing again and again from the cue),
 *  skip [x0, x1] (a ball skipping on the water on cue), sink i (that allied ship sinks from the cue), flee n (small boats rowing away
 *  to the left), calicut (boats with Calicut pennants turning away), ptflags (Portuguese flags rise on the allied ships on cue),
 *  planks (planks and a drifting banner on empty water), empty (no line), smoke, gulls, shore (a strip of beach with who), banners */
export const DHarbour = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = cueT(o, at, o.w, 0.35);
  const n = o.empty ? 0 : o.line ?? 0;
  const ls = o.ls ?? 0.42, lx = o.lx ?? -700, lg = o.lgap ?? 560;
  const xs = Array.from({ length: n }, (_, i) => lx + i * lg);
  const lashT = o.lash === 'cue' ? clamp((f - tE) / 30) : 1;
  const sinkT = (i: number) => (o.sink === i ? E.in(clamp((f - tE) / Math.max(40, len - tE))) : 0);
  const fireT = (i: number) => (o.fire ? ((f - tE - i * 9) % 46) / 46 : -1);
  const blk = o.block;
  return (
    <Scene cam={move(f, len, camB(o, -360, 2600), o.v ?? 0)} shake={o.fire && f > tE && (f - tE) % 46 < 5 ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-150} sun={nt ? null : [o.sunX ?? 900, -650, 80]} moon={nt ? [700, -820] : null} stars={nt} />
      <Clouds k={k} y={-940} n={4} speed={8} />
      <L p={0.25}><SuratSky y={-150} s={0.42} f={f} dark={nt ? 0.45 : 0.08} /></L>
      <L p={0.32}><Sea k={k} y={-150} rows={3} gap={40} amp={4} /></L>
      <L p={0.5}>{o.fort !== false && <DiuFort x={-1450} y={-110} s={0.7} f={f} dark={nt ? 0.4 : 0} />}</L>
      <L p={0.55}><Sea k={k} y={-120} rows={3} gap={44} amp={5} /></L>
      <L p={0.7}>
        {(o.pships ?? []).filter((p: any[]) => p[2] === 'far').map(([x0, s]: [number, number?], i: number) => <Galleon key={'pf' + i} x={x0} y={-110} s={(s ?? 0.22) * 1.5} f={f + i * 9} seed={i + 1} dir={-1} dark={nt ? 0.4 : 0.05} />)}
        {xs.map((x, i) => i % 2 ? <Galley key={'g' + i} x={x} y={-60} s={ls * 0.85} f={f + i * 7} seed={i + 2} dir={1} still={!!o.still} sink={sinkT(i)} dark={nt ? 0.35 : 0} />
          : <g key={'c' + i}><GanjShip x={x} y={-40 + sinkT(i) * 320} s={ls} f={f + i * 11} seed={i + 1} dir={1} heads={6} sailDown={0.25} flagDown={0} dark={nt ? 0.35 : 0} lights={nt} />{o.ptflags && <g transform={`translate(${x - 40},${-40 - 520 * ls})`}><GFlag x={0} y={0} h={180} w={110} f={f + i * 5} kind="red" down={1 - clamp((f - tE - i * 8) / 20)} /></g>}</g>)}
        {n > 1 && <Lashes xs={xs} y={-120} t={lashT} f={f} />}
        {o.planks && Array.from({ length: 9 }, (_, i) => <rect key={'pl' + i} x={-1200 + i * 300 + Math.sin(f / 30 + i) * 30} y={-80 + (i % 3) * 30 + Math.sin(f / 13 + i) * 5} width={140 - (i % 3) * 20} height={20} rx={6} fill="#6A4A2A" stroke={LN} strokeWidth={3} transform={`rotate(${(i % 4) * 9 - 12},${-1200 + i * 300},-80)`} />)}
        {o.planks && <g transform={`translate(${300 + Math.sin(f / 40) * 60},-70) rotate(${-70 + Math.sin(f / 20) * 6})`}><GFlag x={0} y={0} h={10} w={150} f={f} kind="mg" pole={false} /></g>}
      </L>
      <L p={0.82}>
        {(o.pships ?? []).filter((p: any[]) => p[2] !== 'far').map(([x0, s, mode]: [number, number?, string?], i: number) => {
          const xx = mode === 'arrive' ? x0 + 1400 * (1 - E.out(clamp(f / Math.max(40, len * 0.9)))) : mode === 'leave' ? x0 + 1500 * E.inOut(clamp((f - 10) / Math.max(40, len))) : x0;
          const sc = (s ?? 0.45) * 1.7; const ft = fireT(i);
          return <g key={'p' + i}><Galleon x={xx} y={-20} s={sc} f={f + i * 9} seed={i + 1} dir={mode === 'leave' ? 1 : -1} dark={nt ? 0.4 : 0} />
            {ft >= 0 && f > tE && <><Flash x={xx - 260 * sc} y={-20 - 150 * sc} t={ft * 2} s={sc * 1.8} dir={-1} /><Puff x={xx - 360 * sc} y={-20 - 170 * sc} t={ft} s={sc * 2.2} seed={i + 3} color="#D8D0C6" /></>}</g>;
        })}
        {blk && <g><Galleon x={blk[0]} y={10} s={(blk[1] ?? 0.75) * 1.6} f={f} seed={9} dir={-1} dark={nt ? 0.4 : 0} />
          {f > tE && [0, 1, 2, 3].map((j) => { const t = ((f - tE + j * 11) % 24) / 24; return <g key={'bk' + j}><Flash x={blk[0] - 300 + j * 150} y={-110} t={t * 2} s={1.3} dir={-1} /><Puff x={blk[0] - 400 + j * 150} y={-150} t={t} s={1.6} seed={j + 5} color="#D8D0C6" /></g>; })}</g>}
        {o.hat !== undefined && <Hat x={o.hat} y={-10} f={f} />}
        {o.skip && <Skip x0={o.skip[0]} x1={o.skip[1]} y={40} t={(f - tE) / 34} />}
        {o.flee && Array.from({ length: o.flee }, (_, i) => { const bx = (o.fleeX ?? 200) + i * 380 - f * 3.2; const by = 70 + (i % 2) * 30 + Math.sin(f / 9 + i) * 6; return <g key={'fl' + i}>{fig([[(o.fleeKind ?? 'gj') + i, 'row', bx - 60, by - 20, 0.42], [(o.fleeKind ?? 'gj') + (i + 5), 'scared', bx + 60, by - 20, 0.42]], f, tE)}<path d={`M${bx - 160},${by} Q${bx},${by + 50} ${bx + 160},${by} L${bx + 140},${by - 30} L${bx - 140},${by - 30} Z`} fill="#7A4A2A" stroke={LN} strokeWidth={4} /></g>; })}
        {o.calicut && [0, 1, 2].map((i) => { const bx = -500 + i * 420 + f * 2.6; return <g key={'ca' + i} transform={`translate(${bx},${80 + (i % 2) * 30 + Math.sin(f / 9 + i) * 6})`}><path d="M-200,0 Q0,60 200,0 L180,-40 L-180,-40 Z" fill="#8A5A34" stroke={LN} strokeWidth={4} /><rect x={-8} y={-300} width={16} height={260} fill="#5A3420" /><path d={`M8,-300 L120,${-280 + Math.sin(f / 6 + i) * 8} L8,-250 Z`} fill="#E39A2B" stroke={LN} strokeWidth={3} /></g>; })}
        {o.smoke && [0, 1, 2].map((i) => <Puff key={'sm' + i} x={-600 + i * 700} y={-260} t={0.5 + ((f / 90 + i * 0.3) % 0.8)} s={1.6} seed={i + 9} color="#BEB6AC" />)}
      </L>
      <L p={1.2}>{o.shore ? <><rect x={-3000} y={120} width={6000} height={1400} fill="#D8C49A" /><path d="M-3000,120 Q0,90 3000,120" stroke="#F4E8C8" strokeWidth={14} fill="none" /></> : <Sea k={k} y={200} rows={3} gap={90} amp={10} />}
        {o.shore && fig(o.who, f, tE, 250, 1, o.dirX, o.maxWalk)}
      </L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 240 + f} y={-760 + i * 40} s={0.8} seed={i} />)}</L>}
      {k === 'dusk' && <Wash color="#E2572B" o={0.12} mode="screen" />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {o.red && <Wash color="#5A1020" o={0.3} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. DDeck: on the amir's flagship ----------
/** o: k, def [[key, act, x, y?, s?]] (defenders), board n (Portuguese boarders over the right rail from the cue), grapple (hooks on cue),
 *  helmet (a helmet rolls across the deck on cue2 / o.hw), loom (a second great hull looms at right on o.lw, fresh men come over),
 *  lean (the banner leans on the last cue), who (other figures), smoke, archers (archers in the crow's nest shooting) */
export const DDeck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = cueT(o, at, o.w, 0.3);
  const hT = o.helmet ? (f - cueT(o, at, o.hw, 0.6)) / 40 : -1;
  const lT = o.loom ? E.out(clamp((f - cueT(o, at, o.lw, 0.3)) / 40)) : 0;
  const lean = o.lean ? E.inOut(clamp((f - cueT(o, at, o.leanW, 0.6)) / 30)) : 0;
  const tilt = Math.sin(f / 31) * 1.4;
  return (
    <Scene cam={move(f, len, camB(o, -440, 2100), o.v ?? 0)} shake={o.grapple && f - tE > 0 && f - tE < 8 ? 4 : 0} vignette={0.5}>
      <Sky k={k} horizon={-60} sun={[700, -700, 70]} />
      <Clouds k={k} y={-900} n={5} speed={8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} /></L>
      <L p={0.7}>{o.loom !== undefined && <g transform={`translate(${2400 - lT * 1500},0)`}><rect x={-200} y={-640} width={1600} height={620} fill="#5A3420" stroke={LN} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-100 + i * 220} y={-420} width={80} height={60} rx={10} fill="#2a1420" stroke="#E8B84A" strokeWidth={3} />)}<rect x={300} y={-2000} width={50} height={1400} fill="#4A3020" stroke={LN} strokeWidth={4} /><path d={`M-100,-1500 L700,-1500 Q760,-1150 700,-820 Q300,${-790 + Math.sin(f / 14) * 8} -100,-820 Z`} fill="#EFE2C6" stroke={LN} strokeWidth={5} /><path d="M300,-1450 v600 M100,-1150 h400" stroke="#C8102E" strokeWidth={40} /></g>}</L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          <g transform="translate(150,-200)">
            <rect x={-26} y={-1500} width={52} height={1500} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
            <path d="M-700,-500 L500,-1500" stroke="#5A3A2A" strokeWidth={24} />
            <path d={`M-700,-500 L500,-1500 Q${220 + Math.sin(f / 14) * 20},-900 120,-260 Z`} fill="#F6EBD2" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
            {o.archers && <g transform="translate(0,-480)"><path d="M-150,0 L150,0 L120,120 L-120,120 Z" fill="#6A4A2A" stroke={LN} strokeWidth={5} />{fighters([['ar0', 'shoot', -40, 40, 0.55], ['ar1', 'shoot', 60, 40, 0.55]], f, tE)}{[0, 1].map((j) => { const t = ((f + j * 20) % 40) / 40; return <path key={j} d={`M${200 + t * 900},${-60 + t * 300} l60,20`} stroke="#3A2A22" strokeWidth={6} opacity={t < 0.9 ? 1 : 0} />; })}</g>}
          </g>
          <rect x={-2200} y={-560} width={700} height={360} fill="#5A3420" stroke={LN} strokeWidth={5} />
          <g transform={`translate(-1600,-560) rotate(${lean * 28})`}><GFlag x={0} y={0} h={520} w={260} f={f} kind="mg" /></g>
        </g>
        <rect x={-2400} y={-200} width={4800} height={1200} fill="#9C6B45" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2400,${-200 + i * 40} L2400,${-200 + i * 40}`} stroke="#7A4E32" strokeWidth={4} />)}
        {o.grapple && <Grapples x0={2300} x1={900} y={-160} t={(f - tE) / 30} />}
        {hT > 0 && <g transform={`translate(${600 - hT * 900},${60 + Math.abs(Math.sin(hT * 9)) * -40}) rotate(${hT * 400})`}><path d="M-54,0 C-60,-74 60,-74 54,0 Z" fill="#9A9AA6" stroke={LN} strokeWidth={4} /><path d="M-90,6 Q0,-12 90,6 Q0,20 -90,6 Z" fill="#7A7A86" stroke={LN} strokeWidth={4} /></g>}
      </L>
      <L>
        {fighters(o.def, f, tE, 120, 1)}
        {fig(o.who, f, tE, 120, 1, o.dirX, o.maxWalk)}
        {o.board && Array.from({ length: o.board }, (_, i) => { if (f - tE - i * 6 < 0) return null; return <g key={'bd' + i}>{fighters([['ps' + i, 'charge', 1700 + i * 60, 120 + (i % 2) * 40, 0.95]], f, tE + i * 6)}</g>; })}
        {lT > 0.5 && Array.from({ length: 3 }, (_, i) => <g key={'ld' + i}>{fighters([['ps' + (i + 6), 'charge', 2000 + i * 90, 140 + (i % 2) * 30, 0.95]], f, cueT(o, at, o.lw, 0.3) + 20 + i * 6)}</g>)}
      </L>
      <L p={1.3}><rect x={-2600} y={260} width={5200} height={40} fill="#3A2A26" stroke={LN} strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-2600 + i * 210} y={290} width={30} height={300} fill="#3A2A26" stroke={LN} strokeWidth={3} />)}<rect x={-2600} y={292} width={5200} height={18} fill="#E8B84A" /></L>
      {o.smoke && <L p={1.1}>{[0, 1].map((i) => <Puff key={i} x={-900 + i * 1800} y={-700} t={0.7 + ((f / 120 + i * 0.4) % 0.5)} s={1.2} seed={i + 12} />)}</L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. DProp: things on a dark table ----------
/** o: kind 'locket' (opens on cue) | 'birds' (chick, arrow, rooster on cue) | 'scale' (tips toward the cannon on cue; left/right labels) |
 *  'calendar' (text, a page flips on cue) | 'treaty' (two seals land on cue) | 'plan' (a fort plan rolls up on cue) | 'gold' (coins heap on cue) |
 *  'letter' (a sealed letter, title), hand (a fist comes down on cue) */
export const DProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.35);
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'locket';
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 1900, h: 1069 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.5}><rect x={-3000} y={-2000} width={6000} height={2400} fill="#2A1E1A" /><Glow x={0} y={-500} r={900} color="#FFC070" o={0.25} /></L>
      <L>
        <rect x={-1600} y={-150} width={3200} height={900} fill="#4A3020" /><path d="M-1600,-150 L1600,-150" stroke="#6A4A30" strokeWidth={14} />
        {kind === 'locket' && <Locket x={0} y={-400} s={1.25} open={E.out(rev)} />}
        {kind === 'birds' && <Birds x={0} y={-420} s={1.3} t={Math.max(0.3, clamp((f - tE + 10) / 50))} f={f} />}
        {kind === 'scale' && <Scale x={0} y={-60} s={1} tip={-0.1 + 1.1 * E.inOut(rev)} left={<text x={0} y={-30} textAnchor="middle" fontSize={50} fontWeight={800} fill="#F4E2B8" stroke={LN} strokeWidth={2}>{o.left ?? 'SHIPS'}</text>} right={<g transform="translate(0,-60)"><rect x={-120} y={-40} width={220} height={70} rx={30} fill="#3A3A44" stroke={LN} strokeWidth={4} /><circle cx={-40} cy={30} r={30} fill="#6A4A30" stroke={LN} strokeWidth={3} /><circle cx={50} cy={30} r={30} fill="#6A4A30" stroke={LN} strokeWidth={3} /></g>} />}
        {kind === 'calendar' && <g transform="translate(0,-560)"><rect x={-360} y={-320} width={720} height={640} rx={20} fill="#F2E6C8" stroke={LN} strokeWidth={6} /><rect x={-360} y={-320} width={720} height={130} rx={20} fill="#8E2638" stroke={LN} strokeWidth={6} /><text x={0} y={60} textAnchor="middle" fontSize={140} fontWeight={900} fill="#2A1E1A">{o.text ?? '+1'}</text><g transform={`translate(0,-190) scale(1,${1 - rev})`} opacity={1 - rev}><rect x={-360} y={0} width={720} height={510} fill="#F8EEDA" stroke={LN} strokeWidth={5} /><text x={0} y={300} textAnchor="middle" fontSize={120} fontWeight={900} fill="#2A1E1A">{o.from ?? ''}</text></g></g>}
        {kind === 'treaty' && <g transform="translate(0,-60)"><Farman x={0} y={0} s={1.15} seal={0} red /><circle cx={-220} cy={180} r={70 * E.back(clamp((f - tE) / 12))} fill="#C8102E" stroke={LN} strokeWidth={5} /><circle cx={220} cy={180} r={70 * E.back(clamp((f - tE - 12) / 12))} fill="#2F6B55" stroke={LN} strokeWidth={5} /></g>}
        {kind === 'plan' && <g transform="translate(0,-480)"><g transform={`scale(${1 - rev * 0.9},1)`}><rect x={-600} y={-300} width={1200} height={600} fill="#E9F2F8" stroke={LN} strokeWidth={6} />{[[-300, -100], [300, -100], [-300, 150], [300, 150]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={70} fill="none" stroke="#2E5E7E" strokeWidth={8} />)}<rect x={-300} y={-100} width={600} height={250} fill="none" stroke="#2E5E7E" strokeWidth={8} /></g>{rev > 0.8 && <rect x={-60} y={-320} width={120} height={640} rx={60} fill="#D8E4EC" stroke={LN} strokeWidth={6} />}</g>}
        {kind === 'gold' && <g transform="translate(0,-200)"><CoinHeap x={-300} y={0} s={1.4} grow={Math.max(0.3, rev)} seed={2} /><CoinHeap x={300} y={0} s={1.2} grow={clamp(rev * 1.3 - 0.3)} seed={5} />{Array.from({ length: 6 }, (_, i) => { const t = ((f + i * 9) % 40) / 40; return <Coin key={i} x={-200 + i * 80} y={-700 + t * 600} s={0.8} rot={t * 300} />; })}</g>}
        {kind === 'letter' && <g transform="translate(0,-60)"><Farman x={0} y={0} s={1.15} seal={E.back(rev)} red={!!o.red} /></g>}
        {o.hand && (() => { const t = clamp((f - tE) / 8); return <g transform={`translate(500,${-900 + t * 700})`}><path d="M-80,0 Q-90,-160 0,-180 Q90,-160 80,0 Q0,40 -80,0 Z" fill="#E6B48C" stroke={LN} strokeWidth={5} /><rect x={-70} y={-600} width={140} height={430} fill="#1E1A24" stroke={LN} strokeWidth={5} /></g>; })()}
      </L>
      {words(o, at)}
    </Scene>
  );
};
