// THE LAST HEARTBEAT world kit: Nabda, the glass sea, the Heart-Well, the Salt Kingdom, sand soldiers, the Echo, Simsim.
import React from 'react';
import { E, clamp, frac, lerp, mix, noise, rnd } from '../engine/core';
import { Glow, Grad, L, useStage } from '../engine/stage';
import { capsule } from '../engine/Puppet';
export const LN = '#24103a';
const st = { stroke: LN, strokeWidth: 4, strokeLinejoin: 'round' as const };

export type Mood = { top: string; mid: string; low: string; sun: string; far: string; wall: string; sand: string; rim: string };
export const M: Record<'dusk' | 'sunset' | 'night' | 'grey' | 'salt', Mood> = {
  sunset: { top: '#2B2A78', mid: '#E0577A', low: '#FFC062', sun: '#FFF0B0', far: '#A8527E', wall: '#F0B45A', sand: '#E8A860', rim: '#FFE6A0' },
  dusk: { top: '#1D1C62', mid: '#8E4690', low: '#FFA070', sun: '#FFE3A0', far: '#6A3C78', wall: '#C98055', sand: '#C08B70', rim: '#FFD2A0' },
  night: { top: '#0A1240', mid: '#1F4A8E', low: '#4FB6B8', sun: '#FFF7D6', far: '#24427E', wall: '#C98E58', sand: '#8E7C8E', rim: '#BFE9FF' },
  grey: { top: '#2A2C3A', mid: '#5E6272', low: '#A6A6AC', sun: '#D8D6D0', far: '#6A6C78', wall: '#8E8C8C', sand: '#8A8684', rim: '#D8D8DC' },
  salt: { top: '#3E7CC8', mid: '#9CD3F0', low: '#FFD9E6', sun: '#FFFFFF', far: '#E3EAF6', wall: '#FFFFFF', sand: '#F6EAF0', rim: '#FFFFFF' },
};
/** painted sky with one light source */
export const SkyL: React.FC<{ m: Mood; f: number; sx?: number; sy?: number; r?: number; stars?: boolean; horizon?: number }> = ({ m, f, sx = 260, sy = -760, r = 110, stars, horizon = -150 }) => {
  const { W, H } = useStage();
  return <><rect width={W} height={H} fill={m.low} /><L p={0.14}>
    <rect x={-3400} y={horizon - 5000} width={6800} height={3110} fill={m.top} />
    <Grad x={-3400} y={horizon - 1900} w={6800} h={1980} stops={[[0, m.top], [0.58, m.mid], [1, m.low]]} /><rect x={-3400} y={horizon + 78} width={6800} height={1800} fill={m.low} />
    {stars && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 2800} cy={horizon - 380 - rnd(i + 99) * 1000} r={1.5 + rnd(i + 7) * 3} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 22 + i))} />)}
    <Glow x={sx} y={sy} r={r * 5} color={m.sun} o={0.55} /><circle cx={sx} cy={sy} r={r} fill={m.sun} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-1500 + i * 640 + f * (0.8 + i * 0.2)},${horizon - 420 - (i % 3) * 150} q90,-54 190,-20 q80,-52 170,0 q90,4 120,30 q-240,22 -480,-10 Z`} fill={mix(m.mid, m.sun, 0.5)} opacity={0.5} />)}
  </L></>;
};
/** a building of Nabda. 0 round tower, 1 dome, 2 tall tower with garden, 3 house with awning */
export const Tower: React.FC<{ x: number; y: number; s?: number; kind: number; c: string; f: number; seed?: number; lit?: boolean }> = ({ x, y, s = 1, kind, c, f, seed = 1, lit = true }) => {
  const d = mix(c, '#5A2250', 0.36), blue = mix('#1E86B8', c, 0.12), green = mix('#2F9A5E', c, 0.16);
  const win = (wx: number, wy: number, k = 1) => <path d={`M${wx - 10 * k},${wy} v${-24 * k} q${10 * k},${-18 * k} ${20 * k},0 v${24 * k} Z`} fill={lit && rnd(seed + wx) > 0.3 ? mix('#FFE08A', '#FFA63A', 0.3 + 0.3 * noise(f / 8, seed + wx)) : '#4A2458'} stroke={LN} strokeWidth={3} />;
  const door = (dx: number) => <path d={`M${dx - 20},0 v-52 q20,-34 40,0 v52 Z`} fill={blue} {...st} />;
  const cyl = (w: number, h: number, y0 = 0) => <><rect x={-w / 2} y={y0 - h} width={w} height={h} fill={c} {...st} /><rect x={w * 0.14} y={y0 - h + 2} width={w * 0.35} height={h - 3} fill={d} opacity={0.75} /><rect x={-w * 0.42} y={y0 - h + 8} width={w * 0.09} height={h - 14} fill="#FFF6DC" opacity={0.4} /></>;
  const garden = (w: number, yy: number) => <g>{[-0.4, -0.18, 0.06, 0.3].map((q, i) => <circle key={i} cx={w * q + Math.sin(f / 26 + i + seed) * 3} cy={yy - 12 - (i % 2) * 10} r={24} fill={i % 2 ? green : mix(green, '#ffffff', 0.16)} stroke={LN} strokeWidth={3} />)}<rect x={-w / 2 - 6} y={yy - 6} width={w + 12} height={18} rx={5} fill={mix(c, '#ffffff', 0.25)} {...st} /></g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {kind === 0 && <>{cyl(130, 430)}<path d="M-78,-424 Q0,-470 78,-424 L62,-396 H-62 Z" fill={mix(c, '#ffffff', 0.25)} {...st} /><path d="M-50,-440 C-56,-520 -10,-530 0,-572 C10,-530 56,-520 50,-440 Z" fill={blue} {...st} />{win(-26, -300)}{win(-26, -190)}{door(-14)}</>}
    {kind === 1 && <>{cyl(230, 180)}<path d="M-104,-180 C-108,-300 -30,-316 0,-366 C30,-316 108,-300 104,-180 Z" fill={mix('#F7CF5E', c, 0.2)} {...st} /><path d="M24,-182 C50,-270 30,-310 0,-366 C30,-316 108,-300 104,-180 Z" fill="#8A3A50" opacity={0.3} /><path d="M-72,-210 q0,-56 40,-86" stroke="#FFF9E0" strokeWidth={9} opacity={0.6} fill="none" strokeLinecap="round" />{win(-74, -60)}{win(60, -60)}{door(-4)}</>}
    {kind === 2 && <>{cyl(170, 300)}{cyl(110, 200, -296)}{garden(170, -300)}<path d="M-64,-494 Q0,-590 64,-494 Z" fill={mix('#F7CF5E', c, 0.2)} {...st} />{win(-22, -380)}{win(-40, -170)}{win(20, -170)}{door(-20)}</>}
    {kind === 3 && <>{cyl(240, 170)}{garden(240, -170)}{win(-70, -78, 1.2)}{win(68, -78, 1.2)}{door(0)}<path d="M-46,-74 L46,-74 L64,-40 L-64,-40 Z" fill="#E4574E" {...st} /><path d="M-15,-74 L-21,-40 M15,-74 L21,-40" stroke="#FFF3DC" strokeWidth={11} /></>}
  </g>;
};
export const Nabda: React.FC<{ y: number; s?: number; c: string; f: number; seed?: number; w?: number; gap?: number; lit?: boolean }> = ({ y, s = 0.6, c, f, seed = 1, w = 3000, gap = 200, lit }) => (
  <g>{Array.from({ length: Math.ceil(w / (gap * s)) }, (_, i) => <Tower key={i} x={-w / 2 + i * gap * s + (rnd(seed + i) - 0.5) * 40} y={y + rnd(seed + i * 5) * 20} s={s * (0.85 + rnd(seed + i * 9) * 0.35)} kind={Math.floor(rnd(seed + i * 13) * 4)} c={mix(c, i % 2 ? '#FFE3A6' : '#C8704A', 0.2)} f={f} seed={seed + i} lit={lit} />)}</g>);
/** sand ground; roll 0..1 = a wave of ground passing at rx */
export const Ground: React.FC<{ y: number; c: string; rim: string; f: number; amp?: number; rx?: number; roll?: number }> = ({ y, c, rim, f, amp = 8, rx = 0, roll = 0 }) => {
  const py = (x: number) => y + Math.sin(x / 300) * amp - roll * 130 * Math.exp(-Math.pow((x - rx) / 150, 2)) - roll * 60 * Math.exp(-Math.pow((x - rx + 330) / 130, 2));
  let d = ''; for (let x = -2600; x <= 2600; x += 30) d += `${x === -2600 ? 'M' : 'L'}${x},${py(x).toFixed(1)} `;
  return <g><path d={`${d} L2600,${y + 1800} L-2600,${y + 1800} Z`} fill={c} /><path d={d} stroke={rim} strokeWidth={7} fill="none" opacity={0.8} />{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-1900 + i * 150},${y + 70 + (i % 4) * 90} q50,-14 100,0`} stroke={mix(c, '#5A2250', 0.3)} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />)}</g>;
};
/** the sea turned to glass: locked waves, facets, glints. Nothing in it moves but the light */
export const GlassSea: React.FC<{ y: number; f: number; h?: number; k?: number; seed?: number }> = ({ y, f, h = 150, k = 0, seed = 1 }) => {
  const c = ['#0E6E9C', '#1FA3BE', '#5BD6D8'][k], n = 11, w = 420;
  return <g>{Array.from({ length: n }, (_, i) => { const x = (i - n / 2) * w + rnd(seed + i) * 90, a = h * (0.7 + rnd(seed + i * 3) * 0.7); return <g key={i} transform={`translate(${x},${y})`}>
    <path d={`M-60,400 L-60,0 C60,${-a * 0.2} 150,${-a} 268,${-a * 1.06} C330,${-a} 338,${-a * 0.66} 306,${-a * 0.56} C330,${-a * 0.2} 400,0 480,0 L480,400 Z`} fill={c} stroke={mix(c, '#ffffff', 0.35)} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M60,40 L190,${-a * 0.66} L240,20 Z`} fill="#fff" opacity={0.16} /><path d={`M200,${-a * 0.7} L280,${-a * 0.96} L262,60 Z`} fill="#0A3E6E" opacity={0.26} /><path d={`M20,60 L110,${-a * 0.24} L160,90 Z`} fill="#0A3E6E" opacity={0.18} />
    <path d={`M150,${-a * 0.72} Q214,${-a * 1.0} 276,${-a * 0.98}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.35 + 0.6 * Math.max(0, Math.sin(f / 14 + i * 1.7))} />
    {[0, 1, 2, 3].map((j) => <circle key={j} cx={296 + j * 26} cy={-a * 1.02 - rnd(i * 7 + j) * 50} r={6 + rnd(i + j) * 8} fill="#F2FFFF" stroke={c} strokeWidth={2} />)}</g>; })}</g>;
};
export const Fish: React.FC<{ x: number; y: number; s?: number; rot?: number; f: number }> = ({ x, y, s = 1, rot = -30, f }) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-50,0 L-86,-28 L-78,0 L-86,28 Z" fill="#FF8A4E" {...st} /><path d="M-56,0 C-30,-38 34,-36 58,0 C34,30 -30,32 -56,0 Z" fill="#FFB14E" {...st} /><path d="M-10,-24 q14,22 0,46 M12,-24 q12,22 0,44" stroke="#FF7A3E" strokeWidth={6} fill="none" /><circle cx={34} cy={-7} r={7} fill="#fff" stroke={LN} strokeWidth={3} /><circle cx={36} cy={-7} r={3} fill={LN} />{[0, 1, 2].map((i) => <circle key={i} cx={-94 - i * 24} cy={20 + i * 16} r={9 - i * 2} fill="#E8FFFF" opacity={0.7 + 0.3 * Math.sin(f / 9 + i)} />)}</g>;
/** the white shell horn; narrow end at (0,0), opening along +x */
export const Horn: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-8,-7 C50,-12 100,-22 150,-46 C172,-20 172,26 150,48 C100,22 50,12 -8,7 Z" fill="#FFF8EC" {...st} /><ellipse cx={152} cy={1} rx={17} ry={47} fill="#F4B9A6" {...st} />{[30, 62, 94, 122].map((q) => <path key={q} d={`M${q},${-10 - q * 0.17} q12,${10 + q * 0.17} 0,${20 + q * 0.34}`} stroke="#D9BFA6" strokeWidth={4} fill="none" />)}</g>;
/** a sand soldier with no face. k 0..1 = bursting into dust */
export const SandMan: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; k?: number; arm?: number; rot?: number; dir?: 1 | -1; c?: string }> = ({ x, y, s = 1, f, seed = 1, k = 0, arm = 0, rot = 0, dir = 1, c = '#9A9188' }) => {
  const d = mix(c, '#2A1A3A', 0.34), w = Math.sin(f / 6 + seed) * 8, parts: [string, string][] = [[capsule(-34, -190, 38, -50, -20, 30), d], [capsule(34, -190, 38, 52, -20, 30), c], [capsule(-6, -380, 78, 0, -210, 60), c], [capsule(-70, -410, 40, -120, -270 + w, 34), d], [capsule(0, -500, 44, 0, -470, 44), c], [capsule(66, -410, 42, lerp(120, 210, arm), lerp(-280, -430, arm) - w, 40), c], [capsule(lerp(120, 210, arm), lerp(-280, -430, arm) - w, 56, lerp(124, 240, arm), lerp(-262, -430, arm) - w, 58), mix(c, '#ffffff', 0.14)]];
  const u = E.out(k);
  return <g transform={`translate(${x},${y}) scale(${s * dir},${s}) rotate(${rot} 0 -260)`}>
    {k < 0.35 && <g opacity={1 - k / 0.35}>{parts.map(([q], i) => <path key={'o' + i} d={q} fill={LN} stroke={LN} strokeWidth={9} />)}{parts.map(([q, cc], i) => <path key={i} d={q} fill={cc} />)}
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(rnd(seed + i) - 0.5) * 130} cy={-480 + rnd(seed + i * 2) * 380} r={4 + rnd(i) * 6} fill={i % 2 ? d : mix(c, '#ffffff', 0.3)} opacity={0.7} />)}</g>}
    {Array.from({ length: k > 0 ? 70 : 14 }, (_, i) => { const a = rnd(seed + i * 3) * 6.283, r = u * (150 + rnd(i) * 420), q = frac(f / 26 + rnd(i)); return k > 0 ? <circle key={i} cx={(rnd(i + 9) - 0.5) * 160 + Math.cos(a) * r} cy={-300 + (rnd(i + 5) - 0.5) * 380 + Math.sin(a) * r * 0.8 + k * k * 260} r={(8 + rnd(i) * 20) * (1 - k * 0.75)} fill={i % 3 ? c : mix(c, '#ffffff', 0.3)} opacity={1 - k * k} /> : <circle key={i} cx={(rnd(i) - 0.5) * 200} cy={-380 + q * 380} r={6 * (1 - q)} fill={c} />; })}
  </g>;
};
/** salt crystals growing: g 0..1 */
export const Crystals: React.FC<{ x: number; y: number; g: number; n?: number; w?: number; h?: number; seed?: number }> = ({ x, y, g, n = 9, w = 700, h = 420, seed = 1 }) => <g transform={`translate(${x},${y})`}>{Array.from({ length: n }, (_, i) => { const q = clamp(g * 1.8 - rnd(seed + i) * 0.8), u = E.back(q), px = ((i + 0.5) / n - 0.5) * w, hh = h * (0.45 + rnd(seed + i * 3) * 0.6), ww = 34 + rnd(i + seed) * 30; return q <= 0 ? null : <g key={i} transform={`translate(${px},0) rotate(${(px / w) * 50}) scale(${u})`}><path d={`M${-ww},20 L${-ww * 0.7},${-hh * 0.7} L0,${-hh} L${ww * 0.8},${-hh * 0.62} L${ww},20 Z`} fill={i % 3 ? '#F4FBFF' : '#FFC9DC'} stroke="#7C8FC4" strokeWidth={4} strokeLinejoin="round" /><path d={`M${ww * 0.1},20 L0,${-hh} L${ww * 0.8},${-hh * 0.62} L${ww},20 Z`} fill="#9CB6EA" opacity={0.45} /><path d={`M${-ww * 0.5},-10 L${-ww * 0.4},${-hh * 0.66}`} stroke="#fff" strokeWidth={7} opacity={0.9} strokeLinecap="round" /></g>; })}</g>;
/** lamp ring + spiral stair of the Heart-Well, seen from above; out = how many of 100 are dark */
export const Well: React.FC<{ f: number; out: number; bend?: number }> = ({ f, out, bend = 0 }) => { const { W, H } = useStage(); return <><rect width={W} height={H} fill="#0C1238" /><L>
  {Array.from({ length: 9 }, (_, i) => { const r = 1500 * Math.pow(0.73, i); return <g key={i} transform={`rotate(${f * 0.12 + i * 9})`}><circle r={r} fill={mix('#3A55A8', '#070A24', i / 8.5)} stroke="#0A0E2E" strokeWidth={r * 0.02} />{Array.from({ length: 36 }, (_, j) => <path key={j} d={`M${Math.cos((j / 36) * 6.283) * r * 0.99},${Math.sin((j / 36) * 6.283) * r * 0.99} L${Math.cos((j / 36) * 6.283 + 0.05) * r * 0.74},${Math.sin((j / 36) * 6.283 + 0.05) * r * 0.74}`} stroke="#0A0E2E" strokeWidth={r * 0.012} opacity={0.75} />)}</g>; })}
  <Glow x={0} y={0} r={620} color="#FFB04A" o={0.75} />
  {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * 6.283 - 1.57, r = i % 2 ? 385 : 335, on = i >= out, q = 1 + 0.25 * Math.sin(f / 4 + i * 2); return <g key={i} transform={`translate(${Math.cos(a) * r},${Math.sin(a) * r})${!i && bend ? ` rotate(${bend * 80}) scale(${1 + 0.5 * bend},${1.6 - bend * 0.9})` : ''}`}>{on ? <><circle r={21 * q} fill="#FF9A2E" opacity={0.35} /><path d={`M0,${-19 * q} C11,-4 9,10 0,10 C-9,10 -11,-4 0,${-19 * q} Z`} fill="#FFE27A" stroke="#FF8A1E" strokeWidth={3} /></> : <circle r={7} fill="#2A2F5E" />}</g>; })}
  <circle r={210} fill="#04061A" opacity={0.72} /></L></>; };
