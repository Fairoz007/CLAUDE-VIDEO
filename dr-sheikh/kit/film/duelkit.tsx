// The long fight under two moons: water splashes, falling, the ring of the heartbeat (first used in Episode 67).
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { EMO } from '../engine/acting';
import { Raw } from './epkit';
import { Ld } from './yardL';
import { Zah } from './grovekit';
import { bagG } from './youngkit';
import { Dok } from './mapkit';
import { Lake, Msp } from './lakekit';
import { PINKN, moonL, moonR } from './standoff';
// @ts-ignore
import * as D from './lhdesign';
export const SIT: any = { sit: 1, hipY: 130, lfx: -10, rfx: 10, lfy: 0, rfy: 0, lhx: -72, lhy: -150, rhx: 76, rhy: -150 };
export const FIST: any = { lhx: -50, lhy: -315, rhx: 56, rhy: -325 };
/** water flying up; t = frames since the fall */
export const spl = (t: number, k = 1) => t < 0 || t > 26 ? '' : Array.from({ length: 22 }, (_, i) => { const q = t / 26, vx = (rnd(i) - 0.5) * 520 * k, vy = (160 + rnd(i + 5) * 300) * k; return `<path transform="translate(${vx * q},${-vy * 4 * q * (1 - q)}) scale(${1.1 - q * 0.7})" d="M0,-16 q-12,20 0,28 q12,-8 0,-28 Z" fill="#fff" stroke="#8a68b0" stroke-width="3"/>`; }).join('') + `<ellipse rx="${80 + t * 14 * k}" ry="${14 + t * 2.6 * k}" fill="none" stroke="#fff" stroke-width="${8 * (1 - t / 26) + 1}"/>`;
/** the ring of one heartbeat, running out over the lake; u 0..1 */
export const hring = (u: number, c = '#8ff0ff') => u <= 0 || u >= 1 ? '' : [0, 0.05].map((d, i) => { const q = Math.max(0, u - d); return `<ellipse rx="${70 + q * 2300}" ry="${12 + q * 400}" fill="none" stroke="${i ? '#fff' : c}" stroke-width="${(i ? 5 : 15) * (1 - u * 0.6)}" opacity="${1 - u * u}"/>`; }).join('');
/** the last ring for the beat times bs (frames), each lasting d frames */
export const rings = (f: number, bs: number[], d = 40) => bs.map((b) => hring((f - b) / d)).join('');
/** how bright the beat is just now, 0..1 */
export const glowB = (f: number, bs: number[], d = 40) => bs.reduce((m, b) => (f >= b && f < b + d ? Math.max(m, 1 - (f - b) / d) : m), 0);
/** the night lake with everybody. l/s = poses; lr = Layan rotated, lup = lifted; gs = ghosts of the fast doctor [[x,y,o]..]; w = the ones who watch */
export const Duel: React.FC<any> = ({ f, lx = -200, ly = 150, lr = 0, lup = 0, l = {}, sx = 220, sy = 110, s = {}, gs = [], sr = 0, m = {}, z = {}, mz = 1, msit = 1, back, mid, front, dark = 0, lfront = 1, bagx = 470, noL, noS, mir = 0.24, mood = PINKN, moon = 1 }) => { const La = !noL && <Ld f={f} x={lx} y={ly} r={lr} up={lup} g={0} o={{ ...EMO.determined, browIn: 6, smile: -0.3, open: 0, eyeX: 0.6, turn: 0.3, ...FIST, ...l }} />; const Sk = !noS && <g transform={`translate(${sx},${sy}) rotate(${sr})`}><Dok f={f} x={0} y={0} bag={0} o={{ open: 0, eyeX: -0.6, turn: -0.2, lhx: -70, lhy: -230, rhx: 50, rhy: -240, ...s }} /></g>; return <Lake f={f} mood={mood} mir={mir} back={<>{moon ? <Raw d={() => moonL() + moonR(f)} /> : null}{back}</>}>
  {mz > 0 && <><Raw x={-760} y={104} d={() => D.cloth('M-110,20 L-96,-70 L-20,-94 L70,-84 L116,-30 L104,22 Z', '#d8a0cc', 'M-50,-50 L0,-30 L40,-56')} /><Msp f={f} x={-760} y={96} o={{ eyeX: 0.7, kneel: msit * 0.45, ...m }} /><Raw x={800} y={86} d={() => D.cloth('M-120,20 L-100,-60 L-20,-84 L80,-70 L120,-20 L104,22 Z', '#d8a0cc', 'M-50,-40 L0,-20 L40,-46')} /><Zah f={f} x={800} y={84} bow={false} o={{ open: 0, eyeX: -0.7, kneel: 0.45, lhx: -60, lhy: -190, rhx: 60, rhy: -190, ...z }} /></>}
  <Raw x={bagx} y={112} d={() => bagG(1)} />
  {dark > 0 && <rect x={-6000} y={-4000} width={12000} height={8000} fill="#120a34" opacity={dark} />}
  {mid}
  {gs.map(([x, y, o]: any, i: number) => <g key={i} opacity={o}><Dok f={f} x={x} y={y} bag={0} o={{ open: 0, lhx: -110, lhy: -270, rhx: 90, rhy: -270, lean: 10 }} /></g>)}
  {lfront ? <>{Sk}{La}</> : <>{La}{Sk}</>}{front}</Lake>; };
/** a wall of water behind somebody who runs, going to the left of 0,0 */
export const wing = (k = 1, f = 0) => `<path d="M0,20 C${-60 * k},${-40 * k} ${-160 * k},${-300 * k} ${-420 * k},${-360 * k + Math.sin(f / 3) * 20} C${-330 * k},${-260 * k} ${-380 * k},${-180 * k} ${-520 * k},${-150 * k} C${-400 * k},${-90 * k} ${-420 * k},${-20 * k} ${-560 * k},20 Z" fill="#e8d4f8" stroke="#1a1020" stroke-width="5" opacity=".9"/><path d="M-60,14 C${-140 * k},${-40 * k} ${-220 * k},${-190 * k} ${-330 * k},${-250 * k}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`;
/** the small heap of sand on the shore. fist 0..1 */
export const heapE = (f: number, fist = 0) => D.cloth(`M-130,6 C-90,-20 -60,-${110 + Math.sin(f / 9) * 6} 0,-124 C60,-${110 + Math.sin(f / 9) * 6} 96,-20 134,6 Q0,20 -130,6 Z`, '#e0b468', 'M-50,-34 Q0,-52 44,-30') + '<ellipse cx="-22" cy="-72" rx="9" ry="13" fill="#4a2a30"/><ellipse cx="22" cy="-72" rx="9" ry="13" fill="#4a2a30"/>' + (fist > 0 ? [-1, 1].map((q) => D.limb([q * 70, -34], [q * 104, -50 - fist * 20], [q * 86, -60 - fist * 66], 16, 14, 13, '#e0b468', 0) + `<circle cx="${q * 86}" cy="${-66 - fist * 70}" r="21" fill="#e8c07a" stroke="#1a1020" stroke-width="5"/>`).join('') : '');
void clamp; void lerp;
