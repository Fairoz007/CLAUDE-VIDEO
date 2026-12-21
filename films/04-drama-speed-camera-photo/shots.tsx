// The Speed Camera Photo: shot templates (grown from the Spare Tyre templates). Each template is a factory T(options) -> Shot, so one drawing
// serves many beats. Every shot moves the camera, every figure acts. Events land on a cue word when one is given.
import React from 'react';
import { E, clamp, kfPose, noise, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash, useAspect } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Boards, Desk, Ground, Lamppost, Town, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, nod, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Board, BlackBag, BootIn, Car, Cup, Dallah, DreamHouse, Dunes, Hose, LN, Laptop, Note, Phone, PhoneMode, Plate, Receipts, FinePhoto, Shawl, SpeedCam, Road, Silhouette, TC, relative } from './camkit';

// ---------- timing and words ----------
export type Words = {
  big?: { text?: string; sub?: string; count?: [number, number]; x?: number; y?: number; w?: string; suffix?: string };
  stamp?: { text: string; w?: string; x?: number; y?: number; rot?: number };
  tags?: { text: string; w?: string; x: number; y: number }[];
  name?: { name: string; sub?: string; w?: string };
};
export type O = Words & { n: number; v?: number; w?: string; [k: string]: any };
/** time (s) of word w in part n; falls back to a fraction of the part */
export const tw = (n: number, w: string | undefined, fr = 0.3): number => {
  const p = PARTS.find((x) => x.n === n);
  if (!p) return 0;
  if (w) { try { return cue(n, w); } catch (e) { /* fall through */ } }
  return p.start + p.dur * fr;
};
const words = (o: O, at: (s: number) => number) => {
  const out: React.ReactNode[] = [];
  if (o.big) out.push(<Big key="big" text={o.big.text ?? ''} sub={o.big.sub} count={o.big.count ? [o.big.count[0], o.big.count[1], 26] : undefined} suffix={o.big.suffix} x={o.big.x ?? 0.5} y={o.big.y ?? 0.08} at={at(tw(o.n, o.big.w, 0.15)) - 3} />);
  if (o.stamp) out.push(<Stamp key="st" text={o.stamp.text} x={o.stamp.x ?? 0.7} y={o.stamp.y ?? 0.28} rot={o.stamp.rot ?? -9} at={at(tw(o.n, o.stamp.w, 0.5)) + 2} />);
  (o.tags ?? []).forEach((t, i) => out.push(<Tag key={'t' + i} text={t.text} x={t.x} y={t.y} at={at(tw(o.n, t.w, 0.2 + i * 0.15)) + 2} />));
  if (o.name) out.push(<NameCard key="nm" name={o.name.name} sub={o.name.sub} at={at(tw(o.n, o.name.w, 0.15))} />);
  return out;
};
/** camera: variant v chooses a move around a centre box */
const move = (f: number, len: number, c: Cam, v = 0): Cam => {
  const k = [
    [{ ...c, w: c.w * 1.12, h: c.h * 1.12 }, { ...c, w: c.w * 0.9, h: c.h * 0.9 }],
    [{ ...c, x: c.x - c.w * 0.1 }, { ...c, x: c.x + c.w * 0.1 }],
    [{ ...c, w: c.w * 0.88, h: c.h * 0.88 }, { ...c, w: c.w * 1.08, h: c.h * 1.08 }],
    [{ ...c, x: c.x + c.w * 0.1, y: c.y + c.h * 0.04 }, { ...c, x: c.x - c.w * 0.08, y: c.y - c.h * 0.04, r: -1.5 }],
  ][v % 4];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
const SK = (k?: string): SkyKey => (['morning', 'noon', 'peach', 'dusk', 'storm', 'night', 'dawn', 'gold', 'clear'].includes(k ?? '') ? k : 'night') as SkyKey;
/** a pose that breathes and glances; e = emotion, g = gesture; changes to e2/g2 at frame tE */
const act = (f: number, seed: number, e = 'neutral', g?: string, tE = 1e9, e2?: string, g2?: string, talk: any = 0) => {
  const a = { ...EMO[e], ...(g ? (G as any)[g] : {}), headTilt: Math.sin(f / 37 + seed) * 4, eyeX: Math.sin(f / 53 + seed * 2) * 3, talk: talk ? 1 : 0 };
  if (!e2 && !g2) return a;
  const b = { ...EMO[e2 ?? e], ...(g2 ? (G as any)[g2] : {}), headTilt: Math.sin(f / 37 + seed) * 4, talk: talk ? 1 : 0 };
  return kfPose(f, [[0, a], [Math.max(1, tE), a], [tE + 12, b, E.back]]);
};
type CastItem = { who: string; x: number; e?: string; g?: string; e2?: string; g2?: string; talk?: boolean; walk?: number; s?: number; hold?: 'phone' | 'cup' | 'paper' | 'torch' | 'shawl' | 'key'; flip?: boolean; y?: number; sit?: boolean };
const Hold: React.FC<{ k?: string; f: number }> = ({ k, f }) => k === 'phone' ? <g transform="scale(0.12)"><Phone f={f} mode="off" /></g>
  : k === 'cup' ? <Cup x={0} y={20} s={0.6} f={f} steam={false} /> : k === 'paper' ? <rect x={-30} y={-40} width={60} height={80} fill="#F4F0E6" stroke={LN} strokeWidth={3} />
  : k === 'shawl' ? <g transform="rotate(-10)"><Shawl x={0} y={0} s={0.35} f={f} /></g> : k === 'key' ? <g><circle cx={0} cy={0} r={16} fill="none" stroke="#C9C2B4" strokeWidth={7} /><rect x={-4} y={14} width={8} height={40} fill="#C9C2B4" /></g>
  : k === 'torch' ? <g><rect x={-8} y={-30} width={16} height={60} fill="#3A3440" /><path d="M0,-30 L-220,-420 L220,-420 Z" fill="#FFF6C8" opacity={0.18} /></g> : null;
const Cast: React.FC<{ list: CastItem[]; f: number; tE: number }> = ({ list, f, tE }) => (
  <g>{list.map((c, i) => {
    const w = c.walk ? walk(f, { dir: c.walk > 0 ? 1 : -1, cps: 0.9 }) : null;
    const p0 = w ? { ...EMO[c.e ?? 'neutral'], ...w.pose } : act(f, i * 7 + 1, c.e, c.g, tE, c.e2, c.g2, c.talk ? 1 : 0);
    const pose = c.sit ? { ...p0, hipY: 120, lean: 6 } : p0;
    return <Puppet key={i} look={TC[c.who] ?? relative(i)} pose={pose} x={c.x + (w ? w.dx * 0.5 : 0)} y={c.y ?? 0} s={c.s ?? 1} frame={f} light={c.flip ? 1 : -1} holdR={c.hold ? <Hold k={c.hold} f={f} /> : undefined} />;
  })}</g>
);

// ---------- 1. the desert road ----------
/** o: k sky, drive (car moving), flat (true | 'cue'), noura ('torch' | 'tyre' | 'stand'), bang (shake on cue w), kids, small, empty, carx, wide */
export const RoadS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK(o.k ?? 'night'), night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.4));
  const stopped = o.flat === 'cue' && f > tE;
  const bang = o.bang && f > tE ? clamp(1 - (f - tE) / 20) : 0;
  const tilt = o.flat === 'cue' ? clamp((f - tE) / 10) : o.flat ? 1 : 0;
  const cx = o.drive ? -300 + Math.min(f, o.flat === 'cue' ? tE + 6 : 1e9) * 4 : (o.carx ?? 0);
  return (
    <Scene cam={move(f, len, o.wide ? { x: cx * 0.6, y: -600, w: 3200, h: 1800 } : { x: cx * 0.7 + (o.mariam ? -250 : 0), y: -360, w: 1900, h: 1070 }, o.v ?? 0)} shake={bang * 30} vignette={night ? 0.65 : 0.4}>
      <L p={0}><Sky k={k} horizon={-250} moon={night ? [700, -1150] : null} stars={night} sun={night ? null : [-600, -700, 80]} /></L>
      <L p={0.3}><Dunes y={-250} k={night ? 0.55 : 0} seed={o.seed ?? 3} /></L>
      <L p={0.7}><Road y={-40} f={f} speed={o.drive && !stopped ? 1 : 0} k={night ? 0.5 : 0} /></L>
      {!o.empty && <L>
        <Car x={cx} y={60} f={f} hazard={!!o.flat && (o.flat !== 'cue' || f > tE)} tilt={tilt} kids={o.kids} lights={night} spin={o.drive && !stopped ? 1 : 0} boot={o.mariam === 'torch' ? 1 : 0} small={o.small} color={o.small ? '#2C8C99' : '#ECE8DE'} dark={night ? 0.25 : 0} />
        {o.mariam === 'torch' && <Puppet look={TC.mariam} pose={act(f, 3, o.e ?? 'worried', 'reach')} x={cx - 560} y={60} frame={f} light={1} holdR={<Hold k="torch" f={f} />} />}
        {o.mariam === 'tyre' && <Puppet look={TC.mariam} pose={{ ...act(f, 4, 'determined', 'reach'), hipY: 70 + Math.sin(f / 6) * 6, lean: 18, rhx: 150 + Math.sin(f / 5) * 30 }} x={cx - 420} y={60} frame={f} light={1} />}
        {o.mariam === 'stand' && <Puppet look={TC.mariam} pose={act(f, 5, o.e ?? 'worried', 'chest')} x={cx - 560} y={60} frame={f} light={1} />}
        {o.cheer && <Puppet look={TC.hamad} pose={{ ...act(f, 6, 'happy', 'cheer'), hipY: Math.abs(Math.sin(f / 6)) * -20 }} x={cx - 760} y={60} frame={f} />}
      </L>}
      {o.cam && <L p={1.05}><SpeedCam x={o.camx ?? 500} y={-20} s={1.1} flash={f > tE && f < tE + 8 ? 1 : 0} /></L>}
      {o.bang && bang > 0 && <L><Glow x={cx - 260} y={-40} r={200 * bang + 40} color="#FFE3A6" o={bang * 0.6} /></L>}
      {night && <Wash color="#1B2450" o={0.22} mode="multiply" />}
      {o.cam && f > tE && f < tE + 14 && <rect x={-5000} y={-5000} width={10000} height={10000} fill="#FFFDF0" opacity={0.85 * (1 - (f - tE) / 14)} />}
      <Motes o={night ? 0.25 : 0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. inside the boot (insert) ----------
/** o: lift ('cue'|1|0), bag, buzz ('cue'|1), flatOn ('cue'), envelope, phoneUp (phone rises out of bag with mode) */
export const BootS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const lift = o.lift === 'cue' ? E.inOut(clamp((f - tE) / 24)) : (o.lift ?? 0);
  const buzz = o.buzz === 'cue' ? (f > tE ? 1 : 0) : (o.buzz ?? 0);
  const flatOn = o.flatOn === 'cue' ? E.soft(clamp((f - tE) / 26)) : (o.flatOn ?? 0);
  const beamX = Math.sin(f / 23) * 160;
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 1800, h: 1010 }, o.v ?? 0)} vignette={0.75} shake={buzz ? 3 : 0}>
      <L p={0}><rect x={-3000} y={-2500} width={6000} height={5000} fill="#0B0A18" /></L>
      <L><BootIn f={f} lift={lift} bag={o.bag ?? 1} buzz={buzz} flatOn={flatOn} envelope={o.envelope ? 1 : 0} /></L>
      {o.phoneUp && <L p={1.2}><Phone x={140} y={-360 - E.back(clamp((f - tE) / 16)) * 120} s={0.75} f={f} mode={o.phoneUp as PhoneMode} buzz={buzz} rot={-6} /></L>}
      <L p={1.3}><path d={`M${beamX - 80},${600} L${beamX - 700},-800 L${beamX + 700},-800 L${beamX + 80},600 Z`} fill="#FFF6C8" opacity={0.12 + noise(f * 0.3, 2) * 0.02} /><Glow x={beamX} y={-300} r={420} color="#FFF2B0" o={0.22} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. a phone screen, close ----------
