// DR. SHEIKH, 30-second sample. Every action sits on a spoken word: cue(part, 'word').
import React from 'react';
import { E, P, clamp, kf, kfPose, lerp, mix, noise, pop, ramp, rnd } from '../engine/core';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { Glow, Grad, L, Scene, Wash, useStage } from '../engine/stage';
import { Lightning, Motes } from '../engine/nature';
import { Big, Tag } from '../engine/text';
import { Shot, cue, ps, useShot } from '../engine/time';
import { camAt, push } from './common';
import { DR, STR, najmaran } from './drcast';
import { BigHand, Cords, Dune, LN, MOOD, Mud, Najmara, Needle, Sand, Shears, SkyPole, TentSky } from './drkit';

const sky = { color: STR.sky, top: 2600 }, gold = { color: STR.gold, top: 2600, w: 4.4 };
/** an explosion of loose thread ends at a point */
const Burst: React.FC<{ x: number; y: number; k: number; c?: string; s?: number }> = ({ x, y, k, c = '#FFF3C4', s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={1 - k} stroke={c} strokeWidth={9} strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283, r0 = 30 + k * 160, r1 = 60 + k * (240 + rnd(i) * 160); return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * r1},${Math.sin(a) * r1}`} />; })}</g>;

// 1a "The sky is not falling." The city under its tent sky; one panel already coming down.
export const SkyDown: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.night;
  const cam = push(f, len, { x: 40, y: -520, w: 1420, h: 1130 }, { x: 90, y: -560, w: 1180, h: 950 });
  const sag = 0.55 + 0.45 * ramp(f, 0, at(cue(1, 'falling')) + 10, E.in);
  return <Scene cam={cam} shake={kf(f, [[0, 4], [at(cue(1, 'falling')), 16], [len, 7]])}>
    <TentSky m={m} f={f} sag={sag} sagX={330} sagY={500} />
    <L p={0.3}><Najmara y={-60} s={0.42} c={m.far} f={f} seed={3} gap={190} /></L>
    <L p={0.45}><SkyPole x={-230} w={62} f={f} glow={0.5} /></L>
    <L p={0.5}><Cords f={f} n={40} y={-130} w={2300} o={0.65} snap={0.16 + 0.2 * ramp(f, 0, len, E.lin)} ax={0} /></L>
    <L p={0.6}><Najmara y={0} s={0.62} c={m.mud} f={f} seed={8} /></L>
    <L p={1}><Dune y={90} c={m.sand} amp={30} rim={m.rim} />
      {[0, 1, 2].map((i) => <Puppet key={i} look={najmaran(i + 2)} pose={{ ...EMO.scared, eyeY: -1, headTilt: -12, ...(i === 1 ? G.point : G.brace), turn: 0.2 }} x={-460 + i * 130 + (i === 2 ? 640 : 0)} y={140} s={0.62} frame={f + i * 20} rim={m.rim} strings={{ ...sky, top: 3400 }} />)}
    </L>
    <Sand f={f} color="#FFD9A0" />
  </Scene>;
};

// 1b "Someone is taking it down." Black shears close on a sky cord.
export const Cutting: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.violet;
  const c = at(cue(1, 'taking')) + 7, open = f < c ? kf(f, [[0, 0.75], [c - 9, 1.15], [c, 0.02, E.in]]) : kf(f, [[c, 0.02], [len, 0.4]]);
  const k = clamp((f - c) / 14), g = 0.62 * E.out(clamp((f - c) / 40));
  const cam = push(f, len, { x: 0, y: -380, w: 1180, h: 900 }, { x: 40, y: -390, w: 1010, h: 770 });
  const X = 190;
  return <Scene cam={cam} shake={f >= c ? 22 * (1 - clamp((f - c) / 16)) : 2}>
    <TentSky m={m} f={f} horizon={700} ay={-1500} n={9} />
    <L p={0.4}><Cords f={f} n={26} y={1400} w={2600} top={-2600} o={0.4} color={m.seam} sw={5} /></L>
    <L>
      <Glow x={X} y={-380} r={460} color="#FFD27A" o={0.3 + 0.5 * (f >= c ? 1 - k : 0)} />
      {[[-9, '#C9873A'], [9, '#F6D896'], [0, '#F0BC4A']].map(([o, col], i) => <g key={i} fill="none" strokeLinecap="round">
        {[LN, col as string].map((q, j) => <g key={j} stroke={q} strokeWidth={j ? 17 : 27}>
          <path d={f < c ? `M${X + (o as number) + Math.sin(f / 3) * 2},-2400 L${X + (o as number) + Math.sin(f / 2.4) * 3},-380` : `M${X + (o as number)},-2400 Q${X + 50 * g},${-1000 - 160 * g} ${X + (o as number) * 3 + 80 * g + Math.sin(f / 3) * 14 * (1 - g)},${-392 - 260 * g}`} />
          <path d={f < c ? `M${X + (o as number) + Math.sin(f / 2.4) * 3},-380 L${X + (o as number)},900` : `M${X + (o as number) * 3 - 70 * g + Math.sin(f / 4) * 18 * (1 - g)},${-368 + 420 * g} Q${X - 60 * g},${200 + 300 * g} ${X + (o as number)},1200`} />
        </g>)}
      </g>)}
      <Burst x={X} y={-380} k={(f - c) / 16} s={1.3} />
      <Shears x={-120} y={-380 + Math.sin(f / 12) * 6} s={1.12} rot={0} open={open} />
      <BigHand x={-440} y={-255} dir={-14} s={3.3} sleeve={DR.tentmaker.top!} trim={DR.tentmaker.trim!} kind="fist" string={STR.tent} f={f} />
    </L>
    <Sand f={f} n={36} color="#F7C9FF" speed={0.6} />
  </Scene>;
};

// 2a "In the desert city of Najmara": the street alive, every puppet on its strings.
export const Street: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.gold;
  const w1 = walk(f, { cps: 0.9, stride: 80 }), w2 = walk(f, { cps: 0.8, stride: 72, dir: -1 });
  const cam = camAt(f, [[0, { x: -150, y: -330, w: 1120, h: 820 }], [len, { x: 130, y: -350, w: 1020, h: 760 }, E.lin]]);
  return <Scene cam={cam}>
    <TentSky m={m} f={f} ay={-1500} />
    <L p={0.35}><Najmara y={-90} s={0.5} c={m.far} f={f} seed={5} /></L>
    <L p={0.5}><Cords f={f} n={34} y={-160} w={2500} o={0.55} color="#FFF6DC" /></L>
    <L p={0.75}><Najmara y={-20} s={0.95} c={m.mud} f={f} seed={21} gap={250} /></L>
    <L><Dune y={20} c={m.sand} amp={8} rim={m.rim} />
      <Puppet look={najmaran(3)} pose={{ ...EMO.happy, ...w2.pose }} x={560 + w2.dx} y={30} s={0.94} frame={f} rim={m.rim} strings={sky} />
      <Puppet look={najmaran(4)} pose={{ ...EMO.warm, talk: 0.8, turn: 0.5, ...G.reach, rhy: -330 + Math.sin(f / 7) * 40 }} x={-160} y={60} frame={f + 9} rim={m.rim} strings={sky} handR="open" />
      <Puppet look={najmaran(7)} pose={{ ...EMO.happy, turn: -0.5, ...G.clasp, headTilt: Math.sin(f / 9) * 5 }} x={80} y={66} frame={f + 30} rim={m.rim} strings={sky} />
      <Puppet look={najmaran(0)} pose={{ ...EMO.neutral, ...w1.pose }} x={-820 + w1.dx} y={120} s={1.06} frame={f} rim={m.rim} strings={sky} />
      <Puppet look={DR.layan} pose={{ ...EMO.happy, ...run(f, { cps: 1.5, stride: 110 }).pose }} x={-420 + f * 7} y={190} s={1.04} frame={f} rim={m.rim} />
    </L>
    <Motes n={20} />
    <Tag text="The last city" at={at(cue(2, 'najmara')) - 1} x={0.5} y={0.12} bg="#1B2360" color="#FFD34E" size={84} />
  </Scene>;
};

// 2b "every living soul hangs by a thread": up the strings, from a wrist to the sky.
export const Thread: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.gold;
  const h = at(cue(2, 'hangs'));
  const cam = camAt(f, [[0, { x: 60, y: -390, w: 620, h: 450 }], [h, { x: 60, y: -430, w: 680, h: 500 }], [len + 8, { x: 40, y: -900, w: 1500, h: 1100 }, E.inOut]]);
  const lift = Math.sin(clamp((f - h + 6) / 16) * Math.PI);
  return <Scene cam={cam}>
    <TentSky m={m} f={f} ay={-1700} />
    <L p={0.4}><Najmara y={-60} s={0.62} c={m.far} f={f} seed={12} /></L>
    <L p={0.7}><Cords f={f} n={44} y={-180} w={2600} o={0.7} color="#FFF6DC" top={-3000} sw={3} /></L>
    <L><Dune y={20} c={m.sand} amp={8} rim={m.rim} />
      {[-560, 640, -940].map((x, i) => <Puppet key={x} look={najmaran(i + 8)} pose={{ ...EMO.warm, ...(i % 2 ? G.clasp : G.chest), eyeY: -0.6 }} x={x} y={20} frame={f + i * 22} s={0.95} rim={m.rim} strings={sky} />)}
      <Puppet look={najmaran(2)} pose={{ ...EMO.warm, browUp: 7, eyeX: 0.7, eyeY: -0.5, turn: 0.35, lhx: -70, lhy: -230, rhx: 128, rhy: -404 - lift * 66, headTilt: -5 - lift * 5 }} x={0} y={30} frame={f} rim={m.rim} strings={{ ...sky, w: 4.6 }} handR="open" />
    </L>
    <Motes n={24} />
  </Scene>;
};

// 3 "Tonight, the threads are snapping."
export const Snap: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.ember;
  const s = at(cue(3, 'snapping')), a = at(cue(3, 'threads')) - 2;
  const c1 = clamp((f - a) / 18), c2 = clamp((f - s) / 18), c3 = clamp((f - s - 7) / 18);
  const pose = kfPose(f, [[0, { ...EMO.worried, eyeY: -0.9, lhx: -96, lhy: -330, rhx: 96, rhy: -330 }], [a, { ...EMO.shocked, lhx: -110, lhy: -400 }], [a + 7, { lhx: -84, lhy: -170, headTilt: -8 }], [s, { ...EMO.scared, rhx: 120, rhy: -430 }], [s + 7, { rhx: 86, rhy: -165, lean: -7, headTilt: 9 }]], E.out);
  const cam = camAt(f, [[0, { x: 0, y: -430, w: 760, h: 620 }], [len, { x: 0, y: -390, w: 650, h: 520 }]]);
  return <Scene cam={cam} shake={f > a ? 9 : 2}>
    <TentSky m={m} f={f} sag={0.6} sagX={-330} />
    <L p={0.4}><Najmara y={-70} s={0.58} c={m.far} f={f} seed={31} /></L>
    <L p={0.7}><Cords f={f} n={40} y={-140} w={2400} o={0.8} color="#FFE3B0" snap={0.15 + 0.6 * ramp(f, 0, len, E.lin)} sw={3.4} /></L>
    <L><Dune y={20} c={m.sand} amp={8} rim={m.rim} />
      <Puppet look={najmaran(5)} pose={{ ...EMO.scared, ...G.protect, turn: -0.4, eyeY: -1 }} x={400} y={0} s={0.9} frame={f} rim={m.rim} strings={{ ...sky, cut: { l: c3 } }} />
      <Puppet look={najmaran(6)} pose={{ ...EMO.scared, ...G.face, turn: 0.4 }} x={-410} y={0} s={0.9} frame={f + 12} rim={m.rim} strings={{ ...sky, cut: { r: c2, sr: c3 } }} />
      <Puppet look={najmaran(2)} pose={pose} x={0} y={30} frame={f} rim={m.rim} strings={{ ...sky, w: 5, cut: { l: c1, r: c2, sl: c3 } }} handL="open" handR="open" />
      <Burst x={-96} y={-560} k={(f - a) / 13} s={0.7} /><Burst x={110} y={-600} k={(f - s) / 13} s={0.8} />
    </L>
    <Sand f={f} n={70} color="#FFC07A" speed={1.6} />
  </Scene>;
};

// 4 "And whoever falls, turns to wood."
export const Wood: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.teal;
  const fa = at(cue(4, 'falls')), w = at(cue(4, 'turns')), wood = ramp(f, w - 2, at(cue(4, 'wood')) + 5, E.soft), hold = Math.min(f, w + 8);
  const drop = E.in(clamp((f - fa + 5) / 9));
  const pose: P = { ...EMO.shocked, tremble: 0.6 * (1 - wood), blink: 0, hipY: drop * 92, lfx: -64, rfx: 58, lhx: lerp(-90, -64, drop), lhy: lerp(-380, -236, drop), rhx: lerp(90, 120, drop), rhy: lerp(-420, -330, drop), lean: drop * 5, headTilt: drop * 9, eyeY: -0.8 };
  const r = run(f, { cps: 1.7, stride: 120, dir: -1 }), x = Math.max(215, 620 - f * 13), stop = x <= 215;
  const cam = push(f, len, { x: 60, y: -290, w: 860, h: 660 }, { x: 50, y: -330, w: 640, h: 500 });
  return <Scene cam={cam} shake={f > fa && f < fa + 14 ? 13 : 1.5}>
    <TentSky m={m} f={f} sag={0.75} sagX={360} />
    <L p={0.4}><Najmara y={-70} s={0.58} c={m.far} f={f} seed={41} /></L>
    <L p={0.7}><Cords f={f} n={26} y={-140} w={2400} o={0.5} color={m.seam} snap={0.7} /></L>
    <L><Dune y={20} c={m.sand} amp={8} rim={m.rim} />
      {[-430, -640, 520].map((q, i) => <Puppet key={q} look={najmaran(i + 9)} pose={{ ...EMO.worried, tremble: 0, blink: 0, ...[G.brace, G.pointUp, G.face][i], lean: i * 4 - 4 }} x={q} y={-10} s={0.84} frame={3} wood={1} rim={m.rim} />)}
      <Glow x={0} y={-250} r={360} color="#FFB45A" o={0.5 * Math.sin(wood * Math.PI)} />
      <Puppet look={najmaran(2)} pose={pose} x={-30} y={40} frame={hold} rim={m.rim} wood={wood} strings={{ ...sky, w: 5, cut: { l: 1, r: 1, sl: 1, sr: 1, head: clamp((f - fa + 8) / 12) } }} handL="open" handR="open" />
      <Puppet look={DR.layan} pose={stop ? { ...EMO.worried, tear: 0.7, turn: -0.75, lhx: -126, lhy: -262 + Math.sin(f / 6) * 10, rhx: -80, rhy: -240, lean: -9 } : { ...EMO.scared, ...r.pose }} x={x} y={66} frame={f} rim={m.rim} handL="open" />
    </L>
    <Sand f={f} n={40} color="#C9FFE9" />
  </Scene>;
};

// 5 "One man can tie them back." Two broken ends, a gold thread, a knot.
export const Tie: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t = at(cue(5, 'tie')), k = ramp(f, 4, t + 6, E.inOut), pull = ramp(f, t + 4, t + 16, E.out);
  const cam = push(f, len, { x: 0, y: -380, w: 1000, h: 760 }, { x: 0, y: -390, w: 820, h: 620 });
  const nx = lerp(330, -40, k) + pull * 300, ny = lerp(-560, -300, k) - pull * 210 + Math.sin(k * Math.PI * 2) * 60;
  return <Scene cam={cam} vignette={0.6}>
    <Grad x={0} y={0} w={1920} h={1080} stops={[[0, '#2A1658'], [0.6, '#5B2A6E'], [1, '#C5562E']]} />
    <L p={0.3}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1100 + i * 200},900 Q${-900 + i * 170 + Math.sin(f / 20 + i) * 20},-300 ${-300 + i * 50},-1800`} stroke="#F0BC4A" strokeWidth={4} opacity={0.28} fill="none" />)}</L>
    <L>
      <Glow x={0} y={-370} r={520} color="#FFC84A" o={0.45 + pull * 0.4 + Math.sin(f / 5) * 0.05} />
      {/* the two broken ends come together */}
      {[LN, '#F7EBD0'].map((q, j) => <g key={j} stroke={q} strokeWidth={j ? 20 : 32} fill="none" strokeLinecap="round"><path d={`M-40,-1400 Q${-60 + Math.sin(f / 8) * 10},-800 ${lerp(-60, 0, k)},${lerp(-520, -388, k)}`} /><path d={`M40,700 Q${50 + Math.sin(f / 9) * 10},100 ${lerp(70, 0, k)},${lerp(-190, -352, k)}`} /></g>)}
      {/* the gold thread winds round them */}
      {[0, 1, 2, 3, 4].map((i) => { const u = clamp(k * 5 - i); return u > 0 && <g key={i}><path d={`M${-30},${-338 - i * 17} q30,${26} ${60 * u},-6`} stroke={LN} strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M${-30},${-338 - i * 17} q30,${26} ${60 * u},-6`} stroke="#FFC84A" strokeWidth={12} fill="none" strokeLinecap="round" /></g>; })}
      <path d={`M28,-410 Q${(nx + 28) / 2 + 40 * (1 - pull)},${(ny - 410) / 2 + 130 * (1 - pull)} ${nx},${ny}`} stroke={LN} strokeWidth={15} fill="none" /><path d={`M28,-410 Q${(nx + 28) / 2 + 40 * (1 - pull)},${(ny - 410) / 2 + 130 * (1 - pull)} ${nx},${ny}`} stroke="#FFC84A" strokeWidth={9} fill="none" />
      <Needle x={nx} y={ny} s={0.85} rot={-30 + pull * 14} />
      <BigHand x={nx + 235} y={ny + 30} dir={196 - pull * 8} s={3.1} sleeve="#1B2360" trim="#F0BC4A" kind="fist" side={-1} string={STR.gold} f={f} />
      <BigHand x={-250} y={-250 + Math.sin(f / 9) * 6} dir={-28} s={3.1} sleeve="#1B2360" trim="#F0BC4A" kind="point" string={STR.gold} f={f + 9} />
      <Burst x={0} y={-370} k={(f - t - 5) / 18} c="#FFE48A" s={1.4} />
    </L>
    <Motes n={34} color="#FFD36A" />
  </Scene>;
};

// 6a "A healer." He kneels to a child in a lamplit room.
export const Healer: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end);
  const cam = push(f, len, { x: 0, y: -285, w: 760, h: 570 }, { x: 10, y: -300, w: 650, h: 490 });
  const kid = { ...najmaran(4), child: true, hair: 'short' as const, beard: false, mustache: false, hat: 'cap' as const, hatColor: '#C5562E', top: '#CFE3D8', sash: '#2F8C86' };
  return <Scene cam={cam} vignette={0.55}>
    <Grad x={0} y={0} w={1920} h={1080} stops={[[0, '#3A1C3E'], [0.6, '#8A4438'], [1, '#C97B45']]} />
    <L p={0.7}>{[-420, 0, 420].map((x) => <g key={x}><path d={`M${x - 90},-60 V-400 Q${x},-560 ${x + 90},-400 V-60 Z`} fill="#241552" stroke={LN} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={x - 50 + i * 34} cy={-380 + rnd(i + x) * 200} r={4 + 2 * Math.sin(f / 9 + i)} fill="#FFF3CF" />)}</g>)}</L>
    <L><rect x={-2000} y={-20} width={4000} height={900} fill="#8E4A32" /><path d="M-2000,-20 H2000" stroke="#E8A05A" strokeWidth={7} />
      <ellipse cx={0} cy={60} rx={560} ry={80} fill="#A83B4E" stroke={LN} strokeWidth={5} /><ellipse cx={0} cy={60} rx={480} ry={60} fill="none" stroke="#F0BC4A" strokeWidth={7} strokeDasharray="26 16" />
      <Glow x={0} y={-330} r={480} color="#FFC46A" o={0.55 + 0.08 * Math.sin(f / 4)} />
      <Puppet look={kid} pose={{ ...EMO.happy, turn: 0.6, lhx: -50, lhy: -206, rhx: 110, rhy: -340 - Math.sin(f / 8) * 14 }} x={-170} y={60} frame={f} rim="#FFD28A" strings={{ ...sky, cut: {} }} handR="open" />
      <Puppet look={DR.sheikh} pose={{ ...EMO.tender, turn: -0.55, lean: -8, hipY: 78, lfx: -66, rfx: 60, lhx: -134, lhy: -318 + Math.sin(f / 6) * 9, rhx: -60, rhy: -300, headTilt: -8 }} x={160} y={66} frame={f} rim="#FFD28A" strings={gold} handL="point" />
    </L>
    <Motes n={26} />
  </Scene>;
};

// 6b "A ruler." The balcony over the crowd.
export const Ruler: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end), m = MOOD.ember;
  const cam = push(f, len, { x: 0, y: -470, w: 1050, h: 800 }, { x: 0, y: -500, w: 900, h: 690 });
  const up = E.back(clamp((f - 2) / 11));
  return <Scene cam={cam}>
    <TentSky m={m} f={f} />
    <L p={0.4}><Najmara y={-120} s={0.62} c={m.far} f={f} seed={51} /><Cords f={f} n={36} y={-300} w={2400} o={0.6} color="#FFE3B0" /></L>
    <L p={0.9}>
      <path d="M-330,80 V-420 L-230,-420 V-190 H230 V-420 L330,-420 V80 Z" fill={m.mud} stroke={LN} strokeWidth={6} />
      <Puppet look={DR.sheikh} pose={{ ...EMO.determined, lhx: lerp(-70, -150, up), lhy: lerp(-204, -430, up), rhx: lerp(70, 150, up), rhy: lerp(-204, -430, up), headY: -4 }} x={0} y={-190} s={0.98} frame={f} rim={m.rim} strings={gold} handL="open" handR="open" />
      <rect x={-250} y={-280} width={500} height={150} fill={mix(m.mud, '#fff8ea', 0.12)} stroke={LN} strokeWidth={6} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-205 + i * 68},-265 l26,54 l-26,54 l-26,-54 Z`} fill="#1B2360" stroke="#F0BC4A" strokeWidth={5} />)}
    </L>
    <L p={1.25}>{Array.from({ length: 8 }, (_, i) => <Puppet key={i} look={najmaran(i + 3)} pose={{ ...EMO.happy, turn: 0, headTilt: Math.sin(f / 6 + i) * 6, eyeY: -1, ...(i % 2 ? G.cheer : G.raise), rhy: -470 + Math.sin(f / 5 + i) * 26 }} x={-630 + i * 180} y={170 + (i % 3) * 26} s={0.72} frame={f + i * 11} rim={m.rim} tint="#4A1238" tintK={0.28} strings={{ ...sky, w: 3 }} />)}</L>
    <Sand f={f} n={40} color="#FFC07A" />
  </Scene>;
};

