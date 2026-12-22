// THE LAST HEARTBEAT, 30-second character trailer. Every action sits on a spoken word: cue(part, 'word').
import React from 'react';
import { E, P, clamp, kf, kfPose, lerp, mix, noise, pop, ramp, rnd } from '../engine/core';
import { useVideoConfig } from 'remotion';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run } from '../engine/acting';
import { Glow, L, Scene, Wash, useStage } from '../engine/stage';
import { Big, NameCard } from '../engine/text';
import { Shot, cue, ps, useShot } from '../engine/time';
import { camAt, push } from './common';
import { LH, nabdan } from './lhcast';
import { Crystals, Dust, Echo, Fish, GlassSea, Ground, Hit, Horn, Jar, M, Nabda, SandMan, Simsim, SkyL, Tower, Well } from './lhkit';

/** who this is, beside the character in 16:9 and above in 9:16 */
const Card: any = (p: any) => { const { width: W, height: H } = useVideoConfig(); return <NameCard {...p} x={H > W ? 0.5 : p.side ?? 0.17} y={H > W ? 0.085 : 0.09} />; };
Card.hud = true;
/** squash from a landing or a blow, 0 at rest */
const jolt = (f: number, at: number, d = 14) => (f < at ? 0 : Math.exp(-(f - at) / (d / 3)) * Math.cos((f - at) * 0.9));

// 1a "The desert has a heartbeat." Nabda at sunset; one beat rolls through the ground.
export const City: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, b = at(cue(1, 'heartbeat')), k = clamp((f - b) / 26), j = jolt(f, b, 20);
  return <Scene cam={push(f, len, { x: 0, y: -420, w: 1500, h: 1080 }, { x: 30, y: -380, w: 1180, h: 860 })} shake={f > b ? 20 * (1 - clamp((f - b) / 20)) : 1}>
    <SkyL m={m} f={f} sx={150} sy={-430} r={130} />
    <L p={0.35}><Nabda y={-70} s={0.5} c={m.far} f={f} seed={4} /></L>
    <L p={0.7}><g transform={`translate(0,${-j * 26})`}><Nabda y={0} s={0.86} c={m.wall} f={f} seed={17} gap={230} /></g></L>
    <L><Ground y={40} c={m.sand} rim={m.rim} f={f} rx={lerp(-1200, 1300, k)} roll={k > 0 && k < 1 ? 0.5 : 0} />
      <Puppet look={nabdan(2)} pose={{ ...EMO.warm, eyeY: 0.6, headTilt: 8, ...G.chest, headY: j * 8 }} x={-330} y={90 - Math.abs(j) * 16} s={0.95} frame={f} rim={m.rim} />
      <Puppet look={nabdan(3)} pose={{ ...EMO.happy, turn: -0.4, ...G.clasp }} x={330} y={86 - Math.abs(j) * 18} s={0.95} frame={f + 20} rim={m.rim} />
      <Puppet look={{ ...nabdan(4), child: true, beard: false, mustache: false, hat: 'cap' }} pose={{ ...EMO.happy, turn: 0.4, eyeY: 0.7, headTilt: -12 }} x={150} y={96 - Math.abs(j) * 30} s={0.95} frame={f + 40} rim={m.rim} /></L>
    {k > 0 && k < 1 && <L p={0.7}><g transform="translate(0,0)" opacity={1 - k}><ellipse rx={1500 * k} ry={260 * k} fill="none" stroke="#FFF0B0" strokeWidth={26 * (1 - k)} /></g></L>}
    <Dust f={f} />
  </Scene>;
};
// 1b "One hundred beats are left." The Heart-Well from above: a ring of a hundred lamps; the first goes out.
export const Lamps: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), o = at(cue(1, 'left'));
  return <Scene cam={push(f, len, { x: 0, y: 0, w: 1500, h: 1250, r: -6 }, { x: 0, y: 0, w: 980, h: 840, r: 5 })}><Well f={f} out={f >= o ? 1 : 0} />
    <Big text="100" at={at(cue(1, 'hundred')) - 2} x={0.5} y={0.33} size={250} sub="beats left" /></Scene>;
};

