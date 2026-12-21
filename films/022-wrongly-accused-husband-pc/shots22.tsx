// Reel 022: The Wrongly Accused Husband. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { E, clamp, kfPose, noise, ramp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash, useAspect } from '../engine/stage';
import { Motes, Sky } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, nod, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { B, Bed, BigPhone, Blanket, Bedroom, C, Clock, Desk, Folder, Jacket, Lamp, LN, Nightstand, Office, Phone, Plant, Room, Sofa, Stand, Table, Tree, pt } from './kit22';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', GOLD = '#FFE0A0', SCREEN = '#8FD8FF';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const FLOOR = '#8A5A44', OFFLOOR = '#5A6476';

/** Ahmed asleep: the puppet laid on its side behind the blanket */
const Sleeper: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(-86)`}>
    <Puppet look={C.ahmed} pose={{ ...EMO.neutral, lids: 1, smile: 0.1, ...G.clasp, headTilt: Math.sin(f / 30) * 1.5, headY: Math.sin(f / 22) * 3 }} x={0} y={0} s={s} frame={f} legs={false} shadow={false} rim={NIGHT} />
  </g>
);

// 1a. midnight: a message reaches Ahmed's phone (hook: phone wakes, bubble pops, all in the first seconds)
export const Hook: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tMsg = at(pt(1, 0.18));
  const cam = push(f, len, B(0, -560, 1100), B(0, -560, 860));
  const k = ramp(f, tMsg - 4, tMsg + 8, E.back);
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#11122A" /><Glow x={0} y={-600} r={900} color="#3A4AA8" o={0.4} /></L>
      <L><BigPhone x={0} y={-470} s={1.0} rot={-3 + Math.sin(f / 30) * 1.5} k={k} f={f} buzz={f > tMsg - 4 && f < tMsg + 14 ? 1 : 0} time="12:00" /></L>
      <Big text="12:00 AM" at={3} y={0.07} size={140} />
      <Motes n={10} o={0.4} />
    </Scene>
  );
};

// 1b. the phone lights up on the nightstand beside the sleeping husband
export const Nightstand1: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -420, 1000), B(-80, -420, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Bedroom f={f} /></L>
      <L><Ground y={0} color="#3A2E4A" lip="#4E4060" /><Bed x={120} y={0} /><ellipse cx={-330} cy={-290} rx={150} ry={60} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
        <Sleeper f={f} x={80} y={-300} s={0.9} />
        <Blanket x={120} y={0} f={f} />
        <Nightstand x={-720} y={0} />
        <Phone x={-720} y={-262} s={0.6} rot={90} f={30} glow={1} /><Glow x={-720} y={-280} r={260} color={SCREEN} o={0.5 + noise(f / 5, 2) * 0.2} /></L>
      <Tag text="AHMED" at={6} x={0.5} y={0.12} />
    </Scene>
  );
};

// 2. his wife Fatima read it while he slept
export const FatimaReads: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -460, 1000), B(-180, -480, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Bedroom f={f} /></L>
      <L><Ground y={0} color="#3A2E4A" lip="#4E4060" /><Bed x={360} y={0} /><ellipse cx={-90} cy={-290} rx={150} ry={60} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
        <Sleeper f={f} x={320} y={-300} s={0.9} />
        <Blanket x={360} y={0} f={f} />
        <Puppet look={C.fatima} pose={{ ...EMO.worried, eyeY: 0.7, eyeX: 0.2, ...G.paper, ...br(f) }} x={-470} y={60} s={1.02} frame={f} rim={SCREEN} holdR={<Phone x={-30} y={-30} s={0.5} f={30} />} />
        <Glow x={-470} y={-420} r={300} color={SCREEN} o={0.4} /></L>
      <NameCard name="FATIMA" sub="his wife" at={at(pt(2, 0.2))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 3. this story is pure fiction (dark card, Arabic)
export const Fiction: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const { W, H } = useAspect();
  const k = clamp(f / 12), s = 1 + (f / len) * 0.06;
  return (
    <AbsoluteFill style={{ background: '#0B0710' }}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
        <defs><radialGradient id="fg"><stop offset="0" stopColor="#4A8AE0" stopOpacity={0.5} /><stop offset="1" stopColor="#4A8AE0" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#E8B84A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. ten quiet years, and his friend Majid visited every week
export const TenYears: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tM = at(pt(4, 0.45));
  const w = walk(f, { cps: 0.7, dir: -1, stride: 70 });
  const mx = Math.max(520, 980 + w.dx);
  const cam = camAt(f, [[0, B(-140, -420, 1000)], [tM, B(-60, -420, 1040)], [len + 4, B(80, -430, 960), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.15} wall="#D9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Sofa x={-200} y={0} s={0.85} color="#3E6A7A" /><Plant x={-760} y={0} f={f} s={0.9} />
        <Puppet look={C.fatima} pose={{ ...EMO.happy, turn: 0.4, eyeX: 0.8, ...G.clasp, ...br(f) }} x={-370} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.ahmed} pose={{ ...EMO.happy, turn: 0.4, eyeX: 0.8, ...(f > tM ? G.raise : G.belly), ...br(f, 2) }} x={-60} y={110} s={1.02} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.majid} pose={{ ...(mx > 520 ? w.pose : {}), ...EMO.warm, turn: -0.5, eyeX: -0.8, ...G.raise, ...br(f, 3) }} x={mx} y={50} s={1.02} frame={f} rim={WARM} /></L>
      <Big text="10 YEARS" at={4} out={tM} y={0.07} size={150} />
      <NameCard name="MAJID" sub="his best friend" at={tM + 4} x={0.5} y={0.1} />
    </Scene>
  );
};

// 5a. but this last month, Ahmed came home late
export const LateDoor: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const open = ramp(f, 0, 20);
  const w = walk(f, { cps: 0.45, dir: 1, stride: 50 });
  const cam = push(f, len, B(-40, -420, 960), B(-60, -440, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={1} wall="#5E5A8A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" />
        <g transform="translate(-320,0)"><rect x={-170} y={-640} width={340} height={640} fill="#1A1E3A" /><Glow x={0} y={-300} r={300} color="#7A8AFF" o={0.25} /><rect x={-170} y={-640} width={340 * (1 - open * 0.75)} height={640} fill="#6B3A2A" stroke={LN} strokeWidth={5} /><circle cx={-170 + 300 * (1 - open * 0.75)} cy={-300} r={12} fill="#E8B84A" /></g>
        <Puppet look={C.ahmed} pose={{ ...w.pose, ...EMO.worried, eyeX: 0.6, lhx: -30, lhy: -290 }} x={-360 + w.dx} y={40} s={1} frame={f} rim={NIGHT} />
        <Puppet look={C.fatima} pose={{ ...EMO.worried, turn: -0.5, eyeX: -0.8, ...G.clasp, ...br(f) }} x={290} y={40} s={1} frame={f} rim={NIGHT} />
        <Clock x={170} y={-820} r={80} h={11} m={40 + f * 0.1} /></L>
      <Big text="11:40 PM" at={6} y={0.07} size={150} />
    </Scene>
  );
};

// 5b. and took calls on the balcony, while she watched through the glass
export const Balcony: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(80, -460, 1000), B(120, -480, 820));
  return (
    <Scene cam={cam}>
      <Sky k="night" horizon={-150} moon={[500, -1300]} stars />
      <L p={0.3}>{Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-1500 + i * 360} y={-300 - (i % 3) * 260} width={300} height={600 + (i % 3) * 260} fill={['#2F3A5E', '#3A3466', '#263050'][i % 3]} stroke={LN} strokeWidth={4} />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={-1470 + i * 360 + (j % 3) * 85} y={-260 - (i % 3) * 260 + Math.floor(j / 3) * 110} width={46} height={60} fill={(i * 7 + j) % 3 ? '#FFD27A' : '#262046'} />)}</g>)}</L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <Puppet look={C.ahmed} pose={{ ...EMO.warm, smile: 0.7, turn: 0.5, eyeX: 0.7, rhx: 40, rhy: -400, talk: 1, ...br(f) }} x={320} y={40} s={1} frame={f} rim={NIGHT} holdR={<Phone x={0} y={-40} s={0.45} f={30} />} />
        <rect x={-600} y={-260} width={1400} height={20} fill="#B8BEC8" stroke={LN} strokeWidth={3} />{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-590 + i * 95} y={-240} width={10} height={240} fill="#B8BEC8" />)}
        <g transform="translate(-480,0)"><rect x={-260} y={-1000} width={520} height={1000} fill="#1A1E3A" opacity={0.8} stroke="#D9D2C2" strokeWidth={16} />
          <Puppet look={C.fatima} pose={{ ...EMO.worried, turn: 0.5, eyeX: 0.9, ...G.clasp, ...br(f, 1) }} x={0} y={60} s={0.95} frame={f} tint="#2A2A5A" tintK={0.4} />
          <rect x={-260} y={-1000} width={520} height={1000} fill="#9FD0E6" opacity={0.15} /><path d="M-200,-900 L-60,-700" stroke="#FFF" strokeWidth={10} opacity={0.3} /></g></L>
      <Tag text="BALCONY CALLS" at={10} x={0.6} y={0.12} />
    </Scene>
  );
};

// 6. then came that message, from a number with no name
export const NoName: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tN = at(pt(6, 0.6));
  const cam = push(f, len, B(0, -560, 900), B(0, -500, 700));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#11122A" /></L>
      <L><BigPhone x={0} y={-560} s={1} rot={2} f={f} k={1} time="12:00" />
        <circle cx={-148 + Math.sin(f / 9) * 4} cy={-634} r={150} fill="none" stroke="#D7263D" strokeWidth={12} strokeDasharray="34 16" opacity={ramp(f, tN - 8, tN + 4)} /></L>
      <Stamp text="NO NAME" at={tN} x={0.5} y={0.14} rot={-7} />
    </Scene>
  );
};

// 7. Fatima did not sleep that night
export const NoSleep: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -520, 720), B(-60, -540, 560));
  return (
    <Scene cam={cam} vignette={0.7}>
      <L p={0.4}><Bedroom f={f} dawn={ramp(f, 0, len) * 0.3} /></L>
      <L><Ground y={0} color="#3A2E4A" lip="#4E4060" />
        <Puppet look={C.fatima} pose={{ ...EMO.grieving, tear: 0.5, eyeX: 0.3, eyeY: -0.2, ...G.face, headTilt: Math.sin(f / 28) * 2, headY: Math.sin(f / 20) * 2 }} x={-140} y={60} s={1.05} frame={f} rim={NIGHT} legs={false} />
        <Clock x={120} y={-830} r={85} h={3} m={f * 0.4} /></L>
      <Big text="3:00 AM" at={4} y={0.07} size={150} />
    </Scene>
  );
};

// 8a. in the morning, she put the phone in front of him
export const PhoneSlide: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(pt(8, 0.25));
  const sl = ramp(f, tS - 10, tS + 10, E.out);
  const cam = push(f, len, B(0, -420, 1000), B(0, -430, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0} wall="#E8C49A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" />
        <Puppet look={C.fatima} pose={{ ...EMO.determined, turn: 0.5, eyeX: 0.8, ...(f < tS + 10 ? { rhx: 160 + sl * 60, rhy: -260 } : G.clasp), ...br(f) }} x={-250} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.ahmed} pose={{ ...(f > tS + 6 ? EMO.worried : EMO.warm), turn: -0.5, eyeX: -0.7, eyeY: 0.5, ...G.clasp, ...br(f, 2) }} x={250} y={110} s={1.02} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={620} top={220} color="#7A4A32" />
        <Phone x={-100 + sl * 200} y={-252} s={0.45} rot={90} f={30} />
        <g transform="translate(-230,-262)"><rect x={-30} y={-50} width={60} height={50} rx={8} fill="#FFF4DC" stroke={LN} strokeWidth={3} />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20},${-60 - ((f * 1.2 + i * 20) % 50)} q8,-14 0,-28`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.6} />)}</g></L>
      <Big text="MORNING" at={4} y={0.07} size={140} />
    </Scene>
  );
};