// 6c "A man who never removes his mask." Layan reaches for it; he stops her hand.
export const Mask: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.night;
  const n = at(cue(6, 'his')), k = at(cue(6, 'mask'));
  const pose = kfPose(f, [[0, { ...EMO.neutral, turn: 0.45, eyeX: 0.8, headTilt: 0, lhx: -70, lhy: -204, rhx: 70, rhy: -230 }], [n - 3, { turn: 0.3, rhx: 60, rhy: -300 }], [n + 6, { ...EMO.determined, turn: 0.1, eyeX: 0, rhx: 74, rhy: -398, headTilt: -5, lids: 0.3 }, E.out], [k, { headTilt: 0, turn: 0, lids: 0.12 }]]);
  const cam = camAt(f, [[0, { x: 30, y: -430, w: 520, h: 390 }], [len, { x: 2, y: -452, w: 300, h: 226 }, E.soft]]);
  return <Scene cam={cam} vignette={0.62}>
    <TentSky m={m} f={f} ay={-1300} />
    <L p={0.4}><Cords f={f} n={30} y={0} w={2000} o={0.4} /></L>
    <L><Glow x={0} y={-450} r={420} color="#6A7BFF" o={0.5} />
      <Puppet look={DR.sheikh} pose={pose} x={0} y={0} frame={f} rim="#FFC06A" strings={gold} handR="open" />
    </L>
    <Motes n={18} color="#FFE3A6" />
  </Scene>;
};

