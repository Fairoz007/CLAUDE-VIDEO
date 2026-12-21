// The Baby Monitor: shot templates. Each template is a factory T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure breathes, talks or acts; events land on a cue word when one is given.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { E, clamp, kfPose, noise, ramp } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash, useAspect } from '../engine/stage';
import { Motes, Sky, Clouds } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, nod, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Cafe, CafeChair, Car, Clock, Frame2, Lamp, LN, Phone, Plant, Room, Sofa, Street, Table } from './kit21';
import { Baby, Bank, BedFront, Bedroom, BigPhone, Carpet, Counter, Crib, Cushion, Dallah, Door, Finjan, Incense, K, Majlis, Mirror, Monitor, Nursery, RingBox, RoadMap, Shop, WallCam } from './dramakit';

// ---------- timing and words ----------
export type O = { n: number; v?: number; w?: string; at?: string; [k: string]: any };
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
  (o.tags ?? []).forEach((t: any, i: number) => out.push(<Tag key={'t' + i} text={t.text} x={t.x} y={t.y} at={at(tw(o.n, t.w, 0.2 + i * 0.15)) + 2} />));
  if (o.name) out.push(<NameCard key="nm" name={o.name.name} sub={o.name.sub} at={at(tw(o.n, o.name.w, 0.15))} />);
  return out;
};
/** camera: variant v chooses a move around a centre box */
const move = (f: number, len: number, c: Cam, v = 0): Cam => {
  const k = [
    [{ ...c, w: c.w * 1.12, h: c.h * 1.12 }, { ...c, w: c.w * 0.9, h: c.h * 0.9 }],
    [{ ...c, x: c.x - c.w * 0.08 }, { ...c, x: c.x + c.w * 0.08 }],
    [{ ...c, w: c.w * 0.88, h: c.h * 0.88 }, { ...c, w: c.w * 1.08, h: c.h * 1.08 }],
    [{ ...c, x: c.x + c.w * 0.08, y: c.y + c.h * 0.04 }, { ...c, x: c.x - c.w * 0.07, y: c.y - c.h * 0.04, r: -1.2 }],
  ][v % 4];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
const box = (x: number, y: number, w: number): Cam => ({ x, y, w, h: w * 0.5625 });
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
/** lips move while talking (from frame a to b) */
const talk = (f: number, a = 0, b = 1e9) => (f >= a && f < b ? { open: 0.1 + Math.abs(Math.sin(f / 2.6)) * 0.3 } : {});
const emo = (k?: string) => EMO[k ?? 'neutral'] ?? EMO.neutral;
const RIM = { night: '#9FB8FF', warm: '#FFD9A0', day: '#FFF0D0' };
const babyHold = (f: number) => <Baby x={0} y={-20} s={0.62} f={f} rot={-12} />;

type Who = { k: string; x: number; y?: number; emo?: string; g?: string; turn?: number; hold?: string; talk?: boolean | [string, string?]; s?: number; legs?: boolean; walkIn?: number; nodAt?: string; act?: string };
/** one figure; talk = true (whole shot) or [fromWord, toWord] */
const Fig: React.FC<{ p: Who; f: number; o: O; at: (s: number) => number; len: number; i: number; rim: string }> = ({ p, f, o, at, len, i, rim }) => {
  const tw0 = p.talk === true ? 0 : Array.isArray(p.talk) ? at(tw(o.n, p.talk[0], 0.05)) : 1e9;
  const tw1 = Array.isArray(p.talk) && p.talk[1] ? at(tw(o.n, p.talk[1], 0.95)) : 1e9;
  const turn = p.turn ?? (p.x < 0 ? 0.5 : -0.5);
  let pose: any = { ...emo(p.emo), turn, eyeX: turn * 1.6, ...((G as any)[p.g ?? ''] ?? {}), ...br(f, i), ...talk(f, tw0, tw1) };
  if (p.hold === 'baby') pose = { ...pose, ...G.protect, headTilt: 6 + Math.sin(f / 14) * 4 };
  if (p.hold === 'phone') pose = { ...pose, rhx: 30, rhy: -400, headTilt: -4 };
  if (p.act === 'rock') pose = { ...pose, lean: Math.sin(f / 16) * 4 };
  if (p.nodAt) pose = { ...pose, ...nod(f, at(tw(o.n, p.nodAt, 0.5))) };
  let x = p.x;
  if (p.walkIn) { const k = clamp(f / 40); const w = walk(f, { dir: Math.sign(-p.walkIn) || 1 }); if (k < 1) { pose = { ...pose, ...w.pose }; } x = p.x + p.walkIn * (1 - E.out(k)); }
  const hold = p.hold === 'baby' ? babyHold(f) : p.hold === 'phone' ? <Phone x={0} y={0} s={0.45} f={f} /> : p.hold === 'tea' ? <Finjan x={0} y={0} s={0.9} /> : p.hold === 'monitor' ? <Monitor x={0} y={-40} s={0.38} f={f} level={o.level ?? 0} /> : undefined;
  return <Puppet look={K[p.k]} pose={pose} x={x} y={p.y ?? 40} s={p.s ?? 1} frame={f} rim={rim} legs={p.legs} holdR={hold} handR={hold ? 'relaxed' : 'open'} />;
};
const Cast: React.FC<{ who: Who[]; f: number; o: O; at: (s: number) => number; len: number; rim: string }> = ({ who, ...r }) => <>{who.map((p, i) => <Fig key={i} p={p} i={i} {...r} />)}</>;

// ---------- 1. the bedroom at night: Noura and the monitor ----------
/** o: night, pose lie|sit, emo, level (number | 'cue' from w), man, close, mon, sleep */
export const Bed = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.night ?? 1, tE = at(tw(o.n, o.w, 0.25));
  const level = o.level === 'cue' ? clamp((f - tE) / 10) : (o.level ?? 0);
  const sit = o.pose === 'sit' ? 1 : o.pose === 'rise' ? ramp(f, tE - 10, tE + 14) : 0;
  const e = o.emo ?? (level > 0.3 ? 'shocked' : 'tender');
  const pose = kfPose(f, [[0, { ...emo(o.sleep ? 'neutral' : e), lids: o.sleep ? 1 : emo(e).lids, turn: 0.35, ...G.clasp, rhx: 60, rhy: -360 }]]);
  const c = o.close ? box(-260, -560, 1300) : box(-150, -540, 2000);
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={night > 0.5 ? 0.62 : 0.35}>
      <L p={0.5}><Bedroom f={f} night={night} /></L>
      <L><Ground y={0} color="#4A3E5A" lip="#5A4E6A" />
        <g transform={`translate(${-360 + (1 - sit) * 300},${-260 - (1 - sit) * 160}) rotate(${(1 - sit) * -90})`}><Puppet look={K.noura} pose={{ ...pose, ...br(f) }} x={0} y={0} s={0.9} frame={f} rim={RIM.night} legs={false} /></g>
        <BedFront x={-200} />
        {(o.mon ?? true) && <Monitor x={-120 + sit * -60} y={-420 - sit * 170} s={0.55 + sit * 0.1} rot={-8 + sit * 4} f={f} level={level} man={o.man ? clamp((f - tE) / 12) : 0} />}
        <Lamp x={-980} y={-320} on={night > 0.5 ? 0.25 : 0} s={0.6} />
      </L>
      {night > 0.5 && <Wash color="#3A4A9A" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the nursery: the crib, the wall camera, Fahad on the phone, Noura rocking ----------
/** o: night, who fahad|noura|fahadPlay|none, emo, laugh (cue), camview, turn */
export const Nurse = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.night ?? 1, tE = at(tw(o.n, o.w, 0.4));
  const who: Who[] = [];
  if (o.who === 'fahad') who.push({ k: 'fahad', x: -700, emo: f > tE && o.laugh ? 'happy' : (o.emo ?? 'warm'), hold: 'phone', turn: -0.4, talk: true });
  if (o.who === 'noura') who.push({ k: 'noura', x: 520, emo: o.emo ?? 'tender', hold: 'baby', act: 'rock', turn: -0.4 });
  if (o.who === 'fahadPlay') who.push({ k: 'fahad', x: 520, emo: o.emo ?? 'happy', hold: 'baby', act: 'rock', turn: -0.4, talk: true });
  const c = o.close ? box(-500, -620, 1300) : box(-60, -540, 2100);
  const cam = move(f, len, c, o.v ?? 0);
  const inner = (
    <>
      <L p={0.5}><Nursery f={f} night={night} /></L>
      <L><Ground y={0} color={night > 0.5 ? '#3A4A4A' : '#C9B08A'} lip="#5A6A6A" />
        <Crib x={o.who === 'noura' || o.who === 'fahadPlay' ? -200 : 300} y={0} f={f} baby={!(o.who === 'noura' || o.who === 'fahadPlay')} />
        <Cast who={who} f={f} o={o} at={at} len={len} rim={night > 0.5 ? RIM.night : RIM.day} />
        {o.who === 'fahad' && <Glow x={-660} y={-400} r={260} color="#8FD8FF" o={0.45} />}
      </L>
      <L p={1.1}><WallCam x={o.who === 'noura' || o.who === 'fahadPlay' ? -200 : 300} y={-1130} s={1.1} f={f} turn={(o.turn ? Math.sin(f / 40) * 12 : 0) - 8} /></L>
      {night > 0.5 && <Wash color="#2A3A7A" o={0.28} />}
    </>
  );
  if (o.camview) {
    const { W, H } = { W: 1, H: 1 };
    return (
      <Scene cam={cam} vignette={0.75} grade={<>{Array.from({ length: 60 }, (_, i) => <rect key={i} x={0} y={(i * 37 + f * 3) % 1100} width={4000} height={3} fill="#C8FFE8" opacity={0.06} />)}<rect width={4000} height={2400} fill="#4AFF9A" opacity={0.08} style={{ mixBlendMode: 'overlay' } as any} /></>}>
        {inner}
        <Tag text={`REC ● 0${o.hh ?? 3}:${String(4 + Math.floor((start + f / 30) / 60) % 50).padStart(2, '0')}`} x={0.16} y={0.08} bg="#101820" color="#FF5A5A" at={0} />
        {words(o, at)}
      </Scene>
    );
  }
  return <Scene cam={cam} vignette={night > 0.5 ? 0.6 : 0.3}>{inner}{words(o, at)}</Scene>;
};

// ---------- 3. the living room: dialogue, breakfast, play ----------
/** o: night, who [Who], table breakfast|tea, frame, carpet (baby on carpet with Fahad), sofa */
export const Living = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const night = o.night ?? 0.1;
  const c = o.close ? box(o.cx ?? 0, -600, 1400) : box(o.cx ?? 0, -540, 1900);
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={night > 0.5 ? 0.55 : 0.32}>
      <L p={0.45}><Room f={f} night={night} wall={o.wall ?? '#C9A08A'} /></L>
      <L><Ground y={0} color="#8A5A44" lip="#B07A60" />
        {o.sofa !== false && <Sofa x={o.sofaX ?? -650} y={0} s={0.9} color="#5A6E8A" />}
        <Lamp x={950} y={-10} on={night > 0.5 ? 1 : 0.3} s={0.9} /><Plant x={-1300} y={0} f={f} s={0.9} />
        {o.carpet && <><rect x={-700} y={-30} width={1400} height={60} rx={30} fill="#C24A4A" /><Baby x={o.babyX ?? 120} y={-60} s={0.8} f={f} awake={1} rot={Math.sin(f / 10) * 4} /></>}
        <Cast who={o.who ?? []} f={f} o={o} at={at} len={len} rim={night > 0.5 ? RIM.night : RIM.warm} />
        {o.table && <><Table x={o.tableX ?? 0} y={0} w={760} top={250} color="#7A4A32" />
          {o.table === 'breakfast' && <g transform={`translate(${o.tableX ?? 0},-280)`}><ellipse cx={-180} cy={0} rx={90} ry={20} fill="#FFF8EC" stroke={LN} strokeWidth={4} /><circle cx={-180} cy={-14} r={34} fill="#E8B84A" stroke={LN} strokeWidth={3} /><Finjan x={60} y={0} /><Finjan x={160} y={0} />{[0, 1].map((i) => <path key={i} d={`M${60 + i * 100},${-50 - ((f * 1.3 + i * 30) % 60)} q10,-16 0,-32`} stroke="#FFF" strokeWidth={4} fill="none" opacity={0.5} />)}</g>}
          {o.table === 'tea' && <g transform={`translate(${o.tableX ?? 0},-280)`}><Finjan x={-60} y={0} /><Finjan x={80} y={0} /><Dallah x={-220} y={0} s={0.6} f={f} /></g>}
        </>}
      </L>
      {night > 0.5 && <Wash color="#2A2A6A" o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the phone screen (the monitor app, messages, calls, calendar) ----------
export const Screen = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = ramp(f, 4, Math.max(20, len - 10), E.inOut);
  return (
    <Scene cam={move(f, len, box(0, -520, 1700), o.v ?? 0)} vignette={0.65}>
      <L p={0.4} blur={6}>{o.bg === 'room' ? <Room f={f} night={o.night ?? 0.2} /> : <Bedroom f={f} night={o.night ?? 1} />}</L>
      <L><BigPhone f={f} mode={o.mode} k={k} chat={o.chat} who={o.who} n={o.calls} x={0} y={-520} s={1.05} rot={Math.sin(f / 40) * 1.5} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the café: Noura and Hessa ----------
/** o: eN, eH emotions; spill (cue w); earbud; photo; talkH / talkN */
export const CafeT = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.5));
  const spill = o.spill ? clamp((f - tE) / 14) : 0;
  const hPose = o.spill && f > tE ? 'face' : o.photo ? 'paper' : undefined;
  const c = o.close === 'h' ? box(330, -600, 1300) : o.close === 'n' ? box(-330, -600, 1300) : box(0, -560, 2000);
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)}>
      <L p={0.4}><Cafe f={f} dusk={o.dusk ?? 0.2} /></L>
      <L><Ground y={0} color="#B07A50" lip="#D9A070" /><CafeChair x={-360} y={0} /><CafeChair x={360} y={0} flip />
        <Fig p={{ k: 'noura', x: -320, y: 130, emo: o.eN ?? 'determined', legs: false, talk: o.talkN ?? false, hold: o.phoneN ? 'phone' : undefined }} i={0} f={f} o={o} at={at} len={len} rim={RIM.warm} />
        <Fig p={{ k: 'hessa', x: 320, y: 130, emo: f > tE && o.spill ? 'shocked' : (o.eH ?? 'worried'), g: hPose, legs: false, talk: o.talkH ?? false }} i={1} f={f} o={o} at={at} len={len} rim={RIM.warm} />
        <Table x={0} y={0} w={620} top={230} color="#5A3A2A" round />
        <Finjan x={120} y={-256} rot={spill * 80} />
        {spill > 0 && <ellipse cx={170 + spill * 60} cy={-252} rx={20 + spill * 90} ry={8} fill="#B5703A" opacity={0.8} />}
        {o.earbud && <path d="M-200,-300 Q0,-200 230,-420" stroke="#F2F2F6" strokeWidth={6} fill="none" />}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the majlis ----------
