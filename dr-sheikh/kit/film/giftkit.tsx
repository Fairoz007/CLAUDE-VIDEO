// Gifts for the Tax Collector (Episode 56): the biscuit, the buttons, the man as round as a barrel, the things that come back, the same neat handwriting.
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { Raw } from './epkit';
import { TaxM, glove } from './taxkit';
import { hen } from './glasskit';
import { shoe } from './hammerkit';
import { sock1 } from './skykit';
import { SC, shirt } from './rooftopkit';
import { loafB } from './storekit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020', sk = (w = 4) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/** half a biscuit. d = 1 right half, -1 left half */
export const bisc = (d = 1) => D.T(0, 0, [d, 1], D.cloth('M0,-70 C60,-74 84,-30 80,4 C76,50 40,72 2,68 L-14,44 L6,20 L-14,-6 L8,-30 Z', '#e0a050', '', 'M16,-52 Q56,-48 62,-8') + [[36, -30], [50, 14], [24, 34], [28, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a3a1a"/>`).join(''));
export const btn = () => `<circle r="22" fill="#e8b040" ${sk(6)}/><circle r="13" fill="none" stroke="#a87820" stroke-width="4"/><circle cx="-5" r="3" fill="${O}"/><circle cx="5" r="3" fill="${O}"/>`;
const note = (c = '#ffd84a') => D.line('M-10,10 V-70 L40,-84 V-4', O, 21) + D.line('M-10,10 V-70 L40,-84 V-4', c, 12) + `<circle cx="-22" cy="12" r="18" fill="${c}" ${sk(5)}/><circle cx="28" cy="-2" r="18" fill="${c}" ${sk(5)}/>`;
/** the small round thing that is a whistle */
export const whis = (f = 0) => `<circle r="${52 + Math.sin(f / 5) * 5}" fill="#fff0a0" opacity=".5"/><circle r="30" fill="#fffbe0" ${sk(5)}/>` + D.T(-4, 14, 0.36, note('#e8902a'));
const word = (s: string, c = '#fff', z = 70) => `<text text-anchor="middle" font-size="${z}" font-family="Alfa Slab One, sans-serif" fill="${c}" ${sk(12)} paint-order="stroke">${s}</text>`;
const page = () => D.cloth('M-54,-60 H54 V60 H-54 Z', '#fffaf0') + D.cloth('M-54,-60 H54 V-30 H-54 Z', '#e0577a') + `<text y="26" text-anchor="middle" font-size="40" font-family="Alfa Slab One, sans-serif" fill="${O}">TUE</text>`;
const cof = () => D.cloth('M-40,-40 H40 L28,30 H-28 Z', '#fff') + `<ellipse cy="-40" rx="40" ry="10" fill="#5a2a14" ${sk(4)}/>`;
const spn = () => D.line('M0,60 V-20', '#c8d0e0', 13) + `<ellipse cy="-46" rx="26" ry="36" fill="#c8d0e0" ${sk(5)}/>`;
export const swd = () => D.cloth('M-11,40 V-190 L0,-226 L11,-190 V40 Z', '#dfe6f4', 'M0,-190 V30') + D.cloth('M-44,38 H44 V56 H-44 Z', '#c8963a') + D.cloth('M-9,56 H9 V104 H-9 Z', '#6a3a7a');
const blue = () => D.cloth('M0,-46 C40,-60 70,-10 40,24 C20,60 -50,50 -50,8 C-64,-30 -30,-54 0,-46 Z', '#2f7ad8', '', 'M-20,-28 Q10,-40 30,-16');
/** 0 whistle 1 blue 2 shoe 3 song 4 seven 5 coffee 6 spoon 7 Tuesday 8 bread 9 a word 10 sword 11 sock 12 shirt */
export const thing = (k: number, f = 0) => [() => whis(f), blue, () => D.T(0, 0, 0.7, shoe()), () => note(), () => word('7', '#ffd84a', 110), cof, spn, page, () => loafB(), () => word(['LEFT', 'HOME', 'UP', 'FADIL', 'REEM'][f % 5], '#fff', 54), swd, () => sock1(), () => shirt(SC[f % 6])][k]();
/** things flying up and out in arcs since frame t0, n of them */
export const burst = (f: number, t0: number, n: number, ks: number[], W = 900, H = 900, gap = 2, life = 60) => Array.from({ length: n }, (_, i) => { const u = (f - t0 - i * gap) / life; if (u < 0 || u > 1.25) return ''; const x = (rnd(i + 3) - 0.5) * 2 * W * u, y = -4 * H * (0.6 + rnd(i + 8) * 0.5) * u * (1 - u * 0.86); return D.T(x, y, 0.9, thing(ks[i % ks.length], i), (rnd(i + 5) - 0.5) * 500 * u); }).join('');
/** one button that jumps off, dir 1 or -1 */
export const ping = (f: number, t0: number, x: number, y: number, dir = 1, s = 1.4) => { const u = (f - t0) / 34; return u < 0 || u > 1.2 ? '' : D.T(x + dir * u * 620, y - 700 * u * (1 - u * 0.75), s, btn(), u * 700) + (u < 0.3 ? D.T(x, y, 1, D.line('M0,-40 V-84 M40,-20 L76,-44 M-40,-20 L-76,-44', '#fff4a0', 10)) : ''); };
export const med = () => D.cloth('M-34,-110 H34 L20,-40 H-20 Z', '#c8323a') + `<circle r="52" fill="#ffc83c" ${sk(7)}/><path d="M0,-30 L9,-9 L31,-9 L13,5 L20,27 L0,13 L-20,27 L-13,5 L-31,-9 L-9,-9 Z" fill="#fff0a0"/>`;
export const jackR = (c = '#d83a3a') => D.cloth('M-60,-90 L-120,-50 L-100,40 L-72,30 V110 H72 V30 L100,40 L120,-50 L60,-90 Q0,-60 -60,-90 Z', c, 'M0,-70 V106 M-72,30 L-64,-30 M72,30 L64,-30') + [-30, 10, 50].map((y) => `<circle cx="12" cy="${y}" r="7" fill="#ffd84a" ${sk(3)}/>`).join('');
export const olives = () => Array.from({ length: 7 }, (_, i) => `<ellipse cx="${-42 + (i % 4) * 28 + (i > 3 ? 14 : 0)}" cy="${-34 - (i > 3 ? 18 : 0)}" rx="15" ry="12" fill="${i % 2 ? '#6a8a3a' : '#4a5a2a'}" ${sk(3)}/>`).join('') + D.cloth('M-64,-30 H64 C58,14 34,26 0,26 C-34,26 -58,14 -64,-30 Z', '#e8e0f0', 'M-52,-8 Q0,8 52,-8');
/** the worst bread in the world */
export const badB = () => D.cloth('M-120,10 C-150,-20 -90,-34 -84,-70 C-60,-120 10,-60 40,-96 C84,-110 76,-40 110,-26 C150,-6 126,30 90,26 Q0,48 -120,10 Z', '#b87838', 'M-70,-40 Q-40,-60 -20,-30 M20,-60 Q44,-40 70,-50 M-60,0 L-30,10', 'M-84,-40 Q-60,-90 -30,-76') + `<circle cx="44" cy="-14" r="16" fill="#5a3018"/>`;
const CC = ['#c8323a', '#2f8a8a', '#e0a030', '#5a6ab0', '#7a9a4a'];
/** the Tax Collector, full of gifts. k 0..1 = how round. c = coats over his own, b = buttons left (of 5), hn = the hen on his hat */
export const TaxF: React.FC<any> = ({ f, x = 0, y = 118, s = 1, k = 0, c = 0, sc = 0, b = 5, hn = 0, o = {}, hold, hat = 0, m = 0, r = 0 }) => { const { lhx = -110, lhy = -210, rhx = 110, rhy = -210, ...q } = o; const w = 84 + 176 * k, h = 150 + 46 * k, cy = -196 + k * 6; const arm = (d: number, hx: number, hy: number) => { const sx = d * (62 + k * 50), X = hx * 1.057; return D.limb([sx, -310], [(sx + X) / 2 + d * 26, (-310 + hy) / 2 + 26], [X, hy], 25, 23, 18, '#4a2c52', 0) + D.T(X, hy + 6, [d, 1], glove()); };
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}><Raw d={() => Array.from({ length: c }, (_, i) => { const j = c - 1 - i, W = w + 20 + j * 17, H = h + 4 + j * 5; return D.cloth(`M0,${cy - H * 0.98} C${W * 0.8},${cy - H} ${W},${cy - H * 0.3} ${W * 0.98},${cy + H * 0.3} C${W * 0.9},${cy + H * 0.9} ${W * 0.4},${cy + H} 0,${cy + H} C${-W * 0.4},${cy + H} ${-W * 0.9},${cy + H * 0.9} ${-W * 0.98},${cy + H * 0.3} C${-W},${cy - H * 0.3} ${-W * 0.8},${cy - H} 0,${cy - H * 0.98} Z`, CC[j % 5]); }).join('')} />
    <TaxM f={f} x={0} y={0} bk="" gl={[0, 0]} hat={hat} o={{ ...q, lhx: -40, lhy: -190, rhx: 40, rhy: -190 }} />
    <Raw d={() => (k > 0.05 ? D.cloth(`M0,${cy - h * 0.9} C${w * 0.7},${cy - h * 0.92} ${w},${cy - h * 0.4} ${w},${cy + h * 0.16} C${w},${cy + h * 0.8} ${w * 0.5},${cy + h * 0.96} 0,${cy + h * 0.96} C${-w * 0.5},${cy + h * 0.96} ${-w},${cy + h * 0.8} ${-w},${cy + h * 0.16} C${-w},${cy - h * 0.4} ${-w * 0.7},${cy - h * 0.92} 0,${cy - h * 0.9} Z`, '#5e3a68', '', `M${-w * 0.7},${cy - h * 0.2} Q${-w * 0.5},${cy - h * 0.7} ${-w * 0.2},${cy - h * 0.76}`) + D.line(`M0,${cy - h * 0.86} V${cy + h * 0.9}`, '#38203f', 6) + D.cloth('M-26,-352 L0,-300 L26,-352 Q0,-338 -26,-352 Z', '#fffaf0') : '') + Array.from({ length: k > 0.05 ? b : 0 }, (_, i) => D.T(0, cy - h * 0.6 + (i * h * 1.3) / 4, 0.6 + k * 0.4, btn())).join('') + Array.from({ length: sc }, (_, i) => D.cloth(`M-62,${-352 + i * 20} Q0,${-318 + i * 20} 62,${-352 + i * 20} L66,${-330 + i * 20} Q0,${-292 + i * 20} -66,${-330 + i * 20} Z`, ['#ffd06a', '#5cc4de', '#e0577a'][i % 3]) + D.cloth(`M${-40 + i * 32},${-322 + i * 20} l30,4 l6,${90 + i * 14} l-40,-4 Z`, ['#ffd06a', '#5cc4de', '#e0577a'][i % 3])).join('') + (m ? D.T(-74 - k * 30, -226, 0.56, med()) : '') + arm(-1, lhx, lhy) + arm(1, rhx, rhy)} />
    {hn > 0 && <Raw x={(q.turn || 0) * 8} y={-552} r={-3} s={1} d={() => hen(f)} />}{hold && <Raw x={lerp(lhx, rhx, 0.5) * 1.057} y={(lhy + rhy) / 2} d={hold} />}</g>; };
/** small neat handwriting with tails going down to the left. w = line width, n = lines, k 0..1 written */
export const hand = (w = 200, n = 6, sd = 0, c = '#2a2a5a', z = 1, gap = 32) => Array.from({ length: n }, (_, j) => { let x = 0, d = `M0,${j * gap}`; for (let i = 0; x < w * (0.72 + rnd(j + sd) * 0.28); i++) { const q = rnd(i * 3 + j * 17 + sd); if (q < 0.14) { x += 11 * z; d += ` M${x},${j * gap}`; } else if (q < 0.34) { d += ` q${5 * z},${-10 * z} ${8 * z},0 l${-9 * z},${17 * z} l${11 * z},${-17 * z}`; x += 10 * z; } else if (q < 0.5) { d += ` l${3 * z},${-17 * z} l${2 * z},${17 * z}`; x += 5 * z; } else { d += ` q${4 * z},${-11 * z} ${7 * z},0`; x += 7 * z; } } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${2.6 * z}" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
/** the big black book, open, every page in the same hand. t = turning page 0..1 */
export const bookH = (sd = 0, t = 0) => D.cloth('M-420,-250 L0,-226 L420,-250 V262 L0,284 L-420,262 Z', '#17131f') + D.cloth('M-400,-242 Q-190,-276 0,-216 V262 Q-190,210 -400,244 Z', '#fff8e4') + D.cloth('M400,-242 Q190,-276 0,-216 V262 Q190,210 400,244 Z', '#fff8e4') + D.T(-356, -190, 1, hand(300, 9, sd, '#2a2a5a', 1.5, 46)) + D.T(44, -178, 1, hand(300, 9, sd + 40, '#2a2a5a', 1.5, 46)) + (t > 0 && t < 1 ? D.T(0, 0, [Math.cos(t * Math.PI), 1], D.cloth(`M400,-242 Q190,${-276 - Math.sin(t * 3.14) * 90} 0,-216 V262 Q190,${210 - Math.sin(t * 3.14) * 90} 400,244 Z`, '#fffdf4')) : '');
export const labelB = () => D.cloth('M-120,220 C-150,60 -150,-40 -60,-110 V-190 H60 V-110 C150,-40 150,60 120,220 Q0,250 -120,220 Z', '#7ac0b0', '', 'M-100,-20 Q-120,80 -100,180') + D.cloth('M-70,-250 H70 V-186 H-70 Z', '#a8703a') + D.cloth('M-104,-10 H104 V150 H-104 Z', '#fff8e4') + D.T(-80, 40, 1, hand(160, 3, 7, '#2a2a5a', 1.5, 42));
void clamp;
