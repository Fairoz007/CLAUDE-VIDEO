// Reel 028: The Brother Who Knew. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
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
import { Armchair, B, C, CalPage, Clock, Desk, Driveway, HouseDoor, KeyCard, LN, Lamp, Laptop, Lobby, Office, Photo, Plant, Room, Sofa, Statement, Suitcase, Table, pt } from './kit28';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', DAY = '#FFE8C0', GOLD = '#FFD27A', SCREEN = '#8FD8FF', NAVY = '#9FB0E0', MARBLE = '#C8B494';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const FLOOR = '#5A3A44';

/** Hamad and the other woman on a lobby sofa, hands joined (k 0..1 brings the hands together) */
const Couple: React.FC<{ f: number; x?: number; s?: number; k?: number; smile?: number }> = ({ f, x = 0, s = 1, k = 1, smile = 0.5 }) => (
  <g transform={`translate(${x},0) scale(${s})`}>
    <Armchair x={0} y={0} s={1.15} />
    <Puppet look={C.other} pose={{ ...EMO.warm, turn: -0.7, eyeX: -0.8, lhx: -60 - 80 * k, lhy: -250, rhx: 10, rhy: -272, ...br(f, 1) }} x={150} y={110} s={1} frame={f} rim={WARM} legs={false} />
    <Puppet look={C.hamad} pose={{ ...EMO.warm, smile, turn: 0.6, eyeX: 0.8, rhx: 60 + 80 * k, rhy: -250, lhx: -10, lhy: -272, ...br(f, 3) }} x={-150} y={110} s={1.04} frame={f} rim={WARM} legs={false} />
  </g>
);

/** the wedding photo of Hamad and Asma */
const Wedding: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <Photo x={x} y={y} s={s} rot={rot} id="p28" bg="#F4E6D0">
    <circle cx={-60} cy={-40} r={46} fill="#BC8A5E" stroke={LN} strokeWidth={4} /><rect x={-100} y={-120} width={80} height={36} rx={8} fill="#8A5A3A" />
    <circle cx={60} cy={-40} r={46} fill="#D8A47C" stroke={LN} strokeWidth={4} /><path d="M10,-80 q50,-60 100,0 v30 h-100 Z" fill="#D9C49A" stroke={LN} strokeWidth={3} />
    <path d="M-130,110 q70,-90 130,0 q60,-90 130,0" fill="#F4F0E6" stroke={LN} strokeWidth={4} />
    <path d="M0,40 c-20,-24 -50,-2 0,30 c50,-32 20,-54 0,-30" fill="#D7263D" />
  </Photo>
);

// 1a. hook: Sultan freezes in a hotel lobby (from frame 0)
export const Hook: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -560, 1350), B(-120, -560, 1100));
  return (
    <Scene cam={cam} shake={f < 9 ? 4 : 0} vignette={0.45}>
      <L p={0.4}><Lobby f={f} /></L>
      <L><Ground y={0} color={MARBLE} lip="#E2D2B4" /><Plant x={700} y={0} f={f} s={1} />
        <Couple f={f} x={260} s={0.86} />
        <Puppet look={C.sultan} pose={{ ...EMO.shocked, turn: 0.6, eyeX: 0.9, ...G.chest, ...br(f) }} x={-420} y={160} s={1.24} frame={f} rim={WARM} /></L>
      <Big text="THE HOTEL LOBBY" at={2} y={0.07} size={96} />
      <Stamp text="HIS SISTER'S HUSBAND" at={Math.min(at(pt(1, 0.45)), len - 14)} x={0.5} y={0.86} rot={-5} color="#8E2638" size={42} />
    </Scene>
  );
};

// 1b. close: their hands joined
export const Hands: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const k = ramp(f, 2, 14, E.out);
  const cam = push(f, len, B(0, -420, 980), B(0, -380, 760));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Lobby f={f} /></L>
      <L><Ground y={0} color={MARBLE} lip="#E2D2B4" /><Couple f={f} k={k} /><Glow x={0} y={-250} r={160} color={GOLD} o={k * 0.4} /></L>
      <Tag text="ANOTHER WOMAN" at={6} x={0.5} y={0.1} bg="#7ED0A8" />
    </Scene>
  );
};

