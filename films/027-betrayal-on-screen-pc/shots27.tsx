// Reel 027: Betrayal on Screen. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { E, clamp, noise, ramp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, useAspect } from '../engine/stage';
import { Motes } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, nod, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { B, Bed, BigPhone, Blanket, Bedroom, C, Cafe, CafeChair, ChatPhone, Clock, Driveway, LN, Lamp, Nightstand, Phone, Photo, Plant, Room, Sofa, Suitcase, Table, pt } from './kit27';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', DAY = '#FFE8C0', GOLD = '#FFD27A', SCREEN = '#8FD8FF', ROSE = '#F7A8C8';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const FLOOR = '#5A3A44';
const dark = (c = '#141428', g = SCREEN, o = 0.22) => <><rect x={-1600} y={-1800} width={3200} height={3600} fill={c} /><Glow x={0} y={0} r={900} color={g} o={o} /></>;
const pulse = (f: number) => 0.55 + noise(f / 5, 3) * 0.25;

/** a puppet lying down asleep (rotated), breathing */
const Sleeper: React.FC<{ f: number; x: number; y: number; s?: number; who: 'badr' | 'shamma' }> = ({ f, x, y, s = 1, who }) => (
  <g transform={`translate(${x},${y}) rotate(-86)`}>
    <Puppet look={C[who]} pose={{ ...EMO.neutral, lids: 1, smile: 0.1, ...G.clasp, headTilt: Math.sin(f / 30) * 1.5, headY: Math.sin(f / 22) * 3 }} x={0} y={0} s={s} frame={f} legs={false} shadow={false} rim={NIGHT} />
  </g>
);

const STRANGER_ROWS = [{ t: 'Good evening.' }, { t: 'You deserve more.' }, { t: 'Thank you...', me: true }, { t: 'I miss your voice.' }];
const DATE_ROWS = [{ t: 'Our little secret.' }, { t: 'Delete this chat.', me: true }, { t: 'Tomorrow, 5 PM?', time: '2:58' }, { t: 'Same cafe.', time: '3:00' }];
const MOON_ROWS = [{ t: 'Sleep well.' }, { t: 'You are my moon.', mine: true }, { t: 'Good night.', me: true }];

// 1a. hook: at 3 AM a phone lights up on a dark table (from frame 0)
export const Hook: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const on = ramp(f, 2, 8, E.out);
  const cam = push(f, len, B(0, -300, 1100), B(0, -320, 760));
  return (
    <Scene cam={cam} shake={f > 3 && f < 10 ? 3 : 0} vignette={0.6}>
      <L p={0.4}><Room f={f} night={1} wall="#3A3450" /></L>
      <L><Ground y={0} color={FLOOR} lip="#6A4A54" /><Sofa x={-520} y={0} s={0.8} color="#4A3A5A" />
        <Table x={0} y={0} w={620} top={200} color="#4A2E2A" />
        <Phone x={0} y={-226} s={0.8} rot={90 + Math.sin(f * 0.9) * (f < 30 ? 3 : 0)} glow={on} f={f} />
        <Glow x={0} y={-300} r={420} color={SCREEN} o={on * pulse(f)} /></L>
      <Big text="3:00 AM" at={2} y={0.08} size={150} />
      <Tag text="SHE IS ASLEEP" at={Math.min(40, len - 12)} x={0.5} y={0.86} bg={NIGHT} />
    </Scene>
  );
};

// 1b. Shamma asleep in the next room
export const Asleep: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-80, -420, 1000), B(-60, -420, 820));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Bedroom f={f} /></L>
      <L><Ground y={0} color="#3A2E4A" lip="#4E4060" /><Bed x={120} y={0} /><ellipse cx={-330} cy={-290} rx={150} ry={60} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
        <Sleeper f={f} x={80} y={-300} s={0.9} who="shamma" />
        <Blanket x={120} y={0} f={f} color="#7A4A6A" />
        <Nightstand x={-720} y={0} lamp={0} /></L>
      <NameCard name="SHAMMA" sub="the wife" at={4} x={0.5} y={0.1} color={ROSE} />
    </Scene>
  );
};

