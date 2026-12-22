// Wadi Abqar: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: Hamad (19; old with a grey beard), grandmother Maryam, his rival Sultan, the town sheikh, the grandson (2005),
// the poet al-A'sha and his host, the old poets of the legend, a scholar, a schoolboy.
// Sets: the ghaf tree of the majlis, the voice behind the dune (a dark leaning shape against the stars, never clear),
// a line of verse that writes itself (gold from the voice, grey and plain when it is Hamad's own), the notebook with the
// list of memories (lines that fade), the wooden box, the palm-frond mat being woven, a cradle, a lyre, a blackboard.
import React from 'react';
import { clamp, mix, noise } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
export const AC: Record<string, Look> = {
  hamad: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F2EDE2', trim: '#E2D8C2', bottom: '#F2EDE2', hat: 'massar', hatColor: '#2E6B8A', mustache: true, eye: '#3A2414', seed: 101 },
  oldhamad: { skin: '#A8704C', hair: 'short', hairColor: '#C9C4BA', outfit: 'coat', top: '#E2D8C2', trim: '#CFC4AC', bottom: '#E2D8C2', hat: 'massar', hatColor: '#2E4A5E', beard: true, mustache: true, eye: '#3A2414', seed: 102 },
  maryam: { skin: '#9A6446', hair: 'long', hairColor: '#C9C4BA', outfit: 'dress', top: '#2E3A5A', bottom: '#1E2438', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 103 },
  sultan: { skin: '#C08A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#C9A55A', bottom: '#E9E2D2', hat: 'massar', hatColor: '#B5473C', beard: true, mustache: true, eye: '#3A2414', seed: 104 },
  sheikh: { skin: '#A06848', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#6A4A2A', trim: '#C9A55A', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 105 },
  grandson: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#7C2E6B', eye: '#3A2414', seed: 106 },
  asha: { skin: '#A8704C', hair: 'short', hairColor: '#2A1E18', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#8A6A4A', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 107 },
  host: { skin: '#8E5B40', hair: 'short', hairColor: '#E2DED6', outfit: 'coat', top: '#2A2226', trim: '#1A1418', bottom: '#2A2226', hat: 'ghutra', hatColor: '#3A3034', beard: true, mustache: true, eye: '#C9A46A', seed: 108 },
  poet1: { skin: '#B07550', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#8E2638', trim: '#C9A55A', bottom: '#6A4A2A', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, seed: 109 },
  poet2: { skin: '#A06848', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#2E5A3A', trim: '#C9A55A', bottom: '#5A4A3A', hat: 'ghutra', hatColor: '#C84A4A', beard: true, mustache: true, seed: 110 },
  poet3: { skin: '#C08A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#8A6A4A', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, seed: 111 },
  scholar: { skin: '#C98A62', hair: 'short', hairColor: '#8A8480', outfit: 'coat', top: '#3A4A6A', trim: '#2A3450', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 112 },
  boy: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 113 },
  friend: { skin: '#D49A70', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#D9CFB8', bottom: '#E2D6BC', hat: 'none', child: true, seed: 114 },
};

// ---------- the ghaf tree of the majlis ----------
/** a wide old ghaf: twisted trunk, drooping feathery canopy that sways; dark 0..1 */
export const Ghaf: React.FC<{ x: number; y: number; s?: number; f: number; dark?: number }> = ({ x, y, s = 1, f, dark = 0 }) => {
  const trunk = mix('#6A4A34', '#1a0f2e', dark * 0.7), leaf = mix('#6E8A4A', '#1a1430', dark * 0.75), leafD = dk(leaf, 0.3), leafL = lt(leaf, 0.2);
  const sw = Math.sin(f / 40) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70,0 C-60,-160 -120,-260 -60,-420 C-20,-520 30,-520 60,-420 C110,-280 60,-160 80,0 Z" fill={trunk} stroke={LN} strokeWidth={8} />
      <path d="M30,-10 C40,-160 80,-280 60,-420 C90,-300 110,-160 80,0 Z" fill={dk(trunk, 0.3)} />
      <path d="M-40,-380 C-200,-460 -380,-470 -520,-430 M40,-400 C200,-480 380,-470 540,-420" stroke={trunk} strokeWidth={30} strokeLinecap="round" fill="none" />
      {[[-480, -520, 360, leafD], [460, -520, 360, leafD], [-240, -640, 380, leaf], [240, -650, 380, leaf], [0, -720, 400, leafL]].map(([cx, cy, r, c], i) => (
        <ellipse key={i} cx={(cx as number) + sw * (i % 2 ? 1 : -1)} cy={cy as number} rx={r as number} ry={(r as number) * 0.55} fill={c as string} stroke={LN} strokeWidth={7} />))}
      {Array.from({ length: 16 }, (_, i) => { const px = -760 + i * 100; const len = 120 + (i % 4) * 40; return <path key={'d' + i} d={`M${px},-460 q${10 + sw},${len * 0.6} ${sw * 1.6},${len}`} stroke={leafD} strokeWidth={14} strokeLinecap="round" fill="none" />; })}
    </g>
  );
};

// ---------- the voice behind the dune ----------
/** the companion of the valley: a tall dark shape leaning over a dune crest, outline only against the stars, two faint
 *  glints; lean 0..1 bends it toward the listener; o for fading; rim is the starlight on its edge */
export const Voice: React.FC<{ x: number; y: number; s?: number; f: number; o?: number; lean?: number; dir?: 1 | -1; speak?: number }> = ({ x, y, s = 1, f, o = 1, lean = 0, dir = 1, speak = 0 }) => {
  const b = Math.sin(f / 30) * 10, l = lean * 160 + Math.sin(f / 50) * 14;
  const pulse = speak ? 0.35 + 0.25 * Math.abs(Math.sin(f / 5)) : 0.15;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={o}>
      <path d={`M-200,40 C-210,-300 ${-160 + l * 0.3},-640 ${-60 + l * 0.7},-820 C${-10 + l},-900 ${90 + l},-880 ${110 + l * 0.9},-800 C${170 + l * 0.6},-640 210,-300 220,40 Z`} fill="#0A0712" stroke="#9AA6E8" strokeWidth={5} strokeOpacity={0.55} />
      <ellipse cx={40 + l} cy={-860 + b * 0.3} rx={90} ry={100} fill="#0A0712" stroke="#9AA6E8" strokeWidth={5} strokeOpacity={0.5} />
      {[-24, 34].map((ex, i) => <circle key={i} cx={40 + l + ex} cy={-868 + b * 0.3} r={7} fill="#E6E2FF" opacity={0.55 + 0.25 * Math.sin(f / 23 + i)} />)}
      <path d={`M${120 + l * 0.8},-640 C${260 + l},${-600 + b} ${320 + l},-520 ${360 + l * 1.1},${-440 + b}`} stroke="#0A0712" strokeWidth={46} strokeLinecap="round" fill="none" />
      <Glow x={40 + l} y={-860} r={300} color="#7A86FF" o={pulse} />
    </g>
  );
};

// ---------- a line of verse that writes itself ----------
/** calligraphic strokes written right to left as k goes 0..1; half stops the ink at the middle (a broken verse) with a
 *  gap; gold for the valley's verses, grey and wobbly for Hamad's own; letters float up from the written part */
export const Verse: React.FC<{ x: number; y: number; s?: number; f: number; k?: number; half?: boolean; gold?: boolean; wobble?: number; o?: number }> = ({ x, y, s = 1, f, k = 1, half = false, gold = true, wobble = 0, o = 1 }) => {
  const col = gold ? '#FFD66A' : '#D8D4CC', w = 1400, upto = clamp(k) * (half ? 0.5 : 1);
  const segs = 14;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {gold && <Glow x={0} y={0} r={760} ry={220} color="#FFB04A" o={0.18 + Math.sin(f / 12) * 0.05} />}
      {Array.from({ length: segs }, (_, i) => {
        const u0 = i / segs, u1 = (i + 1) / segs;
        if (u0 >= upto) return null;
        const vis = clamp((upto - u0) / (u1 - u0));
        const px = w / 2 - u0 * w, wy = wobble * Math.sin(i * 1.7 + f / 9) * 14;
        const h = 40 + ((i * 37) % 5) * 18;
        return <g key={i} opacity={vis}>
          <path d={`M${px},${wy} C${px - 30},${wy - h} ${px - 60},${wy - h * 0.6} ${px - w / segs},${wy}`} stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" />
          {i % 3 === 1 && <circle cx={px - 40} cy={wy - h - 30} r={10} fill={col} />}
          {i % 4 === 2 && <path d={`M${px - 30},${wy + 20} q-20,40 -50,10`} stroke={col} strokeWidth={10} fill="none" strokeLinecap="round" />}
        </g>;
      })}
      {half && k >= 1 && <path d={`M-40,0 L-${w / 2},0`} stroke={col} strokeWidth={6} strokeDasharray="24 30" opacity={0.35} />}
      {gold && Array.from({ length: 5 }, (_, i) => { const ph = (f / 80 + i / 5) % 1; const gx = w / 2 - ((i * 0.23) % upto || 0.1) * w; return upto > 0.05 ? <circle key={'p' + i} cx={gx} cy={-60 - ph * 380} r={8 * (1 - ph)} fill={col} opacity={(1 - ph) * 0.8} /> : null; })}
    </g>
  );
};

// ---------- the notebook with the list ----------
/** an open notebook on a mat: n written lines appear one by one as k 0..1; fade (0..n) erases lines from the bottom; struck crosses half out */
export const Notebook: React.FC<{ x: number; y: number; s?: number; f: number; n?: number; k?: number; fade?: number; struck?: number; last?: boolean; old?: boolean }> = ({ x, y, s = 1, f, n = 8, k = 1, fade = 0, struck = 0, last = false, old = false }) => {
  const paper = old ? '#E2D2A8' : '#F2E8CE';
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${-2 + Math.sin(f / 60)})`}>
      <path d="M-640,-420 L0,-380 L640,-420 L640,380 L0,420 L-640,380 Z" fill={dk(paper, 0.15)} stroke={LN} strokeWidth={8} />
      <path d="M-610,-396 L-10,-360 L-10,396 L-610,360 Z" fill={paper} stroke={LN} strokeWidth={4} />
      <path d="M10,-360 L610,-396 L610,360 L10,396 Z" fill={paper} stroke={LN} strokeWidth={4} />
      <path d="M0,-380 L0,420" stroke={dk(paper, 0.35)} strokeWidth={6} />
      {Array.from({ length: n }, (_, i) => {
        const vis = clamp(k * n - i); const gone = clamp(fade - (n - 1 - i));
        const side = i < n / 2 ? 1 : -1, row = i % Math.ceil(n / 2);
        const x0 = side > 0 ? 560 : -60, yy = -300 + row * 120, len = 380 + ((i * 53) % 140);
        return <g key={i} opacity={vis * (1 - gone * 0.92)}>
          <path d={`M${x0},${yy} L${x0 - len * vis},${yy}`} stroke="#2A2A4A" strokeWidth={10} strokeLinecap="round" strokeDasharray="34 12 60 14" />
          {i < struck && <path d={`M${x0 + 10},${yy - 6} L${x0 - len - 10},${yy + 6}`} stroke="#8A2A1A" strokeWidth={7} />}
        </g>;
      })}
      {last && <path d={`M-80,300 C-180,${284 + Math.sin(f / 7) * 6} -300,316 -560,300`} stroke="#2A2A4A" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="22 8 40 10" />}
    </g>
  );
};

// ---------- small props ----------
/** a wooden chest; open 0..1 lifts the lid; inside a folded paper or a notebook */
export const Chest: React.FC<{ x: number; y: number; s?: number; open?: number; dark?: number }> = ({ x, y, s = 1, open = 0, dark = 0 }) => {
  const w = mix('#8A5A36', '#1a0f2e', dark), wd = dk(w, 0.3);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-260} y={-220} width={520} height={220} fill={w} stroke={LN} strokeWidth={7} />
      <rect x={130} y={-220} width={130} height={220} fill={wd} />
      {[-150, 0, 150].map((bx) => <rect key={bx} x={bx - 14} y={-220} width={28} height={220} fill="#C9A23A" stroke={LN} strokeWidth={3} />)}
      {open > 0 && <path d="M-220,-220 L-200,-300 L210,-300 L220,-220 Z" fill="#E9DDBE" stroke={LN} strokeWidth={5} />}
      <g transform={`translate(-260,-220) rotate(${-open * 70})`}><rect x={0} y={-80} width={520} height={80} rx={20} fill={lt(w, 0.1)} stroke={LN} strokeWidth={7} /></g>
    </g>
  );
};
/** a palm-frond mat being woven: strips that grow with t */
export const Mat: React.FC<{ x: number; y: number; s?: number; f: number; t?: number }> = ({ x, y, s = 1, f, t = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,0 L260,0 L230,-60 L-230,-60 Z" fill="#C9A46A" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-230 + i * 62},-60 L${-250 + i * 62},0`} stroke="#9A7A3A" strokeWidth={8} opacity={clamp(t * 8 - i)} />)}
    <path d={`M180,-60 C220,${-160 + Math.sin(f / 9) * 20} 300,-200 360,-240`} stroke="#B8A050" strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);
