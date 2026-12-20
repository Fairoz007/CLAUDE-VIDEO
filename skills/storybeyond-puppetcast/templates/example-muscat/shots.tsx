// Muscat 1650: the secret letter. One shot per beat; every action lands on a spoken line.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { E, clamp, kfPose, noise, ramp, rnd } from '../engine/core';
import { Shot, cue, ps, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Sea, Sky, Splash } from '../engine/nature';
import { Barrel, Crate, Desk, Ground, OilLamp, Wall, Window, Lantern } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { Cannon, Dhow, Fire, Fort, Galleon, Letter, LN, MC, Powder, Rocks, SeaMap, omani, portu } from './gulfkit';

const GOLD = '#FFE0A0', DUSK = '#FFB98A', NIGHT = '#8FB8FF';

// 1a. an empire of ships
export const Empire: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, { x: -120, y: -380, w: 1900, h: 1070 }, { x: 80, y: -400, w: 1500, h: 845 });
  return (
    <Scene cam={cam}>
      <Sky k="peach" horizon={-180} sun={[520, -520, 70]} />
      <Clouds k="peach" y={-820} n={6} speed={14} />
      <L p={0.25}><Rocks y={-170} h={300} color="#B07A58" seed={3} /></L>
      <L p={0.4}><Sea k="peach" y={-180} rows={5} gap={40} amp={6} /></L>
      <L p={0.6}>{[-700, 650].map((x, i) => <Galleon key={i} x={x + f * 0.8} y={-150} s={0.42} f={f} seed={i * 3} />)}</L>
      <L p={0.85}><Galleon x={-120 + f * 1.4} y={-30} s={0.85} f={f} seed={7} /></L>
      <L p={1.2}><Sea k="peach" y={160} rows={3} gap={90} amp={14} /></L>
      <L p={0.3}>{[0, 1, 2].map((i) => <Gull key={i} x={-300 + i * 160} y={-640 + i * 40} s={0.8} seed={i} />)}</L>
    </Scene>
  );
};

// 1b. two stone forts
export const TwoForts: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = camAt(f, [[0, { x: -200, y: -420, w: 1700, h: 960 }], [len, { x: 120, y: -460, w: 1500, h: 845 }, E.soft]]);
  return (
    <Scene cam={cam}>
      <Sky k="peach" horizon={-120} sun={[0, -480, 60]} />
      <L p={0.3}><Rocks y={-100} h={560} color="#A86B45" seed={8} /></L>
      <L p={0.7}><Fort x={-620} y={-60} s={0.8} f={f} /><Fort x={640} y={-40} s={0.85} f={f + 9} /></L>
      <L><Sea k="peach" y={60} rows={4} gap={60} amp={10} /><Galleon x={-60 + f * 1.2} y={150} s={0.6} f={f} seed={2} /></L>
    </Scene>
  );
};