// 2. he smiled at her like on his wedding day
export const Smile: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tP = at(pt(2, 0.45)), op = ramp(f, tP, tP + 12, E.out);
  const cam = push(f, len, B(-120, -560, 1000), B(-140, -580, 820));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Lobby f={f} /></L>
      <L><Ground y={0} color={MARBLE} lip="#E2D2B4" /><Couple f={f} smile={0.8} />
        <g opacity={op} transform={`translate(0,${(1 - op) * 40})`}><Wedding x={-260} y={-860} s={0.85} rot={-6 + Math.sin(f / 24) * 2} /></g></L>
      <Tag text="THE SAME SMILE" at={6} out={tP} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="WEDDING DAY" at={tP + 6} x={0.5} y={0.86} rot={-6} color="#8E2638" size={50} />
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
        <defs><radialGradient id="fg28"><stop offset="0" stopColor="#FFD27A" stopOpacity={0.32} /><stop offset="1" stopColor="#FFD27A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg28)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#FFD27A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. Hamad: brother-in-law and partner for ten years
export const Partners: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -560, 1200), B(0, -560, 980));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} plate="AL NOOR TRADING" /></L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <Puppet look={C.sultan} pose={{ ...EMO.warm, smile: 0.55, turn: 0.3, eyeX: 0.5, ...G.chest, ...br(f) }} x={-230} y={40} s={1.06} frame={f} rim={DAY} />
        <Puppet look={C.hamad} pose={{ ...EMO.warm, smile: 0.6, turn: -0.3, eyeX: -0.5, ...G.lapel, ...nod(f, 30, 2, 3), ...br(f, 2) }} x={230} y={40} s={1.04} frame={f} rim={DAY} /></L>
      <NameCard name="HAMAD" sub="her husband, his partner" at={4} out={at(pt(4, 0.55))} x={0.5} y={0.1} />
      <Big text="10 YEARS" at={at(pt(4, 0.6))} y={0.07} size={140} />
    </Scene>
  );
};

// 5. Asma sees him as a husband who never does wrong
export const Asma: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -520, 1100), B(-80, -520, 900));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.1} wall="#C9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Sofa x={0} y={0} s={0.9} color="#5A6A8A" /><Lamp x={600} y={-10} on={0.5} s={0.9} />
        <Puppet look={C.asma} pose={{ ...EMO.tender, smile: 0.65, eyeY: 0.6, ...G.paper, ...br(f) }} x={-60} y={110} s={1.04} frame={f} rim={WARM} legs={false} holdR={<Wedding x={-40} y={60} s={0.26} />} /></L>
      <NameCard name="ASMA" sub="his sister" at={4} out={at(pt(5, 0.5))} x={0.5} y={0.1} color={NAVY} />
      <Tag text="NEVER WRONG" at={at(pt(5, 0.55))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 6. not that night: he goes back to the office for proof
export const Proof: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -520, 1150), B(0, -540, 900));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Office f={f} plate="AL NOOR TRADING" dusk={1} /></L>
      <L><Ground y={0} color="#2E2E3E" lip="#46465A" />
        <Puppet look={C.sultan} pose={{ ...EMO.determined, smile: 0, eyeY: 0.7, ...G.clasp, ...br(f) }} x={0} y={40} s={1.08} frame={f} rim={SCREEN} />
        <Desk x={0} y={0} w={820} color="#3A2E28" />
        <Laptop x={0} y={-276} s={0.8} glow={0.9}><Glow x={0} y={-200} r={200} color={SCREEN} o={0.3} /></Laptop>
        <Glow x={0} y={-520} r={340} color={SCREEN} o={0.35 + noise(f / 6, 2) * 0.1} />
        <Clock x={-520} y={-980} r={70} h={11} m={30 + f * 0.3} /></L>
      <Tag text="NOT TONIGHT" at={4} out={at(pt(6, 0.5))} x={0.5} y={0.1} bg={NIGHT} />
      <Big text="PROOF" at={at(pt(6, 0.6))} y={0.07} size={150} />
    </Scene>
  );
};

