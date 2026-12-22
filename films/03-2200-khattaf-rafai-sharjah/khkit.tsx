// Khattaf Rafai (Sharjah, 1949): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The creature itself (a huge pale lateen sail on a crooked mast with no hull, standing on long thin jointed limbs, a rope whirling from its yard),
// a big dhow hauled up and lying on its side, Maryam's black shawl with red embroidery (worn, flying, folded), a broken lantern, a swaddled baby,
// a limp flag (no wind), the pearl merchant's scale, a diver's nose clip and stone on a nail, a bundle, an encyclopedia, small legend silhouettes,
// a museum case, a calendar page, a phone, rooftop mats and today's corniche railing.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const KC: Record<string, Look> = {
  maryam: { skin: '#C98A62', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#1A141C', bottom: '#141018', hat: 'scarf', hatColor: '#100C14', eye: '#3A2414', seed: 7 },
  maryamb: { skin: '#C98A62', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#1A141C', bottom: '#141018', hat: 'none', eye: '#3A2414', seed: 7 },
  hamda: { skin: '#A8704C', hair: 'long', hairColor: '#C8C4BC', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 18 },
  shamma: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#6A2A3A', bottom: '#3A1A26', hat: 'scarf', hatColor: '#1A1218', eye: '#3A2414', seed: 12 },
  aysha: { skin: '#9A6446', hair: 'long', hairColor: '#6A6460', outfit: 'dress', top: '#2A4A3A', bottom: '#1A2A22', hat: 'scarf', hatColor: '#141A16', eye: '#3A2414', seed: 31 },
  obaid: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 21 },
  rashid: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 9 },
  busalem: { skin: '#8E5B40', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#C9B48A', trim: '#A8946A', bottom: '#E2D6BC', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#CFC8C0', seed: 44 },
  nakhuda: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#E2D6BC', trim: '#B8A880', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 14 },
  oldrashid: { skin: '#A8704C', hair: 'short', hairColor: '#E8E4DC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, glasses: true, seed: 26 },
  grand: { skin: '#C98A62', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E3A5A', bottom: '#1A1A2A', hat: 'scarf', hatColor: '#1A1A22', eye: '#3A2414', seed: 52 },
};
/** men of the town, in ghutra */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: i % 2 ? '#D8D4CC' : '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: ['#F4F0E6', '#EDEAE2', '#E9E2D2'][i % 3], beard: rnd(i * 3.1) > 0.35, mustache: true, seed: 60 + i });
/** women of the town, in black shayla */
export const woman = (i: number): Look => ({ skin: SKIN[(i + 2) % SKIN.length], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#1A141C', '#2A1A24', '#1E1A2A'][i % 3], bottom: '#141018', hat: 'scarf', hatColor: '#100C14', seed: 70 + i });
/** children */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E9E2D2', '#E2D6BC'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

// ---------- the creature ----------
let RID = 0;
/** Khattaf Rafai: a huge pale sail on a crooked mast, no hull, on long thin limbs. y = the ground or water line.
 *  rise 0..1 (out of the water: below y is hidden while rising), fold 0..1 (the sail folds and sinks), rope 0..1 (the rope whirls from the yard),
 *  walk (the limbs step), flap 0..1 (the sail edge flutters), reach (rope thrown out to the side, 0..1), o, s, dir */
export const Rafai: React.FC<{ x: number; y: number; f: number; s?: number; rise?: number; fold?: number; rope?: number; walk?: boolean; flap?: number; reach?: number; o?: number; dir?: 1 | -1; glow?: number }> = ({ x, y, f, s = 1, rise = 1, fold = 0, rope = 0, walk, flap = 0.3, reach = 0, o = 1, dir = 1, glow = 1 }) => {
  const id = `rf${(RID = (RID + 1) % 1000)}`;
  const lift = (1 - clamp(rise)) * 1500 + fold * 900;
  const sx = 1 - fold * 0.75, breathe = Math.sin(f / 26) * 10;
  const edge = (i: number) => Math.sin(f / 5 + i) * 18 * flap;
  const sail = '#EDE7D6', sailD = '#C9C2AE';
  // the sail: yard from lower left to the top, belly to the foot
  const S = `M-420,-560 L300,-1560 Q${150 + breathe + edge(1)},-1150 ${110 + edge(2)},-820 Q${60 + edge(3)},-640 ${-20 + edge(4)},-520 Z`;
  const limbs = [-300, -170, -40, 90, 210, 330];
  const ry = -1560, rx = 300;
  const whirl = (f / 3.2) % (Math.PI * 2);
  return (
    <g transform={`translate(${x},${y}) scale(${s * 0.75 * dir},${s * 0.75})`} opacity={o}>
      <defs><clipPath id={id}><rect x={-3000} y={-6000} width={6000} height={6000} /></clipPath></defs>
      <g clipPath={rise < 1 ? `url(#${id})` : undefined}>
        <g transform={`translate(0,${lift}) scale(${sx},1)`}>
          {glow > 0 && <Glow x={0} y={-900} r={900} color="#DCE6FF" o={0.16 * glow * (0.85 + Math.sin(f / 12) * 0.15)} />}
          {/* limbs: two segments each, knees up, feet stepping */}
          {limbs.map((lx, i) => {
            const ph = walk ? Math.sin(f / 7 + i * 1.7) : Math.sin(f / 30 + i) * 0.2;
            const fx = lx * 1.5 + ph * 60, fy = -Math.max(0, ph) * 70;
            const kx = lx * 1.25 + (lx > 0 ? 90 : -90), ky = -330 - Math.abs(ph) * 40;
            return <g key={i}>
              <path d={`M${lx * 0.5},-500 L${kx},${ky} L${fx},${fy}`} stroke={LN} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              <path d={`M${lx * 0.5},-500 L${kx},${ky} L${fx},${fy}`} stroke="#7E86A0" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={kx} cy={ky} r={14} fill="#5E6680" stroke={LN} strokeWidth={4} />
            </g>;
          })}
          {/* a body knot where a hull should be */}
          <path d="M-260,-470 Q0,-560 260,-470 Q120,-430 0,-440 Q-140,-430 -260,-470 Z" fill="#3A3A50" stroke={LN} strokeWidth={6} />
          {/* mast, crooked */}
          <path d={`M20,-460 Q40,-1000 ${10 + breathe * 0.4},-1500`} stroke={LN} strokeWidth={30} fill="none" />
          <path d={`M20,-460 Q40,-1000 ${10 + breathe * 0.4},-1500`} stroke="#B8AE98" strokeWidth={18} fill="none" />
          {/* the sail */}
          <path d={S} fill={sail} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M-380,-600 L240,-1470 Q120,-1100 90,-850 Q40,-700 -30,-600 Z`} fill={sailD} opacity={0.35} />
          {[0.25, 0.45, 0.65].map((t, i) => <path key={i} d={`M${-420 + 720 * t},${-560 - 1000 * t} Q${-120 + 160 * t + edge(i)},${-700 - 400 * t} ${-20 + 100 * t},${-520 - 280 * t}`} stroke={sailD} strokeWidth={6} fill="none" />)}
          <rect x={-150} y={-900} width={90} height={70} fill="#D9D0BA" stroke={LN} strokeWidth={4} transform="rotate(-20 -105 -865)" />
          <path d={`M-200,-700 l40,-60 l10,70 Z`} fill="#1A1626" opacity={0.7} />
          <path d={`M-420,-560 L300,-1560`} stroke="#6A5A48" strokeWidth={16} strokeLinecap="round" />
          {/* the rope */}
          {rope > 0.01 && <g opacity={clamp(rope * 2)}>
            {reach > 0.01 ? <path d={`M${rx},${ry} Q${rx + 500 * reach},${ry - 200} ${rx + 1100 * reach},${ry + 900 * reach}`} stroke="#B89A6A" strokeWidth={14} fill="none" strokeLinecap="round" />
              : <g>
                <path d={`M${rx},${ry} L${rx + Math.cos(whirl) * 360 * rope},${ry - 160 + Math.sin(whirl) * 110 * rope}`} stroke="#B89A6A" strokeWidth={14} fill="none" strokeLinecap="round" />
                <ellipse cx={rx + Math.cos(whirl) * 360 * rope} cy={ry - 160 + Math.sin(whirl) * 110 * rope} rx={70} ry={30} stroke="#B89A6A" strokeWidth={12} fill="none" />
                {[1, 2, 3].map((k) => { const a = whirl - k * 0.35; return <path key={k} d={`M${rx + Math.cos(a) * 360 * rope},${ry - 160 + Math.sin(a) * 110 * rope} L${rx + Math.cos(a - 0.3) * 360 * rope},${ry - 160 + Math.sin(a - 0.3) * 110 * rope}`} stroke="#E9DCC0" strokeWidth={8} opacity={0.4 / k} />; })}
              </g>}
          </g>}
        </g>
      </g>
    </g>
  );
};

/** a pale sail far away on the water (small, no limbs seen): for skylines and horizons */
export const FarSail: React.FC<{ x: number; y: number; s?: number; f: number; o?: number }> = ({ x, y, s = 1, f, o = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 20) * 6}) scale(${s})`} opacity={o}>
    <Glow x={0} y={-150} r={240} color="#DCE6FF" o={0.2} />
    <path d="M-80,-40 L60,-320 Q40,-160 30,-30 Z" fill="#EDE7D6" stroke={LN} strokeWidth={5} />
    <path d="M10,-30 L10,-300" stroke="#B8AE98" strokeWidth={6} />
  </g>
);

// ---------- the beach ----------
/** a big dhow hauled up the beach, lying on its side; hatch (true: dark opening on the top side where someone can climb out) */
export const BeachedDhow: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; tilt?: number; seed?: number; hatch?: boolean; color?: string }> = ({ x, y, s = 1, dir = 1, tilt = 10, seed = 1, hatch, color = '#9C6B45' }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <ellipse cx={0} cy={10} rx={720} ry={40} fill="#1A1220" opacity={0.3} />
    <g transform={`rotate(${tilt})`}>
      {/* mast lying across */}
      <path d="M-100,-260 L-700,-560" stroke={LN} strokeWidth={26} strokeLinecap="round" />
      <path d="M-100,-260 L-700,-560" stroke="#6A4A32" strokeWidth={14} strokeLinecap="round" />
      {/* hull */}
      <path d="M-640,-180 Q-660,-40 -560,20 Q0,90 520,10 L640,-140 L600,-200 Q0,-300 -640,-180 Z" fill={color} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-610,${-150 + i * 30} Q0,${-240 + i * 46} 600,${-170 + i * 30}`} stroke={dk(color, 0.25)} strokeWidth={5} fill="none" />)}
      <path d="M-640,-180 Q0,-300 600,-200" stroke={lt(color, 0.35)} strokeWidth={10} fill="none" />
      <path d="M520,10 L700,-260 L660,-270 L600,-200" fill={dk(color, 0.1)} stroke={LN} strokeWidth={6} />
      {hatch && <path d="M-180,-262 Q-60,-290 60,-270 L50,-230 Q-60,-250 -170,-226 Z" fill="#120C14" stroke={LN} strokeWidth={4} />}
      {[-400, 120].map((px, i) => <circle key={i} cx={px + rnd(seed + i) * 60} cy={-60} r={10} fill={dk(color, 0.45)} />)}
    </g>
  </g>
);

/** Maryam's black shawl with red embroidery. fly 0..1 makes it a waving cloth in the air; fold (true: folded square) */
export const Shayla: React.FC<{ x: number; y: number; s?: number; rot?: number; f: number; fly?: number; fold?: boolean; o?: number }> = ({ x, y, s = 1, rot = 0, f, fly = 0, fold, o = 1 }) => {
  if (fold) return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-200} y={-110} width={400} height={220} rx={16} fill="#16121C" stroke={LN} strokeWidth={6} />
      <rect x={-180} y={-90} width={360} height={180} rx={10} fill="none" stroke="#C8303A" strokeWidth={8} strokeDasharray="22 10" />
      {[-110, 0, 110].map((cx) => <path key={cx} d={`M${cx},-30 l24,30 l-24,30 l-24,-30 Z`} fill="#C8303A" />)}
    </g>
  );
  const w = (i: number) => Math.sin(f / 4 + i) * 40 * (0.3 + fly);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={`M-260,-60 Q-120,${-120 + w(1)} 0,${-70 + w(2)} Q140,${-20 + w(3)} 280,${-80 + w(4)} L250,${60 + w(5)} Q120,${110 + w(6)} 0,${70 + w(7)} Q-130,${30 + w(8)} -240,${90 + w(9)} Z`} fill="#16121C" stroke={LN} strokeWidth={6} />
      <path d={`M-240,${80 + w(9)} Q-130,${22 + w(8)} 0,${60 + w(7)} Q120,${100 + w(6)} 245,${50 + w(5)}`} stroke="#C8303A" strokeWidth={10} fill="none" strokeDasharray="20 10" />
      {[-150, -20, 110].map((cx, i) => <path key={i} d={`M${cx},${10 + w(i + 3) * 0.6} l18,24 l-18,24 l-18,-24 Z`} fill="#C8303A" />)}
    </g>
  );
};

/** the fallen lantern, glass cracked, out */
export const BrokenLamp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(78) scale(${s})`}>
    <path d="M-40,-150 Q0,-210 40,-150" stroke="#5A4A3A" strokeWidth={6} fill="none" />
    <rect x={-46} y={-150} width={92} height={18} rx={6} fill="#8A3A32" stroke={LN} strokeWidth={4} />
    <path d="M-40,-132 Q-56,-80 -40,-30 L40,-30 Q56,-80 40,-132 Z" fill="#3A3A44" stroke={LN} strokeWidth={4} />
    <path d="M-30,-120 L0,-80 L-20,-50 M10,-110 L20,-70 L40,-60" stroke="#BFD0FF" strokeWidth={4} fill="none" />
    <rect x={-50} y={-30} width={100} height={30} rx={6} fill="#8A3A32" stroke={LN} strokeWidth={4} />
  </g>
);

/** a swaddled newborn */
export const Baby: React.FC<{ x: number; y: number; s?: number; f: number; cry?: number }> = ({ x, y, s = 1, f, cry = 0 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 18) * 4}) scale(${s})`}>
    <path d="M-170,0 Q-200,-90 -90,-110 L120,-100 Q190,-60 170,0 Q0,40 -170,0 Z" fill="#F4ECDA" stroke={LN} strokeWidth={6} />
    <path d="M-120,-60 Q0,-90 130,-50 M-100,-20 Q0,-50 120,-12" stroke="#D9CCB0" strokeWidth={6} fill="none" />
    <circle cx={-130} cy={-80} r={62} fill="#D49A70" stroke={LN} strokeWidth={5} />
    <path d="M-175,-120 Q-130,-160 -80,-118" fill="#F4ECDA" stroke={LN} strokeWidth={4} />
    <path d="M-150,-84 q8,-6 16,0 M-118,-84 q8,-6 16,0" stroke={LN} strokeWidth={4} fill="none" />
    <ellipse cx={-130} cy={-56} rx={10 + cry * 6} ry={4 + cry * 12 * (0.6 + Math.sin(f / 3) * 0.4)} fill="#7A2A2A" />
  </g>
);

/** a flag on a pole hanging limp (no wind) */
export const LimpFlag: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-6} y={-520} width={12} height={520} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
    <path d={`M6,-510 Q${30 + Math.sin(f / 40) * 4},-430 ${14},-330 L6,-330 Z`} fill="#C8102E" stroke={LN} strokeWidth={4} />
  </g>
);

/** the pearl merchant's scale: tip 0..1 lowers the pearl side (prices fall) */
export const Scale: React.FC<{ x: number; y: number; s?: number; tip?: number; f: number }> = ({ x, y, s = 1, tip = 0, f }) => {
  const a = -12 + tip * 30 + Math.sin(f / 20) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-10} y={-500} width={20} height={500} fill="#8A6A3A" stroke={LN} strokeWidth={4} />
      <rect x={-120} y={-20} width={240} height={30} rx={8} fill="#6A4A2A" stroke={LN} strokeWidth={4} />
      <g transform={`translate(0,-500) rotate(${a})`}>
        <rect x={-320} y={-10} width={640} height={20} rx={8} fill="#C9A441" stroke={LN} strokeWidth={4} />
        {[-300, 300].map((px, i) => <g key={i} transform={`translate(${px},0) rotate(${-a})`}>
          <path d="M0,0 L-80,200 M0,0 L80,200" stroke="#8A6A3A" strokeWidth={4} />
          <path d="M-110,200 Q0,260 110,200 Z" fill="#C9A441" stroke={LN} strokeWidth={4} />
          {i === 0 ? [-40, 0, 40, -20, 20].map((cx, k) => <circle key={k} cx={cx} cy={k > 2 ? 170 : 190} r={20} fill="#F6F0E6" stroke={LN} strokeWidth={3} />) : <rect x={-50} y={150} width={100} height={50} fill="#6A6A7A" stroke={LN} strokeWidth={3} />}
        </g>)}
      </g>
    </g>
  );
};

/** the diver's nose clip (fattam) and stone on a rope, hung on a nail */
export const ClipStone: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 30) * 3})`}>
    <circle cx={0} cy={0} r={12} fill="#6A6A7A" stroke={LN} strokeWidth={3} />
    <path d="M0,0 L-60,320 M0,0 L80,240" stroke="#B89A6A" strokeWidth={10} />
    <path d="M-110,320 Q-60,270 -10,320 Q-40,420 -110,400 Z" fill="#7A7A88" stroke={LN} strokeWidth={5} />
    <path d="M60,240 q20,-30 40,0 q-20,40 -40,0 Z" fill="#E6D8B8" stroke={LN} strokeWidth={4} />
  </g>
);

