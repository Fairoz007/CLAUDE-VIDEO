// The voting tent, torches and their flames, stones from home, the oven stone, a hill of stones (first used in Episode 82).
import React from 'react';
import { clamp, lerp, mix, rnd } from '../engine/core';
import { Glow, Raw } from './epkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020', SC = ['#d8a878', '#c8937a', '#a8a0b0', '#e0c090', '#b88a6a', '#8a9ab0', '#c8a8b8'];
/** the open tent on four poles. n = night */
export const VTent: React.FC<any> = ({ f, x = 0, y = 130, n = 0, s = 1 }) => <><Raw x={x} y={y} s={s} d={() => { const c1 = mix('#f0e4d0', '#8a80b0', n * 0.6), c2 = mix('#c8503a', '#6a3a68', n * 0.6), w = Math.sin(f / 18) * 5; return D.line('M-430,10 V-470 M430,10 V-470', '#8a5a3a', 22) + D.cloth(`M-470,-440 Q0,${-700 + w} 470,-440 L500,-340 Q0,-420 -500,-340 Z`, c1, 'M-300,-520 L-320,-374 M-150,-560 L-160,-384 M0,-574 V-388 M150,-560 L160,-384 M300,-520 L320,-374') + Array.from({ length: 8 }, (_, i) => D.cloth(`M${-500 + i * 125},${-344 - Math.sin((i / 8) * 3.14) * 38} Q${-438 + i * 125},${-250 + w} ${-375 + i * 125},${-344 - Math.sin(((i + 1) / 8) * 3.14) * 38} Z`, i % 2 ? c1 : c2)).join('') + D.line('M0,-574 V-660', '#8a5a3a', 12) + D.cloth(`M0,-660 L${96 + w * 2},-630 L0,-600 Z`, c2); }} /></>;
/** the table in the tent. brk 0..1 broken in the middle */
export const VTab = (brk = 0) => [-1, 1].map((q) => `<g transform="rotate(${q * brk * 22} ${q * 230} 20)">` + D.cloth(`M0,-150 H${q * 260} V-112 H0 Z`, '#b8743a', '') + D.cloth(`M${q * 200},-112 H${q * 234} V20 H${q * 200} Z`, '#8a4e2a') + '</g>').join('');
export const flame = (f: number, k = 1, i = 0) => (k <= 0 ? '' : `<g transform="scale(${k})"><path d="M0,10 C-46,-10 -30,-60 ${-8 + Math.sin(f / 3 + i) * 9},${-104 + Math.sin(f / 4 + i) * 9} C30,-66 46,-10 0,10 Z" fill="#ff8a30" stroke="${O}" stroke-width="5"/><path d="M0,4 C-22,-8 -14,-34 ${Math.sin(f / 3 + i) * 5},-60 C16,-34 22,-8 0,4 Z" fill="#ffe070"/></g>`);
export const torch = (f: number, k = 1, i = 0) => D.line('M0,130 V0', '#8a5a3a', 15) + D.cloth('M-17,16 H17 L22,-10 H-22 Z', '#5a4a5a') + D.T(0, -10, 0.9, flame(f, k, i));
export const Torch: React.FC<any> = ({ f, x, y, r = 0, k = 1, s = 1, i = 0 }) => <>{k > 0 && <Glow x={x} y={y - 60 * s} r={210 * s} color="#ff9a40" o={0.55 * k} />}<Raw x={x} y={y} r={r} s={s} d={() => torch(f, k, i)} /></>;
export const arrowV = () => D.line('M-110,0 H90', '#a87848', 9) + D.cloth('M90,-15 L128,0 L90,15 Z', '#d0d6e4') + D.cloth('M-116,-15 H-80 L-92,0 L-80,15 H-116 L-104,0 Z', '#e0577a');
/** one stone from a wall */
export const stoneV = (i = 0, m = 0) => D.cloth(['M-60,34 L-68,-20 L-30,-46 L44,-42 L66,-4 L54,36 Z', 'M-70,30 V-34 H62 L70,30 Z', 'M-52,36 L-64,0 L-20,-50 L50,-36 L62,20 Z'][i % 3], SC[i % 7], 'M-34,-14 H6') + (m ? '<path d="M-30,24 V-32 M-34,18 h14 M-34,4 h20 M-34,-12 h12 M-34,-26 h22" fill="none" stroke="#4a3448" stroke-width="5" stroke-linecap="round"/><path d="M4,-8 l12,-6 M4,8 l16,-4" stroke="#4a3448" stroke-width="4"/>' : '');
/** the warm black stone from the oven */
export const OvenS: React.FC<any> = ({ f, x = 0, y = 0, s = 1, smoke = 1 }) => <><Glow x={x} y={y - 30 * s} r={200 * s} color="#ff8a40" o={0.6} /><Raw x={x} y={y} s={s} d={() => (smoke ? [0, 1, 2].map((i) => { const q = (f / 60 + i / 3) % 1; return `<path d="M${-40 + i * 40},${-70 - q * 110} q18,-18 0,-36 t0,-36" fill="none" stroke="#e8e0e8" stroke-width="11" stroke-linecap="round" opacity="${0.6 * (1 - q)}"/>`; }).join('') : '') + D.cloth('M-116,30 L-126,-30 Q-60,-70 0,-68 Q70,-70 126,-28 L114,32 Q0,54 -116,30 Z', '#4a3a42', 'M-80,-34 Q0,-56 84,-32') + '<ellipse cy="-24" rx="70" ry="20" fill="#c8602e" opacity=".55"/><ellipse cy="-24" rx="40" ry="11" fill="#ffb050" opacity=".6"/>'} /></>;
/** the hill of stones: k 0..1 */
export const hillV = (k = 1, w = 640, h = 560, n = 130) => { const S: { x: number; y: number; i: number }[] = []; for (let i = 0; i < n; i++) { const t = i / n, yy = t * h, ww = w * (1 - t * 0.93); S.push({ x: (rnd(i * 7 + 1) - 0.5) * 2 * ww, y: -yy, i }); } return S.filter((q) => k > 0 && q.i / n <= k).sort((p, q) => p.y - q.y).map((q) => D.T(q.x, q.y, 0.9 + rnd(q.i) * 0.4, stoneV(q.i, q.i % 17 === 5 ? 1 : 0), (rnd(q.i + 3) - 0.5) * 40)).join(''); };
export const tomat = () => '<circle r="34" fill="#e0403a" stroke="#1a1020" stroke-width="6"/>' + D.cloth('M0,-28 L-20,-42 L-6,-34 L0,-52 L8,-34 L22,-40 Z', '#4a9a4a') + '<path d="M-20,-8 q6,-12 16,-13" stroke="#ffb0a0" stroke-width="6" fill="none" stroke-linecap="round"/>';
/** Hadid's doorstep, 620 long */
export const stepV = () => D.cloth('M-310,30 L-316,-34 Q0,-14 316,-36 L310,30 Z', '#a8a0b0', 'M-240,4 H-120 M60,8 H220');
export const bucketU = () => D.cloth('M-62,0 L-46,-110 H46 L62,0 Q0,14 -62,0 Z', '#7a8aa8', 'M-56,-30 Q0,-18 56,-30') + D.cloth('M-48,-110 H48 V-122 H-48 Z', '#9aaac8');
export const potHead = () => D.cloth('M-62,10 C-70,-70 70,-70 62,10 Z', '#6a7a98', 'M-40,-30 Q0,-46 40,-30') + D.cloth('M-76,8 H76 V24 H-76 Z', '#8a9ab8') + D.line('M76,14 H120', '#4a3a48', 14);
/** a spark shower. k 0..1 */
export const sparks = (k: number, w = 700) => (k <= 0 || k >= 1 ? '' : Array.from({ length: 40 }, (_, i) => { const q = clamp(k * 1.5 - rnd(i) * 0.5); return `<circle cx="${(rnd(i + 5) - 0.5) * 2 * w * (0.2 + q)}" cy="${lerp(-900, 60, q * q)}" r="${4 + rnd(i + 2) * 7}" fill="${i % 2 ? '#ffd060' : '#ff8a30'}" opacity="${1 - q}"/>`; }).join(''));