// 7 the title: Dr. Sheikh on the dune, robe in the wind, the sky lit behind him.
export const Title: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.ember;
  const d = at(cue(7, 'dr')) - 2;
  const pose = kfPose(f, [[0, { ...EMO.determined, turn: 0.3, lhx: -64, lhy: -230, rhx: 64, rhy: -230 }], [d - 5, { rhx: 80, rhy: -250 }], [d + 4, { turn: 0, lhx: -128, lhy: -300, rhx: 132, rhy: -440, browIn: -10 }, E.back]]);
  const cam = camAt(f, [[0, { x: -20, y: -420, w: 820, h: 640 }], [d, { x: -40, y: -400, w: 900, h: 700 }], [len, { x: -270, y: -370, w: 1010, h: 770 }, E.out]]);
  return <Scene cam={cam} shake={f > d && f < d + 12 ? 18 : 1}>
    <TentSky m={m} f={f} sag={0.5} sagX={520} sagY={470} gap={0.2} />
    <Lightning at={[d]} x={0.86} />
    <L p={0.35}><Najmara y={-110} s={0.45} c={m.far} f={f} seed={61} gap={190} /><Cords f={f} n={42} y={-180} w={2500} o={0.55} color="#FFE3B0" snap={0.25} /></L>
    <L p={0.7}><Dune y={-20} c={mix(m.sand, m.far, 0.4)} amp={60} len={330} ph={f / 260} rim={m.rim} /></L>
    <L><Glow x={0} y={-420} r={560} color="#FFB04A" o={0.75} />
      {/* the long bisht, streaming */}
      {[0, 1, 2].map((i) => { const a = Math.sin(f / 6 + i) * 26, b = Math.sin(f / 5 + i * 1.7) * 38; return <path key={i} d={`M${40 - i * 10},${-390 + i * 26} C${190},${-400 + a} ${330 - i * 20},${-300 + b + i * 60} ${540 - i * 60},${-330 + b + i * 110} C${380},${-190 + a + i * 40} ${230},${-90 + b * 0.5} ${60},${-60} Z`} fill={['#2A3590', '#1B2360', '#141A4A'][i]} stroke={LN} strokeWidth={5} strokeLinejoin="round" />; })}
      <Dune y={20} c={m.sand} amp={26} len={260} ph={1.5} rim={m.rim} />
      <Puppet look={DR.sheikh} pose={pose} x={0} y={12} s={1.08} frame={f} rim="#FFD27A" strings={gold} handL="open" handR="fist" />
    </L>
    <Sand f={f} n={90} color="#FFC98A" speed={2} />
    <Big text="DR. SHEIKH" at={d} x={0.27} y={0.17} size={138} sub="the last healer of Najmara" />
  </Scene>;
};