// 8b. ...and asked, in a broken voice, who she was
export const WhoIsShe: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -460, 640), B(-60, -470, 500));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Room f={f} night={0} wall="#D9AE8A" /></L>
      <L><Puppet look={C.fatima} pose={{ ...EMO.grieving, tear: ramp(f, 6, 30), talk: 1, turn: 0.3, eyeX: 0.6, ...G.point, ...br(f) }} x={-60} y={60} s={1.05} frame={f} rim={WARM} /></L>
      <Stamp text="WHO IS SHE?" at={at(pt(8, 0.85))} x={0.5} y={0.13} rot={-6} />
    </Scene>
  );
};

// 9. Ahmed calmly said: I have never seen this number in my life
export const Calm: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tC = at(pt(9, 0.4));
  const cam = push(f, len, B(40, -460, 720), B(40, -470, 560));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0} wall="#D9AE8A" /></L>
      <L><Puppet look={C.ahmed} pose={{ ...EMO.neutral, browIn: 4, eyeY: 0.5, talk: f > tC ? 1 : 0, ...G.paper, ...nod(f, tC + 20, 2, 6), ...br(f) }} x={40} y={60} s={1.05} frame={f} rim={WARM} holdL={<Phone x={40} y={-30} s={0.42} f={30} />} /></L>
      <Tag text="NEVER SEEN IT" at={tC} x={0.5} y={0.12} />
    </Scene>
  );
};

