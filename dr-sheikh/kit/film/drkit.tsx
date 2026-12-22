// DR. SHEIKH world kit: the tent sky, Najmara, the cords, the top of the sky. Same manner as the Gulf kit.
import React, { useId } from 'react';
import { clamp, frac, lerp, mix, noise, rnd } from '../engine/core';
import { Glow, Grad, L, useStage } from '../engine/stage';
import { HandShape, Limb, capsule } from '../engine/Puppet';
export const LN = '#1a0d26';

export type Mood = { top: string; mid: string; low: string; seam: string; star: string; haze: string; far: string; mud: string; sand: string; rim: string };
export const MOOD: Record<'night' | 'ember' | 'teal' | 'gold' | 'violet', Mood> = {
  night: { top: '#0B1038', mid: '#243082', low: '#E0793E', seam: '#F0BC4A', star: '#FFF3CF', haze: '#FF9E54', far: '#3A2F6E', mud: '#A8644A', sand: '#C98550', rim: '#FFC06A' },
  ember: { top: '#2A0A2E', mid: '#8E2440', low: '#FF9A3E', seam: '#FFCB6A', star: '#FFE9C0', haze: '#FF7A3A', far: '#5E1E44', mud: '#8E4238', sand: '#B45A3A', rim: '#FFB45A' },
  teal: { top: '#06192E', mid: '#0F5668', low: '#7FD0B8', seam: '#BFEBD8', star: '#E9FFF6', haze: '#6FE0C8', far: '#164A5C', mud: '#5E6A78', sand: '#7E8E8A', rim: '#A6FFE6' },
  gold: { top: '#3A2468', mid: '#C2607A', low: '#FFD986', seam: '#FFF0BE', star: '#FFF8E0', haze: '#FFD070', far: '#8C4C7C', mud: '#D08A5A', sand: '#E8B06A', rim: '#FFE9A6' },
  violet: { top: '#120A34', mid: '#4B2C8E', low: '#E27BB0', seam: '#F2C4F0', star: '#FCEBFF', haze: '#D27AE8', far: '#4A2C78', mud: '#7E5490', sand: '#9C6CA0', rim: '#F6B8FF' },
};

/** the sky is a tent: cloth panels and gold seams rising to one point; stars are pinholes.
 *  sag 0..1 = one panel has lost its cords and hangs down in folds. gap 0..1 = bright daylight shows where it was. */