// 7. the company statement: a hotel room every Thursday, "client meeting"
export const Rows: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const hl = ramp(f, at(pt(7, 0.2)), at(pt(7, 0.75)), E.inOut);
  const cam = camAt(f, [[0, B(0, -40, 1250)], [len, B(0, -60, 980), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#141A2C" /><Glow x={0} y={0} r={900} color={SCREEN} o={0.2} /></L>
      <L><Statement x={0} y={-40} s={1.1} hl={hl} /></L>
      <Tag text="CLIENT MEETING" at={at(pt(7, 0.8))} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="EVERY THURSDAY" at={at(pt(7, 0.45))} x={0.5} y={0.88} rot={-5} color="#8E2638" />
    </Scene>
  );
};

// 8. every Thursday he told Asma: a work trip
export const Trip: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -500, 1250), B(40, -500, 1020));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.2} wall="#C9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" />
        <g transform="translate(640,0)"><rect x={-170} y={-780} width={340} height={780} rx={10} fill="#7A4A2E" stroke={LN} strokeWidth={6} /><circle cx={120} cy={-390} r={14} fill="#E8C060" stroke={LN} strokeWidth={3} /></g>
        <CalPage x={-560} y={-900} s={0.7} day="THU" rot={-4} />
        <Suitcase x={260} y={0} s={0.8} />
        <Puppet look={C.asma} pose={{ ...EMO.warm, smile: 0.5, turn: 0.4, eyeX: 0.6, ...G.clasp, ...br(f) }} x={-300} y={40} s={1.04} frame={f} rim={DAY} />
        <Puppet look={C.hamad} pose={{ ...EMO.warm, smile: 0.45, talk: 1, turn: -0.4, eyeX: -0.6, ...G.dismiss, ...nod(f, 14, 2, 3), ...br(f, 2) }} x={60} y={40} s={1.06} frame={f} rim={DAY} /></L>
      <Tag text="A WORK TRIP" at={at(pt(8, 0.45))} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="LIE" at={at(pt(8, 0.85))} x={0.5} y={0.18} rot={-8} color="#8E2638" size={80} />
    </Scene>
  );
};

// 9. morning: Sultan lays the statements on Hamad's desk
export const Lays: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const sl = ramp(f, at(pt(9, 0.35)), at(pt(9, 0.6)), E.out);
  const cam = push(f, len, B(0, -540, 1250), B(0, -520, 1000));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} plate="HAMAD" /></L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <Puppet look={C.hamad} pose={{ ...EMO.neutral, eyeY: 0.8, browUp: 2 + sl * 6, ...G.clasp, ...br(f, 2) }} x={260} y={40} s={1.04} frame={f} rim={DAY} />
        <Puppet look={C.sultan} pose={{ ...EMO.determined, smile: 0, turn: 0.4, eyeX: 0.6, rhx: 120 + sl * 60, rhy: -290, ...br(f) }} x={-330} y={40} s={1.08} frame={f} rim={DAY} />
        <Desk x={120} y={0} w={760} color="#5A4A3A" />
        <Statement x={-80 + sl * 200} y={-310} s={0.22} rot={88} hl={1} /></L>
      <Big text="MORNING" at={4} out={at(pt(9, 0.5))} y={0.07} size={130} />
      <Tag text="THE STATEMENTS" at={at(pt(9, 0.62))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 10. Hamad goes pale and rushes to shut the door
export const Pale: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(pt(10, 0.45)), w = walk(Math.max(0, f - tW), { cps: 0.9, dir: 1, stride: 64 });
  const cam = push(f, len, B(200, -540, 1150), B(260, -540, 960));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} plate="HAMAD" /></L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <Puppet look={C.hamad} pose={{ ...(f > tW ? w.pose : {}), ...EMO.scared, sweat: 0.6, turn: f > tW ? 0.8 : 0, ...G.face, ...br(f) }} x={-60 + (f > tW ? Math.min(w.dx, 300) : 0)} y={40} s={1.08} frame={f} rim={DAY} tint="#C8D8E0" tintK={0.25} /></L>
      <Tag text="PALE" at={4} out={tW} x={0.5} y={0.1} bg="#C8D8E0" />
      <Stamp text="DOOR SHUT" at={at(pt(10, 0.85))} x={0.5} y={0.12} rot={-5} color="#3A2A2A" />
    </Scene>
  );
};