// 10. then he called the number in front of her
export const Calls: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -560, 900), B(0, -560, 720));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1A2A3A" /><Glow x={0} y={-560} r={800} color="#4CC38A" o={0.25} /></L>
      <L><BigPhone x={0} y={-560} s={1} rot={-2 + Math.sin(f / 20)} f={f} calling={1} time="7:30" /></L>
      <Big text="CALLING..." at={6} y={0.07} size={120} />
    </Scene>
  );
};

// 11a. a phone rang in the next room
export const Ring: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tR = at(pt(11, 0.1));
  const cam = camAt(f, [[0, B(-420, -440, 900)], [tR + 6, B(160, -520, 900), E.inOut], [len + 4, B(200, -540, 760), E.soft]]);
  const r = f > tR ? 1 : 0;
  return (
    <Scene cam={cam} shake={f > tR && f < tR + 6 ? 6 : 0}>
      <L p={0.4}><Room f={f} night={0} wall="#C9B08A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" />
        <Puppet look={C.fatima} pose={{ ...(r ? EMO.shocked : EMO.worried), turn: 0.6, eyeX: 0.9, ...G.clasp, ...br(f) }} x={-640} y={40} s={1} frame={f} rim={WARM} />
        <Puppet look={C.ahmed} pose={{ ...EMO.determined, turn: 0.6, eyeX: 0.9, rhx: 40, rhy: -400, ...br(f, 1) }} x={-380} y={40} s={1.02} frame={f} rim={WARM} holdR={<Phone x={0} y={-40} s={0.42} f={30} />} />
        <Stand x={300} y={0} /><Jacket x={300} y={-980} s={0.95} f={f} ring={r} /></L>
      <Stamp text="RING RING" at={tR + 2} x={0.6} y={0.09} rot={6} />
    </Scene>
  );
};

