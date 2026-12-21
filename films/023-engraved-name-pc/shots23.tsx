// Reel 023: The Engraved Name. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { E, clamp, noise, ramp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash, useAspect } from '../engine/stage';
import { Motes } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, nod, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { B, Bracelet, C, Cake, Cash, Clock, Counter, Desk, Frame2, GoldShop, Handbag, Lamp, Landline, LN, Office, Phone, Plant, Receipt, Ring, Room, Sofa, Table, VelvetBox, pt } from './kit23';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', GOLD = '#FFE0A0';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const FLOOR = '#8A5A44', SHOPFLOOR = '#4A2A20', OFFLOOR = '#5A6476';
const Receiver: React.FC = () => <g transform="rotate(-70)"><path d="M-80,0 Q0,-20 80,0 L70,20 Q0,6 -70,20 Z" fill="#F2E8D2" stroke={LN} strokeWidth={4} /></g>;
/** a dark side table for the home phone */
const SideTable: React.FC<{ x: number; y: number }> = ({ x, y }) => <Table x={x} y={y} w={420} top={300} color="#6B3A2A" />;

// 1a. hook: the home phone rings in the morning (rings from frame 0)
export const Hook: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -520, 900), B(0, -500, 640));
  return (
    <Scene cam={cam} shake={f < 20 ? 3 : 0}>
      <L p={0.4}><Room f={f} night={0} wall="#E8C49A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Plant x={-520} y={0} f={f} s={0.9} /><SideTable x={0} y={0} /><Landline x={0} y={-326} s={1.1} f={f} ring={1} /></L>
      <Stamp text="RING RING" at={2} x={0.5} y={0.13} rot={-6} />
      <Big text="8:00 AM" at={14} y={0.22} size={110} />
    </Scene>
  );
};

// 1b. "your gold bracelet is ready, and the name engraved on it: Noura"
export const Engraved: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tN = at(pt(1, 0.85));
  const cam = push(f, len, B(0, -560, 1000), B(0, -560, 760));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#2A1414" /><Glow x={0} y={-560} r={900} color="#C9862A" o={0.35} /></L>
      <L><Bracelet x={0} y={-560} s={1.15} rot={-6 + Math.sin(f / 24) * 3} f={f} k={ramp(f, tN - 14, tN + 6)} text="NOURA" /></L>
      <Tag text="YOUR BRACELET IS READY" at={4} x={0.5} y={0.12} bg="#FFD27A" />
    </Scene>
  );
};

// 2. but her name is Mariam
export const NotHer: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-40, -470, 760), B(-40, -480, 600));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0} wall="#E0B48A" /></L>
      <L><Puppet look={C.mariam} pose={{ ...EMO.shocked, eyeX: 0.3, rhx: 50, rhy: -410, ...br(f) }} x={-40} y={60} s={1.05} frame={f} rim={WARM} holdR={<Receiver />} /></L>
      <NameCard name="MARIAM" sub="his wife" at={4} x={0.5} y={0.1} />
      <Stamp text="NOT NOURA" at={at(pt(2, 0.6))} x={0.5} y={0.2} rot={-7} />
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
        <defs><radialGradient id="fg23"><stop offset="0" stopColor="#E0A84A" stopOpacity={0.45} /><stop offset="1" stopColor="#E0A84A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg23)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#E8B84A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. twelve years with Khalid, and she never once opened his phone
export const TwelveYears: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tP = at(pt(4, 0.6));
  const cam = camAt(f, [[0, B(-40, -440, 1000)], [tP, B(0, -420, 960)], [len + 4, B(0, -300, 640), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.15} wall="#D9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Sofa x={0} y={0} s={0.85} color="#7A3A4A" /><Frame2 x={0} y={-1000} w={300} h={210} />
        <Puppet look={C.mariam} pose={{ ...EMO.happy, turn: 0.4, eyeX: 0.8, ...G.clasp, ...br(f) }} x={-170} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.khalid} pose={{ ...EMO.warm, turn: -0.4, eyeX: -0.8, ...G.belly, talk: 1, ...br(f, 2) }} x={170} y={110} s={1.02} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={30} w={420} top={120} color="#7A4A32" /><Phone x={0} y={-112} s={0.45} rot={90} down /></L>
      <Big text="12 YEARS" at={4} out={tP} y={0.07} size={150} />
      <NameCard name="KHALID" sub="her husband" at={10} out={tP} x={0.5} y={0.18} />
      <Tag text="NEVER CHECKED" at={tP + 4} x={0.5} y={0.12} />
    </Scene>
  );
};