// 11. "until Friday: you tell her, or I will"
export const Friday: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -540, 1000), B(-140, -560, 800));
  return (
    <Scene cam={cam} vignette={0.35}>
      <L p={0.4}><Office f={f} plate="HAMAD" /></L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <CalPage x={260} y={-900} s={0.8} day="FRI" rot={5} />
        <Puppet look={C.sultan} pose={{ ...EMO.determined, smile: 0, talk: 1, turn: 0.4, eyeX: 0.6, ...G.point, ...nod(f, 20, 2, 3), ...br(f) }} x={-180} y={40} s={1.12} frame={f} rim={DAY} /></L>
      <Big text="UNTIL FRIDAY" at={at(pt(11, 0.15))} out={at(pt(11, 0.55))} y={0.07} size={110} />
      <Tag text="YOU OR ME" at={at(pt(11, 0.6))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 12. Hamad begs: it's over, don't break the home
export const Begs: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(140, -520, 980), B(150, -540, 800));
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Office f={f} plate="HAMAD" /></L>
      <L><Ground y={0} color="#4A4A5A" lip="#6A6A7A" />
        <Puppet look={C.hamad} pose={{ ...EMO.grieving, talk: 1, browUp: 10, turn: -0.4, eyeX: -0.6, ...G.brace, ...br(f) }} x={160} y={40} s={1.12} frame={f} rim={DAY} /></L>
      <Tag text="IT'S OVER" at={at(pt(12, 0.15))} out={at(pt(12, 0.55))} x={0.5} y={0.1} bg="#C8D8E0" />
      <Stamp text="DON'T BREAK THE HOME" at={at(pt(12, 0.6))} x={0.5} y={0.12} rot={-5} color="#8E2638" size={42} />
    </Scene>
  );
};

// 13. Friday: Sultan walks into his sister's house
export const Arrives: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const op = ramp(f, 2, 22, E.inOut), tW = at(pt(13, 0.35));
  const w = walk(Math.max(0, f - tW), { cps: 0.55, dir: -1, stride: 56 });
  const cam = push(f, len, B(0, -520, 1250), B(-40, -520, 1040));
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Room f={f} night={0.05} wall="#D2B694" /><Glow x={-430} y={-700} r={700} color="#FFF0C0" o={0.35} /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><HouseDoor x={420} y={0} open={op} />
        <Puppet look={C.sultan} pose={{ ...(f > tW ? w.pose : {}), ...EMO.worried, smile: 0, browIn: 4, turn: -0.5, eyeY: 0.5, ...G.clasp, ...br(f) }} x={420 + (f > tW ? Math.max(w.dx, -420) : 0)} y={40} s={1.08} frame={f} rim={DAY} opacity={clamp(op * 2)} /></L>
      <Big text="FRIDAY" at={4} y={0.07} size={150} />
      <Tag text="HEAVY WORDS" at={at(pt(13, 0.65))} x={0.5} y={0.86} bg={GOLD} />
    </Scene>
  );
};

// 14. Asma sits holding the very same statements
export const Same: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -500, 1200)], [len, B(-60, -520, 880), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Room f={f} night={0.05} wall="#D2B694" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Sofa x={-60} y={0} s={0.9} color="#5A6A8A" />
        <Puppet look={C.asma} pose={{ ...EMO.neutral, smile: 0, lids: 0.3, eyeY: 0.7, ...G.paper, ...br(f) }} x={-60} y={110} s={1.06} frame={f} rim={DAY} legs={false} holdR={<Statement x={-40} y={70} s={0.18} hl={1} />} /></L>
      <Stamp text="THE SAME PAPERS" at={at(pt(14, 0.55))} x={0.5} y={0.1} rot={-6} color="#8E2638" size={50} />
    </Scene>
  );
};

// 15. she didn't cry, didn't raise her voice
export const Calm: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -600, 900), B(-60, -620, 720));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Room f={f} night={0.05} wall="#D2B694" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" /><Sofa x={-60} y={0} s={0.9} color="#5A6A8A" />
        <Puppet look={C.asma} pose={{ ...EMO.determined, smile: 0, turn: 0.3, eyeX: 0.5, ...G.clasp, ...br(f) }} x={-60} y={110} s={1.06} frame={f} rim={DAY} legs={false} /></L>
      <Tag text="NO TEARS" at={4} out={at(pt(15, 0.5))} x={0.5} y={0.1} bg={NAVY} />
      <Tag text="NO SHOUTING" at={at(pt(15, 0.55))} x={0.5} y={0.1} bg={NAVY} />
    </Scene>
  );
};