export const TentSky: React.FC<{ m: Mood; f: number; horizon?: number; ax?: number; ay?: number; sag?: number; sagX?: number; sagY?: number; gap?: number; n?: number }> = ({ m, f, horizon = -150, ax = 0, ay = -1750, sag = 0, sagX = 420, sagY = 540, gap = 0, n = 13 }) => {
  const id = useId().replace(/:/g, ''), { W, H } = useStage(), W2 = 2600;
  const foot = (i: number) => ax + ((i / n) - 0.5) * W2 * 2;
  const bill = (i: number) => Math.sin(f / 24 + i * 1.3) * 26;
  const seam = (i: number) => `C${lerp(ax, foot(i), 0.18) + bill(i) * 0.4},${lerp(ay, horizon, 0.3)} ${lerp(ax, foot(i), 0.55) + bill(i)},${lerp(ay, horizon, 0.62)} ${foot(i)},${horizon + 60}`;
  const s = clamp(sag), sw = 330;
  return (
    <>
      <rect width={W} height={H} fill={m.mid} />
      <L p={0.14}>
        <Grad x={-3400} y={horizon - 1900} w={6800} h={1980} stops={[[0, m.top], [0.55, m.mid], [0.86, mix(m.mid, m.low, 0.55)], [1, m.low]]} />
        <rect x={-3400} y={horizon + 78} width={6800} height={1800} fill={m.low} />
        {Array.from({ length: n }, (_, i) => <path key={i} d={`M${ax},${ay} ${seam(i)} L${foot(i + 1)},${horizon + 60} C${lerp(ax, foot(i + 1), 0.55) + bill(i + 1)},${lerp(ay, horizon, 0.62)} ${lerp(ax, foot(i + 1), 0.18) + bill(i + 1) * 0.4},${lerp(ay, horizon, 0.3)} ${ax},${ay} Z`} fill={i % 2 ? '#ffffff' : '#12042a'} opacity={i % 2 ? 0.05 : 0.15} />)}
        {Array.from({ length: n + 1 }, (_, i) => <path key={'s' + i} d={`M${ax},${ay} ${seam(i)}`} fill="none" stroke={m.seam} strokeWidth={4} strokeDasharray="22 12" opacity={0.5} />)}
        {Array.from({ length: 80 }, (_, i) => { const x = (rnd(i) - 0.5) * 2700, y = horizon - 330 - rnd(i + 99) * 1150, r = 2 + rnd(i + 7) * 3.6; return <path key={i} d={`M0,${-r * 2} L${r * 0.5},${-r * 0.5} L${r * 2},0 L${r * 0.5},${r * 0.5} L0,${r * 2} L${-r * 0.5},${r * 0.5} L${-r * 2},0 L${-r * 0.5},${-r * 0.5} Z`} transform={`translate(${x},${y})`} fill={m.star} opacity={0.35 + 0.6 * Math.abs(Math.sin(f / 24 + i))} />; })}
        <Glow x={ax} y={horizon - 30} r={1500} ry={420} color={m.haze} o={0.6} />
        {(s > 0 || gap > 0) && <g transform={`translate(0,${sagY})`}>
          <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFBE6" /><stop offset="1" stopColor="#FFD67A" /></linearGradient></defs>
          {/* the hole, with day behind it */}
          <path d={`M${sagX - sw * 0.35},${horizon - 1480} Q${sagX},${horizon - 1540} ${sagX + sw * 0.55},${horizon - 1450} L${sagX + sw * 0.66},${horizon - 1450 + 600 * s} Q${sagX + 60},${horizon - 1330 + 520 * s} ${sagX - sw * 0.8},${horizon - 1470 + 610 * s} Z`} fill={`url(#${id}g)`} opacity={clamp(s * 3 + gap)} />
          {/* the fallen panel, in folds */}
          {[0, 1, 2, 3].map((i) => { const drop = s * (430 + i * 95) + Math.sin(f / 9 + i) * 10 * s, x0 = sagX - sw * 1.05 + i * 26, x1 = sagX + sw * 1.15 - i * 30, y0 = horizon - 1480 + drop * 0.72; return <path key={i} d={`M${x0},${y0} C${x0 + 140},${y0 + drop * 0.62} ${x1 - 160},${y0 + drop * 0.7} ${x1},${y0 + 16} C${x1 - 60},${y0 + drop * 0.98} ${x0 + 80},${y0 + drop * 0.92} ${x0},${y0} Z`} fill={mix(m.mid, i % 2 ? m.top : '#5E6EDB', 0.32)} stroke={LN} strokeWidth={5} strokeLinejoin="round" />; })}
          {[0, 1, 2, 3, 4].map((i) => <path key={'c' + i} d={`M${sagX - sw * 0.9 + i * 160},${horizon - 1450 + 330 * s} q${Math.sin(f / 7 + i) * 40},120 ${Math.sin(f / 8 + i * 2) * 60},${200 + i * 30}`} stroke={m.seam} strokeWidth={5} fill="none" strokeLinecap="round" opacity={clamp(s * 2)} />)}
        </g>}
      </L>
    </>
  );
};

/** hundreds of cords from the city to the sky; `snap` 0..1 = how many have gone */
export const Cords: React.FC<{ f: number; n?: number; y?: number; w?: number; color?: string; o?: number; snap?: number; seed?: number; top?: number; sw?: number; ax?: number }> = ({ f, n = 46, y = -80, w = 2600, color = '#F7EBD0', o = 0.5, snap = 0, seed = 1, top = -3000, sw = 2.6, ax = 0 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const x = ax + ((i + rnd(seed + i) * 0.8) / n - 0.5) * w, y0 = y - rnd(seed + i * 3) * 190, gone = rnd(seed + i * 7) < snap, tx = lerp(x, ax, 0.22);
    const sg = Math.sin(f / 17 + i) * 9;
    if (gone) { const u = clamp((snap - rnd(seed + i * 7)) * 5); return <path key={i} d={`M${tx},${top} Q${tx + sg * 3},${lerp(y0, top, 0.5 + u * 0.3)} ${x + sg * 6 + u * 60},${lerp(y0, top, 0.12 + u * 0.4)} q${24 + sg},-70 -14,-110`} stroke={color} strokeWidth={sw} fill="none" />; }
    return <path key={i} d={`M${x},${y0} Q${lerp(x, tx, 0.5) + sg},${(y0 + top) / 2} ${tx},${top}`} stroke={color} strokeWidth={sw * (0.6 + rnd(i) * 0.7)} fill="none" />;
  })}</g>
);

