// The mask comes off: the mask from outside and inside, the horn on the floor, the stolen Gifts made of sand (first used in Episode 98).
import React from 'react';
import { clamp, lerp, ramp, rnd } from '../engine/core';
import { Glow, Raw } from './epkit';
import { HeartRoom, Lit } from './heartkit';
import { Team } from './deepkit';
import { EMO } from '../engine/acting';
import { Fz } from './beatkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020', SA = '#e0b468';
const MP = 'M0,-62 C24,-58 40,-42 41,-20 C42,8 30,40 0,76 C-30,40 -42,8 -41,-20 C-40,-42 -24,-58 0,-62 Z';
export const maskO = () => D.maskC();
/** the mask from the inside: smooth, two holes, and two pale stripes */
export const maskIn = () => `<g stroke-width="1">` + `<path d="${MP}" fill="#a87c50" stroke="${O}" stroke-width="4"/><path d="M0,-52 C20,-49 33,-37 34,-19 C35,6 25,33 0,63 C-25,33 -35,6 -34,-19 C-33,-37 -20,-49 0,-52 Z" fill="#c89a68"/><path d="M0,-52 C20,-49 33,-37 34,-19 L30,-16 C28,-34 16,-43 0,-45 C-16,-43 -28,-34 -30,-16 L-34,-19 C-33,-37 -20,-49 0,-52 Z" fill="#7a5432" opacity=".6"/>` + [-1, 1].map((q) => `<path d="M${q * 7},-10 Q${q * 17},-19 ${q * 28},-13 Q${q * 18},-4 ${q * 7},-10 Z" fill="#2a1830" stroke="${O}" stroke-width="2.4"/><path d="M${q * 14},-3 C${q * 13},14 ${q * 13},24 ${q * 9},46 L${q * 13},43 C${q * 18},24 ${q * 20},12 ${q * 21},-4 Z" fill="#f4e4c8" opacity=".95"/>`).join('') + '</g>';
export const knot = (k: number) => D.line(`M-60,0 C-30,-14 -14,-6 0,0 S30,14 60,0`, '#151034', 14) + (k < 1 ? D.T(0, 0, 1 - k * 0.3, D.cloth('M0,0 C-50,-60 -96,-30 -84,8 C-70,34 -30,22 0,0 Z', '#2c2a6a') + D.cloth('M0,0 C50,-60 96,-30 84,8 C70,34 30,22 0,0 Z', '#25235c') + `<circle r="17" fill="#3a3888" stroke="${O}" stroke-width="5"/>`, k * 20) : '') + D.line(`M0,4 C-16,40 ${-20 - k * 50},${70 + k * 40} ${-30 - k * 80},${100 + k * 50}`, '#25235c', 14) + D.line(`M0,4 C16,40 ${20 + k * 50},${70 + k * 40} ${34 + k * 80},${96 + k * 50}`, '#25235c', 14);
/** a wall of salt, w wide, k grown */
export const saltV = (k: number, w = 520) => k <= 0 ? '' : Array.from({ length: 9 }, (_, i) => { const x = (i - 4) * (w / 8), h = (560 + rnd(i * 3) * 260) * clamp(k * 1.5 - Math.abs(i - 4) * 0.1); return D.cloth(`M${x - 52},10 L${x - 34},${-h * 0.8} L${x + (rnd(i) - 0.5) * 40},${-h} L${x + 38},${-h * 0.76} L${x + 54},10 Z`, i % 2 ? '#f4f0fa' : '#dcd6ec', `M${x},${-h * 0.9} L${x - 6},-20`); }).join('') + [0, 1, 2, 3, 4, 5].map((i) => D.T((i - 2.5) * (w / 5.5), -90 - (i % 3) * 130 * k, k, D.cloth('M-24,14 L0,-60 L24,14 Z', '#ffffff'), (i % 2 ? 1 : -1) * 34)).join('');
/** the floor rolls up like a wave at q 0..1 going right from x0 to x1 */
export const roll = (q: number, x0: number, x1: number) => q <= 0 || q >= 1 ? '' : Array.from({ length: 9 }, (_, i) => { const x = lerp(x0, x1, q) - i * 62, h = 210 * Math.sin((i / 8) * 3.14) * Math.sin(q * 3.14); return D.T(x, 226 - h, 1, D.cloth('M-40,0 L-32,-34 L30,-38 L40,0 L30,34 L-32,30 Z', i % 2 ? '#8a5a68' : '#a06a70', 'M-20,-16 L14,-20'), i * 13); }).join('');
/** an arrow of sand flying left to right, tip at 0,0 */
export const arrowG = () => D.line('M-190,0 H-20', SA, 15) + D.cloth('M0,0 L-46,-24 L-34,0 L-46,24 Z', '#ecc684') + D.cloth('M-150,-4 L-180,-34 H-220 L-198,0 L-220,34 H-180 L-150,4 Z', '#c89850');
/** the blue coat, hanging by one sleeve. */
export const coatH = (f: number) => { const w = Math.sin(f / 22) * 8; return D.cloth(`M0,0 L34,-22 C70,20 90,70 100,110 C140,${200 + w} ${150 + w},340 ${156 + w},430 L${-6 + w},440 C6,330 14,220 26,130 C10,90 -6,40 0,0 Z`, '#25287a', `M80,110 C96,220 ${100 + w},320 ${104 + w},424 M50,130 C50,240 ${44 + w},330 ${40 + w},430`) + D.limb([98, 118], [140, 190], [142 + w, 262], 32, 30, 32, '#2e3290', 0) + `<path d="M26,130 C14,220 6,330 ${-6 + w},440" fill="none" stroke="#5cc4de" stroke-width="7"/>`; };
/** a hill of nothing, with two small hands: the mountain Gift */
export const mount = (f: number, k: number) => k <= 0 ? '' : `<g opacity="${0.92 * clamp(k * 2)}">` + D.cloth(`M-230,20 L-150,${-240 * k} L-110,${-230 * k} L-30,${-620 * k} L20,${-560 * k} L90,${-700 * k} L140,${-300 * k} L176,${-280 * k} L230,20 Z`, '#c89c5c', `M-30,${-610 * k} L-50,${-300 * k} L-20,-40 M90,${-690 * k} L70,${-360 * k} L110,-60`, '') + Array.from({ length: 12 }, (_, i) => `<circle cx="${-190 + i * 34}" cy="${-20 - ((f * 1.4 + i * 37) % 200) * k}" r="6" fill="#f0cc88" opacity=".8"/>`).join('') + '</g>';
/** hot floor */
export const hot = (f: number, k: number, x0: number, x1: number) => k <= 0 ? '' : `<g opacity="${k}"><path d="M${x0},160 H${x1} L${x1 + 120},330 H${x0 - 120} Z" fill="#ff7a30" opacity="${0.6 + Math.sin(f / 5) * 0.1}"/>` + Array.from({ length: 8 }, (_, i) => { const u = (f / 40 + i / 8) % 1; return `<path d="M${lerp(x0, x1, (i + 0.5) / 8)},${220 - u * 150} q18,-18 0,-38 q-18,-18 0,-38" fill="none" stroke="#ffd0a0" stroke-width="9" stroke-linecap="round" opacity="${Math.sin(u * 3.14)}"/>`; }).join('') + '</g>';
/** the room as it is now: grey heart, no folds, two of them and the girl. so/la/li = poses, or null */
export const EX = -1240, SY = 140;
export const R8: React.FC<any> = ({ f, hands = 1, g = 0.92, b = 0, sx = -820, lx = 120, ex = EX, so = {}, la = {}, li = {}, coat = 1, face = 1, mask = 0, rot = 0, sy = SY, horn = [-600, 236, 150], jar = 1, back, front, children, goS = 0, still = 0, thrown = 0, gy = 0, over }) => { const F = still || f; return <HeartRoom f={F} b={b} g={g} hands={hands} fold={0} wm={0.6} back={back} front={front}>
  {jar > 0 && <Raw x={-1100} y={214} s={0.62} d={() => jarX()} />}{li && <Lit f={F} x={ex} y={214} s={0.88} glow={0.15} look={0.8} lx={-70} ly={-80} rx={78} ry={-84} {...li} />}
  {horn && !thrown && <Raw x={horn[0]} y={horn[1]} s={0.72} r={horn[2]} d={() => D.T(-60, 0, 1, D.horn)} />}
  {so && <Fz k={gy}><g transform={`rotate(${rot} ${sx} ${sy})`}><Team f={F} go={goS} p={{ so: [sx, sy, { eyeX: -0.8, turn: -0.4, eyeY: 0.3, face, nc: coat ? 0 : 1, ...so }] }} />{!coat && <Raw x={sx + 72} y={sy - 268 + (so.kneel || 0) * 112} s={0.9} d={() => D.cloth('M-17,-15 L16,-17 L18,15 L-15,17 Z', '#c8a068', 'M-11,-9 L11,-10 M-9,10 L12,9')} />}</g></Fz>}{over}
  {la && <Team f={F} p={{ la: [lx, 176, { ...EMO.worried, open: 0, eyeX: -0.7, turn: -0.4, ...la }] }} />}{la && mask > 0 && <Raw x={lx + (la.lx0 ?? 0)} y={176 - 178} s={0.62} d={() => maskO()} />}{children}</HeartRoom>; };
const jarX = () => jarRef();
import { jarM } from './heartkit';
const jarRef = () => jarM(1);
void Glow; void ramp;
