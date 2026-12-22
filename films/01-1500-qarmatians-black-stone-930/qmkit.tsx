// The Qarmatians 930: this story's own cast and sets, in the kit's manner (dark outline, flat fill, one darker side,
// one light edge). Cast: Abu Tahir and Abu Sa'id al-Jannabi, Qarmatian fighters, pilgrims in ihram, Meccans, the Abbasid
// caliph al-Muqtadir, the Fatimid caliph, the young Persian, Abu Tahir's mother, Hudhayl men, goldsmiths, a chronicler.
// Sets: the Kaaba seen from outside (door, golden waterspout, the corner stone: in / crack / gone / frame), the Haram
// colonnade, Mecca's hills, a walled city (Basra, Kufa, Baghdad), the Kufa mosque arcade, the sack, the seven pieces,
// the silver frame, a bowl of water, two planets, sandals, a broken bridge, and the Arabia map with pins and routes.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN, omani } from './gulfkit';
import { look } from './bbkit';

const dk = (c: string, k = 0.28) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.32) => mix(c, '#fff8ea', k);
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40', '#E0A87C'];

// ---------- cast ----------
/** a Qarmatian fighter: dark robe, ghutra in sand or dark red, beard by seed */
export const qarm = (i: number): Look => ({ ...omani(i + 3), skin: SKIN[(i + 2) % SKIN.length], top: ['#5A4636', '#6A3A2E', '#4A4A3A', '#7A5A3A'][i % 4], bottom: ['#D9C7A0', '#C9B48A'][i % 2], hat: 'ghutra', hatColor: ['#C9B48A', '#8A2E2E', '#D8CCB0', '#5A3A2A'][i % 4], beard: rnd(i * 3.1) > 0.25, seed: 700 + i });
/** a pilgrim in ihram: two white cloths, bare head */
export const pilgrim = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: ['short', 'bald', 'short', 'slick'][i % 4] as any, hairColor: ['#1A1210', '#2A1A14', '#8A8A8A'][i % 3], outfit: 'coat', top: i % 3 === 2 ? '#F2EEE4' : '#FBF8F0', trim: '#E4DED0', bottom: '#F6F2EA', shoe: '#8A6A4A', hat: 'none', beard: rnd(i * 2.7) > 0.3, mustache: true, seed: 720 + i });
/** a man of Mecca: robe and turban */
export const meccan = (i: number): Look => ({ ...omani(i + 1), skin: SKIN[(i + 4) % SKIN.length], top: ['#E9DDC4', '#D8C8A6', '#EFE6D2'][i % 3], hat: 'massar', hatColor: ['#F4F0E6', '#C9B48A', '#2E5E7E'][i % 3], seed: 740 + i });
/** a Hudhayl tribesman: plain robe, dark headcloth */
export const hudhayl = (i: number): Look => ({ ...omani(i + 5), skin: SKIN[(i + 1) % SKIN.length], top: ['#B89A70', '#A88A60', '#C8AA80'][i % 3], hat: 'ghutra', hatColor: ['#3A2A22', '#5A4A3A', '#2A2A30'][i % 3], beard: true, seed: 760 + i });
export const QM: Record<string, Look> = {
  tahir: { ...omani(2), skin: '#C48A60', top: '#3A2E2A', trim: '#C9A24A', bottom: '#E2D6BC', hat: 'ghutra', hatColor: '#E9E2D2', beard: false, goatee: true, mustache: true, eye: '#3A2414', seed: 800 },
  said: { ...omani(4), skin: '#B87D55', top: '#4A3A30', trim: '#C9A24A', bottom: '#D9C7A0', hat: 'ghutra', hatColor: '#D8CCB0', beard: true, hairColor: '#6A6A6A', seed: 801 },
  muqtadir: { ...omani(1), skin: '#D8A27C', top: '#16141C', trim: '#C9A24A', bottom: '#2A2630', hat: 'massar', hatColor: '#0E0C12', beard: true, seed: 802 },
  fatimid: { ...omani(3), skin: '#C48A60', top: '#F4F0E6', trim: '#2F6B55', bottom: '#EFE6D2', hat: 'massar', hatColor: '#F8F6F0', beard: true, seed: 803 },
  isfahani: { skin: '#E8B48E', hair: 'curly', hairColor: '#2A1A14', outfit: 'coat', top: '#6A2E5A', trim: '#E8B84A', bottom: '#2B3A67', shoe: '#2A1E1A', hat: 'pagri', hatColor: '#E8B84A', beard: false, mustache: false, seed: 804 },
  mother: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#3A2A3A', seed: 805 },
  governor: { ...omani(0), skin: '#C98A62', top: '#2E4A5E', trim: '#C9A24A', bottom: '#E9DDC4', hat: 'massar', hatColor: '#F4F0E6', beard: true, seed: 806 },
  khusraw: { skin: '#E0A87C', hair: 'short', hairColor: '#6A6A6A', outfit: 'coat', top: '#3A5A4A', trim: '#E9E2D2', bottom: '#2A3A30', hat: 'pagri', hatColor: '#E9E2D2', beard: true, seed: 807 },
  scholar: { ...omani(2), top: '#5A4A3A', trim: '#E9E2D2', hat: 'massar', hatColor: '#F4F0E6', beard: true, hairColor: '#E2DCCD', seed: 808 },
  smith1: { ...omani(1), top: '#8A6A4A', bottom: '#D9C7A0', hat: 'massar', hatColor: '#C9B48A', beard: true, seed: 809 },
  smith2: { ...omani(5), top: '#6A5A4A', bottom: '#D9C7A0', hat: 'massar', hatColor: '#E9E2D2', beard: false, mustache: true, seed: 810 },
  brother1: { ...omani(3), top: '#4A3E36', trim: '#C9A24A', hat: 'ghutra', hatColor: '#D8CCB0', beard: true, seed: 811 },
  brother2: { ...omani(6), top: '#5A4636', trim: '#C9A24A', hat: 'ghutra', hatColor: '#C9B48A', beard: true, seed: 812 },
  courtier: { ...omani(4), top: '#2A2630', trim: '#C9A24A', hat: 'massar', hatColor: '#16141C', beard: true, seed: 813 },
  guard: { ...omani(0), top: '#2A2630', bottom: '#3A3446', hat: 'helmet', hatColor: '#8A929C', beard: true, seed: 814 },
};
/** cast keys: QM name, 'q3' fighter, 'p2' pilgrim, 'm1' Meccan, 'h1' Hudhayl, numbers (bbkit), anything else via bbkit look */
export const qlook = (k: string | number): Look => {
  if (typeof k === 'string') {
    if (QM[k]) return QM[k];
    const m = /^([qpmh])(\d+)$/.exec(k);
    if (m) return ({ q: qarm, p: pilgrim, m: meccan, h: hudhayl } as any)[m[1]](+m[2]);
  }
  return look(k);
};
export const isFighter = (k: string | number) => typeof k === 'string' && (/^q\d+$/.test(k) || /^h\d+$/.test(k) || k === 'guard');

