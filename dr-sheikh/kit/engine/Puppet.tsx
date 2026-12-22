// DR. SHEIKH copy of the Story Beyond rig: adds strings, brass eyelets, robe + bisht, masks, new headgear, wood.
// puppetcast character rig. Origin = the ground between the feet, up is negative. An adult is about 520 units tall.
// Two-bone arms and legs (IK), a face that acts (lids, brows, iris, mouth shapes, tears, sweat), period costumes,
// cel shading with a coloured rim light, and a lighting tint so a character belongs to the scene he stands in.
import React, { useId } from 'react';
import { P, clamp, frac, lerp, mix, noise, rnd } from './core';

export type Outfit = 'suit' | 'vest' | 'dress' | 'girl' | 'coat' | 'robe';
export type Hair = 'slick' | 'side' | 'short' | 'updo' | 'long' | 'braids' | 'curly' | 'bob' | 'bald' | 'braid1';
export type Look = {
  skin?: string; hair?: Hair; hairColor?: string; outfit?: Outfit; top?: string; trim?: string; vest?: string; tie?: string; bottom?: string; shoe?: string;
  hat?: 'bowler' | 'flatcap' | 'boater' | 'bonnet' | 'massar' | 'helmet' | 'pagri' | 'scarf' | 'fez' | 'ghutra' | 'tophat' | 'ming' | 'crown' | 'cone' | 'cap' | 'agal7' | 'hood' | 'band' | 'cloth' | 'circlet' | 'shawl' | 'none'; hatColor?: string; mustache?: boolean; goatee?: boolean; beard?: boolean; glasses?: boolean;
  mask?: 'sheikh' | 'palm'; living?: boolean; barefoot?: boolean; belly?: boolean; wide?: number; bigStache?: boolean; bag?: boolean; shell?: boolean; grey?: string; halfMask?: boolean; bisht?: string; sash?: string; plate?: string; patches?: boolean; tools?: boolean; veil?: string; lines?: number; stubble?: string;
  child?: boolean; pregnant?: boolean; suspenders?: string; bow?: string; eye?: string; seed?: number;
};
export type Hand = 'relaxed' | 'open' | 'fist' | 'point';

export const REST: P = {
  lean: 0, hipY: 0, headTilt: 0, headX: 0, headY: 0, turn: 0, eyeX: 0, eyeY: 0, blink: -1, lids: 0.12, wide: 1, pupil: 1,
  browUp: 0, browIn: 0, smile: 0.2, open: 0, round: 0, mouthW: 1, talk: 0, tear: 0, sweat: 0, blush: 0.35, tremble: 0, shrug: 0, glow: 0,
  lhx: -70, lhy: -204, rhx: 70, rhy: -204, lBend: 0, rBend: 0, lfx: -30, lfy: 0, rfx: 30, rfy: 0,
};

function ik(sx: number, sy: number, hx: number, hy: number, l1: number, l2: number, bend: number, side: number) {
  let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy) || 0.001;
  const max = l1 + l2 - 0.5, min = Math.abs(l1 - l2) + 4;
  if (d > max || d < min) { const nd = clamp(d, min, max); dx *= nd / d; dy *= nd / d; d = nd; hx = sx + dx; hy = sy + dy; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const mx = sx + (dx * a) / d, my = sy + (dy * a) / d;
  const sol = (b: number) => ({ ex: mx - (b * h * dy) / d, ey: my + (b * h * dx) / d });
  let b = bend;
  if (!b) { const p1 = sol(1), p2 = sol(-1); b = side * p1.ex + 0.5 * p1.ey >= side * p2.ex + 0.5 * p2.ey ? 1 : -1; }
  return { ...sol(b), hx, hy };
}
// a tapered limb segment with round ends
export const capsule = (x0: number, y0: number, r0: number, x1: number, y1: number, r1: number) => {
  const d = Math.hypot(x1 - x0, y1 - y0) || 0.001, nx = -(y1 - y0) / d, ny = (x1 - x0) / d, f = (v: number) => v.toFixed(1);
  return `M${f(x0 + nx * r0)},${f(y0 + ny * r0)} L${f(x1 + nx * r1)},${f(y1 + ny * r1)} A${r1},${r1} 0 0 0 ${f(x1 - nx * r1)},${f(y1 - ny * r1)} L${f(x0 - nx * r0)},${f(y0 - ny * r0)} A${r0},${r0} 0 0 0 ${f(x0 + nx * r0)},${f(y0 + ny * r0)} Z`;
};

type Paint = (c: string) => string;
export const Limb: React.FC<{ segs: [string, string][]; line: string }> = ({ segs, line }) => (
  <>
    {segs.map(([d], i) => <path key={`o${i}`} d={d} fill={line} stroke={line} strokeWidth={5.5} strokeLinejoin="round" />)}
    {segs.map(([d, c], i) => <path key={i} d={d} fill={c} />)}
  </>
);

