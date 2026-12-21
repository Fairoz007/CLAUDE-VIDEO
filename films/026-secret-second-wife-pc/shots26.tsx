// Reel 026: The Secret Second Wife. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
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
import { B, C, CalPage, Court, CourtLetter, DrawerDesk, Driveway, Lamp, OpenBag, Paper, Plant, Room, Slip, Sofa, Street, Suitcase, Table, pt } from './kit26';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', DAY = '#FFE8C0', GOLD = '#FFD27A';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const FLOOR = '#5A3A3A', DRIVE = '#9A8A7A';
const dark = (c = '#1A1424', g = GOLD, o = 0.22) => <><rect x={-1600} y={-1800} width={3200} height={3600} fill={c} /><Glow x={0} y={0} r={900} color={g} o={o} /></>;

// 1a. hook: the registered court letter slams in from frame 0
export const Hook: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const k = ramp(f, 0, 10, E.out);
  const cam = push(f, len, B(0, 0, 1200), B(0, -20, 1000));
  return (
    <Scene cam={cam} shake={f > 8 && f < 16 ? 5 : 0} vignette={0.5}>
      <L p={0.4}>{dark('#20141C', '#FF9A7A', 0.25)}</L>
      <L><CourtLetter x={0} y={(1 - k) * -900} s={1.05} rot={-6 + k * 4} f={f} /></L>
      <Stamp text="FROM A COURT" at={3} x={0.5} y={0.1} rot={-5} size={64} />
      <Big text="FAR AWAY" at={Math.min(30, len - 10)} y={0.86} size={120} />
    </Scene>
  );
};

// 1b. the postman at Hessa's door
export const Postman: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-100, -520, 1100), B(-120, -500, 920));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} night={0} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" />
        <Puppet look={C.postman} pose={{ ...EMO.neutral, turn: -0.5, eyeX: -0.7, ...G.reach, rhx: -160, rhy: -330, ...nod(f, 20, 2, 4), ...br(f) }} x={240} y={40} s={1.08} frame={f} rim={DAY} holdR={<CourtLetter x={0} y={0} s={0.22} f={f} />} />
        <Puppet look={C.hessa} pose={{ ...EMO.worried, browUp: 6, turn: 0.5, eyeX: 0.7, ...G.clasp, ...br(f, 1) }} x={-360} y={40} s={1.1} frame={f} rim={DAY} /></L>
      <NameCard name="HESSA" sub="the wife" at={4} x={0.5} y={0.1} />
    </Scene>
  );
};

// 2a. inside: an official marriage contract, two years old
export const Contract: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const op = ramp(f, 2, 20, E.out);
  const cam = push(f, len, B(0, -120, 1150), B(0, -260, 900));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}>{dark('#1E1620')}</L>
      <L><g transform={`translate(0,${(1 - op) * 300})`}><Paper x={0} y={-200} s={1.2} title="MARRIAGE CONTRACT" sub="2 YEARS AGO" color="#B5303A" seal shine={op} /></g></L>
      <Big text="MARRIAGE" at={at(pt(2, 0.2))} y={0.08} size={120} />
    </Scene>
  );
};

// 2b. ...and the husband is Abdullah
export const HisName: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -160, 820), B(0, -140, 640));
  return (
    <Scene cam={cam} shake={f < 8 ? 3 : 0} vignette={0.55}>
      <L p={0.4}>{dark('#1E1620')}</L>
      <L><Paper x={0} y={-200} s={1.2} title="MARRIAGE CONTRACT" name="ABDULLAH" sub="2 YEARS AGO" color="#B5303A" seal /></L>
      <Stamp text="HER HUSBAND" at={at(pt(2, 0.75))} x={0.5} y={0.1} rot={-6} color="#8E2638" />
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
        <defs><radialGradient id="fg26"><stop offset="0" stopColor="#D9B25A" stopOpacity={0.4} /><stop offset="1" stopColor="#D9B25A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg26)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#D9B25A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. ten years together, a home everyone envied
export const TenYears: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -500, 1150), B(0, -500, 960));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.1} wall="#C98F7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Plant x={-640} y={0} f={f} s={0.9} /><Sofa x={0} y={0} s={0.9} color="#7A4A6A" />
        <Puppet look={C.hessa} pose={{ ...EMO.happy, smile: 0.8, turn: 0.3, eyeX: 0.5, ...G.clasp, ...br(f) }} x={-170} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.abdullah} pose={{ ...EMO.warm, smile: 0.7, turn: -0.3, eyeX: -0.5, ...G.chest, ...br(f, 2) }} x={190} y={110} s={1.04} frame={f} rim={WARM} legs={false} /></L>
      <NameCard name="ABDULLAH" sub="her husband" at={4} out={at(pt(4, 0.5))} x={0.5} y={0.1} />
      <Big text="10 YEARS" at={at(pt(4, 0.3))} y={0.07} size={140} />
    </Scene>
  );
};