// ---------- the Kaaba (outside only) ----------
/** base centre at x,y. Front face (with the door) to the viewer, side face to the right. door 1 = in place, 0 = removed (dark gap).
 *  stone: 'in' | 'crack' | 'gone' | 'frame' at the left (eastern) corner; t 0..1 animates crack/gone/frame. dark for dusk/night. */
export const Kaaba: React.FC<{ x: number; y: number; s?: number; door?: number; stone?: 'in' | 'crack' | 'gone' | 'frame'; t?: number; dark?: number; f?: number; spout?: boolean }> = ({ x, y, s = 1, door = 1, stone = 'in', t = 1, dark = 0, f = 0, spout = true }) => {
  const W = 900, D = 520, H = 1000, sk = 150; // front width, side depth, height, side rise
  const k1 = mix('#16131A', '#05040A', dark * 0.5), k2 = mix('#0A080E', '#020104', dark * 0.5), edge = mix('#3A3444', '#15121C', dark);
  const gold = mix('#E2B44A', '#7A5A2A', dark * 0.6), goldD = dk(gold, 0.3);
  const bandY = -H * 0.74;
  const sx = -W / 2 + 8, sy = -H * 0.17; // the stone's place on the left edge
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={W * 0.1} cy={14} rx={W * 0.85} ry={60} fill="#000" opacity={0.18} />
      {/* side face */}
      <path d={`M${W / 2},0 L${W / 2 + D},${-sk} L${W / 2 + D},${-H - sk} L${W / 2},${-H} Z`} fill={k2} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${W / 2},${bandY} L${W / 2 + D},${bandY - sk} L${W / 2 + D},${bandY - sk + 70} L${W / 2},${bandY + 70} Z`} fill={goldD} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 4 }, (_, i) => <path key={'sd' + i} d={`M${W / 2 + 40 + i * 120},${bandY - 10 - (40 + i * 120) * sk / D + 26} l60,${-60 * sk / D}`} stroke={mix(goldD, '#000', 0.3)} strokeWidth={8} />)}
      {/* roof */}
      <path d={`M${-W / 2},${-H} L${W / 2},${-H} L${W / 2 + D},${-H - sk} L${-W / 2 + D},${-H - sk} Z`} fill={edge} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      {spout && <g transform={`translate(${W / 2 + D * 0.55},${-H - sk * 0.55})`}><path d="M0,0 L70,40 L70,62 L0,22 Z" fill={gold} stroke={LN} strokeWidth={4} /><circle cx={62} cy={44} r={6 + Math.max(0, Math.sin(f / 9)) * 8} fill="#FFF6C8" opacity={0.7} /></g>}
      {/* front face */}
      <rect x={-W / 2} y={-H} width={W} height={H} fill={k1} stroke={LN} strokeWidth={8} />
      <path d={`M${-W / 2 + 10},${-H + 10} L${-W / 2 + 10},-10`} stroke={edge} strokeWidth={10} opacity={0.7} />
      <rect x={-W / 2} y={bandY} width={W} height={70} fill={gold} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 7 }, (_, i) => <path key={'bd' + i} d={`M${-W / 2 + 40 + i * 125},${bandY + 22} l70,0 M${-W / 2 + 55 + i * 125},${bandY + 46} l40,0`} stroke={goldD} strokeWidth={8} />)}
      {Array.from({ length: 3 }, (_, i) => <rect key={'pn' + i} x={-W / 2 + 120 + i * 260} y={bandY + 110} width={150} height={60} rx={8} fill="none" stroke={goldD} strokeWidth={6} opacity={0.75} />)}
      {/* the door, raised above the ground */}
      <g transform={`translate(${W * 0.12},0)`}>
        {door > 0.02 ? <g opacity={door}>
          <rect x={-90} y={-H * 0.62} width={180} height={340} fill={gold} stroke={LN} strokeWidth={6} />
          <path d={`M0,${-H * 0.62} L0,${-H * 0.62 + 340}`} stroke={goldD} strokeWidth={6} />
          {[0, 1, 2].map((i) => <rect key={i} x={-70} y={-H * 0.62 + 30 + i * 100} width={140} height={70} rx={6} fill="none" stroke={goldD} strokeWidth={5} />)}
          <circle cx={-14} cy={-H * 0.62 + 180} r={9} fill={goldD} /><circle cx={14} cy={-H * 0.62 + 180} r={9} fill={goldD} />
        </g> : null}
        {door < 0.98 && <rect x={-90} y={-H * 0.62} width={180} height={340} fill="#020104" stroke={LN} strokeWidth={6} opacity={1 - door} />}
      </g>
      {/* the stone's corner */}
      <g transform={`translate(${sx},${sy})`}>
        {stone === 'gone' ? <g><ellipse cx={0} cy={0} rx={52} ry={64} fill="#020104" stroke="#6A6070" strokeWidth={5} /><ellipse cx={0} cy={0} rx={40 * (1 - t * 0.2)} ry={50} fill="none" stroke="#2A2430" strokeWidth={4} /></g>
          : <g>
            <ellipse cx={0} cy={0} rx={58} ry={70} fill={stone === 'frame' ? mix('#7A7A84', '#E8ECF2', t) : '#9A9AA4'} stroke={LN} strokeWidth={6} />
            <ellipse cx={0} cy={0} rx={38} ry={48} fill="#1C1418" stroke={LN} strokeWidth={4} />
            {stone === 'frame' && t > 0.3 && <><path d="M-48,-40 A60,72 0 0 1 20,-68" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={(t - 0.3) * 1.2} /><circle cx={30} cy={-52} r={6 + Math.max(0, Math.sin(f / 7)) * 10} fill="#FFFFFF" opacity={0.8 * t} /></>}
            {stone === 'crack' && <g stroke="#E8E0D0" strokeWidth={3} fill="none" opacity={t}><path d="M-30,-20 L-6,0 L-20,26 M-6,0 L22,-10 L30,18 M4,-40 L-6,0" /></g>}
            <path d="M-20,-30 Q-4,-38 10,-28" stroke="#3A3036" strokeWidth={5} fill="none" />
          </g>}
      </g>
    </g>
  );
};

/** the low curved wall of the Hijr beside the Kaaba's side, and the small Maqam on its stand in front */
export const Hijr: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,0 C80,140 520,170 700,40 L700,90 C520,220 80,190 0,50 Z" fill="#E8E2D6" stroke={LN} strokeWidth={6} /><path d="M10,10 C90,150 520,180 690,50" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} /></g>
);
export const Maqam: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-40} y={-40} width={80} height={40} fill="#D8D0C0" stroke={LN} strokeWidth={4} /><path d="M-34,-40 L-34,-150 Q0,-190 34,-150 L34,-40 Z" fill="#E2B44A" stroke={LN} strokeWidth={5} /><path d="M-18,-60 L-18,-140 M0,-60 L0,-150 M18,-60 L18,-140" stroke="#8A6A2A" strokeWidth={4} /><circle cx={10} cy={-150} r={4 + Math.max(0, Math.sin(f / 8)) * 6} fill="#FFF6C8" opacity={0.7} /></g>
);

/** the colonnade around the courtyard: a row of pointed arches with a parapet and two minarets */
export const Colonnade: React.FC<{ y: number; x0?: number; x1?: number; s?: number; dark?: number; lit?: number }> = ({ y, x0 = -2600, x1 = 2600, s = 1, dark = 0, lit = 0 }) => {
  const c = mix('#E8DCC4', '#3A3048', dark * 0.75), sd = dk(c, 0.25), w = 180 * s, h = 300 * s, n = Math.ceil((x1 - x0) / w);
  return (
    <g>
      <rect x={x0} y={y - h - 60 * s} width={x1 - x0} height={h + 60 * s} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={x0} y={y - h - 60 * s} width={x1 - x0} height={22 * s} fill={lt(c, 0.25)} />
      {Array.from({ length: n }, (_, i) => { const cx = x0 + w / 2 + i * w; return <g key={i}><path d={`M${cx - w * 0.36},${y} L${cx - w * 0.36},${y - h * 0.62} Q${cx},${y - h * 0.98} ${cx + w * 0.36},${y - h * 0.62} L${cx + w * 0.36},${y} Z`} fill={lit ? mix(sd, '#FFB860', 0.35 * lit) : sd} stroke={LN} strokeWidth={4} />{Array.from({ length: 2 }, (_, j) => <path key={j} d={`M${cx - w * 0.5 + j * w},${y - h - 60 * s} l${w * 0.25},-${28 * s} l${w * 0.25},${28 * s}`} fill={c} stroke={LN} strokeWidth={3} />)}</g>; })}
      {[x0 + (x1 - x0) * 0.12, x0 + (x1 - x0) * 0.86].map((mx, i) => <g key={'m' + i} transform={`translate(${mx},${y - h - 60 * s})`}><rect x={-34 * s} y={-520 * s} width={68 * s} height={520 * s} fill={c} stroke={LN} strokeWidth={5} /><rect x={8 * s} y={-520 * s} width={26 * s} height={520 * s} fill={sd} /><rect x={-50 * s} y={-380 * s} width={100 * s} height={26 * s} fill={lt(c)} stroke={LN} strokeWidth={4} /><path d={`M${-34 * s},${-520 * s} Q0,${-640 * s} ${34 * s},${-520 * s} Z`} fill={c} stroke={LN} strokeWidth={4} /></g>)}
    </g>
  );
};

/** Mecca's bare hills: dark brown-grey jagged ridges (Abu Qubays and the rest) */
export const MHills: React.FC<{ y: number; h?: number; dark?: number; seed?: number; color?: string }> = ({ y, h = 600, dark = 0, seed = 3, color = '#7A5E4E' }) => {
  const c = mix(color, '#2A2238', dark * 0.7), sd = dk(c, 0.3);
  const pts = Array.from({ length: 16 }, (_, i) => [-3000 + i * 400, y - h * (0.45 + rnd(seed * 7 + i) * 0.55)]);
  const d = `M-3000,${y} ` + pts.map(([px, py]) => `L${px},${py}`).join(' ') + ` L3400,${y} Z`;
  return <g><path d={d} fill={c} stroke={LN} strokeWidth={6} strokeLinejoin="round" />{pts.map(([px, py], i) => i % 2 ? <path key={i} d={`M${px},${py} L${px + 160},${y} L${px + 60},${y} Z`} fill={sd} opacity={0.8} /> : null)}</g>;
};

/** a Hijazi house: two or three storeys, wooden window screens (rawashin) */
export const HHouse: React.FC<{ x: number; y: number; s?: number; seed?: number; dark?: number; lit?: number }> = ({ x, y, s = 1, seed = 1, dark = 0, lit = 0 }) => {
  const c = mix(['#D8C4A0', '#C8B08A', '#E2D0AE'][seed % 3], '#2A2238', dark * 0.7), sd = dk(c, 0.25), wood = mix('#7A4A2A', '#1A1020', dark * 0.6);
  const fl = 2 + (seed % 2), w = 260 + (seed % 3) * 40;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-fl * 160} width={w} height={fl * 160} fill={c} stroke={LN} strokeWidth={5} />
      <rect x={w / 2 - 50} y={-fl * 160} width={50} height={fl * 160} fill={sd} />
      {Array.from({ length: fl }, (_, i) => <g key={i}><rect x={-w / 2 + 40} y={-fl * 160 + 30 + i * 160} width={90} height={100} fill={lit ? '#FFC870' : wood} stroke={LN} strokeWidth={4} />{Array.from({ length: 4 }, (_, j) => <path key={j} d={`M${-w / 2 + 40},${-fl * 160 + 50 + i * 160 + j * 22} l90,0`} stroke={dk(wood, 0.3)} strokeWidth={3} />)}</g>)}
      <rect x={-w / 2 - 6} y={-fl * 160 - 16} width={w + 12} height={18} fill={lt(c, 0.2)} stroke={LN} strokeWidth={4} />
      <rect x={10} y={-110} width={60} height={110} rx={28} fill={dk(wood, 0.2)} stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** a walled city seen from outside: a long wall with towers, a gate (iron leaves, 'gone' to show them taken), domes and a minaret.
 *  burn 0..1 sets smoke and fire over the roofs. */
export const City: React.FC<{ x: number; y: number; s?: number; f: number; dark?: number; burn?: number; gate?: 'shut' | 'open' | 'gone'; color?: string; dome?: string }> = ({ x, y, s = 1, f, dark = 0, burn = 0, gate = 'shut', color = '#D2B48A', dome = '#3E8E8A' }) => {
  const c = mix(color, '#2A2238', dark * 0.7), sd = dk(c, 0.28), li = lt(c, 0.25), dm = mix(dome, '#1A1430', dark * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-700, -380, 300, 620].map((dx, i) => <g key={'h' + i}><rect x={dx - 120} y={-560 - (i % 2) * 80} width={240} height={200} fill={li} stroke={LN} strokeWidth={4} /></g>)}
      <g transform="translate(-120,-560)"><path d="M-150,0 Q-150,-220 0,-240 Q150,-220 150,0 Z" fill={dm} stroke={LN} strokeWidth={6} /><path d="M40,-230 Q150,-200 150,0 L70,0 Z" fill={dk(dm, 0.25)} /><rect x={-6} y={-300} width={12} height={60} fill="#C9A24A" /></g>
      <g transform="translate(480,-520)"><rect x={-40} y={-480} width={80} height={480} fill={c} stroke={LN} strokeWidth={5} /><rect x={-56} y={-360} width={112} height={26} fill={li} stroke={LN} strokeWidth={4} /><path d="M-40,-480 Q0,-560 40,-480 Z" fill={dm} stroke={LN} strokeWidth={4} /></g>
      <rect x={-1100} y={-380} width={2200} height={380} fill={c} stroke={LN} strokeWidth={7} />
      <rect x={-1100} y={-380} width={2200} height={26} fill={li} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-1100 + i * 74 + 10},-380 l0,-34 l26,0 l0,34`} fill={c} stroke={LN} strokeWidth={4} />)}
      {[-1100, -500, 500, 1100].map((tx, i) => <g key={'t' + i} transform={`translate(${tx},0)`}><rect x={-110} y={-520} width={220} height={520} fill={c} stroke={LN} strokeWidth={6} /><rect x={50} y={-520} width={60} height={520} fill={sd} />{[0, 1, 2].map((j) => <path key={j} d={`M${-110 + j * 80},-520 l0,-40 l50,0 l0,40`} fill={c} stroke={LN} strokeWidth={4} />)}</g>)}
      <path d="M-170,0 L-170,-240 Q0,-360 170,-240 L170,0 Z" fill={gate === 'shut' ? '#4A4A52' : '#1A1420'} stroke={LN} strokeWidth={7} />
      {gate === 'shut' && <g>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-150 + i * 60},-10 L${-150 + i * 60},-250`} stroke="#2A2A32" strokeWidth={8} />)}{[0, 1, 2].map((j) => <path key={'r' + j} d={`M-170,${-60 - j * 70} L170,${-60 - j * 70}`} stroke="#6A6A74" strokeWidth={10} />)}<path d="M0,-10 L0,-300" stroke="#1A1A22" strokeWidth={8} /></g>}
      {burn > 0.02 && <g>{[-600, -200, 300, 700].map((bx, i) => <g key={'s' + i} opacity={burn}>{Array.from({ length: 4 }, (_, j) => <circle key={j} cx={bx + Math.sin(f / 20 + j + i) * 30 + j * 30} cy={-600 - j * 140 - (f * 1.5 % 140)} r={70 + j * 30} fill="#3A3038" opacity={0.5 - j * 0.1} />)}<path d={`M${bx - 50},-560 Q${bx},${-700 - Math.sin(f / 4 + i) * 30} ${bx + 50},-560 Z`} fill="#FF8A3A" /></g>)}<Glow x={0} y={-500} r={1200} color="#FF7A3A" o={0.22 * burn} /></g>}
    </g>
  );
};

/** the iron gate leaves carried away: two grilles strapped on a camel's load (drawn on their own, hand at 0,0) */
export const IronGate: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 40},${-k * 20})`}><rect x={-150} y={-120} width={300} height={240} fill="#4A4A52" stroke={LN} strokeWidth={6} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-120 + i * 60},-110 L${-120 + i * 60},110`} stroke="#2A2A32" strokeWidth={8} />)}<path d="M-150,0 L150,0" stroke="#7A7A84" strokeWidth={10} /></g>)}</g>
);

/** the Kufa mosque: an arcade of columns with a flat roof, a mihrab niche in the back wall, hanging lamps */
export const Arcade: React.FC<{ y: number; f: number; night?: boolean }> = ({ y, f, night }) => {
  const c = night ? '#8A7E9E' : '#E2D2B0', sd = dk(c, 0.3), roof = night ? '#3A3048' : '#B89A70';
  return (
    <g>
      <rect x={-2600} y={y - 1300} width={5200} height={1300} fill={dk(c, 0.45)} />
      <path d={`M-160,${y} L-160,${y - 520} Q0,${y - 720} 160,${y - 520} L160,${y} Z`} fill={night ? '#2A2238' : '#C8A878'} stroke={LN} strokeWidth={6} />
      <path d={`M-110,${y - 40} L-110,${y - 480} Q0,${y - 620} 110,${y - 480} L110,${y - 40} Z`} fill={night ? '#3A3050' : '#8A6A4A'} stroke={LN} strokeWidth={4} />
      <rect x={-2600} y={y - 1300} width={5200} height={150} fill={roof} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => { const cx = -2400 + i * 440; return Math.abs(cx) < 250 ? null : <g key={i}><rect x={cx - 34} y={y - 1150} width={68} height={1150} fill={c} stroke={LN} strokeWidth={5} /><rect x={cx + 8} y={y - 1150} width={26} height={1150} fill={sd} /><rect x={cx - 50} y={y - 1160} width={100} height={30} fill={lt(c)} stroke={LN} strokeWidth={4} /></g>; })}
      {[-1300, -500, 500, 1300].map((lx, i) => <g key={'l' + i} transform={`translate(${lx + Math.sin(f / 30 + i) * 6},${y - 1150})`}><path d="M0,0 L0,260" stroke="#3A2A22" strokeWidth={4} /><path d="M-36,260 L36,260 L22,320 L-22,320 Z" fill="#C9A24A" stroke={LN} strokeWidth={4} /><Glow x={0} y={300} r={night ? 220 : 120} color="#FFC870" o={night ? 0.5 : 0.25} /></g>)}
    </g>
  );
};

/** the sack: a heavy bundle of dark cloth tied with rope */
export const Sack: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 0, open = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={170} ry={26} fill="#000" opacity={0.2} />
    <path d="M-150,0 C-170,-120 -100,-210 -30,-220 L-10,-260 L20,-260 L40,-220 C110,-205 170,-120 150,0 Z" fill="#4A3A30" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M60,-200 C120,-170 150,-90 140,0 L70,0 C90,-80 80,-150 60,-200 Z" fill="#3A2C24" />
    <path d="M-40,-222 Q0,-240 50,-222" stroke="#C9A878" strokeWidth={10} fill="none" />
    <path d="M-100,-150 Q-60,-170 -20,-150" stroke="#6A5A4A" strokeWidth={5} fill="none" />
    {open > 0.02 && <g opacity={open}><path d="M-60,-200 Q0,-260 60,-200 Q0,-180 -60,-200 Z" fill="#1A1418" /><ellipse cx={0} cy={-208} rx={40} ry={14} fill="#1C1418" stroke="#E8ECF2" strokeWidth={3} /></g>}
  </g>
);

/** the seven pieces of the stone on a cloth; gap 0..1 pulls them apart, frame 0..1 closes the silver frame around them */
export const Pieces: React.FC<{ x: number; y: number; s?: number; gap?: number; frame?: number; f?: number }> = ({ x, y, s = 1, gap = 1, frame = 0, f = 0 }) => {
  const P: [number, number, number][] = [[0, 0, 46], [-80, -30, 34], [76, -36, 38], [-60, 56, 32], [64, 52, 36], [6, -84, 30], [8, 92, 28]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-300,120 L300,120 L260,-140 L-260,-140 Z" fill="#E9DDC4" stroke={LN} strokeWidth={6} opacity={1 - frame * 0.6} />
      {frame > 0.02 && <g><ellipse cx={0} cy={4} rx={190} ry={214} fill="#9AA0AA" stroke={LN} strokeWidth={8} opacity={frame} /><ellipse cx={0} cy={4} rx={150} ry={174} fill="#D8DCE2" opacity={frame} /><path d="M-150,-120 A190,214 0 0 1 60,-205" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={frame * 0.8} /><circle cx={80} cy={-180} r={8 + Math.max(0, Math.sin(f / 7)) * 12} fill="#FFFFFF" opacity={frame} /></g>}
      {frame > 0.02 && <ellipse cx={0} cy={4} rx={130} ry={150} fill="#1C1418" opacity={frame} />}
      {P.map(([px, py, r], i) => { const k = gap * (1 - frame); const ox = px * (1 + k * 0.9), oy = py * (1 + k * 0.9); return <path key={i} d={`M${ox - r},${oy} L${ox - r * 0.4},${oy - r * 0.9} L${ox + r * 0.7},${oy - r * 0.7} L${ox + r},${oy + r * 0.2} L${ox + r * 0.3},${oy + r * 0.9} L${ox - r * 0.8},${oy + r * 0.6} Z`} fill={['#1C1418', '#241A1E', '#181216'][i % 3]} stroke={LN} strokeWidth={4} strokeLinejoin="round" />; })}
    </g>
  );
};

/** a bowl of water with a dark piece floating and bobbing (the chronicler's test, told as a story) */
export const Bowl: React.FC<{ x: number; y: number; s?: number; f: number; drop?: number }> = ({ x, y, s = 1, f, drop = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,-60 Q-250,120 0,130 Q250,120 260,-60 Z" fill="#B87D55" stroke={LN} strokeWidth={7} />
    <ellipse cx={0} cy={-60} rx={260} ry={60} fill="#5AB4C2" stroke={LN} strokeWidth={6} />
    {[0, 1, 2].map((i) => { const r = ((f / 1.5 + i * 20) % 60) / 60; return <ellipse key={i} cx={0} cy={-62} rx={40 + r * 200} ry={10 + r * 48} fill="none" stroke="#E6FAFF" strokeWidth={4} opacity={(1 - r) * 0.6 * drop} />; })}
    <g transform={`translate(0,${-80 - (1 - drop) * 400 + Math.sin(f / 10) * 6})`}><path d="M-46,0 L-20,-34 L30,-30 L48,4 L20,22 L-30,18 Z" fill="#1C1418" stroke={LN} strokeWidth={4} /></g>
    <path d="M-200,-90 Q-100,-110 0,-112" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} fill="none" />
  </g>
);

/** two bright planets drawing together in a night sky (Saturn and Jupiter); t 0..1 closes the gap */
export const Planets: React.FC<{ x: number; y: number; t: number; f: number }> = ({ x, y, t, f }) => (
  <g transform={`translate(${x},${y})`}>
    {[-1, 1].map((d) => { const px = d * (260 - t * 200); return <g key={d} transform={`translate(${px},${d * 20})`}><Glow x={0} y={0} r={120} color={d < 0 ? '#FFE6A8' : '#FFF6E0'} o={0.4 + Math.sin(f / 12 + d) * 0.08} /><circle r={d < 0 ? 26 : 32} fill={d < 0 ? '#E8C878' : '#FFF2D8'} stroke="#3A2A20" strokeWidth={3} />{d < 0 && <ellipse rx={48} ry={10} fill="none" stroke="#E8C878" strokeWidth={5} transform="rotate(-18)" />}</g>; })}
  </g>
);

/** a pair of dropped sandals */
export const Sandals: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{[0, 1].map((i) => <g key={i} transform={`translate(${i * 70},${i * 16}) rotate(${i * 24})`}><ellipse cx={0} cy={0} rx={22} ry={50} fill="#8A5A3A" stroke={LN} strokeWidth={4} /><path d="M-18,-16 Q0,-30 18,-16" stroke="#5A3A22" strokeWidth={7} fill="none" /></g>)}</g>
);

/** a bridge on a canal: whole, or broken in the middle (t 0..1), with flood water rising over the fields */
export const Bridge: React.FC<{ x: number; y: number; s?: number; t?: number; f: number }> = ({ x, y, s = 1, t = 0, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-1400} y={0} width={2800} height={160} fill="#4A8EA0" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-1400 + i * 500 + (f * 2) % 500},${40 + (i % 2) * 50} q60,-14 120,0`} stroke="#9AD4E0" strokeWidth={6} fill="none" />)}
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * t * 14} ${d * 520} -20)`}><path d={`M${d * 900},-20 L${d * 60 * (1 + t * 2)},-20 L${d * 60 * (1 + t * 2)},20 L${d * 900},20 Z`} fill="#B89A70" stroke={LN} strokeWidth={6} /><rect x={d > 0 ? 400 : -460} y={20} width={60} height={160} fill="#8A6A4A" stroke={LN} strokeWidth={5} /></g>)}
  </g>
);

// ---------- the map ----------
const PX = (lon: number, lat: number): [number, number] => [(lon - 45) * 130, -(lat - 24) * 130];
const pth = (pts: number[][]) => pts.map(([lo, la], i) => { const [px, py] = PX(lo, la); return `${i ? 'L' : 'M'}${px.toFixed(0)},${py.toFixed(0)}`; }).join(' ') + ' Z';
const SEA = pth([[48, 30], [48.8, 29.9], [50, 30], [50.8, 28.9], [51.5, 27.9], [52.5, 27.4], [54.5, 26.6], [56.2, 27.1], [57.3, 25.6], [59, 25.3], [61.5, 25], [66, 25], [66, 4], [49, 4], [51.3, 11.8], [45, 10.4], [43.3, 11.6], [42, 14], [39.5, 15.8], [38.5, 18], [37.3, 21], [36.5, 22.5], [35.7, 24], [34, 26.5], [32.5, 29.9], [34.5, 28], [35, 29.5], [36.5, 26], [39, 22], [41, 18], [42.7, 15], [43.3, 12.7], [45, 12.8], [48, 14], [52, 16], [55, 17.5], [57, 18.9], [58.5, 20.5], [59.8, 22.5], [58.7, 23.7], [56.4, 24.8], [56.3, 26.3], [55.5, 25.4], [54, 24.2], [52, 24], [51.6, 25.2], [51.3, 26.1], [50.8, 25.6], [50.2, 25.7], [49.6, 26.8], [48.8, 27.6], [48, 29.4]]);
const MED = pth([[24, 31], [29, 31], [32, 31.2], [34.3, 31.4], [35, 33], [35.9, 34.6], [36, 37.5], [24, 37.5]]);
const riv = (pts: number[][]) => pts.map(([lo, la], i) => { const [px, py] = PX(lo, la); return `${i ? 'L' : 'M'}${px.toFixed(0)},${py.toFixed(0)}`; }).join(' ');
const EUPH = riv([[38.5, 36.5], [40, 35], [42, 34.4], [43.6, 32.5], [44.3, 32], [46.3, 31], [47.4, 31], [48, 30.2]]);
const TIG = riv([[42.5, 37.5], [43.2, 36.3], [43.7, 34.8], [44.4, 33.3], [45.5, 32.5], [46.8, 31.6], [47.4, 31]]);
export const QMPINS: Record<string, [number, number, string, number?]> = {
  mecca: [39.83, 21.42, 'MECCA', -1], kufa: [44.4, 32.03, 'KUFA', -1], baghdad: [44.37, 33.31, 'BAGHDAD'], basra: [47.8, 30.5, 'BASRA'],
  ahsa: [49.6, 25.4, 'HAJAR / AL-AHSA'], qatif: [50.0, 26.56, 'QATIF'], jannaba: [50.5, 29.6, 'JANNABA'], syria: [37.05, 35.0, 'SYRIA', -1], medina: [39.6, 24.47, 'MEDINA', -1],
};
const ROUTES: Record<string, number[][]> = {
  raid: [[49.6, 25.4], [46.7, 24.6], [43, 23], [39.83, 21.42]],
  back: [[39.83, 21.42], [43, 23.2], [46.7, 24.8], [49.6, 25.4]],
  kufa: [[49.6, 25.4], [47.8, 28.5], [46, 30.5], [44.4, 32.03]],
  basra: [[49.6, 25.4], [48.6, 27.6], [47.8, 30.5]],
  baghdad: [[44.4, 32.03], [44.37, 33.31]],
  hajj: [[44.37, 33.31], [44.4, 32.03], [43, 28.5], [41, 25], [39.83, 21.42]],
  ret: [[44.4, 32.03], [42, 28], [40.5, 24.5], [39.83, 21.42]],
  jannaba: [[50.5, 29.6], [50.2, 27.8], [49.6, 25.4]],
  split: [[37.05, 35.0], [44, 30], [49.6, 25.4]],
};
/** the map: pins {key: 0..1}, routes {key: 0..1 drawn}, news 0..1 (rings from Mecca), bahrayn 0..1 (the region shaded), ifriqiya (an arrow off the west edge) */
export const ArabiaMap: React.FC<{ f: number; pins?: Record<string, number>; routes?: Record<string, number>; news?: number; bahrayn?: number; ifriqiya?: number; iraq?: number }> = ({ f, pins = {}, routes = {}, news = 0, bahrayn = 0, ifriqiya = 0, iraq = 0 }) => {
  const [mx, my] = PX(39.83, 21.42);
  return (
    <g>
      <rect x={-3200} y={-2600} width={6400} height={5000} fill="#E6C998" />
      {Array.from({ length: 9 }, (_, i) => <path key={'d' + i} d={`M${-1200 + i * 300},${-200 + (i % 3) * 300} q60,-30 120,0 q60,30 120,0`} stroke="#D4B07A" strokeWidth={8} fill="none" opacity={0.6} />)}
      {iraq > 0 && <ellipse cx={-60} cy={-1080} rx={420 * iraq} ry={300 * iraq} fill="#C8102E" opacity={0.15} />}
      {bahrayn > 0 && <path d={pth([[47.8, 29], [50.4, 26.5], [51.4, 24.5], [49, 23.3], [47.6, 25.5]])} fill="#2F6B55" opacity={0.28 * bahrayn} stroke="#2F6B55" strokeWidth={6} strokeDasharray="20 14" />}
      <path d={SEA} fill="#3FA0B0" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d={MED} fill="#3FA0B0" stroke={LN} strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => <path key={'w' + i} d={`M${600 + i * 160},${1300 + (i % 3) * 120} q30,-12 60,0`} stroke="#8ACCD6" strokeWidth={6} fill="none" />)}
      <path d={EUPH} stroke="#3FA0B0" strokeWidth={14} fill="none" strokeLinecap="round" /><path d={TIG} stroke="#3FA0B0" strokeWidth={12} fill="none" strokeLinecap="round" />
      <text x={-300} y={500} fontFamily="Alfa Slab One" fontSize={110} fill="#B8905A" opacity={0.7}>ARABIA</text>
      <text x={900} y={-300} fontFamily="Alfa Slab One" fontSize={60} fill="#2A6A78" opacity={0.8} transform="rotate(-30 900 -300)">THE GULF</text>
      <text x={-1500} y={600} fontFamily="Alfa Slab One" fontSize={60} fill="#2A6A78" opacity={0.8} transform="rotate(60 -1500 600)">RED SEA</text>
      {bahrayn > 0.3 && <text x={760} y={120} fontFamily="Alfa Slab One" fontSize={64} fill="#2F6B55" stroke="#FFF6E0" strokeWidth={8} paintOrder="stroke" opacity={bahrayn}>BAHRAYN</text>}
      {news > 0 && [0, 1, 2].map((i) => { const r = ((news * 3 + i / 3) % 1); return <circle key={i} cx={mx} cy={my} r={200 + r * 1800} fill="none" stroke="#C8102E" strokeWidth={14} opacity={(1 - r) * 0.6} />; })}
      {ifriqiya > 0 && <g opacity={ifriqiya}><path d="M-1600,-1500 L-2000,-1500 M-2000,-1500 l60,-40 M-2000,-1500 l60,40" stroke="#2A1420" strokeWidth={14} fill="none" strokeLinecap="round" /><text x={-1580} y={-1480} fontFamily="Alfa Slab One" fontSize={70} fill="#2A1420" stroke="#FFF6E0" strokeWidth={10} paintOrder="stroke">IFRIQIYA</text></g>}
      {Object.entries(routes).map(([k, v]) => (ROUTES[k] && v > 0 ? <path key={k} d={routePart(k, v)} stroke="#C8102E" strokeWidth={16} fill="none" strokeDasharray="44 26" strokeLinecap="round" /> : null))}
      {Object.entries(routes).map(([k, v]) => { const r = ROUTES[k]; if (!r || v <= 0 || v >= 1) return null; const [ex, ey] = along(r, v); return <circle key={'h' + k} cx={ex} cy={ey} r={26} fill="#C8102E" stroke={LN} strokeWidth={5} />; })}
      {Object.entries(pins).map(([k, v]) => { const p = QMPINS[k]; if (!p || v <= 0) return null; const [px, py] = PX(p[0], p[1]); return <g key={k} transform={`translate(${px},${py}) scale(${v})`}>
        <circle r={36} fill="#C8102E" stroke={LN} strokeWidth={6} /><circle r={14} fill="#FFF2C8" />
        <text x={(p[3] ?? 1) * 52} y={-30} textAnchor={(p[3] ?? 1) < 0 ? 'end' : 'start'} fontFamily="Alfa Slab One" fontSize={72} fill="#2A1420" stroke="#FFF6E0" strokeWidth={10} paintOrder="stroke">{p[2]}</text>
      </g>; })}
    </g>
  );
};
/** point at fraction v along a route (lon/lat list), in map units */
export const along = (r: number[][], v: number): [number, number] => {
  const P = r.map(([a, b]) => PX(a, b)); const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const t = clamp(v) * L[L.length - 1]; let i = 1; while (i < P.length - 1 && L[i] < t) i++;
  const k = (t - L[i - 1]) / Math.max(1, L[i] - L[i - 1]);
  return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k];
};
/** the drawn part of a route as a path string (0..v) */
export const routePart = (k: string, v: number) => {
  const r = ROUTES[k]; if (!r) return ''; const P = r.map(([a, b]) => PX(a, b));
  const L: number[] = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const t = clamp(v) * L[L.length - 1]; let d = `M${P[0][0]},${P[0][1]}`;
  for (let i = 1; i < P.length; i++) { if (L[i] <= t) d += ` L${P[i][0]},${P[i][1]}`; else { const [ex, ey] = along(r, v); d += ` L${ex},${ey}`; break; } }
  return d;
};
export const mapXY = PX;