/** o: seat [{k, x, emo, talk}], door none|knock|open (cue w), cupDrop (cue w), stand (cue w), ring, phoneUp (cue w), night */
export const MajlisT = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const after = (x: string | undefined) => (x ? f > at(tw(o.n, x, 0.35)) : false);
  const seats: Who[] = (o.seat ?? []).map((p: Who) => ({ ...p, y: 60, legs: false }));
  const open = o.door === 'open' ? clamp((f - tE + 10) / 14) : o.door === 'in' ? 1 : 0;
  const knockShake = o.door === 'knock' && f > tE && f < tE + 24 ? Math.sin(f * 2) * 6 : 0;
  const drop = o.cupDrop ? clamp((f - at(tw(o.n, o.cupDrop, 0.3))) / 12) : 0;
  const stand = o.stand ? ramp(f, at(tw(o.n, o.stand, 0.3)), at(tw(o.n, o.stand, 0.3)) + 24) : 0;
  const c = o.cam ? box(o.cam[0], o.cam[1] + 170, o.cam[2]) : box(0, -340, 1800);
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={0.4}>
      <L p={0.45}><Majlis f={f} night={o.night ?? 0.4} /></L>
      <L><Carpet y={0} />
        {o.door && <g transform={`translate(${knockShake},0)`}><Door x={1500} open={open} /></g>}
        {open > 0.4 && <Cast who={[{ k: 'mother', x: 1640, emo: 'determined', turn: -0.5 }, { k: 'noura', x: 1430, emo: o.eN ?? 'determined', hold: 'baby', turn: -0.5, walkIn: o.door === 'open' ? 200 : 0 }]} f={f} o={o} at={at} len={len} rim={RIM.warm} />}
        {seats.map((p, i) => {
          const st = p.k === 'abuhessa' ? stand : 0;
          return <g key={i}><g transform={`translate(0,${-st * 160})`}><Fig p={{ ...p, emo: p.k === 'fahad' && (o.cupDrop && drop > 0) ? 'shocked' : p.emo, g: p.k === 'hessa' && after(o.phoneUp) ? 'raise' : p.g }} i={i} f={f} o={o} at={at} len={len} rim={RIM.warm} /></g><Cushion x={p.x} y={0} w={460} color={['#2F5A7A', '#3A6A4A', '#6A3A5A', '#7A5A2A'][i % 4]} /></g>;
        })}
        <Dallah x={o.dallahX ?? -1050} y={20 + stand * 0} s={0.8} f={f} /><Incense x={1150} y={40} f={f} s={0.9} />
        {(o.seat ?? []).filter((p: Who) => p.k === 'fahad').map((p: Who, i: number) => <g key={i}><Finjan x={p.x + 90 + drop * 60} y={-330 + drop * 350} rot={drop * 140} />{drop >= 1 && <ellipse cx={p.x + 160} cy={30} rx={110} ry={16} fill="#7A3A1A" opacity={0.7} />}</g>)}
        {o.ring && <RingBox x={150 - ramp(f, at(tw(o.n, o.ring, 0.3)), at(tw(o.n, o.ring, 0.3)) + 30) * 280} y={20} s={1.1} open={0} />}
        {o.phoneUp && after(o.phoneUp) && [0, 1, 2].map((i) => { const r = 80 + ((f * 4 + i * 50) % 150); return <circle key={i} cx={(o.seat.find((p: Who) => p.k === 'hessa')?.x ?? 0) + 120} cy={-560} r={r} fill="none" stroke="#FFE3A6" strokeWidth={8} opacity={1 - (r - 80) / 150} />; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. mirror, sketching, shop, bank (flashback), car ----------
export const MirrorT = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const spray = o.spray ? clamp((f - at(tw(o.n, o.w, 0.4))) / 20) : 0;
  const pose = { ...EMO.proud, turn: 0.45, eyeX: 0.8, ...(o.spray ? { rhx: 60, rhy: -420 } : G.lapel), ...br(f) };
  return (
    <Scene cam={move(f, len, box(-100, -620, 1900), o.v ?? 0)}>
      <L p={0.45}><Bedroom f={f} night={0} wall="#D8C2A6" /></L>
      <L><Ground y={0} color="#9A7A5A" lip="#B89A7A" />
        <Mirror x={350} y={0} s={0.9}><Puppet look={K.fahad} pose={{ ...pose, turn: -0.45, eyeX: -0.8 }} x={0} y={-60} s={0.85} frame={f} /></Mirror>
        <Puppet look={K.fahad} pose={pose} x={-380} y={40} s={1} frame={f} rim={RIM.day} />
        {spray > 0 && spray < 1 && Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-300 + i * 18 * spray} cy={-430 + Math.sin(i) * 30 * spray} r={10 + i} fill="#FFFFFF" opacity={0.3 * (1 - spray)} />)}
        {o.bag && <rect x={-900} y={-180} width={260} height={180} rx={20} fill="#3A2A2A" stroke={LN} strokeWidth={5} />}
      </L>
      {words(o, at)}
    </Scene>
  );
};
export const Sketch = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const draw = ramp(f, 0, len, E.inOut);
  return (
    <Scene cam={move(f, len, box(-100, -560, 1800), o.v ?? 0)}>
      <L p={0.45}><Room f={f} night={0} wall="#D9B79A" /></L>
      <L><Ground y={0} color="#8A5A44" lip="#B07A60" />
        <Fig p={{ k: 'noura', x: -200, y: 130, emo: o.emo ?? 'warm', legs: false, g: 'paper' }} i={0} f={f} o={o} at={at} len={len} rim={RIM.day} />
        <Table x={-150} y={0} w={900} top={230} color="#A87A52" />
        <g transform="translate(-150,-262) skewX(-20)"><rect x={-160} y={-14} width={320} height={22} fill="#FFF8EC" stroke={LN} strokeWidth={3} /></g>
        <Plant x={-1200} y={0} f={f} />
      </L>
      {o.dream && <L p={0.8}><g transform="translate(520,-820)"><ellipse cx={0} cy={0} rx={360} ry={280} fill="#FFF8EC" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-180 + i * 180},30)`} opacity={clamp(draw * 3 - i)}><path d="M-40,-160 L40,-160 L80,140 L-80,140 Z" fill={['#1E1A22', '#3E3550', '#4A2E3E'][i]} stroke={LN} strokeWidth={4} /><path d="M-10,-150 L-40,130" stroke={['#C9962F', '#E88AA6', '#9CC8E8'][i]} strokeWidth={6} /></g>)}
        {o.sign && <text x={0} y={-180} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={64} fill="#8E2638">NOURA</text>}</g></L>}
      {words(o, at)}
    </Scene>
  );
};
export const ShopT = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, box(o.cx ?? 0, -520, o.cw ?? 1800), o.v ?? 0)}>
      <L p={0.5}><Shop f={f} /></L>
      <L><Ground y={0} color="#C9AE8E" lip="#E0C8A8" />
        <Fig p={{ k: 'noura', x: -150, emo: o.emo ?? 'happy', talk: o.talkN ?? false, nodAt: o.nodAt }} i={0} f={f} o={o} at={at} len={len} rim={RIM.day} />
        <Counter x={-150} />
        {o.hessa && <Fig p={{ k: 'hessa', x: 700, emo: 'happy', walkIn: 500, turn: -0.5, hold: 'tea' }} i={1} f={f} o={o} at={at} len={len} rim={RIM.day} />}
        {o.salem && <Baby x={-600} y={-360} s={0.7} f={f} awake={1} />}
      </L>
      <Motes n={14} o={0.4} />
      {words(o, at)}
    </Scene>
  );
};
export const BankT = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  return (
    <Scene cam={move(f, len, box(0, -580, 2000), o.v ?? 0)} vignette={0.5}>
      <L p={0.45}><Bank f={f} /></L>
      <L><Ground y={0} color="#B8C0C8" lip="#D0D8E0" />
        <Fig p={{ k: 'hessa', x: 330, y: 40, emo: f > tE && o.cry ? 'grieving' : (o.eH ?? 'warm'), legs: false, talk: o.talkH ?? false }} i={0} f={f} o={o} at={at} len={len} rim={RIM.warm} />
        <Counter x={330} w={760} color="#C8D0D8" />
        <Fig p={{ k: 'fahad', x: -380, emo: o.eF ?? 'warm', hold: o.showPhone ? 'phone' : o.gift ? 'tea' : undefined, talk: true, walkIn: o.walk ? -300 : 0 }} i={1} f={f} o={o} at={at} len={len} rim={RIM.warm} />
        {o.gift && <g transform={`translate(${-100 + ramp(f, tE, tE + 20) * 220},-360)`}><rect x={-50} y={-40} width={100} height={80} fill="#E88AA6" stroke={LN} strokeWidth={4} /><path d="M-50,0 H50 M0,-40 V40" stroke="#E8B84A" strokeWidth={8} /></g>}
      </L>
      <Wash color="#E8A860" o={0.22} mode="soft-light" />
      {words(o, at)}
    </Scene>
  );
};
export const Drive = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  if (o.map) {
    const k = ramp(f, 4, len - 6);
    return <Scene cam={move(f, len, box(0, -400, 2600), o.v ?? 0)} vignette={0.3}><L><RoadMap f={f} k={k} /></L>{words(o, at)}</Scene>;
  }
  const night = o.night ?? 0;
  const head = (lk: any, x: number) => <g transform={`translate(${x},-250)`}><circle r={44} fill={lk.skin} stroke={LN} strokeWidth={4} /><path d="M-52,10 Q-60,-60 0,-62 Q60,-60 52,10 L40,40 L-40,40 Z" fill={lk.hatColor} stroke={LN} strokeWidth={4} opacity={0.95} /></g>;
  return (
    <Scene cam={move(f, len, box(0, -500, 2400), o.v ?? 1)}>
      <Sky k={night > 0.5 ? 'night' : 'morning'} horizon={-200} sun={night > 0.5 ? null : [700, -800, 70]} moon={night > 0.5 ? [-600, -800] : null} stars={night > 0.5} />
      <Clouds k={night > 0.5 ? 'night' : 'morning'} y={-900} n={4} speed={12} />
      <L p={0.5}><Street f={f} lit={night} scroll={f * 14} /></L>
      <L><Ground y={0} color="#4A4A52" lip="#6A6A72" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-2000 + ((i * 600 - f * 30) % 4800 + 4800) % 4800} y={120} width={220} height={20} fill="#F2E6C8" />)}
        <Car x={0} y={60 + Math.sin(f / 4) * 2} s={1.1} color={o.color ?? '#E8E4DC'} f={f} lights={night} driver={<g>{head(K.noura, 100)}{o.mother && head(K.mother, -120)}</g>} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. dark cards: titles, numbers, the clock ----------
/** o: ar [lines], clock [h,m] spinning, icon monitor|q, glow */
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const { W, H } = useAspect();
  const k = clamp(f / 12), s = 1 + (f / Math.max(1, len)) * 0.06;
  return (
    <AbsoluteFill style={{ background: '#0B0A14' }}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
        <defs><radialGradient id={`cg${o.n}`}><stop offset="0" stopColor={o.glow ?? '#4A7AE0'} stopOpacity={0.5} /><stop offset="1" stopColor={o.glow ?? '#4A7AE0'} stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-40} r={520 + noise(f / 6, 1) * 30} fill={`url(#cg${o.n})`} />
        <g transform={`scale(${s})`} opacity={k}>
          {o.ar && o.ar.map((t: string, i: number) => <text key={i} x={0} y={-90 + i * 150 - (o.ar.length - 1) * 60} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={o.arSize ?? 120} fill="#FFF4DC">{t}</text>)}
          {o.ar && <path d={`M${-320 * k},${110 + (o.ar.length - 1) * 80} L${320 * k},${110 + (o.ar.length - 1) * 80}`} stroke="#E8B84A" strokeWidth={6} />}
          {o.clock && <g transform="translate(0,-40) scale(2.2)"><Clock x={0} y={0} r={90} h={o.clock[0] + (o.spin ? f / 8 : 0)} m={o.clock[1] + (o.spin ? f * 7 : f * 0.4)} /></g>}
          {o.icon === 'monitor' && <g transform="translate(0,60) scale(1.6)"><Monitor x={0} y={0} f={f} level={o.level ?? 0.6} man={1} /></g>}
          {o.icon === 'q' && <text x={0} y={120} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={420} fill="#D7263D" stroke="#FFF4DC" strokeWidth={8}>?</text>}
          {o.icon === 'two' && [-1, 1].map((sg) => <g key={sg} transform={`translate(${sg * 260},120) scale(1.15)`}><Puppet look={sg < 0 ? K.noura : K.hessa} pose={{ ...EMO.determined, turn: -sg * 0.4, ...br(f, sg) }} x={0} y={0} frame={f} /></g>)}
          {o.icon === 'drawer' && <g transform="translate(0,120)"><rect x={-500} y={-200} width={1000} height={360} fill="#7A4A32" stroke={LN} strokeWidth={8} /><rect x={-460} y={-170} width={920} height={60} fill="#5A3222" /><g transform={`translate(0,${-60 + clamp(f / 40) * 40})`}><Monitor x={0} y={-60} s={0.8} f={f} level={0} /></g><rect x={-520} y={-130 + clamp(f / 40) * 20} width={1040} height={300} fill="#8E5A3E" stroke={LN} strokeWidth={8} /><circle cx={0} cy={30} r={22} fill="#E8B84A" /></g>}
        </g>
      </svg>
      {words(o, at)}
    </AbsoluteFill>
  );
};
