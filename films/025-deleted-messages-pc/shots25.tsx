// Reel 025: The Deleted Messages. One shot per beat, 9:16; actions land on the spoken sentence (pt(n, k)).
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
import { B, Baby, Bed, Bedroom, Bench, Blanket, C, Cabin, Cake, Car, Cash, ChatPhone, Clock, Dash, Driveway, GiftBox, Lamp, Nightstand, Phone, Photo, RepairShop, Room, Row, Seat, Sofa, Suitcase, Table, WaterGlass, pt } from './kit25';

const WARM = '#FFD9A0', NIGHT = '#9FB8FF', SCREEN = '#8FD8FF', DAWN = '#FFE2B8';
const br = (f: number, i = 0) => ({ headTilt: Math.sin(f / 19 + i) * 3, headY: Math.sin(f / 23 + i) * 2 });
const SHOPF = '#4A5A62', FLOOR = '#5A3A3A', DRIVE = '#9A8A7A', CARC = '#B8BEC8';
const ASK: Row = { t: 'Is she asleep?', time: '11:00 PM' };
const YES: Row = { t: "She's asleep.", me: true, time: '11:01 PM' };
const NIGHTS: Row[] = [ASK, YES, { ...ASK, time: '11:02 PM' }, { ...YES, time: '11:02 PM' }, { ...ASK, time: '10:59 PM' }, { ...YES, time: '11:00 PM' }];

// 1a. hook: "restoring deleted chats" fills to 100% from frame 0
export const Hook: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const k = ramp(f, 0, Math.max(20, len - 12), E.out);
  const cam = push(f, len, B(0, 0, 1150), B(0, -20, 980));
  return (
    <Scene cam={cam} shake={k > 0.97 && f < len ? 2 : 0} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-1600} width={3200} height={3200} fill="#14202A" /><Glow x={0} y={0} r={900} color="#4CC3B0" o={0.25} /></L>
      <L><ChatPhone x={0} y={0} s={1} f={f} mode="restore" k={k} rot={Math.sin(f / 20) * 2} /></L>
      <Stamp text="DELETED MESSAGES" at={2} x={0.5} y={0.08} rot={-5} size={60} />
      <Big text="RESTORED" at={len - 14} y={0.88} size={110} />
    </Scene>
  );
};

// 1b. the repair man calls Mariam: six whole months
export const YusufCall: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(80, -500, 980), B(40, -480, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><RepairShop f={f} /></L>
      <L><Ground y={0} color={SHOPF} lip="#6A7A82" />
        <Puppet look={C.yusuf} pose={{ ...EMO.warm, smile: 0.4, talk: 1, turn: -0.2, eyeX: -0.4, rhx: 40, rhy: -400, ...nod(f, 16, 2, 5), ...br(f) }} x={120} y={-110} s={1.1} frame={f} rim={SCREEN} legs={false} holdR={<Phone x={0} y={-30} s={0.42} f={f} />} />
        <Bench x={0} y={30} w={1100} /><ChatPhone x={-330} y={-420} s={0.2} f={f} mode="restore" k={1} /></L>
      <NameCard name="YUSUF" sub="phone repair" at={4} out={at(pt(1, 0.7))} x={0.5} y={0.1} />
      <Big text="6 MONTHS" at={at(pt(1, 0.78))} y={0.08} size={140} />
    </Scene>
  );
};

// 2. but Mariam only asked for her daughter's photos
export const OnlyPhotos: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -520, 980), B(-160, -520, 800));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.2} wall="#C98F7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={480} y={-10} on={0.6} s={0.9} />
        <Puppet look={C.mariam} pose={{ ...EMO.worried, browUp: 9, open: 0.3, turn: 0.3, eyeX: 0.6, rhx: 40, rhy: -400, ...br(f) }} x={-160} y={40} s={1.12} frame={f} rim={WARM} holdR={<Phone x={0} y={-30} s={0.42} f={f} />} /></L>
      <NameCard name="MARIAM" sub="the wife" at={4} out={at(pt(2, 0.5))} x={0.5} y={0.1} />
      <Tag text="ONLY THE PHOTOS" at={at(pt(2, 0.55))} x={0.5} y={0.12} bg="#FFD27A" />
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
        <defs><radialGradient id="fg25"><stop offset="0" stopColor="#4CC3B0" stopOpacity={0.4} /><stop offset="1" stopColor="#4CC3B0" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-120} r={460 + noise(f / 6, 1) * 30} fill="url(#fg25)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-180} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">قصةٌ من</text>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">نسجِ الخيال</text>
          <path d={`M${-300 * k},50 L${300 * k},50`} stroke="#4CC3B0" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4a. two days earlier: Tariq's phone falls in water