const crowd = (f: number, m: any, back = 0) => <>{[-620, -470, 520, 680].map((x, i) => <Puppet key={x} look={nabdan(i + 1)} pose={{ ...EMO.worried, turn: x < 0 ? 0.5 : -0.5, ...(i % 2 ? G.protect : G.chest) }} x={x + Math.sign(x) * back} y={-10} s={0.86} frame={f + i * 21} rim={m.rim} />)}</>;

// 2 "A masked king who hides a secret." He walks in, the crowd steps away; his hand closes over the ring.
export const King: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, s = at(cue(2, 'hides'));
  const pose = kfPose(f, [[0, { ...EMO.neutral, eyeX: 0, lhx: -58, lhy: -226, rhx: 70, rhy: -220 }], [s - 2, { headTilt: 0 }], [s + 9, { lhx: 4, lhy: -286, rhx: 16, rhy: -280, eyeX: 0.9, headTilt: -7, turn: 0.2, lids: 0.35 }]]);
  return <Scene cam={camAt(f, [[0, { x: 0, y: -330, w: 900, h: 720 }], [s, { x: 0, y: -400, w: 700, h: 560 }], [len, { x: 0, y: -420, w: 600, h: 480 }]])}>
    <SkyL m={m} f={f} sx={-300} sy={-520} r={120} /><L p={0.4}><Nabda y={-60} s={0.56} c={m.far} f={f} seed={9} /></L>
    <L p={0.7}><Nabda y={0} s={0.95} c={m.wall} f={f} seed={40} gap={250} /></L>
    <L><Ground y={10} c={m.sand} rim={m.rim} f={f} />{crowd(f, m, ramp(f, 0, len * 0.6) * 90)}<Puppet look={LH.sheikh} pose={{ ...pose, lean: Math.sin(f / 15) * 1.2 }} x={0} y={40} s={1.08} frame={f} rim={m.rim} /></L>
    <Dust f={f} /><Card name="DR. SHEIKH" sub="Gift: the Still Beat" at={at(cue(2, 'king'))} />
  </Scene>;
};
// 3 "Where does it hurt?" Kneeling by the glass sea, shell horn to his ear.
export const Listen: Shot = ({ start, end }) => {
  const { f, len } = useShot(start, end), m = M.sunset;
  const pose: P = { ...EMO.tender, lids: 0.25 + 0.2 * Math.sin(f / 18), hipY: 92, lfx: -78, rfx: 62, lean: 9, headTilt: 9 + Math.sin(f / 14) * 2, turn: 0.45, eyeY: 0.7, eyeX: 0.4, rhx: 104, rhy: -352, lhx: -30, lhy: -190 };
  return <Scene cam={push(f, len, { x: 120, y: -270, w: 900, h: 640 }, { x: 90, y: -300, w: 680, h: 500 })}>
    <SkyL m={m} f={f} sx={330} sy={-420} r={120} /><L p={0.5}><GlassSea y={-40} f={f} h={210} k={0} seed={3} /></L><L p={0.8}><GlassSea y={30} f={f} h={150} k={1} seed={8} /><Fish x={430} y={-330} f={f} s={1} /></L>
    <L><path d="M-1600,40 L250,40 Q330,60 380,110 L380,900 L-1600,900 Z" fill={m.sand} /><path d="M-1600,40 L250,40 Q330,60 380,110" stroke={m.rim} strokeWidth={7} fill="none" /><path d="M250,46 Q330,66 380,116 L1700,116 L1700,900 L380,900 Z" fill="#1FA3BE" /><path d="M420,150 L700,190 M520,210 L900,170 M640,130 L760,260" stroke="#E8FFFF" strokeWidth={6} opacity={0.5 + 0.4 * Math.sin(f / 10)} />
      <Puppet look={LH.sheikh} pose={pose} x={0} y={60} frame={f} rim={m.rim} handR="fist" holdR={<Horn rot={52} s={1.5} />} /></L>
    {[0, 1, 2].map((i) => { const k = ((f / 40 + i / 3) % 1); return <L key={i}><ellipse cx={330} cy={150} rx={40 + k * 260} ry={12 + k * 60} fill="none" stroke="#F2FFFF" strokeWidth={7 * (1 - k)} /></L>; })}
    <Dust f={f} n={24} />
  </Scene>;
};

