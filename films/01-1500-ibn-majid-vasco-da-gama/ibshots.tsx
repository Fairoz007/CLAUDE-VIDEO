// Ahmad ibn Majid: shot templates. Each is a factory T(options) -> Shot. Every shot moves the camera, every figure acts,
// ships bob, flags wave, water and stars move. Events land on a cue word (o.w, or per item).
// IPort (Julfar, Malindi, Calicut, Lisbon, Mombasa, the ruins), ISea (open sea: galleons, dhows, the Indian coast rising,
// the Cape, cannon smoke), Night (a dhow at night: the kamal, the star ring, the Pole Star climbing), IRoom (study, majlis,
// Malindi pavilion, the Zamorin's hall, Lisbon palace, Paris study, archive, museum, school), IMap (the world map with
// South-East Asia and the monsoon), IObj (things on a dark table), ITitle.
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Rain, Sea, Sky } from '../engine/nature';
import { Barrel, Crate, Lantern } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { ARAB } from '../engine/text';
import { Dhow, Flag, Fort, Galleon, Rocks } from './gulfkit';
import { CoralHouse } from './fjkit';
import { WorldMap } from './sukit';
import { O, SK, dark, move, tw, words } from './shots';
import { Bale, GanjShip, MapExtra, Puff, gk } from './gskit';
import { Sack } from './bskit';
import { fig } from './gsshots';
import { BookCover, CalicutSky, JulfarSky, Kamal, LisbonSky, Manuscript, MapPlus, Pass, Ruins, Scroll, Sign, StarRing, Starship } from './ibkit';
import { LN } from './gulfkit';

type Who = [string | number, string, number, number?, number?];
const camB = (o: O, y = -400, w = 2200): Cam => ({ x: o.cx ?? 0, y: o.cy ?? y, w: o.cw ?? w, h: (o.cw ?? w) * 0.5625 });
const cueT = (o: O, at: (s: number) => number, w: string | undefined, fr: number) => at(tw(o.n, w, fr));
/** figures with two extra acts: 'kamal' (holds the board up to the sky) and 'row' (rowing) */
const ifig = (list: Who[] | undefined, f: number, tE: number, ys = 120, sc = 1, dirX?: number, maxWalk?: number) => {
  const plain = (list ?? []).filter(([, a]) => a !== 'kamal' && a !== 'row');
  const out = fig(plain as any, f, tE, ys, sc, dirX, maxWalk);
  (list ?? []).forEach(([c, a, x, y, s], i) => {
    if (a === 'kamal') out.push(<Puppet key={'k' + i} look={gk(c)} pose={{ lids: 0.2, headTilt: -10 + Math.sin(f / 40) * 2, eyeY: -0.5, lhx: 90, lhy: -410, rhx: 70, rhy: -360 }} x={x + Math.sin(f / 50) * 6} y={y ?? ys} s={(s ?? 1) * sc} frame={f + i * 5} holdL={<Kamal x={0} y={0} s={1.1} rot={0} str={0.6} />} />);
    if (a === 'row') out.push(<Puppet key={'r' + i} look={gk(c)} pose={{ lean: 10 + Math.sin(f / 7 + i) * 12, lhx: 80 + Math.sin(f / 7 + i) * 40, lhy: -230, rhx: 100 + Math.sin(f / 7 + i) * 40, rhy: -240 }} x={x} y={y ?? ys} s={(s ?? 1) * sc} frame={f + i * 5} />);
  });
  return out;
};
const crowdRow = (f: number, n: number, x0: number, y: number, gap: number, sc: number, kind: string, seed = 0, tE = 0) =>
  ifig(Array.from({ length: n }, (_, i) => { const j = i + seed; return [kind + (j % 13), ['talk', 'listen', 'nod', 'watch'][j % 4], x0 + i * gap + Math.sin(i * 5) * 30, y + (i % 2) * 30, sc] as Who; }), f, tE);

// ---------- 1. IPort: a harbour ----------
/** o: place 'julfar'|'malindi'|'calicut'|'lisbon'|'mombasa'|'ruins', k, ships [[kind 'galleon'|'dhow'|'ganj', x, s?, mode 'moor'|'arrive'|'leave']],
 *  boat [x0, x1] (a rowing boat carrying 'pilot' across from x0 to x1 by the cue), crowd n, ckind 'om'|'sw'|'pm'|'pt', who, cargo, flags (Portuguese
 *  flags rise on the ships on cue), armed (armed men on the shore), gifts, dunes (sand blowing), sunset */
