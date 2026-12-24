// Episode 47 kit: two best friends in the ring
import React from 'react';
import { clamp, lerp } from '../engine/core';
import { EMO, walk } from '../engine/acting';
import { Raw } from './epkit';
import { La } from './actkit';
import { Saif } from './tourkit';
import { printG } from './friendkit';
// @ts-ignore
import * as D from './lhdesign';
/** a row of gold footprints from x0 to x1 */
export const rowG = (x0: number, x1: number, y = 130, dir = 1, k = 1) => { const n = Math.floor(Math.abs(x1 - x0) / 92); return Array.from({ length: n }, (_, i) => D.T(x0 + Math.sign(x1 - x0) * i * 92, y + (i % 2 ? 14 : -4), 1, printG(0.6, dir, k))).join(''); };
/** both children. xl, xs places; ul, us how high off the ground; rl, rs turned round their middle */
export const Two: React.FC<any> = ({ f, xl = -200, xs = 200, ul = 0, us = 0, rl = 0, rs = 0, ol = {}, os = {}, front = 'l' }) => {
  const l = <g key="l" transform={`rotate(${rl} ${xl} ${10 - ul})`}><La f={f} x={xl} y={132 - ul} g={1} shadow={ul < 5} o={{ eyeX: 0.7, turn: 0.3, lhx: -70, lhy: -190, rhx: 70, rhy: -190, ...ol }} /></g>;
  const s = <g key="s" transform={`rotate(${rs} ${xs} ${10 - us})`}><Saif f={f} x={xs} y={132 - us} shadow={us < 5} o={{ eyeX: -0.7, turn: -0.3, open: 0, lhx: -70, lhy: -190, rhx: 70, rhy: -190, ...os }} /></g>;
  return <>{front === 'l' ? [s, l] : [l, s]}</>;
};
export const runP = (f: number, d = 1) => ({ ...walk(f, { cps: 2.6 }).pose, turn: 0.35 * d, eyeX: 0.7 * d, lhx: -110, lhy: -250, rhx: 110, rhy: -250 });
export const flourBag = (tip = 0) => D.T(0, 0, 1, D.cloth('M-50,60 C-64,0 -50,-50 -26,-60 L-34,-84 H34 L26,-60 C50,-50 64,0 50,60 Z', '#f4e4c4', 'M-26,-60 H26 M-20,-6 H20 M-20,12 H20'), tip);
export const poster = () => D.cloth('M-150,-200 H150 L144,200 H-146 Z', '#fff4e2') + `<g stroke="#1a1020" stroke-width="6"><circle cx="-62" cy="-40" r="46" fill="#a06a44"/><circle cx="62" cy="-40" r="46" fill="#b07a50"/><path d="M-110,-50 C-118,-110 -10,-110 -14,-50 C-40,-72 -84,-72 -110,-50 Z" fill="#241a1e"/><path d="M16,-50 C14,-112 110,-112 108,-50 Z" fill="#4a88b8"/><path d="M-130,140 H130 M-90,100 H90" stroke="#a88a6a" stroke-width="12"/></g><g fill="#1a1020"><circle cx="-76" cy="-34" r="6"/><circle cx="-48" cy="-34" r="6"/><circle cx="48" cy="-34" r="6"/><circle cx="76" cy="-34" r="6"/></g><path d="M-26,50 L26,-0 M26,50 L-26,0" stroke="#d83a3a" stroke-width="12" stroke-linecap="round"/>`;
export const breadH = (d = 1) => `<g transform="scale(${d},1)">${D.cloth('M0,-26 C50,-34 84,-20 88,2 C84,24 50,30 0,26 L10,12 L-2,0 L10,-12 Z', '#d89a4a', 'M34,-18 L44,16 M58,-14 L66,12')}</g>`;
export const cushion = (c = '#e0486a') => D.cloth('M-60,-44 Q0,-30 60,-44 Q46,0 60,44 Q0,30 -60,44 Q-46,0 -60,-44 Z', c, 'M-30,-14 Q0,-6 30,-14');
/** the beat you can see: rings going out. t in seconds since the beat */
export const beatR = (t: number, c = '#ffd84a', k = 1) => t < 0 || t > 0.9 ? '' : [0, 0.18].map((d) => { const u = clamp((t - d) / 0.6); return u <= 0 || u >= 1 ? '' : `<circle r="${lerp(20, 190, u) * k}" fill="none" stroke="${c}" stroke-width="${lerp(18, 2, u) * k}" opacity="${1 - u}"/>`; }).join('');
/** the thing under the ring, breathing in: sand going round and down */
export const Under: React.FC<any> = ({ f, w = 700 }) => { const br = 0.5 + 0.5 * Math.sin(f / 22); return <Raw y={170} d={() => `<path d="M${-w},0 C${-w * 0.7},-14 ${w * 0.7},-14 ${w},0 V900 H${-w} Z" fill="#7a5230" stroke="#1a1020" stroke-width="8"/><ellipse cy="${330}" rx="${lerp(300, 460, br)}" ry="${lerp(130, 200, br)}" fill="#1c1016" stroke="#1a1020" stroke-width="8"/>` + Array.from({ length: 34 }, (_, i) => { const u = ((f / 80 + i * 0.137) % 1), A = i * 2.4 + u * 4, r = (1 - u) * 520 + 30; return `<circle cx="${Math.cos(A) * r}" cy="${330 + Math.sin(A) * r * 0.45}" r="${6 + (i % 4) * 3}" fill="${i % 3 ? '#d8a860' : '#ffe0a0'}" opacity="${0.4 + u * 0.6}"/>`; }).join('') + [0, 1, 2].map((i) => `<ellipse cy="330" rx="${(i + 1) * 90 + br * 60}" ry="${(i + 1) * 38 + br * 24}" fill="none" stroke="#d8a860" stroke-width="7" opacity="${0.7 - i * 0.18}" stroke-dasharray="70 40" stroke-dashoffset="${-f * (4 - i)}"/>`).join('')} />; };
/** a crack down a face, and sand running out. k 0..1 */
export const faceCrack = (f: number, k: number) => { const P: [number, number][] = [[14, -86], [2, -62], [20, -40], [6, -14], [24, 10], [14, 34]], n = Math.max(1, Math.ceil(k * (P.length - 1))); const d = P.slice(0, n + 1).map((p, i) => (i ? 'L' : 'M') + p.join(',')).join(' '); return k <= 0 ? '' : `<path d="${d}" fill="none" stroke="#1a1020" stroke-width="${4 + k * 1.5}" stroke-linejoin="round" stroke-linecap="round"/>` + (k < 0.8 ? '' : Array.from({ length: 12 }, (_, i) => { const u = (f / 34 + i / 12) % 1; return `<circle cx="${18 + Math.sin(i * 3) * 5 + u * 12}" cy="${20 + u * 260}" r="${3 + (i % 3)}" fill="#e8b860" stroke="#8a5a20" stroke-width="1"/>`; }).join('')); };
export const scratch = () => '<path d="M-12,-5 L10,3 M-8,5 L12,11" stroke="#c84a4a" stroke-width="5" stroke-linecap="round"/>';
void EMO;