// 11b. inside the jacket Majid had left at their house
export const JacketReveal: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tJ = at(pt(11, 0.75));
  const cam = push(f, len, B(0, -620, 760), B(20, -640, 600));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0} wall="#C9B08A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Stand x={0} y={0} /><Jacket x={0} y={-980} s={1.1} f={f} ring={1} /></L>
      <Tag text="MAJID'S JACKET" at={tJ - 6} x={0.5} y={0.1} bg="#F2A0A0" />
    </Scene>
  );
};

// 12. the friend who visited every week wrote the message
export const MajidTypes: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(pt(12, 0.7));
  const cam = push(f, len, B(0, -440, 900), B(-20, -460, 700));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><Room f={f} night={1} wall="#3A3456" /></L>
      <L><Puppet look={C.majid} pose={{ ...EMO.proud, smile: 0.4, browIn: -8, eyeY: 0.7, lids: 0.45, rhx: 30, rhy: -330, lhx: -10, lhy: -330, ...br(f) }} x={0} y={60} s={1.05} frame={f} rim={SCREEN} holdR={<Phone x={-10} y={-40} s={0.5} f={f} />} />
        <Glow x={0} y={-380} r={280} color={SCREEN} o={0.35} /></L>
      <Wash color="#2A1A4A" o={0.25} mode="multiply" />
      <Stamp text="HE WROTE IT" at={tW} x={0.5} y={0.13} rot={-7} />
    </Scene>
  );
};

// 13. Ahmed and Majid were both up for branch manager; the interview in two days
export const Rivals: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t2 = at(pt(13, 0.7));
  const cam = push(f, len, B(20, -520, 1000), B(40, -540, 860));
  return (
    <Scene cam={cam}>
      <L p={0.4}><g transform="translate(-140,0)"><Office f={f} /></g></L>
      <L><Ground y={0} color={OFFLOOR} lip="#7A8496" />
        <Puppet look={C.ahmed} pose={{ ...EMO.determined, turn: 0.3, eyeX: 0.6, eyeY: -0.3, ...G.behind, ...br(f) }} x={-250} y={40} s={1} frame={f} rim={WARM} />
        <Puppet look={C.majid} pose={{ ...EMO.proud, turn: 0.1, eyeX: -0.5, ...G.lapel, ...br(f, 2) }} x={40} y={40} s={1} frame={f} rim={WARM} /></L>
      <Big text="" count={[2, 2, 1]} suffix=" DAYS" at={t2} y={0.07} size={150} />
      <Tag text="ONE CHAIR" at={at(pt(13, 0.3))} x={0.62} y={0.2} />
    </Scene>
  );
};