// 2. the message: "I miss your voice. Tomorrow, same cafe, same table."
export const Message: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = ramp(f, 4, 16, E.out);
  const cam = push(f, len, B(0, -60, 1250), B(0, -120, 1000));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}>{dark()}</L>
      <L><BigPhone x={0} y={-60} s={1} k={k} time="3:00" from="UNKNOWN NUMBER" text={['I miss your voice.', 'Tomorrow,', 'same cafe,', 'same table.']} buzz={f < 18 ? 1 : 0} f={f} /></L>
      <Stamp text="SAME TABLE" at={at(pt(2, 0.82))} x={0.5} y={0.09} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 3. this story is pure fiction (dark card, Arabic)
export const Fiction: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const { W, H } = useAspect();
  const k = clamp(f / 12), s = 1 + (f / len) * 0.06;
  return (
    <AbsoluteFill style={{ background: '#0B0A14' }}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
        <defs><radialGradient id="fg27"><stop offset="0" stopColor="#8FD8FF" stopOpacity={0.35} /><stop offset="1" stopColor="#8FD8FF" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg27)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#8FD8FF" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. eight years with Badr, a calm settled home
export const EightYears: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -500, 1150), B(0, -500, 960));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.15} wall="#C9A07A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Plant x={-640} y={0} f={f} s={0.9} /><Sofa x={0} y={0} s={0.9} color="#6A5A7A" />
        <Puppet look={C.shamma} pose={{ ...EMO.warm, smile: 0.6, turn: 0.3, eyeX: 0.5, ...G.clasp, ...br(f) }} x={-170} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.badr} pose={{ ...EMO.warm, smile: 0.6, turn: -0.3, eyeX: -0.5, ...G.chest, ...nod(f, 30, 2, 3), ...br(f, 2) }} x={190} y={110} s={1.04} frame={f} rim={WARM} legs={false} /></L>
      <NameCard name="BADR" sub="her husband" at={4} out={at(pt(4, 0.5))} x={0.5} y={0.1} />
      <Big text="8 YEARS" at={at(pt(4, 0.55))} y={0.07} size={140} />
    </Scene>
  );
};

// 5. emptiness crept in, and she opened a chat app
export const Empty: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tP = at(pt(5, 0.6)), up = ramp(f, tP, tP + 10, E.out);
  const cam = push(f, len, B(-60, -480, 1100), B(-80, -460, 880));
  return (
    <Scene cam={cam} vignette={0.35}>
      <L p={0.4}><Room f={f} night={0.05} wall="#BFA890" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Sofa x={-60} y={0} s={0.9} color="#6A5A7A" />
        <Clock x={330} y={-860} r={80} h={2 + f * 0.02} m={f * 2.4} />
        <Puppet look={C.shamma} pose={{ ...EMO.neutral, smile: 0, lids: 0.35, eyeY: up > 0.5 ? 0.8 : 0.2, rhx: 40, rhy: -200 - up * 160, ...br(f) }} x={-120} y={110} s={1.02} frame={f} rim={up > 0.5 ? SCREEN : WARM} legs={false} holdR={up > 0.05 ? <Phone x={0} y={-30} s={0.45} glow={up} f={f - tP} /> : undefined} /></L>
      <Tag text="EMPTY DAYS" at={6} out={tP} x={0.5} y={0.1} />
      <Stamp text="CHAT APP" at={tP + 4} x={0.5} y={0.1} rot={-5} color="#1E5A7A" />
    </Scene>
  );
};