/** a cloth bundle tied at the top; open 0..1 unties it and spreads the cloth */
export const Bundle: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {open < 0.5 ? <g><path d="M-160,0 Q-200,-160 -40,-200 L0,-250 L40,-200 Q200,-160 160,0 Z" fill="#B89A6A" stroke={LN} strokeWidth={6} /><path d="M-50,-200 Q0,-180 50,-200" stroke="#6A4A2A" strokeWidth={10} fill="none" /></g>
      : <path d={`M${-320 * open},0 L${-260 * open},${-120 * open} L${260 * open},${-120 * open} L${320 * open},0 Z`} fill="#B89A6A" stroke={LN} strokeWidth={6} />}
  </g>
);

/** a closed thick book (an encyclopedia), gold band, no title text */
export const Book: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = '#2E5A4A' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-340} width={520} height={680} rx={20} fill={color} stroke={LN} strokeWidth={8} />
    <rect x={-260} y={-340} width={60} height={680} fill={dk(color, 0.25)} stroke={LN} strokeWidth={5} />
    <rect x={-160} y={-260} width={360} height={30} fill="#C9A441" /><rect x={-160} y={230} width={360} height={30} fill="#C9A441" />
    <path d="M20,-120 l60,90 l-60,90 l-60,-90 Z" fill="none" stroke="#C9A441" strokeWidth={10} />
    <rect x={262} y={-320} width={30} height={640} fill="#F2E6CC" stroke={LN} strokeWidth={4} />
  </g>
);