const Lit: React.FC<{ x: number; y: number; w?: number; h?: number; f: number; i: number }> = ({ x, y, w = 24, h = 42, f, i }) => <path d={`M${x - w / 2},${y} V${y - h * 0.6} Q${x},${y - h * 1.25} ${x + w / 2},${y - h * 0.6} V${y} Z`} fill={rnd(i * 3.7) > 0.25 ? mix('#FFC65A', '#FF8E3A', 0.3 + 0.3 * noise(f / 8, i)) : '#2a1436'} stroke={LN} strokeWidth={3} />;

/** one mud-brick building of Najmara. kind: 0 wind tower, 1 dome house, 2 stepped tower, 3 low house */
export const Mud: React.FC<{ x: number; y: number; s?: number; kind?: number; c?: string; f: number; seed?: number }> = ({ x, y, s = 1, kind = 0, c = '#A8644A', f, seed = 1 }) => {
  const d = mix(c, '#24093f', 0.34), l = mix(c, '#fff8ea', 0.3), st = { stroke: LN, strokeWidth: 4, strokeLinejoin: 'round' as const };
  const box = (w: number, h: number, yy = 0) => <><path d={`M${-w / 2 - 8},${yy} L${-w / 2 + 4},${yy - h} L${w / 2 - 4},${yy - h} L${w / 2 + 8},${yy} Z`} fill={c} {...st} /><path d={`M${w * 0.16},${yy} L${w * 0.14},${yy - h} L${w / 2 - 4},${yy - h} L${w / 2 + 8},${yy} Z`} fill={d} /><path d={`M${-w / 2 + 10},${yy - 8} L${-w / 2 + 18},${yy - h + 8}`} stroke={l} strokeWidth={6} opacity={0.6} /></>;
  const beams = (w: number, yy: number) => Array.from({ length: Math.floor(w / 34) }, (_, i) => <rect key={i} x={-w / 2 + 16 + i * 34} y={yy} width={9} height={17} fill="#5A3020" stroke={LN} strokeWidth={2} />);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {kind === 0 && <>{box(150, 470)}{beams(140, -350)}{[-42, 0, 42].map((v) => <rect key={v} x={v - 11} y={-452} width={22} height={84} rx={9} fill="#2a1436" stroke={LN} strokeWidth={3} />)}{[-70, -23, 23, 70].map((v) => <path key={v} d={`M${v - 12},-468 L${v},-500 L${v + 12},-468 Z`} fill={c} {...st} />)}<Lit x={-30} y={-210} f={f} i={seed} /><Lit x={-34} y={-90} f={f} i={seed + 1} /></>}
    {kind === 1 && <>{box(230, 210)}<path d="M-92,-206 C-96,-330 -30,-350 0,-392 C30,-350 96,-330 92,-206 Z" fill={mix(c, '#2F8C86', 0.55)} {...st} /><path d="M20,-206 C40,-290 30,-340 0,-392 C30,-350 96,-330 92,-206 Z" fill="#24093f" opacity={0.28} /><path d="M-60,-240 C-58,-300 -34,-326 -18,-344" stroke="#fff8ea" strokeWidth={7} opacity={0.4} fill="none" strokeLinecap="round" /><circle cx={0} cy={-402} r={9} fill="#F0BC4A" {...st} />{beams(220, -190)}<Lit x={-60} y={-70} w={34} h={58} f={f} i={seed} /><Lit x={6} y={-70} w={34} h={58} f={f} i={seed + 2} /></>}
    {kind === 2 && <>{box(210, 260)}{box(150, 210, -256)}{box(94, 150, -462)}<path d="M-47,-610 Q0,-690 47,-610 Z" fill={mix(c, '#C5562E', 0.5)} {...st} />{beams(200, -246)}{beams(140, -450)}<Lit x={-50} y={-110} f={f} i={seed} /><Lit x={-30} y={-330} f={f} i={seed + 3} /><Lit x={-14} y={-516} f={f} i={seed + 5} /></>}
    {kind === 3 && <>{box(260, 170)}{beams(250, -156)}<Lit x={-74} y={-44} w={40} h={64} f={f} i={seed} /><Lit x={-6} y={-44} w={40} h={64} f={f} i={seed + 4} /></>}
  </g>;
};
/** a row of the city */
export const Najmara: React.FC<{ y: number; s?: number; c: string; f: number; seed?: number; x0?: number; x1?: number; gap?: number }> = ({ y, s = 0.6, c, f, seed = 1, x0 = -1500, x1 = 1500, gap = 210 }) => (
  <g>{Array.from({ length: Math.ceil((x1 - x0) / (gap * s)) }, (_, i) => <Mud key={i} x={x0 + i * gap * s + (rnd(seed + i) - 0.5) * 50} y={y + rnd(seed + i * 5) * 26} s={s * (0.85 + rnd(seed + i * 9) * 0.35)} kind={Math.floor(rnd(seed + i * 13) * 4)} c={mix(c, i % 3 ? '#C98550' : '#7A3E5A', 0.16)} f={f} seed={seed + i} />)}</g>
);

