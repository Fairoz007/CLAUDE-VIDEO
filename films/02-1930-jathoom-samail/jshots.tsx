// Al-Jathoom: this story's own shot templates (the lanes, grove, map, cards and storybook come from shots.tsx).
// BedS: the upper room at night (sleeper, sitter, shadow at the door, lamp, cane). JProp: close-ups and diagrams.
// SandS: uncle Saeed's sand drawing. WorldS: the world map of names. JTitle: the title card.
// Every shot moves the camera; the sleeper breathes or his eyes dart, the sitter breathes, the lamp flickers, the cane swings.
import React from 'react';
import { E, clamp } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Hajar, MC, MudHouse, Palms } from './mughkit';
import { Mosque } from './duwkit';
import { Foot, Hospital, IronKey, Lock, Painting, People100, Sack, SandFig, Sitter, SplitHead, Stand, Timer, UpperRoom, World } from './jathkit';
import { O, People, fromCue, move, tw, words } from './shots';

// ---------- the sleeper on the mat ----------
// state: sleep (eyes shut, slow breath) | frozen (eyes open, darting, body still) | side (on his side, asleep) | gasp (sits up) |
//        whisper (frozen, mouth trying) | wake (child's eyes open, he moves)
const Sleeper: React.FC<{ who: string; state: string; f: number; x?: number; y?: number; s?: number }> = ({ who, state, f, x = 300, y = 150, s = 1.25 }) => {
  const look = MC[who];
  const ks = look.child ? 0.7 : 1;
  if (state === 'gasp' || state === 'wake') {
    const up = E.out(clamp(f / 24));
    return <Puppet look={look} pose={{ ...EMO.scared, lids: 0, wide: 1.25, open: 0.4 + Math.sin(f / 3) * 0.15, tremble: 0.6, ...G.brace }} x={x - 60 * up} y={y - 10 - Math.sin(clamp(f / 24) * Math.PI) * 30} s={ks * s} rot={-90 + 28 * up} frame={f} />;
  }
  const breath = Math.sin(f / (state === 'sleep' || state === 'side' ? 26 : 9)) * (state === 'sleep' || state === 'side' ? 5 : 2);
  const pose = state === 'sleep' ? { ...EMO.neutral, lids: 1, smile: 0, open: 0.05 }
    : state === 'side' ? { ...EMO.neutral, lids: 1, smile: 0, turn: 0.85 }
    : state === 'whisper' ? { ...EMO.scared, lids: 0, wide: 1.3, eyeX: Math.sin(f / 7) * 6, open: 0.25 + Math.sin(f / 4) * 0.1, tremble: 0.15 }
    : { ...EMO.scared, lids: 0, wide: 1.3, eyeX: Math.sin(f / 11) * 7, eyeY: -4, open: 0.12, tremble: 0.12, sweat: 0.6 };
  return <Puppet look={look} pose={pose} x={x} y={y + breath} s={ks * s} rot={-90} frame={f} />;
};

/** o: k (night|dawn), sleeper {who, state, x}, sitter {o (number | cue word), beard, x, y, s}, shade {at: cue, from, to} (the shadow walks from the door),
 *  lamp (number | cue word: goes out), swing (number | cue word), who (standing people), fan, doorShade, winx, cx, cy, cw, v */