// cel shading: shadow base, the light colour offset toward the light, a thin rim of scene light on the lit edge
const Cel: React.FC<{ d: string; fill: string; light: number; rim?: string; line: string; k?: number; children?: React.ReactNode }> = ({ d, fill, light, rim, line, k = 18, children }) => {
  const id = 'c' + useId().replace(/:/g, '');
  return (
    <g>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={mix(fill, '#24093f', 0.24)} />
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={fill} transform={`translate(${light * k},${-k * 0.35})`} />
        {children}
        {rim && <path d={d} fill="none" stroke={rim} strokeWidth={9} transform={`translate(${-light * 3},2)`} opacity={0.65} />}
      </g>
      <path d={d} fill="none" stroke={line} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

export const HandShape: React.FC<{ kind: Hand; skin: string; line: string; ang: number; side: number }> = ({ kind, skin, line, ang, side }) => {
  // drawn pointing along +x from the wrist
  const thumb = side > 0 ? -1 : 1;
  const parts: string[] = kind === 'open'
    ? [capsule(2, 0, 13, 13, 0, 13), capsule(14, -9, 5.4, 31, -13, 4.6), capsule(16, -2, 5.6, 36, -3, 4.8), capsule(16, 5, 5.4, 34, 8, 4.6), capsule(13, 11, 5, 26, 17, 4.2), capsule(6, thumb * 9, 6, 15, thumb * 25, 4.8)]
    : kind === 'point' ? [capsule(2, 0, 13.5, 15, 0, 14), capsule(18, thumb * 6, 6, 44, thumb * 6, 5), capsule(6, thumb * 11, 6, 19, thumb * 14, 5)]
    : kind === 'fist' ? [capsule(3, 0, 14, 16, 0, 15), capsule(7, thumb * 9, 6.5, 22, thumb * 5, 5.5)]
    : [capsule(2, 0, 12, 20, 1, 11), capsule(5, thumb * 7, 6, 18, thumb * 14, 4.6)];
  return <g transform={`rotate(${ang})`}><Limb segs={parts.map((d) => [d, skin] as [string, string])} line={line} /></g>;
};

const E_out = (u: number) => 1 - Math.pow(1 - u, 2.4);
const HEAD = 'M-55,-8 C-57,-82 57,-82 55,-8 C55,30 32,62 0,65 C-32,62 -55,30 -55,-8 Z';
const HEAD_CHILD = 'M-58,-6 C-60,-84 60,-84 58,-6 C60,34 34,58 0,60 C-34,58 -60,34 -58,-6 Z';
const HAIR_BACK: Partial<Record<Hair, string>> = {
  long: 'M-60,-20 C-82,-96 82,-96 60,-20 C72,30 84,70 70,98 Q40,84 36,60 L-36,60 Q-40,84 -70,98 C-84,70 -72,30 -60,-20 Z',
  updo: 'M-66,-6 C-96,-52 -66,-92 -30,-86 C-34,-124 34,-124 30,-86 C66,-92 96,-52 66,-6 C74,18 58,38 46,36 L-46,36 C-58,38 -74,18 -66,-6 Z',
  braids: 'M-58,-20 C-78,-92 78,-92 58,-20 L56,30 L-56,30 Z',
  braid1: 'M-58,-20 C-78,-92 78,-92 58,-20 L54,14 L-54,14 Z',
  bob: 'M-62,-20 C-84,-96 84,-96 62,-20 L70,34 Q52,56 34,38 L-34,38 Q-52,56 -70,34 Z',
  curly: 'M-62,-8 C-90,-20 -80,-60 -62,-62 C-70,-90 -30,-98 -18,-84 C-6,-104 30,-98 36,-80 C62,-92 84,-62 66,-48 C88,-36 82,-6 62,-6 Z',
};
const HAIR_FRONT: Partial<Record<Hair, string>> = {
  slick: 'M-56,-6 C-66,-76 -20,-88 8,-84 C46,-82 66,-56 56,-4 C50,-24 46,-38 36,-44 C10,-38 -16,-46 -28,-58 C-36,-42 -48,-32 -56,-6 Z',
  side: 'M-57,0 C-68,-78 -16,-92 14,-86 C54,-82 68,-52 57,2 C52,-20 46,-36 34,-42 C0,-26 -28,-36 -40,-46 C-50,-32 -54,-20 -57,0 Z',
  short: 'M-55,-14 C-62,-78 62,-78 55,-14 C46,-44 28,-50 0,-50 C-28,-50 -46,-44 -55,-14 Z',
  updo: 'M-56,-2 C-70,-70 -30,-92 4,-84 C40,-92 72,-66 56,-2 C48,-36 28,-52 6,-50 C-8,-34 -36,-34 -56,-2 Z',
  long: 'M-57,0 C-68,-74 -24,-90 2,-84 C34,-92 70,-70 57,0 C50,-34 30,-54 4,-58 C-12,-38 -40,-32 -57,0 Z',
  braids: 'M-57,-4 C-66,-78 66,-78 57,-4 C46,-40 24,-52 0,-54 C-24,-52 -46,-40 -57,-4 Z',
  braid1: 'M-57,-4 C-70,-82 66,-82 57,-4 C48,-36 30,-50 12,-54 C-4,-36 -36,-30 -57,-4 Z',
  bob: 'M-57,0 C-68,-86 68,-86 57,0 C50,-34 40,-46 30,-48 L-34,-44 C-46,-36 -54,-20 -57,0 Z',
  curly: 'M-56,-14 C-66,-48 -46,-66 -30,-58 C-26,-80 6,-80 10,-62 C30,-78 62,-62 56,-14 C46,-40 30,-40 20,-38 C6,-52 -12,-46 -16,-38 C-32,-50 -52,-36 -56,-14 Z',
};

export type PuppetProps = {
  look?: Look; pose?: P; x?: number; y?: number; s?: number; frame?: number; light?: 1 | -1; rim?: string;
  tint?: string; tintK?: number; handL?: Hand; handR?: Hand; holdL?: React.ReactNode; holdR?: React.ReactNode;
  shadow?: boolean; opacity?: number; legs?: boolean; rot?: number;
  /** strings: colour; cut = 0..1 per string (0 whole, 1 fully fallen); top = how high they rise; lean = sideways drift at the top; bar = draw the control bar */
  strings?: { color?: string; top?: number; lean?: number; bar?: boolean; cut?: { head?: number; l?: number; r?: number; sl?: number; sr?: number }; w?: number } | null;
  wood?: number;
};

export const Puppet: React.FC<PuppetProps> = ({ look = {}, pose = {}, x = 0, y = 0, s = 1, frame = 0, light = -1, rim, tint, tintK = 0, handL = 'relaxed', handR = 'relaxed', holdL, holdR, shadow = true, opacity = 1, legs = true, rot = 0, strings, wood = 0 }) => {
  const p: P = { ...REST, ...pose };
  const seed = look.seed ?? 1, child = !!look.child;
  const col: Paint = (c) => { const w = wood ? mix(c, '#9A5E2A', wood * 0.86) : c; return tint ? mix(w, tint, tintK) : w; };
  const skin = col(look.skin || '#F4C29C'), hairC = col(look.hairColor || '#3B2418'), outfit = look.outfit || 'suit';
  const top = col(look.top || '#2F3A5F'), trim = col(look.trim || '#F3E7CF'), vest = col(look.vest || '#7C4A33'), tie = col(look.tie || '#A8323E');
  const bottom = col(look.bottom || '#2A2C44'), shoe = col(look.shoe || '#2B1B18'), eyeC = col(look.eye || '#4A2F22');
  const line = mix(col('#3a1c22'), '#000000', 0.15), skinLine = mix(skin, '#5a1f1a', 0.5);
  const rimC = rim ? mix(rim, tint || rim, tint ? tintK * 0.3 : 0) : undefined;

  const uid = 'p' + useId().replace(/:/g, '');
  const t = frame / 30;
  const breath = Math.sin(t * 1.9 + seed) * 2.2;
  const sway = noise(t * 0.4, seed) * 1.1;
  const tremble = p.tremble ? noise(frame * 0.9, seed + 5) * 3.2 * p.tremble : 0;
  let blink = p.blink;
  if (blink < 0) { const period = 70 + Math.floor(rnd(seed * 3.1) * 70), ph = (frame + Math.floor(rnd(seed) * period)) % period; blink = ph < 2 ? ph / 2 : ph < 3 ? 1 : ph < 5 ? 1 - (ph - 3) / 2 : 0; }
  const lids = clamp(p.lids + blink * (1 - p.lids));
  const talk = clamp(p.talk);
  const tf = Math.floor(frame / 2) * 2;
  const talkOpen = talk > 0.01 ? clamp(0.1 + 0.8 * Math.abs(Math.sin(tf * 0.44 + seed)) * (0.5 + 0.5 * Math.abs(Math.sin(tf * 0.15 + seed * 2)))) * talk : 0;
  const open = clamp(Math.max(p.open, talkOpen));
  const round = talk > 0.01 ? clamp(Math.max(p.round, Math.sin(tf * 0.21 + seed) * 0.9)) : p.round;

  const turn = clamp(p.turn, -1, 1), at = Math.abs(turn), face = turn >= 0 ? 1 : -1;
  const hipY = -214 + p.hipY + (child ? 34 : 0);
  const legLen = child ? 84 : 100;
  const tl = child ? 128 : 166; // torso length
  const lr = ((p.lean + sway) * Math.PI) / 180, cs = Math.cos(lr), sn = Math.sin(lr);
  const T = (px: number, py: number) => ({ x: px * cs - py * sn, y: hipY + px * sn + py * cs });
  const wk = (look.wide ?? 1) * (child ? 0.84 : 1) * (1 - at * 0.13); // torso width
  const shL = T(-50 * wk, -tl + 18 - breath - p.shrug * 16), shR = T(50 * wk, -tl + 18 - breath - p.shrug * 16);
  const neck = T(0, -tl - breath);
  const au = child ? 66 : 84, af = child ? 62 : 80;
  const hand = (hx: number, hy: number) => ({ x: hx + tremble, y: hy + (child ? 44 : 0) - breath * 0.6 });
  const hl = hand(p.lhx, p.lhy), hr = hand(p.rhx, p.rhy);
  const aL = ik(shL.x, shL.y, hl.x, hl.y, au, af, p.lBend, -1), aR = ik(shR.x, shR.y, hr.x, hr.y, au, af, p.rBend, 1);
  const hpL = T(-24 * wk, 0), hpR = T(24 * wk, 0);
  const knee = (side: number) => (at > 0.35 ? -face : side > 0 ? -1 : 1);
  const gL = ik(hpL.x, hpL.y, p.lfx, p.lfy - 14, legLen, legLen - 3, knee(-1), -1);
  const gR = ik(hpR.x, hpR.y, p.rfx, p.rfy - 14, legLen, legLen - 3, knee(1), 1);
  const ang = (a: any) => (Math.atan2(a.hy - a.ey, a.hx - a.ex) * 180) / Math.PI;

  const sleeveK = outfit === 'robe' && look.bisht ? col(look.bisht) : top;
  const upperR: [number, number] = outfit === 'dress' ? [27, 14] : outfit === 'girl' ? [22, 12] : outfit === 'robe' ? [27, 23] : [19, 15];
  const upperC = sleeveK;
  const arm = (a: any, sh: any, side: number, kind: Hand, hold: React.ReactNode, k: number) => {
    const cuffX = lerp(a.ex, a.hx, 0.88), cuffY = lerp(a.ey, a.hy, 0.88);
    return (
      <g key={side}>
        <Limb line={line} segs={[
          [capsule(sh.x, sh.y, upperR[0] * k, a.ex, a.ey, upperR[1] * k), mix(upperC, '#24093f', side === light ? 0 : 0.16)],
          [outfit === 'robe' ? capsule(a.ex, a.ey, 22 * k, lerp(a.ex, a.hx, 0.8), lerp(a.ey, a.hy, 0.8), 25 * k) : capsule(a.ex, a.ey, 15.5 * k, cuffX, cuffY, 12 * k), mix(sleeveK, '#24093f', side === light ? 0.04 : 0.2)],
        ]} />
        {(outfit === 'suit' || outfit === 'coat') && <path d={capsule(lerp(a.ex, a.hx, 0.8), lerp(a.ey, a.hy, 0.8), 12.5 * k, cuffX, cuffY, 12.5 * k)} fill={trim} stroke={line} strokeWidth={2} />}
        {outfit === 'robe' && <><path d={capsule(lerp(a.ex, a.hx, 0.72), lerp(a.ey, a.hy, 0.72), 11, lerp(a.ex, a.hx, 0.95), lerp(a.ey, a.hy, 0.95), 11)} fill={top} stroke={line} strokeWidth={2} />
          {(() => { const ux = Math.cos((ang(a) * Math.PI) / 180), uy = Math.sin((ang(a) * Math.PI) / 180), mx = lerp(a.ex, a.hx, 0.86), my2 = lerp(a.ey, a.hy, 0.86); return <path d={`M${mx - uy * 26},${my2 + ux * 26} L${mx + uy * 26},${my2 - ux * 26}`} stroke={line} strokeWidth={14} strokeLinecap="round" />; })()}
          {(() => { const ux = Math.cos((ang(a) * Math.PI) / 180), uy = Math.sin((ang(a) * Math.PI) / 180), mx = lerp(a.ex, a.hx, 0.86), my2 = lerp(a.ey, a.hy, 0.86); return <path d={`M${mx - uy * 26},${my2 + ux * 26} L${mx + uy * 26},${my2 - ux * 26}`} stroke={trim} strokeWidth={8} strokeLinecap="round" />; })()}</>}
        {outfit === 'vest' && <path d={capsule(lerp(a.ex, a.hx, 0.76), lerp(a.ey, a.hy, 0.76), 13.5 * k, cuffX, cuffY, 13.5 * k)} fill={mix(top, '#24093f', 0.12)} stroke={line} strokeWidth={2} />}
        {rimC && side === light && <path d={`M${sh.x + light * 15},${sh.y} L${a.ex + light * 13},${a.ey} L${a.hx + light * 9},${a.hy}`} stroke={rimC} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.55} />}
        <g transform={`translate(${a.hx},${a.hy}) scale(${child ? 0.82 : 1})`}>{hold}<HandShape kind={kind} skin={skin} line={skinLine} ang={ang(a)} side={side} /></g>
      </g>
    );
  };
  const farSide = at > 0.3 ? -face : 0;
  const arms = [arm(aL, shL, -1, handL, holdL, 1), arm(aR, shR, 1, handR, holdR, 1)];

  // ---- legs and shoes
  const shoeAt = (g: any, side: number) => {
    const dir = at > 0.25 ? face : side;
    if (look.barefoot) return <g transform={`translate(${g.hx},${g.hy + 14})`}>
      {p.glow > 0.02 && <><ellipse cx={8 * dir} cy={-6} rx={70 * p.glow} ry={44 * p.glow} fill="#FFD34E" opacity={0.28 * p.glow} /><ellipse cx={8 * dir} cy={-6} rx={42} ry={24} fill="#FFE9A0" opacity={0.5 * p.glow} /></>}
      <path d={`M${-9 * dir},-24 C${-14 * dir},-8 ${-14 * dir},0 ${-8 * dir},0 L${26 * dir},0 C${33 * dir},-3 ${27 * dir},-11 ${18 * dir},-12 C${12 * dir},-13 ${9 * dir},-18 ${8 * dir},-26 Z`} fill={mix(skin, '#FFD34E', clamp(p.glow) * 0.75)} stroke={skinLine} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${17 * dir},-1 l${-1 * dir},-5 M${22 * dir},-1 l${-1 * dir},-5`} stroke={skinLine} strokeWidth={2} /></g>;
    return <g transform={`translate(${g.hx},${g.hy + 14})`}>
      <path d={`M${-16 * dir},-26 C${-22 * dir},-8 ${-22 * dir},0 ${-14 * dir},0 L${30 * dir},0 C${38 * dir},-4 ${30 * dir},-18 ${14 * dir},-19 L${10 * dir},-28 Z`} fill={shoe} stroke={line} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${-2 * dir},-15 Q${12 * dir},-17 ${24 * dir},-11`} stroke={rimC || mix(shoe, '#ffffff', 0.35)} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>;
  };
  const legColor = outfit === 'girl' ? (look.barefoot ? skin : col('#EFE3D3')) : outfit === 'dress' ? top : bottom;
  const legSeg = (hp: any, g: any, side: number) => (
    <g key={side}>
      <Limb line={line} segs={[
        [capsule(hp.x, hp.y, outfit === 'girl' ? 17 : 25, g.ex, g.ey, outfit === 'girl' ? 12 : 17), mix(legColor, '#24093f', side === light ? 0 : 0.2)],
        [capsule(g.ex, g.ey, outfit === 'girl' ? 12 : 17, g.hx, g.hy, outfit === 'girl' ? 9 : 14), mix(legColor, '#24093f', side === light ? 0.04 : 0.24)],
      ]} />
      {shoeAt(g, side)}
    </g>
  );
  const skirtL = Math.min(p.lfx, p.rfx), skirtR = Math.max(p.lfx, p.rfx);
  const skirtSw = noise(t * 1.4, seed + 9) * 6 - p.lean * 1.2;
  const waist = T(0, -tl * 0.36);
  const hem = outfit === 'girl' ? -86 : -20;
  const skirtD = outfit === 'girl'
    ? `M${waist.x - 36},${waist.y} L${waist.x + 36},${waist.y} C${waist.x + 52},${waist.y + 40} ${skirtR + 40 + skirtSw},${hem - 20} ${skirtR + 40 + skirtSw},${hem} Q${(skirtL + skirtR) / 2},${hem + 18} ${skirtL - 40 + skirtSw},${hem} C${skirtL - 40},${hem - 20} ${waist.x - 52},${waist.y + 40} ${waist.x - 36},${waist.y} Z`
    : `M${waist.x - 40},${waist.y} L${waist.x + 40},${waist.y} C${waist.x + 62 + (look.pregnant && face > 0 ? 18 : 0)},${waist.y + 44} ${skirtR + 40 + skirtSw},${hem - 80} ${skirtR + 56 + skirtSw},${hem} Q${(skirtL + skirtR) / 2},${hem + 24} ${skirtL - 56 + skirtSw},${hem} C${skirtL - 40 + skirtSw},${hem - 80} ${waist.x - 62 - (look.pregnant && face < 0 ? 18 : 0)},${waist.y + 44} ${waist.x - 40},${waist.y} Z`;

  // ---- torso (local coordinates: origin = hip)
  const W2 = (v: number) => v * wk;
  const longCoat = outfit === 'coat' ? 66 : outfit === 'suit' ? 40 : outfit === 'vest' ? 6 : 0;
  const torsoD = outfit === 'dress' || outfit === 'girl'
    ? `M${W2(-26)},${-tl - 2} C${W2(-54)},${-tl} ${W2(-60)},${-tl + 22} ${W2(-50)},${-tl + 50} C${W2(-42)},${-tl * 0.55} ${W2(-34)},${-tl * 0.45} ${W2(-37)},${-tl * 0.3} L${W2(37)},${-tl * 0.3} C${W2(34)},${-tl * 0.45} ${W2(42)},${-tl * 0.55} ${W2(50)},${-tl + 50} C${W2(60)},${-tl + 22} ${W2(54)},${-tl} ${W2(26)},${-tl - 2} Z`
    : `M${W2(-28)},${-tl - 2} C${W2(-62)},${-tl + 2} ${W2(-66)},${-tl + 30} ${W2(-56)},${-tl + 62} C${W2(-46)},${-tl * 0.45} ${W2(-48)},${-tl * 0.2} ${W2(-54)},${longCoat} Q0,${longCoat + 12} ${W2(54)},${longCoat} C${W2(48)},${-tl * 0.2} ${W2(46)},${-tl * 0.45} ${W2(56)},${-tl + 62} C${W2(66)},${-tl + 30} ${W2(62)},${-tl + 2} ${W2(28)},${-tl - 2} Z`;
  const cxT = turn * 16;
  const hipX = 0, rw = child ? 0.8 : 1;
  const robeHem = -16, rl = Math.min(p.lfx, p.rfx, -26 * rw) - 34 * rw + skirtSw, rr = Math.max(p.lfx, p.rfx, 26 * rw) + 34 * rw + skirtSw;
  const robeD = `M${W2(-52)},${hipY - 26} L${W2(52)},${hipY - 26} C${W2(62)},${hipY + 50} ${rr - 6},${robeHem - 60} ${rr},${robeHem} Q${(rl + rr) / 2},${robeHem + 16} ${rl},${robeHem} C${rl + 6},${robeHem - 60} ${W2(-62)},${hipY + 50} ${W2(-52)},${hipY - 26} Z`;
  const flap = (sd: number) => { const e = sd < 0 ? rl - 20 : rr + 20, i = lerp((rl + rr) / 2, sd < 0 ? rl : rr, 0.52); return `M${W2(sd * 60)},${hipY - 40} L${W2(sd * 24) + cxT * 0.5},${hipY - 40} C${W2(sd * 26)},${hipY + 60} ${i},${robeHem - 70} ${i},${robeHem - 2} Q${(e + i) / 2},${robeHem + 12} ${e},${robeHem - 4} C${e - sd * 4},${robeHem - 90} ${W2(sd * 70)},${hipY + 30} ${W2(sd * 60)},${hipY - 40} Z`; };
  const flapEdge = (sd: number) => { const i = lerp((rl + rr) / 2, sd < 0 ? rl : rr, 0.52); return `M${W2(sd * 24) + cxT * 0.5},${hipY - 40} C${W2(sd * 26)},${hipY + 60} ${i},${robeHem - 70} ${i},${robeHem - 2}`; };
  const robeSkirt = outfit === 'robe' && <g>
    <Cel d={robeD} fill={top} light={light} rim={rimC} line={line} k={26}>
      <path d={`M${(rl + rr) / 2 - 14},${hipY + 20} L${(rl + rr) / 2 - 24},${robeHem + 20} M${(rl + rr) / 2 + 18},${hipY + 30} L${(rl + rr) / 2 + 30},${robeHem + 20}`} stroke="#24093f" strokeWidth={7} opacity={0.2} fill="none" />
      <path d={`M${rl - 20},${robeHem - 12} Q${(rl + rr) / 2},${robeHem + 6} ${rr + 20},${robeHem - 12}`} stroke={trim} strokeWidth={9} fill="none" opacity={0.9} />
      {look.patches && [[-30, -120, 34], [22, -70, 40], [-12, -40, 30], [34, -140, 26]].map(([px, py, ps], i) => <g key={i}><rect x={px} y={py} width={ps} height={ps} fill={mix(top, i % 2 ? '#C9812E' : '#4A3F8C', 0.45)} stroke={trim} strokeWidth={3} strokeDasharray="6 5" transform={`rotate(${i * 13 - 14} ${px} ${py})`} /></g>)}
    </Cel>
    {look.bisht && [-1, 1].map((sd) => <g key={sd}><Cel d={flap(sd)} fill={col(look.bisht!)} light={light} rim={rimC} line={line} k={18} /><path d={flapEdge(sd)} stroke={line} strokeWidth={13} fill="none" /><path d={flapEdge(sd)} stroke={trim} strokeWidth={8} fill="none" /></g>)}
  </g>;
  const robeBody = `M${W2(-28)},${-tl - 2} C${W2(-64)},${-tl + 2} ${W2(-70)},${-tl + 28} ${W2(-62)},${-tl + 60} C${W2(-54)},${-tl * 0.45} ${W2(-54)},${-tl * 0.2} ${W2(-56)},-22 Q0,-10 ${W2(56)},-22 C${W2(54)},${-tl * 0.2} ${W2(54)},${-tl * 0.45} ${W2(62)},${-tl + 60} C${W2(70)},${-tl + 28} ${W2(64)},${-tl + 2} ${W2(28)},${-tl - 2} Z`;
  const bishtHalf = (sd: number) => `M${W2(sd * 22) + cxT * 0.4},${-tl - 6} C${W2(sd * 66)},${-tl - 2} ${W2(sd * 76)},${-tl + 28} ${W2(sd * 66)},${-tl + 62} C${W2(sd * 58)},${-tl * 0.45} ${W2(sd * 58)},${-tl * 0.2} ${W2(sd * 61)},-34 L${W2(sd * 24) + cxT * 0.5},-34 C${W2(sd * 20) + cxT},${-tl * 0.4} ${W2(sd * 20) + cxT},${-tl * 0.7} ${W2(sd * 22) + cxT * 0.4},${-tl - 6} Z`;
  const bishtEdge = (sd: number) => `M${W2(sd * 22) + cxT * 0.4},${-tl - 6} C${W2(sd * 20) + cxT},${-tl * 0.7} ${W2(sd * 20) + cxT},${-tl * 0.4} ${W2(sd * 24) + cxT * 0.5},-34`;
  const torso = (
    <g transform={`translate(0,${hipY}) rotate(${p.lean + sway}) scale(1,${(tl + breath) / tl})`}>
      <Cel d={outfit === 'robe' ? robeBody : torsoD} fill={top} light={light} rim={rimC} line={line} k={24} />
      {outfit === 'robe' && <g>
        <path d={`M${cxT},${-tl + 6} L${cxT},${-tl + 74}`} stroke={mix(top, '#24093f', 0.3)} strokeWidth={4} />
        <path d={`M${W2(-56)},-52 Q${cxT},-38 ${W2(56)},-52 L${W2(56)},-24 Q${cxT},-10 ${W2(-56)},-24 Z`} fill={col(look.sash || '#C9812E')} stroke={line} strokeWidth={3} />
        {look.belly && <><Cel d={`M${W2(-54)},-70 C${W2(-66)},-128 ${W2(66)},-128 ${W2(54)},-70 C${W2(74)},-10 ${W2(40)},14 ${cxT},14 C${W2(-40)},14 ${W2(-74)},-10 ${W2(-54)},-70 Z`} fill={top} light={light} rim={rimC} line={line} k={18} /><path d={`M${W2(-60)},-56 Q${cxT},-26 ${W2(60)},-56 L${W2(62)},-22 Q${cxT},12 ${W2(-62)},-22 Z`} fill={col(look.sash || '#B3262E')} stroke={line} strokeWidth={3} /><path d={`M${W2(-34)},-30 L${W2(-46)},52 L${W2(-22)},44 L${W2(-18)},-22 Z`} fill={mix(col(look.sash || '#B3262E'), '#24093f', 0.18)} stroke={line} strokeWidth={3} strokeLinejoin="round" /></>}
        {look.plate && <g><path d={`M${cxT - 40},${-tl + 26} Q${cxT},${-tl + 6} ${cxT + 40},${-tl + 26} L${cxT + 34},${-tl + 84} Q${cxT},${-tl + 116} ${cxT - 34},${-tl + 84} Z`} fill={col(look.plate)} stroke={line} strokeWidth={3} strokeLinejoin="round" />{[0, 1, 2].map((r) => [-1, 0, 1].map((c) => <path key={`${r}${c}`} d={`M${cxT + c * 21},${-tl + 34 + r * 20} l9,9 l-9,9 l-9,-9 Z`} fill={mix(col(look.plate!), '#ffffff', 0.35)} stroke={line} strokeWidth={1.5} />))}</g>}
        {look.patches && [[-44, -130, 30], [10, -100, 34], [-30, -84, 24]].map(([px, py, ps], i) => <rect key={i} x={px + cxT} y={py} width={ps} height={ps} fill={mix(top, i % 2 ? '#C9812E' : '#4A3F8C', 0.45)} stroke={trim} strokeWidth={3} strokeDasharray="6 5" transform={`rotate(${i * 11 - 9} ${px} ${py})`} />)}
        {look.bisht && [-1, 1].map((sd) => <g key={sd}><Cel d={bishtHalf(sd)} fill={col(look.bisht!)} light={light} rim={rimC} line={line} k={16} /><path d={bishtEdge(sd)} stroke={line} strokeWidth={15} fill="none" /><path d={bishtEdge(sd)} stroke={trim} strokeWidth={10} fill="none" /><path d={bishtEdge(sd)} stroke={mix(trim, '#7a3a10', 0.5)} strokeWidth={2.5} strokeDasharray="5 6" fill="none" /></g>)}
        {look.bag && <g><path d={`M${W2(-44)},${-tl + 12} L${W2(52)},-26`} stroke={line} strokeWidth={17} /><path d={`M${W2(-44)},${-tl + 12} L${W2(52)},-26`} stroke={col('#8A5230')} strokeWidth={11} />
          <path d={`M${W2(30)},-40 h50 q8,0 8,8 v44 q0,10 -10,10 h-46 q-10,0 -10,-10 v-44 q0,-8 8,-8 Z`} fill={col('#8A5230')} stroke={line} strokeWidth={3.5} /><path d={`M${W2(24)},-32 q31,42 62,0`} fill={col('#A4683E')} stroke={line} strokeWidth={3} /><circle cx={W2(24) + 31} cy={-10} r={5} fill={col('#F0D9A0')} stroke={line} strokeWidth={2} /></g>}
        {look.tools && <g>{/* the healer's roll on the sash: thread spools and curved needles */}
          {[-1, 1].map((sd) => <g key={sd} transform={`translate(${cxT + sd * 30},-36)`}><rect x={-9} y={-13} width={18} height={26} rx={3} fill={col(sd < 0 ? '#F4C64E' : '#E9E2D0')} stroke={line} strokeWidth={2.5} /><path d="M-11,-13 h22 M-11,13 h22" stroke={col('#6B3F24')} strokeWidth={5} strokeLinecap="round" /></g>)}
          <path d={`M${cxT - 10},-26 q10,-26 20,0`} stroke={col('#F7F2E2')} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={cxT} cy={-36} r={9} fill={col('#EFE8DA')} stroke={line} strokeWidth={2.5} /></g>}
      </g>}
      {(outfit === 'suit' || outfit === 'coat') && <g>
        <path d={`M${cxT - 22},${-tl} L${cxT},${-tl + 74} L${cxT + 22},${-tl} Z`} fill={trim} stroke={line} strokeWidth={2} />
        <path d={`M${cxT - 24},${-tl + 40} L${cxT},${-tl + 74} L${cxT + 24},${-tl + 40} L${cxT + 28},${-34} L${cxT},${-18} L${cxT - 28},${-34} Z`} fill={vest} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M${cxT - 22},${-tl - 4} L${cxT - 44},${-tl + 40} L${cxT - 30},${-tl + 44} L${cxT - 38},${-tl + 60} L${cxT - 2},${-tl + 96} L${cxT - 12},${-tl + 56} Z`} fill={mix(top, '#ffffff', 0.1)} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M${cxT + 22},${-tl - 4} L${cxT + 44},${-tl + 40} L${cxT + 30},${-tl + 44} L${cxT + 38},${-tl + 60} L${cxT + 2},${-tl + 96} L${cxT + 12},${-tl + 56} Z`} fill={mix(top, '#24093f', 0.18)} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M${cxT - 7},${-tl + 12} L${cxT + 7},${-tl + 12} L${cxT + 10},${-tl + 58} L${cxT},${-tl + 70} L${cxT - 10},${-tl + 58} Z`} fill={tie} stroke={line} strokeWidth={2.5} />
        {[0, 1, 2].map((i) => <circle key={i} cx={cxT} cy={-tl + 88 + i * 20} r={4.2} fill="#F2C65A" stroke={line} strokeWidth={1.5} />)}
        <path d={`M${cxT},${-tl + 108} Q${cxT + 20},${-tl + 134} ${cxT + 28},${-tl + 112}`} stroke="#F2C65A" strokeWidth={3.5} fill="none" />
      </g>}
      {outfit === 'vest' && <g>
        <path d={`M${W2(-46)},${-tl + 6} L${cxT - 14},${-tl + 8} L${cxT},${-tl + 70} L${cxT + 14},${-tl + 8} L${W2(46)},${-tl + 6} L${W2(48)},${-8} L${cxT},${4} L${W2(-48)},${-8} Z`} fill={vest} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
        {look.suspenders && <path d={`M${W2(-30)},${-tl + 2} L${W2(-24)},0 M${W2(30)},${-tl + 2} L${W2(24)},0`} stroke={col(look.suspenders)} strokeWidth={10} />}
        {[0, 1, 2].map((i) => <circle key={i} cx={cxT} cy={-tl + 84 + i * 24} r={4} fill={mix(vest, '#ffffff', 0.4)} />)}
      </g>}
      {(outfit === 'dress' || outfit === 'girl') && <g>
        <rect x={W2(-40)} y={-tl * 0.37} width={W2(80)} height={16} rx={7} fill={col(look.bow || '#D9A441')} stroke={line} strokeWidth={2.5} />
        {outfit === 'dress' ? <>
          <path d={`M${cxT - 26},${-tl + 8} Q${cxT},${-tl + 62} ${cxT + 26},${-tl + 8}`} fill="none" stroke={trim} strokeWidth={11} strokeLinecap="round" />
          <ellipse cx={cxT} cy={-tl + 44} rx={9} ry={12} fill="#F2C65A" stroke={line} strokeWidth={2.5} />
        </> : <path d={`M${cxT - 36},${-tl} L${cxT},${-tl + 44} L${cxT + 36},${-tl} Z`} fill={trim} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />}
        {look.shell && <g><path d={`M${cxT - 24},${-tl + 2} Q${cxT},${-tl + 62} ${cxT + 24},${-tl + 2}`} stroke={col('#6B3F24')} strokeWidth={3.5} fill="none" /><path d={`M${cxT},${-tl + 26} c14,2 16,20 0,26 c-16,-6 -14,-24 0,-26 Z`} fill={col('#FFF3E4')} stroke={line} strokeWidth={2.4} /></g>}
      </g>}
    </g>
  );

  // ---- head
  const headD = child ? HEAD_CHILD : HEAD;
  const hsc = child ? 1.06 : 1;
  const hx = neck.x + p.headX + turn * 8 + tremble * 0.6, hy = neck.y - (child ? 50 : 54) + p.headY;
  const headRot = p.headTilt + sway * 0.7 + talk * Math.sin(frame * 0.22 + seed) * 2 + p.lean * 0.35;
  const hair: Hair = look.hair || 'short';
  const fx = turn * 19;
  const eyeY = child ? 4 : -4, eyeDX = child ? 24 : 22;
  const browC = mix(hairC, '#000000', 0.2);
  const eye = (side: number) => {
    const far = side === -face && at > 0.15;
    const w = (child ? 17.5 : 12.5) * p.wide * (far ? 1 - at * 0.3 : 1), h = (child ? 17.5 : 11) * p.wide;
    const ex = fx + side * eyeDX * (far ? 1 - at * 0.25 : 1);
    const ix = ex + p.eyeX * w * 0.36 + turn * 2, iy = eyeY + p.eyeY * h * 0.34;
    const lidY = eyeY - h + 2 * h * lids;
    const squint = clamp((p.smile - 0.45) * 1.4) * h * 0.55;
    const cid = `${uid}e${side + 1}`;
    const closed = lids > 0.9;
    return (
      <g key={side}>
        {closed ? <path d={`M${ex - w},${eyeY + 1} Q${ex},${eyeY + (p.smile > 0.4 ? -9 : 9)} ${ex + w},${eyeY + 1}`} stroke={line} strokeWidth={4.5} fill="none" strokeLinecap="round" /> : <g>
          <defs><clipPath id={cid}><ellipse cx={ex} cy={eyeY} rx={w} ry={h} /></clipPath></defs>
          <ellipse cx={ex} cy={eyeY} rx={w} ry={h} fill={col('#FFFBF4')} />
          <g clipPath={`url(#${cid})`}>
            <circle cx={ix} cy={iy} r={(child ? 12.5 : 8.2) * (0.72 + 0.28 * p.pupil)} fill={eyeC} />
            <circle cx={ix} cy={iy} r={(child ? 7 : 4.4) * p.pupil} fill="#14080a" />
            <circle cx={ix + 3} cy={iy - 3.4} r={2.8} fill="#fff" />
            {p.tear > 0.2 && <><circle cx={ix - 3.4} cy={iy + 3.2} r={1.8} fill="#fff" /><ellipse cx={ex} cy={eyeY + h - 1} rx={w} ry={3.5} fill="#BFE6FF" opacity={0.7 * p.tear} /></>}
            <rect x={ex - w - 2} y={eyeY - h - 4} width={2 * w + 4} height={Math.max(0, lidY - (eyeY - h) + 4)} fill={mix(skin, '#8a3b2a', 0.12)} />
            {squint > 0.5 && <ellipse cx={ex} cy={eyeY + h + (h - squint)} rx={w * 1.5} ry={h} fill={skin} />}
          </g>
          <path d={`M${ex - w},${Math.max(eyeY - 2, lidY)} Q${ex},${lidY - (1 - lids) * 5} ${ex + w},${Math.max(eyeY - 2, lidY)}`} stroke={line} strokeWidth={3.8} fill="none" strokeLinecap="round" />
        </g>}
        {/* brow */}
        <path d={`M${fx + side * (eyeDX - 13) * (far ? 0.8 : 1)},${eyeY - h - 10 - p.browUp - p.browIn} Q${ex},${eyeY - h - 17 - p.browUp - p.browIn * 0.3} ${ex + side * 14},${eyeY - h - 10 - p.browUp + p.browIn * 0.35}`} stroke={browC} strokeWidth={child ? 4.5 : 7} fill="none" strokeLinecap="round" />
        {p.tear > 0.05 && !far && (() => { const k = frac(frame / 46 + (side > 0 ? 0.45 : 0)); return <path d="M0,-8 C6,0 7,5 0,8 C-7,5 -6,0 0,-8 Z" transform={`translate(${ex + side * 4},${eyeY + h + 3 + k * 34}) scale(${(0.6 + 0.5 * Math.sin(k * Math.PI)) * p.tear})`} fill="#CDEEFF" stroke="#6FB4E0" strokeWidth={1.5} opacity={1 - k * 0.5} />; })()}
      </g>
    );
  };
  // the masked eyes: amber lights behind the slits. Lids and glance still act.
  const maskEye = (side: number) => { const ex = fx + side * 23, ey = eyeY - 3, o = 1 - lids, w = 11 * Math.min(1.15, p.wide), h = 7.5 * o * p.wide; return <g key={side}>
    <ellipse cx={ex} cy={ey} rx={w * 1.35} ry={h * 1.45 + 1} fill="#FFA62B" opacity={0.3} />
    <ellipse cx={ex} cy={ey} rx={w} ry={Math.max(1.2, h)} fill="#FFC65A" />
    {o > 0.3 && <circle cx={ex + p.eyeX * 5 + turn * 2} cy={ey + p.eyeY * 2.5} r={4.4 * p.pupil} fill="#3A1405" />}
    {o > 0.3 && <circle cx={ex + p.eyeX * 5 + 2.4} cy={ey - 2.4} r={1.7} fill="#fff" />}
    <path d={`M${fx + side * 8},${eyeY - 15 - p.browUp * 0.5 - p.browIn} Q${ex},${eyeY - 25 - p.browUp * 0.6} ${ex + side * 20},${eyeY - 15 - p.browUp * 0.5}`} stroke={col('#F0BC4A')} strokeWidth={5.5} fill="none" strokeLinecap="round" />
  </g>; };
  const mw = (child ? 14 : 18) * p.mouthW * (1 - 0.42 * round), my = child ? 32 : 34, sm = p.smile, mh = open * (child ? 24 : 30);
  const mid = `${uid}m`;
  const mouthD = `M${fx - mw},${my - sm * 5} Q${fx},${my - 4 - round * mh * 0.45 + sm * 3} ${fx + mw},${my - sm * 5} C${fx + mw * 0.95},${my + mh * 0.75} ${fx + mw * 0.55},${my + mh} ${fx},${my + mh} C${fx - mw * 0.55},${my + mh} ${fx - mw * 0.95},${my + mh * 0.75} ${fx - mw},${my - sm * 5} Z`;
  const mouth = open > 0.07 ? <g>
    <defs><clipPath id={mid}><path d={mouthD} /></clipPath></defs>
    <path d={mouthD} fill={col('#5E1B28')} />
    <g clipPath={`url(#${mid})`}>
      {sm > -0.6 && <rect x={fx - mw} y={my - 12} width={mw * 2} height={12 + Math.min(6.5, mh * 0.3) - sm * 3} fill={col('#FFF6EA')} />}
      <ellipse cx={fx} cy={my + mh} rx={mw * 0.7} ry={mh * 0.42} fill={col('#E0707D')} />
    </g>
    <path d={mouthD} fill="none" stroke={line} strokeWidth={3.2} strokeLinejoin="round" />
  </g> : <g>
    <path d={`M${fx - mw},${my - sm * 6} Q${fx},${my + sm * 12} ${fx + mw},${my - sm * 6}`} stroke={line} strokeWidth={4.2} strokeLinecap="round" fill="none" />
    {!look.mustache && <path d={`M${fx - 7},${my + 11 + sm * 4} Q${fx},${my + 14 + sm * 4} ${fx + 7},${my + 11 + sm * 4}`} stroke={skinLine} strokeWidth={2.5} fill="none" opacity={0.6} strokeLinecap="round" />}
  </g>;
  const earX = (side: number) => side * (child ? 57 : 54) - turn * 12;
  const head = (
    <g transform={`translate(${hx},${hy}) rotate(${headRot} 0 56) scale(${hsc})`}>
      {HAIR_BACK[hair] && <path d={HAIR_BACK[hair]} transform={`translate(${-fx * 0.35},0)`} fill={mix(hairC, '#24093f', 0.18)} stroke={line} strokeWidth={3} strokeLinejoin="round" />}
      {(look.hat === 'agal7' || look.hat === 'cloth') && <path d={`M-66,-30 C-84,-112 84,-112 66,-30 C78,20 ${96 + skirtSw},70 ${92 + skirtSw * 2},112 L${48 + skirtSw},100 Q46,50 0,44 Q-46,50 ${-48 + skirtSw},100 L${-92 + skirtSw * 2},112 C${-96 + skirtSw},70 -78,20 -66,-30 Z`} fill={mix(col(look.hatColor || '#EFE4CC'), '#24093f', 0.26)} stroke={line} strokeWidth={3} strokeLinejoin="round" />}
      {look.hat === 'hood' && <path d="M-74,-20 C-100,-138 100,-138 74,-20 C88,40 96,80 84,112 L-84,112 C-96,80 -88,40 -74,-20 Z" fill={mix(col(look.hatColor || '#EFE4CC'), '#24093f', 0.45)} stroke={line} strokeWidth={3} strokeLinejoin="round" />}
      {(look.hat === 'band' || look.hat === 'circlet' || look.hat === 'shawl') && <path d="M-68,-20 C-88,-116 88,-116 68,-20 C80,30 78,70 64,104 L-64,104 C-78,70 -80,30 -68,-20 Z" fill={mix(col(look.veil || '#1E5B66'), '#24093f', 0.2)} stroke={line} strokeWidth={3} strokeLinejoin="round" />}
      {hair === 'braid1' && <g>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={56 + i * 5 - fx * 0.2 - p.lean * i * 0.8 + noise(t * 2.4, seed + i) * 3} cy={16 + i * 17} rx={13 - i} ry={12} fill={hairC} stroke={line} strokeWidth={2.5} />)}<rect x={64 - fx * 0.2 - p.lean * 2.6} y={78} width={18} height={9} rx={4} fill={col(look.bow || '#2FA6A0')} stroke={line} strokeWidth={2} /></g>}
      {hair === 'braids' && [-1, 1].map((sd) => <g key={sd}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={sd * (56 + i * 3) - fx * 0.2 + noise(t * 2, seed + i) * 2} cy={24 + i * 19} rx={13 - i} ry={13} fill={hairC} stroke={line} strokeWidth={2.5} />)}<path d={`M${sd * 65 - fx * 0.2},96 l${sd * 14},-8 l0,18 Z M${sd * 65 - fx * 0.2},96 l${-sd * 14},-8 l0,18 Z`} fill={col(look.bow || '#E4572E')} stroke={line} strokeWidth={2} /></g>)}
      {[-1, 1].map((sd) => (turn * sd < 0.45 ? <g key={sd}><ellipse cx={earX(sd)} cy={6} rx={11} ry={15} fill={mix(skin, '#a0402a', 0.12)} stroke={skinLine} strokeWidth={3} /><path d={`M${earX(sd) - 3 * sd},0 Q${earX(sd) + 5 * sd},6 ${earX(sd) - 2 * sd},13`} stroke={skinLine} strokeWidth={2.5} fill="none" /></g> : null))}
      <Cel d={headD} fill={skin} light={light} rim={rimC} line={skinLine} k={13}>
        <g fill={col('#E8606B')} opacity={p.blush * 0.5}><ellipse cx={fx - 34} cy={20} rx={13} ry={8} /><ellipse cx={fx + 34} cy={20} rx={13} ry={8} /></g>
        {p.tremble > 0.4 && <rect x={-60} y={-80} width={120} height={50} fill="#6C7BD8" opacity={0.14} />}
      </Cel>
      {look.beard && <path d={`M${-52},6 C-50,60 -22,84 ${fx * 0.5},86 C22,84 50,60 52,6 C34,30 20,22 ${fx},22 C-20,22 -34,30 -52,6 Z`} fill={hairC} stroke={line} strokeWidth={3} strokeLinejoin="round" />}
      {(look.stubble || !!look.lines) && <g>{look.stubble && <path d="M-50,8 C-46,54 -22,64 0,65 C22,64 46,54 50,8 C36,24 26,20 0,21 C-26,20 -36,24 -50,8 Z" fill={col(look.stubble)} opacity={0.75} />}
        {!!look.lines && <path d={`M${fx - 40},${eyeY + 17} q12,8 26,3 M${fx + 40},${eyeY + 17} q-12,8 -26,3 M${fx - 26},-40 q26,-8 52,0 M${fx - 20},-50 q20,-6 40,0`} stroke={skinLine} strokeWidth={2.6} fill="none" opacity={0.6 * look.lines} strokeLinecap="round" />}</g>}
      {wood > 0.05 && <g opacity={wood * 0.75} stroke={mix('#5A3318', tint || '#5A3318', tint ? tintK : 0)} strokeWidth={2.6} fill="none" strokeLinecap="round"><path d="M-44,-34 q14,40 4,76 M-30,-54 q16,60 6,108 M32,-54 q-14,56 -4,106 M45,-30 q-12,36 -4,66 M-8,-60 q6,20 2,34 M10,48 q-3,8 0,14" /><ellipse cx={30} cy={34} rx={5} ry={8} /></g>}
      {/* marionette jaw hinge: two lines from mouth to chin, on every bare face */}
      {!look.living && !look.mask && !look.beard && !child && <path d={`M${fx - 22},${my + 2} Q${fx - 21},${my + 18} ${fx - 16},58 M${fx + 22},${my + 2} Q${fx + 21},${my + 18} ${fx + 16},58`} stroke={skinLine} strokeWidth={2.6} fill="none" opacity={0.55} strokeLinecap="round" />}
      {look.mask === 'sheikh' && (() => { const mc = col('#1F2C6E'), gold = col('#F0BC4A'), pearl = col('#F6EEE4'), mD = `M-57,-40 Q0,-66 57,-40 C64,10 46,52 ${fx * 0.4},92 C-46,52 -64,10 -57,-40 Z`; const cid2 = `${uid}mk`; return <g>
        <defs><clipPath id={cid2}><path d={look.halfMask ? `M${fx * 0.4},-90 h90 v220 h-90 Z` : 'M-100,-100 h200 v260 h-200 Z'} /></clipPath></defs>
        <g clipPath={`url(#${cid2})`}>
          <Cel d={mD} fill={mc} light={light} rim={rimC} line={line} k={14}>
            {/* tent-cloth seams rising to the brow */}
            {[-3, -2, -1, 1, 2, 3].map((i) => <path key={i} d={`M${fx * 0.4 + i * 2},92 Q${fx + i * 15},20 ${fx * 0.8 + i * 19},-62`} stroke={mix(mc, '#8FA0FF', 0.4)} strokeWidth={2} fill="none" opacity={0.7} />)}
          </Cel>
          <path d={mD} fill="none" stroke={line} strokeWidth={9} /><path d={mD} fill="none" stroke={gold} strokeWidth={5} />
          {/* the cord: one gold line from brow to chin */}
          <path d={`M${fx * 0.8},-54 Q${fx * 1.15},10 ${fx * 0.4},88`} stroke={line} strokeWidth={9} fill="none" /><path d={`M${fx * 0.8},-54 Q${fx * 1.15},10 ${fx * 0.4},88`} stroke={gold} strokeWidth={4.5} fill="none" />
          {/* mother-of-pearl: a tent-peg star on the brow, tears of pearl under each eye */}
          <path d="M0,-17 L5,-5 L17,0 L5,5 L0,17 L-5,5 L-17,0 L-5,-5 Z" transform={`translate(${fx * 0.85},-37)`} fill={pearl} stroke={line} strokeWidth={2.2} />
          {[-1, 1].map((sd) => <g key={sd}>
            <path d={`M${fx + sd * 5},${eyeY + 5} Q${fx + sd * 20},${eyeY - 19} ${fx + sd * 43},${eyeY - 9} Q${fx + sd * 34},${eyeY + 17} ${fx + sd * 5},${eyeY + 5} Z`} fill="#0B0A22" stroke={gold} strokeWidth={4} strokeLinejoin="round" />
            {[0, 1, 2].map((i) => <path key={i} d="M0,-6 L4.5,0 L0,6 L-4.5,0 Z" transform={`translate(${fx * 0.9 + sd * (25 - i * 4)},${26 + i * 14}) scale(${1.05 - i * 0.16})`} fill={pearl} stroke={line} strokeWidth={1.4} />)}
          </g>)}
        </g></g>; })()}
      {look.mask === 'palm' && (() => { const pw = col('#E0A95F'), dk = mix(pw, '#4A1A08', 0.72), mD = `M-55,-36 Q0,-60 55,-36 C62,8 48,52 ${fx * 0.4},80 C-48,52 -62,8 -55,-36 Z`; return <g>
        <Cel d={mD} fill={pw} light={light} rim={rimC} line={line} k={15}>
          {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${fx * 0.5 + i * 11},-58 C${fx + i * (13 + Math.sin(i * 2) * 2)},-20 ${fx + i * (10 + Math.cos(i) * 2)},30 ${fx * 0.4 + i * 5},84`} stroke={mix(pw, i % 2 ? '#5A2A12' : '#F2C48A', 0.42)} strokeWidth={i % 3 ? 2 : 3} fill="none" opacity={0.7} />)}
          <path d={`M${fx - 3},-6 C${fx - 7 + turn * 8},14 ${fx - 12 + turn * 16},24 ${fx + turn * 8},30 C${fx + 12 + turn * 10},25 ${fx + 7 + turn * 6},14 ${fx + 3},-6 Z`} fill={mix(pw, '#F6D2A0', 0.35)} />
          <path d={`M${fx - 10 + turn * 6},28 Q${fx + turn * 6},35 ${fx + 11 + turn * 6},28`} stroke={dk} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M${fx - 15},47 Q${fx},51 ${fx + 15},47`} stroke={dk} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </Cel>
        <path d={`M-54,-19 Q${fx * 0.6},-37 54,-19`} stroke={dk} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M-54,-19 Q${fx * 0.6},-37 54,-19`} stroke={col('#39B7D6')} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M-40,-23 Q${fx * 0.5 - 14},-31 -4,-30`} stroke="#D8FBFF" strokeWidth={2} fill="none" strokeLinecap="round" />
        {[-1, 1].map((sd) => { const ex = fx + sd * 23, o = 1 - lids; return <g key={sd}><path d={`M${ex - 17},${eyeY + 2} Q${ex},${eyeY - 15} ${ex + 17},${eyeY + 2} Q${ex},${eyeY + 13} ${ex - 17},${eyeY + 2} Z`} fill="#1C0B08" stroke={dk} strokeWidth={3} />
          {o > 0.15 && <><ellipse cx={ex} cy={eyeY} rx={11.5} ry={7.5 * o} fill="#FFF6E6" /><circle cx={ex + p.eyeX * 4.5 + turn * 2} cy={eyeY + p.eyeY * 2} r={Math.min(6, 7.5 * o)} fill="#6B3D16" /><circle cx={ex + p.eyeX * 4.5 + turn * 2} cy={eyeY + p.eyeY * 2} r={Math.min(3.2, 5 * o)} fill="#120606" /><circle cx={ex + p.eyeX * 4.5 + 2.6} cy={eyeY - 2.4} r={1.8} fill="#fff" /></>}</g>; })}
        <path d={mD} fill="none" stroke={line} strokeWidth={5.5} />
      </g>; })()}
      {look.mask === 'palm' ? null : look.mask === 'sheikh' ? [-1, 1].map((sd) => (look.halfMask && sd < 0 ? eye(sd) : maskEye(sd))) : [-1, 1].map(eye)}
      {!(look.mask && !look.halfMask) && <g clipPath={look.halfMask ? `url(#${uid}hf)` : undefined}><defs><clipPath id={`${uid}hf`}><path d={`M-100,-100 H${fx * 0.4} V160 H-100 Z`} /></clipPath></defs><path d={`M${fx + turn * 4 - 1},${eyeY + 6} Q${fx + turn * 20 + (turn >= 0 ? 7 : -7)},${eyeY + 22} ${fx + turn * 6},${eyeY + 24}`} stroke={skinLine} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {mouth}</g>}
      {look.mustache && <path transform={look.bigStache ? `translate(${fx},${my - 8}) scale(2.05,${2.1 + 0.5 * p.browUp / 10}) translate(${-fx},${-(my - 8)})` : undefined} d={`M${fx},${my - 13} C${fx - 14},${my - 18} ${fx - 24},${my - 6} ${fx - 33},${my - 2} C${fx - 24},${my + 5} ${fx - 9},${my - 1} ${fx},${my - 5} C${fx + 9},${my - 1} ${fx + 24},${my + 5} ${fx + 33},${my - 2} C${fx + 24},${my - 6} ${fx + 14},${my - 18} ${fx},${my - 13} Z`} fill={hairC} stroke={line} strokeWidth={2} strokeLinejoin="round" />}
      {look.goatee && <path d={`M${fx - 13},${my + 14 + mh} Q${fx},${my + 40 + mh} ${fx + 13},${my + 14 + mh} Q${fx},${my + 19 + mh} ${fx - 13},${my + 14 + mh} Z`} fill={hairC} />}
      {look.glasses && <g fill="rgba(255,255,255,0.14)" stroke={line} strokeWidth={3.5}><circle cx={fx - eyeDX} cy={eyeY} r={18} /><circle cx={fx + eyeDX} cy={eyeY} r={18} /><path d={`M${fx - 4},${eyeY} Q${fx},${eyeY - 6} ${fx + 4},${eyeY}`} fill="none" /></g>}
      {HAIR_FRONT[hair] && <g transform={`translate(${-fx * 0.22},0)`}><path d={HAIR_FRONT[hair]} fill={hairC} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d={hair === 'braids' ? 'M-32,-56 Q-10,-66 16,-63' : 'M-34,-62 Q-6,-80 28,-70'} stroke={rimC || mix(hairC, '#ffffff', 0.28)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
      {look.hat && look.hat !== 'none' && (() => { const c = col(look.hatColor || '#3A2A32'); return <g transform={`translate(${-fx * 0.15},0)`}>
        {look.hat === 'bowler' && <><path d="M-52,-48 C-56,-122 56,-122 52,-48 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-74,-50 Q0,-72 74,-50 Q0,-34 -74,-50 Z" fill={mix(c, '#000000', 0.15)} stroke={line} strokeWidth={3} /><path d="M-50,-60 Q0,-76 50,-60" stroke={col('#B5473C')} strokeWidth={9} fill="none" /></>}
        {look.hat === 'flatcap' && <><path d="M-60,-40 C-66,-94 40,-102 62,-54 L78,-44 Q40,-34 -60,-40 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /></>}
        {look.hat === 'boater' && <><rect x={-44} y={-98} width={88} height={46} rx={6} fill={col('#EBCB86')} stroke={line} strokeWidth={3} /><rect x={-44} y={-68} width={88} height={13} fill={c} /><ellipse cx={0} cy={-52} rx={80} ry={13} fill={col('#EBCB86')} stroke={line} strokeWidth={3} /></>}
        {look.hat === 'agal7' && <><path d="M-68,-22 C-88,-118 88,-118 68,-22 C60,-52 34,-62 0,-62 C-34,-62 -60,-52 -68,-22 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d={`M-68,-24 C-78,16 ${-92 + skirtSw},60 ${-80 + skirtSw * 2},104 L${-54 + skirtSw * 2},96 C-62,50 -58,10 -57,-30 Z M68,-24 C78,16 ${92 + skirtSw},60 ${80 + skirtSw * 2},104 L${54 + skirtSw * 2},96 C62,50 58,10 57,-30 Z`} fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M${-80 + skirtSw * 2},104 L${-54 + skirtSw * 2},96 M${80 + skirtSw * 2},104 L${54 + skirtSw * 2},96`} stroke={col('#1F2C6E')} strokeWidth={9} strokeLinecap="round" />
          <path d="M-26,-88 Q-8,-80 2,-66 M30,-86 Q20,-78 18,-68" stroke={mix(c, '#24093f', 0.25)} strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* the agal: seven cords laid side by side, bound with indigo thread */}
          <path d="M-63,-41 Q0,-79 63,-41" stroke={line} strokeWidth={33} fill="none" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-61},${-30 - i * 4} Q0,${-67 - i * 4} ${61},${-30 - i * 4}`} stroke={col(i % 2 ? '#C98A2C' : '#F0BC4A')} strokeWidth={3.7} fill="none" strokeLinecap="round" />)}
          {[-46, -16, 16, 46].map((q) => { const yy = -59.5 + (q * q) / 122; return <path key={q} d={`M${q - 2},${yy - 14} L${q + 2},${yy + 14}`} stroke={col('#1F2C6E')} strokeWidth={8} />; })}</>}
        {look.hat === 'cloth' && <><path d="M-68,-22 C-88,-118 88,-118 68,-22 C60,-52 34,-62 0,-62 C-34,-62 -60,-52 -68,-22 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d={`M-68,-24 C-78,16 ${-92 + skirtSw},60 ${-80 + skirtSw * 2},104 L${-54 + skirtSw * 2},96 C-62,50 -58,10 -57,-30 Z M68,-24 C78,16 ${92 + skirtSw},60 ${80 + skirtSw * 2},104 L${54 + skirtSw * 2},96 C62,50 58,10 57,-30 Z`} fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-30,-92 Q-10,-80 0,-68 M34,-90 Q22,-80 18,-70 M-76,10 Q-74,50 -70,84 M76,10 Q74,50 70,84" stroke={mix(c, '#24093f', 0.22)} strokeWidth={4} fill="none" strokeLinecap="round" />
          {[-56, -45].map((q) => <g key={q}><path d={`M-62,${q + 14} Q0,${q - 24} 62,${q + 14}`} stroke={line} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M-62,${q + 14} Q0,${q - 24} 62,${q + 14}`} stroke={col('#2A2350')} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</>}
        {(look.hat === 'circlet' || look.hat === 'shawl') && <>
          <path d="M-70,-10 C-92,-122 92,-122 70,-10 C62,-46 40,-58 0,-58 C-40,-58 -62,-46 -70,-10 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d={`M-70,-10 C-78,30 ${-80 + skirtSw},70 ${-66 + skirtSw},112 L${-38 + skirtSw},92 C-56,56 -58,10 -56,-30 Z M70,-10 C78,30 ${80 + skirtSw},70 ${66 + skirtSw},112 L${38 + skirtSw},92 C56,56 58,10 56,-30 Z`} fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" />
          {look.hat === 'shawl' ? <><path d="M-52,-34 C-40,-62 -8,-64 10,-58 C-8,-46 -34,-42 -52,-20 Z" fill={hairC} stroke={line} strokeWidth={2.5} /><path d="M-44,-34 Q-24,-52 2,-55" stroke={col(look.grey || '#D9D6DC')} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-60,-46 Q0,-88 60,-46" stroke={mix(c, '#B5601E', 0.4)} strokeWidth={5} strokeDasharray="4 9" fill="none" /></>
            : <><path d="M-62,-40 Q0,-74 62,-40" stroke={line} strokeWidth={15} fill="none" /><path d="M-62,-40 Q0,-74 62,-40" stroke={col('#C9D3E4')} strokeWidth={9} fill="none" />{[-3, -2, -1, 0, 1, 2, 3].map((q) => { const yy = -60 + q * q * 2; return <path key={q} d={`M${q * 17 - 6},${yy} L${q * 17},${yy - 34 + Math.abs(q) * 5} L${q * 17 + 6},${yy} Z`} fill={col(q % 2 ? '#FFFFFF' : '#FFD3E2')} stroke={line} strokeWidth={2} strokeLinejoin="round" />; })}<path d="M0,-56 l7,10 l-7,12 l-7,-12 Z" fill={col('#FF9FC2')} stroke={line} strokeWidth={2} /></>}</>}
        {look.hat === 'hood' && <><path d="M-76,-14 C-104,-140 104,-140 76,-14 C78,30 88,70 78,108 L52,104 C64,40 62,-24 40,-48 Q0,-66 -40,-48 C-62,-24 -64,40 -52,104 L-78,108 C-88,70 -78,30 -76,-14 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-52,100 C-64,40 -62,-24 -40,-48 Q0,-66 40,-48 C62,-24 64,40 52,100" stroke={trim} strokeWidth={5} strokeDasharray="9 7" fill="none" /><path d="M0,-108 L0,-62 M-46,-94 L-30,-56 M46,-94 L30,-56" stroke={mix(c, '#24093f', 0.35)} strokeWidth={4} /></>}
        {look.hat === 'band' && <><path d="M-70,-10 C-92,-120 92,-120 70,-10 C62,-46 40,-58 0,-58 C-40,-58 -62,-46 -70,-10 Z" fill={col(look.veil || '#1E5B66')} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-70,-10 C-76,30 -74,66 -58,98 L-40,72 C-56,50 -58,10 -56,-30 Z M70,-10 C76,30 74,66 58,98 L40,72 C56,50 58,10 56,-30 Z" fill={col(look.veil || '#1E5B66')} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-64,-42 Q0,-76 64,-42" stroke={line} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-64,-42 Q0,-76 64,-42" stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" />{[-2, -1, 0, 1, 2].map((i) => <circle key={i} cx={i * 22} cy={-59 + i * i * 3.4} r={4.2} fill={col('#F6EEE4')} stroke={line} strokeWidth={1.4} />)}</>}
        {look.hat === 'massar' && <><path d="M-60,-30 C-70,-100 70,-100 60,-30 C40,-44 -40,-44 -60,-30 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-58,-44 Q0,-70 58,-44 M-52,-62 Q0,-88 52,-62 M-40,-80 Q0,-98 40,-80" stroke={mix(c, '#3a0a1a', 0.35)} strokeWidth={6} fill="none" /><path d="M-60,-34 Q-10,-58 50,-40" stroke={col('#F2C14E')} strokeWidth={5} fill="none" strokeDasharray="10 8" /><path d="M48,-46 q26,6 22,34 q-14,-10 -26,-14 Z" fill={mix(c, '#3a0a1a', 0.2)} stroke={line} strokeWidth={3} /></>}
        {look.hat === 'helmet' && <><path d="M-54,-46 C-60,-120 60,-120 54,-46 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-90,-40 Q-70,-58 -54,-50 L54,-50 Q70,-58 90,-40 Q0,-30 -90,-40 Z" fill={mix(c, '#000000', 0.18)} stroke={line} strokeWidth={3} /><path d="M0,-118 C-14,-140 14,-140 0,-118 M-8,-118 L0,-150 L8,-118" fill={c} stroke={line} strokeWidth={3} /><path d="M-30,-98 Q0,-110 28,-98" stroke="#ffffff" strokeWidth={6} opacity={0.5} fill="none" /></>}
        {look.hat === 'pagri' && <><path d="M-62,-26 C-76,-112 76,-112 62,-26 C38,-42 -38,-42 -62,-26 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-60,-40 Q0,-104 60,-40 M-56,-58 Q10,-96 52,-30" stroke={mix(c, '#3a0a1a', 0.3)} strokeWidth={6} fill="none" /><circle cx={0} cy={-80} r={9} fill={col('#E8F1FF')} stroke={line} strokeWidth={2} /></>}
        {look.hat === 'scarf' && <><path d="M-72,-10 C-90,-120 90,-120 72,-10 L66,40 Q50,-50 0,-56 Q-50,-50 -66,40 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /></>}
        {look.hat === 'fez' && <><path d="M-46,-50 L-38,-122 L38,-122 L46,-50 Q0,-40 -46,-50 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-38,-122 Q0,-130 38,-122" stroke={mix(c, '#000000', 0.25)} strokeWidth={5} fill="none" /><path d="M0,-124 Q22,-112 30,-74" stroke={col('#1A1210')} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={31} cy={-70} r={7} fill={col('#1A1210')} /></>}
        {look.hat === 'ghutra' && <><path d="M-74,-6 C-94,-124 94,-124 74,-6 L82,70 Q60,-30 0,-50 Q-60,-30 -82,70 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-60,-72 Q0,-100 60,-72" stroke={col('#141018')} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-58,-58 Q0,-86 58,-58" stroke={col('#141018')} strokeWidth={9} fill="none" strokeLinecap="round" /></>}
        {look.hat === 'tophat' && <><path d="M-46,-50 L-42,-168 Q0,-176 42,-168 L46,-50 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-44,-70 L44,-70 L45,-54 L-45,-54 Z" fill={mix(c, '#000000', 0.3)} /><path d="M-30,-160 L-28,-80" stroke="#ffffff" strokeWidth={5} opacity={0.18} /><path d="M-80,-50 Q-60,-62 -46,-56 L46,-56 Q60,-62 80,-50 Q0,-36 -80,-50 Z" fill={mix(c, '#000000', 0.15)} stroke={line} strokeWidth={3} /></>}
        {look.hat === 'ming' && <><path d="M-30,-96 C-34,-146 34,-146 30,-96 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-54,-44 C-60,-116 60,-116 54,-44 Q0,-54 -54,-44 Z" fill={c} stroke={line} strokeWidth={3} /><g transform="rotate(-8 -60 -96)"><ellipse cx={-104} cy={-96} rx={50} ry={13} fill={c} stroke={line} strokeWidth={3} /></g><g transform="rotate(8 60 -96)"><ellipse cx={104} cy={-96} rx={50} ry={13} fill={c} stroke={line} strokeWidth={3} /></g><path d="M-26,-128 Q0,-140 24,-128" stroke="#ffffff" strokeWidth={5} opacity={0.35} fill="none" /></>}
        {look.hat === 'crown' && <><g transform="rotate(-24 -30 -120)"><ellipse cx={-30} cy={-170} rx={16} ry={44} fill={c} stroke={line} strokeWidth={3} /></g><g transform="rotate(24 30 -120)"><ellipse cx={30} cy={-170} rx={16} ry={44} fill={c} stroke={line} strokeWidth={3} /></g><path d="M-34,-96 C-38,-150 38,-150 34,-96 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-56,-44 C-62,-118 62,-118 56,-44 Q0,-54 -56,-44 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-56,-54 Q0,-66 56,-54" stroke={col('#E8B84A')} strokeWidth={9} fill="none" /><circle cx={0} cy={-62} r={8} fill={col('#E8B84A')} stroke={line} strokeWidth={2} /></>}
        {look.hat === 'cone' && <><path d="M-112,-40 L0,-138 L112,-40 Q0,-24 -112,-40 Z" fill={c} stroke={line} strokeWidth={3} strokeLinejoin="round" /><path d="M-56,-62 L0,-112 M0,-138 L0,-34 M56,-62 L0,-112" stroke={mix(c, '#3a1a0a', 0.3)} strokeWidth={4} fill="none" /></>}
        {look.hat === 'cap' && <><path d="M-54,-48 C-56,-104 56,-104 54,-48 Q0,-60 -54,-48 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-50,-60 Q0,-72 50,-60" stroke={mix(c, '#000000', 0.15)} strokeWidth={4} fill="none" /></>}
        {look.hat === 'bonnet' && <><path d="M-72,-26 C-96,-118 96,-118 72,-26 C44,-70 -44,-70 -72,-26 Z" fill={c} stroke={line} strokeWidth={3} /><path d="M-72,-28 C-40,-76 40,-76 72,-28" stroke={trim} strokeWidth={8} fill="none" strokeLinecap="round" /></>}
        {rimC && look.hat !== 'band' && look.hat !== 'massar' && look.hat !== 'agal7' && look.hat !== 'cloth' && look.hat !== 'circlet' && look.hat !== 'shawl' && <path d="M-38,-92 Q-10,-104 24,-96" stroke={rimC} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />}
      </g>; })()}
      {p.sweat > 0.05 && (() => { const k = frac(frame / 34); return <path d="M0,-12 C9,0 10,9 0,12 C-10,9 -9,0 0,-12 Z" transform={`translate(${52 - turn * 10},${-34 + k * 26}) scale(${p.sweat})`} fill="#D4F0FF" stroke="#5FA8D8" strokeWidth={2.5} opacity={1 - k * 0.6} />; })()}
    </g>
  );

  const nk = T(0, -tl + 6);
  // ---- strings: head, both shoulders, both wrists. They rise to `top`, breathe, and can be cut one by one.
  const STR = strings ? (() => {
    const c = strings.color || '#F7EBD0', topY = -(strings.top ?? 2600), w = strings.w ?? 3.4, ln = strings.lean ?? 0, cut = strings.cut || {};
    const wr = (a: any): [number, number] => [lerp(a.ex, a.hx, 0.97), lerp(a.ey, a.hy, 0.97)];
    const defs: [string, [number, number], number, boolean][] = [
      ['sl', [shL.x - 6, shL.y - 14], -46, false], ['sr', [shR.x + 6, shR.y - 14], 46, false],
      ['head', [hx, hy - (look.hat && look.hat !== 'none' ? 104 : 88)], 0, true], ['l', wr(aL), -150, true], ['r', wr(aR), 150, true]];
    const draw = defs.map(([k, [sx, sy], tx, front], i) => {
      const u = clamp((cut as any)[k] ?? 0), sag = Math.sin(t * 1.7 + i * 1.9 + seed) * 7;
      if (u <= 0) return { front, el: <g key={k}><path d={`M${sx},${sy} Q${lerp(sx, tx, 0.5) + sag},${lerp(sy, topY, 0.5)} ${tx + ln},${topY}`} stroke="#160a26" strokeWidth={w + 2.6} opacity={0.4} fill="none" /><path d={`M${sx},${sy} Q${lerp(sx, tx, 0.5) + sag},${lerp(sy, topY, 0.5)} ${tx + ln},${topY}`} stroke={c} strokeWidth={w} fill="none" /></g>, eye: [sx, sy] };
      const side = i % 2 ? 1 : -1, L0 = 210, dr = E_out(u), curl = Math.sin(t * 9 + i) * 16 * (1 - u * 0.7);
      const tipx = sx + side * lerp(10, 74, dr) + curl, tipy = sy - lerp(L0, -120, dr);
      const upY = sy - 300 - dr * 900;
      return { front: true, el: <g key={k}>
        <path d={`M${sx},${sy} C${sx + curl},${sy - lerp(90, 10, dr)} ${tipx + side * 40},${tipy - lerp(20, 60, dr)} ${tipx},${tipy}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
        {u < 0.98 && <path d={`M${tx + ln},${topY} Q${tx - side * 40},${(upY + topY) / 2} ${sx - side * 60 * dr + curl},${upY} q${side * 50},${-40 - 60 * dr} ${side * 20},-110`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />}
        {u < 0.3 && [0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${Math.cos(j * 1.05) * (18 + u * 160)},${Math.sin(j * 1.05) * (18 + u * 160)} L${Math.cos(j * 1.05) * (34 + u * 250)},${Math.sin(j * 1.05) * (34 + u * 250)}`} transform={`translate(${sx},${sy - L0})`} stroke="#FFF3C4" strokeWidth={6} strokeLinecap="round" opacity={1 - u / 0.3} />)}
      </g>, eye: [sx, sy] };
    });
    const eyelet = (q: any, i: number) => <g key={'e' + i} transform={`translate(${q.eye[0]},${q.eye[1]})`}><circle r={7.5} fill={col('#D9A23A')} stroke={line} strokeWidth={2.4} /><circle r={2.6} fill="#2a1420" /></g>;
    const bar = strings.bar && <g transform={`translate(${ln},${topY}) rotate(${Math.sin(t * 1.3 + seed) * 4})`}><rect x={-185} y={-13} width={370} height={26} rx={11} fill="#8A5636" stroke={line} strokeWidth={4} /><rect x={-15} y={-60} width={30} height={120} rx={11} fill="#A46A40" stroke={line} strokeWidth={4} /><circle r={8} fill="#D9A23A" stroke={line} strokeWidth={2} /></g>;
    return { back: <>{draw.filter((d) => !d.front).map((d) => d.el)}</>, front: <>{draw.filter((d) => d.front).map((d) => d.el)}{draw.filter((d) => d.front).map(eyelet)}{bar}</> };
  })() : null;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
      {shadow && <ellipse cx={0} cy={3} rx={86} ry={14} fill="#1b0730" opacity={0.28} />}
      {STR?.back}
      {farSide ? arms[farSide < 0 ? 0 : 1] : null}
      {legs && (outfit === 'dress' || outfit === 'robe' ? <>{shoeAt(gL, -1)}{shoeAt(gR, 1)}</> : <>{farSide > 0 ? [legSeg(hpR, gR, 1), legSeg(hpL, gL, -1)] : [legSeg(hpL, gL, -1), legSeg(hpR, gR, 1)]}</>)}
      {robeSkirt}
      {(outfit === 'dress' || outfit === 'girl') && <g>
        <Cel d={skirtD} fill={outfit === 'girl' ? top : bottom} light={light} rim={rimC} line={line} k={30}>
          <path d={`M${waist.x - 14},${waist.y} L${(skirtL + skirtR) / 2 - 36 + skirtSw},${hem + 30} M${waist.x + 16},${waist.y} L${(skirtL + skirtR) / 2 + 40 + skirtSw},${hem + 30}`} stroke="#24093f" strokeWidth={7} opacity={0.18} fill="none" />
          <path d={`M${skirtL - 80},${hem - 16} Q${(skirtL + skirtR) / 2},${hem + 6} ${skirtR + 80},${hem - 16}`} stroke={trim} strokeWidth={8} fill="none" opacity={0.85} />
        </Cel>
      </g>}
      <path d={capsule(nk.x, nk.y, child ? 17 : 20, hx, hy + 34, child ? 16 : 19)} fill={mix(skin, '#7a2d1e', 0.22)} stroke={skinLine} strokeWidth={3} />
      {torso}
      {(outfit === 'suit' || outfit === 'coat' || outfit === 'vest') && <g transform={`translate(${nk.x + cxT * 0.6},${nk.y - 6}) rotate(${p.lean})`}><path d="M-22,-12 L-2,10 L-18,14 Z M22,-12 L2,10 L18,14 Z" fill={trim} stroke={line} strokeWidth={2.5} strokeLinejoin="round" /></g>}
      {head}
      {farSide !== -1 && arms[0]}
      {farSide !== 1 && arms[1]}
      {STR?.front}
    </g>
  );
};