// 5. "I have meetings at the bank until night"
export const Meetings: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(40, -460, 980), B(60, -470, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Office f={f} dusk={1} plate="BANK" /></L>
      <L><Ground y={0} color={OFFLOOR} lip="#7A8496" /><Lamp x={-480} y={-10} on={1} s={0.85} />
        <Puppet look={C.khalid} pose={{ ...EMO.warm, smile: 0.7, turn: 0.3, eyeX: 0.5, rhx: 40, rhy: -400, talk: 1, ...br(f) }} x={60} y={-40} s={1.05} frame={f} rim={WARM} legs={false} holdR={<Phone x={0} y={-40} s={0.42} f={30} />} />
        <Desk x={60} y={0} w={760} /><Clock x={-260} y={-900} r={80} h={10} m={30 + f * 0.2} /></L>
      <Wash color="#E8C090" o={0.15} mode="soft-light" />
      <Tag text="MEETINGS?" at={at(pt(5, 0.5))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 6. their anniversary passed a week ago: no gift, no word
export const Anniversary: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tO = at(pt(6, 0.7));
  const lit = 1 - ramp(f, tO, tO + 10);
  const cam = push(f, len, B(0, -430, 900), B(0, -400, 680));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><Room f={f} night={0.8} wall="#8A6A7A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" />
        <Puppet look={C.mariam} pose={{ ...EMO.grieving, tear: ramp(f, 10, 40) * 0.6, eyeY: 0.6, ...G.chin, ...br(f) }} x={260} y={40} s={1} frame={f} rim={NIGHT} legs={false} />
        <Table x={0} y={0} w={760} top={240} color="#6B3A2A" /><Cake x={-140} y={-266} s={0.8} f={f} lit={lit} />
        <Clock x={-300} y={-880} r={80} h={11} m={50 + f * 0.1} /></L>
      <Big text="NO GIFT" at={at(pt(6, 0.4))} y={0.07} size={150} />
    </Scene>
  );
};

// 7. Mariam went to the gold shop herself
export const ToShop: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.5, dir: 1, stride: 60 });
  const cam = push(f, len, B(-120, -560, 1100), B(0, -560, 940));
  return (
    <Scene cam={cam}>
      <L p={0.4}><GoldShop f={f} /></L>
      <L><Ground y={0} color={SHOPFLOOR} lip="#6A3A2A" />
        <Puppet look={C.mariam} pose={{ ...w.pose, ...EMO.determined, eyeX: 0.6 }} x={-520 + w.dx} y={40} s={1} frame={f} rim={GOLD} /></L>
      <Motes n={14} o={0.5} />
      <Tag text="SHE WENT HERSELF" at={8} x={0.5} y={0.1} bg="#FFD27A" />
    </Scene>
  );
};

// 8a. the goldsmith brings out the bracelet: "your husband paid half"
export const Goldsmith: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tH = at(pt(8, 0.3));
  const cam = push(f, len, B(-60, -520, 1000), B(-40, -520, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><GoldShop f={f} /></L>
      <L><Ground y={0} color={SHOPFLOOR} lip="#6A3A2A" />
        <Puppet look={C.goldsmith} pose={{ ...EMO.warm, turn: 0.4, eyeX: 0.8, talk: f > tH ? 1 : 0, ...G.paper, ...nod(f, tH + 10, 2, 5), ...br(f) }} x={-250} y={-40} s={1.02} frame={f} rim={GOLD} legs={false} holdL={<Receipt x={40} y={-20} s={0.5} />} />
        <Puppet look={C.mariam} pose={{ ...EMO.worried, turn: -0.5, eyeX: -0.8, ...G.clasp, ...br(f, 2) }} x={270} y={40} s={1} frame={f} rim={GOLD} />
        <Counter x={-120} y={0} w={800} /><Bracelet x={40} y={-352} s={0.24} f={f} text="" shine={0.8} /></L>
      <NameCard name="THE GOLDSMITH" at={6} x={0.5} y={0.1} />
      <Tag text="HALF PAID" at={tH} x={0.5} y={0.18} />
    </Scene>
  );
};