// 4 "A girl who shakes the ground." She stamps; the ground rolls and three sand soldiers fly.
export const Stamp: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.night, s = at(cue(4, 'shakes')) + 3, u = clamp((f - s) / 20), up = E.out(clamp((f - s - 6) / 18));
  const r = run(f, { cps: 1.7, stride: 130 }), rx = Math.min(-250, -620 + f * 24), here = rx >= -250;
  const pose = here ? kfPose(f, [[0, { ...EMO.determined, turn: 0.4, lhx: -70, lhy: -260, rhx: 80, rhy: -270, rfx: 30, rfy: 0, glow: 0.4 }], [s - 9, { rfx: 60, rfy: -120, lean: -10, lhx: -130, lhy: -360, rhx: 110, rhy: -380, glow: 1 }], [s, { rfx: 58, rfy: 0, lean: 13, lhx: -120, lhy: -210, rhx: 120, rhy: -220, open: 0.6 }, E.in], [s + 12, { lean: 5, open: 0.2 }]]) : { ...EMO.determined, ...r.pose, glow: 0.4 };
  return <Scene cam={camAt(f, [[0, { x: -40, y: -300, w: 1150, h: 760 }], [s, { x: 40, y: -300, w: 980, h: 660 }], [len, { x: 90, y: -340, w: 1080, h: 740 }]])} shake={f >= s ? 34 * (1 - clamp((f - s) / 18)) : 2}>
    <SkyL m={m} f={f} sx={360} sy={-740} r={90} stars /><L p={0.4}><Nabda y={-60} s={0.52} c={m.far} f={f} seed={22} /></L><L p={0.7}><Nabda y={0} s={0.9} c={mix(m.wall, '#1F4A8E', 0.35)} f={f} seed={51} gap={300} /></L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} rx={lerp(-150, 1250, u)} roll={u > 0 && u < 1 ? 1.15 : 0} />
      {[180, 350, 520].map((x, i) => { const q = E.out(clamp((f - s - 5 - i * 3) / 20)); return <SandMan key={x} x={x + 30 - Math.min(f, s) * 1.6 + q * 160} y={30 - q * 430} s={0.8} f={f} seed={i * 9 + 2} dir={-1} arm={0.5 + 0.5 * Math.sin(f / 7 + i)} rot={q * (40 + i * 30)} k={clamp((f - s - 14 - i * 3) / 26)} />; })}
      <Puppet look={LH.layan} pose={pose} x={rx} y={40} s={1.18} frame={f} rim={m.rim} handL="fist" handR="fist" /><Hit x={-180} y={30} k={(f - s) / 14} c="#FFD34E" s={0.9} /></L>
    <Dust f={f} color="#CFEFFF" /><Card name="LAYAN" sub="Gift: the Drum Step" at={at(cue(4, 'girl'))} />
  </Scene>;
};
// 5 "Can I do that again?" She looks at her glowing foot, then up at us.
export const Again: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.night, a = at(cue(5, 'that'));
  const pose = kfPose(f, [[0, { ...EMO.shocked, open: 0.1, tremble: 0, eyeY: 1, headTilt: 10, headY: 4, lhx: -70, lhy: -250, rhx: 78, rhy: -250, glow: 1 }], [a, { ...EMO.shocked, open: 0.3, tremble: 0, eyeY: 0.8 }], [a + 7, { ...EMO.happy, eyeY: -0.1, headTilt: -8, headY: -5, lhx: -90, lhy: -330, rhx: 96, rhy: -330, glow: 1 }, E.back]]);
  return <Scene cam={push(f, len, { x: 0, y: -290, w: 640, h: 500 }, { x: 0, y: -330, w: 500, h: 400 })}>
    <SkyL m={m} f={f} sx={-260} sy={-600} r={90} stars /><L p={0.5}><Nabda y={-20} s={0.75} c={m.far} f={f} seed={33} /></L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} /><Glow x={20} y={10} r={330} color="#FFC84A" o={0.6 + 0.2 * Math.sin(f / 5)} /><Puppet look={LH.layan} pose={{ ...pose, talk: 0.9 }} x={0} y={30} s={1.12} frame={f} rim="#FFE08A" light={1} handL="open" handR="open" />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 700} cy={-760 + ((f * (5 + rnd(i) * 6) + rnd(i + 3) * 800) % 800)} r={4 + rnd(i + 5) * 7} fill="#B8AEA4" />)}</L>
  </Scene>;
};