export const BedS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const lamp = o.lamp === undefined ? (k === 'night' ? 1 : 0) : typeof o.lamp === 'string' ? 1 - fromCue(o, o.lamp, f, at, 30) : o.lamp;
  const swing = o.swing === undefined ? 0 : typeof o.swing === 'string' ? 6 * fromCue(o, o.swing, f, at, 10) : o.swing;
  const sl = o.sleeper;
  const sx = sl?.x ?? 250;
  const close = !!(sl || o.sitter); // bed shots frame the mat; empty-room shots keep the wide box
  const tall = !!o.shade || (o.who ?? []).length > 0;
  const camY = close ? (o.cy ?? -320) + (tall ? 220 : 340) : (o.cy ?? -320), camW = (o.cw ?? 2200) * (close ? (tall ? 0.8 : 0.62) : 1);
  const sitO = o.sitter ? (typeof o.sitter.o === 'string' ? fromCue(o, o.sitter.o, f, at, 30) : o.sitter.o ?? 1) : 0;
  const shT = o.shade ? fromCue(o, o.shade.at ?? true, f, at, Math.max(40, len - 10)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: camY, w: camW, h: camW * 0.5625 }, o.v ?? 0)} vignette={k === 'night' ? 0.66 : 0.5}>
      <L p={0.9}><UpperRoom f={f} k={k} winx={o.winx ?? 700} lamp={lamp} lampx={o.lampx ?? -750} swing={swing} fan={o.fan} doorShade={o.doorShade ?? 0} /></L>
      <L>
        {sl && <Sleeper who={sl.who ?? 'khalfan'} state={sl.state ?? 'sleep'} f={f} x={sx + 50} />}
        {o.shade && <g transform={`translate(${(o.shade.from ?? -1500) + ((o.shade.to ?? -700) - (o.shade.from ?? -1500)) * E.inOut(shT)},60) scale(${0.8})`}>
          <path d={`M-120,0 C-140,-300 -110,-560 -60,-660 C-40,-720 40,-720 60,-660 C110,-560 140,-300 ${120 + Math.sin(f / 8) * 14},0 Z`} fill="#06040A" opacity={0.92} />
          <ellipse cx={0} cy={-700} rx={62} ry={74} fill="#06040A" opacity={0.92} />
          {[-24, 20].map((ex) => <ellipse key={ex} cx={ex} cy={-710} rx={11} ry={8} fill="#DCE6EA" />)}
        </g>}
        {o.sitter && sitO > 0 && <Sitter x={o.sitter.x ?? sx - 220} y={o.sitter.y ?? 118} s={o.sitter.s ?? 0.42} f={f} o={sitO} beard={o.sitter.beard ?? 0} />}
        <People who={(o.who ?? []).map((w: any) => (w[3] === undefined ? [w[0], w[1], w[2], 170] : w))} f={f} tE={tE} />
      </L>
      {lamp > 0 && <Glow x={o.lampx ?? -750} y={-60} r={900} color="#FFB04A" o={0.3 * lamp} />}
      {k === 'night' && <Wash color="#0E0A30" o={0.14 + (1 - lamp) * 0.1} />}
      {k === 'dawn' && <Wash color="#6A7ACF" o={0.16} />}
      {o.sitter && sitO > 0 && <Wash color="#05030A" o={0.12 * sitO} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- close-ups and diagrams ----------
/** o.kind: ceiling (beams and the moon square), sack (a sack of dates presses on a chest), eyes (two pale eyes in the dark), toe (the little toe moves on cue),
 *  lampout (the oil lamp goes out by itself on cue), cane (the cane swings on its nail), key (an iron key slides under a pillow), stand (a closed book on its stand
 *  by a lamp), painting (our own picture, tag the year), hospital (the oil company hospital), people (100 icons, lit on cue), timer (a small timer),
 *  split (the head half in the dream, half in the room), mouth (a mouth that opens, a small whisper line), dates (a plate of dates set aside) */
export const JProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'eyes';
  const after = (d = 20) => clamp((f - tE) / d);
  const dark = ['ceiling', 'eyes', 'lampout', 'cane', 'sack', 'mouth', 'toe', 'split'].includes(k);
  const bg = k === 'hospital' ? '#9AD0E8' : k === 'people' || k === 'timer' ? '#1E1828' : k === 'painting' ? '#4A3A30' : k === 'stand' || k === 'key' || k === 'dates' ? '#5A3E2A' : '#0E0A16';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={dark ? 0.7 : 0.5}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} /></L>
      <L>
        {k === 'ceiling' && <g><rect x={-2000} y={-1400} width={4000} height={1800} fill="#3A2C38" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-2000} y={-1100 + i * 180} width={4000} height={60} fill="#2A1E26" />)}<path d={`M${200 + Math.sin(f / 60) * 20},-700 L700,-700 L760,-260 L260,-260 Z`} fill="#AFC0E8" opacity={0.3} /><Wash color="#0E0A30" o={0.2} /></g>}
        {k === 'sack' && <g><path d="M-1400,300 C-900,80 900,80 1400,300 L1400,700 L-1400,700 Z" fill="#E9E2D2" stroke="#1a0f20" strokeWidth={8} /><g transform={`translate(0,${300 - E.out(clamp(f / 26)) * 260 + Math.sin(f / 6) * 4})`}><Sack x={0} y={0} s={1.15} /></g>{[-1, 1].map((sd) => <path key={sd} d={`M${sd * 600},${180} l${sd * 80},-60`} stroke="#FFE3A6" strokeWidth={10} opacity={0.6 + Math.sin(f / 4) * 0.3} />)}</g>}
        {k === 'eyes' && <g>{[-120, 120].map((ex) => <ellipse key={ex} cx={ex} cy={-300} rx={46} ry={32 * ((f % 120) > 114 ? 0.1 : 1)} fill="#DCE6EA" />)}<Glow x={0} y={-300} r={600} color="#BFD8E8" o={0.2 + Math.sin(f / 18) * 0.05} /><path d={`M-400,${-120 + Math.sin(f / 14) * 10} C-200,-40 200,-40 400,${-120 + Math.sin(f / 14) * 10}`} stroke="#120E1A" strokeWidth={60} fill="none" /></g>}
        {k === 'toe' && <g><rect x={-2000} y={-60} width={4000} height={1200} fill="#3A2C30" /><path d="M-2000,-40 L2000,-40" stroke="#5A4438" strokeWidth={14} /></g>}
        {k === 'toe' && <Foot x={0} y={10} s={0.72} f={f} toe={o.still ? 0 : after(10)} skin="#B07550" />}
        {k === 'lampout' && <g><rect x={-2000} y={60} width={4000} height={900} fill="#4A3628" /><g transform="translate(0,60) scale(2.4)"><path d="M-110,0 Q-130,-90 0,-100 Q130,-90 110,0 Z" fill="#B8682E" stroke="#1a0f20" strokeWidth={5} />
          {(() => { const t = 1 - fromCue(o, o.out ?? true, f, at, 24, 0.4); return <g><path d={`M90,-90 C120,${-90 - 100 * t - Math.sin(f / 4) * 20 * t} 70,${-90 - 120 * t} 96,${-90 - 170 * t} C126,${-90 - 110 * t} 140,${-90 - 50 * t} 100,-90 Z`} fill="#FFD15A" opacity={t > 0.02 ? 1 : 0} />{t < 1 && <path d={`M96,-100 C80,${-160 - (1 - t) * 60} 120,${-200 - (1 - t) * 80} 96,${-260 - (1 - t) * 120}`} stroke="#9A96A6" strokeWidth={8} fill="none" opacity={(1 - t) * 0.8} />}<Glow x={96} y={-170} r={700} color="#FFB04A" o={0.5 * t} /></g>; })()}</g></g>}
        {k === 'cane' && <g><rect x={-2000} y={-1400} width={4000} height={2000} fill="#4A3A38" /><g transform={`translate(0,-650) rotate(${(o.still ? 1 : 8) * Math.sin(f / 9) * (o.still ? 0.3 : Math.exp(-f / 120))})`}><circle cx={0} cy={0} r={16} fill="#2A1E18" /><path d="M0,0 Q-90,-15 -90,60 Q-90,105 -45,105" stroke="#6A3E22" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M0,0 L14,900" stroke="#6A3E22" strokeWidth={34} strokeLinecap="round" /><path d="M8,60 L20,880" stroke="#9A6A42" strokeWidth={8} /></g><Wash color="#0E0A30" o={0.25} /></g>}
        {k === 'key' && <g><rect x={-2000} y={-100} width={4000} height={1200} fill="#C9A55A" /><path d="M-700,-120 C-700,-360 700,-360 700,-120 L700,40 L-700,40 Z" fill="#E9E2D2" stroke="#1a0f20" strokeWidth={8} /><IronKey x={-900 + E.out(clamp(f / 40)) * 700} y={-40} s={1.2} /></g>}
        {k === 'stand' && <g><rect x={-2000} y={80} width={4000} height={900} fill="#6A4A32" /><Stand x={0} y={80} s={1.6} /><g transform="translate(800,80)"><path d="M-70,0 Q-80,-55 0,-60 Q80,-55 70,0 Z" fill="#B8682E" stroke="#1a0f20" strokeWidth={4} /><path d={`M56,-56 C70,${-110 - Math.sin(f / 4) * 14} 44,-130 60,-160 C76,-126 84,-90 62,-56 Z`} fill="#FFD15A" /></g><Glow x={800} y={-60} r={900} color="#FFB04A" o={0.35} /></g>}
        {k === 'dates' && <g><rect x={-2000} y={60} width={4000} height={900} fill="#6A4A32" /><ellipse cx={0} cy={40} rx={420} ry={110} fill="#C8CCD4" stroke="#1a0f20" strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={-240 + (i % 6) * 95} cy={10 - Math.floor(i / 6) * 40 + Math.sin(f / 20 + i) * 2} rx={46} ry={26} fill="#6A2E1A" stroke="#1a0f20" strokeWidth={3} />)}<g transform={`translate(${E.out(clamp(f / 40)) * 500},0)`} /></g>}
        {k === 'painting' && <Painting x={0} y={-320} s={1.05} f={f} />}
        {k === 'hospital' && <g><rect x={-3000} y={0} width={6000} height={1000} fill="#E2C890" /><Hospital x={0} y={0} s={0.95} f={f} /></g>}
        {k === 'people' && <People100 x={0} y={-380} s={0.8} lit={Math.round((o.lit ?? 8) * after(30))} />}
        {k === 'timer' && <Timer x={0} y={-320} s={1.4} f={f} />}
        {k === 'split' && <SplitHead x={0} y={-260} s={1.15} f={f} t={after(24)} />}
        {k === 'mouth' && <g><ellipse cx={0} cy={-200} rx={700} ry={520} fill="#B07550" stroke="#1a0f20" strokeWidth={10} /><ellipse cx={0} cy={-120} rx={160} ry={40 + Math.abs(Math.sin(f / 5)) * 60} fill="#3A1418" stroke="#1a0f20" strokeWidth={8} />{[-240, 240].map((ex) => <g key={ex}><ellipse cx={ex} cy={-430} rx={110} ry={80} fill="#F4F0E6" stroke="#1a0f20" strokeWidth={8} /><circle cx={ex + Math.sin(f / 7) * 30} cy={-430} r={34} fill="#2A1A14" /><path d={`M${ex - 120},-540 L${ex + 120},-560`} stroke="#1A1210" strokeWidth={22} strokeLinecap="round" /></g>)}<path d="M-200,-250 Q0,-280 200,-250" stroke="#2A1A14" strokeWidth={26} fill="none" />{[0, 1, 2].map((j) => <path key={j} d={`M${220 + j * 70},-140 q30,${-20 - j * 10} 0,${-50 - j * 20}`} stroke="#E6E2F0" strokeWidth={8} fill="none" opacity={after(20) * (0.3 + 0.3 * Math.sin(f / 6 + j))} />)}<Wash color="#0E0A30" o={0.3} /></g>}
      </L>
      <Motes o={0.25} n={10} color={dark ? '#BFD8E8' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- uncle Saeed's sand drawing ----------
/** o.kind: fig (he draws a head and a body), dream (a dream bubble with a running figure above the body), locks (padlocks close on the body),
 *  awake (the head lights, the locks stay shut), open (one lock at the foot opens on cue) */
export const SandS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'fig';
  const after = (d = 20) => clamp((f - tE) / d);
  const drawn = k === 'fig' ? clamp(f / Math.max(40, len - 20)) : 1;
  const locksOn = k === 'fig' ? 0 : k === 'locks' ? after(30) : 1;
  const sx = -200 + Math.sin(f / 6) * 120 * (k === 'fig' ? 1 : 0.2);
  return (
    <Scene cam={move(f, len, { x: 0, y: -320, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#D9BC8A" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1400 + (i * 397) % 2800} cy={-900 + (i * 233) % 1200} r={6} fill="#B89A62" />)}</L>
      <L>
        <g transform="translate(0,-90)"><SandFig x={0} y={0} s={1.1} p={drawn} />
        {k === 'dream' && <g opacity={after(20)}><ellipse cx={420} cy={-820} rx={300} ry={170} fill="#F4EEDC" stroke="#8A6A42" strokeWidth={10} />{[0, 1, 2].map((j) => <circle key={j} cx={150 - j * 50} cy={-640 + j * 40} r={26 - j * 6} fill="#F4EEDC" stroke="#8A6A42" strokeWidth={6} />)}<g transform={`translate(${420 + Math.sin(f / 8) * 60},-800) scale(0.5)`} stroke="#8A6A42" strokeWidth={16} fill="none" strokeLinecap="round"><circle cx={0} cy={-120} r={40} /><path d={`M0,-80 L0,40 M0,40 L${-50 + Math.sin(f / 4) * 40},140 M0,40 L${50 - Math.sin(f / 4) * 40},140 M-60,-30 L60,-30`} /></g></g>}
        {[[-190, -280], [190, -280], [-120, 130], [120, 130], [0, -150]].map(([lx, ly], i) => <Lock key={i} x={lx * 1.1} y={ly * 1.1 + 60} s={0.8 * E.back(clamp(locksOn * 5 - i))} open={k === 'open' && i === 3 ? after(14) : 0} color={k === 'open' && i === 3 && after(14) > 0.5 ? '#6AC08A' : '#C9A04A'} />)}
        {(k === 'awake' || k === 'open') && <g><Glow x={0} y={-506} r={340} color="#FFE3A6" o={0.55 + Math.sin(f / 10) * 0.1} /><circle cx={0} cy={-506} r={99} fill="#FFE3A6" opacity={0.35} /></g>}</g>
        <g transform={`translate(${sx},${-760 + (k === 'fig' ? Math.cos(f / 6) * 40 : 0)}) rotate(28)`}><path d="M0,0 L0,620" stroke="#6A3E22" strokeWidth={22} strokeLinecap="round" /><path d="M-80,-90 C-100,-20 -40,40 20,30 L60,-60 Z" fill="#B87D55" stroke="#1a0f20" strokeWidth={6} /><rect x={-120} y={-160} width={150} height={110} fill="#F4F0E6" stroke="#1a0f20" strokeWidth={5} /></g>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- the world map of names ----------
/** o: pins [[x, y, cue word]], wcx, wcy, ww, v */
export const WorldS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const pins = (o.pins ?? []).map(([x, y, w]: [number, number, string], i: number) => [x, y, E.back(clamp((f - at(tw(o.n, w, 0.2 + i * 0.15))) / 12))] as [number, number, number]);
  return (
    <Scene cam={move(f, len, { x: o.wcx ?? 0, y: o.wcy ?? -500, w: o.ww ?? 3200, h: (o.ww ?? 3200) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <L><World pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- a dusk exterior of the two-storey house (the upper window lit) ----------
/** o: k, figs (number of faint figures at the upper window, appearing one after another), lit, who, cx, cw, v */
export const HouseS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night', nt = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const d = nt ? 0.5 : k === 'dusk' ? 0.15 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -520, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.7 : 0.4}>
      <Sky k={nt ? 'night' : k === 'dusk' ? 'dusk' : k === 'dawn' ? 'dawn' : 'clear'} horizon={-200} stars={nt} moon={nt ? [900, -900] : null} />
      <L p={0.2}><Hajar y={-200} color={nt ? '#2A2644' : k === 'dusk' ? '#7A4A5A' : '#8A6A7A'} seed={9} /></L>
      <L p={0.5}><Palms y={-80} n={8} s={1.1} seed={13} dark={nt ? '#1a1430' : undefined} /></L>
      <L>
        <Ground y={60} color={nt ? '#5A4A62' : '#D9AE7E'} lip={nt ? '#6E6684' : '#F2D2A0'} />
        <MudHouse x={-900} y={64} w={520} h={400} seed={3} dark={d} lit={nt ? 0.7 : 0} f={f} />
        <g transform="translate(250,64)">
          <MudHouse x={0} y={0} w={900} h={560} seed={8} dark={d} lit={0} f={f} />
          <MudHouse x={60} y={-560} w={600} h={420} seed={9} dark={d} lit={0} f={f} door={0} />
          <rect x={-40} y={-880} width={200} height={180} fill={o.lit === false ? '#141022' : '#FFC861'} stroke="#2a1420" strokeWidth={8} opacity={o.lit === false ? 1 : 0.6 + Math.sin(f / 9) * 0.15} />
          {Array.from({ length: o.figs ?? 0 }, (_, i) => <ellipse key={i} cx={10 + i * 60} cy={-770} rx={22} ry={60} fill="#2A1A14" opacity={clamp((f - tE - i * 22) / 20) * 0.75} />)}
        </g>
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {o.lit !== false && <Glow x={310} y={-730} r={500} color="#FFB04A" o={0.25} />}
      {nt && <Wash color="#141038" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the dawn mosque of the quarter ----------
export const DawnS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -460, w: 2200, h: 1238 }, o.v ?? 0)} vignette={0.45}>
      <Sky k="dawn" horizon={-200} />
      <L p={0.2}><Hajar y={-200} color="#5A5A8A" seed={6} /></L>
      <L p={0.5}><Palms y={-80} n={7} s={1.1} seed={17} /></L>
      <L><Ground y={60} color="#B89A7A" lip="#D9C0A0" /><Mosque x={0} y={64} s={1.2} lit={1} />
        {[0, 1, 2].map((j) => <circle key={j} cx={0} cy={-700} r={(120 + ((f * 3 + j * 120) % 360))} fill="none" stroke="#FFE3A6" strokeWidth={6} opacity={0.5 * (1 - ((f * 3 + j * 120) % 360) / 360)} />)}</L>
      <Wash color="#6A7ACF" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- title ----------
export const JTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -200, w: 1700, h: 956 }, 2)} vignette={0.7}>
      <L p={0.9}><UpperRoom f={f} k="night" lamp={0.5} lampx={-900} /></L>
      <L><Puppet look={MC.khalfan} pose={{ ...EMO.scared, lids: 0, wide: 1.3, eyeX: Math.sin(f / 11) * 7, open: 0.12, tremble: 0.12 }} x={300} y={150 + Math.sin(f / 9) * 2} s={1.25} rot={-90} frame={f} />
        <Sitter x={30} y={118} s={0.42} f={f} o={clamp(f / 20)} /></L>
      <Wash color="#0A0620" o={0.34} />
      <L><text x={0} y={-430} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>الجاثوم</text>
        <text x={0} y={-320} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={72} fill="#BFD8E8" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>AL-JATHOOM</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};
export const _js = { Ground };