// 8b. ...and he wrote the home number by mistake
export const WrongNumber: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -560, 900), B(0, -540, 700));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#3A1E1A" /></L>
      <L><Receipt x={0} y={-600} s={2.2} rot={-4 + Math.sin(f / 26) * 2} paid="HOME PHONE" />
        <circle cx={0 + Math.sin(f / 9) * 4} cy={-400} r={260} fill="none" stroke="#D7263D" strokeWidth={12} strokeDasharray="34 16" opacity={ramp(f, 4, 14)} /></L>
      <Stamp text="WRONG NUMBER" at={8} x={0.5} y={0.14} rot={-7} />
    </Scene>
  );
};

// 9. on the bracelet, in small letters: to Noura, my love
export const Engraving: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tL = at(pt(9, 0.7));
  const lx = -300 + ramp(f, 0, len) * 600;
  const cam = push(f, len, B(0, -500, 900), B(0, -460, 640));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#241010" /><Glow x={0} y={-500} r={900} color="#C9862A" o={0.3} /></L>
      <L><Bracelet x={0} y={-560} s={1.2} rot={Math.sin(f / 30) * 2} f={f} k={ramp(f, 6, at(pt(9, 0.9)))} text="NOURA, MY LOVE" />
        <g transform={`translate(${lx},-400)`}><circle r={150} fill="#9FD0E6" opacity={0.18} stroke="#3A2A2A" strokeWidth={18} /><rect x={110} y={100} width={40} height={200} rx={14} fill="#3A2A2A" transform="rotate(-40 130 200)" /></g></L>
      <Stamp text="MY LOVE" at={tL} x={0.5} y={0.14} rot={-6} />
    </Scene>
  );
};

// 10. Mariam paid the rest and took the bracelet
export const PaysRest: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tT = at(pt(10, 0.55));
  const take = ramp(f, tT - 6, tT + 10, E.out);
  const cam = push(f, len, B(80, -480, 940), B(120, -480, 760));
  return (
    <Scene cam={cam}>
      <L p={0.4}><GoldShop f={f} /></L>
      <L><Ground y={0} color={SHOPFLOOR} lip="#6A3A2A" />
        <Puppet look={C.goldsmith} pose={{ ...EMO.worried, turn: 0.4, eyeX: 0.8, ...G.clasp, ...br(f) }} x={-280} y={-40} s={1.02} frame={f} rim={GOLD} legs={false} />
        <Puppet look={C.mariam} pose={{ ...EMO.determined, turn: -0.5, eyeX: -0.7, ...(take > 0.5 ? G.chest : { rhx: -170, rhy: -300 }), ...br(f, 2) }} x={360} y={40} s={1} frame={f} rim={GOLD} holdR={take > 0.5 ? <VelvetBox x={0} y={0} s={0.35} /> : undefined} />
        <Counter x={-60} y={0} w={760} /><Cash x={-60} y={-352} s={0.55} n={4} />{take <= 0.5 && <VelvetBox x={160 - take * 80} y={-330} s={0.4} />}</L>
      <Tag text="SHE PAID THE REST" at={6} x={0.5} y={0.1} bg="#FFD27A" />
    </Scene>
  );
};

