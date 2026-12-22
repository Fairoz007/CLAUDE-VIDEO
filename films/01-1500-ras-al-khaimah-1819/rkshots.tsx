// Ras al-Khaimah 1819: this film's own shot templates (the town from the sea and from the batteries, the hill fort of
// Dhayah, the courtyard inside it, the local map, the Gulf map with zones, and its own props). Every shot moves the camera
// and every figure acts; events land on a cue word when given (o.w).
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, walk } from '../engine/acting';
import { Dhow, Fire, LN, Rocks } from './gulfkit';
import { Grove } from './duwkit';
import { FieldGun, GunSmoke, Ledger, Longboat, Musket, OmanMap, Sheet, Sloop, look } from './bbkit';
import { Archive, BeachedDhows, BigGun, Book, HillFort, Jar, LocalMap, Mortar, ShellArc, TreatyFlag, WalledTown } from './rkkit';
import { O, SK, act, cast, dark, holds, move, sandC, tw, words } from './shots';

// ---------- 1. the town of Ras al-Khaimah ----------
/** view from the sea or the beach: o.k, o.mode 'calm' | 'ready' (faces on the wall) | 'bombard' (shells on cue) | 'fallen'
 *  (flag goes up on cue) | 'burn' (beached dhows burn on cue) | 'storm' (soldiers through a breach), o.ships offshore (front),
 *  o.battery (guns in the foreground firing), o.who, o.leave (families walking out to the palms, from behind) */
export const Town = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'calm';
  const nt = dark(k);
  const p = clamp((f - tE) / 40);
  const bomb = mode === 'bombard';
  const hit = bomb ? ((f - tE) % 45 + 45) % 45 / 45 * (f > tE ? 1 : 0) : 0;
  const smoke = bomb ? 0.4 + 0.5 * clamp((f - tE) / 60) : mode === 'fallen' || mode === 'storm' ? 0.6 : mode === 'burn' ? 0.7 : 0;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 };
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} shake={bomb && f > tE ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-480} sun={nt ? null : [900, -900, 80]} moon={nt ? [-800, -900] : null} stars={nt} />
      <Clouds k={k} y={-1000} n={4} speed={6} />
      <L p={0.2}><Rocks y={-480} h={440} color={nt ? '#4A3A5A' : k === 'dusk' ? '#8A5A5A' : '#B07A55'} seed={6} /></L>
      <L p={0.35}><Grove y={-440} n={12} s={1.1} seed={4} dark={nt ? '#2A2440' : undefined} /></L>
      <L p={0.55}><WalledTown y={-200} s={0.75} f={f} hit={hit} smoke={smoke} fire={mode === 'burn' || mode === 'fallen' ? 0.6 : bomb ? clamp((f - tE - 40) / 60) * 0.7 : 0} flag={mode === 'fallen' ? p : o.flag ? 1 : 0} breach={mode === 'storm' || o.breach ? 1 : 0} dark={nt ? 0.45 : 0} faces={mode === 'ready' || o.faces} /></L>
      <L p={0.75}><Ground y={-60} color={sandC(k)} lip={nt ? '#8A7A8A' : '#FFE6B0'} />
        <BeachedDhows x0={-1500} y={-40} n={o.dn ?? 5} gap={720} s={0.55} f={f} burn={mode === 'burn' ? clamp((f - tE) / Math.max(30, len - tE - 10)) : mode === 'fallen' ? 0 : 0} dark={nt ? 0.4 : 0} />
        {bomb && [0, 1, 2].map((i) => <ShellArc key={i} x0={-2200 + i * 200} y0={300} x1={-900 + i * 700} y1={-320} t={((f - tE - i * 15) % 45) / 30} h={500} />)}
      </L>
      {o.leave && <L p={0.8}>{Array.from({ length: 6 }, (_, i) => { const wk = walk(f + i * 9, { dir: 1 }); return <Puppet key={i} look={look(['woman', 'oldman', 'girl', 'woman2', -2, 'herder'][i])} pose={{ ...EMO.worried, ...wk.pose }} x={-1300 + i * 170 + f * 2} y={20} s={0.62} frame={f + i * 5} />; })}</L>}
      {mode === 'storm' && <L p={0.85}>{Array.from({ length: 6 }, (_, i) => { const wk = walk(f + i * 8, { dir: 1, cps: 1.3 }); return <Puppet key={i} look={i === 0 ? look('off1') : look(i)} pose={{ ...EMO.determined, ...wk.pose }} x={-1200 + i * 190 + clamp((f - tE) / 80) * 500} y={60} s={0.7} frame={f + i * 5} holdR={i ? <Musket rot={-10} s={0.9} /> : undefined} />; })}</L>}
      {(o.ships ?? 0) > 0 && <L p={1.05}><Sea k={k} y={150} rows={3} gap={60} amp={8} />{Array.from({ length: o.ships }, (_, i) => <Sloop key={i} x={-900 + i * (1800 / Math.max(1, o.ships - 1)) + (o.sail ? f * 1.5 : 0)} y={360 + (i % 2) * 40} s={0.4} f={f + i * 7} seed={i + 1} dark={nt ? 0.4 : 0} furl={!o.sail} />)}</L>}
      {o.battery && <L p={1.1}><Ground y={180} color={mix2(sandC(k))} lip="#F7DDA8" />{[-700, 100].map((gx, i) => <FieldGun key={i} x={gx} y={250} s={1.1} fire={f > tE ? ((f - tE - i * 20) % 50 + 50) % 50 / 25 : 0} />)}<Mortar x={800} y={250} s={1.1} fire={f > tE ? ((f - tE - 10) % 45 + 45) % 45 / 25 : 0} />{f > tE && <GunSmoke x0={-900} x1={1000} y={60} f={f} t={clamp((f - tE) / 60)} />}{cast(o, f, tE, 260)}</L>}
      {!o.battery && (o.who ?? []).length > 0 && <L p={1.05}><Ground y={200} color={sandC(k)} lip="#F7DDA8" />{cast(o, f, tE, 260)}</L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};