// 5. every week: "a business trip, three days"
export const Trip: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const w = walk(f, { cps: 0.55, dir: 1, stride: 60 });
  const cam = push(f, len, B(-60, -500, 1100), B(60, -490, 950));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} night={0} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" />
        <Puppet look={C.abdullah} pose={{ ...w.pose, ...EMO.warm, smile: 0.5, talk: 1, turn: -0.2, ...G.dismiss, ...br(f) }} x={-380 + w.dx} y={40} s={1.08} frame={f} rim={DAY} />
        <Suitcase x={-220 + w.dx} y={0} s={0.8} /></L>
      <Stamp text="BUSINESS TRIP" at={at(pt(5, 0.5))} x={0.5} y={0.1} rot={-5} size={64} />
      <Big text="3 DAYS" at={at(pt(5, 0.8))} y={0.86} size={130} />
    </Scene>
  );
};

// 6. and she packed the bag for him, and prayed for his safe return
export const Packs: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -470, 1000), B(0, -450, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.3} wall="#B07E6E" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={-560} y={-10} on={0.7} s={0.9} />
        <Puppet look={C.hessa} pose={{ ...EMO.tender, smile: 0.5, eyeY: 0.9, rhx: 60 + Math.sin(f / 5) * 20, rhy: -260, lhx: -60, lhy: -260, ...br(f) }} x={-230} y={60} s={1.08} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={900} top={200} color="#6B3A2A" /><OpenBag x={200} y={-226} s={0.46} /></L>
      <Tag text="SHE PACKED IT" at={6} x={0.5} y={0.1} bg={GOLD} />
      <Tag text="SAFE TRIP" at={at(pt(6, 0.6))} x={0.5} y={0.16} bg="#F7A8C8" />
    </Scene>
  );
};

// 7. Hessa opens his desk drawer, looking for any explanation
export const Drawer: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const op = ramp(f, at(pt(7, 0.2)), at(pt(7, 0.5)), E.out);
  const cam = push(f, len, B(0, -480, 1050), B(0, -420, 860));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Room f={f} night={0.7} wall="#7A6A86" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={560} y={-10} on={1} s={0.9} />
        <Puppet look={C.hessa} pose={{ ...EMO.worried, browUp: 8, eyeY: 0.9, ...G.reach, rhy: -200, ...br(f) }} x={-120} y={40} s={1.1} frame={f} rim={WARM} legs={false} />
        <DrawerDesk x={60} y={0} open={op} /></L>
      <Tag text="HIS DESK" at={6} x={0.5} y={0.1} />
    </Scene>
  );
};

// 8. a lease for a flat in that city, in his own name
export const Lease: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const sl = ramp(f, 0, 14, E.out);
  const cam = push(f, len, B(0, -160, 1150), B(0, -200, 900));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}>{dark('#16202A', '#8FD8FF', 0.2)}</L>
      <L><g transform={`translate(${(1 - sl) * 700},0) rotate(${(1 - sl) * 12})`}><Paper x={0} y={-200} s={1.15} title="FLAT LEASE" name="ABDULLAH" sub="THAT CITY" color="#2E5A6E" /></g></L>
      <Stamp text="HIS OWN NAME" at={at(pt(8, 0.7))} x={0.5} y={0.1} rot={-6} />
    </Scene>
  );
};

// 9. monthly transfers, all to one woman: Reem
export const Transfers: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  const cam = push(f, len, B(0, -200, 1150), B(0, -260, 940));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}>{dark('#14221C', '#7CC08A', 0.2)}</L>
      <L>{M.map((m, i) => { const k = ramp(f, 4 + i * 7, 14 + i * 7, E.out); return <g key={m} opacity={k}><Slip x={-40 + (i % 2) * 80} y={-560 + i * 120 + (1 - k) * -200} s={1} rot={-6 + i * 3} month={m} /></g>; })}</L>
      <Big text="EVERY MONTH" at={6} y={0.07} size={110} />
      <Stamp text="REEM" at={at(pt(9, 0.75))} x={0.5} y={0.86} rot={-6} color="#8E2638" size={90} />
    </Scene>
  );
};