// 11. in the evening she set the box on the dinner table, in front of Khalid
export const Dinner: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(pt(11, 0.45));
  const sl = ramp(f, tS - 10, tS + 10, E.out);
  const cam = push(f, len, B(0, -440, 1000), B(0, -440, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.8} wall="#B07A6A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" /><Lamp x={-640} y={-10} on={1} s={0.9} />
        <Puppet look={C.khalid} pose={{ ...EMO.warm, turn: 0.5, eyeX: 0.8, eyeY: f > tS ? 0.6 : 0, ...G.clasp, ...br(f) }} x={-260} y={110} s={1.02} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.mariam} pose={{ ...EMO.neutral, browIn: 4, turn: -0.5, eyeX: -0.8, ...(f < tS + 10 ? { rhx: -160 - sl * 60, rhy: -260 } : G.clasp), ...br(f, 2) }} x={280} y={110} s={1} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={660} top={220} color="#6B3A2A" /><VelvetBox x={120 - sl * 200} y={-246} s={0.42} /></L>
      <Big text="EVENING" at={4} y={0.07} size={140} />
    </Scene>
  );
};

// 12. he opened it, and his face froze
export const Opens: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const op = ramp(f, 2, 14, E.out);
  const cam = push(f, len, B(0, -470, 720), B(0, -470, 560));
  return (
    <Scene cam={cam} vignette={0.55} shake={f > 14 && f < 20 ? 4 : 0}>
      <L p={0.4}><Room f={f} night={0.8} wall="#B07A6A" /></L>
      <L><Puppet look={C.khalid} pose={{ ...(op > 0.8 ? EMO.shocked : EMO.warm), eyeY: 0.6, ...G.clasp, ...br(f) }} x={0} y={-60} s={1.05} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={40} w={620} top={140} color="#6B3A2A" /><VelvetBox x={0} y={-106} s={0.55} open={op} glow={op} />
        {op > 0.6 && <Bracelet x={0} y={-196} s={0.24} f={f} text="" />}</L>
      <Stamp text="FROZEN" at={16} x={0.5} y={0.13} rot={-6} color="#3A6AB0" />
    </Scene>
  );
};

// 13. "a gift for a colleague at work"
export const Colleague: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(20, -470, 700), B(20, -480, 560));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.8} wall="#B07A6A" /></L>
      <L><Puppet look={C.khalid} pose={{ ...EMO.worried, smile: 0.3, talk: 1, turn: -0.2, eyeX: -0.5, ...G.raise, ...nod(f, 14, 3, 5), ...br(f) }} x={20} y={60} s={1.05} frame={f} rim={WARM} legs={false} /></L>
      <Tag text="A COLLEAGUE" at={at(pt(13, 0.6))} x={0.5} y={0.12} />
    </Scene>
  );
};

// 14. she said calmly: nobody writes "my love" to a colleague
export const Calm: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tM = at(pt(14, 0.75));
  const cam = push(f, len, B(-20, -470, 720), B(-20, -480, 560));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Room f={f} night={0.8} wall="#B07A6A" /></L>
      <L><Puppet look={C.mariam} pose={{ ...EMO.determined, talk: f < tM + 20 ? 1 : 0, turn: 0.3, eyeX: 0.6, ...G.point, ...nod(f, 20, 2, 4), ...br(f) }} x={-20} y={60} s={1.05} frame={f} rim={WARM} /></L>
      <Stamp text='"MY LOVE"?' at={tM} x={0.5} y={0.13} rot={-6} />
    </Scene>
  );
};

// 15a. she put her wedding ring beside the bracelet
export const RingDown: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const dn = ramp(f, 4, 20, E.out);
  const cam = push(f, len, B(0, -360, 780), B(0, -340, 600));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><Room f={f} night={0.9} wall="#8A5A5A" /></L>
      <L><Table x={0} y={0} w={1200} top={200} color="#6B3A2A" /><VelvetBox x={-200} y={-226} s={0.8} open={1} />
        <Bracelet x={-200} y={-380} s={0.4} f={f} text="" />
        <Ring x={240} y={-236 - (1 - dn) * 300} s={1} f={f} /></L>
      <Tag text="HER RING" at={20} x={0.5} y={0.14} />
    </Scene>
  );
};