/** o: mode, items, k (lines), from/to (bank), hand, bg, t ('cue' to animate from cue), side (a reacting face beside it) */
export const ScreenS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.15));
  const t = o.t === 'cue' ? clamp((f - tE) / Math.max(20, (len - tE) * 0.8)) : (o.t ?? clamp(f / Math.max(20, len * 0.8)));
  const k = o.k ?? (o.items ? Math.min(o.items.length, 1 + Math.floor(t * o.items.length)) : 9);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 1700, h: 960 }, o.v ?? 0)} vignette={0.7}>
      <L p={0}><rect x={-3000} y={-2500} width={6000} height={5000} fill={o.bg ?? '#141226'} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-1200 + i * 360} cy={-700 + Math.sin(f / 40 + i) * 40} r={120 + rnd(i) * 80} fill="#2C3A6A" opacity={0.25} />)}</L>
      <L><g transform={`translate(${o.side ? -380 : 0},0)`}><Phone x={0} y={-380} s={1.0} f={f} mode={o.mode ?? 'lock'} items={o.items} k={k} t={t} from={o.from} to={o.to} title={o.title} buzz={o.buzz ? 1 : 0} rot={Math.sin(f / 40) * 2} />
        {o.hand && <path d="M-230,60 Q-260,-120 -200,-220 L-160,-200 Q-200,-60 -150,80 Z" fill={TC.mariam.skin} stroke={LN} strokeWidth={5} />}</g></L>
      {o.side && <L><Puppet look={TC[o.side]} pose={act(f, 9, o.e ?? 'worried', 'chin', at(tw(o.n, o.w2, 0.6)), o.e2)} x={420} y={60} frame={f} light={-1} /></L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. a room with people ----------
const ROOMS: Record<string, { wall: string; stripe: string; wain: string; floor: string; win: SkyKey | null; curtain: string }> = {
  living: { wall: '#C9A27A', stripe: '#B8916B', wain: '#7A4B32', floor: '#8E5A3A', win: 'dusk', curtain: '#8E3355' },
  night: { wall: '#4A4466', stripe: '#3E385A', wain: '#2E2846', floor: '#3A2A3A', win: 'night', curtain: '#3B466E' },
  kitchen: { wall: '#E3D3B0', stripe: '#D6C4A0', wain: '#5E8C8A', floor: '#B98A5A', win: 'morning', curtain: '#E9A93A' },
  kids: { wall: '#3E4A72', stripe: '#36406A', wain: '#2A3258', floor: '#4A3A4A', win: 'night', curtain: '#6A55A8' },
  village: { wall: '#C99A6A', stripe: '#B88A5A', wain: '#7A4B2A', floor: '#9A6A44', win: 'dawn', curtain: '#4E8C57' },
  huda: { wall: '#D9C6E0', stripe: '#CBB6D4', wain: '#6A55A8', floor: '#8A6A5A', win: 'peach', curtain: '#3E6FB0' },
  office: { wall: '#B9C6CF', stripe: '#AAB8C2', wain: '#4A5A6A', floor: '#6A6A72', win: 'noon', curtain: '#2E5E7E' },
  class: { wall: '#E6D9B8', stripe: '#D8CAA6', wain: '#2F6B55', floor: '#A8784E', win: 'morning', curtain: '#D9892F' },
  pharmacy: { wall: '#E8EEF0', stripe: '#DCE4E8', wain: '#2F8C7A', floor: '#B8B2A6', win: null, curtain: '#2F8C7A' },
  mountain: { wall: '#B89A7A', stripe: '#A88A6A', wain: '#6A4A32', floor: '#8A6A4A', win: 'morning', curtain: '#8E3355' },
  school: { wall: '#E3C79A', stripe: '#D6B585', wain: '#2F6B55', floor: '#C9B08A', win: 'noon', curtain: '#2F6B55' },
  showroom: { wall: '#DDE3EA', stripe: '#D0D7E0', wain: '#3E6FB0', floor: '#C8CCD2', win: 'noon', curtain: '#3E6FB0' },
  lecture: { wall: '#2E3456', stripe: '#283050', wain: '#1E2440', floor: '#4A3A4A', win: null, curtain: '#000' },
};
/** o: room, cast: CastItem[], props: string[], ev (evidence items 0..4, or 'cue' to lay out), bricks (dream bubble) */
export const RoomS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const R = ROOMS[o.room ?? 'living'];
  const tE = at(tw(o.n, o.w, 0.45));
  const props: string[] = o.props ?? [];
  const ev = o.ev === 'cue' ? clamp((f - 6) / Math.max(20, len * 0.7)) * 4 : (o.ev ?? 0);
  const c = o.cam ?? { x: 0, y: -380, w: 1700, h: 960 };
  const tx = o.tx ?? -200;
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><Wall color={R.wall} stripe={R.stripe} floorY={40} wain={R.wain} />
        {R.win && <Window x={o.winx ?? -520} y={-620} w={420} h={380} curtain={R.curtain}><Sky k={R.win} horizon={-480} stars={R.win === 'night'} moon={R.win === 'night' ? [-420, -740] : null} /></Window>}
        {o.room === 'pharmacy' && <g>{[0, 1, 2].map((r) => <g key={r}><rect x={-1100} y={-820 + r * 170} width={2200} height={18} fill="#8A8680" />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1080 + i * 136} y={-900 + r * 170} width={90} height={80} rx={6} fill={['#E2264D', '#3E6FB0', '#2FB36B', '#E9A93A', '#F4F0E6'][(i + r) % 5]} stroke={LN} strokeWidth={3} />)}</g>)}<g transform="translate(-760,-340)"><rect x={-40} y={-120} width={80} height={240} fill="#2FB36B" /><rect x={-120} y={-40} width={240} height={80} fill="#2FB36B" /></g></g>}
        {o.room === 'mountain' && <g>{Array.from({ length: 30 }, (_, i) => <rect key={i} x={-1400 + (i % 10) * 290 + (Math.floor(i / 10) % 2) * 140} y={-900 + Math.floor(i / 10) * 160} width={270} height={140} rx={16} fill="#A88A6A" opacity={0.5} />)}</g>}
        {o.room === 'school' && <g><rect x={200} y={-780} width={900} height={760} fill="#2F6B55" opacity={0.25} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={220 + i * 72} y={-760} width={16} height={740} fill="#2F6B55" />)}<rect x={200} y={-790} width={900} height={30} fill="#2F6B55" /></g>}
        {o.room === 'showroom' && <g><Car x={350} y={-60} s={0.9} f={f} /><g transform={`translate(350,-560) rotate(${Math.sin(f / 15) * 3})`}><rect x={-160} y={-50} width={320} height={100} fill="#FFC93C" stroke={LN} strokeWidth={6} /><text x={0} y={18} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={50} fill="#2a1420">SOLD</text></g></g>}
        {o.room === 'class' && <g><rect x={100} y={-700} width={760} height={420} fill="#2F4A3A" stroke={LN} strokeWidth={8} /><text x={480} y={-500} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={700} fontSize={90} fill="#F4F0E6">3x + 5 = 20</text><text x={480} y={-380} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={700} fontSize={90} fill="#F4F0E6" opacity={clamp(f / 30)}>x = 5</text></g>}
        {o.room === 'office' && <g><rect x={200} y={-680} width={560} height={300} fill="#F4F0E6" stroke={LN} strokeWidth={6} /><path d={`M240,-420 ${Array.from({ length: 8 }, (_, i) => `L${260 + i * 64},${-440 - rnd(i + 2) * 200 - (i === 7 ? Math.sin(f / 20) * 10 : 0)}`).join(' ')}`} stroke="#2F6B55" strokeWidth={10} fill="none" /></g>}
        {o.room === 'lecture' && <g><rect x={-200} y={-760} width={900} height={480} fill="#F4F0E6" stroke={LN} strokeWidth={8} /><text x={250} y={-640} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={70} fill="#B5473C">ROMANCE SCAMS</text>{['Too good to be true', 'Never meets you', 'Always needs money'].map((t, i) => <text key={i} x={-140} y={-540 + i * 80} fontFamily="'Baloo 2'" fontWeight={600} fontSize={50} fill="#2a1420" opacity={clamp(f / 20 - i)}>✓ {t}</text>)}</g>}
        {o.clock && <g transform="translate(380,-660)"><circle r={90} fill="#F4F0E6" stroke={LN} strokeWidth={8} /><path d="M0,0 L0,-62" stroke={LN} strokeWidth={8} transform={`rotate(${f * 0.4})`} /><path d="M0,0 L40,0" stroke={LN} strokeWidth={10} transform={`rotate(${-90 + f * 0.033})`} /></g>}
      </L>
      <L p={0.8}><Boards y={40} color={R.floor} />{props.includes('sofa') && <g><rect x={-900} y={-170} width={700} height={190} rx={40} fill="#5A3A63" stroke={LN} strokeWidth={6} /><rect x={-930} y={-260} width={760} height={120} rx={40} fill="#6B4A74" stroke={LN} strokeWidth={6} /></g>}
        {props.includes('bed') && <g><rect x={-980} y={-150} width={620} height={170} rx={20} fill="#E9DCC0" stroke={LN} strokeWidth={6} /><rect x={-1000} y={-270} width={60} height={290} fill="#7A4B2A" stroke={LN} strokeWidth={5} /><rect x={-940} y={-210} width={160} height={70} rx={30} fill="#FFF" stroke={LN} strokeWidth={4} /></g>}
        {props.includes('tv') && <g><rect x={520} y={-470} width={420} height={260} rx={10} fill="#14121A" stroke={LN} strokeWidth={6} /><rect x={536} y={-456} width={388} height={232} fill="#2C5A8A" opacity={0.6 + noise(f * 0.5, 1) * 0.2} /></g>}
      </L>
      {(props.includes('table') || ev > 0) && <L p={0.95}><rect x={tx} y={-170} width={700} height={36} rx={8} fill="#8A4B2E" stroke={LN} strokeWidth={5} /><rect x={tx + 40} y={-134} width={24} height={170} fill="#6E3A22" /><rect x={tx + 636} y={-134} width={24} height={170} fill="#6E3A22" />
        {ev > 0 && <g transform={`translate(${tx + 120},-180)`}>
          <g opacity={clamp(ev)}><BlackBag x={0} y={-30} s={0.9} f={f} /></g>
          <g opacity={clamp(ev - 1)} transform="translate(170,-10)"><rect x={-34} y={-12} width={68} height={22} rx={8} fill="#14121A" /><rect x={-28} y={-10} width={56} height={16} fill="#3A4A8A" /></g>
          <g opacity={clamp(ev - 2)}><Receipts x={300} y={-20} s={0.5} n={4} f={f} /></g>
          <g opacity={clamp(ev - 3)} transform="translate(450,-16)"><rect x={-60} y={-20} width={120} height={36} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><text x={0} y={8} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={22} fill="#B5473C">-18,000</text></g>
        </g>}
        {props.includes('coffee') && <Cup x={tx + 560} y={-170} s={0.8} f={f} />}
        {props.includes('papers') && <Receipts x={tx + 300} y={-200} s={0.55} n={5} f={f} />}
      </L>}
      {props.includes('desk') && <L p={0.95}><Desk x={o.dx ?? 260} y={40} w={560} /><g transform={`translate(${(o.dx ?? 260) - 60},-160)`}><rect x={-80} y={-60} width={160} height={110} fill="#14121A" stroke={LN} strokeWidth={4} /><rect x={-70} y={-50} width={140} height={90} fill="#2C5A8A" /></g></L>}
      <L><Cast list={o.cast ?? []} f={f} tE={tE} /></L>
      {props.includes('dream') && <L p={1.1}><g transform={`translate(${o.dreamx ?? 380},-700) scale(0.55)`} opacity={0.92}><ellipse cx={0} cy={-250} rx={560} ry={420} fill="#FFF8EA" stroke={LN} strokeWidth={8} /><DreamHouse x={0} y={0} f={f} bricks={o.bricks ?? 1} /></g>{[0, 1, 2].map((i) => <circle key={i} cx={(o.dreamx ?? 380) - 200 - i * 60} cy={-420 + i * 70} r={26 - i * 6} fill="#FFF8EA" stroke={LN} strokeWidth={4} />)}</L>}
      {props.includes('lamp') && <L p={1.3}><Lamppost x={o.lampx ?? 820} y={200} s={0.9} on /></L>}
      {o.night && <Wash color="#1B2450" o={0.28} mode="multiply" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. two-shot whose camera swings to the speaker ----------
/** o: room, a / b = {who, e, g, e2, g2}, sp 'a'|'b' first speaker, sw cue word where the other speaks, table */
export const TalkS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = o.sw ? at(tw(o.n, o.sw, 0.55)) : len + 10;
  const first = o.sp ?? 'a', now = f > tS ? (first === 'a' ? 'b' : 'a') : first;
  const ax = -330, bx = 330;
  const fx = first === 'a' ? ax * 0.5 : bx * 0.5, nx = now === 'a' ? ax * 0.5 : bx * 0.5;
  const cam = o.sw ? camAt(f, [[0, { x: fx, y: -400, w: 1300, h: 730 }], [tS, { x: fx, y: -400, w: 1220, h: 686 }], [tS + 18, { x: nx, y: -400, w: 1200, h: 675 }, E.inOut], [Math.max(len + 4, tS + 20), { x: nx * 0.9, y: -400, w: 1100, h: 620 }, E.soft]])
    : move(f, len, { x: fx * 0.6, y: -400, w: 1300, h: 730 }, o.v ?? 0);
  const R = ROOMS[o.room ?? 'kitchen'];
  const A = o.a ?? { who: 'mariam' }, B = o.b ?? { who: 'khalid' };
  const tE = o.w ? at(tw(o.n, o.w, 0.5)) : tS;
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Wall color={R.wall} stripe={R.stripe} floorY={40} wain={R.wain} />{R.win && <Window x={0} y={-640} w={380} h={340} curtain={R.curtain}><Sky k={R.win} horizon={-500} stars={R.win === 'night'} /></Window>}</L>
      <L p={0.8}><Boards y={40} color={R.floor} /></L>
      {o.table && <L p={0.95}><rect x={-260} y={-170} width={520} height={34} rx={8} fill="#8A4B2E" stroke={LN} strokeWidth={5} /><Cup x={-120} y={-170} s={0.7} f={f} />{o.table === 'ev' && <g><BlackBag x={60} y={-200} s={0.8} f={f} /><Receipts x={180} y={-190} s={0.4} n={3} f={f} /></g>}{o.table === 'coffee' && <Plate x={120} y={-176} s={0.8} />}{o.table === 'photos' && <g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-210 + i * 90},-182) rotate(${(i - 2) * 4})`} opacity={clamp(f / 8 - i * 0.4)}><rect x={-38} y={-26} width={76} height={52} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><g transform="scale(0.1)"><FinePhoto f={f} w={660} h={440} stamp={false} /></g></g>)}<Shawl x={170} y={-196} s={0.28} f={f} ring={o.ring ? 1 : 0} /></g>}{o.table === 'phone' && <g transform="translate(90,-200) scale(0.16)"><Phone f={f} mode={o.pmode ?? 'chat'} items={['Good night ♥']} /></g>}</L>}
      <L>
        <Puppet look={TC[A.who]} pose={act(f, 11, A.e ?? 'neutral', A.g, tE, A.e2, A.g2, now === 'a')} x={ax} y={0} frame={f} light={1} />
        <Puppet look={TC[B.who]} pose={act(f, 12, B.e ?? 'neutral', B.g, tE, B.e2, B.g2, now === 'b')} x={bx} y={0} frame={f} light={-1} />
      </L>
      {o.night && <Wash color="#1B2450" o={0.25} mode="multiply" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the courtyard: Faisal washes the 4x4 ----------
export const YardS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const boot = o.boot ? (f < tE ? clamp(f / 14) : clamp(1 - (f - tE) / 8)) : 0;
  return (
    <Scene cam={move(f, len, { x: -100, y: -380, w: 2000, h: 1125 }, o.v ?? 0)}>
      <L p={0}><Sky k={SK(o.k ?? 'gold')} horizon={-300} sun={[800, -800, 70]} /><Clouds k={SK(o.k ?? 'gold')} y={-1000} n={4} /></L>
      <L p={0.4}><rect x={-2400} y={-520} width={4800} height={520} fill="#E3C79A" stroke={LN} strokeWidth={5} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-2400 + i * 340} y={-560} width={300} height={50} fill="#D6B585" stroke={LN} strokeWidth={4} />)}<Palm x={-1100} y={-480} s={0.9} wind={0.3} seed={2} /></L>
      <L p={0.8}><Ground y={40} color="#D9C3A0" lip="#F0DDB8" /></L>
      <L>
        <Car x={200} y={60} f={f} boot={boot} />
        <Puppet look={TC.khalid} pose={o.boot ? act(f, 13, f > tE ? 'worried' : 'neutral', 'reach') : { ...act(f, 13, o.e ?? 'neutral', 'reach'), rhy: -300 + Math.sin(f / 5) * 40 }} x={o.boot ? -380 : 760} y={60} frame={f} light={o.boot ? 1 : -1} />
        {!o.boot && <Hose x={700} y={-250} f={f} dir={-1} />}
        {o.laugh && <Puppet look={TC.mariam} pose={act(f, 14, 'happy', 'chest', tE, o.e2 ?? 'neutral', 'clasp', 1)} x={-900} y={60} frame={f} light={1} />}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. town establishing ----------
export const TownS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK(o.k ?? 'peach');
  return (
    <Scene cam={move(f, len, { x: 0, y: -500, w: 2600, h: 1460 }, o.v ?? 0)}>
      <L p={0}><Sky k={k} horizon={-200} sun={k === 'night' ? null : [600, -500, 90]} stars={k === 'night'} /><Clouds k={k} y={-900} n={5} /></L>
      <L p={0.3}><Sea k={k} y={-200} /></L>
      <L p={0.6}><Town y={0} s={0.7} lit={k === 'night' || k === 'dusk' ? 0.8 : 0} seed={o.seed ?? 4} /></L>
      <L p={0.9}><Ground y={100} color="#D9B98A" /><Palm x={-900} y={100} s={1.1} wind={0.4} seed={1} /><Palm x={1000} y={100} s={0.9} wind={0.4} seed={5} /></L>
      {o.cast && <L><Cast list={o.cast} f={f} tE={at(tw(o.n, o.w, 0.5))} /></L>}
      <Gull x={-200 + f * 3} y={-700} s={0.7} seed={1} /><Gull x={100 + f * 2.4} y={-780} s={0.55} seed={2} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. Faisal alone in the 4x4 at night, typing ----------
export const CarParkS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.7}>
      <L p={0}><Sky k="night" horizon={-200} stars moon={[600, -900]} /></L>
      <L p={0.4}><rect x={-3000} y={-200} width={6000} height={600} fill="#24202E" />{[-800, 0, 800].map((x) => <Lamppost key={x} x={x} y={-180} s={0.7} on />)}</L>
      <L>
        <path d="M-800,-760 L800,-760 L900,-80 L-900,-80 Z" fill="#14121A" stroke={LN} strokeWidth={10} />
        <path d="M-720,-700 L720,-700 L790,-160 L-790,-160 Z" fill="#1C2440" opacity={0.7} />
        <Puppet look={TC.khalid} pose={{ ...act(f, 15, o.e ?? 'tender', 'paper'), headTilt: 12, eyeY: 8 }} x={0} y={80} frame={f} light={1} />
        <g transform={`translate(70,${-230 + Math.sin(f / 30) * 3}) scale(0.12) rotate(-10)`}><Phone f={f} mode="chat" items={['Good night ♥', '>I miss you']} /></g>
        <Glow x={70} y={-300} r={160} color="#9FD3FF" o={0.18 + Math.sin(f / 7) * 0.04} />
        <rect x={-900} y={-120} width={1800} height={200} fill="#2A2630" stroke={LN} strokeWidth={8} />
        <circle cx={-420} cy={-40} r={110} fill="none" stroke="#14121A" strokeWidth={26} />
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. split-screen phone call ----------
export const SplitS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(tw(o.n, o.sw, 0.5));
  const fTalk = o.sp === 'b' ? (o.sw && f > tS ? 1 : 0) : (o.sw && f > tS ? 0 : 1);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 2)} vignette={0.5}>
      <L p={0.6}><rect x={-1400} y={-1200} width={1400} height={1500} fill="#B9C6CF" /><rect x={0} y={-1200} width={1400} height={1500} fill="#C99A6A" />
        <Window x={-700} y={-700} w={360} h={300} curtain="#2E5E7E"><Sky k="noon" horizon={-560} /></Window><Window x={700} y={-700} w={360} h={300} curtain="#4E8C57"><Sky k="morning" horizon={-560} /></Window></L>
      <L>
        <Puppet look={TC[o.lw ?? 'khalid']} pose={{ ...act(f, 16, o.fe ?? 'worried', 'chin', 1e9, undefined, undefined, fTalk), sweat: o.fe === 'scared' ? 1 : 0.4 }} x={-520} y={60} frame={f} light={1} />
        <Puppet look={TC[o.rw ?? 'mariam']} pose={act(f, 17, o.ne ?? 'neutral', 'chin', 1e9, undefined, undefined, 1 - fTalk)} x={520} y={60} frame={f} light={-1} />
        <rect x={-14} y={-1200} width={28} height={1500} fill="#14121A" />
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. the family majlis ----------
export const MajlisS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const focus: Record<string, Cam> = { saif: { x: -1100, y: -420, w: 1300, h: 730 }, all: { x: 0, y: -400, w: 2600, h: 1460 }, father: { x: 0, y: -420, w: 1300, h: 730 }, khalid: { x: -620, y: -420, w: 1300, h: 730 }, mariam: { x: 620, y: -420, w: 1300, h: 730 } };
  return (
    <Scene cam={move(f, len, focus[o.focus ?? 'all'], o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><Wall color="#C9A27A" stripe="#B8916B" floorY={40} wain="#8E3355" />{[-900, 0, 900].map((x) => <path key={x} d={`M${x - 160},-420 L${x - 160},-700 Q${x},-860 ${x + 160},-700 L${x + 160},-420 Z`} fill="#3B466E" stroke={LN} strokeWidth={6} />)}</L>
      <L p={0.8}><Boards y={40} color="#8E3355" /><rect x={-1600} y={-90} width={3200} height={130} fill="#B5473C" stroke={LN} strokeWidth={5} />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1600 + i * 200} y={-90} width={100} height={130} fill="#9A2F3F" opacity={0.5} />)}</L>
      <L>
        {[-1300, -950, 950, 1300].map((x, i) => <Puppet key={i} look={i === 0 ? TC.saif : i === 1 ? TC.umm : relative(i)} pose={{ ...act(f, 20 + i, i === 0 ? (o.se ?? 'neutral') : i === 1 ? (o.ue ?? 'worried') : i % 2 ? 'worried' : 'neutral', i === 0 ? o.sg : i === 1 ? o.ug : undefined, 1e9, undefined, undefined, (i === 0 && o.stalk) || (i === 1 && o.utalk)), ...nod(f, 30 + i * 20) }} x={x} y={0} s={0.95} frame={f} light={x < 0 ? 1 : -1} />)}
        <Puppet look={TC.father} pose={act(f, 25, 'determined', 'clasp', tE, 'neutral', o.fg ?? 'chest')} x={0} y={0} frame={f} />
        <Puppet look={TC.khalid} pose={act(f, 26, o.fe ?? 'grieving', o.fgest ?? 'face', tE, o.fe2, o.fg2, o.ftalk)} x={-600} y={0} frame={f} light={1} />
        <Puppet look={TC.mariam} pose={act(f, 27, o.ne ?? 'determined', 'clasp', tE, o.ne2, o.ng2, o.ntalk)} x={600} y={0} frame={f} light={-1} />
      </L>
      <L p={1.2}><rect x={-500} y={60} width={1000} height={60} rx={10} fill="#6E3A22" stroke={LN} strokeWidth={5} /><Dallah x={-250} y={60} s={0.9} f={f} /><Plate x={100} y={50} s={1} />{o.photos && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-120 + i * 80},40) rotate(${(i - 2) * 5})`}><rect x={-34} y={-24} width={68} height={46} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><g transform="scale(0.09)"><FinePhoto f={f} w={660} h={440} stamp={false} /></g></g>)}{o.sign && <g transform={`translate(330,30) scale(${E.back(clamp((f - tE) / 12))})`}><rect x={-90} y={-60} width={180} height={110} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><path d={`M-60,20 q30,-${20 * clamp((f - tE) / 20)} 60,0 t60,0`} stroke="#2B3A67" strokeWidth={5} fill="none" /></g>}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. the police station ----------