export const Splash: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const sink = ramp(f, 4, 30, E.out);
  const cam = push(f, len, B(0, -420, 900), B(0, -360, 760));
  return (
    <Scene cam={cam} shake={f > 14 && f < 22 ? 5 : 0}>
      <L p={0.4}><Room f={f} night={0.5} wall="#A87A6A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Table x={0} y={0} w={760} top={220} color="#6B3A2A" /><WaterGlass x={0} y={-230} s={0.95} f={f} sink={sink} /></L>
      <Big text="2 DAYS EARLIER" at={2} y={0.07} size={100} />
    </Scene>
  );
};

// 4b. Mariam takes it to the shop herself
export const ToShop: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.6, dir: 1, stride: 60 }), stop = clamp(f / 36);
  const cam = push(f, len, B(-120, -500, 1050), B(-40, -500, 900));
  return (
    <Scene cam={cam}>
      <L p={0.4}><RepairShop f={f} /></L>
      <L><Ground y={0} color={SHOPF} lip="#6A7A82" />
        <Puppet look={C.yusuf} pose={{ ...EMO.warm, turn: -0.5, eyeX: -0.7, ...G.reach, rhx: -150, ...br(f) }} x={420} y={-110} s={1.06} frame={f} rim={SCREEN} legs={false} />
        <Bench x={360} y={30} w={760} />
        <Puppet look={C.mariam} pose={{ ...(stop < 1 ? w.pose : {}), ...EMO.neutral, turn: 0.6, eyeX: 0.8, ...G.reach, ...br(f, 1) }} x={-560 + Math.min(w.dx, 330)} y={40} s={1.12} frame={f} rim={WARM} holdR={<Phone x={0} y={-30} s={0.42} down />} /></L>
      <Tag text="FIX FAST" at={8} x={0.5} y={0.1} bg="#9FE6DA" />
    </Scene>
  );
};

// 5. Tariq: "I don't care about that phone, buy me a new one"
export const TariqShrug: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(120, -480, 960), B(80, -470, 800));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.4} wall="#B07E6E" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={-520} y={-10} on={0.8} s={0.9} /><Sofa x={120} y={0} s={0.85} color="#4A5A7A" />
        <Puppet look={C.tariq} pose={{ ...EMO.warm, smile: 0.5, talk: 1, turn: -0.3, eyeX: -0.5, ...G.dismiss, ...nod(f, 18, 2, 5), ...br(f) }} x={120} y={110} s={1} frame={f} rim={WARM} legs={false} /></L>
      <NameCard name="TARIQ" sub="her husband" at={4} out={at(pt(5, 0.5))} x={0.5} y={0.1} />
      <Tag text="JUST BUY A NEW ONE" at={at(pt(5, 0.55))} x={0.5} y={0.12} bg="#FFD27A" />
    </Scene>
  );
};

// 6. but the first-birthday photos were only on that phone
export const Birthday: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(0, -520, 940), B(0, -540, 760));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Room f={f} night={0.6} wall="#9A7090" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Table x={0} y={0} w={820} top={220} color="#6B3A2A" /><Cake x={-150} y={-226} s={1} f={f} num="1" />
        <Photo x={230} y={-560} s={0.7} rot={6 + Math.sin(f / 22) * 2} id="ph25a"><Baby x={30} y={-20} s={0.9} f={f} /></Photo></L>
      <Big text="1ST BIRTHDAY" at={4} y={0.07} size={110} />
      <Tag text="ONLY ON THAT PHONE" at={at(pt(6, 0.6))} x={0.5} y={0.16} />
    </Scene>
  );
};