/** the great pole of the sky, standing in the middle of the city, with its spiral stair */
export const SkyPole: React.FC<{ x: number; y?: number; w?: number; h?: number; f: number; glow?: number }> = ({ x, y = 0, w = 120, h = 3600, f, glow = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#7A4A34" stroke={LN} strokeWidth={5} /><rect x={w * 0.12} y={-h} width={w * 0.38} height={h} fill="#3E1E30" opacity={0.6} /><rect x={-w * 0.42} y={-h} width={w * 0.1} height={h} fill="#FFC98A" opacity={0.45} />
    {Array.from({ length: Math.floor(h / 86) }, (_, i) => <g key={i}><path d={`M${-w / 2 - 26},${-i * 86 - 10} L${w / 2 + 26},${-i * 86 - 60}`} stroke={LN} strokeWidth={20} strokeLinecap="round" /><path d={`M${-w / 2 - 26},${-i * 86 - 10} L${w / 2 + 26},${-i * 86 - 60}`} stroke="#D59A5A" strokeWidth={12} strokeLinecap="round" /></g>)}
    {glow > 0 && <Glow x={0} y={-h * 0.4} r={w * 4} ry={h * 0.5} color="#FFC84A" o={glow * (0.7 + 0.2 * Math.sin(f / 12))} />}
  </g>
);

/** dunes: `crest` = the near one the hero stands on */
export const Dune: React.FC<{ y: number; c: string; amp?: number; len?: number; ph?: number; rim?: string; w?: number }> = ({ y, c, amp = 70, len = 420, ph = 0, rim = '#FFE0A0', w = 2400 }) => {
  const py = (x: number) => y + Math.sin(x / len + ph) * amp + Math.sin(x / (len * 0.37) + ph * 2) * amp * 0.18;
  let d = ''; for (let x = -w; x <= w; x += 40) d += `${x === -w ? 'M' : 'L'}${x},${py(x).toFixed(1)} `;
  return <g><path d={`${d} L${w},${y + 1800} L${-w},${y + 1800} Z`} fill={c} /><path d={d} stroke={rim} strokeWidth={7} fill="none" opacity={0.75} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-w * 0.7 + i * w * 0.17},${y + 120 + (i % 3) * 90} q90,-26 190,0 t190,0`} stroke={mix(c, '#24093f', 0.28)} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />)}</g>;
};

/** blown sand and sparks, screen space */
export const Sand: React.FC<{ f: number; n?: number; color?: string; o?: number; speed?: number }> = ({ f, n = 60, color = '#FFD9A0', o = 0.7, speed = 1 }) => {
  const { W, H } = useStage();
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = frac((f / (70 + rnd(i) * 80)) * speed + rnd(i + 4)); return <ellipse key={i} cx={W * (1.1 - u * 1.25)} cy={H * (0.3 + rnd(i + 8) * 0.72) + Math.sin(u * 9 + i) * 30} rx={4 + rnd(i + 2) * 12} ry={1.6 + rnd(i + 3) * 2.4} fill={color} opacity={Math.sin(u * Math.PI)} />; })}</g>;
};

/** the shears that cut the sky: black iron, crescent handles wrapped in cord. `open` 0..1 */
export const Shears: React.FC<{ x: number; y: number; s?: number; rot?: number; open: number }> = ({ x, y, s = 1, rot = 0, open }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[-1, 1].map((sd) => <g key={sd} transform={`rotate(${sd * open * 24})`}>
      <path d={`M0,${sd * 4} C120,${-sd * 44} 280,${-sd * 40} 400,${-sd * 2} C280,${sd * 8} 130,${sd * 14} 0,${sd * 22} Z`} fill={sd > 0 ? '#5E6A92' : '#8894BC'} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M30,${-sd * 8} C140,${-sd * 34} 270,${-sd * 32} 370,${-sd * 6}`} stroke="#EAF2FF" strokeWidth={6} fill="none" opacity={0.75} />
      <path d={`M0,0 C-90,${sd * 20} -130,${sd * 40} -190,${sd * 96}`} stroke={LN} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={`M0,0 C-90,${sd * 20} -130,${sd * 40} -190,${sd * 96}`} stroke="#4A5680" strokeWidth={26} fill="none" strokeLinecap="round" />
      <ellipse cx={-262} cy={sd * 128} rx={92} ry={62} transform={`rotate(${sd * 24} -262 ${sd * 128})`} fill="none" stroke={LN} strokeWidth={40} /><ellipse cx={-262} cy={sd * 128} rx={92} ry={62} transform={`rotate(${sd * 24} -262 ${sd * 128})`} fill="none" stroke="#C5562E" strokeWidth={27} strokeDasharray="20 6" />
    </g>)}
    <circle r={24} fill="#F0BC4A" stroke={LN} strokeWidth={6} /><circle r={8} fill={LN} />
  </g>
);