export const PoliceS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2000, h: 1125 }, o.v ?? 0)}>
      <L p={0.5}><Wall color="#B9C6CF" stripe="#AAB8C2" floorY={40} wain="#3B466E" /><rect x={-200} y={-760} width={400} height={120} rx={10} fill="#3B466E" stroke={LN} strokeWidth={6} /><text x={0} y={-680} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={64} fill="#F4F0E6">POLICE</text></L>
      <L p={0.8}><Boards y={40} color="#6A6A72" /></L>
      <L>
        <Puppet look={TC.officer} pose={act(f, 30, 'neutral', 'paper', tE, 'determined', 'reach', o.otalk)} x={400} y={0} frame={f} light={-1} />
        <Puppet look={TC.khalid} pose={act(f, 31, 'worried', 'clasp')} x={-260} y={0} frame={f} light={1} />
        <Puppet look={TC.mariam} pose={act(f, 32, 'determined', 'reach', tE, 'determined', 'clasp')} x={-620} y={0} frame={f} light={1} />
        <Puppet look={TC.huda} pose={act(f, 33, 'neutral', 'chin')} x={-940} y={0} frame={f} light={1} />
      </L>
      <L p={1.1}><rect x={-60} y={-190} width={900} height={230} fill="#8A6A5A" stroke={LN} strokeWidth={6} /><rect x={-60} y={-210} width={900} height={30} fill="#A8846E" stroke={LN} strokeWidth={5} />
        <g transform={`translate(${200 + clamp((f - tE) / 20) * 200},-240)`}><rect x={-90} y={-60} width={180} height={110} fill="#E9DCC0" stroke={LN} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={26} fill="#B5473C">EVIDENCE</text></g></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 12. the scam room: silhouettes at laptops ----------