// 7. she opens the file in the car, outside the shop
export const InCar: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -620, 1000), B(-60, -640, 820));
  return (
    <Scene cam={cam}>
      <L p={0.5}><Cabin f={f} /></L>
      <L><Dash x={560} y={0} /><Seat x={0} y={0} pos={0.6} f={f} belt={false} onSeat={
        <Puppet look={C.mariam} pose={{ ...EMO.neutral, turn: 0.5, eyeX: 0.4, eyeY: 0.8, rhx: 70, rhy: -380, lhx: 40, lhy: -360, ...br(f) }} x={-40} y={-180} s={1.02} frame={f} rim={SCREEN} legs={false} holdR={<Phone x={0} y={-30} s={0.42} f={f} />} />} /></L>
      <Tag text="OUTSIDE THE SHOP" at={8} x={0.5} y={0.1} />
    </Scene>
  );
};

// 8a. she found the photos...
export const Gallery: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, 0, 1180), B(0, -20, 1020));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Cabin f={f} /></L>
      <L><ChatPhone x={0} y={0} f={f} mode="gallery" k={ramp(f, 0, 24)} rot={Math.sin(f / 22) * 2} /></L>
      <Tag text="THE PHOTOS" at={6} x={0.5} y={0.08} bg="#9FE6DA" />
    </Scene>
  );
};

// 8b. ...and under them a chat with one name: Salma, work
export const ChatName: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const sl = ramp(f, 0, 14, E.out);
  const cam = push(f, len, B(0, -260, 1000), B(0, -300, 760));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><Cabin f={f} /></L>
      <L><g transform={`translate(0,${(1 - sl) * 600})`}><ChatPhone x={0} y={0} f={f} mode="chat" k={0} /></g></L>
      <Stamp text="SALMA, WORK" at={at(pt(8, 0.8))} x={0.5} y={0.1} rot={-6} />
    </Scene>
  );
};

// 9. every night at eleven, Salma asks: is she asleep?
export const Eleven: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tA = at(pt(9, 0.65));
  const cam = push(f, len, B(0, -60, 1100), B(0, -120, 900));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#141838" /><Glow x={0} y={0} r={900} color={NIGHT} o={0.2} /></L>
      <L><ChatPhone x={80} y={40} s={0.92} f={f} mode="chat" rows={[ASK]} k={ramp(f, tA - 6, tA + 6)} buzz={f > tA && f < tA + 14 ? 1 : 0} /><Clock x={-330} y={-560} r={110} h={11} m={ramp(f, 0, len) * 2} /></L>
      <Big text="11:00 PM" at={4} y={0.07} size={120} />
    </Scene>
  );
};

// 10. and he answers: she's asleep (night after night)
export const Answers: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const k = 2 / 6 + ramp(f, 4, len - 4) * (4 / 6);
  const cam = push(f, len, B(0, -40, 1080), B(0, 40, 920));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#141838" /><Glow x={0} y={0} r={900} color={NIGHT} o={0.2} /></L>
      <L><ChatPhone x={0} y={0} f={f} mode="chat" rows={NIGHTS} k={k} /></L>
      <Stamp text="EVERY NIGHT" at={10} x={0.5} y={0.08} rot={-5} />
    </Scene>
  );
};

// 11. and Mariam, at that hour, was asleep right beside him
export const Beside: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-60, -520, 1150), B(-40, -500, 960));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><Bedroom f={f} /></L>
      <L><Ground y={0} color="#2A2440" lip="#3A3456" /><Bed x={0} y={0} s={1} />
        <Puppet look={C.mariam} pose={{ ...EMO.tender, lids: 1, smile: 0.2, ...G.clasp, headY: Math.sin(f / 26) * 2 }} x={20} y={-250} s={0.8} frame={f} rot={-88} legs={false} shadow={false} />
        <Blanket x={0} y={0} f={f} color="#3E5A8A" />
        <Puppet look={C.tariq} pose={{ ...EMO.happy, smile: 0.6, eyeY: 0.7, turn: 0.2, rhx: 40, rhy: -380, ...br(f) }} x={330} y={-70} s={0.95} frame={f} rim={SCREEN} legs={false} holdR={<Phone x={0} y={-30} s={0.42} f={f} />} />
        <Nightstand x={760} y={0} lamp={0} /><Clock x={-560} y={-1100} r={80} h={11} m={1} /></L>
      <Tag text="RIGHT BESIDE HIM" at={at(pt(11, 0.4))} x={0.5} y={0.1} bg="#F7A8C8" />
    </Scene>
  );
};