// 6. a stranger showers her every night with words
export const Stranger: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = ramp(f, 4, Math.max(20, at(pt(6, 0.85))), E.inOut);
  const cam = push(f, len, B(0, -60, 1250), B(0, -60, 1020));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}>{dark('#16142A')}</L>
      <L><ChatPhone x={0} y={-40} s={1} f={f} mode="chat" k={k} title="NEW FRIEND" rows={STRANGER_ROWS} /></L>
      <Tag text="A STRANGER" at={6} x={0.5} y={0.08} bg={ROSE} />
      <Big text="EVERY NIGHT" at={at(pt(6, 0.4))} y={0.88} size={100} />
    </Scene>
  );
};

// 7. the phone never left her hand, even before dawn
export const NightHand: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-40, -440, 1050), B(-40, -440, 860));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Bedroom f={f} dawn={ramp(f, 0, len) * 0.25} /></L>
      <L><Ground y={0} color="#3A2E4A" lip="#4E4060" /><Bed x={260} y={0} /><ellipse cx={-190} cy={-290} rx={150} ry={60} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
        <Sleeper f={f} x={260} y={-300} s={0.9} who="badr" />
        <Blanket x={260} y={0} f={f} />
        <Puppet look={C.shamma} pose={{ ...EMO.tender, smile: 0.35, eyeY: 0.8, rhx: 30 + Math.sin(f / 4) * 6, rhy: -300, lhx: -20, lhy: -300, ...br(f) }} x={-430} y={60} s={1.02} frame={f} rim={SCREEN} legs={false} holdR={<Phone x={-10} y={-30} s={0.48} f={f} />} />
        <Glow x={-420} y={-560} r={300} color={SCREEN} o={pulse(f) * 0.6} />
        <Clock x={-80} y={-860} r={70} h={4} m={10 + f * 0.3} /></L>
      <Big text="4 AM" at={4} y={0.07} size={140} />
      <Tag text="NEVER LEFT HER HAND" at={at(pt(7, 0.5))} x={0.5} y={0.86} bg={ROSE} />
    </Scene>
  );
};

// 8. Badr noticed she suddenly changed her lock code
export const LockCode: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tT = at(pt(8, 0.5)), away = ramp(f, tT, tT + 8, E.out);
  const cam = push(f, len, B(0, -500, 1150), B(-40, -500, 940));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.5} wall="#9A8090" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Lamp x={620} y={-10} on={0.8} s={0.9} />
        <Puppet look={C.shamma} pose={{ ...EMO.neutral, smile: 0, browIn: 4 * away, turn: -0.3 + away * 0.8, eyeY: 0.8, rhx: 40, rhy: -300, ...br(f) }} x={-330} y={40} s={1.06} frame={f} rim={SCREEN} holdR={<Phone x={0} y={-30} s={0.45} f={30} />} />
        <Puppet look={C.badr} pose={{ ...EMO.worried, browUp: 6, turn: -0.5, eyeX: -0.8, ...G.chin, ...br(f, 2) }} x={330} y={40} s={1.08} frame={f} rim={WARM} /></L>
      <Stamp text="NEW CODE" at={tT + 2} x={0.5} y={0.1} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 9. that night, she left it unlocked and went to sleep
export const Unlocked: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(pt(9, 0.55));
  const w = walk(Math.max(0, f - tW), { cps: 0.55, dir: 1, stride: 58 });
  const cam = push(f, len, B(0, -460, 1150), B(40, -440, 960));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0.95} wall="#4A4060" /></L>
      <L><Ground y={0} color={FLOOR} lip="#6A4A54" />
        <Table x={-120} y={0} w={620} top={200} color="#4A2E2A" />
        <Phone x={-120} y={-226} s={0.6} rot={90} glow={1} f={30} /><Glow x={-120} y={-280} r={280} color={SCREEN} o={pulse(f) * 0.6} />
        <Puppet look={C.shamma} pose={{ ...(f > tW ? w.pose : {}), ...EMO.neutral, lids: 0.5, smile: 0.1, turn: 0.4, ...G.clasp, ...br(f) }} x={200 + (f > tW ? w.dx : 0)} y={40} s={1.04} frame={f} rim={NIGHT} /></L>
      <Stamp text="UNLOCKED" at={at(pt(9, 0.3))} x={0.5} y={0.1} rot={-5} color="#1E5A7A" />
    </Scene>
  );
};