/** small black silhouettes of legend creatures (palm woman, donkey-legged woman, ghoul, fish, headless camel); hi = index picked out in pale */
export const Silhouettes: React.FC<{ y: number; f: number; hi?: number; n?: number }> = ({ y, f, hi = -1, n = 6 }) => {
  const shapes = [
    'M0,0 L0,-260 M-80,-200 Q0,-320 80,-200 M-60,-160 Q0,-260 60,-160',
    'M-40,0 L-40,-120 L40,-120 L40,0 M-50,-120 Q0,-300 50,-120 M0,-240 a30,30 0 1,1 0.1,0',
    'M-60,0 Q-80,-200 0,-240 Q80,-200 60,0 M-30,-200 l10,10 M30,-200 l-10,10',
    'M-100,-100 Q0,-180 100,-100 Q0,-20 -100,-100 Z M100,-100 l50,-40 l0,80 Z',
    'M-120,0 L-120,-120 Q0,-200 120,-120 L120,0 M120,-120 Q140,-200 160,-180',
  ];
  return (
    <g>{Array.from({ length: n }, (_, i) => {
      const x = -1500 + i * 600, isHi = i === hi;
      if (i === 2) return <g key={i} transform={`translate(${x},${y + Math.sin(f / 20 + i) * 8}) scale(0.32)`}><path d="M-420,-560 L300,-1560 Q150,-1150 110,-820 Q60,-640 -20,-520 Z" fill={isHi ? '#EDE7D6' : '#120C18'} stroke={isHi ? LN : '#3A2A44'} strokeWidth={14} />{[-300, -100, 100, 300].map((lx, k) => <path key={k} d={`M${lx * 0.5},-500 L${lx * 1.3},-300 L${lx * 1.6},0`} stroke={isHi ? '#7E86A0' : '#120C18'} strokeWidth={22} fill="none" />)}{isHi && <Glow x={0} y={-900} r={700} color="#DCE6FF" o={0.3} />}</g>;
      return <g key={i} transform={`translate(${x},${y + Math.sin(f / 20 + i) * 8})`}><path d={shapes[i % shapes.length]} stroke="#120C18" strokeWidth={34} fill="#120C18" strokeLinecap="round" strokeLinejoin="round" opacity={hi >= 0 && !isHi ? 0.5 : 1} /></g>;
    })}</g>
  );
};