// 12. she did not cry in the shop: she paid him and thanked him
export const Pays: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const give = ramp(f, 8, 26, E.out);
  const cam = push(f, len, B(0, -500, 1000), B(0, -490, 840));
  return (
    <Scene cam={cam}>
      <L p={0.4}><RepairShop f={f} /></L>
      <L><Ground y={0} color={SHOPF} lip="#6A7A82" />
        <Puppet look={C.yusuf} pose={{ ...EMO.warm, smile: 0.6, turn: -0.5, eyeX: -0.7, ...G.chest, ...nod(f, 30, 2, 6), ...br(f) }} x={360} y={-110} s={1.06} frame={f} rim={SCREEN} legs={false} />
        <Bench x={200} y={30} w={900} lamp={0.6} /><Cash x={-60 + give * 140} y={-350} s={0.8} rot={-8} />
        <Puppet look={C.mariam} pose={{ ...EMO.determined, smile: 0.1, turn: 0.6, eyeX: 0.7, ...G.reach, ...br(f, 1) }} x={-380} y={40} s={1.12} frame={f} rim={WARM} /></L>
      <Tag text="NO TEARS" at={6} x={0.5} y={0.1} />
      <Tag text="THANK YOU" at={at(pt(12, 0.75))} x={0.5} y={0.16} bg="#9FE6DA" />
    </Scene>
  );
};

// 13. at home she bought him the new phone and wrapped it as a gift
export const Wraps: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(pt(13, 0.6)), box = ramp(f, tW - 8, tW + 8, E.out);
  const cam = push(f, len, B(0, -460, 960), B(0, -440, 780));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.7} wall="#8A6A7A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Lamp x={-500} y={-10} on={1} s={0.9} />
        <Puppet look={C.mariam} pose={{ ...EMO.determined, smile: 0.05, eyeY: 0.9, rhx: 50 + Math.sin(f / 4) * 20, rhy: -260, lhx: -60, lhy: -260, ...br(f) }} x={0} y={60} s={1.08} frame={f} rim={WARM} legs={false} />
        <Table x={0} y={0} w={800} top={200} color="#6B3A2A" />
        <g opacity={1 - box}><Phone x={100} y={-260} s={0.6} rot={80} f={30} /></g><g opacity={box}><GiftBox x={60} y={-210} s={0.55 + box * 0.1} f={f} /></g></L>
      <Tag text="AS HE ASKED" at={6} out={tW} x={0.5} y={0.1} />
      <Stamp text="A GIFT" at={tW + 2} x={0.5} y={0.12} rot={-6} color="#B5303A" />
    </Scene>
  );
};

// 14a. Tariq opens it, smiling
export const Opens: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const op = ramp(f, 8, 30, E.out);
  const cam = push(f, len, B(0, -480, 1000), B(40, -470, 820));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.8} wall="#9A7A6A" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Sofa x={0} y={0} s={0.85} color="#4A5A7A" />
        <Puppet look={C.tariq} pose={{ ...EMO.happy, smile: 0.95, eyeY: 0.8, ...G.paper, ...br(f) }} x={0} y={110} s={1} frame={f} rim={op > 0.4 ? SCREEN : WARM} legs={false} />
        <GiftBox x={0} y={-30} s={0.45} open={op} f={f} /></L>
      <Tag text="FOR ME?" at={4} x={0.5} y={0.1} bg="#FFD27A" />
    </Scene>
  );
};