// 10. the trips were a second home in the shadows
export const SecondHome: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -700, 1250)], [len, B(-40, -760, 900), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-2000} y={-2800} width={4000} height={2800} fill="#141A3A" /></L>
      <L p={0.7}><Street f={f} lit={0.6} /></L>
      <L><Glow x={-40} y={-760} r={300} color={GOLD} o={0.5 + Math.sin(f / 14) * 0.08} />
        <Puppet look={C.abdullah} pose={{ ...EMO.happy, smile: 0.7, turn: 0.3, ...G.chest, ...br(f) }} x={-40} y={-520} s={0.5} frame={f} rim={GOLD} legs={false} /></L>
      <Motes n={12} o={0.4} />
      <Stamp text="A SECOND HOME" at={at(pt(10, 0.55))} x={0.5} y={0.1} rot={-5} />
    </Scene>
  );
};

// 11. on Thursday, she packed his bag as always
export const Thursday: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -500, 1050), B(0, -480, 880));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.4} wall="#9A7A6A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><CalPage x={-330} y={-760} s={0.9} day="THU" />
        <Puppet look={C.hessa} pose={{ ...EMO.determined, smile: 0, eyeY: 0.9, rhx: 50 + Math.sin(f / 5) * 18, rhy: -260, lhx: -60, lhy: -260, ...br(f) }} x={-150} y={60} s={1.08} frame={f} rim={WARM} legs={false} />
        <Table x={80} y={0} w={900} top={200} color="#6B3A2A" /><OpenBag x={300} y={-226} s={0.46} /></L>
      <Big text="THURSDAY" at={4} y={0.07} size={130} />
    </Scene>
  );
};

// 12. on top of his clothes: the contract, the lease, the transfers
export const OnTop: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = ramp(f, at(pt(12, 0.3)), at(pt(12, 0.4)), E.out) + ramp(f, at(pt(12, 0.58)), at(pt(12, 0.68)), E.out) + ramp(f, at(pt(12, 0.82)), at(pt(12, 0.92)), E.out);
  const cam = push(f, len, B(0, -320, 1000), B(0, -360, 820));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}>{dark('#2A1E26', WARM, 0.25)}</L>
      <L><OpenBag x={0} y={0} s={1.15} k={k} /></L>
      <Tag text="ON TOP OF HIS CLOTHES" at={6} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 13. Abdullah opens the bag, and freezes
export const Freezes: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tF = at(pt(13, 0.5)), fr = f > tF;
  const cam = push(f, len, B(0, -460, 1000), B(0, -470, 760));
  return (
    <Scene cam={cam} shake={f > tF && f < tF + 10 ? 4 : 0} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0.8} wall="#7A6070" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" />
        <Puppet look={C.abdullah} pose={{ ...(fr ? EMO.shocked : EMO.warm), ...(fr ? { tremble: 0.5 } : { smile: 0.4 }), eyeY: 0.9, ...G.paper, ...br(f) }} x={-220} y={60} s={1.08} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={900} top={200} color="#6B3A2A" /><OpenBag x={210} y={-226} s={0.46} k={3} /></L>
      <Big text="FROZE" at={tF + 2} y={0.07} size={140} />
    </Scene>
  );
};

// 14. "it was a whim, I didn't want to hurt you"
export const Whim: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(140, -500, 950), B(120, -500, 800));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.85} wall="#7A6070" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={-560} y={-10} on={0.6} s={0.9} />
        <Puppet look={C.abdullah} pose={{ ...EMO.worried, talk: 1, browUp: 10, turn: -0.3, eyeX: -0.6, ...G.raise, ...nod(f, 14, 2, 4), ...br(f) }} x={160} y={40} s={1.1} frame={f} rim={WARM} /></L>
      <Tag text="IT WAS A WHIM" at={at(pt(14, 0.3))} x={0.5} y={0.1} bg={GOLD} />
    </Scene>
  );
};

// 15. calmly: "the marriage did not wound me, the secret did"
export const Calm: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-140, -520, 950), B(-160, -540, 760));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Room f={f} night={0.85} wall="#6A5A7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" />
        <Puppet look={C.hessa} pose={{ ...EMO.determined, smile: 0, talk: 1, turn: 0.4, eyeX: 0.6, ...G.clasp, ...br(f) }} x={-160} y={40} s={1.14} frame={f} rim={GOLD} /></L>
      <Tag text="NOT THE MARRIAGE" at={at(pt(15, 0.3))} out={at(pt(15, 0.62))} x={0.5} y={0.1} />
      <Stamp text="THE SECRET" at={at(pt(15, 0.7))} x={0.5} y={0.12} rot={-6} color="#8E2638" size={80} />
    </Scene>
  );
};