export const ScamS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2400, h: 1350 }, o.v ?? 0)} vignette={0.75}>
      <L p={0}><rect x={-3000} y={-2500} width={6000} height={5000} fill="#151428" /><Glow x={0} y={-500} r={1400} color="#3E4A8A" o={0.35} /></L>
      <L p={0.6}>{Array.from({ length: 5 }, (_, i) => <g key={i}><Silhouette x={-1100 + i * 550} y={-200} s={0.75} f={f} seed={i} /><Laptop x={-1100 + i * 550} y={-80} s={0.9} f={f} seed={i + 1} /></g>)}</L>
      <L>{Array.from({ length: 5 }, (_, i) => <g key={i}><Silhouette x={-1350 + i * 650} y={140} s={1} f={f} seed={i + 9} /><Laptop x={-1350 + i * 650} y={280} s={1.2} f={f} seed={i + 7} /></g>)}</L>
      {o.bubbles && <L p={1.2}>{Array.from({ length: 8 }, (_, i) => { const u = ((f + i * 17) % 80) / 80; return <g key={i} transform={`translate(${-1200 + i * 340},${-300 - u * 600})`} opacity={Math.sin(u * Math.PI)}><rect x={-160} y={-40} width={320} height={80} rx={20} fill="#FFF" /><text x={0} y={10} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={700} fontSize={26} fill="#2a1420">{['Only you understand me', 'I need you ♥', 'Send it today?', 'My mother is sick'][i % 4]}</text></g>; })}</L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 13. cards: question, Arabic line, dream house, airport board, handwritten list, photo, heart ----------
export const CardS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const bg = o.bg ?? '#1C1430';
  const tt = clamp((f - Math.min(tE, len * 0.5)) / Math.max(24, len - Math.min(tE, len * 0.5)));
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#2A2046" strokeWidth={30} fill="none" />)}<Glow x={0} y={-380} r={900} color={o.glow ?? '#E2264D'} o={0.25 + Math.sin(f / 20) * 0.05} /></L>
      {o.house !== undefined && <L><DreamHouse x={0} y={-80} s={1.2} f={f} bricks={o.house === 'fall' ? 1 - tt * 0.8 : o.house === 'grow' ? 0.2 + tt * 0.8 : o.house} glow={1} /></L>}
      {o.board && <L><Board x={0} y={-380} s={1.1} f={f} c={tt * 3.4} why={['her mother', 'her passport', 'her bag']} /></L>}
      {o.note && <L><Note x={0} y={-380} s={1.1} f={f} k={0.5 + tt * 3} /></L>}
      {o.photo && <L><g transform={`translate(0,-380) rotate(${Math.sin(f / 40) * 2})`}><rect x={-330} y={-420} width={660} height={840} fill="#FFF" stroke={LN} strokeWidth={8} /><clipPath id="cp"><rect x={-300} y={-390} width={600} height={700} /></clipPath><g clipPath="url(#cp)" transform="translate(0,-40)"><FinePhoto f={f} w={600} h={700} zoom={o.photo === 'zoom' ? tt : 0} who={o.who ?? 'hudashawl'} /></g></g></L>}
      {o.fine && <L><g transform="translate(0,-380)"><rect x={-760} y={-470} width={1520} height={940} fill="#FFF" stroke={LN} strokeWidth={8} /><FinePhoto f={f} w={1460} h={880} zoom={o.fine === 'zoom' ? tt : 0} who={o.who ?? 'hudashawl'} /></g></L>}
      {o.shawl && <L><Shawl x={0} y={-380} s={2.2 + tt * 0.2} f={f} ring={o.ring === 'cue' ? E.back(clamp((f - tE) / 12)) : o.ring ? 1 : 0} open={o.shawl === 'open' ? 1 : 0} /></L>}
      {o.reg && <L><g transform={`translate(0,-380) rotate(${Math.sin(f / 40) * 2})`}><rect x={-520} y={-300} width={1040} height={600} rx={30} fill="#F4F0E6" stroke={LN} strokeWidth={8} /><rect x={-520} y={-300} width={1040} height={120} rx={30} fill="#3E6FB0" /><text x={0} y={-220} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={60} fill="#FFF">VEHICLE REGISTRATION</text><text x={-440} y={-60} fontFamily="'Baloo 2'" fontWeight={700} fontSize={64} fill="#2a1420">OWNER: MARIAM</text><text x={-440} y={60} fontFamily="'Baloo 2'" fontWeight={700} fontSize={56} fill="#2a1420" opacity={clamp(tt * 3)}>PHONE: MARIAM'S</text><text x={-440} y={170} fontFamily="'Baloo 2'" fontWeight={700} fontSize={56} fill="#6E6A66">WHITE SALOON</text></g></L>}
      {o.map && <L><g transform="translate(0,-380)"><rect x={-800} y={-420} width={1600} height={840} rx={30} fill="#E9DCC0" stroke={LN} strokeWidth={8} /><path d="M-650,330 Q-300,250 -200,-20 T-100,-320" stroke="#8A6A4A" strokeWidth={26} fill="none" strokeDasharray="40 20" /><text x={-130} y={-340} fontFamily="'Baloo 2'" fontWeight={800} fontSize={56} fill="#6A4A32">MOUNTAIN</text><path d={`M-650,330 Q-100,360 ${-650 + 1250 * clamp(tt * 1.3)},${330 - 40 * clamp(tt * 1.3)}`} stroke="#B5473C" strokeWidth={26} fill="none" /><text x={320} y={260} fontFamily="'Baloo 2'" fontWeight={800} fontSize={56} fill="#B5473C" opacity={clamp(tt * 2 - 0.5)}>COAST ROAD</text><circle cx={-650} cy={330} r={30} fill="#3E6FB0" stroke={LN} strokeWidth={5} /><text x={-650} y={410} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill="#2a1420">HOME</text></g></L>}
      {o.ar && <L><text x={0} y={-420} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={150} fill="#FFF4DC" stroke={LN} strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar}</text></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#E2264D" stroke={LN} strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.heart && <L><g transform={`translate(0,-380) scale(${3 + Math.sin(f / 6) * 0.15})`}><path d="M0,40 C-90,-30 -80,-110 -35,-110 C-15,-110 0,-95 0,-78 C0,-95 15,-110 35,-110 C80,-110 90,-30 0,40 Z" fill="#E2264D" stroke={LN} strokeWidth={5} />{o.heart === 'break' && <path d="M0,-78 L-12,-40 L10,-10 L-6,30" stroke={bg} strokeWidth={10 * tt} fill="none" />}</g></L>}
      <Motes o={0.5} n={18} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 14. title ----------
export const TitleS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2500} width={6000} height={5000} fill="#0E0A1C" /><Glow x={0} y={-380} r={700 + Math.sin(f / 15) * 40} color="#9FD3FF" o={0.25} /></L>
      <L p={0.7}><g transform="translate(0,-160) scale(1.6)" opacity={0.35}><FinePhoto f={f} w={600} h={400} stamp={false} /></g></L>
      <L><text x={0} y={-640} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={150} fill="#FFF4DC" stroke={LN} strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>صورة المخالفة</text>
        <text x={0} y={-500} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={110} fill="#FFC93C" stroke={LN} strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 6) / 10)}>الكاميرا التي لا تنام</text>
        <text x={0} y={-400} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={60} fill="#F4F0E6" stroke={LN} strokeWidth={6} paintOrder="stroke" opacity={clamp((f - 12) / 10)} letterSpacing={4}>THE SPEED CAMERA PHOTO</text></L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 15. a park on Friday / a daylight scene ----------
export const ParkS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2100, h: 1180 }, o.v ?? 0)}>
      <L p={0}><Sky k={SK(o.k ?? 'morning')} horizon={-250} sun={[700, -800, 80]} /><Clouds k={SK(o.k ?? 'morning')} y={-950} n={5} /></L>
      <L p={0.4}><Town y={-120} s={0.5} seed={9} /></L>
      <L p={0.8}><Ground y={40} color="#8CC46A" lip="#B4E08A" />{[-1300, 1300].map((x, i) => <Palm key={x} x={x} y={40} s={1} wind={0.3} seed={i + 3} />)}</L>
      <L>{o.sale && <g transform="translate(-600,60)"><Car x={0} y={0} f={f} /><g transform={`translate(80,-270) rotate(${Math.sin(f / 12) * 3})`}><rect x={-150} y={-60} width={300} height={110} fill="#FFC93C" stroke={LN} strokeWidth={6} /><text x={0} y={20} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={56} fill="#2a1420">FOR SALE</text></g></g>}<Cast list={o.cast ?? []} f={f} tE={at(tw(o.n, o.w, 0.5))} /></L>
      {words(o, at)}
    </Scene>
  );
};