// 14b. the screen lights up with the question he knows well
export const Question: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tQ = at(pt(14, 0.85));
  const cam = push(f, len, B(0, -60, 1100), B(0, -150, 860));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#1A1424" /><Glow x={0} y={0} r={900} color={SCREEN} o={0.22} /></L>
      <L><ChatPhone x={0} y={0} f={f} mode="chat" rows={[ASK]} k={ramp(f, 2, 12)} glow={ramp(f, 0, 10)} /></L>
      <Stamp text="IS SHE ASLEEP?" at={tQ} x={0.5} y={0.08} rot={-5} size={64} />
    </Scene>
  );
};

// 15a. under it, one new reply from Mariam
export const AwakeMsg: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const rows: Row[] = [ASK, YES, { ...ASK, time: 'NOW' }, { t: "No. I'm awake.", mine: true }, { t: 'For 6 months.', mine: true, time: 'MARIAM' }];
  const tM = at(pt(15, 0.35));
  const k = 3 / 5 + ramp(f, tM - 10, at(pt(15, 0.8)), E.out) * (2 / 5);
  const cam = push(f, len, B(0, 0, 1100), B(0, 60, 900));
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#1A1424" /><Glow x={0} y={0} r={900} color="#FFE07A" o={0.18} /></L>
      <L><ChatPhone x={0} y={0} f={f} mode="chat" rows={rows} k={k} /></L>
      <Stamp text="FROM MARIAM" at={tM} x={0.5} y={0.08} rot={-5} color="#8E2638" />
    </Scene>
  );
};

// 15b. Tariq's smile drops
export const TariqShock: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, B(0, -420, 780), B(0, -450, 620));
  return (
    <Scene cam={cam} shake={f < 10 ? 3 : 0} vignette={0.55}>
      <L p={0.4}><Room f={f} night={0.9} wall="#7A6070" /></L>
      <L><Sofa x={0} y={0} s={0.85} color="#4A5A7A" />
        <Puppet look={C.tariq} pose={{ ...EMO.shocked, tremble: 0.6, eyeY: 0.6, ...G.paper, ...br(f) }} x={0} y={110} s={1} frame={f} rim={SCREEN} legs={false} holdL={<Phone x={40} y={-40} s={0.42} f={30} />} /></L>
      <Big text="6 MONTHS" at={6} y={0.07} size={140} />
    </Scene>
  );
};

// 16. he said not one word: the whole chat was in front of him
export const NoWord: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-40, -500, 1100), B(-60, -490, 900));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Room f={f} night={0.9} wall="#7A6070" /></L>
      <L><Ground y={0} color={FLOOR} lip="#7A5050" /><Sofa x={260} y={0} s={0.8} color="#4A5A7A" /><Lamp x={640} y={-10} on={0.7} s={0.9} />
        <Puppet look={C.tariq} pose={{ ...EMO.grieving, eyeY: 0.8, ...G.paper, ...br(f) }} x={260} y={110} s={0.98} frame={f} rim={SCREEN} legs={false} holdL={<Phone x={40} y={-40} s={0.42} f={30} />} />
        <Puppet look={C.mariam} pose={{ ...EMO.determined, smile: 0, turn: 0.5, eyeX: 0.7, ...G.clasp, ...br(f, 2) }} x={-400} y={40} s={1.12} frame={f} rim={WARM} /></L>
      <Tag text="NOT ONE WORD" at={at(pt(16, 0.3))} x={0.5} y={0.1} />
    </Scene>
  );
};

// 17a. she carries her daughter and the photos out
export const Leaves: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const w = walk(f, { cps: 0.55, dir: 1, stride: 60 });
  const cam = push(f, len, B(-140, -480, 1050), B(20, -470, 900));
  return (
    <Scene cam={cam}>
      <L p={0.4}><Driveway f={f} night={0.3} /></L>
      <L><Ground y={0} color={DRIVE} lip="#B8A898" /><Car x={620} y={0} s={1.5} color="#7A5A8A" />
        <Puppet look={C.mariam} pose={{ ...w.pose, ...EMO.determined, smile: 0.15, ...G.belly, ...br(f) }} x={-400 + w.dx} y={40} s={1.12} frame={f} rim={DAWN} holdR={<Baby x={-40} y={-30} s={0.55} f={f} />} />
        <Suitcase x={-560 + w.dx} y={0} s={0.8} /></L>
      <Tag text="HER DAUGHTER" at={6} x={0.5} y={0.1} bg="#F7A8C8" />
    </Scene>
  );
};