// 6 "A captain nobody can move." The giant's fist lands on his belly; the giant breaks, not Salim.
export const Belly: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, h = at(cue(6, 'nobody')) + 2, j = jolt(f, h, 16), arm = kf(f, [[0, 0], [h - 9, -0.5], [h, 1, E.in]]), k = clamp((f - h - 5) / 24);
  return <Scene cam={camAt(f, [[0, { x: 90, y: -360, w: 1200, h: 820 }], [h, { x: 30, y: -330, w: 900, h: 640 }], [len, { x: -60, y: -330, w: 780, h: 560 }]])} shake={f >= h ? 30 * (1 - clamp((f - h) / 16)) : 2}>
    <SkyL m={m} f={f} sx={-330} sy={-480} r={120} /><L p={0.45}><Nabda y={-60} s={0.6} c={m.far} f={f} seed={61} /></L>
    <L p={0.8}><rect x={-1500} y={-620} width={950} height={680} fill={m.wall} stroke="#24103a" strokeWidth={6} /><rect x={-760} y={-760} width={250} height={830} fill={mix(m.wall, '#ffffff', 0.15)} stroke="#24103a" strokeWidth={6} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-760 + i * 68} y={-800} width={42} height={46} fill={mix(m.wall, '#ffffff', 0.15)} stroke="#24103a" strokeWidth={5} />)}</L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} />
      <SandMan x={430 + clamp(k * 3) * 70 - Math.min(f, 14) * 2} y={40} s={1.5} f={f} seed={5} dir={-1} arm={arm} rot={f < h ? 8 * arm : -10} k={k} />
      <g transform={`translate(-130,50) scale(${1 + j * 0.07},${1 - j * 0.07})`}><Puppet look={LH.salim} pose={{ ...EMO.proud, turn: 0.3, smile: 0.5, browUp: f > h ? 9 : 0, ...G.hips, lhx: -92, rhx: 92, lfx: -58, rfx: 58, lean: j * -4 }} x={0} y={0} s={1.16} frame={f} rim={m.rim} handL="fist" handR="fist" /></g>
      <Hit x={30} y={-240} k={(f - h) / 14} s={1.1} /></L>
    <Dust f={f} v={1.4} /><Card name="CAPTAIN SALIM" sub="Gift: the Mountain" at={at(cue(6, 'captain'))} />
  </Scene>;
};
// 7 "Not one step!" He plants his feet.
export const Step: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, s = at(cue(7, 'step')), j = jolt(f, s, 16);
  const pose = kfPose(f, [[0, { ...EMO.determined, lhx: -110, lhy: -300, rhx: 110, rhy: -300, rfx: 60, lfx: -60, rfy: 0 }], [s - 7, { rfy: -60, lean: -5 }], [s, { rfy: 0, lean: 2, lhx: -150, lhy: -330, rhx: 150, rhy: -330, browUp: 9 }, E.in]]);
  return <Scene cam={push(f, len, { x: 0, y: -400, w: 700, h: 520 }, { x: 0, y: -430, w: 540, h: 420 })} shake={f >= s ? 26 * (1 - clamp((f - s) / 14)) : 1}>
    <SkyL m={m} f={f} sx={240} sy={-560} r={120} /><L p={0.6}><Nabda y={0} s={0.9} c={m.wall} f={f} seed={70} /></L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} /><Puppet look={LH.salim} pose={{ ...pose, talk: 1, headY: j * 6 }} x={0} y={40} s={1.14} frame={f} rim={m.rim} handL="open" handR="open" /></L><Dust f={f} />
  </Scene>;
};

