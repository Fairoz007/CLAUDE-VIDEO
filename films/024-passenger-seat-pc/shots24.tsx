// Reel 024: The Passenger Seat. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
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
import { B, C, Cabin, Cafe, CafeChair, Car, Clock, Dash, Driveway, Hairpin, HouseKey, Lamp, Lens, LN, Note, Phone, Photo, Room, Seat, Sofa, Street, Table, Visor, pt } from './kit24';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', DAWN = '#FFE2B8';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const DRIVE = '#9A8A7A', FLOOR = '#8A5A44', CARC = '#B8BEC8';
/** a small portrait of Saeed for the photos */
const SaeedPic: React.FC<{ f: number; i: number }> = ({ f, i }) => <Puppet look={C.saeed} pose={{ ...EMO.warm, smile: 0.8, ...br(f, i) }} x={0} y={420} s={0.85} frame={f} legs={false} shadow={false} />;

// 1a. hook: the passenger seat slides all the way forward (moving from frame 0)
export const Hook: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const pos = 0.35 + 0.65 * ramp(f, 0, 22, E.out);
  const cam = push(f, len, B(120, -620, 1000), B(160, -580, 820));
  return (
    <Scene cam={cam} shake={f > 18 && f < 26 ? 4 : 0}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Dash x={560} y={0} /><Seat x={0} y={0} pos={pos} f={f} /></L>
      <Wash color="#FFE0B0" o={0.15} mode="soft-light" />
      <Big text="7:00 AM" at={2} y={0.07} size={120} />
      <Stamp text="ALL THE WAY FORWARD" at={22} x={0.5} y={0.17} rot={-6} />
    </Scene>
  );
};

// 1b. every morning Huda finds it like that
export const HudaLooks: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-200, -460, 940), B(-260, -440, 800));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={260} y={0} s={1.5} color={CARC} f={0} />
        <Puppet look={C.huda} pose={{ ...EMO.worried, browUp: 8, turn: 0.6, eyeX: 0.9, lean: 6, ...G.reach, ...br(f) }} x={-460} y={40} s={1.12} frame={f} rim={DAWN} /></L>
      <NameCard name="HUDA" sub="his wife" at={6} x={0.5} y={0.1} />
    </Scene>
  );
};