// 8a "He climbed to the top of the sky"
export const Climb: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end), m = MOOD.violet;
  const q = f / 5.2, a = Math.sin(q), y = -1000 - f * 5.5 - Math.abs(a) * 16;
  const cam = camAt(f, [[0, { x: 0, y: -1330, w: 860, h: 690 }], [len, { x: 0, y: -1330 - len * 3.4, w: 1100, h: 850 }, E.soft]]);
  return <Scene cam={cam}>
    <TentSky m={m} f={f} horizon={-120} ay={-1500} sag={0.7} sagX={480} gap={0.5} />
    <L p={0.28}><Najmara y={-230} s={0.2} c={m.far} f={f} seed={71} gap={150} x0={-900} x1={900} /></L>
    <L p={0.55}><Cords f={f} n={34} y={-100} w={2400} top={-4200} o={0.6} color="#FBDcff" snap={0.3} /></L>
    <L><SkyPole x={0} y={400} w={250} h={4600} f={f} glow={0.5} />
      <Puppet look={DR.sheikh} pose={{ ...EMO.determined, eyeY: -1, headTilt: -6 + a * 4, turn: 0.15, lean: a * 5, lhx: -78, lhy: -470 + a * 62, rhx: 78, rhy: -470 - a * 62, lfx: -34, lfy: -14 - Math.max(0, a) * 40, rfx: 34, rfy: -14 - Math.max(0, -a) * 40 }} x={0} y={y + 40} s={1.12} handL="fist" frame={f} rim={m.rim} strings={{ ...gold, top: 3600 }} handR="fist" />
    </L>
    <L p={1.3} blur={2}>{[-560, 640].map((x, i) => <path key={x} d={`M${x + Math.sin(f / 14 + i) * 14},400 Q${x + 40},-1200 ${x * 0.7},-3600`} stroke="#F7EBD0" strokeWidth={12} fill="none" opacity={0.6} />)}</L>
    <Sand f={f} n={50} color="#F7C9FF" />
  </Scene>;
};