// 1c. all lost to one secret letter
export const Hook: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tOne = at(cue(1, 'one'));
  const cam = push(f, len, { x: 0, y: -60, w: 1700, h: 960, r: -2 }, { x: 20, y: -40, w: 1250, h: 705, r: 1 });
  return (
    <Scene cam={cam} vignette={0.6}>
      <L p={0.4}><rect x={-2000} y={-1400} width={4000} height={2800} fill="#3A1E28" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-2000,${-1100 + i * 150} C-600,${-1080 + i * 150} 500,${-1130 + i * 150} 2000,${-1100 + i * 150}`} stroke="#4E2A30" strokeWidth={34} fill="none" />)}<Glow x={300} y={-300} r={900} color="#FFB04A" o={0.55} /></L>
      <L><Letter x={-60} y={-20 + Math.sin(f / 12) * 8} rot={-6 + noise(f / 30, 2) * 3} s={1.2} seal={E.back(clamp((f - tOne) / 10))} ink={clamp(f / 40)} /><OilLamp x={470} y={60} s={1.6} /></L>
      <Motes o={0.6} n={20} />
      <Stamp text="SECRET" at={tOne + 4} x={0.68} y={0.3} rot={-10} />
    </Scene>
  );
};

// 2. Muscat, 1507: the map
export const Map1507: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, { x: -300, y: -250, w: 3600, h: 2025 }, { x: 60, y: -330, w: 2400, h: 1350 });
  return (
    <Scene cam={cam} vignette={0.3}>
      <L><SeaMap f={f} pin={E.back(clamp((f - 4) / 12))} /></L>
      <Tag text="Muscat" at={at(cue(2, 'muscat')) + 2} x={0.6} y={0.2} />
      <Big text="1507" at={at(cue(2, '1507')) - 2} x={0.3} y={0.62} />
    </Scene>
  );
};

// 3. Albuquerque arrives and burns the city
export const Burn: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tB = at(cue(3, 'burns'));
  const w = walk(f, { cps: 0.8, dir: 1, stride: 80 });
  const pose = kfPose(f, [[0, { ...w.pose, ...EMO.proud }], [tB - 6, { ...w.pose, ...EMO.determined }], [tB + 2, { ...EMO.determined, ...G.point }, E.back]]);
  const burn = ramp(f, tB - 4, tB + 20);
  const cam = camAt(f, [[0, { x: -200, y: -380, w: 1500, h: 845 }], [len, { x: 60, y: -420, w: 1320, h: 745 }, E.soft]]);
  return (
    <Scene cam={cam} shake={f > tB && f < tB + 12 ? 6 : 0}>
      <Sky k="dusk" horizon={-150} />
      <L p={0.3}><Rocks y={-140} h={500} color="#8A5A48" seed={5} /></L>
      <L p={0.6}>
        <Ground y={-90} color="#C99A6A" lip="#E8C090" />
        {[-560, -330, -90, 160, 400].map((x, i) => <g key={i}><rect x={x - 90} y={-300 - (i % 2) * 40} width={180} height={220 + (i % 2) * 40} fill="#E6CFA5" stroke={LN} strokeWidth={4} /><rect x={x - 90} y={-320 - (i % 2) * 40} width={180} height={26} fill="#C9AE80" stroke={LN} strokeWidth={4} /><rect x={x - 20} y={-170} width={40} height={90} fill="#5A3A2A" stroke={LN} strokeWidth={3} />{burn > 0 && <Fire x={x} y={-300 - (i % 2) * 40} s={burn * (0.7 + rnd(i) * 0.4)} f={f} seed={i} />}</g>)}
      </L>
      <Wash color="#FF7A3A" o={burn * 0.25} mode="soft-light" />
      <L>
        <Ground y={0} color="#B98A5A" lip="#DDB27E" />
        {[0, 1].map((i) => { const wk = walk(f, { cps: 0.8, dir: 1, phase: 0.3 + i * 0.3 }); return <Puppet key={i} look={portu(i)} pose={{ ...wk.pose, ...EMO.determined }} x={-640 + i * 170 + wk.dx} y={20} s={0.82} frame={f} rim={DUSK} />; })}
        <Puppet look={MC.albuq} pose={pose} x={-300 + (f < tB ? w.dx : walk(tB, { cps: 0.8, dir: 1, stride: 80 }).dx)} y={60} s={1.05} frame={f} rim={DUSK} handR={f > tB ? 'point' : 'fist'} />
      </L>
      <NameCard name="ALBUQUERQUE" sub="Portuguese commander" at={at(cue(3, 'albuquerque')) + 2} x={0.72} y={0.12} />
    </Scene>
  );
};

// 4. a hundred years behind two forts
export const Century: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = camAt(f, [[0, { x: 0, y: -420, w: 2300, h: 1295 }], [at(cue(4, 'jalali')) - 4, { x: -420, y: -460, w: 1700, h: 955 }], [at(cue(4, 'mirani')) - 2, { x: 420, y: -460, w: 1700, h: 955 }], [len, { x: 380, y: -460, w: 1600, h: 900 }]]);
  return (
    <Scene cam={cam}>
      <Sky k="noon" horizon={-120} sun={[-600, -800, 60]} />
      <Clouds k="noon" y={-900} n={5} speed={10} />
      <L p={0.3}><Rocks y={-100} h={600} color="#A86B45" seed={11} /></L>
      <L p={0.75}><Fort x={-700} y={-60} s={0.9} f={f} /><Fort x={720} y={-40} s={0.9} f={f + 11} /></L>
      <L>
        <Sea k="noon" y={60} rows={4} gap={60} amp={10} />
        {[0, 1].map((i) => { const wk = walk(f, { cps: 0.7, dir: i ? -1 : 1, stride: 70 }); return <Puppet key={i} look={portu(i + 1)} pose={{ ...wk.pose, ...EMO.neutral }} x={(i ? 420 : -460) + wk.dx * 0.6} y={-150} s={0.4} frame={f} rim={GOLD} />; })}
      </L>
      <Big text="" count={[0, 100, 40]} suffix="+ YEARS" at={at(cue(4, 'stay'))} y={0.06} />
      <Tag text="Al Jalali" at={at(cue(4, 'jalali'))} x={0.3} y={0.62} />
      <Tag text="Al Mirani" at={at(cue(4, 'mirani'))} x={0.7} y={0.62} />
    </Scene>
  );
};

// 5. but the Omanis never forgot
export const Forgot: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, { x: 120, y: -420, w: 1500, h: 845 }, { x: -60, y: -440, w: 1180, h: 665 });
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-150} sun={[700, -420, 70]} />
      <L p={0.3}><Fort x={720} y={-200} s={0.45} f={f} dark={0.2} /></L>
      <L p={0.6}><Rocks y={-60} h={260} color="#9B6440" seed={2} n={6} /></L>
      <L>
        <Ground y={0} color="#B07A50" lip="#D9A070" />
        {[0, 1, 2].map((i) => {
          const stopAt = 30 + i * 6, stop = f > stopAt;
          const wk = walk(Math.min(f, stopAt), { cps: 0.75, dir: 1, phase: i * 0.33, stride: 70 });
          const pose = stop ? { ...EMO.determined, turn: 0.5, eyeX: 0.8, headTilt: -3 + Math.sin(f / 20 + i) * 3, ...(i === 1 ? G.point : {}) } : { ...wk.pose, ...EMO.determined };
          return <Puppet key={i} look={omani(i)} pose={pose} x={-520 + i * 260 + wk.dx} y={30 + i * 10} s={1 - i * 0.06} frame={f} rim={GOLD} handR={i === 1 && stop ? 'point' : 'relaxed'} />;
        })}
      </L>
      <L p={1.25} blur={2}><Rocks y={420} h={260} color="#6E4430" seed={9} n={4} /></L>
    </Scene>
  );
};

// 6. Sultan bin Saif lays siege
export const Sultan: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(cue(6, 'siege'));
  const pose = kfPose(f, [[0, { ...EMO.determined, ...G.hips }], [tS - 4, { ...EMO.determined, ...G.hips }], [tS + 4, { ...EMO.determined, ...G.raise, open: 0.3 }, E.back]]);
  const cam = push(f, len, { x: 0, y: -460, w: 1500, h: 845 }, { x: 60, y: -440, w: 1180, h: 665 });
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-180} sun={[-640, -520, 66]} />
      <L p={0.3}><Fort x={560} y={-150} s={0.55} f={f} /></L>
      <L p={0.6}>{Array.from({ length: 7 }, (_, i) => <Puppet key={i} look={omani(i + 3)} pose={{ ...EMO.determined, headTilt: Math.sin(f / 16 + i) * 3, ...(f > tS + i ? G.raise : {}) }} x={-700 + i * 200} y={-40} s={0.55} frame={f} rim={GOLD} handR={f > tS + i ? 'fist' : 'relaxed'} />)}</L>
      <L>
        <Ground y={0} color="#C49464" lip="#E8B884" />
        <Puppet look={MC.sultan} pose={pose} x={-80} y={60} s={1.1} frame={f} rim={GOLD} handR={f > tS ? 'fist' : 'relaxed'} holdR={f > tS ? <path d="M0,0 L10,-190 Q30,-120 14,0 Z" fill="#DCE3EA" stroke={LN} strokeWidth={3} /> : undefined} />
      </L>
      <NameCard name="SULTAN BIN SAIF" sub="Imam of Oman" at={at(cue(6, 'sultan')) + 2} x={0.72} y={0.14} />
    </Scene>
  );
};

// 7. the walls will not break
export const Walls: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const hits = [8, at(cue(7, 'not')), at(cue(7, 'break'))];
  const shake = hits.some((h) => f > h && f < h + 8) ? 9 : 0;
  const cam = push(f, len, { x: 0, y: -360, w: 1400, h: 790 }, { x: 40, y: -360, w: 1200, h: 675 });
  return (
    <Scene cam={cam} shake={shake}>
      <Sky k="noon" horizon={-60} />
      <L><Fort x={0} y={60} s={1.25} f={f} />
        {hits.map((h, i) => { const k = clamp((f - h + 10) / 10); return k > 0 && k < 1 ? <circle key={i} cx={-900 + k * (700 + i * 200)} cy={-500 + i * 60} r={44} fill="#2A2A34" stroke={LN} strokeWidth={4} /> : null; })}
        {hits.map((h, i) => <Splash key={i} x={-200 + i * 200} y={-460 + i * 60} at={h} s={0.5} color="#E6D2B0" />)}
      </L>
      <L p={1.15}>{[0, 1, 2].map((i) => <Puppet key={i} look={omani(i + 1)} pose={{ ...(shake ? EMO.shocked : EMO.worried), ...G.brace, turn: 0.6, eyeX: 0.9, headTilt: Math.sin(f / 10 + i) * 3, lean: shake ? -6 : 0 }} x={-640 + i * 230} y={380} s={0.95} frame={f} rim={GOLD} />)}</L>
    </Scene>
  );
};

// 8. here the strange story begins (dark card)
export const Strange: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const k = clamp(f / 12);
  const s = 1 + (f / len) * 0.06;
  return (
    <AbsoluteFill style={{ background: '#0B0710' }}>
      <svg viewBox="-960 -540 1920 1080" style={{ width: '100%', height: '100%' }}>
        <defs><radialGradient id="cg"><stop offset="0" stopColor="#FFB04A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFB04A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-20} r={520 + noise(f / 6, 1) * 30} fill="url(#cg)" />
        <g transform={`scale(${s})`} opacity={k}>
          <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={ARAB} fontWeight={900} fontSize={120} fill="#FFF4DC">هنا تبدأ الحكاية الغريبة</text>
          <path d={`M${-320 * k},40 L${320 * k},40`} stroke="#E8B84A" strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// the fort's storehouse
const Store: React.FC<{ night?: boolean }> = ({ night }) => (
  <>
    <L p={0.7}>
      <Wall color={night ? '#3A3050' : '#B07A50'} stripe={night ? '#463A60' : '#C08A5E'} floorY={20} wain="#5A3A2A" />
      <Window x={420} y={-580} w={240} h={300}><rect x={-200} y={-260} width={400} height={520} fill={night ? '#1B2A55' : '#9BDCE4'} />{night && <circle cx={40} cy={-40} r={30} fill="#EAF3FF" />}</Window>
      {[-700, -520].map((x, i) => <g key={i}><Barrel x={x} y={0} s={1} /><Barrel x={x + 90} y={-190} s={0.9} /></g>)}
      <Crate x={-320} y={0} s={1} /><Crate x={600} y={0} s={0.9} />
      <Lantern x={-120} y={-760} s={1} />
    </L>
    <L><Ground y={0} color={night ? '#4A3A48' : '#8A5A3A'} lip={night ? '#5A4A5A' : '#A87048'} /></L>
  </>
);

// 9. the captain wanted the daughter of the storekeeper
export const Captain: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(cue(9, 'wanted')), tI = at(cue(9, 'indian'));
  const cw = walk(Math.min(f, tW), { cps: 0.6, dir: 1, stride: 60 });
  const cam = camAt(f, [[0, { x: -200, y: -420, w: 1600, h: 900 }], [tI, { x: 100, y: -430, w: 1500, h: 845 }], [len, { x: 160, y: -440, w: 1300, h: 730 }, E.soft]]);
  return (
    <Scene cam={cam}>
      <Store />
      <L>
        <Puppet look={MC.captain} pose={f < tW ? { ...cw.pose, ...EMO.proud } : { ...EMO.proud, ...G.hips, turn: 0.4, eyeX: 0.8, smile: 0.4, headTilt: Math.sin(f / 18) * 3 }} x={-420 + cw.dx} y={60} s={1.05} frame={f} rim={GOLD} />
        <Puppet look={MC.daughter} pose={{ ...EMO.worried, turn: -0.4, eyeX: -0.6, ...G.clasp, headTilt: Math.sin(f / 15) * 2 }} x={540} y={10} s={0.88} frame={f} rim={GOLD} />
        <Puppet look={MC.narottam} pose={kfPose(f, [[0, { ...EMO.neutral, ...G.paper }], [tI - 4, { ...EMO.worried, ...G.protect, turn: -0.3, eyeX: -0.7 }, E.back]])} x={330} y={50} s={1} frame={f} rim={GOLD} holdL={f < tI - 4 ? <rect x={-30} y={-50} width={70} height={90} rx={4} fill="#F3E2BC" stroke={LN} strokeWidth={3} /> : undefined} />
      </L>
      <Tag text="the fort's storehouse" at={10} x={0.5} y={0.1} />
    </Scene>
  );
};

// 10. his name: Narottam
export const Name: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, { x: 80, y: -380, w: 1050, h: 590 }, { x: 60, y: -390, w: 900, h: 505 });
  return (
    <Scene cam={cam}>
      <Store />
      <L><Puppet look={MC.narottam} pose={{ ...EMO.worried, headTilt: Math.sin(f / 14) * 3, eyeX: Math.sin(f / 20) * 0.5, ...G.clasp }} x={60} y={60} s={1.05} frame={f} rim={GOLD} /></L>
      <NameCard name="NAROTTAM" sub="keeper of the fort's stores" at={at(cue(10, 'narottam')) - 3} x={0.72} y={0.16} />
    </Scene>
  );
};

// 11-14. "Your daughter is mine." "Give me time." "How long?" "One night."
export const Talk: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const l11 = at(ps(11)), l12 = at(ps(12)), l13 = at(ps(13)), l14 = at(ps(14));
  const sp = (a: number, b: number) => (f >= a && f < b ? 1 : 0);
  const cam = camAt(f, [[0, { x: -140, y: -420, w: 1100, h: 620 }], [l12 - 2, { x: -120, y: -420, w: 1060, h: 600 }], [l12 + 8, { x: 140, y: -420, w: 1060, h: 600 }], [l13, { x: 130, y: -420, w: 1100, h: 620 }], [l13 + 8, { x: -100, y: -420, w: 1100, h: 620 }], [l14 + 2, { x: -60, y: -420, w: 1200, h: 675 }], [len, { x: 140, y: -430, w: 1000, h: 560 }]]);
  const cap = kfPose(f, [[0, { ...EMO.proud, ...G.point, turn: 0.4, eyeX: 0.8 }], [l12, { ...EMO.proud, ...G.hips, turn: 0.4, eyeX: 0.8 }], [l13, { ...EMO.determined, ...G.dismiss, turn: 0.4 }], [l14 + 4, { ...EMO.proud, ...G.hips, turn: 0.4, smile: 0.5 }]]);
  const nar = kfPose(f, [[0, { ...EMO.scared, ...G.protect, turn: -0.4, eyeX: -0.8 }], [l12, { ...EMO.worried, ...G.clasp, turn: -0.4, eyeX: -0.8 }], [l14, { ...EMO.determined, ...G.pointUp, turn: -0.4, eyeX: -0.8 }, E.back]]);
  return (
    <Scene cam={cam}>
      <Store />
      <L>
        <Puppet look={MC.captain} pose={{ ...cap, talk: sp(l11 - 2, l12 - 4) + sp(l13 - 2, l14 - 6) }} x={-300} y={60} s={1.05} frame={f} rim={GOLD} handR={f < l12 ? 'point' : 'relaxed'} />
        <Puppet look={MC.narottam} pose={{ ...nar, talk: sp(l12 - 2, l13 - 4) + sp(l14 - 2, l14 + 36) }} x={300} y={60} s={1} frame={f} rim={GOLD} handR={f > l14 ? 'point' : 'relaxed'} />
      </L>
    </Scene>
  );
};

// 15a. that night he writes a secret letter to the Imam
export const Writes: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, { x: 0, y: -380, w: 1300, h: 730 }, { x: 60, y: -360, w: 1000, h: 560 });
  const pose = { ...EMO.determined, lhx: 120, lhy: -230 + Math.sin(f / 4) * 6, rhx: 150 + Math.sin(f / 5) * 20, rhy: -236, turn: 0.4, eyeX: 0.6, eyeY: 0.6, headTilt: 6 };
  return (
    <Scene cam={cam} vignette={0.6}>
      <Store night />
      <L>
        <Puppet look={MC.narottam} pose={pose} x={-120} y={60} s={1.05} frame={f} rim={NIGHT} />
        <Desk x={180} y={0} w={460} />
        <g transform="translate(190,-260) scale(0.36) rotate(-80)"><Letter x={0} y={0} ink={clamp(f / (len * 0.8))} seal={0} /></g>
        <OilLamp x={360} y={-240} s={1.3} />
      </L>
      <Glow x={340} y={-320} r={520} color="#FFB04A" o={0.55 + noise(f / 5, 3) * 0.08} />
      <Wash color="#1B2A55" o={0.35} />
    </Scene>
  );
};

// 15b. and spoils the gunpowder
export const Spoil: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(cue(15, 'spoils'));
  const pour = ramp(f, tS - 4, tS + 14);
  const cam = push(f, len, { x: 120, y: -380, w: 1300, h: 730 }, { x: 160, y: -360, w: 1050, h: 590 });
  const pose = kfPose(f, [[0, { ...EMO.worried, ...G.paper, turn: 0.4 }], [tS - 4, { ...EMO.determined, lhx: 60, lhy: -380, rhx: 170, rhy: -400, turn: 0.4, eyeX: 0.7, eyeY: 0.6 }, E.back]]);
  return (
    <Scene cam={cam} vignette={0.6}>
      <Store night />
      <L>
        {[260, 470].map((x, i) => <Powder key={i} x={x} y={0} s={1.1} wet={clamp((pour - 0.5 - i * 0.2) * 2)} />)}
        <Puppet look={MC.narottam} pose={pose} x={0} y={60} s={1.05} frame={f} rim={NIGHT} />
        {pour > 0 && <g transform={`translate(140,-420) rotate(${-pour * 60})`}><path d="M-50,-60 L50,-60 L40,60 L-40,60 Z" fill="#8A6A4A" stroke={LN} strokeWidth={4} /></g>}
        {pour > 0.2 && Array.from({ length: 10 }, (_, i) => { const k = (f * 0.07 + i * 0.1) % 1; return <circle key={i} cx={210 + k * 90} cy={-420 + k * 220} r={12 - k * 4} fill="#8EC8F0" opacity={0.85} />; })}
      </L>
      <Glow x={-300} y={-500} r={420} color="#FFB04A" o={0.35} />
      <Wash color="#1B2A55" o={0.35} />
    </Scene>
  );
};

// 16. January 1650: the Omani army comes at dawn
export const Jan: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, { x: -160, y: -400, w: 1700, h: 955 }, { x: 60, y: -400, w: 1400, h: 790 });
  return (
    <Scene cam={cam}>
      <Sky k="dawn" horizon={-140} sun={[-700, -300, 70]} />
      <L p={0.3}><Rocks y={-120} h={520} color="#9A6A5A" seed={13} /></L>
      <L p={0.6}><Fort x={540} y={-80} s={0.75} f={f} /></L>
      <L>
        <Sea k="dawn" y={40} rows={4} gap={60} amp={10} />
        {[0, 1, 2].map((i) => <Dhow key={i} x={-900 + i * 330 + f * 2.4} y={140 + (i % 2) * 70} s={0.55} f={f} seed={i} />)}
      </L>
      <Big text="1650" sub="January" at={at(cue(16, 'january')) - 2} x={0.25} y={0.08} />
    </Scene>
  );
};

// 17. the Omanis attack; the cannons stay silent
export const Attack: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tSil = at(cue(17, 'silent')), tC = at(cue(17, 'cannons'));
  const cam = camAt(f, [[0, { x: -260, y: -380, w: 1500, h: 845 }], [tC - 4, { x: -80, y: -380, w: 1500, h: 845 }], [len, { x: 300, y: -360, w: 1100, h: 620 }, E.soft]]);
  const fizz = clamp((f - tC) / 30);
  return (
    <Scene cam={cam}>
      <Sky k="morning" horizon={-160} />
      <L p={0.4}><Fort x={200} y={-60} s={0.9} f={f} /></L>
      <L>
        <Ground y={0} color="#B98A5A" lip="#DDB27E" />
        {Array.from({ length: 5 }, (_, i) => { const r = run(f, { cps: 1.5, dir: 1, phase: i * 0.2 }); return <Puppet key={i} look={omani(i + 2)} pose={{ ...r.pose, ...EMO.determined, ...(i % 2 ? { rhx: 110, rhy: -470 } : {}) }} x={-1200 + i * 150 + f * 7} y={40 + (i % 2) * 30} s={0.8} frame={f} rim={GOLD} />; })}
        <Cannon x={520} y={-40} s={0.9} dir={-1} />
        <Puppet look={portu(2)} pose={{ ...EMO.shocked, rhx: -80, rhy: -260, turn: -0.4, eyeX: -0.8, sweat: f > tC ? 1 : 0, headTilt: Math.sin(f / 8) * 3 }} x={760} y={40} s={0.85} frame={f} rim={GOLD} />
        {fizz > 0 && fizz < 1 && <circle cx={340 - fizz * 30} cy={-80 - fizz * 120} r={20 + fizz * 60} fill="#B9B4C4" opacity={0.6 * (1 - fizz)} />}
      </L>
      <Stamp text="SILENT" at={tSil + 2} x={0.7} y={0.22} rot={-8} />
    </Scene>
  );
};

// 18. Muscat is free: the red flag goes up
export const Free: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const up = ramp(f, 0, len - 6);
  const cam = push(f, len, { x: 120, y: -420, w: 1600, h: 900 }, { x: 160, y: -470, w: 1350, h: 760 });
  return (
    <Scene cam={cam}>
      <Sky k="morning" horizon={-60} sun={[-500, -700, 60]} />
      <L p={0.8}><Fort x={0} y={60} s={1.1} f={f} flag="om" flagUp={up} /></L>
      <L>{Array.from({ length: 6 }, (_, i) => <Puppet key={i} look={omani(i)} pose={{ ...EMO.happy, ...G.cheer, headY: Math.abs(Math.sin(f / 6 + i)) * -8 }} x={-560 + i * 200} y={200} s={0.72} frame={f} rim={GOLD} />)}</L>
      <Big text="FREE" at={at(cue(18, 'free')) - 2} x={0.25} y={0.1} color="#FFF4DC" />
    </Scene>
  );
};

// 19a. 48 years later, Omani ships chase the Portuguese
export const Chase: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, { x: 0, y: -300, w: 1800, h: 1010 }, { x: 200, y: -300, w: 1500, h: 845 });
  return (
    <Scene cam={cam}>
      <Sky k="noon" horizon={-200} />
      <Clouds k="noon" y={-800} n={5} speed={16} />
      <L p={0.5}><Sea k="noon" y={-200} rows={5} gap={40} amp={6} /><Galleon x={500 + f * 3} y={-160} s={0.5} f={f} seed={4} /></L>
      <L>{[0, 1, 2].map((i) => <Dhow key={i} x={-700 + i * 260 + f * 4.2} y={60 + i * 50} s={0.75 - i * 0.08} f={f} seed={i + 4} />)}<Sea k="noon" y={150} rows={3} gap={80} amp={14} /></L>
      <Big text="" count={[0, 48, 24]} suffix=" YEARS LATER" at={at(cue(19, '48')) - 2} y={0.06} size={130} />
    </Scene>
  );
};

// 19b. all the way to Mombasa
export const Mombasa: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tM = at(cue(19, 'mombasa'));
  const cam = push(f, len, { x: -200, y: -60, w: 3000, h: 1690 }, { x: -260, y: 40, w: 2400, h: 1350 });
  return (
    <Scene cam={cam} vignette={0.3}>
      <L><SeaMap f={f} route={clamp(f / (tM + 4))} mombasa={E.back(clamp((f - tM) / 10))} /></L>
      <Tag text="Mombasa" at={tM + 2} x={0.27} y={0.72} />
      <Tag text="Muscat" at={2} x={0.64} y={0.16} />
    </Scene>
  );
};

// 20. it all began with one secret letter
export const End: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tOne = at(cue(20, 'one'));
  const cam = camAt(f, [[0, { x: 80, y: -380, w: 1100, h: 620 }], [len, { x: 0, y: -400, w: 1700, h: 955 }, E.soft]]);
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-120} sun={[0, -360, 80]} />
      <L p={0.3}><Rocks y={-90} h={420} color="#A06848" seed={17} /></L>
      <L p={0.6}><Fort x={-560} y={-40} s={0.6} f={f} flag="om" /><Fort x={600} y={-30} s={0.6} f={f + 7} flag="om" /><Sea k="gold" y={40} rows={3} gap={60} amp={8} /></L>
      <L>
        <Ground y={0} color="#B98A5A" lip="#E8C090" />
        <Puppet look={MC.narottam} pose={{ ...EMO.tender, ...G.paper, headTilt: Math.sin(f / 18) * 3, eyeY: 0.5 }} x={0} y={60} s={1} frame={f} rim={GOLD} holdL={<g transform="translate(40,-30) scale(0.22)"><Letter x={0} y={0} seal={1} /></g>} />
      </L>
      <Stamp text="ONE LETTER" at={tOne + 2} x={0.5} y={0.14} rot={-6} />
    </Scene>
  );
};