const mix2 = (c: string) => c;

// ---------- 2. the hill fort of Dhayah ----------
/** o.k, o.mode 'calm' | 'flee' (people climbing up) | 'siege' (ring of soldiers, guns firing on cue) | 'breach' (wall opens on cue)
 *  | 'surrender' (white cloth on cue, people walk down) | 'blown' (dust cloud on cue, no people) */
export const Hill = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'calm';
  const nt = dark(k);
  const p = clamp((f - tE) / 40);
  const firing = mode === 'siege' || mode === 'breach';
  const hit = firing && f > tE ? ((f - tE) % 40) / 40 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -580, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} shake={firing && f > tE ? 2 : 0} vignette={nt ? 0.6 : 0.45}>
      <Sky k={k} horizon={-300} sun={nt ? null : [-800, -900, 80]} stars={nt} moon={nt ? [700, -900] : null} />
      <Clouds k={k} y={-1000} n={3} speed={5} />
      <L p={0.25}><Rocks y={-300} h={420} color={nt ? '#4A3A5A' : '#B88A60'} seed={11} /></L>
      <L p={0.55}><HillFort x={o.hx ?? 0} y={-60} s={0.95} f={f} breach={mode === 'breach' ? p : mode === 'surrender' ? 1 : 0} white={mode === 'surrender' ? p : 0} blown={mode === 'blown' ? clamp((f - tE) / 50) : 0} hit={hit} dark={nt ? 0.45 : 0} />
        {mode === 'flee' && Array.from({ length: 6 }, (_, i) => { const q = clamp((f + i * 14) / (len + 60)); const wk = walk(f + i * 7, { dir: 1 }); return <Puppet key={i} look={look(['woman', 'herder', 'girl', 'oldman', 'woman2', -3][i])} pose={{ ...EMO.worried, ...wk.pose }} x={-560 + q * 360 + (i % 2) * 40} y={-q * 300 - 10} s={0.42} frame={f + i * 5} />; })}
        {mode === 'surrender' && Array.from({ length: 6 }, (_, i) => { const q = clamp((f - tE - i * 10) / (len - tE + 20)); const wk = walk(f + i * 7, { dir: -1 }); return q > 0 ? <Puppet key={i} look={look(['oldman', 'woman', 'herder', 'girl', 'woman2', -2][i])} pose={{ ...EMO.grieving, ...wk.pose }} x={-200 - q * 340} y={-370 + q * 340} s={0.42} frame={f + i * 5} /> : null; })}
      </L>
      <L p={0.8}><Ground y={30} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F2D3A0'} /><Grove y={60} x0={-2600} x1={-900} n={4} s={1} seed={9} /><Grove y={60} x0={1000} x1={2600} n={4} s={1} seed={10} /></L>
      <L>
        {(mode === 'siege' || mode === 'breach' || o.ring) && Array.from({ length: 5 }, (_, i) => <Puppet key={'s' + i} look={i === 2 ? look('off0') : look(i + 1)} pose={i === 2 ? act(f, 'order', i, tE) : act(f, 'aim', i, tE)} x={-1100 + i * 140 + (i > 2 ? 1500 : 0)} y={160 + (i % 2) * 40} s={0.75} frame={f + i * 4} {...(i === 2 ? holds('off0', 'order') : { holdR: <Musket rot={-80} s={0.9} /> })} />)}
        {firing && [0, 1].map((i) => <BigGun key={i} x={-300 + i * 900} y={250} s={0.7} ropes={false} />)}
        {firing && f > tE && <><ShellArc x0={-100} x1={-60} y0={160} y1={-500} t={((f - tE) % 40) / 26} h={200} /><GunSmoke x0={-600} x1={900} y={120} f={f} t={clamp((f - tE) / 50)} /></>}
        {cast(o, f, tE, 200)}
      </L>
      <L p={1.3} blur={2}><Palm x={-1300} y={420} s={1.6} seed={41} dark={nt ? '#201A30' : undefined} /><Palm x={1350} y={430} s={1.5} seed={42} dark={nt ? '#201A30' : undefined} /></L>
      {k === 'noon' && <Wash color="#FFF2C0" o={o.heat ? 0.22 : 0.1} />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. inside the fort: the crowded courtyard ----------
/** o.k, o.who (defaults to families), o.jars (empty water jars), o.heat, o.shells (dust falls on cue) */
export const Inside = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const nt = dark(k);
  const fam = o.who ?? [['woman', 'scared', -650], ['girl', 'scared', -470, 60, 0.7], ['oldman', 'sit', -150], ['herder', 'listen', 200], ['woman2', 'grieve', 520], [-2, 'guard', 820]];
  const quake = o.shells && f > tE && ((f - tE) % 40) < 6 ? 5 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} shake={quake} vignette={0.55}>
      <Sky k={k} horizon={-200} sun={nt ? null : [200, -1000, 90]} stars={nt} />
      <L p={0.5}><rect x={-2400} y={-900} width={4800} height={1000} fill={nt ? '#5A4A5A' : '#D2AE80'} stroke={LN} strokeWidth={6} />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-2380 + i * 160},-900 l12,-50 l26,0 l12,50 Z`} fill={nt ? '#5A4A5A' : '#D2AE80'} stroke={LN} strokeWidth={3} />)}<rect x={-2400} y={-900} width={4800} height={20} fill="#FFF8EA" opacity={0.4} />{[-1300, -300, 900].map((x, i) => <rect key={i} x={x} y={-640} width={30} height={60} rx={12} fill="#3A2A1A" />)}</L>
      <L p={0.8}><Ground y={30} color={nt ? '#7A6A6A' : '#D8B07A'} lip="#F2D3A0" />{(o.jars ?? true) && [-900, -820, 980, 1060].map((x, i) => <Jar key={i} x={x} y={120 + (i % 2) * 20} s={0.8} tip={i === 1 ? 70 : i === 3 ? -20 : 0} />)}</L>
      <L>{cast({ ...o, who: fam }, f, tE, 160, 0.95)}</L>
      {o.shells && f > tE && <L p={1.1}>{Array.from({ length: 8 }, (_, i) => { const ph = (((f - tE) / 40 + i * 0.13) % 1); return <circle key={i} cx={-900 + i * 260} cy={-900 + ph * 900} r={12 + (i % 3) * 6} fill="#C8A880" opacity={0.6 * (1 - ph)} />; })}</L>}
      {(o.heat ?? true) && !nt && <><Wash color="#FFE6A0" o={0.18} /><Glow x={200} y={-900} r={900} color="#FFF4C0" o={0.25} /></>}
      <Motes o={0.35} n={14} color="#F2DDB0" />
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the local map ----------
export const LMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const fc = o.fc ?? [100, -50];
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: o.zoom ?? 2600, h: (o.zoom ?? 2600) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><LocalMap f={f} pins={pins} routes={routes} ships={o.ships ?? 0} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the Gulf map with extras ----------
/** like MapS, plus o.zones (three powers glow on cue: 'saudi','muscat','company'), o.trucial (label), o.lit (pins pulse) */
export const MapR = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = ({ all: [300, 0], gulf: [200, -250], coast: [250, -180], oman: [700, 150], india: [900, 200], wide: [400, 0] } as Record<string, number[]>)[o.focus ?? 'gulf'] ?? [0, 0];
  const zoom = o.zoom ?? 3200;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const z = (i: number) => clamp((f - tE - i * 25) / 15);
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><OmanMap f={f} routes={routes} pins={pins} labels={o.labels ?? true} />
        {o.zones && <g>
          <ellipse cx={-700} cy={300} rx={700} ry={420} fill="#2E6B55" opacity={0.35 * z(0)} /><text x={-1000} y={360} fontFamily="Fraunces" fontWeight={900} fontSize={80} fill="#1E4A3A" opacity={z(0)}>First Saudi State</text>
          <ellipse cx={720} cy={120} rx={260} ry={200} fill="#C8102E" opacity={0.3 * z(1)} /><text x={560} y={340} fontFamily="Fraunces" fontWeight={900} fontSize={70} fill="#7A1020" opacity={z(1)}>Muscat</text>
          <path d="M1250,650 C1000,300 700,-80 445,-215" stroke="#2B3A67" strokeWidth={60} fill="none" opacity={0.35 * z(2)} /><text x={1000} y={150} fontFamily="Fraunces" fontWeight={900} fontSize={70} fill="#1E2A4A" opacity={z(2)}>East India Co.</text>
        </g>}
        {o.trucial && <text x={-50} y={-10} fontFamily="Fraunces" fontWeight={900} fontSize={88} fill="#C8102E" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke" opacity={clamp((f - tE) / 15)} letterSpacing={8}>TRUCIAL COAST</text>}
        {o.qawasim && <path d="M445,-215 C400,-170 360,-140 290,-110 M180,-530 C250,-500 330,-470 420,-470" stroke="#C8102E" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.6 * clamp((f - tE) / 20)} />}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. props of this story ----------
/** kind: records (ledger with ship names), book1986, gazetteer, warden (letter), flag (treaty flag rises on cue), treaty, chain
 *  (treaty papers in a row), archive (box opens on cue), books (both books side by side), torn (the 1814 peace paper tears) */
export const RProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'records';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: o.cw ?? 1700, h: (o.cw ?? 1700) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'records' && <g><Ledger x={0} y={-300} s={1} hi={rev} line={o.line ?? 'VIPER · SHANNON · SYLPH · MINERVA'} /></g>}
        {kind === 'book1986' && <Book x={0} y={40} s={1.05} title="THE MYTH OF|ARAB PIRACY|IN THE GULF" sub="1986" cover="#1E3A5A" />}
        {kind === 'gazetteer' && <Book x={0} y={40} s={1.05} title="GAZETTEER OF|THE PERSIAN GULF" sub="J. G. Lorimer · 1915" cover="#5A2A22" ink="#E8C878" old />}
        {kind === 'books' && <g><Book x={-380} y={40} s={0.8} title="GAZETTEER OF|THE PERSIAN GULF" sub="1915" cover="#5A2A22" ink="#E8C878" old rot={-8} /><Book x={400} y={40} s={0.8} title="THE MYTH OF|ARAB PIRACY|IN THE GULF" sub="1986" cover="#1E3A5A" rot={6} /></g>}
        {kind === 'warden' && <g><Sheet x={0} y={-330} s={0.95} rot={-2} head={o.head ?? 'BOMBAY · 1819 · F. WARDEN'} /></g>}
        {kind === 'torn' && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${(i ? 1 : -1) * rev * 160},${rev * 60}) rotate(${(i ? 1 : -1) * rev * 14})`}><clipPath id={'tc' + i}><path d={i ? 'M0,-900 L40,-600 L-20,-300 L30,0 L900,0 L900,-900 Z' : 'M0,-900 L40,-600 L-20,-300 L30,0 L-900,0 L-900,-900 Z'} /></clipPath><g clipPath={`url(#tc${i})`}><Sheet x={0} y={-330} s={0.9} rot={0} head="PEACE · 1814" /></g></g>)}</g>}
        {kind === 'treaty' && <g><Sheet x={-60} y={-330} s={0.9} rot={-3} head="GENERAL TREATY · 1820" />{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-300 + i * 110} cy={-30} r={34 * clamp(rev * 6 - i)} fill="#A8202E" stroke={LN} strokeWidth={4} />)}</g>}
        {kind === 'chain' && <g>{['1820', '1853', '1892'].map((y, i) => <g key={i} opacity={clamp(rev * 3 - i + 0.3)}><Sheet x={-520 + i * 520} y={-300 + (i % 2) * 30} s={0.55} rot={-6 + i * 6} head={'TREATY · ' + y} seed={i + 2} />{i < 2 && <path d={`M${-330 + i * 520},-150 q60,-30 140,0`} stroke="#C9A24A" strokeWidth={14} fill="none" />}</g>)}</g>}
        {kind === 'archive' && <Archive x={0} y={20} s={1} open={rev} f={f} />}
        {kind === 'flag' && <TreatyFlag x={-200} y={250} h={420} s={1.8} f={f} up={o.raise ? E.soft(rev) : 1} />}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. a sea scene with burning boats / dhows passing ----------