// 2. but Huda is tall, and never sits like that
export const Tall: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tT = at(pt(2, 0.3)), up = ramp(f, tT - 6, tT + 16, E.out);
  const cam = push(f, len, B(-160, -480, 960), B(-200, -470, 820));
  const top = -720;
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={420} y={0} s={1.5} color={CARC} />
        <Puppet look={C.huda} pose={{ ...EMO.determined, smile: 0.1, turn: -0.2, eyeX: -0.3, ...G.hips, ...br(f) }} x={-220} y={40} s={1.12} frame={f} rim={DAWN} />
        <g transform="translate(-560,0)"><path d={`M0,0 V${top * up}`} stroke="#D7263D" strokeWidth={10} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0,${-i * 90} h${i % 2 ? 24 : 44}`} stroke="#D7263D" strokeWidth={6} opacity={up > i / 8 ? 1 : 0} />)}<path d={`M-40,${top * up} H60`} stroke="#D7263D" strokeWidth={10} /></g></L>
      <Big text="TALL" at={tT} y={0.07} size={160} />
      <Tag text="NEVER SITS LIKE THAT" at={at(pt(2, 0.7))} x={0.5} y={0.17} />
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
        <defs><radialGradient id="fg24"><stop offset="0" stopColor="#E0A84A" stopOpacity={0.45} /><stop offset="1" stopColor="#E0A84A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg24)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#E8B84A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4. Saeed: "I drive a short colleague home every evening"
export const Saeed: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(160, -470, 940), B(100, -460, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={520} y={0} s={1.5} color={CARC} />
        <Puppet look={C.saeed} pose={{ ...EMO.warm, smile: 0.7, talk: 1, turn: -0.3, eyeX: -0.6, ...G.dismiss, ...nod(f, 20, 3, 5), ...br(f) }} x={60} y={40} s={1.05} frame={f} rim={DAWN} /></L>
      <NameCard name="SAEED" sub="her husband" at={4} out={at(pt(4, 0.55))} x={0.5} y={0.1} />
      <Tag text="A SHORT COLLEAGUE" at={at(pt(4, 0.6))} x={0.5} y={0.12} bg="#FFD27A" />
    </Scene>
  );
};

// 5a. but the little seat mirror was open
export const VisorS: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const op = ramp(f, 4, 20, E.out);
  const cam = push(f, len, B(200, -1350, 860), B(220, -1400, 700));
  return (
    <Scene cam={cam}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Dash x={560} y={0} /><Seat x={0} y={0} pos={1} f={f} /><Visor x={220} y={-1720} s={1.1} open={op} f={f} /></L>
      <Tag text="THE MIRROR" at={18} x={0.5} y={0.12} />
    </Scene>
  );
};

// 5b. ...with a trace of lipstick on it
export const Lipstick: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const lp = ramp(f, 2, 16);
  const cam = push(f, len, B(40, -1500, 900), B(40, -1500, 640));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Visor x={0} y={-1840} s={2} open={1} lip={lp} f={f} /></L>
      <Stamp text="LIPSTICK" at={at(pt(5, 0.85))} x={0.5} y={0.16} rot={-6} />
    </Scene>
  );
};

// 6. in the seat rail, a small pink hairpin
export const HairpinS: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tH = at(pt(6, 0.6)), lx = -420 + ramp(f, 0, tH) * 300;
  const cam = push(f, len, B(-120, -300, 900), B(-200, -180, 600));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Seat x={0} y={0} pos={1} f={f} belt={false} /><Hairpin x={-260} y={-58} s={0.55} rot={-4} glint={ramp(f, tH - 4, tH + 6) * (0.7 + Math.sin(f / 4) * 0.3)} />
        <g transform={`translate(${lx},-90)`}><Lens x={0} y={0} s={0.9} /></g></L>
      <Tag text="PINK HAIRPIN" at={tH} x={0.5} y={0.12} bg="#F7A8C8" />
    </Scene>
  );
};

// 7. Huda did not shout, and asked him nothing
export const Silent: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -480, 1100), B(-40, -480, 880));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.8} wall="#A87A6A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" /><Lamp x={560} y={-10} on={1} s={0.9} /><Sofa x={200} y={0} s={0.8} color="#4A5A7A" />
        <Puppet look={C.saeed} pose={{ ...EMO.happy, turn: 0.3, eyeY: 0.6, rhx: 30, rhy: -380, ...br(f) }} x={240} y={110} s={1} frame={f} rim={WARM} legs={false} holdR={<Phone x={0} y={-30} s={0.4} f={30} />} />
        <Puppet look={C.huda} pose={{ ...EMO.determined, smile: 0, turn: 0.4, eyeX: 0.7, ...G.clasp, ...br(f, 2) }} x={-360} y={40} s={1.12} frame={f} rim={NIGHT} /></L>
      <Tag text="NOT A WORD" at={10} x={0.5} y={0.1} />
    </Scene>
  );
};

// 8a. she wrote a small note
export const Writes: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -420, 900), B(0, -400, 700));
  const px = -40 + Math.sin(f / 3) * 40;
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.9} wall="#8A6A7A" /></L>
      <L><Ground y={0} color="#5A3A3A" lip="#7A5050" /><Lamp x={-480} y={-10} on={1} s={0.9} />
        <Puppet look={C.huda} pose={{ ...EMO.determined, eyeY: 0.9, rhx: 40, rhy: -250, lhx: -60, lhy: -260, ...br(f) }} x={0} y={60} s={1.08} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={760} top={200} color="#6B3A2A" /><Note x={150} y={-236} s={0.3} rot={-8} side="front" k={ramp(f, 4, len - 10)} />
        <path d={`M${px},-300 l40,-70`} stroke="#2A4A9A" strokeWidth={14} strokeLinecap="round" /></L>
      <Tag text="A SMALL NOTE" at={6} x={0.5} y={0.1} />
    </Scene>
  );
};

// 8b. tucked under the seat belt: "this seat is mine, Huda"
export const Tuck: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const sl = ramp(f, 2, 16, E.out);
  const cam = push(f, len, B(-60, -720, 860), B(-120, -760, 680));
  return (
    <Scene cam={cam}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Dash x={560} y={0} /><Seat x={0} y={0} pos={1} f={f} note={<g transform={`translate(${(1 - sl) * 260},0)`}><Note x={0} y={0} s={0.42} side="front" /></g>} /></L>
      <Tag text="UNDER THE SEAT BELT" at={12} x={0.5} y={0.1} />
    </Scene>
  );
};

// 9a. the next morning...
export const NextMorning: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.55, dir: 1, stride: 60 });
  const cam = push(f, len, B(-160, -470, 1000), B(-40, -460, 880));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={480} y={0} s={1.5} color={CARC} />
        <Puppet look={C.huda} pose={{ ...w.pose, ...EMO.worried, eyeX: 0.7 }} x={-620 + w.dx} y={40} s={1.12} frame={f} rim={DAWN} /></L>
      <Big text="NEXT MORNING" at={4} y={0.07} size={110} />
    </Scene>
  );
};

// 9b. the note is back, with a new line on its back (it turns over)
export const Flip: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const fl = ramp(f, 4, 40, (t: number) => t), fx = -260 + ramp(f, 0, 50, (t: number) => t) * 520, sx = Math.cos(fl * Math.PI);
  const cam = push(f, len, B(0, -600, 900), B(0, -600, 760));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><g transform={`translate(${fx},-640) scale(${Math.max(0.12, Math.abs(sx))},1) rotate(${Math.sin(f / 25) * 2})`}><Note x={0} y={0} s={1.4} side={Math.abs(sx) < 0.45 ? 'blank' : sx > 0 ? 'front' : 'back'} k={sx > 0 ? 1 : 0.25 * clamp((-sx - 0.45) / 0.3)} /></g></L>
      <Tag text="A NEW LINE" at={30} x={0.5} y={0.12} bg="#F7A8C8" />
    </Scene>
  );
};

// 10. "he told me you left him two years ago, Lamya"
export const Reply: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -620, 860), B(0, -600, 680));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Note x={0} y={-640} s={1.4} rot={Math.sin(f / 25) * 2} side="back" k={0.3 + 0.5 * ramp(f, 0, at(pt(10, 0.9)))} /></L>
      <Stamp text="2 YEARS?" at={at(pt(10, 0.5))} x={0.5} y={0.14} rot={-7} />
    </Scene>
  );
};

// 11. and under the name, a phone number (Huda calls it)
export const Number: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -560, 760)], [len + 4, B(-100, -520, 1000), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.1} wall="#D9A88A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#B07A60" />
        <Puppet look={C.huda} pose={{ ...EMO.determined, turn: 0.2, eyeX: 0.4, rhx: 70, rhy: -470, lhx: -150, lhy: -330, talk: f > 30 ? 1 : 0, ...br(f) }} x={-60} y={40} s={1.12} frame={f} rim={WARM} holdR={<Phone x={0} y={-30} s={0.45} rot={-20} f={30} />} holdL={<Note x={0} y={-40} s={0.22} side="back" />} /></L>
      <Tag text="+968 •••• ••••" at={2} x={0.5} y={0.1} bg="#F7A8C8" />
      <Stamp text="CALLING" at={18} x={0.5} y={0.18} rot={-5} color="#2A6A4A" />
    </Scene>
  );
};

// 12a. the two women met in a small cafe
export const CafeMeet: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -440, 1000), B(0, -430, 860));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Cafe f={f} /></L>
      <L><Ground y={0} color="#7A5A44" lip="#A07A60" /><CafeChair x={-330} y={0} s={1.2} /><CafeChair x={330} y={0} s={1.2} flip />
        <Puppet look={C.huda} pose={{ ...EMO.neutral, browIn: 4, turn: 0.5, eyeX: 0.8, ...G.clasp, ...br(f) }} x={-300} y={80} s={1.12} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.lamya} pose={{ ...EMO.worried, turn: -0.5, eyeX: -0.8, ...G.clasp, ...br(f, 2) }} x={300} y={100} s={0.88} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={520} top={260} color="#3A2A2A" round /></L>
      <NameCard name="LAMYA" sub="the other woman" at={at(pt(12, 0.2))} x={0.5} y={0.1} color="#F7A8C8" />
    </Scene>
  );
};

// 12b. each put Saeed's photo on the table: the same man
export const Photos: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const a = ramp(f, 0, 12, E.out), b = ramp(f, 8, 20, E.out);
  const cam = push(f, len, B(0, -560, 900), B(0, -560, 720));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#4A2E24" /><Glow x={0} y={-600} r={900} color="#FFC46A" o={0.3} /></L>
      <L><Photo id="p24a" x={-220 - (1 - a) * 500} y={-600} s={0.95} rot={-8}><SaeedPic f={f} i={0} /></Photo>
        <Photo id="p24b" x={220 + (1 - b) * 500} y={-560} s={0.95} rot={7} bg="#C9D8E8"><SaeedPic f={f} i={2} /></Photo></L>
      <Stamp text="SAME MAN" at={22} x={0.5} y={0.16} rot={-6} />
    </Scene>
  );
};

// 13. Lamya understood she was not the only one he lied to
export const Lied: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(60, -460, 860), B(80, -440, 680));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Cafe f={f} dusk={0.4} /></L>
      <L><Puppet look={C.huda} pose={{ ...EMO.tender, turn: 0.5, eyeX: 0.8, ...G.reach, ...br(f) }} x={-330} y={80} s={1.12} frame={f} rim={WARM} legs={false} />
        <Puppet look={C.lamya} pose={{ ...EMO.grieving, tear: ramp(f, 10, 40), turn: -0.4, eyeY: 0.5, ...G.chin, ...br(f, 2) }} x={220} y={100} s={0.88} frame={f} rim={WARM} legs={false} />
        <Table x={-40} y={40} w={520} top={160} color="#3A2A2A" round /></L>
      <Tag text="LIED TO, TOO" at={at(pt(13, 0.5))} x={0.5} y={0.1} bg="#F7A8C8" />
    </Scene>
  );
};

// 14a. that evening Saeed waited at the street corner
export const Corner: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-20, -470, 960), B(-60, -460, 820));
  return (
    <Scene cam={cam}>
      <L p={0.3}><rect x={-2000} y={-2800} width={4000} height={2800} fill="#141A3A" /><Street f={f} /></L>
      <L><Ground y={0} color="#3A3A4A" lip="#5A5A6A" /><Car x={420} y={0} s={1.5} color={CARC} lights={1} />
        <Puppet look={C.saeed} pose={{ ...EMO.warm, smile: 0.4, turn: 0.2, eyeX: 0.3, eyeY: 0.5, rhx: 40, rhy: -390, ...br(f) }} x={-220} y={40} s={1.05} frame={f} rim={NIGHT} holdR={<Phone x={0} y={-30} s={0.4} f={f} />} /></L>
      <Big text="8:00 PM" at={4} y={0.07} size={120} />
      <Tag text="WAITING" at={at(pt(14, 0.45))} x={0.5} y={0.16} />
    </Scene>
  );
};

// 14b. ...and she never came: the seat beside him stays empty
export const Empty: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(120, -560, 900), B(120, -520, 720));
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.5}><Cabin f={f} night={1} /></L>
      <L><Dash x={560} y={0} night={1} /><Seat x={0} y={0} pos={1} f={f} color="#3E2A24" onSeat={<Phone x={-40} y={-300} s={0.9} rot={90} f={f} glow={0.5 + Math.sin(f / 6) * 0.3} />} /></L>
      <Stamp text="SHE NEVER CAME" at={10} x={0.5} y={0.14} rot={-6} color="#3A6AB0" />
    </Scene>
  );
};

// 15a. in the morning he went out to his car
export const MorningCar: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.6, dir: 1, stride: 64 });
  const cam = push(f, len, B(-160, -470, 1000), B(-40, -460, 880));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} night={0.15} lit={0} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={480} y={0} s={1.5} color={CARC} />
        <Puppet look={C.saeed} pose={{ ...w.pose, ...EMO.neutral, eyeX: 0.7 }} x={-640 + w.dx} y={40} s={1.05} frame={f} rim={DAWN} /></L>
      <Big text="MORNING" at={4} y={0.07} size={130} />
    </Scene>
  );
};

// 15b. the passenger seat: pushed all the way back
export const SeatBack: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const pos = 0.2 * (1 - ramp(f, 0, 12, E.out));
  const cam = push(f, len, B(-60, -620, 1000), B(-120, -580, 820));
  return (
    <Scene cam={cam} shake={f > 10 && f < 16 ? 3 : 0}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Dash x={560} y={0} /><Seat x={0} y={0} pos={pos} f={f} /></L>
      <Stamp text="ALL THE WAY BACK" at={12} x={0.5} y={0.14} rot={-6} color="#2A6A4A" />
    </Scene>
  );
};

// 16. on it: the house key and one note in two hands: "don't call us"
export const KeyNote: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-200, -420, 900), B(-200, -420, 680));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Seat x={0} y={0} pos={0} f={f} belt={false} onSeat={<g><HouseKey x={-160} y={-300} s={0.6} rot={-10} /><Note x={60} y={-330} s={0.42} rot={6} side="last" k={ramp(f, at(pt(16, 0.55)) - 10, at(pt(16, 0.95)))} /></g>} /></L>
      <Tag text="THE HOUSE KEY" at={at(pt(16, 0.15))} out={at(pt(16, 0.6))} x={0.5} y={0.1} />
      <Stamp text="DON'T CALL US" at={at(pt(16, 0.85))} x={0.5} y={0.14} rot={-6} />
    </Scene>
  );
};

// 16b. Saeed alone in the driveway, the house behind him dark
export const AloneCar: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(-60, -440, 700)], [len + 4, B(60, -480, 1000), E.soft]]);
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} night={0.15} lit={0} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={520} y={0} s={1.5} color={CARC} />
        <Puppet look={C.saeed} pose={{ ...EMO.shocked, eyeY: 0.6, ...G.paper, ...br(f) }} x={-60} y={40} s={1.05} frame={f} rim="#C8D4E8" holdL={<Note x={40} y={-40} s={0.2} side="last" />} /></L>
      <Wash color="#9FB8D8" o={0.2} mode="soft-light" />
      <Big text="ALONE" at={6} y={0.07} size={150} />
    </Scene>
  );
};

// 17. Saeed hid everything, except a seat he forgot to move back
export const Hid: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(pt(17, 0.55));
  const pos = 1 - ramp(f, tS - 6, tS + 14, E.inOut) * 0.7;
  const cam = camAt(f, [[0, B(60, -600, 760)], [len + 4, B(100, -620, 1050), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.5}><Cabin f={f} night={0.6} /></L>
      <L><Dash x={560} y={0} night={0.6} /><Seat x={0} y={0} pos={pos} f={f} /><Glow x={0} y={-500} r={700} color="#FFD27A" o={0.18} /></L>
      <Tag text="HE HID EVERYTHING" at={6} out={tS} x={0.5} y={0.1} />
      <Stamp text="BUT ONE SEAT" at={tS + 4} x={0.5} y={0.14} rot={-6} />
    </Scene>
  );
};

// 18. one seat exposed one lie told to two women
export const End: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tO = at(pt(18, 0.1));
  const cam = camAt(f, [[0, B(0, -640, 800)], [len, B(0, -600, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#2A1E2E" /><Glow x={0} y={-600} r={1100} color="#E0A050" o={0.4} /></L>
      <L><Seat x={0} y={-60} s={0.95} pos={0.5} f={f} /><Note x={-320} y={-1220} s={0.5} rot={-10} side="front" /><Note x={330} y={-1180} s={0.5} rot={9} side="back" /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="ONE SEAT, TWO WOMEN" at={tO} x={0.5} y={0.12} rot={-6} color="#8E2638" size={66} />
      <Big text="STORY BEYOND" at={tO + 40} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