// 10a. Badr picks up the phone and reads
export const Reads: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -560, 900), B(0, -600, 700));
  return (
    <Scene cam={cam} vignette={0.65}>
      <L p={0.4}><Room f={f} night={1} wall="#3A3450" /></L>
      <L><Ground y={0} color={FLOOR} lip="#6A4A54" />
        <Puppet look={C.badr} pose={{ ...EMO.worried, browUp: 8, eyeY: 0.9, ...G.paper, ...br(f) }} x={0} y={40} s={1.12} frame={f} rim={SCREEN} holdR={<Phone x={0} y={-30} s={0.5} f={f} />} />
        <Glow x={0} y={-640} r={360} color={SCREEN} o={pulse(f) * 0.55} /></L>
      <Big text="HUNDREDS" at={6} y={0.07} size={130} />
    </Scene>
  );
};

// 10b. secret promises and a date at the cafe
export const Chats: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = 0.25 + 0.75 * ramp(f, 2, Math.max(16, len - 20), E.inOut);
  const cam = push(f, len, B(0, -40, 1200), B(0, -80, 980));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}>{dark('#141428')}</L>
      <L><ChatPhone x={0} y={-40} s={1} f={f} mode="chat" k={k} title="NEW FRIEND" rows={DATE_ROWS} /></L>
      <Stamp text="A DATE" at={at(pt(10, 0.82))} x={0.5} y={0.09} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 11a. he stops at one line
export const OneLine: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -40, 1150)], [len, B(0, -200, 760), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}>{dark('#141428', GOLD, 0.2)}</L>
      <L><ChatPhone x={0} y={-40} s={1} f={f} mode="chat" k={1} title="NEW FRIEND" rows={MOON_ROWS} />
        <Glow x={0} y={-60} r={420} color={GOLD} o={ramp(f, 6, 24) * 0.4} /></L>
      <Tag text="ONE LINE" at={4} x={0.5} y={0.08} bg={GOLD} />
    </Scene>
  );
};

// 11b. ...a line he used to write to her before they married
export const HisWords: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const op = ramp(f, 4, 20, E.out);
  const cam = push(f, len, B(0, -560, 1000), B(0, -580, 820));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><Room f={f} night={1} wall="#3A3450" /></L>
      <L><Ground y={0} color={FLOOR} lip="#6A4A54" />
        <Puppet look={C.badr} pose={{ ...EMO.grieving, tear: ramp(f, 20, 50) * 0.5, eyeY: 0.6, ...G.chest, ...br(f) }} x={220} y={40} s={1.1} frame={f} rim={SCREEN} />
        <g opacity={op} transform={`translate(0,${(1 - op) * 40})`}><Photo x={-300} y={-820} s={0.9} rot={-6 + Math.sin(f / 24) * 2} id="p27" bg="#F4D6C8">
          <circle cx={-60} cy={-40} r={46} fill="#B88458" stroke={LN} strokeWidth={4} /><rect x={-100} y={-120} width={80} height={36} rx={8} fill="#7A8090" />
          <circle cx={60} cy={-40} r={46} fill="#DCA882" stroke={LN} strokeWidth={4} /><path d="M10,-80 q50,-60 100,0 v30 h-100 Z" fill="#F0E2C8" stroke={LN} strokeWidth={3} />
          <path d="M-130,110 q70,-90 130,0 q60,-90 130,0" fill="#F4F0E6" stroke={LN} strokeWidth={4} />
          <path d="M0,40 c-20,-24 -50,-2 0,30 c50,-32 20,-54 0,-30" fill="#D7263D" /></Photo></g></L>
      <Stamp text="HIS OWN WORDS" at={at(pt(11, 0.75))} x={0.5} y={0.86} rot={-5} color="#8E2638" size={58} />
    </Scene>
  );
};