/** a sleeve and hand from off screen, for inserts. (x,y) = the wrist, dir = the way it points in degrees */
export const BigHand: React.FC<{ x: number; y: number; dir: number; s?: number; sleeve: string; trim: string; skin?: string; kind?: 'relaxed' | 'open' | 'fist' | 'point'; side?: 1 | -1; string?: string; f?: number }> = ({ x, y, dir, s = 3, sleeve, trim, skin = '#B67B50', kind = 'relaxed', side = 1, string, f = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`rotate(${dir}) scale(${s})`}>
      <Limb segs={[[capsule(-300, 0, 52, -34, 0, 27), sleeve]]} line={LN} /><path d="M-36,-27 L-36,27" stroke={LN} strokeWidth={17} strokeLinecap="round" /><path d="M-36,-27 L-36,27" stroke={trim} strokeWidth={11} strokeLinecap="round" />
      <path d="M-280,-34 L-60,-20" stroke="#ffffff" strokeWidth={5} opacity={0.16} strokeLinecap="round" />
      <Limb segs={[[capsule(-26, 0, 12, 2, 0, 11), skin]]} line={mix(skin, '#5a1f1a', 0.5)} />
      <HandShape kind={kind} skin={skin} line={mix(skin, '#5a1f1a', 0.5)} ang={0} side={side} />
    </g>
    {string && <><path d={`M0,0 Q${Math.sin(f / 9) * 12},-600 ${Math.sin(f / 20) * 20},-2200`} stroke={string} strokeWidth={s * 2.6} fill="none" /><circle r={s * 6} fill="#D9A23A" stroke={LN} strokeWidth={s * 1.4} /><circle r={s * 2.2} fill={LN} /></>}
  </g>
);

/** the healer's curved needle; its eye is at (0,0) */
export const Needle: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M0,0 C70,-46 170,-50 250,14" stroke={LN} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M0,0 C70,-46 170,-50 250,14" stroke="#F4EEDD" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M20,-14 C80,-48 160,-50 220,-12" stroke="#ffffff" strokeWidth={4} fill="none" /><ellipse cx={8} cy={-5} rx={9} ry={4} transform="rotate(-32 8 -5)" fill={LN} /></g>;
