// The way back up: grey prints that run over the floor, the small crown, a night sky as big as a plate, string and arrow, and the square at night with one lamp (first used in Episode 99).
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { EMO } from '../engine/acting';
import { L } from '../engine/stage';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { MOONY } from './roofkit';
import { SkyC, SqW } from './stairkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
/** one small grey hand print with four fingers, running */
export const prn = (c = '#5a5672') => `<ellipse rx="26" ry="22" fill="${c}"/>` + [-20, -7, 7, 20].map((x, i) => `<rect x="${x - 6}" y="${-52 - (i === 1 || i === 2 ? 8 : 0)}" width="12" height="42" rx="6" fill="${c}"/>`).join('') + `<rect x="24" y="-22" width="12" height="32" rx="6" fill="${c}" transform="rotate(50 28 -8)"/>`;
/** n prints running from the heart (x0,y0) down to the floor and over to x1. q 0..1 */
export const prints = (f: number, q: number, x1 = -980, n = 16) => q <= 0 || q >= 1 ? '' : Array.from({ length: n }, (_, i) => { const u = clamp(q * 2.1 - (i / n) * 1.1); if (u <= 0 || u >= 1) return ''; const a = clamp(u / 0.35), b = clamp((u - 0.35) / 0.65), sx = 120 + rnd(i) * 420, sy = -720 + rnd(i + 4) * 520; const x = b > 0 ? lerp(sx - 40, x1, b) : lerp(sx, sx - 40, a), y = b > 0 ? 196 + (i % 4) * 14 : lerp(sy, 196 + (i % 4) * 14, a * a); return D.T(x, y - (b > 0 ? Math.abs(Math.sin(f / 3 + i)) * 12 : 0), [1, b > 0 ? 0.6 : 1], prn(), b > 0 ? -90 : 180 + Math.sin(f / 3 + i) * 12); }).join('');
/** the Crown, small enough for an arm */
export const crownS = (f: number) => D.cloth('M-70,30 L-84,-50 L-42,-14 L0,-76 L42,-14 L84,-50 L70,30 Q0,50 -70,30 Z', '#8a80a8', 'M-60,8 Q0,28 60,8') + [-1, 1].map((q) => `<ellipse cx="${q * 22}" cy="2" rx="8" ry="${(f % 80) < 4 ? 2 : 11}" fill="#ffe08a" stroke="${O}" stroke-width="3"/>`).join('') + `<path d="M-12,26 q12,-8 24,0" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`;
export const lampS = (f: number, k = 1) => `<g transform="rotate(${Math.sin(f / 16) * 9})"><path d="M0,-46 V-10" stroke="${O}" stroke-width="5"/>` + (k > 0 ? `<circle cy="24" r="${70 + Math.sin(f / 6) * 5}" fill="#ffc83c" opacity="${0.28 * k}"/>` : '') + D.cloth('M-20,-10 H20 L28,34 Q0,60 -28,34 Z', '#c98a2a') + `<ellipse cy="22" rx="13" ry="17" fill="${k > 0.3 ? '#fff0b0' : '#4a4258'}"/></g>`;
/** the sky far up there, night, one lamp */
export const SkyN: React.FC<any> = ({ f, s = 1, arr = -1 }) => <><SkyC f={f} s={s} /><L><Raw s={s} d={() => `<circle r="150" fill="#25306e" stroke="${O}" stroke-width="7"/>` + [[-70, -60], [60, -90], [90, 30], [-100, 40], [-20, 96]].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#fff"/>`).join('') + '<path d="M-148,-24 Q0,8 148,-24" stroke="#1a1020" stroke-width="4" fill="none"/>' + D.T(0, 18, 0.62, lampS(f))} />{arr >= 0 && <Raw s={s} d={() => { const u = 1 - Math.pow(1 - clamp(arr), 1.6), X = lerp(700, 120, u), Y = lerp(1200, 90, u), z = lerp(3.4, 0.35, u); return `<path d="M760,1500 Q${lerp(720, 420, u)},${lerp(1300, 760, u)} ${X + 30 * z},${Y + 60 * z}" fill="none" stroke="#1a1020" stroke-width="${lerp(17, 8, u)}"/><path d="M760,1500 Q${lerp(720, 420, u)},${lerp(1300, 760, u)} ${X + 30 * z},${Y + 60 * z}" fill="none" stroke="#f0d8a8" stroke-width="${lerp(9, 4, u)}"/>` + D.T(X, Y, z, D.line('M0,0 V90', '#c89a5a', 9) + D.cloth('M0,-14 L16,22 L0,12 L-16,22 Z', '#dfe6f2') + D.cloth('M-3,60 L-22,84 V112 L0,90 L22,112 V84 L3,60 Z', '#3fae5a'), lerp(-30, -14, u)); }} />}</L></>;
/** many people at night behind and beside the well. look -1..1, o extra pose */
export const FOLK = [12, 7, 14, 28, 31, 6, 3, 10, 5, 0 + 4, 13, 8, 9, 16, 1];
export const Folk: React.FC<any> = ({ f, rows = 2, x0 = -1500, dx = 178, n = 18, y = 96, look, o = {}, skip }) => <>{Array.from({ length: rows }, (_, r) => Array.from({ length: n }, (_, i) => { const x = x0 + i * dx + (r % 2) * dx * 0.5; if (skip && skip(x, r)) return null; const k = FOLK[(i * 4 + r * 7) % FOLK.length]; return <Tn key={`${r}_${i}`} f={f + i * 17} n={k} x={x} y={y - (rows - 1 - r) * 40} s={0.86 + r * 0.05} o={{ ...EMO.worried, open: 0, lhx: -56, lhy: -190, rhx: 56, rhy: -190, eyeX: look ?? clamp(-x / 500, -0.8, 0.8), ...(typeof o === 'function' ? o(i, r, x) : o) }} />; }))}</>;
/** the square with the well at night. lamp = the last lamp 0..1 */
export const SqN: React.FC<any> = ({ f, lamp = 1, folk = 1, back, children, front, fo = {} }) => <SqW f={f} mood={MOONY} dim={0.22} back={<>{lamp !== undefined && <><Raw y={-640} d={() => D.line('M-3000,-90 Q0,30 3000,-90', '#2a2050', 7)} /><Glow x={0} y={-590} r={520 * lamp} color="#ffc850" o={0.55 * lamp} /><Raw y={-588} s={1.25} d={() => lampS(f, lamp)} /></>}{folk > 0 && <Folk f={f} {...fo} />}{back}</>} front={front}>{children}</SqW>;
/** a wooden post with an arrow in it, string hanging down */
export const postA = (f: number, k: number, tw = 0) => D.cloth('M-34,20 L-28,-420 H28 L34,20 Z', '#8a5a3a', 'M-10,-400 V10 M12,-300 V-40') + (k > 0 ? D.T(-26, -300, 1, D.line('M-150,46 L-10,4', '#c89a5a', 11) + D.cloth('M-126,30 L-168,30 L-190,58 L-150,60 Z', '#3fae5a') + D.line(`M-140,44 C-160,${150 + tw} -190,${240 - tw} -200,420`, '#f0d8a8', 8)) : '');
void lerp;