/** a museum glass case with a small white sail model on a plinth */
export const MuseumCase: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-160} width={520} height={160} fill="#5A4A3A" stroke={LN} strokeWidth={6} />
    <rect x={-240} y={-760} width={480} height={600} fill="#BFD8E8" opacity={0.18} stroke="#E8F2F8" strokeWidth={6} />
    <path d="M-200,-740 L-120,-180" stroke="#FFFFFF" strokeWidth={10} opacity={0.3} />
    <g transform={`translate(0,-170) scale(0.36)`}><path d="M-420,-560 L300,-1560 Q150,-1150 110,-820 Q60,-640 -20,-520 Z" fill="#EDE7D6" stroke={LN} strokeWidth={14} />{[-300, -100, 100, 300].map((lx, k) => <path key={k} d={`M${lx * 0.5},-500 L${lx * 1.3},-300 L${lx * 1.6},0`} stroke="#7E86A0" strokeWidth={22} fill="none" />)}</g>
    <Glow x={0} y={-500} r={400} color="#FFE6B0" o={0.18 + Math.sin(f / 20) * 0.04} />
  </g>
);

/** a calendar page with one day circled (mark 0..1 draws the circle), baby icon if baby */
export const CalPage: React.FC<{ x: number; y: number; s?: number; mark?: number; baby?: boolean; rot?: number }> = ({ x, y, s = 1, mark = 0, baby, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-360} width={600} height={720} rx={14} fill="#F4EAD6" stroke={LN} strokeWidth={7} />
    <rect x={-300} y={-360} width={600} height={120} rx={14} fill="#B5473C" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 28 }, (_, i) => <rect key={i} x={-260 + (i % 7) * 76} y={-200 + Math.floor(i / 7) * 120} width={52} height={70} rx={8} fill="#E2D2B4" />)}
    {mark > 0 && <path d={`M${36},-60 a60,55 0 1,1 -0.1,0`} stroke="#C8102E" strokeWidth={10} fill="none" strokeDasharray={400} strokeDashoffset={400 * (1 - mark)} />}
    {baby && <g transform="translate(130,200) scale(0.4)"><path d="M-170,0 Q-200,-90 -90,-110 L120,-100 Q190,-60 170,0 Q0,40 -170,0 Z" fill="#F4ECDA" stroke={LN} strokeWidth={8} /><circle cx={-130} cy={-80} r={62} fill="#D49A70" stroke={LN} strokeWidth={6} /></g>}
  </g>
);