const saltland = (f: number, m: any) => <><SkyL m={m} f={f} sx={-280} sy={-760} r={90} /><L p={0.4}>{[-900, -420, 150, 640].map((x, i) => <path key={x} d={`M${x - 330},0 L${x - 270},${-360 - i * 40} L${x - 90},${-470 - i * 30} L${x + 120},${-400} L${x + 300},${-210} L${x + 380},0 Z`} fill={mix('#E3EAF6', '#9FB2DA', i % 2 ? 0.35 : 0.12)} stroke="#8FA2CE" strokeWidth={5} strokeLinejoin="round" />)}</L><L p={0.7}><rect x={-2400} y={-60} width={4800} height={400} fill="#F29CBC" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1100 + i * 190 + Math.sin(f / 20 + i) * 20},${-36 + (i % 3) * 20} h110`} stroke="#FFE3EE" strokeWidth={7} strokeLinecap="round" />)}</L></>;
const Staff = <g><path d="M0,170 L0,-250" stroke="#24103a" strokeWidth={17} strokeLinecap="round" /><path d="M0,170 L0,-250" stroke="#D3DDEE" strokeWidth={10} strokeLinecap="round" /><path d="M0,-330 L26,-284 L0,-240 L-26,-284 Z" fill="#FF9FC2" stroke="#24103a" strokeWidth={4} /><path d="M0,-330 L-26,-284 L0,-270 Z" fill="#fff" opacity={0.7} /></g>;
// 8 "A queen of salt." The staff comes down; crystal walls leap up around her.
export const Queen: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.salt, s = at(cue(8, 'salt')) - 3, g = clamp((f - s) / 14);
  const pose = kfPose(f, [[0, { ...EMO.proud, rhx: 104, rhy: -300, lhx: -60, lhy: -240 }], [s - 7, { rhy: -390, headTilt: -4 }], [s, { ...EMO.determined, rhy: -270, lhx: -140, lhy: -350 }, E.in]]);
  return <Scene cam={camAt(f, [[0, { x: 0, y: -370, w: 780, h: 600 }], [s, { x: 0, y: -350, w: 820, h: 640 }], [len, { x: 0, y: -380, w: 1000, h: 760 }]])} shake={f >= s ? 22 * (1 - clamp((f - s) / 14)) : 1}>
    {saltland(f, m)}<L><Ground y={20} c={m.sand} rim="#ffffff" f={f} /><Crystals x={-470} y={20} g={g} n={8} w={520} h={620} seed={3} /><Crystals x={480} y={20} g={clamp((f - s - 2) / 14)} n={8} w={520} h={680} seed={8} />
      <Puppet look={LH.maysa} pose={pose} x={0} y={40} s={1.1} frame={f} rim="#FFFFFF" handR="fist" holdR={Staff} handL="open" /><Crystals x={-160} y={70} g={clamp((f - s - 4) / 12)} n={5} w={260} h={120} seed={12} /><Crystals x={210} y={70} g={clamp((f - s - 5) / 12)} n={5} w={240} h={130} seed={15} /></L>
    <Dust f={f} color="#ffffff" /><Card name="QUEEN MAYSA" sub="Gift: the White Garden" at={at(cue(8, 'queen'))} />
  </Scene>;
};
// 9 "Show me."
export const ShowMe: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), a = at(cue(9, 'me'));
  const pose = kfPose(f, [[0, { ...EMO.proud, turn: -0.35, eyeX: -0.4, lids: 0.45, rhx: 104, rhy: -290 }], [a - 5, { turn: -0.2 }], [a + 3, { turn: 0.15, eyeX: 0, lids: 0.18, browIn: -7, lhx: -120, lhy: -340, headTilt: 5 }]]);
  return <Scene cam={push(f, len, { x: 0, y: -450, w: 520, h: 400 }, { x: 0, y: -470, w: 400, h: 310 })}>{saltland(f, M.salt)}<L><Crystals x={-300} y={20} g={1} n={7} w={420} h={760} seed={3} /><Crystals x={320} y={20} g={1} n={7} w={420} h={720} seed={9} /><Puppet look={LH.maysa} pose={{ ...pose, talk: 0.9 }} x={0} y={40} s={1.1} frame={f} rim="#FFFFFF" handR="fist" holdR={Staff} handL="open" /></L><Dust f={f} color="#ffffff" /></Scene>;
};

// 10 "A sister made of light." A grey street; colour grows out from her hands.
const Street: React.FC<{ f: number; m: any }> = ({ f, m }) => <><SkyL m={m} f={f} sx={280} sy={-560} r={100} /><L p={0.45}><Nabda y={-50} s={0.62} c={m.far} f={f} seed={12} lit={m !== M.grey} /></L><L p={0.8}><Tower x={-470} y={10} s={1.25} kind={3} c={m.wall} f={f} seed={2} lit={m !== M.grey} /><Tower x={480} y={10} s={1.3} kind={1} c={m.wall} f={f} seed={6} lit={m !== M.grey} /></L><L><Ground y={20} c={m.sand} rim={m.rim} f={f} /></L></>;
const LightScene: React.FC<{ f: number; k: number; children: React.ReactNode }> = ({ f, k, children }) => { const s = useStage(), z = s.z, cx = s.ax + (0 - s.cx) * z, cy = s.ay + (-280 - s.cy) * z, r = k * 1500 * z;
  const folk = (g: boolean) => <L>{[-330, 340].map((x, i) => <Puppet key={x} look={nabdan(i + 2)} pose={g ? { ...EMO.grieving, tear: 0, headTilt: 10, hipY: 30, lean: 6 } : { ...EMO.happy, ...G.cheer }} x={x} y={36} s={0.95} frame={f + i * 30} rim={g ? undefined : '#FFE08A'} tint={g ? '#8A8A92' : undefined} tintK={g ? 0.86 : 0} />)}</L>;
  return <><defs><clipPath id="colr"><circle cx={cx} cy={cy} r={Math.max(0.1, r)} /></clipPath></defs><g style={{ filter: 'saturate(0.06)' }}><Street f={f} m={M.grey} />{folk(true)}</g><g clipPath="url(#colr)"><Street f={f} m={M.sunset} />{folk(false)}</g>{k > 0 && k < 1 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#FFF0B0" strokeWidth={24} opacity={1 - k} />}{children}</>; };
export const Light: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), s = at(cue(10, 'light')) - 13, k = E.inOut(clamp((f - s) / 22));
  const pose = kfPose(f, [[0, { ...EMO.tender, lids: 0.8, ...G.clasp }], [s, { ...EMO.tender, lids: 0.5, lhx: -14, lhy: -310, rhx: 14, rhy: -310 }], [s + 12, { ...EMO.warm, lhx: -140, lhy: -390, rhx: 140, rhy: -390, headTilt: -4 }, E.out]]);
  return <Scene cam={push(f, len, { x: 0, y: -350, w: 760, h: 580 }, { x: 0, y: -350, w: 980, h: 740 })}><LightScene f={f} k={k}><L><Glow x={0} y={-310} r={190 + k * 420} color="#FFC84A" o={0.8} /><Puppet look={LH.noura} pose={pose} x={0} y={40} s={1.08} frame={f} rim="#FFE9A6" handL="open" handR="open" />
    {[pose.lhx, pose.rhx].map((x, i) => <Glow key={i} x={x * 1.08} y={(i ? pose.rhy : pose.lhy) * 1.08 + 30} r={80} color="#FFF3C0" o={1} />)}</L></LightScene><Dust f={f} n={50} color="#FFE08A" /><Card name="NOURA" sub="Gift: the Warm Light" at={at(cue(10, 'sister'))} /></Scene>;
};
// 11 "Tell me the true version."
export const TrueV: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), a = at(cue(11, 'true'));
  const pose = kfPose(f, [[0, { ...EMO.tender, turn: 0.3, eyeX: 0.4, lhx: -30, lhy: -300, rhx: 30, rhy: -300 }], [a, { ...EMO.tender, browIn: 9, turn: 0.05, eyeX: 0, headTilt: 6, tear: 0.5 }]]);
  return <Scene cam={push(f, len, { x: 0, y: -440, w: 540, h: 420 }, { x: 0, y: -460, w: 420, h: 330 })}><Street f={f} m={M.sunset} /><L><Glow x={0} y={-300} r={300} color="#FFC84A" o={0.6 + 0.25 * noise(f / 5, 2)} /><Puppet look={LH.noura} pose={{ ...pose, talk: 0.85 }} x={0} y={40} s={1.08} frame={f} rim="#FFE9A6" handL="open" handR="open" /><Glow x={0} y={-270} r={120} color="#FFF3C0" o={0.85} /></L><Dust f={f} color="#FFE08A" /></Scene>;
};

// 12 "A camel who thinks he is king." Full gallop; then the look.
export const Camel: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, s = at(cue(12, 'thinks')), g = 1 - ramp(f, s - 4, s + 6), ph = kf(f, [[0, 0], [s - 4, (s - 4) * 0.068, E.lin], [s + 6, (s - 4) * 0.068 + 0.35, E.out]]), x = kf(f, [[0, -520], [s + 6, 0, E.out]]);
  const scroll = -kf(f, [[0, 0], [s, s * 26, E.lin], [s + 8, s * 26 + 90, E.out], [len, s * 26 + 90]]);
  return <Scene cam={camAt(f, [[0, { x: 40, y: -330, w: 1180, h: 820 }], [s, { x: 60, y: -340, w: 1050, h: 740 }], [len, { x: 230, y: -470, w: 640, h: 480 }]])} shake={8 * g}>
    <SkyL m={m} f={f} sx={-200} sy={-430} r={130} /><L p={0.4}><g transform={`translate(${scroll * 0.12 + 200},0)`}><Nabda y={-60} s={0.5} c={m.far} f={f} seed={15} w={4000} /></g></L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} /><g transform={`translate(${scroll},0)`}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-700 + i * 300},${60 + (i % 3) * 40} q40,-46 90,0 Z`} fill={mix(m.sand, '#5A2250', 0.3)} />)}</g>
      {Array.from({ length: 22 }, (_, i) => { const q = ((f / 16 + rnd(i)) % 1); return <circle key={i} cx={x - 160 - q * 480} cy={20 - Math.sin(q * 3) * 110 * rnd(i + 2)} r={(14 + rnd(i + 5) * 30) * q} fill="#F6D29A" opacity={(1 - q) * g} />; })}
      <Simsim x={x} y={40} f={f} ph={ph} gallop={g} cross={1 - g * 0.6} glance={1 - g} /></L>
    {g > 0.2 && <g opacity={g * 0.6}><SpeedLines f={f} /></g>}<Dust f={f} v={1 + g * 4} /><Card name="SIMSIM" sub="Gift: the Insult Run" at={at(cue(12, 'camel'))} />
  </Scene>;
};
const SpeedLines: React.FC<{ f: number }> = ({ f }) => { const { W, H } = useStage(); return <>{Array.from({ length: 16 }, (_, i) => { const x = W * (1.2 - (((f * 0.09 + rnd(i)) % 1) * 1.6)); return <rect key={i} x={x} y={H * rnd(i + 9)} width={W * 0.16} height={5} rx={2} fill="#FFF6DC" />; })}</>; };