// 17b. to her parents' house
export const Parents: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const dx = ramp(f, 4, len, E.inOut) * 1100;
  const cam = push(f, len, B(0, -460, 1100), B(260, -460, 1000));
  return (
    <Scene cam={cam}>
      <L p={0.3}><rect x={-2000} y={-2800} width={4000} height={2800} fill="#2A2A5A" /></L>
      <L p={0.6}><Driveway f={f} night={0.5} /></L>
      <L><Ground y={0} color="#5A5A6A" lip="#7A7A8A" /><Car x={-300 + dx} y={0} s={1.4} color="#7A5A8A" f={f} lights={1} /></L>
      <Tag text="HER PARENTS' HOUSE" at={8} x={0.5} y={0.1} />
    </Scene>
  );
};

// 18a. he deleted his messages carefully...
export const Deleted: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tD = at(pt(18, 0.4)), gone = ramp(f, 4, tD, E.inOut);
  const cam = push(f, len, B(0, -60, 1100), B(0, -80, 920));
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><rect x={-1600} y={-1800} width={3200} height={3600} fill="#14182A" /></L>
      <L><ChatPhone x={0} y={0} f={f} mode="chat" rows={NIGHTS} k={1 - gone} /></L>
      <Stamp text="DELETED" at={tD} x={0.5} y={0.08} rot={-6} color="#8E2638" />
    </Scene>
  );
};

// 18b. ...but what is wiped from a screen stays in memory
export const Memory: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -640, 800)], [len + 4, B(0, -620, 1100), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E1A2E" /><Glow x={0} y={-600} r={1000} color={SCREEN} o={0.3} /></L>
      <L>{[0, 1, 2, 3].map((i) => <ChatPhone key={i} x={-420 + i * 280} y={-640 + Math.sin(f / 18 + i) * 30} s={0.42} f={f} mode="chat" rows={[ASK, YES]} k={1} rot={-8 + i * 5} glow={0.5} />)}</L>
      <Motes n={18} o={0.6} />
      <Big text="IT STAYS" at={at(pt(18, 0.7))} y={0.1} size={140} />
    </Scene>
  );
};

// 19a. that night, Mariam slept in peace (her daughter beside her)
export const Peace: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, B(-120, -560, 1100), B(-180, -540, 900));
  return (
    <Scene cam={cam} vignette={0.45}>
      <L p={0.4}><Bedroom f={f} dawn={0.15} /></L>
      <L><Ground y={0} color="#3A3050" lip="#4A4060" /><Bed x={0} y={0} s={1} />
        <Puppet look={C.mariam} pose={{ ...EMO.tender, lids: 1, smile: 0.6, ...G.clasp, headY: Math.sin(f / 26) * 2 }} x={20} y={-250} s={0.8} frame={f} rot={-88} legs={false} shadow={false} />
        <Blanket x={0} y={0} f={f} color="#7A5A8A" /><Baby x={40} y={-330} s={0.7} f={f} />
        <Nightstand x={760} y={0} lamp={0.4} /></L>
      <Glow x={0} y={-600} r={900} color="#FFC46A" o={0.12} />
      <Tag text="IN PEACE" at={at(pt(19, 0.3))} x={0.5} y={0.1} bg="#FFD27A" />
    </Scene>
  );
};

// 19b. end card: the first time in six months
export const End: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, B(0, -640, 800)], [len, B(0, -600, 1150), E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L p={0.4}><rect x={-1600} y={-2400} width={3200} height={2600} fill="#1E2A2E" /><Glow x={0} y={-600} r={1100} color="#4CC3B0" o={0.35} /></L>
      <L><ChatPhone x={0} y={-620} s={0.7} f={f} mode="off" rot={Math.sin(f / 20) * 2} /></L>
      <Motes n={20} o={0.6} />
      <Stamp text="FIRST TIME IN 6 MONTHS" at={4} x={0.5} y={0.12} rot={-6} color="#1E5A5A" size={58} />
      <Big text="STORY BEYOND" at={40} y={0.82} size={90} color="#FFF4DC" />
    </Scene>
  );
};