/** a modern phone, screen lit */
export const Phone: React.FC<{ x: number; y: number; s?: number; f: number; rot?: number }> = ({ x, y, s = 1, f, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-230} width={240} height={460} rx={34} fill="#1A1A22" stroke={LN} strokeWidth={6} />
    <rect x={-100} y={-200} width={200} height={400} rx={20} fill="#3A6AB0" />
    <circle cx={0} cy={-40} r={50} fill="#F4F0E6" opacity={0.85} /><rect x={-60} y={40} width={120} height={20} rx={10} fill="#F4F0E6" opacity={0.7} />
    {[1, 2].map((k) => <path key={k} d={`M${140 + k * 30},-120 q${30},${60} 0,${120}`} stroke="#BFD0FF" strokeWidth={8} fill="none" opacity={(Math.sin(f / 6 - k) + 1) / 2} />)}
  </g>
);

/** rooftop sleeping mats with pillows */
export const Mats: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 3 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i - (n - 1) / 2) * 560},0)`}>
      <rect x={-240} y={-20} width={480} height={60} rx={14} fill={['#C9A46A', '#B8905A', '#D4B47A'][i % 3]} stroke={LN} strokeWidth={5} />
      <rect x={-230} y={-50} width={110} height={40} rx={18} fill="#E6DCC6" stroke={LN} strokeWidth={4} />
    </g>)}
  </g>
);

/** the corniche railing along the water */
export const Railing: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -3000, x1 = 3000 }) => (
  <g>
    <rect x={x0} y={y - 150} width={x1 - x0} height={18} fill="#C8CCD8" stroke={LN} strokeWidth={4} />
    {Array.from({ length: Math.floor((x1 - x0) / 160) }, (_, i) => <rect key={i} x={x0 + i * 160} y={y - 150} width={14} height={150} fill="#A8ACB8" />)}
  </g>
);
