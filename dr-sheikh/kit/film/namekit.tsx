// Forty thousand lamps under forty thousand chins, the cracks in the false one, the coats that come back on the hook (first used in Episode 87).
import React from 'react';
import { clamp, lerp, mix, rnd } from '../engine/core';
import { L } from '../engine/stage';
import { EMO } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { ShB } from './beatkit';
import { Desert } from './ironkit';
import { OnB, lampH } from './bridgekit';
import { NITEM, Star } from './starkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
const FOLK = [3, 12, 5, 7, 14, 2, 9, 10, 6, 31, 28, 8, 11, 0];
/** a person with a lamp under the chin. on 0..1, q = mouth */
export const Chin: React.FC<any> = ({ f, n, x, y = 140, s = 1, on = 1, q = 0, o = {} }) => <><Tn f={f} n={n} x={x} y={y} s={s} o={{ ...EMO.happy, smile: 0.2, open: q > 0 ? 0.3 + 0.7 * Math.abs(Math.sin(f / 9)) : 0, browUp: 6, eyeX: 0, lhx: -56, lhy: -190, rhx: lerp(56, 18, on), rhy: lerp(-190, -318, on), ...o }} />{on > 0 && <><Glow x={x} y={y - 380 * s} r={190 * s} color="#ffc860" o={0.75 * on} /><Raw x={x + 6 * s} y={y - 322 * s} s={0.55 * s} d={() => lampH(1)} /></>}</>;
/** the long line over the hills at night. k 0..1 how far the light has run; q mouths */
export const Choir: React.FC<any> = ({ f, k = 1, q = 0, near = 1, star = 1 }) => <Desert f={f} mood={NITEM}><Star f={f} x={620} y={-430} k={star} s={0.7} /><Raw d={() => { let s = D.cloth('M-6000,40 V-60 C-3000,-120 -1800,-210 -900,-190 C-300,-170 200,-60 900,-120 C1800,-210 3000,-150 6000,-60 V2600 H-6000 Z', '#2c3664'); const N = 150; for (let i = 0; i < N; i++) { const u = i / N, x = lerp(1500, -1700, u) + Math.sin(u * 14) * 60, y0 = -60 - 130 * Math.pow(Math.sin(clamp(u * 1.05) * 3.0), 2) - u * 40, on = u < k; for (let j = 0; j < 3; j++) { const X = x + rnd(i * 3 + j) * 26, Y = y0 + j * 16 + rnd(i + j * 7) * 8; s += `<path d="M${X - 6},${Y + 20} V${Y + 2} h12 V${Y + 20} Z" fill="#1c2248"/>` + (on ? `<circle cx="${X}" cy="${Y}" r="16" fill="#ffc860" opacity=".25"/><circle cx="${X}" cy="${Y}" r="${5 + Math.sin(f / 5 + i)}" fill="#ffe8a0"/>` : ''); } } return s; }} />{near > 0 && <>{Array.from({ length: 13 }, (_, i) => <Chin key={'a' + i} f={f + i * 3} n={FOLK[(i * 5) % 14]} x={-1000 + i * 165} y={70} s={0.6} on={k > 0.02 ? 1 : 0} q={q} />)}{Array.from({ length: 9 }, (_, i) => <Chin key={'b' + i} f={f + i * 5} n={FOLK[(i * 3 + 1) % 14]} x={-900 + i * 225} y={190} s={0.9} on={k > 0 ? 1 : 0} q={q} />)}</>}</Desert>;
/** cracks of light over the false one. k 0..1; feet at (0,0) */
export const crk = (k: number, c = '#ffd890') => [['M-8,-352 l14,26 l-20,22 l16,30', 0], ['M30,-236 l-22,30 l26,28 l-16,34', 0.15], ['M-44,-210 l18,34 l-22,26 l14,40', 0.3], ['M8,-140 l-26,34 l24,30 l-14,44', 0.45], ['M52,-120 l-14,40 l20,30', 0.6], ['M-60,-90 l24,24 l-14,40', 0.75]].map(([p, t]: any) => (k > t ? `<path d="${p}" fill="none" stroke="${O}" stroke-width="13" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>` : '')).join('');
const trick = (f: number, k: number) => Array.from({ length: Math.round(16 * k) }, (_, i) => { const q = ((f * (1.4 + rnd(i)) + i * 23) % 60) / 60; return `<circle cx="${(rnd(i) - 0.5) * 120 + q * 10}" cy="${-300 + rnd(i + 4) * 200 + q * q * 260}" r="${5 + rnd(i + 2) * 5}" fill="#e0b468" stroke="${O}" stroke-width="2"/>`; }).join('');
/** the false one with his cracks. dir 1 looks right. fall 0..1 = flat on his nose (towards dir) */
export const Fal: React.FC<any> = ({ f, x = 0, y = 150, k = 0, dir = 1, fall = 0, o = {}, children }) => <g transform={`translate(${x},${y}) rotate(${fall * 86 * dir})`}><ShB f={f} x={0} y={0} o={{ turn: 0.5 * dir, eyeX: 0.8 * dir, lhx: -66, lhy: -190, rhx: 66, rhy: -190, ...o }} />{k > 0 && <Raw x={(o.lean || 0) * 2} d={() => crk(k) + trick(f, k)} />}{children}</g>;
/** the bridge at night with lamps on both railings */
export const NB: React.FC<any> = ({ f, lamps = 0, hole, front, back, children }) => <OnB f={f} n={0.9} front={front} hole={hole} back={<>{back}{lamps > 0 && Array.from({ length: 16 }, (_, i) => <Chin key={i} f={f + i * 5} n={FOLK[(i * 5 + 2) % 14]} x={-1240 + i * 165} y={84} s={0.82} on={1} q={0} />)}</>}>{children}</OnB>;
const coat = (c: string) => D.cloth('M-20,-60 Q0,-76 20,-60 L64,-30 L58,150 H-58 L-64,-30 Z', c, 'M0,-56 V146');
/** the hook and the coats. k 0 on the floor .. 1 all back on the hook; hk = the hook is there */
export const Hook: React.FC<any> = ({ k = 1, hk = 1 }) => <><rect x={-200} y={-200} width={4000} height={4000} fill="#e8c090" /><L><Raw d={() => '<rect x="-3000" y="180" width="6000" height="3000" fill="#a86a4a"/><path d="M-3000,180 H3000" stroke="#1a1020" stroke-width="7"/>' + ['#2a3a9a', '#e0a030', '#c8465a', '#3a8aa0', '#7a5a9a'].map((c, i) => { const q = clamp(k * 2 - i * 0.22), e = 1 - (1 - q) * (1 - q); return D.T((i - 2) * lerp(124, 34, e), lerp(90 - (i % 2) * 24, -260 + Math.abs(i - 2) * 12, e) - Math.sin(e * 3.14) * 60, 1, coat(c), (i - 2) * lerp(35, 9, e)); }).join('')} /><g transform={`translate(0,${lerp(-500, 0, hk)})`}><Raw x={0} y={-340} d={() => D.line('M0,-30 V16 Q0,46 30,40 Q46,34 42,16', '#e0a030', 20) + D.cloth('M-34,-52 H34 V-22 H-34 Z', '#8a5a3a')} /></g></L></>;
export const ghostM = (o = 0.8) => `<g opacity="${o}">` + D.line('M-64,-60 C-66,30 -30,86 0,120 C30,86 66,30 64,-60', '#e8e4ff', 5) + D.line('M-40,-30 l28,8 M40,-30 l-28,8 M0,-20 V20', '#e8e4ff', 5) + '</g>';
/** a glass of tea: k cracks */
export const teaG = (k = 0) => `<path d="M-90,-150 L-66,110 Q0,130 66,110 L90,-150 Z" fill="#e8f4ff" opacity=".55" stroke="${O}" stroke-width="7"/><path d="M-80,-60 L-66,108 Q0,126 66,108 L80,-60 Z" fill="#b8562a" opacity=".9"/>` + (k > 0 ? D.line('M20,-150 l-24,60 l30,40 l-26,56 l18,60', '#ffffff', 9) + D.line('M-2,-90 l-40,26 M6,6 l-46,20', '#ffffff', 7) : '');
/** the blue coat, empty, on the ground */
export const heap = () => D.cloth('M-250,30 C-270,-30 -200,-70 -130,-62 C-90,-110 0,-104 40,-74 C110,-110 210,-70 250,20 Q0,70 -250,30 Z', '#2a2f7a', 'M-180,-20 Q-100,-50 -30,0 M40,-40 Q110,-50 170,6 M-60,20 Q0,-6 80,24') + `<path d="M-244,26 Q0,66 246,18" fill="none" stroke="#3ac8e0" stroke-width="7"/>`;
void mix;