/** o.k, o.mode 'trade' (dhows sail, a Company sloop crosses) | 'burn' (anchored boats burn on cue) | 'short' (shots fall short) */
export const SeaR = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'trade';
  const nt = dark(k);
  const b = clamp((f - tE) / 50);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.35}>
      <Sky k={k} horizon={-120} sun={nt ? null : [700, -700, 80]} stars={nt} moon={nt ? [-700, -800] : null} />
      <Clouds k={k} y={-900} n={5} speed={10} />
      {o.coast && <L p={0.3}><Rocks y={-120} h={300} color={k === 'dusk' ? '#8A5A4A' : '#A86B45'} seed={4} /></L>}
      <L p={0.4}><Sea k={k} y={-120} rows={5} gap={44} amp={5} /></L>
      <L p={0.9}>
        {mode === 'trade' && <>{[0, 1, 2].map((i) => <Dhow key={i} x={-1100 + i * 800 + f * 2.4} y={(i % 2) * 60} s={0.7} f={f} seed={i} crew={3} />)}<Sloop x={900 - f * 2} y={-60} s={0.38} f={f} seed={4} dir={-1} /></>}
        {mode === 'burn' && [0, 1, 2].map((i) => { const bi = clamp(b * 3 - i); return <g key={i}><Dhow x={-800 + i * 700} y={40} s={0.7} f={f} seed={i} crew={0} />{bi > 0.02 && <><g transform={`translate(${-800 + i * 700},-40) scale(${bi}) translate(${800 - i * 700},40)`}><Fire x={-800 + i * 700} y={-40} s={1.4} f={f + i * 6} seed={i} /></g><Glow x={-800 + i * 700} y={-200} r={500} color="#FF7A3A" o={0.3 * bi} /></>}</g>; })}
        {mode === 'short' && <>{[0, 1, 2, 3].map((i) => <Dhow key={i} x={600 + i * 330} y={-40 + (i % 2) * 40} s={0.42} f={f} seed={i} crew={0} />)}<Sloop x={-900} y={60} s={0.6} f={f} seed={2} />{[0, 1, 2].map((i) => { const ph = (((f - tE) / 30 + i * 0.33) % 1); return f > tE ? <g key={'sp' + i}><circle cx={-500 + ph * 700} cy={-200 - Math.sin(ph * Math.PI) * 300} r={12} fill="#1A1216" />{ph > 0.85 && <path d={`M${170 + i * 30},40 q-30,-120 -60,0 M${200 + i * 30},40 q0,-160 30,0`} stroke="#F0FFFB" strokeWidth={10} fill="none" />}</g> : null; })}</>}
      </L>
      <L p={1.3}><Sea k={k} y={230} rows={3} gap={90} amp={10} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. hauling the big gun ----------