// 16. twist: "I knew for a month. Would my brother stay silent like everyone?"
export const Knew: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -520, 1200)], [len, B(-40, -540, 900), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Room f={f} night={0.05} wall="#D2B694" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" />
        <Puppet look={C.asma} pose={{ ...EMO.determined, smile: 0, talk: 1, turn: 0.4, eyeX: 0.7, ...G.paper, ...nod(f, 30, 2, 3), ...br(f) }} x={-260} y={40} s={1.08} frame={f} rim={DAY} holdR={<Statement x={-40} y={70} s={0.18} hl={1} />} />
        <Puppet look={C.sultan} pose={{ ...EMO.shocked, turn: -0.5, eyeX: -0.7, ...G.chest, ...br(f, 2) }} x={300} y={40} s={1.1} frame={f} rim={DAY} /></L>
      <Tag text="I KNEW" at={at(pt(16, 0.05))} out={at(pt(16, 0.3))} x={0.5} y={0.1} bg={NAVY} />
      <Big text="A MONTH" at={at(pt(16, 0.15))} out={at(pt(16, 0.4))} y={0.17} size={110} />
      <Stamp text="WOULD YOU STAY SILENT?" at={at(pt(16, 0.55))} x={0.5} y={0.12} rot={-5} color="#8E2638" size={40} />
    </Scene>
  );
};

// 17. that night Hamad leaves the house and the company
export const Leaves: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(-700, -900, 1500)], [len, B(-760, -960, 1180), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Driveway f={f} night={1} lit={1} /></L>
      <Motes n={10} o={0.35} />
      <Tag text="THE HOUSE" at={at(pt(17, 0.3))} out={at(pt(17, 0.6))} x={0.5} y={0.1} bg={NIGHT} />
      <Tag text="AND THE COMPANY" at={at(pt(17, 0.62))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 17b. close: the key card and the office plate left behind
export const LeftBehind: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -340, 900), B(0, -340, 720));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E1A2C" /><Glow x={0} y={-400} r={900} color={NIGHT} o={0.2} /></L>
      <L><Table x={0} y={0} w={620} top={200} color="#4A2E2A" /><KeyCard x={-100} y={-226} s={0.9} rot={-12} />
        <g transform="translate(130,-240) rotate(6)"><path d="M-110,24 L-94,-20 L94,-20 L110,24 Z" fill="#E8B84A" stroke={LN} strokeWidth={4} /><text x={0} y={14} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={26} fill={LN}>PARTNER</text></g></L>
      <Stamp text="LEFT BEHIND" at={6} x={0.5} y={0.12} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 18. Asma hugs her brother: now I know I have someone to lean on
export const Hug: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = ramp(f, 4, 20, E.out);
  const cam = push(f, len, B(0, -560, 1050), B(0, -580, 860));
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><Room f={f} night={0.35} wall="#C9A08A" /><Glow x={0} y={-600} r={800} color={WARM} o={0.3} /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5A60" />
        <Puppet look={C.sultan} pose={{ ...EMO.tender, smile: 0.35, turn: -0.5, eyeX: -0.6, lhx: -120 * k, lhy: -330, rhx: 20, rhy: -300, ...br(f, 2) }} x={170 - k * 60} y={40} s={1.1} frame={f} rim={WARM} />
        <Puppet look={C.asma} pose={{ ...EMO.tender, smile: 0.4, tear: 0.4, lids: 0.4, turn: 0.5, eyeX: 0.6, rhx: 130 * k, rhy: -320, lhx: -10, lhy: -290, ...br(f) }} x={-170 + k * 60} y={40} s={1.04} frame={f} rim={WARM} /></L>
      <Tag text="SOMEONE TO LEAN ON" at={at(pt(18, 0.45))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 19a. moral: covering a fault is a virtue, silence about betrayal is abandonment
export const Moral: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -500, 900)], [len, B(0, -480, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E1A2C" /><Glow x={0} y={-500} r={1100} color={GOLD} o={0.22} /></L>
      <L><Table x={0} y={-280} w={560} top={160} color="#4A2E2A" /><Statement x={0} y={-500} s={0.34} rot={-5} hl={1} /></L>
      <Motes n={14} o={0.5} />
      <Tag text="COVERING IS A VIRTUE" at={at(pt(19, 0.05))} out={at(pt(19, 0.45))} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="SILENCE IS BETRAYAL" at={at(pt(19, 0.5))} x={0.5} y={0.12} rot={-6} color="#8E2638" size={46} />
    </Scene>
  );
};

// 19b. end card
export const End: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -500, 800)], [len, B(0, -480, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E1A2C" /><Glow x={0} y={-500} r={1100} color={NAVY} o={0.25} /></L>
      <L><Table x={0} y={-280} w={560} top={160} color="#4A2E2A" /><Wedding x={0} y={-500} s={0.6} rot={-4} /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="FAMILY" at={4} x={0.5} y={0.12} rot={-6} color="#8E2638" size={90} />
      <Big text="STORY BEYOND" at={30} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