/** a wooden cradle that rocks; empty lines for the forgotten lullaby are drawn by the shot */
export const Cradle: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 16) * 6})`}>
    <path d="M-240,-60 Q0,60 240,-60" stroke="#6A4630" strokeWidth={20} fill="none" />
    <path d="M-200,-60 L-200,-220 L200,-220 L200,-60 Q0,40 -200,-60 Z" fill="#B8864A" stroke={LN} strokeWidth={7} />
    {[-120, -40, 40, 120].map((bx) => <path key={bx} d={`M${bx},-220 L${bx},-60`} stroke={LN} strokeWidth={6} />)}
    <path d="M-180,-200 Q0,-260 180,-200" fill="none" stroke="#E9E2D2" strokeWidth={16} />
  </g>
);
/** a lyre (the Greek muses' instrument) */
export const Lyre: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-180,0 C-260,-200 -220,-420 -140,-520 M180,0 C260,-200 220,-420 140,-520" stroke="#C9A23A" strokeWidth={40} fill="none" strokeLinecap="round" />
    <path d="M-190,-460 L190,-460" stroke="#8A5A2A" strokeWidth={30} strokeLinecap="round" />
    <path d="M-200,0 L200,0 L160,80 L-160,80 Z" fill="#C9A23A" stroke={LN} strokeWidth={6} />
    {[-100, -50, 0, 50, 100].map((sx, i) => <path key={sx} d={`M${sx},-460 L${sx + Math.sin(f / 3 + i) * 2},0`} stroke="#F4EED8" strokeWidth={5} />)}
  </g>
);
/** a classroom blackboard with a gold star */
export const Board: React.FC<{ x: number; y: number; s?: number; f: number; word?: string }> = ({ x, y, s = 1, f, word = 'GENIUS' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-700} y={-420} width={1400} height={560} fill="#2E4A3A" stroke="#8A5A36" strokeWidth={30} />
    <text x={0} y={-120} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={150} fill="#F4F0E6" opacity={0.9}>{word}</text>
    <path d={`M420,-300 l30,60 l66,8 l-48,46 l12,66 l-60,-32 l-60,32 l12,-66 l-48,-46 l66,-8 Z`} fill="#FFD15A" stroke={LN} strokeWidth={5} transform={`rotate(${Math.sin(f / 20) * 8} 450 -220)`} />
  </g>
);
/** grey memory shapes that drift away into sand: a face, a cradle line, a palm; k 0..1 how far gone */
export const Memories: React.FC<{ x: number; y: number; s?: number; f: number; k?: number }> = ({ x, y, s = 1, f, k = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => { const u = clamp(k * 1.4 - i * 0.2); return <g key={i} transform={`translate(${i * 260 + u * 500},${-i * 120 - u * 260})`} opacity={(1 - u) * 0.8}>
      {i === 0 && <g><circle cx={0} cy={0} r={90} fill="none" stroke="#D8D4E8" strokeWidth={10} /><circle cx={-30} cy={-10} r={9} fill="#D8D4E8" /><circle cx={30} cy={-10} r={9} fill="#D8D4E8" /><path d="M-30,35 Q0,55 30,35" stroke="#D8D4E8" strokeWidth={8} fill="none" /></g>}
      {i === 1 && <path d="M-90,0 Q0,70 90,0 M-70,0 L-70,-80 L70,-80 L70,0" stroke="#D8D4E8" strokeWidth={10} fill="none" />}
      {i === 2 && <path d="M0,60 L0,-60 M0,-60 C-60,-90 -90,-60 -110,-30 M0,-60 C60,-90 90,-60 110,-30 M0,-60 C-30,-110 -60,-110 -80,-110 M0,-60 C30,-110 60,-110 80,-110" stroke="#D8D4E8" strokeWidth={10} fill="none" strokeLinecap="round" />}
      {Array.from({ length: 6 }, (_, j) => <circle key={j} cx={-80 + j * 30 + noise(f / 20, j) * 40} cy={80 + u * 120 + j * 6} r={5} fill="#D8D4E8" opacity={u} />)}
    </g>; })}
  </g>
);
export const _ak = { noise };