/** soldiers and sepoys pull the 24-pounder over sand on ropes */
export const Haul = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const x0 = -600 + f * 1.4;
  return (
    <Scene cam={move(f, len, { x: (o.cx ?? -250) + f * 1.4, y: -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-160} sun={[600, -700, 90]} />
      <L p={0.25}><Rocks y={-160} h={300} color="#B88A60" seed={19} /></L>
      <L p={0.5}><Grove y={-90} x0={-2600} x1={3600} n={10} s={1.1} seed={6} /></L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip="#F7DDA8" /></L>
      <L>
        {o.sea && <Sea k={k} y={-40} rows={2} gap={40} amp={5} />}
        <BigGun x={x0} y={200} s={1} roll={f * 0.03} />
        {Array.from({ length: 6 }, (_, i) => <Puppet key={i} look={i === 5 ? look('off2') : look(i)} pose={i === 5 ? act(f, 'order', i, tE) : act(f, 'pull', i, tE)} x={x0 + 500 + i * 150} y={150 + (i % 2) * 50} s={0.9} frame={f + i * 6} {...(i === 5 ? holds('off2', 'order') : {})} />)}
        {Array.from({ length: 4 }, (_, j) => <circle key={j} cx={x0 - 340 - j * 50} cy={230} r={24 + j * 8} fill="#D8B880" opacity={0.5 - j * 0.1} />)}
        {cast(o, f, tE, 180)}
      </L>
      {k === 'noon' && <Wash color="#FFE6A0" o={0.12} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. the old harbour today ----------
export const Harbour = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-150} sun={dark(k) ? null : [700, -500, 90]} stars={dark(k)} />
      <Clouds k={k} y={-900} n={4} speed={6} />
      <L p={0.3}><Rocks y={-150} h={360} color="#A86B45" seed={8} /></L>
      <L p={0.45}><Grove y={-140} n={9} s={1} seed={12} />{[-900, -400, 600, 1100].map((x, i) => <g key={i} transform={`translate(${x},-140) scale(0.5)`}><rect x={-120} y={-420} width={240} height={420} fill="#E9DCC0" stroke={LN} strokeWidth={6} /><rect x={-80} y={-500} width={160} height={90} fill="#E9DCC0" stroke={LN} strokeWidth={5} />{[-70, -10, 50].map((wx, j) => <rect key={j} x={wx - 10} y={-480} width={20} height={60} fill="#3A2A1A" />)}</g>)}</L>
      <L p={0.6}><Sea k={k} y={-120} rows={4} gap={50} amp={6} /></L>
      <L p={0.9}>{[0, 1].map((i) => <g key={i}><Dhow x={-700 + i * 900 + Math.sin(f / 40 + i) * 30} y={40 + i * 30} s={0.7} f={f} seed={i + 3} crew={2} /><TreatyFlag x={-470 + i * 900 + Math.sin(f / 40 + i) * 30} y={-110 + i * 30 + Math.sin(f / 15 + i + 3) * 9} h={200} s={0.6} f={f} /></g>)}</L>
      <L p={1.1}><Ground y={220} color={sandC(k)} lip="#F7DDA8" />{cast(o, f, tE, 300)}</L>
      {words(o, at)}
    </Scene>
  );
};