export const IPort = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = cueT(o, at, o.w, 0.3);
  const place = o.place ?? 'julfar';
  const grey = place === 'lisbon' && k === 'morning';
  const ruins = place === 'ruins';
  const sandC = place === 'calicut' ? '#C8A47A' : place === 'lisbon' ? '#A8A49A' : '#E8D2A2';
  return (
    <Scene cam={move(f, len, camB(o, -400, 2300), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-160} sun={nt ? null : [o.sunX ?? -700, -660, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      <Clouds k={k} y={-940} n={4} speed={8} />
      {!ruins && <L p={0.28}><Sea k={k} y={-160} rows={3} gap={40} amp={4} /></L>}
      <L p={0.36}>
        {place === 'julfar' && <JulfarSky y={-150} s={0.5} f={f} dark={nt ? 0.45 : 0} />}
        {place === 'calicut' && <CalicutSky y={-150} s={0.5} f={f} dark={nt ? 0.45 : 0} />}
        {place === 'lisbon' && <LisbonSky y={-150} s={0.6} dark={nt ? 0.45 : 0.05} />}
        {(place === 'malindi' || place === 'mombasa') && <g>{[-1500, -1050, -600, -150, 300, 750].map((x, i) => <CoralHouse key={i} x={x} y={-150} s={0.55} seed={i + (place === 'mombasa' ? 4 : 1)} dark={nt ? 0.45 : 0} />)}{[-1750, 1000, 1500].map((x, i) => <Palm key={i} x={x} y={-150} s={0.8} seed={i + 2} />)}{place === 'malindi' && <g transform="translate(1250,-150)"><rect x={-40} y={-520} width={80} height={520} fill="#F4ECDC" stroke={LN} strokeWidth={5} /><path d="M-60,-520 L0,-620 L60,-520 Z" fill="#2F6B55" stroke={LN} strokeWidth={5} /></g>}</g>}
        {o.fort && <Fort x={-900} y={-150} s={0.55} f={f} flag="pt" color="#D8B888" dark={nt ? 0.4 : 0} />}
        {ruins && <g><path d="M-3000,-150 Q-1000,-260 0,-200 Q1200,-150 3000,-240 L3000,-120 L-3000,-120 Z" fill="#C49A68" stroke={LN} strokeWidth={4} /><Ruins y={-140} s={0.8} dark={k === 'dusk' ? 0.15 : 0} /></g>}
      </L>
      {!ruins && <L p={0.55}><Sea k={k} y={-140} rows={4} gap={44} amp={5} /></L>}
      <L p={0.8}>
        {(o.ships ?? []).map(([kind, x0, s, mode]: [string, number, number?, string?], i: number) => {
          const xx = mode === 'arrive' ? x0 + 1300 * (1 - E.out(clamp(f / Math.max(40, len * 0.85)))) : mode === 'leave' ? x0 + 1500 * E.inOut(clamp((f - 10) / Math.max(40, len))) : x0;
          const dir: 1 | -1 = mode === 'leave' ? 1 : -1;
          if (kind === 'galleon') return <g key={i}><Galleon x={xx} y={-10} s={s ?? 0.5} f={f + i * 9} seed={i + 1} dir={dir} dark={nt ? 0.4 : 0} />{o.flags && <g transform={`translate(${xx + 10 * (s ?? 0.5)},${-10 - 640 * (s ?? 0.5)})`}><Flag x={0} y={0} h={140 * (s ?? 0.5) * 2} f={f + i * 5} kind="pt" up={clamp((f - tE - i * 8) / 20)} /></g>}</g>;
          if (kind === 'ganj') return <GanjShip key={i} x={xx} y={10} s={s ?? 0.5} f={f + i * 11} dir={dir} seed={i + 1} heads={6} sailDown={mode === 'moor' ? 0.6 : 0} dark={nt ? 0.35 : 0} lights={nt} />;
          return <Dhow key={i} x={xx + (mode === 'moor' ? 0 : f * 1.4 * (mode === 'leave' ? 1 : -1))} y={-20} s={s ?? 0.35} f={f + i * 7} seed={i + 3} crew={2} dir={dir} />;
        })}
        {o.boat && (() => { const p = E.inOut(clamp((f - 6) / Math.max(30, tE + 20))); const bx = o.boat[0] + (o.boat[1] - o.boat[0]) * p; const by = -30 + Math.sin(f / 9) * 6; return <g>{ifig([['sw' + 1, 'row', bx - 170, by - 10, 0.62], [o.pilot ?? 'malemo', 'stand', bx + 30, by - 20, 0.7], ['sw' + 4, 'row', bx + 200, by - 10, 0.62]], f, tE)}<g transform={`translate(${bx},${by})`}><path d="M-300,-40 Q0,70 300,-40 L270,-90 L-270,-90 Z" fill="#7A4A2A" stroke={LN} strokeWidth={6} /><path d="M-280,-70 L280,-70" stroke="#E8C88A" strokeWidth={8} /></g><path d={`M${bx - 340},${by + 10} q60,-14 120,0 M${bx + 220},${by + 14} q60,-14 120,0`} stroke="#E6FAFF" strokeWidth={6} fill="none" opacity={0.7} /></g>; })()}
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={sandC} /><path d="M-3000,60 Q0,30 3000,60" stroke="#F4E8C8" strokeWidth={12} fill="none" opacity={ruins ? 0 : 1} />
        {ruins && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-2400 + i * 900 + ((f * 3) % 900)},${120 + i * 40} q120,-30 240,0`} stroke="#F4E2B8" strokeWidth={8} fill="none" opacity={0.6} />)}
        {o.cargo && <>{[0, 1, 2].map((i) => <Bale key={i} x={-900 + i * 280} y={150 + (i % 2) * 20} s={0.8} c={['#E9DDC4', '#C9D8E0', '#E8C8A0'][i]} />)}<Sack x={-100} y={160} s={1.2} /><Crate x={300} y={150} s={1.1} /></>}
        {o.gifts && [0, 1, 2].map((i) => { const p = E.back(clamp((f - tE - i * 8) / 14)); return <g key={i} transform={`translate(${-300 + i * 300},${150}) scale(${p})`}>{i === 1 ? <Crate x={0} y={0} s={1} /> : <Bale x={0} y={0} s={0.8} c={i ? '#C9D8E0' : '#E8C8A0'} />}</g>; })}
        {(o.crowd ?? 0) > 0 && crowdRow(f, o.crowd, o.crowdX ?? -1500, 110, o.crowdGap ?? 200, 0.78, o.ckind ?? 'om', 0, tE)}
        {o.armed && ifig([['sw2', 'guard', o.armedX ?? 600, 150, 0.9], ['sw5', 'raise', (o.armedX ?? 600) + 220, 170, 0.9], ['sw7', 'angry', (o.armedX ?? 600) + 440, 150, 0.9]], f, tE)}
        {ifig(o.who, f, tE, 190, 0.95, o.dirX, o.maxWalk)}
      </L>
      {o.mist && <Wash color="#C8D0D8" o={0.2} mode="screen" />}
      {grey && <Wash color="#3A4A5A" o={0.12} />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. ISea: the open sea ----------
/** o: k, galleons [x...] (gs scale, sail moves them, dir), dhows [x...], ganj [x...], coast 'ghats' (mountains rise out of the haze by the cue) |
 *  'cape' (a dark headland) | 'swahili' (a coral town far off), storm, fire (galleon flashes and smoke on cue), victim (a dhow under smoke, a small
 *  boat rowing away), sweep (stars wheel at night), gulls, big */
export const ISea = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const storm = !!o.storm;
  const tE = cueT(o, at, o.w, 0.35);
  const rise = o.coast === 'ghats' ? E.out(clamp((f - tE + 10) / 50)) : 1;
  const fire = o.fire ? (f - tE) / 30 : -1;
  return (
    <Scene cam={move(f, len, camB(o, -380, 2400), o.v ?? 0)} shake={storm ? 1.5 : fire > 0 && fire < 0.3 ? 3 : 0} vignette={nt || storm ? 0.6 : 0.36}>
      <Sky k={storm ? 'storm' : k} horizon={-120} sun={nt || storm ? null : [o.sunX ?? 800, -620, 80]} moon={nt ? [-700, -800] : null} stars={nt} />
      {nt && o.sweep && <g>{Array.from({ length: 40 }, (_, i) => { const a = f / 300 + i * 0.7; const r = 300 + (i % 8) * 140; return <circle key={i} cx={Math.cos(a) * r} cy={-1100 + Math.sin(a) * r * 0.5} r={3 + (i % 3)} fill="#FFF4DC" opacity={0.6} />; })}</g>}
      <Clouds k={storm ? 'storm' : k} y={-900} n={storm ? 8 : 4} speed={storm ? 30 : 8} />
      <L p={0.3}>
        {o.coast === 'ghats' && <g transform={`translate(0,${(1 - rise) * 260})`} opacity={0.25 + 0.75 * rise}>{[[-2200, 320], [-1300, 460], [-400, 380], [500, 500], [1400, 400], [2300, 440]].map(([x, h], i) => <path key={i} d={`M${x - 700},-120 L${x},${-120 - h} L${x + 700},-120 Z`} fill={i % 2 ? '#6A8A6A' : '#5A7A60'} stroke={LN} strokeWidth={4} />)}<rect x={-3000} y={-200} width={6000} height={80} fill="#4A7A4A" /></g>}
        {o.coast === 'cape' && <path d="M-1600,-120 L-1400,-300 L-1300,-560 L-500,-580 L-380,-420 L-200,-380 L0,-120 Z" fill={storm ? '#4A4A5A' : '#7A6A5A'} stroke={LN} strokeWidth={5} />}
        {o.coast === 'swahili' && <g>{[-900, -600, -300, 0].map((x, i) => <CoralHouse key={i} x={x} y={-130} s={0.3} seed={i + 1} />)}<Palm x={-1100} y={-130} s={0.5} seed={2} /></g>}
      </L>
      {o.coast === 'ghats' && <Wash color="#E8E0D0" o={0.3 * (1 - rise)} mode="screen" />}
      <L p={0.45}><Sea k={storm ? 'storm' : k} y={-120} rows={5} gap={46} amp={storm ? 22 : 5} speed={storm ? 3 : 1} /></L>
      <L p={0.8}>
        {(o.dhows ?? []).map((x: number, i: number) => <Dhow key={'d' + i} x={x + (o.still ? 0 : f * 1.6)} y={-10 + (i % 2) * 30} s={o.ds ?? 0.45} f={f + i * 7} seed={i + 2} crew={2} />)}
        {(o.ganj ?? []).map((x: number, i: number) => <GanjShip key={'g' + i} x={x + f * 1.2} y={0} s={o.ns ?? 0.45} f={f + i * 9} seed={i + 3} heads={5} lights={nt} dark={nt ? 0.35 : 0} />)}
        {o.victim && <g><Dhow x={o.victim} y={0} s={0.5} f={f} seed={5} crew={0} />{fire > 0 && <Puff x={o.victim} y={-300} t={clamp(fire * 0.6)} s={1.6} seed={3} color="#8A7A7A" />}<g transform={`translate(${o.victim + 200 + clamp((f - tE) / 80) * 500},120)`}><path d="M-130,0 Q0,50 130,0 L110,-20 L-110,-20 Z" fill="#7A4A2A" stroke={LN} strokeWidth={4} /></g>{ifig([['om2', 'row', o.victim + 130 + clamp((f - tE) / 80) * 500, 100, 0.4], ['om5', 'row', o.victim + 260 + clamp((f - tE) / 80) * 500, 100, 0.4]], f, tE)}</g>}
        {(o.galleons ?? []).map((x: number, i: number) => { const gx = x + (o.sail ? f * 1.8 * (o.dir ?? 1) : 0); const s = (o.gs ?? 0.6) * (i % 2 ? 0.85 : 1); return <g key={'p' + i}><Galleon x={gx} y={(i % 2) * 30} s={s} f={f + i * 9} seed={i + 1} dir={o.dir ?? 1} dark={nt ? 0.4 : storm ? 0.2 : 0} />{fire >= 0 && [0, 1, 2].map((j) => { const t = fire - j * 0.15 - i * 0.1; return t > 0 ? <g key={j}><Glow x={gx + (o.dir ?? 1) * (-150 + j * 150) * s} y={-20} r={160 * s} color="#FFB060" o={t < 0.1 ? t * 5 : clamp(0.5 - (t - 0.1))} /><Puff x={gx + (o.dir ?? 1) * ((-150 + j * 150) * s + 120)} y={-30} t={t} s={s * 1.2} seed={j + i} /></g> : null; })}</g>; })}
      </L>
      <L p={1.3}><Sea k={storm ? 'storm' : k} y={230} rows={3} gap={90} amp={storm ? 34 : 10} speed={storm ? 3 : 1} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {storm && <><Rain amount={1} /><Wash color="#1a2440" o={0.25} /></>}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {o.fog && <Wash color="#D8DCE2" o={0.35 + 0.15 * clamp(f / len)} mode="screen" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. Night: on a dhow at night ----------
/** o: who (one 'kamal' figure holds the board up), star (the Pole Star; climb raises it over the shot), ring (the 32-point ring draws on by the cue),
 *  close (a close look at the board against the sky), inset (a small map: a ship climbs north as the star rises), lamp, prayer (figures with hands raised, dawn) */
export const Night = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'night'] ?? 'night';
  const tE = cueT(o, at, o.w, 0.3);
  const climb = o.climb ? E.inOut(clamp((f - tE) / Math.max(30, len - tE - 10))) : 0;
  const sy = (o.starY ?? -1000) - climb * 260;
  const sx = o.starX ?? 300;
  const tw2 = 0.75 + 0.25 * Math.sin(f / 6);
  if (o.close) return (
    <Scene cam={move(f, len, { x: 0, y: -560, w: 1500, h: 844 }, o.v ?? 0)} vignette={0.6}>
      <Sky k="night" horizon={-60} sun={null} moon={null} stars />
      <L p={0.4}><Sea k="night" y={-60} rows={4} gap={44} amp={5} /></L>
      <L p={0.7}><circle cx={sx} cy={sy} r={22} fill="#FFF8E0" opacity={tw2} /><Glow x={sx} y={sy} r={110} color="#FFF4DC" o={0.45 * tw2} />{[[-200, 120], [-380, 260], [-120, 300], [-520, 120]].map(([dx, dy], i) => <circle key={i} cx={sx + dx} cy={sy + dy} r={9} fill="#EAF2FF" opacity={0.8} />)}</L>
      <L>
        <g transform={`translate(${sx},${sy + 90 + climb * 0})`}><rect x={-160} y={-100} width={320} height={210} rx={10} fill="#B07A44" stroke={LN} strokeWidth={6} /><rect x={80} y={-100} width={80} height={210} fill="#8A5A30" /></g>
        <path d={`M${sx},${sy + 100} L${sx - 900},${sy + 560}`} stroke="#EFE2C6" strokeWidth={8} />
        {[0.3, 0.45, 0.6, 0.75].map((q, i) => <circle key={i} cx={sx - 900 * q} cy={sy + 100 + 460 * q} r={16} fill="#EFE2C6" stroke={LN} strokeWidth={3} />)}
        {[-1, 1].map((d) => <path key={d} d={`M${sx + d * 175},${sy + 160} q${d * 40},40 ${d * 10},120`} stroke="#8E5B40" strokeWidth={56} strokeLinecap="round" fill="none" />)}
      </L>
      <Wash color="#1a1440" o={0.2} />
      {words(o, at)}
    </Scene>
  );
  const ring = o.ring ? clamp((f - tE) / 40) : 0;
  const dawn = k === 'dawn';
  return (
    <Scene cam={move(f, len, camB(o, -480, 2100), o.v ?? 0)} vignette={0.6}>
      <Sky k={k} horizon={-60} sun={dawn ? [-900, -80, 90] : null} moon={null} stars={!dawn} />
      {!dawn && <L p={0.2}><circle cx={sx} cy={sy} r={20} fill="#FFF8E0" opacity={tw2} /><Glow x={sx} y={sy} r={140} color="#FFF4DC" o={0.4 * tw2} />{o.ring && <StarRing cx={0} cy={-120} r={1500} t={ring} f={f} />}</L>}
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} /></L>
      <L p={0.8}>
        <g transform={`rotate(${Math.sin(f / 31) * 1.2})`}>
          <g transform="translate(-700,-200)"><rect x={-20} y={-1400} width={40} height={1400} fill="#5A3A2A" stroke={LN} strokeWidth={4} transform="rotate(6 0 0)" /><path d={`M-900,-300 L500,-1400 Q${260 + Math.sin(f / 14) * 20},-800 200,-220 Z`} fill={dawn ? '#F6EBD2' : '#C8C0B8'} stroke={LN} strokeWidth={5} /><path d="M-900,-300 L500,-1400" stroke="#5A3A2A" strokeWidth={20} /></g>
        </g>
        <rect x={-2400} y={-200} width={4800} height={1200} fill="#8A6040" />
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M-2400,${-200 + i * 40} L2400,${-200 + i * 40}`} stroke="#6A4A30" strokeWidth={4} />)}
        {o.lamp && <><Lantern x={o.lampX ?? 900} y={-520} s={1.3} swing={10} /><Glow x={o.lampX ?? 900} y={-420} r={600} color="#FFC060" o={0.35} /></>}
      </L>
      <L>{ifig(o.who, f, tE, 130, 1, o.dirX)}</L>
      <L p={1.3}><rect x={-2600} y={260} width={5200} height={40} fill="#4A3020" stroke={LN} strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-2600 + i * 210} y={290} width={30} height={300} fill="#4A3020" stroke={LN} strokeWidth={3} />)}</L>
      {o.inset && <L p={1}><g transform={`translate(${o.insetX ?? 700},-860)`}><rect x={-260} y={-260} width={520} height={520} rx={18} fill="#2FA3B5" stroke="#FFF4DC" strokeWidth={8} /><path d="M-260,-260 L60,-260 L40,-120 L-40,-40 L-140,-60 L-260,0 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={5} /><path d="M120,260 L140,100 L200,-40 L260,-60 L260,260 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={5} /><path d="M40,200 L40,-60" stroke="#FFF4DC" strokeWidth={5} strokeDasharray="14 10" /><g transform={`translate(40,${200 - climb * 240})`}><path d="M-26,10 L26,10 L16,24 L-16,24 Z" fill="#7A4A2A" /><path d="M0,10 L0,-30 L20,6 Z" fill="#F6EBD2" stroke={LN} strokeWidth={3} /></g><text x={0} y={-200} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={44} fill="#FFF4DC">N ↑</text></g></L>}
      {!dawn && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. IRoom ----------
/** o: kind 'study'|'majlis'|'malindi'|'zamorin'|'lisbon'|'paris'|'archive'|'museum'|'school'|'courtyard'|'quay', who, desk (writing desk with an open
 *  book), books (a pile that grows on cue: o.books n), chart (wall chart text), case (glass case with a book), shelfBoxes */
export const IRoom = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.3);
  const kind = o.kind ?? 'study';
  const floor = ({ study: '#6A3A2E', majlis: '#8A4A34', malindi: '#D8C49A', zamorin: '#7A4A2E', lisbon: '#6A5A4A', paris: '#5A3A2A', archive: '#4A3A30', museum: '#5A5A60', school: '#7A6A5A', courtyard: '#D8B888', quay: '#B8A07A' } as Record<string, string>)[kind] ?? '#6A4A36';
  const lampLit = kind === 'study' || kind === 'archive' || kind === 'majlis' || o.night;
  const pile = o.books ? Math.round(clamp((f - tE) / 50) * o.books) : 0;
  return (
    <Scene cam={move(f, len, camB(o, -420 + Math.max(0, 1800 - (o.cw ?? 1900)) * 0.55, 1900), o.v ?? 0)} vignette={lampLit ? 0.62 : 0.46}>
      <L p={0.5}>
        {kind === 'study' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#4A2E24" /><path d="M-500,-150 L-500,-800 Q-500,-1050 0,-1120 Q500,-1050 500,-800 L500,-150 Z" fill="#1E2A4A" stroke="#C9A24A" strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-380 + rnd(i) * 760} cy={-1000 + rnd(i + 9) * 760} r={3 + rnd(i + 3) * 4} fill="#FFF4DC" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}{[-1300, 1300].map((x, i) => <g key={i}>{Array.from({ length: 4 }, (_, r) => <g key={r}><rect x={x - 300} y={-950 + r * 220} width={600} height={20} fill="#2E1C14" />{Array.from({ length: 7 }, (_, b) => <rect key={b} x={x - 280 + b * 80} y={-950 + r * 220 - 140} width={60} height={140} fill={['#7A2A2A', '#2E4A3A', '#C9A24A', '#5A3A22'][(b + r) % 4]} stroke={LN} strokeWidth={2} />)}</g>)}</g>)}<Glow x={0} y={-300} r={800} color="#FFC060" o={0.32} /></>}
        {kind === 'majlis' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#E0C49A" />{[-1200, 0, 1200].map((x, i) => <path key={i} d={`M${x - 250},-100 L${x - 250},-700 Q${x},-950 ${x + 250},-700 L${x + 250},-100 Z`} fill={i === 1 ? '#5A3A22' : '#9FD0E8'} stroke={LN} strokeWidth={6} />)}<Lantern x={600} y={-820} s={1.3} swing={8} /><Glow x={600} y={-700} r={700} color="#FFC060" o={0.3} /></>}
        {kind === 'malindi' && <><Sky k="morning" horizon={-150} sun={[-800, -700, 80]} moon={null} /><Sea k="morning" y={-150} rows={3} gap={40} amp={4} />{[-1700, 1700].map((x, i) => <Palm key={i} x={x} y={-100} s={1.2} seed={i + 4} />)}{[-900, 900].map((x) => <rect key={x} x={x - 30} y={-1100} width={60} height={1160} fill="#8A5A30" stroke={LN} strokeWidth={4} />)}<path d={`M-1100,-1080 L1100,-1080 L1000,-900 Q0,${-860 + Math.sin(f / 20) * 10} -1000,-900 Z`} fill="#C8402E" stroke={LN} strokeWidth={5} />{[-800, -400, 0, 400, 800].map((x) => <path key={x} d={`M${x},-1080 L${x},-880`} stroke="#F4E8C8" strokeWidth={14} />)}</>}
        {kind === 'zamorin' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A3A26" />{[-1400, -700, 0, 700, 1400].map((x) => <g key={x}><rect x={x - 50} y={-1200} width={100} height={1260} fill="#8A5A30" stroke={LN} strokeWidth={5} /><rect x={x - 70} y={-1200} width={140} height={60} fill="#C9A24A" stroke={LN} strokeWidth={4} /></g>)}<path d="M-3000,-1200 L0,-1500 L3000,-1200 Z" fill="#A8442E" stroke={LN} strokeWidth={6} />{[-1050, -350, 350, 1050].map((x, i) => <Lantern key={i} x={x} y={-900} s={1} swing={6} />)}<Glow x={0} y={-500} r={1100} color="#FFC060" o={0.25} /></>}
        {kind === 'lisbon' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#C8BCA4" />{[-1100, -400, 400, 1100].map((x) => <path key={x} d={`M${x - 200},60 L${x - 200},-800 Q${x},-1000 ${x + 200},-800 L${x + 200},60`} fill="none" stroke="#A89A80" strokeWidth={40} />)}<Flag x={-1500} y={-150} h={480} f={f} kind="pt" /><rect x={-300} y={-900} width={600} height={500} fill="#7A2A2A" stroke="#C9A24A" strokeWidth={10} /><path d="M0,-850 V-450 M-200,-650 H200" stroke="#F4F0E6" strokeWidth={40} /></>}
        {kind === 'paris' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3E4A3E" />{[-700, 700].map((x) => <g key={x}><rect x={x - 220} y={-1150} width={440} height={900} fill="#BFD6E2" stroke="#E8E0D0" strokeWidth={20} /><path d={`M${x},-1150 V-250 M${x - 220},-700 H${x + 220}`} stroke="#E8E0D0" strokeWidth={12} /></g>)}{Array.from({ length: 3 }, (_, r) => <g key={r}><rect x={-350} y={-950 + r * 230} width={700} height={18} fill="#2E1C14" />{Array.from({ length: 8 }, (_, b) => <rect key={b} x={-330 + b * 82} y={-950 + r * 230 - 150} width={64} height={150} fill={['#7A2A2A', '#2E4A3A', '#2E3A5A', '#5A3A22'][(b + r) % 4]} stroke={LN} strokeWidth={2} />)}</g>)}</>}
        {kind === 'archive' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3A2E28" />{[-1500, -500, 500, 1500].map((x, i) => <g key={i}>{Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={x - 380} y={-1100 + r * 220} width={760} height={18} fill="#2A1E18" />{Array.from({ length: 6 }, (_, b) => <rect key={b} x={x - 360 + b * 120} y={-1100 + r * 220 - 120} width={100} height={120} fill={['#C8B48A', '#B8A47A', '#D8C49A'][(b + r + i) % 3]} stroke={LN} strokeWidth={2} />)}</g>)}</g>)}<Glow x={0} y={-400} r={700} color="#FFC060" o={0.3} /></>}
        {kind === 'museum' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#2E3440" />{[-1400, 1400].map((x) => <rect key={x} x={x - 70} y={-1300} width={140} height={1360} fill="#E8E4DC" stroke={LN} strokeWidth={5} />)}<Glow x={0} y={-700} r={700} color="#FFF4DC" o={0.3} /></>}
        {kind === 'school' && <><rect x={-3000} y={-2000} width={6000} height={2060} fill="#D8CCAA" /><rect x={-700} y={-860} width={1400} height={560} fill="#2E4A3A" stroke="#7A5A3A" strokeWidth={24} /><text x={0} y={-740} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={64} fill="#F4F0E6">{o.chart ?? ''}</text><path d="M-500,-560 C-300,-620 300,-500 500,-580" stroke="#F4F0E6" strokeWidth={8} fill="none" strokeDasharray="18 14" /></>}
        {kind === 'quay' && <><Sky k="gold" horizon={-150} sun={[700, -650, 80]} moon={null} /><Sea k="gold" y={-150} rows={4} gap={44} amp={5} /><Galleon x={500 + Math.sin(f / 60) * 20} y={-120} s={0.35} f={f} /><Dhow x={-700} y={-110} s={0.3} f={f} crew={1} /></>}
        {kind === 'courtyard' && <><Sky k="morning" horizon={-150} sun={[700, -700, 80]} moon={null} /><rect x={-3000} y={-900} width={6000} height={960} fill="#D2A877" stroke={LN} strokeWidth={5} /><path d="M-300,60 L-300,-500 Q0,-700 300,-500 L300,60 Z" fill="#5A3A22" stroke={LN} strokeWidth={6} /><Palm x={-1300} y={-600} s={1.2} seed={3} /><Palm x={1400} y={-600} s={1.1} seed={5} /></>}
      </L>
      <L>
        <rect x={-2400} y={60} width={4800} height={1200} fill={floor} />
        {kind === 'majlis' && [-900, 900].map((x) => <rect key={x} x={x - 400} y={20} width={800} height={90} rx={30} fill="#8E2638" stroke={LN} strokeWidth={5} />)}
        {kind === 'malindi' && <g transform="translate(0,40)"><rect x={-300} y={-120} width={600} height={120} fill="#C9A24A" stroke={LN} strokeWidth={6} /><rect x={-280} y={-180} width={560} height={70} rx={30} fill="#2F6B55" stroke={LN} strokeWidth={5} /></g>}
        {kind === 'zamorin' && <g transform="translate(0,40)"><rect x={-340} y={-200} width={680} height={200} fill="#C9A24A" stroke={LN} strokeWidth={6} /><path d="M-360,-640 Q0,-820 360,-640 L360,-200 L-360,-200 Z" fill="#8E2638" stroke={LN} strokeWidth={5} opacity={0.85} /></g>}
        {o.desk && <><rect x={(o.deskX ?? 0) - 500} y={-30} width={1000} height={90} fill="#4A2A1E" stroke={LN} strokeWidth={5} /><g transform={`translate(${o.deskX ?? 0},-40) scale(0.32)`}><Manuscript x={0} y={0} kind={o.desk === true ? 'stars' : o.desk} f={f} /></g><Lantern x={(o.deskX ?? 0) + 380} y={-160} s={0.8} swing={4} /></>}
        {pile > 0 && Array.from({ length: pile }, (_, i) => <rect key={i} x={(o.pileX ?? -900) - 160 + (i % 2) * 14} y={40 - i * 34} width={320} height={32} fill={['#7A2A2A', '#2E4A3A', '#C9A24A', '#5A3A22', '#2E3A5A'][i % 5]} stroke={LN} strokeWidth={3} />)}
        {o.case && <g transform="translate(0,40)"><rect x={-420} y={-200} width={840} height={200} fill="#3A3440" stroke={LN} strokeWidth={5} /><g transform="translate(0,-210) scale(0.42)"><Manuscript x={0} y={0} kind="verse" title={o.case === true ? undefined : o.case} f={f} /></g><rect x={-400} y={-560} width={800} height={360} fill="#BFE6F2" opacity={0.22} stroke="#E8F4F8" strokeWidth={5} /><Glow x={0} y={-350} r={420} color="#FFF4DC" o={0.3} /></g>}
        {ifig(o.who, f, tE, 170, 1, o.dirX, o.maxWalk)}
      </L>
      {o.night && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. IMap: the world map ----------
const FOC: Record<string, [number, number]> = {
  all: [-300, -150], world: [-300, -200], gulf: [1110, -270], ocean: [1200, 60], eafrica: [880, 280], portugal: [60, -480], route: [640, 60],
  malabar: [1400, -40], asia: [1450, 0], europe: [300, -560], red: [800, -260], arabia: [1140, -150], afr: [520, 240],
};
/** o: focus, zoom, routes {k: 'draw'|n}, pins [] (pop in order on cue), left [], below [], ship [route, 'go'|n], monsoon (arrows from the cue), mx, my */
export const IMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.2);
  const fc = FOC[o.focus ?? 'all'] ?? FOC.all;
  const z = o.zoom ?? 2400;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 10) / 12)); });
  const prog = (v: any, d = 0.75) => (v === 'draw' ? clamp((f - tE) / Math.max(20, len * d)) : (v as number));
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = prog(v); });
  const ship: [string, number] | undefined = o.ship ? [o.ship[0], o.ship[1] === 'go' ? prog('draw') : o.ship[1]] : undefined;
  return (
    <Scene cam={move(f, len, { x: o.mx ?? fc[0], y: o.my ?? fc[1], w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><WorldMap f={f} routes={routes} pins={{}} ship={ship} labels={false} />
        <MapPlus f={f} monsoon={o.monsoon ? clamp((f - tE) / 24) : 0} />
        <MapExtra f={f} ps={Math.max(0.12, z / 3600)} pins={pins} left={o.left ?? []} below={o.below ?? []} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. IObj: things on a dark table ----------
/** o: kind 'book' (title, page kind, flips on cue) | 'cover' (title, sub) | 'scroll' (title, ships) | 'volumes' | 'names' (two plates slide together on cue) |
 *  'pass' | 'sign' (text) | 'kamal' | 'chain' (sailors back through time) | 'page' (a chronicle page) | 'papers' (magazines fan out) | 'pepper' (price tag) |
 *  'starship' (label) | 'stack' (a pile of books grows) | 'gifts' */
export const IObj = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = cueT(o, at, o.w, 0.35);
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'book';
  const space = kind === 'starship';
  return (
    <Scene cam={move(f, len, { x: 0, y: -320, w: o.cw ?? 1800, h: (o.cw ?? 1800) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={space ? '#0E1024' : o.bg ?? '#2A1A24'} />{space ? Array.from({ length: 80 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 3000 - f * (1 + (i % 3))} cy={-1300 + rnd(i + 5) * 1800} r={2 + (i % 3)} fill="#FFF4DC" opacity={0.7} />) : <Glow x={0} y={-300} r={850} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} />}</L>
      <L>{!space && <rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />}
        {kind === 'book' && <Manuscript x={0} y={40} s={1.05} title={o.title} kind={o.page ?? 'stars'} flip={o.flip ? clamp((f - tE) / 14) : 0} f={f} />}
        {kind === 'cover' && <g transform={`translate(0,${60 + (1 - E.out(clamp(f / 20))) * 80})`}><BookCover x={0} y={0} s={0.95} title={o.title ?? ''} sub={o.sub} c={o.c ?? '#2E4A3A'} /></g>}
        {kind === 'scroll' && <Scroll x={0} y={40} s={1} open={E.out(clamp((f - 4) / 30))} title={o.title} ships={o.ships} />}
        {kind === 'volumes' && [0, 1, 2].map((i) => { const p = E.back(clamp((f - tE - i * 9) / 14)); return <g key={i} transform={`translate(${-420 + i * 420},${60 + (1 - p) * 80}) scale(${0.3 + 0.7 * p})`} opacity={clamp(p * 2)}><BookCover x={0} y={0} s={0.6} title={['VOL. I', 'VOL. II', 'VOL. III'][i]} sub="Ibn Majid" c={['#5A1E2A', '#2E3A5A', '#2E4A3A'][i]} /></g>; })}
        {kind === 'names' && (() => { const p = E.inOut(rev); return <g>{[0, 1].map((i) => <g key={i} transform={`translate(${(i ? 1 : -1) * (760 - p * 340)},-420)`}><rect x={-330} y={-90} width={660} height={180} rx={16} fill="#FFF4DC" stroke={LN} strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={62} fill="#2a1420">{i ? 'IBN MAJID' : 'MALEMO CANA'}</text></g>)}<text x={0} y={-130} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={130} fill="#D7263D" opacity={clamp((rev - 0.7) * 4)}>SAME MAN?</text></g>; })()}
        {kind === 'pass' && <Pass x={0} y={80} s={1} seal={rev} />}
        {kind === 'sign' && <g><Sign x={-500} y={160} s={0.9} text={o.text ?? 'IBN MAJID ST'} /><g transform="translate(500,160)"><rect x={-360} y={-560} width={720} height={560} fill="#E8DCC4" stroke={LN} strokeWidth={5} /><rect x={-120} y={-380} width={240} height={380} fill="#5A3A22" stroke={LN} strokeWidth={5} /><rect x={-300} y={-520} width={600} height={100} fill="#1E5A8A" stroke={LN} strokeWidth={4} /><text x={0} y={-450} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={40} fill="#FFF4DC">IBN MAJID SCHOOL</text></g><g transform={`translate(0,${260})`}><Dhow x={Math.sin(f / 40) * 40} y={0} s={0.5} f={f} crew={1} /></g></g>}
        {kind === 'kamal' && <g><Kamal x={200} y={-300} s={2.4} rot={-6 + Math.sin(f / 30) * 2} str={1} /><circle cx={200} cy={-470 - rev * 40} r={22} fill="#FFF8E0" /><Glow x={200} y={-470 - rev * 40} r={120} color="#FFF4DC" o={0.4} /></g>}
        {kind === 'chain' && Array.from({ length: 9 }, (_, i) => { const p = clamp(rev * 3 - i * 0.25); return <g key={i} opacity={p * (1 - i * 0.08)}>{ifig([[i % 3 === 0 ? 'om' + i : i % 3 === 1 ? 'malemo' : 'majidO', 'nod', 900 - i * 240, 150 - i * 10, 0.75 - i * 0.04]], f + i * 9, 0)}</g>; })}
        {kind === 'page' && <g><g transform="rotate(-3)"><rect x={-520} y={-760} width={1040} height={820} fill="#F2E6C8" stroke={LN} strokeWidth={6} /><text x={0} y={-660} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={54} fill="#2a1420">{o.title ?? 'CRÓNICA'}</text>{Array.from({ length: 13 }, (_, j) => <rect key={j} x={-440} y={-600 + j * 44} width={880 * (0.55 + rnd(j + 2) * 0.45) * clamp(rev * 1.5 + 0.3 - j * 0.04)} height={12} fill="#5A5048" opacity={0.55} />)}{o.hi && <rect x={-450} y={-340} width={700} height={30} fill="#F2D58A" opacity={0.6 * rev} />}</g></g>}
        {kind === 'papers' && Array.from({ length: 5 }, (_, i) => { const p = E.out(clamp(rev * 1.5 - i * 0.12)); return <g key={i} transform={`translate(${(i - 2) * 330 * p},${40}) rotate(${(i - 2) * 10 * p})`}><rect x={-260} y={-700} width={520} height={680} fill={['#F4ECDC', '#E8DCC4', '#F2E6CC', '#EDE2CC', '#F6F0E2'][i]} stroke={LN} strokeWidth={5} /><rect x={-220} y={-660} width={440} height={70} fill="#2a1420" /><text x={0} y={-610} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={34} fill="#FFF4DC">{['GEOGRAPHY', 'HISTORY', 'MAGAZINE', 'ATLAS', 'SCHOOL'][i]}</text>{Array.from({ length: 9 }, (_, j) => <rect key={j} x={-220} y={-560 + j * 48} width={440 * (0.5 + rnd(j + i * 7) * 0.5)} height={12} fill="#5A5048" opacity={0.5} />)}</g>; })}
        {kind === 'pepper' && <g>{[-500, -150, 200].map((x, i) => <Sack key={i} x={x} y={140} s={1.6} c={['#5A3A2A', '#7A2A2A', '#8A6A3A'][i]} />)}<g transform={`translate(520,-250) rotate(${8 + Math.sin(f / 12) * 4}) scale(${E.back(rev)})`}><rect x={-200} y={-90} width={400} height={180} rx={20} fill="#FFF4DC" stroke={LN} strokeWidth={6} /><text x={0} y={30} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#D7263D">$$$</text></g></g>}
        {kind === 'gifts' && [0, 1, 2, 3].map((i) => { const p = E.back(clamp((f - tE - i * 7) / 12)); return <g key={i} transform={`translate(${-600 + i * 400},${120}) scale(${p})`}>{i === 0 ? <Bale x={0} y={0} s={1.2} c="#C8402E" /> : i === 1 ? <g><rect x={-100} y={-160} width={200} height={160} fill="#C9A24A" stroke={LN} strokeWidth={5} /><text x={0} y={-60} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={46} fill="#2a1420">HATS</text></g> : i === 2 ? <Barrel x={0} y={0} s={1.6} /> : <Bale x={0} y={0} s={1} c="#E9DDC4" />}</g>; })}
        {kind === 'starship' && <Starship x={-600 + f * 3} y={-380 + Math.sin(f / 30) * 20} s={1.1} f={f} label={o.label} />}
        {kind === 'stack' && Array.from({ length: Math.round(clamp(rev * 1.2) * 14) }, (_, i) => <rect key={i} x={-260 + (i % 2) * 20} y={40 - i * 40} width={520} height={38} fill={['#7A2A2A', '#2E4A3A', '#C9A24A', '#5A3A22', '#2E3A5A'][i % 5]} stroke={LN} strokeWidth={4} />)}
      </L>
      {!space && <Motes o={0.4} n={14} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. title card ----------
export const ITitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><Sky k="night" horizon={200} sun={null} moon={null} stars /><circle cx={420} cy={-860} r={18} fill="#FFF8E0" /><Glow x={420} y={-860} r={130} color="#FFF4DC" o={0.4} /></L>
      <L p={0.6}><Sea k="night" y={260} rows={3} gap={60} amp={8} /><g opacity={0.65}><Dhow x={-500 + f * 1.2} y={300} s={0.45} f={f} crew={1} /><Galleon x={700 + f * 0.6} y={320} s={0.25} f={f} dark={0.55} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'أحمد بن ماجد'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={78} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'AHMAD IBN MAJID · 1498'}</text>
      </L>
      <Wash color="#1a1440" o={0.2} />
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { Fort, Rocks };