// 12. morning: the phone in front of her, her bag by the door
export const Morning: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const sl = ramp(f, at(pt(12, 0.3)), at(pt(12, 0.45)), E.out);
  const cam = push(f, len, B(0, -500, 1250), B(60, -480, 1020));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0} wall="#D9B894" /><Glow x={-430} y={-700} r={700} color="#FFF0C0" o={0.4} /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" />
        <g transform="translate(640,0)"><rect x={-170} y={-780} width={340} height={780} rx={10} fill="#7A4A2E" stroke={LN} strokeWidth={6} /><circle cx={120} cy={-390} r={14} fill="#E8C060" stroke={LN} strokeWidth={3} /></g>
        <Suitcase x={360} y={0} s={0.85} />
        <Table x={-20} y={0} w={560} top={200} color="#6B3A2A" />
        <Phone x={-200 + sl * 180} y={-226} s={0.6} rot={90} glow={0.6} f={30} />
        <Puppet look={C.badr} pose={{ ...EMO.determined, smile: 0, turn: 0.2, eyeY: 0.8, ...G.reach, rhx: -120, rhy: -230, ...br(f) }} x={-400} y={40} s={1.04} frame={f} rim={DAY} /></L>
      <Tag text="HER BAG" at={at(pt(12, 0.7))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 13. "it was only a screen, I never met him"
export const OnlyScreen: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -520, 950), B(-140, -520, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0} wall="#D0AE8C" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Plant x={-640} y={0} f={f} s={0.9} />
        <Puppet look={C.shamma} pose={{ ...EMO.worried, tear: 0.3, talk: 1, browUp: 10, turn: 0.4, eyeX: 0.6, ...G.raise, ...nod(f, 16, 2, 4), ...br(f) }} x={-160} y={40} s={1.12} frame={f} rim={DAY} /></L>
      <Tag text="ONLY A SCREEN" at={at(pt(13, 0.2))} out={at(pt(13, 0.55))} x={0.5} y={0.1} bg={ROSE} />
      <Stamp text="NEVER MET HIM" at={at(pt(13, 0.6))} x={0.5} y={0.12} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 14. calmly: "betrayal begins in the heart, before any meeting"
export const Heart: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(140, -520, 950), B(150, -540, 760));
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Room f={f} night={0.05} wall="#C8A888" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Lamp x={-560} y={-10} on={0.3} s={0.9} />
        <Puppet look={C.badr} pose={{ ...EMO.determined, smile: 0, talk: 1, turn: -0.4, eyeX: -0.6, ...G.chest, ...nod(f, 18, 2, 3), ...br(f) }} x={160} y={40} s={1.12} frame={f} rim={DAY} /></L>
      <Tag text="IN THE HEART" at={at(pt(14, 0.3))} out={at(pt(14, 0.62))} x={0.5} y={0.1} bg={GOLD} />
      <Tag text="BEFORE ANY MEETING" at={at(pt(14, 0.66))} x={0.5} y={0.1} bg="#9FD0E6" />
    </Scene>
  );
};

// 15. "and I wrote you these words, long before he did"
export const Before: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -520, 1150)], [len, B(-60, -540, 880), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Room f={f} night={0.05} wall="#C8A888" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" />
        <Puppet look={C.shamma} pose={{ ...EMO.grieving, tear: ramp(f, 10, 40) * 0.7, eyeY: 0.6, turn: 0.4, ...G.face, ...br(f) }} x={-300} y={40} s={1.08} frame={f} rim={DAY} />
        <Puppet look={C.badr} pose={{ ...EMO.grieving, talk: 1, turn: -0.5, eyeX: -0.7, ...G.paper, ...br(f, 2) }} x={300} y={40} s={1.1} frame={f} rim={DAY} /></L>
      <Tag text="YOU ARE MY MOON" at={6} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="HE WROTE IT FIRST" at={at(pt(15, 0.6))} x={0.5} y={0.16} rot={-5} color="#8E2638" size={58} />
    </Scene>
  );
};