// 8b "to see who was cutting the strings": a figure at the top, back to us, shears in hand; he begins to turn.
export const AtTop: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = MOOD.violet;
  const c = at(cue(8, 'cutting')) + 3, open = 0.2 + 0.8 * Math.abs(Math.sin((f - c) / 9));
  const cam = push(f, len, { x: 40, y: -330, w: 1080, h: 820 }, { x: 60, y: -370, w: 830, h: 630 });
  const cut = clamp((f - c) / 16);
  return <Scene cam={cam} vignette={0.55} shake={f > c && f < c + 10 ? 8 : 1}>
    <TentSky m={m} f={f} horizon={300} ay={-980} n={11} sag={0.5 + cut * 0.3} sagX={120} sagY={150} gap={0.6} />
    <L p={0.7}><Glow x={150} y={-520} r={620} color="#FFF3C0" o={0.8} /><Cords f={f} n={30} y={400} w={2300} top={-1700} color="#FCEBFF" o={0.75} snap={0.2 + cut * 0.4} sw={5} /></L>
    <L>
      <path d="M-2200,30 C-900,-20 900,-20 2200,30 V1200 H-2200 Z" fill="#3B2A78" stroke={LN} strokeWidth={6} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-900 + i * 150},16 L${-1300 + i * 220},700`} stroke={m.seam} strokeWidth={5} strokeDasharray="22 12" opacity={0.6} />)}
      {/* the Tentmaker, from behind: hood closed, no face */}
      <g transform={`translate(190,20) scale(1.12)`}>
        <Puppet look={{ ...DR.tentmaker, stubble: undefined, mustache: false, lines: 0, skin: '#1a1236' }} pose={{ blink: 1, smile: 0, turn: 0, lhx: -64, lhy: -240, rhx: 146, rhy: -392 + Math.sin(f / 9) * 10, blush: 0, lean: 2 }} frame={f} rim="#FFF3C0" tint="#1B1440" tintK={0.5} strings={{ color: STR.tent, top: 2600, w: 4 }} handR="fist" />
        <path d={`M-66,-388 C-86,-520 86,-520 66,-388 C74,-350 78,-320 66,-296 Q0,-280 -66,-296 C-78,-320 -74,-350 -66,-388 Z`} transform={`rotate(${2 + Math.sin(f / 14) * 1.5} 0 -300)`} fill="#4E5A84" stroke={LN} strokeWidth={4} /><path d="M0,-486 V-292 M-40,-470 Q-52,-380 -40,-294 M40,-470 Q52,-380 40,-294" stroke="#EADFC2" strokeWidth={3.5} strokeDasharray="9 7" fill="none" opacity={0.8} />
        <Shears x={196} y={-408 + Math.sin(f / 9) * 10} s={0.42} rot={-24} open={open} />
      </g>
      <Puppet look={DR.sheikh} pose={{ ...EMO.shocked, turn: 0.7, tremble: 0, ...kfPose(f, [[0, { rhx: 70, rhy: -230 }], [c, { rhx: 90, rhy: -260 }], [c + 9, { rhx: 170, rhy: -350, lean: 5 }]]) }} x={-250} y={60} s={1.05} frame={f} rim="#FFF3C0" strings={gold} handR="open" />
    </L>
    <Sand f={f} n={50} color="#FFF3D0" />
  </Scene>;
};

// 9 "And he was wearing my face." The mask comes away; the two halves are one face.
export const Face: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const mine = at(cue(9, 'my')) - 1, slide = E.out(clamp((f + 3) / 17)), off = E.in(clamp((f - mine + 4) / 14));
  const cam = camAt(f, [[0, { x: 0, y: -455, w: 420, h: 300 }], [len, { x: 0, y: -458, w: 330, h: 236 }, E.soft]]);
  const base: P = { ...EMO.determined, lids: 0.16, browIn: -5, browUp: 2, smile: -0.2, eyeX: 0, lhx: -70, rhx: 70, blink: 0, lean: 0 };
  return <Scene cam={cam} vignette={0.5} shake={f > mine && f < mine + 12 ? 6 : 0.8}>
    <Halves f={f} base={base} slide={slide} off={off} />
    <Motes n={30} color="#FFE3A6" />
  </Scene>;
};
const Halves: React.FC<{ f: number; base: P; slide: number; off: number }> = ({ f, base, slide, off }) => {
  const { W, H } = useStage(), gap = (1 - slide) * W * 0.34;
  return <g>
    <defs><clipPath id="hl"><rect x={-W} y={0} width={W * 1.5} height={H} /></clipPath><clipPath id="hr"><rect x={W / 2} y={0} width={W * 1.5} height={H} /></clipPath></defs>
    <Grad x={0} y={0} w={W} h={H} stops={[[0, '#FFF6D0'], [0.5, '#F0A860'], [1, '#7A3A8E']]} />
    <g clipPath="url(#hr)" transform={`translate(${gap},0)`}><Grad x={W / 2 - 5} y={0} w={W} h={H} stops={[[0, '#FFF1C4'], [0.5, '#F2B0D0'], [1, '#6A4AB0']]} />
      <L><Cords f={f} n={26} y={200} w={1200} top={-1600} o={0.6} color="#ffffff" sw={2} /><Puppet look={DR.tentmaker} pose={base} frame={f} rim="#FFF6D0" strings={{ color: STR.tent, top: 1600, w: 2.4 }} light={1} /></L></g>
    <g clipPath="url(#hl)" transform={`translate(${-gap},0)`}><Grad x={-W} y={0} w={W * 1.5} h={H} stops={[[0, '#0B1038'], [0.55, '#2A2A7E'], [1, '#C5562E']]} />
      <L><Cords f={f} n={26} y={200} w={1200} top={-1600} o={0.45} color="#FFC84A" sw={2} /><Puppet look={DR.unmasked} pose={base} frame={f} rim="#FFC06A" strings={{ color: STR.gold, top: 1600, w: 2.4 }} />
        <g transform={`translate(${-off * 330},${off * off * 190}) rotate(${-off * 34} 0 -450)`} opacity={1 - clamp(off * 3 - 2)}><MaskOnly f={f} base={base} /></g></L></g>
    <rect x={W / 2 - 3} y={0} width={6} height={H} fill="#F0BC4A" opacity={slide} /><rect x={W / 2 - 3} y={0} width={6} height={H} fill="#FFF6D0" opacity={slide * (0.4 + 0.4 * Math.sin(f / 4))} />
  </g>;
};
/** the mask as a loose prop: the rig drawn through a window the shape of the mask */
const MaskOnly: React.FC<{ f: number; base: P }> = ({ f, base }) => <g><defs><clipPath id="mk1"><path d="M-62,-478 Q0,-508 62,-478 C70,-424 50,-380 4,-336 C-50,-380 -70,-424 -62,-478 Z" /></clipPath></defs><g clipPath="url(#mk1)"><Puppet look={DR.sheikh} pose={base} frame={f} rim="#FFC06A" shadow={false} /></g></g>;

// the end card
export const EndCard: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end), m = MOOD.night;
  const cam = push(f, len, { x: 0, y: -430, w: 1300, h: 980 }, { x: 0, y: -440, w: 1160, h: 880 });
  return <Scene cam={cam} vignette={0.6}>
    <TentSky m={m} f={f} sag={0.4 + 0.3 * ramp(f, 0, len, E.lin)} sagX={430} gap={0.3} />
    <L p={0.45}><SkyPole x={0} w={70} f={f} glow={0.7} /><Cords f={f} n={44} y={-120} w={2400} o={0.6} snap={0.15 + 0.4 * ramp(f, 0, len, E.lin)} /></L>
    <L p={0.7}><Najmara y={0} s={0.7} c={m.mud} f={f} seed={81} /></L>
    <L><Dune y={70} c={m.sand} amp={40} rim={m.rim} /><Puppet look={DR.layan} pose={{ ...EMO.determined, turn: 0.3, eyeY: -1, headTilt: -8, ...G.hips, rhx: 60, rhy: -230 }} x={-400} y={110} s={1} frame={f} rim={m.rim} /><Puppet look={DR.sheikh} pose={{ ...EMO.determined, turn: -0.3, eyeY: -0.8, ...G.behind }} x={410} y={110} s={1} frame={f} rim={m.rim} strings={gold} /></L>
    <Sand f={f} />
    <Big text="DR. SHEIKH" at={2} x={0.5} y={0.07} size={190} sub="Episode 1: The First Thread" />
  </Scene>;
};
