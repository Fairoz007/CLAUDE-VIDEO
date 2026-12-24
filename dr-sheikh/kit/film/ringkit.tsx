// The ring of flour in the big square, the twins who call the fights, wind, storm, knitting (Episodes 42 to 49).
import React from 'react';
import { clamp, rnd } from '../engine/core';
import { EMO } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { Steps, chicken, flourRing } from './squarekit';
import { DAY } from './marketkit';
import { hatB } from './tourkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
/** the ring. who: 1 Reem talks, 2 Rami talks. twins at -780 and 780 */
export const RingS: React.FC<any> = ({ f, who = 0, crowd = 1, mood = DAY, twins = true, up = 0, reem = {}, rami = {}, back, children }) => <Steps f={f} mood={mood} crowd={crowd} up={up}><Raw y={60} d={() => flourRing(700)} />{back}{twins && <><Tn f={f} n={29} x={-780} y={100} o={{ ...EMO.happy, open: undefined, talk: who === 1 ? 1.2 : 0, eyeX: 0.4, turn: 0.15, lhx: -110, lhy: who === 1 ? -350 : -210, rhx: 80, rhy: -210, ...reem }} /><Tn f={f} n={30} x={780} y={100} o={{ ...EMO.happy, open: undefined, talk: who === 2 ? 1.2 : 0, eyeX: -0.4, turn: -0.15, rhx: 110, rhy: who === 2 ? -350 : -210, lhx: -80, lhy: -210, ...rami }} /></>}{children}</Steps>;
/** knitting in two hands. n = length of the scarf, wind 0..1 */
export const knit = (f: number, n = 1, wind = 0) => { const s = Math.sin(f / 3) * 8, L = 60 + n * 150; let o = ''; const k = 10; for (let i = k; i >= 1; i--) { const u = i / k, x = 6 - wind * L * u * 1.0 + Math.sin(f / 5 + i) * 10 * wind, y = L * u * (1 - wind) + Math.sin(f / 4 + i * 0.8) * 14 * wind; o += D.T(x, y, 1, `<rect x="-30" y="${-L / k * 0.62}" width="60" height="${L / k * 1.3}" rx="6" fill="${i % 2 ? '#e0486a' : '#f0c040'}" stroke="${O}" stroke-width="5"/>`, wind * 90); } return o + D.line(`M${-50 - s},-34 L40,10`, '#e8d8b8', 9) + D.line(`M${50 + s},-34 L-40,10`, '#e8d8b8', 9); };
export const windL = (f: number, x0 = -900, x1 = 900, y = -230, n = 14, dir = 1) => `<g fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85">` + Array.from({ length: n }, (_, i) => { const u = (f / 16 + rnd(i)) % 1, w = x1 - x0, x = dir > 0 ? x0 + u * w : x1 - u * w, Y = y - 170 + (i * 53) % 420; return `<path d="M${x},${Y} q${60 * dir},-34 ${130 * dir},0 t${130 * dir},0 ${i % 3 ? '' : `q${50 * dir},10 ${50 * dir},-30 q0,-26 ${-34 * dir},-22`}"/>`; }).join('') + '</g>';
export const fly = (f: number, n = 9, y = -260) => Array.from({ length: n }, (_, i) => { const u = (f / 46 + rnd(i + 3)) % 1; return D.T(-1200 + u * 2500, y - 220 + (i * 97) % 460 - Math.sin(u * 3) * 120, 0.6, i % 3 === 0 ? hatB(['#c9502e', '#2a8a8a', '#7a56a8'][i % 3 + (i % 2)]) : i % 3 === 1 ? D.cloth('M-60,-30 L70,-14 L-60,34 Z', '#f0b030') : D.cloth('M-30,-18 H30 V18 H-30 Z', '#fff4e2', 'M-18,0 H16'), f * 8 + i * 40); }).join('');
/** black rain over the ring. k 0..1 */
export const Black: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => k <= 0 ? null : <g opacity={k}><rect x={-4500} y={-3000} width={9000} height={6000} fill="#1c1a3a" opacity={0.72} /><Raw d={() => [-1000, -560, -100, 380, 860].map((x, i) => D.T(x + Math.sin(f / 26 + i) * 24, -620 + (i % 2) * 50, 1.6, D.cloth('M-180,40 C-230,-10 -190,-70 -130,-66 C-110,-130 -20,-130 10,-90 C60,-130 150,-110 150,-50 C210,-40 210,30 160,40 Z', '#3a3a66'))).join('') + Array.from({ length: 80 }, (_, i) => { const u = (f / 12 + rnd(i)) % 1, x = -1300 + rnd(i + 4) * 2600; return `<path d="M${x - u * 60},${-560 + u * 800} l-12,56" stroke="#7a86c0" stroke-width="7" stroke-linecap="round"/>`; }).join('') + (f % 54 < 6 ? `<path d="M${-300 + (f % 3) * 260},-560 l-70,190 l80,-14 l-70,200" stroke="#ffe84a" stroke-width="22" fill="none" stroke-linejoin="round"/>` : '')} /><Glow x={0} y={-300} r={900} color="#fff" o={f % 54 < 4 ? 0.6 : 0} /></g>;
export const corkS = () => D.cloth('M-17,-14 H17 L20,14 H-20 Z', '#c08a50');
export const benchL = (w = 260) => D.cloth(`M${-w},-120 H${w} V-90 H${-w} Z`, '#a8602e') + D.line(`M${-w + 40},-90 V0 M${w - 40},-90 V0`, '#8a4a24', 20);
export const lunch = () => `<ellipse cy="0" rx="90" ry="20" fill="#f4f6ff" stroke="${O}" stroke-width="6"/>` + D.T(0, -40, 1.3, chicken());
export const ballF = (k = 1) => `<ellipse rx="26" ry="20" cx="26" cy="22" fill="#fff" opacity="${0.8 * k}"/>` + [[14, 0, 9], [36, -8, 11], [22, -24, 8], [40, 26, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.8 * k}"/>`).join('');
void clamp;
