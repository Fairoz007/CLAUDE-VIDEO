// Roofs of Nabda in the daytime (Episode 54): flat roofs, clock tower, stairs, melon stand, washing, furniture, the captain with Layan on his back.
import React from 'react';
import { lerp, mix, rnd } from '../engine/core';
import { EMO } from '../engine/acting';
import { L } from '../engine/stage';
import { Raw } from './epkit';
import { Cap, La } from './actkit';
import { Nabda, SkyL } from './lhkit';
import { DAY } from './marketkit';
import { melon } from './squarekit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
/** flat roofs by day; feet at y 110. X = how far we have run. hole: no roof between [a,b] */
export const RoofD: React.FC<any> = ({ f, X = 0, hole, low = 0, children }) => { const W = 900, i0 = Math.floor((X - 2300) / W); return <><SkyL m={DAY} f={f} sx={430} sy={-640} r={90} /><L p={0.4}><g transform={`translate(${-(X * 0.12) % 460},0)`}><Nabda y={-20 + low * 0.3} s={0.72} c={DAY.far} f={f} seed={12} gap={230} /></g></L><L><g transform={`translate(${-X},${low})`}><Raw d={() => { let s = ''; for (let k = 0; k < 7; k++) { const i = i0 + k, q = Math.abs(i * 7) % 5; let a = i * W + 10, b = a + W - 110; if (hole && b > hole[0] && a < hole[1]) { if (a < hole[0]) b = hole[0]; else a = hole[1]; } const c = ['#f0c078', '#e8a878', '#d8b8a0', '#f4cc90', '#dca070'][q]; s += D.cloth(`M${a},120 H${b} V2400 H${a} Z`, c, `M${a + 40},420 H${a + 130} M${b - 180},300 H${b - 70} M${a + 240},640 H${a + 340}`) + D.cloth(`M${a - 18},84 H${b + 18} V150 H${a - 18} Z`, mix(c, '#fff', 0.35)) + [0.24, 0.6].map((u, j) => D.T(a + (b - a) * u, 360 + j * 50, 1, D.cloth('M-44,70 V-40 Q0,-94 44,-40 V70 Z', (q + j) % 2 ? '#3a5a8a' : '#8a4e2a'))).join('') + (q % 2 === 0 && b - a > 500 ? D.T(a + 90, 88, 1, chim(mix(c, '#a86a4a', 0.35))) : ''); } return s; }} /></g>{children}</L></>; };
export const chim = (c = '#c88a60') => D.cloth('M-44,0 V-130 H44 V0 Z', c, 'M-20,-90 H14 M-6,-44 H28') + D.cloth('M-56,-130 H56 V-156 H-56 Z', mix(c, '#fff', 0.25));
/** the clock tower. h = hours as a number (9, 11.92, 12). ring 0..1 */
export const clockT = (h = 9, ring = 0) => D.cloth('M-190,1800 V-420 H190 V1800 Z', '#e8b070', 'M-120,-60 H-20 M30,60 H130') + D.cloth('M-230,-420 H230 V-470 H-230 Z', '#f8d8a0') + D.cloth('M-170,-470 V-640 Q0,-800 170,-640 V-470 Z', '#5a3a5a') + D.T(0, -600, 1.1, `<g transform="rotate(${ring})">` + D.cloth('M-60,80 C-50,20 -46,-40 0,-44 C46,-40 50,20 60,80 Z', '#e0a030') + '<circle cy="88" r="13" fill="#1a1020"/></g>') + D.cloth('M-200,-690 Q0,-960 200,-690 Z', '#2f8ab8') + `<circle cy="-230" r="150" fill="#fffaf0" stroke="${O}" stroke-width="12"/><circle cy="-230" r="134" fill="none" stroke="#c8963a" stroke-width="7"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M0,-124 V-102" transform="translate(0,-230) rotate(${i * 30})" stroke="${O}" stroke-width="${i % 3 ? 7 : 13}"/>`).join('') + `<g transform="translate(0,-230)"><path d="M0,14 V-66" transform="rotate(${h * 30})" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M0,20 V-104" transform="rotate(${h * 360})" stroke="#c8323a" stroke-width="10" stroke-linecap="round"/><circle r="12" fill="${O}"/></g>`;
export const stand = (c = '#a8683a') => D.cloth('M-190,-96 H190 L200,-64 H-200 Z', c) + D.line('M-150,-64 V30 M150,-64 V30', '#7a4424', 17) + [-150, -90, 90, 150].map((x) => D.T(x, -130, 0.55, melon())).join('');
/** outside stairs: landing at the left (x<-150, y -330), foot at right y 110 */
export const stairs = () => D.cloth('M-1700,110 V-330 H-150 V110 Z', '#e8b878', 'M-700,-200 H-560 M-400,-60 H-290 M-1000,-20 H-880') + Array.from({ length: 8 }, (_, i) => D.cloth(`M${-150 + i * 62},110 V${-330 + (i + 1) * 49} H${-88 + i * 62} V110 Z`, i % 2 ? '#f4cc90' : '#ecc084')).join('') + D.cloth('M-1720,-344 H-140 V-318 H-1720 Z', '#f8d8a0');
export const chairW = () => D.line('M-60,-110 L-68,0 M60,-110 L68,0', '#8a5a2a', 17) + D.line('M-50,-270 V-110 M50,-270 V-110 M-50,-220 H50 M-50,-170 H50', '#8a5a2a', 15) + D.cloth('M-74,-126 H74 V-100 H-74 Z', '#c8323a');
export const stick = () => D.line('M-60,0 H60', '#8a5a2a', 16);
export const cushion = () => D.cloth('M-60,-22 Q0,-40 60,-22 Q72,0 60,22 Q0,40 -60,22 Q-72,0 -60,-22 Z', '#c8323a', 'M-20,-10 L20,10 M20,-10 L-20,10');
export const shirt = (c: string) => D.cloth('M-34,-50 L-84,-20 L-66,14 L-40,0 V66 H40 V0 L66,14 L84,-20 L34,-50 Q0,-30 -34,-50 Z', c, 'M0,-34 V50');
export const SC = ['#ffffff', '#ff9a5a', '#5cc4de', '#ffd06a', '#e0577a', '#8ac06a'];
export const turnip = () => D.cloth('M0,-34 C-46,-36 -42,24 0,44 C42,24 46,-36 0,-34 Z', '#f0e0f0', 'M-20,-6 Q0,4 20,-6') + D.cloth('M0,-34 C-30,-60 -26,-84 -20,-92 C-4,-80 0,-60 0,-34 C4,-66 14,-84 30,-86 C30,-60 20,-44 0,-34 Z', '#4aa04a');
/** the captain with Layan on his shoulders */
export const CapB: React.FC<any> = ({ f, x = 0, y = 110, r = 0, o = {}, lo = {}, la = true }) => <g transform={`translate(${x},${y}) rotate(${r})`}>{la && <La f={f} g={0} x={-6} y={-215} shadow={false} o={{ ...EMO.determined, open: 0, lhx: -70, lhy: -170, rhx: 130, rhy: -260, eyeX: 0.7, ...lo }} />}<Cap f={f} x={0} y={0} shield={false} o={{ lhx: -46, lhy: -330, rhx: 46, rhy: -330, eyeX: 0.7, ...o }} /></g>;
/** somebody sitting on the edge with crossed legs is drawn as legs only */
export const legsX = () => D.limb([-30, -30], [40, -20], [70, 60], 40, 34, 24, '#38203f', 0) + D.limb([34, -30], [90, -34], [140, 20], 40, 34, 24, '#4a2c52', 0) + D.T(150, 34, 1, D.cloth('M-20,-24 H12 V0 L46,16 V28 H-24 Z', '#17131f'), 20) + D.T(74, 74, 1, D.cloth('M-20,-24 H12 V0 L46,16 V28 H-24 Z', '#17131f'));
export const num = (f: number) => [0, 1, 2, 3].map((i) => { const u = (f / 80 + i / 4) % 1; return `<text x="${40 + i * 26 + Math.sin(u * 6 + i) * 16}" y="${-240 - u * 200}" font-size="46" font-family="Alfa Slab One, sans-serif" fill="#fff" stroke="${O}" stroke-width="7" paint-order="stroke" opacity="${Math.sin(u * 3.14)}">${['7', '+3', '12', '=9'][i]}</text>`; }).join('');
export const spread = (n: number, k: number, r = 0) => Array.from({ length: n }, (_, i) => ({ x: (rnd(i + r) - 0.5) * lerp(200, 2600, k), y: lerp(-200 + rnd(i + 9) * 260, -1100 - rnd(i + 5) * 500, k * k), a: rnd(i + 3) * 360 * k }));
