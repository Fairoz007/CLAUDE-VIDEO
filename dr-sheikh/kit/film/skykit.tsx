// The rain that climbs: water that falls upwards, the grey river in the sky, chains of people, white socks (Episodes 35 to 37).
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { EMO } from '../engine/acting';
import { Raw } from './epkit';
import { Tn } from './actkit';
import { MOONY } from './roofkit';
import { SW } from './saltkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
export const WET: any = { ...MOONY, top: '#5a6c9c', mid: '#8c9cc4', low: '#ccd4e6', sand: '#aaa6bc', rim: '#eef2ff', far: '#7c8ab4', wall: '#8a86a8' };
/** drops that fall upwards */
export const RainUp: React.FC<{ f: number; k?: number; x0?: number; x1?: number; y0?: number; y1?: number; n?: number }> = ({ f, k = 1, x0 = -1700, x1 = 1700, y0 = 160, y1 = -1500, n = 90 }) => k <= 0 ? null : <Raw d={() => Array.from({ length: Math.round(n * k) }, (_, i) => { const u = (f / (26 + rnd(i) * 22) + rnd(i + 40)) % 1, x = lerp(x0, x1, rnd(i + 7)), y = lerp(y0, y1, u), s = 0.6 + rnd(i + 3) * 0.8; return `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${s.toFixed(2)})"><path d="M0,60 L0,18" stroke="#d8ecff" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M0,20 C-11,4 -9,-13 0,-13 C9,-13 11,4 0,20 Z" fill="#8ad0ff" stroke="${O}" stroke-width="2.5"/></g>`; }).join('')} />;
export const fishS = (f = 0, c = '#f08a3a') => D.cloth(`M-70,-34 L-46,0 L-70,${34 + Math.sin(f / 3) * 6} L-30,10 Z`, c) + D.cloth('M-50,0 C-30,-40 40,-40 62,0 C40,40 -30,40 -50,0 Z', c, 'M-20,-20 Q-10,0 -20,20 M0,-24 Q10,0 0,24') + `<circle cx="36" cy="-7" r="11" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="38" cy="-7" r="5" fill="${O}"/><circle cx="62" cy="8" r="6" fill="#7a2a1a" stroke="${O}" stroke-width="3"/>`;
export const ballW = (f = 0, fish = true) => { const w = Math.sin(f / 7) * 6; return `<ellipse rx="${100 + w}" ry="${100 - w}" fill="#8ad0ff" opacity=".6" stroke="${O}" stroke-width="5"/>` + (fish ? D.T(0, 6, 0.9, fishS(f)) : '') + '<path d="M-66,-36 Q-50,-74 -16,-80" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>'; };
/** the river across the sky, at world y */
export const SkyRiver: React.FC<{ f: number; y?: number; h?: number; hole?: number; hx?: number; k?: number }> = ({ f, y = -900, h = 170, hole = 0, hx = 0, k = 1 }) => <g opacity={k}><Raw y={y} d={() => { const w = (o: number, a: number, d: number) => Array.from({ length: 41 }, (_, i) => { const x = -4000 + i * 200; return `${i ? 'L' : 'M'}${x},${(o + Math.sin(i * 0.9 + f / d) * a).toFixed(1)}`; }).join(' '); return `<path d="${w(-h / 2, 16, 13)} ${w(h / 2, 22, 9).replace('M', 'L').split('L').filter(Boolean).reverse().map((q) => 'L' + q.trim()).join(' ')} Z" fill="#8e90ac" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>` + [-0.28, 0, 0.26].map((q, j) => `<path d="${w(h * q, 10, 7 + j * 3)}" fill="none" stroke="${j % 2 ? '#c4c8e0' : '#6e6f92'}" stroke-width="9" stroke-dasharray="${200 + j * 90} ${130 + j * 40}" stroke-dashoffset="${-f * (13 + j * 4)}" stroke-linecap="round"/>`).join('') + (hole > 0 ? `<ellipse cx="${hx}" cy="${h / 2 - 10}" rx="${230 * hole}" ry="${46 * hole}" fill="#4a4a6e" stroke="${O}" stroke-width="7"/><ellipse cx="${hx}" cy="${h / 2 - 14}" rx="${150 * hole}" ry="${26 * hole}" fill="#2c2c4e"/>` : '') + Array.from({ length: 9 }, (_, i) => `<path d="M${((i * 517 + f * 9) % 4200) - 2100},${h / 2 + 8} q0,44 ${10 + rnd(i) * 10},70" stroke="#8e90ac" stroke-width="10" fill="none" stroke-linecap="round"/>`).join(''); }} /></g>;
/** white socks with pink diamonds over the feet. shoe 1: a brown shoe on his right foot */
export const socks = (shoe = 0, off = false) => [-1, 1].map((d) => D.T(d * 34, 4, 0.62, (shoe && d > 0 && !off) ? D.T(0, 24, [1, 1], D.cloth('M-46,2 C-56,-34 -40,-54 0,-54 C40,-54 56,-34 46,2 Z', '#5a3a2a', 'M-26,-24 H26 M-20,-12 H20') + D.line('M-10,-34 L-24,-60 M10,-34 L26,-58', '#e8d8b8', 5)) : D.cloth('M-42,-34 C-50,10 -44,30 0,32 C44,30 50,10 42,-34 Z', '#ffffff', 'M-36,-22 H36') + D.cloth('M0,-14 L12,2 L0,18 L-12,2 Z', '#f08ab0'))).join('');
export const sock1 = () => D.cloth('M-24,-90 H24 V-20 C24,-6 40,0 66,4 C80,10 78,34 60,36 C20,40 -26,36 -26,6 Z', '#ffffff', 'M-22,-72 H22 M-22,-60 H22') + D.cloth('M0,-46 L13,-28 L0,-10 L-13,-28 Z', '#f08ab0');
export const braidUp = (f = 0) => { const s = Math.sin(f / 6) * 10; return D.limb([0, 10], [s * 0.6, -60], [s, -130], 22, 20, 14, '#24130e', 0) + [-20, -56, -92].map((y) => D.line(`M-15,${y} Q0,${y + 12} 15,${y}`, '#4a2a20', 5)).join('') + D.T(s, -128, 1, D.cloth('M-13,-8 H13 V8 H-13 Z', '#2fa89a') + D.cloth('M-9,-10 L0,-44 L9,-10 Z', '#24130e')); };
export const TOWN2 = [6, 'w', 10, 31, 'w', 8, 5, 'w', 16, 9, 'w', 12];
/** one of the crowd: white soldier or somebody from Nabda */
export const Any: React.FC<any> = ({ f, n = 0, x, y = 110, s = 0.95, o = {}, r = 0 }) => { const t = TOWN2[n % 12]; return <g transform={r ? `rotate(${r} ${x} ${y - 220})` : undefined}><Tn f={f + n * 7} n={(t === 'w' ? 12 : t) as any} x={x} y={y} s={s} shadow={y > 60} o={{ ...EMO.shocked, open: 0.1, ...o, ...(t === 'w' ? { c: { ...SW, sk: ['#a87048', '#8e5b3c', '#b57c54'][n % 3] } } : {}) }} /></g>; };
export const STEP = 400;
/** people one above the other, each holding the feet of the next. base is where the lowest stands */
export const Tower: React.FC<{ f: number; x: number; y: number; n: number; sway?: number; from?: number }> = ({ f, x, y, n, sway = 1, from = 0 }) => <>{Array.from({ length: n }, (_, i) => { const w = Math.sin(f / 16 + i * 0.5) * 16 * sway * (0.3 + i * 0.25); return <Any key={i} f={f} n={i + from} x={x + w} y={y - i * STEP} s={0.92} o={{ ...EMO.determined, open: 0.08, lhx: -46, lhy: -500, rhx: 46, rhy: -500, eyeY: -0.5 }} />; })}</>;
export const towerX = (f: number, x: number, i: number, sway = 1) => x + Math.sin(f / 16 + i * 0.5) * 16 * sway * (0.3 + i * 0.25);
export const rope = (x0: number, y0: number, x1: number, y1: number, b = 0) => D.line(`M${x0},${y0} Q${(x0 + x1) / 2 + b},${(y0 + y1) / 2} ${x1},${y1}`, '#d8b06a', 12);
export const beltB = () => D.cloth('M-120,-26 Q0,10 120,-26 V20 Q0,56 -120,20 Z', '#8a4a24') + D.cloth('M-34,-16 H34 V44 H-34 Z', '#f0b030') + `<rect x="-17" y="2" width="34" height="24" fill="#8a4a24" stroke="${O}" stroke-width="4"/>`;
export const crownS = () => D.cloth('M-70,0 L-78,-50 L-44,-24 L-26,-84 L0,-30 L26,-84 L44,-24 L78,-50 L70,0 Q0,18 -70,0 Z', '#e8f0ff', 'M-62,-8 Q0,8 62,-8') + D.cloth('M0,-26 L11,-12 L0,2 L-11,-12 Z', '#f08ab0');
void clamp;