// 15b. picked up her bag, and left
export const Leaves: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.55, dir: 1, stride: 60 });
  const cam = push(f, len, B(100, -440, 1000), B(200, -450, 900));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.9} wall="#8A6A7A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" />
        <g transform="translate(700,0)"><rect x={-200} y={-900} width={400} height={900} fill="#1A1E3A" /><rect x={-200} y={-900} width={400 * 0.3} height={900} fill="#6B3A2A" stroke={LN} strokeWidth={5} /></g>
        <Puppet look={C.khalid} pose={{ ...EMO.scared, turn: 0.5, eyeX: 0.9, ...G.reach, ...br(f) }} x={-250} y={110} s={1.02} frame={f} rim={NIGHT} legs={false} />
        <Table x={-190} y={0} w={500} top={220} color="#6B3A2A" />
        <Puppet look={C.mariam} pose={{ ...w.pose, ...EMO.determined, eyeX: 0.7, rhx: 60, rhy: -150 }} x={120 + w.dx} y={40} s={1} frame={f} rim={NIGHT} holdR={<Handbag x={0} y={60} s={0.6} />} /></L>
      <Big text="SHE LEFT" at={16} y={0.07} size={140} />
    </Scene>
  );
};

// 16. in the morning Khalid was alone in a silent house
export const Alone: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -440, 760)], [len + 4, B(0, -460, 1100), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.1} wall="#C9B8A8" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><Sofa x={0} y={0} s={0.85} color="#6A6A7A" />
        <Puppet look={C.khalid} pose={{ ...EMO.grieving, eyeY: 0.7, ...G.face, headTilt: Math.sin(f / 28) * 2, headY: Math.sin(f / 20) * 2 }} x={-60} y={110} s={1.02} frame={f} rim="#C8D4E8" legs={false} />
        <Clock x={420} y={-900} r={80} h={7} m={f * 0.3} /></L>
      <Wash color="#9FB8D8" o={0.2} mode="soft-light" />
      <Big text="ALONE" at={8} y={0.07} size={150} />
    </Scene>
  );
};

// 17. as for Noura, the bracelet never reached her
export const NeverNoura: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const sh = ramp(f, 4, 18, E.inOut);
  const cam = push(f, len, B(0, -540, 900), B(0, -520, 700));
  return (
    <Scene cam={cam} vignette={0.65}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1A1218" /></L>
      <L><VelvetBox x={0} y={-380} s={1.4} open={1 - sh} glow={(1 - sh) * 0.6} />{sh < 0.5 && <Bracelet x={0} y={-640} s={0.55} f={f} text="" />}</L>
      <Tag text="NOURA" at={6} x={0.5} y={0.12} />
      <Stamp text="NEVER DELIVERED" at={at(pt(17, 0.6))} x={0.5} y={0.2} rot={-7} />
    </Scene>
  );
};

// 18. a lie can hide for months, but one wrong number exposes all of it
export const Moral: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(pt(18, 0.55));
  const cam = push(f, len, B(0, -500, 1000), B(0, -500, 800));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.3} wall="#D9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" /><SideTable x={0} y={0} /><Landline x={0} y={-326} s={1.1} f={f} ring={f > tW ? 1 : 0} /><Receipt x={-330} y={-620} s={0.6} rot={-12} paid="50% PAID" /></L>
      <Tag text="A LIE HIDES FOR MONTHS" at={6} x={0.5} y={0.08} bg="#FFD27A" />
      <Stamp text="ONE WRONG NUMBER" at={tW} x={0.5} y={0.17} rot={-6} />
    </Scene>
  );
};

// 19. one small engraved name ended twelve years
export const End: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tO = at(pt(19, 0.1));
  const cam = camAt(f, [[0, B(0, -560, 620)], [len, B(0, -520, 1000), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#6A3A2A" /><Glow x={0} y={-560} r={1100} color="#E0A050" o={0.45} /></L>
      <L><Bracelet x={0} y={-560} s={0.9} rot={Math.sin(f / 30) * 3} f={f} text="NOURA, MY LOVE" /><Ring x={0} y={-180} s={1.2} f={f} /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="12 YEARS" at={tO} x={0.5} y={0.12} rot={-6} color="#8E2638" />
      <Big text="STORY BEYOND" at={tO + 40} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