// 16. she did not shout, and broke nothing
export const NoShout: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-40, -500, 1150), B(-60, -490, 960));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.9} wall="#6A5A7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Sofa x={300} y={0} s={0.8} color="#4A5A7A" />
        <Puppet look={C.abdullah} pose={{ ...EMO.grieving, eyeY: 0.9, ...G.face, ...br(f) }} x={300} y={110} s={0.98} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.hessa} pose={{ ...EMO.determined, smile: 0, turn: 0.5, eyeX: 0.7, ...G.clasp, ...br(f, 2) }} x={-400} y={40} s={1.12} frame={f} rim={GOLD} /></L>
      <Tag text="NO SHOUTING" at={at(pt(16, 0.2))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 17. she went to the court: divorce and her full rights
export const ToCourt: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const w = walk(f, { cps: 0.5, dir: 1, stride: 56 });
  const cam = push(f, len, B(-200, -700, 1350), B(-60, -640, 1100));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Court f={f} /></L>
      <L><Ground y={0} color="#CFC0A4" lip="#E2D6BE" />
        <Puppet look={C.hessa} pose={{ ...w.pose, ...EMO.determined, smile: 0.1, ...G.clasp, ...br(f) }} x={-560 + w.dx} y={40} s={1.1} frame={f} rim={DAY} /></L>
      <Tag text="DIVORCE" at={at(pt(17, 0.45))} x={0.5} y={0.1} bg={GOLD} />
      <Stamp text="FULL RIGHTS" at={at(pt(17, 0.8))} x={0.5} y={0.17} rot={-5} color="#1E5A5A" />
    </Scene>
  );
};

// 18a. the next Thursday...
export const NextThu: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -700, 800), B(0, -700, 660));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0.6} wall="#8A7A70" /></L>
      <L><CalPage x={0} y={-720} s={1.5} day="THU" rot={Math.sin(f / 20) * 2} /></L>
      <Big text="NEXT THURSDAY" at={4} y={0.86} size={100} />
    </Scene>
  );
};

// 18b. ...he carried his bag, and found no one to pack it
export const Alone: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(60, -500, 1150), B(40, -480, 950));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Room f={f} night={0.75} wall="#6A6070" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={-560} y={-10} on={0.3} s={0.9} />
        <Table x={60} y={0} w={820} top={200} color="#6B3A2A" /><OpenBag x={-60} y={-226} s={0.46} lid={0.9} />
        <Puppet look={C.abdullah} pose={{ ...EMO.grieving, eyeY: 0.9, turn: -0.3, ...G.behind, ...br(f) }} x={330} y={40} s={1.06} frame={f} rim={NIGHT} /></L>
      <Tag text="NO ONE TO PACK IT" at={at(pt(18, 0.65))} x={0.5} y={0.1} bg="#9FB8FF" />
    </Scene>
  );
};

// 19a. a secret hides fear...
export const Dignity: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const w = walk(f, { cps: 0.45, dir: 1, stride: 52 });
  const cam = push(f, len, B(-120, -560, 1150), B(40, -560, 980));
  return (
    <Scene cam={cam} vignette={0.4}>
      <L p={0.4}><rect x={-2000} y={-2800} width={4000} height={2800} fill="#F2D9A8" /><Glow x={500} y={-900} r={1200} color="#FFF0C0" o={0.6} /></L>
      <L><Ground y={0} color="#CFC0A4" lip="#E2D6BE" />
        <Puppet look={C.hessa} pose={{ ...w.pose, ...EMO.proud, smile: 0.35, ...G.clasp, ...br(f) }} x={-420 + w.dx} y={40} s={1.12} frame={f} rim={DAY} /></L>
      <Tag text="A SECRET HIDES FEAR" at={at(pt(19, 0.05))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 19b. end card: dignity is worth more
export const End: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -640, 800)], [len, B(0, -600, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#2A1E2E" /><Glow x={0} y={-600} r={1100} color="#D9B25A" o={0.35} /></L>
      <L><CourtLetter x={0} y={-640} s={0.6} rot={Math.sin(f / 20) * 2} f={f} /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="DIGNITY" at={4} x={0.5} y={0.12} rot={-6} color="#5A2A5E" size={90} />
      <Big text="STORY BEYOND" at={36} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