// 14. Majid wanted a broken home and a distracted man who would fail the interview
export const Plan: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t1 = at(pt(14, 0.2)), t2 = at(pt(14, 0.55));
  const crack = ramp(f, t1, t1 + 14);
  const cam = push(f, len, B(0, -560, 1000), B(0, -580, 840));
  return (
    <Scene cam={cam}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#2E2450" /><Glow x={0} y={-700} r={800} color="#D7263D" o={0.25} /></L>
      <L><g transform="translate(-80,-520) scale(0.9)">
        <rect x={-300} y={-260} width={600} height={520} fill="#F2D7B0" stroke={LN} strokeWidth={6} /><path d="M-360,-260 L0,-560 L360,-260 Z" fill="#C2506B" stroke={LN} strokeWidth={6} /><rect x={-60} y={0} width={120} height={260} fill="#6B3A2A" stroke={LN} strokeWidth={4} />{[-1, 1].map((s) => <rect key={s} x={s * 180 - 60} y={-160} width={120} height={110} fill="#FFD27A" stroke={LN} strokeWidth={4} />)}
        {crack > 0 && <path d={`M40,-560 L${10 - crack * 20},-380 L60,${-260 + crack * 80} L0,${160 + 100 * crack}`} stroke={LN} strokeWidth={12} fill="none" />}
        <g transform={`translate(${-crack * 30},0)`} opacity={1}><rect x={-300} y={-260} width={300} height={520} fill="#1A1E3A" opacity={crack * 0.35} /></g></g>
        <Puppet look={C.majid} pose={{ ...EMO.proud, smile: 0.5, browIn: -10, lids: 0.45, ...G.lapel, ...br(f) }} x={290} y={140} s={0.8} frame={f} tint="#2A1A4A" tintK={0.3} rim="#F2A0A0" /></L>
      <Tag text="BROKEN HOME" at={t1} x={0.4} y={0.1} bg="#F2A0A0" />
      <Tag text="DISTRACTED MAN" at={t2} x={0.4} y={0.18} bg="#F2A0A0" />
    </Scene>
  );
};

// 15. the late nights and the calls were him preparing for the interview
export const Prep: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -440, 960), B(20, -460, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} dusk={1} plate="" /></L>
      <L><Ground y={0} color={OFFLOOR} lip="#7A8496" /><Lamp x={-480} y={-10} on={1} s={0.85} />
        <Puppet look={C.ahmed} pose={{ ...EMO.determined, eyeY: 0.7, ...G.paper, ...nod(f, 30, 3, 5), ...br(f) }} x={60} y={-40} s={1.05} frame={f} rim={WARM} legs={false} />
        <Desk x={60} y={0} w={760} />
        <Folder x={-200} y={-300} s={0.42} open={1} label="INTERVIEW" /><Phone x={260} y={-292} s={0.4} rot={90} f={30} /></L>
      <Wash color="#E8C090" o={0.2} mode="soft-light" />
      <Tag text="INTERVIEW PREP" at={at(pt(15, 0.3))} x={0.5} y={0.1} bg="#FFD27A" />
    </Scene>
  );
};

// 16. Fatima cried and said: forgive me, I believed a message and never asked you
export const Sorry: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tH = at(pt(16, 0.55));
  const cl = ramp(f, tH - 10, tH + 10, E.inOut);
  const cam = push(f, len, B(0, -440, 900), B(0, -450, 700));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.1} wall="#E0B48A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" />
        <Puppet look={C.fatima} pose={{ ...EMO.grieving, tear: 1, talk: f < tH ? 1 : 0, turn: 0.5, eyeX: 0.8, ...(cl > 0.5 ? G.chest : G.face), ...br(f) }} x={-300 + cl * 110} y={60} s={1} frame={f} rim={WARM} />
        <Puppet look={C.ahmed} pose={{ ...EMO.tender, turn: -0.5, eyeX: -0.8, ...(cl > 0.5 ? { lhx: -150, lhy: -330 } : G.clasp), ...nod(f, tH, 2, 6), ...br(f, 2) }} x={280 - cl * 100} y={60} s={1.02} frame={f} rim={WARM} /></L>
      <Tag text="FORGIVE ME" at={at(pt(16, 0.15))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 17a. two days later, Ahmed became branch manager
export const Promoted: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -460, 1000), B(0, -480, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} plate="" /></L>
      <L><Ground y={0} color={OFFLOOR} lip="#7A8496" />
        <Puppet look={C.ahmed} pose={{ ...EMO.proud, smile: 0.8, ...G.chest, ...nod(f, 16), ...br(f) }} x={0} y={-40} s={1.05} frame={f} rim={GOLD} legs={false} />
        <Desk x={0} y={0} w={760} plate="BRANCH MANAGER" /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="PROMOTED" at={10} x={0.5} y={0.13} rot={-7} color="#2E7A4E" />
    </Scene>
  );
};