// 16. trust broke with no touch: one small glowing window was enough
export const Window: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -200, 700)], [len, B(0, -200, 1250), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}>{dark('#0E0E1C', SCREEN, 0.15)}</L>
      <L><Phone x={0} y={-200} s={1.3} rot={Math.sin(f / 30) * 3} glow={1} f={f} /><Glow x={0} y={-200} r={500} color={SCREEN} o={pulse(f) * 0.6} /></L>
      <Motes n={14} o={0.4} />
      <Big text="NO TOUCH" at={4} out={at(pt(16, 0.5))} y={0.08} size={130} />
      <Tag text="ONE SMALL WINDOW" at={at(pt(16, 0.6))} x={0.5} y={0.86} bg={SCREEN} />
    </Scene>
  );
};

// 17a. the next day, the stranger waits at the cafe
export const Waits: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-40, -520, 1250), B(-20, -520, 1020));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Cafe f={f} dusk={ramp(f, 0, len) * 0.6} /></L>
      <L><Ground y={0} color="#7A5A44" lip="#A07A60" /><CafeChair x={-330} y={0} s={1.2} /><CafeChair x={330} y={0} s={1.2} flip />
        <Puppet look={C.stranger} pose={{ ...EMO.neutral, smile: 0.2, browIn: 3, turn: 0.5, eyeX: 0.8, eyeY: Math.sin(f / 18) > 0.3 ? 0.8 : 0, rhx: 40, rhy: -300, ...br(f) }} x={-300} y={80} s={1.1} frame={f} rim={WARM} legs={false} holdR={<Phone x={0} y={-30} s={0.42} f={30} />} />
        <Table x={0} y={0} w={520} top={260} color="#3A2A2A" round />
        <Clock x={360} y={-1000} r={70} h={5 + f * 0.01} m={f * 1.2} /></L>
      <Tag text="5 PM" at={4} x={0.5} y={0.08} />
      <Stamp text="HE WAITED" at={at(pt(17, 0.4))} x={0.5} y={0.14} rot={-5} color="#3A2A2A" />
    </Scene>
  );
};

// 17b. ...and Shamma never came
export const NeverCame: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(300, -420, 820), B(320, -420, 680));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Cafe f={f} dusk={0.7} /></L>
      <L><Ground y={0} color="#7A5A44" lip="#A07A60" /><CafeChair x={330} y={0} s={1.2} flip /><Table x={0} y={0} w={520} top={260} color="#3A2A2A" round />
        <path d={`M120,-292 q10,-14 0,-28`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.4 + Math.sin(f / 9) * 0.2} />
        <rect x={96} y={-288} width={48} height={30} rx={6} fill="#F4F0E6" stroke={LN} strokeWidth={3} /></L>
      <Stamp text="SHE NEVER CAME" at={4} x={0.5} y={0.1} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 18a. whoever opens a window to a stranger...
export const Moral: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const lit = f < at(pt(18, 0.55)) ? 1 : 0;
  const cam = camAt(f, [[0, B(-700, -900, 1500)], [len, B(-760, -960, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Driveway f={f} night={1} lit={lit} /></L>
      <Motes n={10} o={0.35} />
      <Tag text="A WINDOW TO A STRANGER" at={at(pt(18, 0.1))} x={0.5} y={0.1} bg={SCREEN} />
    </Scene>
  );
};

// 18b. end card: trust
export const End: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -500, 800)], [len, B(0, -480, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E1A2C" /><Glow x={0} y={-500} r={1100} color={ROSE} o={0.25} /></L>
      <L><Table x={0} y={-280} w={560} top={160} color="#4A2E2A" /><Phone x={0} y={-466} s={0.7} rot={90} down /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="TRUST" at={4} x={0.5} y={0.12} rot={-6} color="#8E2638" size={90} />
      <Big text="STORY BEYOND" at={36} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