/** the Echo: a tall robe of flowing grey sand with no face. reach 0..1 = its small hand comes forward */
export const Echo: React.FC<{ x: number; y: number; s?: number; f: number; reach?: number; rise?: number; tilt?: number }> = ({ x, y, s = 1, f, reach = 0, rise = 1, tilt = 0 }) => {
  const n = 15, wob = (i: number) => Math.sin(f / 9 + i * 0.7) * (9 + i * 1.5), H = 760 * rise, W = (q: number) => 74 + 250 * Math.pow(q, 1.15);
  const side = (sd: number) => Array.from({ length: n }, (_, i) => { const q = i / (n - 1); return `${sd * W(q) + wob(i)},${-H + 90 + q * (H - 90)}`; });
  const body = `M${side(-1).join(' L')} L${side(1).reverse().join(' L')} Z`;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={body} fill="#6E6A78" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 13 }, (_, i) => { const q0 = (i / 13 - 0.46) * 1.7; return <path key={i} d={`M${q0 * 40 + wob(1)},${-H + 100} C${q0 * 90 + wob(5)},${-H * 0.7} ${q0 * 150 + wob(9)},${-H * 0.35} ${q0 * 250 + wob(13)},0`} stroke={i % 2 ? '#A5A0AC' : '#4A4658'} strokeWidth={9} fill="none" strokeDasharray="70 34" strokeDashoffset={-f * (5 + (i % 3) * 2)} opacity={0.75} strokeLinecap="round" />; })}
    <g transform={`translate(${wob(0)},${-H + 40}) rotate(${tilt})`}><path d="M-112,84 C-150,-120 150,-120 112,84 C78,136 -78,136 -112,84 Z" fill="#7E7A88" stroke={LN} strokeWidth={6} /><path d="M-74,64 C-98,-66 98,-66 74,64 C48,108 -48,108 -74,64 Z" fill="#2A263A" /><path d="M-40,40 q40,-54 80,0" stroke="#4E4A60" strokeWidth={7} fill="none" strokeDasharray="30 16" strokeDashoffset={f * 3} /></g>
    {reach > 0 && (() => { const hx = lerp(120, 300, reach), hy = lerp(-H * 0.6, -H * 0.42, reach); return <g><path d={capsule(80, -H * 0.62, 34, hx, hy, 15)} fill="#8C8896" stroke={LN} strokeWidth={6} /><g transform={`translate(${hx},${hy}) rotate(28)`}>{[-32, -11, 10, 30].map((a, i) => <path key={i} d={capsule(0, 0, 13, Math.cos((a * Math.PI) / 180) * 48, Math.sin((a * Math.PI) / 180) * 48, 7)} fill="#A5A0AC" stroke={LN} strokeWidth={4} />)}<circle r={20} fill="#A5A0AC" /></g></g>; })()}
    {Array.from({ length: 60 }, (_, i) => { const q = frac(f / (40 + rnd(i) * 40) + rnd(i + 3)), a = rnd(i + 8) * 6.28; return <circle key={'p' + i} cx={Math.cos(a) * (120 + q * 300)} cy={-H * rnd(i + 1) - q * 80} r={(4 + rnd(i) * 9) * Math.sin(q * 3.14)} fill={i % 2 ? '#A5A0AC' : '#6E6A78'} />; })}
  </g>;
};
/** Simsim, side view, facing right. ph = run phase in turns, up = head held high 0..1, cross 0..1 = offended */
export const Simsim: React.FC<{ x: number; y: number; s?: number; f: number; ph?: number; gallop?: number; cross?: number; glance?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, ph = 0, gallop = 0, cross = 0.6, glance = 0, dir = 1 }) => {
  const c = '#D8A05C', d = '#A86E3C', b = Math.sin(ph * 6.283 * 2) * 14 * gallop + Math.sin(f / 16) * 3, blink = f % 74 < 4;
  const leg = (lx: number, off: number, cc: string, k: number) => { const a = Math.sin((ph + off) * 6.283) * gallop, bend = Math.max(0, Math.cos((ph + off) * 6.283)) * gallop, kx = lx + a * 74, ky = -150 + b * 0.5 - bend * 22, fx = lx + a * 128 - bend * 58, fy = -14 - bend * 74; return <g key={k}><path d={capsule(lx, -270 + b, 32, kx, ky, 19)} fill={cc} {...st} /><path d={capsule(kx, ky, 18, fx, fy, 14)} fill={cc} {...st} /><ellipse cx={fx + 8} cy={fy + 4} rx={27} ry={15} fill="#6E4426" {...st} /></g>; };
  return <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}><ellipse cx={0} cy={4} rx={230} ry={18} fill="#24103a" opacity={0.25} />
    {leg(-128, 0.5, d, 0)}{leg(132, 0.08, d, 1)}
    <path d={`M-208,${-330 + b} q-52,34 -44,${110 + Math.sin(f / 5) * 16}`} stroke={LN} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M-208,${-330 + b} q-52,34 -44,${110 + Math.sin(f / 5) * 16}`} stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" />
    <g transform={`translate(0,${b})`}>
      <path d="M150,-300 C250,-250 262,-400 250,-520 L312,-524 C330,-360 300,-190 140,-214 Z" fill={c} {...st} />
      <path d="M-216,-320 C-220,-420 -110,-420 -70,-430 C-40,-540 40,-540 66,-430 C140,-420 200,-390 196,-310 C190,-220 90,-212 0,-206 C-110,-206 -214,-226 -216,-320 Z" fill={c} {...st} /><path d="M-200,-270 C-120,-210 120,-210 186,-268 C160,-214 60,-206 0,-206 C-90,-206 -180,-220 -200,-270 Z" fill={d} opacity={0.6} />
      <path d="M-104,-428 C-60,-452 60,-452 104,-424 L122,-268 Q0,-236 -122,-270 Z" fill="#C2262E" {...st} /><path d="M-112,-350 Q0,-322 116,-348 M-118,-300 Q0,-268 120,-298" stroke="#F7CF5E" strokeWidth={10} fill="none" />{[-92, -46, 0, 46, 92].map((q) => <path key={q} d={`M${q},-258 l0,34`} stroke="#F7CF5E" strokeWidth={9} strokeLinecap="round" />)}<path d="M-58,-446 C-50,-544 48,-544 58,-446 Z" fill="#2E2F86" {...st} /><path d="M-52,-470 Q0,-486 52,-470" stroke="#F7CF5E" strokeWidth={7} fill="none" />
      <g transform={`translate(284,-540) rotate(${-8 - cross * 12 + Math.sin(f / 13) * 3})`}>
        <path d="M-30,-44 q-36,-34 -18,-66 q30,18 34,58 Z" fill={d} {...st} /><path d="M2,-50 q0,-44 34,-46 q26,10 20,24 q-22,-8 -28,28 Z" fill={c} {...st} />
        <path d="M-48,20 C-60,-56 28,-76 72,-44 C112,-34 158,-26 164,6 C168,46 108,52 66,46 C20,56 -40,60 -48,20 Z" fill={c} {...st} /><path d={`M164,10 C140,${26 + cross * 8} 112,${24 - cross * 6} 92,${32 + cross * 10}`} stroke={LN} strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={148} cy={-8} rx={5} ry={8} fill={LN} />
        <ellipse cx={38} cy={-18} rx={21} ry={blink ? 3 : 19} fill="#fff" {...st} />{!blink && <><circle cx={44 - glance * 14} cy={-15} r={10} fill="#4A2410" /><circle cx={47 - glance * 14} cy={-19} r={3.5} fill="#fff" /><path d="M14,-44 H64 V-22 Q38,-32 14,-20 Z" fill={d} stroke={LN} strokeWidth={4} /></>}
        {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 17},${-26} q${-8 + i * 6},-16 ${-12 + i * 12},-24`} stroke={LN} strokeWidth={5} fill="none" strokeLinecap="round" />)}<path d={`M8,${-52 + cross * 4} L62,${-60 + cross * 18}`} stroke="#6E4426" strokeWidth={9} strokeLinecap="round" />
        <path d="M66,-46 L78,46 M-46,6 Q10,30 72,10" stroke="#C2262E" strokeWidth={9} fill="none" /><circle cx={73} cy={12} r={9} fill="#F7CF5E" {...st} /></g>
    </g>
    {leg(-150, 0, c, 2)}{leg(112, 0.58, c, 3)}</g>;
};
export const Jar: React.FC<{ x: number; y: number; s?: number; crack: number; f: number }> = ({ x, y, s = 1, crack, f }) => <g transform={`translate(${x + (crack > 0 ? noise(f, 3) * 9 * crack : 0)},${y}) scale(${s})`}><Glow x={0} y={-160} r={420} color="#B8C4E8" o={0.25 + 0.6 * crack} /><path d="M-50,-300 C-150,-250 -160,-90 -70,0 H70 C160,-90 150,-250 50,-300 Z" fill="#B5673C" {...st} strokeWidth={7} /><path d="M30,-296 C150,-240 150,-90 66,-2 H20 C90,-100 90,-230 30,-296 Z" fill="#5A2A3E" opacity={0.45} /><path d="M-62,-330 H62 L50,-292 H-50 Z" fill="#8E4A2A" {...st} strokeWidth={7} /><path d="M-70,-338 Q0,-388 70,-338 Q0,-316 -70,-338 Z" fill="#C2262E" {...st} strokeWidth={6} /><path d="M-104,-190 q26,22 52,0 t52,0 t52,0 t52,0" stroke="#F2C48A" strokeWidth={9} fill="none" /><path d="M0,-366 c16,-12 18,-30 0,-40 c-18,10 -16,28 0,40 M-2,-352 l0,-18" stroke="#FFD9A0" strokeWidth={4} fill="#8E1A22" />
  <path d="M-14,-292 L10,-236 L-22,-186 L16,-128 L-10,-70 L22,-10 M10,-236 L64,-206 M-22,-186 L-80,-160 M16,-128 L82,-96" stroke="#F4F8FF" strokeWidth={4 + crack * 11} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - crack)} strokeLinejoin="round" /></g>;