// 17b. and Majid never visited again (the door closes on him)
export const DoorClosed: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const shut = ramp(f, 8, 26, E.out);
  const cam = push(f, len, B(-40, -460, 960), B(-40, -470, 800));
  return (
    <Scene cam={cam} shake={f > 25 && f < 31 ? 5 : 0}>
      <L p={0.4}><Sky k="dusk" horizon={-200} sun={[-500, -700, 60]} /></L>
      <L><Ground y={0} color="#B07A50" lip="#D9A070" />
        <Puppet look={C.majid} pose={{ ...EMO.worried, turn: -0.3, eyeX: -0.6, ...G.behind, ...br(f) }} x={190} y={60} s={1} frame={f} rim="#F2A0A0" />
        <g transform="translate(-230,0)"><rect x={-260} y={-1100} width={520} height={1100} fill="#F2D7B0" stroke={LN} strokeWidth={6} /><rect x={-180} y={-860} width={360} height={860} fill="#2A1E1A" /><rect x={-180} y={-860} width={360 * Math.max(0.05, shut)} height={860} fill="#6B3A2A" stroke={LN} strokeWidth={5} /><circle cx={-180 + 330 * shut} cy={-420} r={12} fill="#E8B84A" /></g></L>
      <Big text="NEVER AGAIN" at={30} y={0.07} size={130} />
    </Scene>
  );
};

// 18. trust is a tree: tear out its roots and it never grows back
export const TrustTree: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tR = at(pt(18, 0.3));
  const k = ramp(f, tR, tR + 24);
  const tB = at(pt(18, 0.7));
  const cam = push(f, len, B(0, -620, 1100), B(0, -640, 920));
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-150} sun={[500, -1200, 70]} />
      <L><Ground y={0} color="#B07A50" lip="#D9A070" /><Tree x={0} y={0} s={0.95} f={f} k={k * 0.6} />
        <Puppet look={C.fatima} pose={{ ...EMO.tender, ...G.chest, ...br(f) }} x={-320} y={60} s={0.85} frame={f} rim={GOLD} />
        <Puppet look={C.ahmed} pose={{ ...EMO.tender, ...G.chest, ...br(f, 2) }} x={320} y={60} s={0.87} frame={f} rim={GOLD} /></L>
      <Tag text="TRUST IS A TREE" at={6} x={0.5} y={0.08} bg="#FFD27A" />
      <Tag text="BEWARE WHO COMES BETWEEN" at={tB} x={0.5} y={0.16} bg="#F2A0A0" />
    </Scene>
  );
};

// 19. one message almost destroyed ten years
export const End: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tO = at(pt(19, 0.1));
  const cam = camAt(f, [[0, B(0, -340, 560)], [len, B(0, -440, 900), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.6} wall="#C98F7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Sofa x={0} y={0} s={0.85} color="#3E6A7A" /><Lamp x={540} y={-10} on={1} />
        <Puppet look={C.fatima} pose={{ ...EMO.happy, tear: 0.4, turn: 0.4, eyeX: 0.8, ...G.clasp, ...br(f) }} x={-170} y={110} s={1} frame={f} rim={GOLD} legs={false} />
        <Puppet look={C.ahmed} pose={{ ...EMO.tender, turn: -0.4, eyeX: -0.8, ...G.chest, ...br(f, 2) }} x={170} y={110} s={1.02} frame={f} rim={GOLD} legs={false} />
        <Table x={0} y={30} w={420} top={120} color="#7A4A32" /><Phone x={0} y={-112} s={0.45} rot={90} down /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="ONE MESSAGE" at={tO} x={0.5} y={0.12} rot={-6} color="#8E2638" />
      <Big text="STORY BEYOND" at={tO + 40} y={0.2} size={90} color="#FFF4DC" />
    </Scene>
  );
};