// 13 "And the thing he buried." In the dark, the jar cracks.
export const Buried: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), b = at(cue(13, 'buried')), c = kf(f, [[0, 0.05], [at(cue(13, 'thing')), 0.4], [b, 0.75], [b + 6, 1, E.out]]), k = clamp((f - b - 4) / 26);
  return <Scene cam={push(f, len, { x: 0, y: -210, w: 900, h: 700 }, { x: 0, y: -190, w: 560, h: 440 })} shake={4 + c * 14} vignette={0.7}>
    <Dark /><L p={0.6}>{[-620, -330, 330, 620].map((x, i) => <g key={x} transform={`translate(${x},-170)`}><path d="M-60,120 V-60 Q0,-150 60,-60 V120 Z" fill="#0A0E2E" /><path d="M0,24 C16,46 14,70 0,70 C-14,70 -16,46 0,24 Z" fill="#FFC24A" opacity={i % 2 ? 0.35 : 0.8} /><Glow x={0} y={50} r={90} color="#FF9A2E" o={i % 2 ? 0.2 : 0.6} /></g>)}</L>
    <L><rect x={-2000} y={0} width={4000} height={900} fill="#1B2250" /><path d="M-2000,2 H2000" stroke="#5E78C8" strokeWidth={6} /><Jar x={0} y={14} s={1.05} crack={c} f={f} />
      {Array.from({ length: 80 }, (_, i) => { const q = clamp(c * 1.4 - rnd(i) * 0.5), a = -1.57 + (rnd(i + 3) - 0.5) * 2.4, r = q * (120 + rnd(i + 7) * 300) + k * 260, w = f * 0.09 + i; return <circle key={i} cx={Math.cos(a) * r + Math.cos(w) * 26} cy={-190 + Math.sin(a) * r + Math.sin(w) * 20} r={(5 + rnd(i) * 12) * clamp(q * 2)} fill={i % 3 ? '#8C8896' : '#C6C2CE'} />; })}</L>
  </Scene>;
};
const Dark: React.FC = () => { const { W, H } = useStage(); return <rect width={W} height={H} fill="#101642" />; };
// 14 "You came back for me." The Echo towers over him, and holds out a child's hand.
export const EchoShot: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), c = at(cue(14, 'came')), r = E.inOut(clamp((f - c) / 24));
  return <Scene cam={push(f, len, { x: 0, y: -470, w: 1080, h: 1020 }, { x: 10, y: -490, w: 880, h: 900 })} shake={2} vignette={0.6}>
    <Dark /><L p={0.4}><Glow x={-150} y={-560} r={900} color="#4A62C8" o={0.7} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-1500,${-900 + i * 130} Q0,${-800 + i * 130} 1500,${-960 + i * 130}`} stroke="#1E2A6A" strokeWidth={26} fill="none" />)}{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-1000 + i * 130} cy={-840 + (i % 4) * 150} r={9} fill={i < 13 ? '#2A2F5E' : '#FFC24A'} />)}</L>
    <L><rect x={-2000} y={0} width={4000} height={900} fill="#1B2250" /><path d="M-2000,2 H2000" stroke="#5E78C8" strokeWidth={6} /><Echo x={-180} y={20} s={1.12} f={f} reach={r} rise={ramp(f, -8, 12, E.out)} tilt={6 + r * 8} />
      <Puppet look={LH.sheikh} pose={{ ...EMO.shocked, turn: -0.6, eyeY: -0.8, eyeX: -0.6, headTilt: -8, tremble: 0.9, lean: 5 + r * 4, ...G.protect, open: 0 }} x={320 + r * 24} y={50} s={0.86} frame={f} rim="#A9BCFF" /></L>
    <Dust f={f} n={60} color="#B8B4C4" /><Card name="THE ECHO" sub="Gift: the Copy" at={3} side={0.8} />
  </Scene>;
};
// 15 the title, with everyone.
export const Title: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end), m = M.sunset, t = at(cue(15, 'heartbeat')), j = jolt(f, t, 18), pt = (i: number) => 1 - pop(f, i * 2, 10);
  const { portrait } = { portrait: false };
  return <Scene cam={push(f, len, { x: 0, y: -430, w: 1240, h: 1060 }, { x: 0, y: -440, w: 1150, h: 980 })} shake={f > t ? 16 * (1 - clamp((f - t) / 16)) : 0.5}>
    <SkyL m={m} f={f} sx={0} sy={-430} r={190} /><L p={0.4}><Nabda y={-60} s={0.6} c={m.far} f={f} seed={90} /></L><L p={0.7}><Echo x={0} y={20} s={0.98} f={f} rise={1} /></L>
    <L><Ground y={20} c={m.sand} rim={m.rim} f={f} /><g transform={`translate(0,${-Math.abs(j) * 12})`}>
      <Simsim x={-330} y={20} s={0.72} f={f} cross={1} glance={1} dir={-1} />
      <Puppet look={LH.maysa} pose={{ ...EMO.proud, rhx: 96, rhy: -290, turn: -0.2 }} x={370} y={40 + pt(2) * 500} s={0.92} frame={f + 5} rim={m.rim} handR="fist" holdR={Staff} />
      <Puppet look={LH.noura} pose={{ ...EMO.warm, ...G.clasp }} x={-185} y={56 + pt(3) * 500} s={0.9} frame={f + 11} rim={m.rim} />
      <Puppet look={LH.salim} pose={{ ...EMO.proud, ...G.hips, lhx: -92, rhx: 92 }} x={200} y={76 + pt(1) * 500} s={0.9} frame={f + 30} rim={m.rim} handL="fist" handR="fist" />
      <Puppet look={LH.sheikh} pose={{ ...EMO.determined, ...G.behind }} x={0} y={80 + pt(0) * 500} s={1.04} frame={f} rim={m.rim} />
      <Puppet look={LH.layan} pose={{ ...EMO.determined, ...G.hips, glow: 1 }} x={-90} y={150 + pt(4) * 500} s={0.98} frame={f + 17} rim={m.rim} handL="fist" handR="fist" /></g></L>
    <Dust f={f} /><Big text="DR. SHEIKH" at={1} x={0.5} y={0.05} size={150} sub="The Last Heartbeat" />
  </Scene>;
};