export const Dust: React.FC<{ f: number; n?: number; color?: string; o?: number; v?: number }> = ({ f, n = 40, color = '#FFE3A6', o = 0.6, v = 1 }) => { const { W, H } = useStage(); return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = frac((f / (90 + rnd(i) * 90)) * v + rnd(i + 4)); return <circle key={i} cx={W * (1.08 - u * 1.2)} cy={H * (0.15 + rnd(i + 8) * 0.85) + Math.sin(u * 8 + i) * 26} r={2 + rnd(i + 2) * 5} fill={color} opacity={Math.sin(u * 3.14)} />; })}</g>; };
/** impact: star flash and ring, k 0..1 */
export const Hit: React.FC<{ x: number; y: number; k: number; s?: number; c?: string }> = ({ x, y, k, s = 1, c = '#FFF3C4' }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={1 - k}><ellipse rx={60 + 330 * E.out(k)} ry={(60 + 330 * E.out(k)) * 0.9} fill="none" stroke={c} strokeWidth={26 * (1 - k)} />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return <path key={i} d={`M${Math.cos(a) * (40 + k * 180)},${Math.sin(a) * (40 + k * 180)} L${Math.cos(a) * (90 + k * 330)},${Math.sin(a) * (90 + k * 330)}`} stroke={c} strokeWidth={13} strokeLinecap="round" />; })}</g>;
