// Down the heart-well: the team in one component, the five Champions made again, the sack of voices (first used in Episode 94).
import React from 'react';
import { clamp, lerp } from '../engine/core';
import { EMO, walk } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { Ld } from './yardL';
import { M } from './fam';
import { ZahG } from './loafkit';
import { Zah } from './grovekit';
import { NouA } from './lightkit';
import { TaxM } from './taxkit';
import { Ham } from './hammerkit';
import { CrownM } from './thronekit';
import { Wsp } from './whisperkit';
import { Blank, Gl } from './glasskit';
import { Or, Real } from './maskkit';
import { SalG } from './stairkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
const A = { lhx: -56, lhy: -190, rhx: 56, rhy: -190 }, K = { lhx: -56, lhy: -150, rhx: 56, rhy: -150 };
export const wkk = (f: number, d = 1, c = 1.4) => { const q: any = walk(f, { cps: c, dir: d }).pose; return q; };
/** the team. p = { so: [x, y, pose], ... } keys: re ra fo sa ma no la so za. go = walking direction or 0. All in front of the wall. */
export const Team: React.FC<any> = ({ f, p, go = 0, eye = 0.5 }) => { const c = { ...EMO.neutral, open: 0, eyeX: eye, turn: eye * 0.4 }, w = (i: number) => (go ? wkk(f + i * 8, go) : {}); const el: any = {
  re: (x: number, y: number, o: any) => <Tn f={f} n={29} x={x} y={y} s={0.92} o={{ ...c, ...A, ...w(1), ...o }} />,
  ra: (x: number, y: number, o: any) => <Tn f={f} n={30} x={x} y={y} s={0.94} o={{ ...c, ...A, ...w(2), ...o }} />,
  fo: (x: number, y: number, o: any) => <Or f={f} n={0} x={x} y={y} o={{ ...c, ...w(3), ...o }} />,
  sa: (x: number, y: number, o: any) => <SalG f={f} x={x} y={y} g={0} o={{ ...c, ...w(4), ...o }} />,
  ma: (x: number, y: number, o: any) => <M f={f} x={x} y={y} o={{ ...c, ...EMO.determined, open: 0, eyeX: eye, ...A, ...w(5), ...o }} />,
  no: (x: number, y: number, o: any) => <NouA f={f} x={x} y={y} lt={o.lt ?? 0.9} o={{ eyeX: eye, ...w(6), ...o }} />,
  la: (x: number, y: number, o: any) => <Ld f={f} x={x} y={y} o={{ ...c, ...K, ...w(7), ...o }} />,
  so: (x: number, y: number, o: any) => <Real f={f} x={x} y={y} o={{ eyeX: eye, turn: eye * 0.4, ...w(8), ...o }} />,
  za: (x: number, y: number, o: any) => <ZahG f={f} x={x} y={y} o={{ ...c, ...A, ...w(9), ...o }} /> };
  return <>{Object.keys(p).filter((k) => p[k]).map((k) => <g key={k}>{el[k](p[k][0], p[k][1], p[k][2] || {})}</g>)}</>; };
/** Zahra with the bow, drawn towards d (1 right, -1 left). gl = her glasses on. glass = the glass one */
export const ZaB: React.FC<any> = ({ f, x = 0, y = 130, d = 1, aim = 1, dr = 0.8, nock = true, gl = 1, glass = 0, o = {}, eyes = 0 }) => { const z = <g transform={`translate(${x},0) scale(${-d},1)`}><Zah f={f} x={0} y={y} aim={aim} dr={dr} nock={nock} eyes={eyes} o={{ ...EMO.determined, open: 0, eyeX: -0.6, turn: -0.3, ...o }} />{gl > 0 && <Raw x={0} y={y - 402} d={glassZ} />}</g>; return glass ? <Gl f={f} x={x} y={y} h={430} o={0.78}>{z}</Gl> : z; };
const glassZ = () => D.line('M-60,-6 L-30,0 M60,-6 L30,0 M-10,0 H10', '#8a5a30', 7) + [-1, 1].map((d) => `<circle cx="${d * 23}" cy="0" r="23" fill="#cfeefa" opacity=".5"/><circle cx="${d * 23}" cy="0" r="23" fill="none" stroke="${O}" stroke-width="10"/><circle cx="${d * 23}" cy="0" r="23" fill="none" stroke="#e0a030" stroke-width="5"/><path d="M${d * 23 - 10},-10 q6,-8 14,-6" stroke="#fff" stroke-width="4" fill="none"/>`).join('');
/** the glasses, broken in the middle. k 0 whole .. 1 two halves */
export const glassesB = (k = 0) => [-1, 1].map((d) => D.T(d * (72 + k * 40), k * (d > 0 ? 10 : 0), 1, `<circle r="60" fill="#dff2ff" fill-opacity=".8" stroke="${O}" stroke-width="22"/><circle r="60" fill="none" stroke="#d8a030" stroke-width="13"/><path d="M-26,24 L6,-26" stroke="#fff" stroke-width="10" stroke-linecap="round"/>` + (k > 0 ? `<path d="M-40,-20 L0,4 L-10,46 M0,4 L44,-14" stroke="#6a8aa8" stroke-width="5" fill="none"/>` : '') + D.line(`M${d * 60},0 L${d * 150},-20`, '#d8a030', 12) + D.line(`M${-d * 58},-6 L${-d * 78},-12`, '#d8a030', 12), k * d * 16)).join('');
/** the five of them. in a row, x step sp */
export const Five: React.FC<any> = ({ f, x = 0, y = 130, sp = 190, tax = 1, to = {}, th = 0, w = 0, dk = 0.72, only }) => { const on = (k: string) => !only || only.includes(k); return <><Glow x={x + sp * 2.4} y={y - 330} r={760} color="#8a7ad8" o={0.55 * dk} /><g style={{ filter: `brightness(${dk * 1.35})` }}>{on('h') && <Ham f={f} x={x + sp * 1.35} y={y + 10} s={0.56} look={-0.5} walk={w} dir={w > 0 ? 1 : -1} />}{on('c') && <CrownM f={f} x={x + sp * 3.7} y={y} s={0.62} walk={w} />}{on('w') && <Wsp f={f} x={x + sp * 2.35} y={y} s={0.8} dir={-1} bend={0.4} />}{on('g') && <Blank f={f} x={x + sp * 3} y={y + 6} s={0.9} look={-0.6} />}</g>{tax > 0 && on('t') && <g style={{ filter: `brightness(${Math.min(1, dk + 0.25)})` }}><TaxM f={f} x={x} y={y + 14} s={0.95} o={{ eyeX: -0.6, ...to }} hat={th} /></g>}</>; };
const VC = ['#ff9a3a', '#ffd84a', '#7ad86a', '#6ac8f0', '#e88ad0', '#f05a4a', '#c8a0f0'];
const sq = (i: number) => `<path d="M-40,0 q14,-26 28,0 t28,0 t28,0" fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M-40,0 q14,-26 28,0 t28,0 t28,0" fill="none" stroke="${VC[i % 7]}" stroke-width="11" stroke-linecap="round"/>`;
/** a sack of voices, wriggling. cut 0..1 = open */
export const sackV = (f: number, cut = 0) => { const w = (i: number) => Math.sin(f / 5 + i * 2) * 9; return D.cloth(`M-70,-130 C${-150 + w(0)},-60 ${-160 + w(1)},60 -90,100 Q0,${130 + w(2)} 90,100 C${160 + w(3)},60 ${150 + w(4)},-60 70,-130 Z`, '#6a6890', 'M-60,-90 Q-90,0 -60,70 M60,-90 Q90,0 60,70') + [0, 1, 2, 3, 4].map((i) => D.T(-46 + (i % 3) * 46 + w(i), -40 + i * 28, 0.62, sq(i), w(i + 3) * 3)).join('') + D.cloth('M-74,-130 C-60,-180 -30,-190 0,-176 C30,-190 60,-180 74,-130 Z', '#7a78a4') + (cut < 0.1 ? D.line('M-72,-130 H72', '#d8b070', 13) : ''); };
/** all the voices flying. q 0..1 from x0,y0 outwards; dx = which way they go */
export const voices = (f: number, q: number, x0 = 0, y0 = 0, dx = 1, n = 34) => q <= 0 ? '' : Array.from({ length: n }, (_, i) => { const p = clamp(q * 1.7 - i * 0.02), a = i * 2.4; if (p <= 0) return ''; return D.T(x0 + dx * p * (500 + (i % 7) * 170) + Math.cos(a) * p * 260, y0 + Math.sin(a) * p * 330 - Math.sin(p * 3.1) * 120, 0.7 + (i % 3) * 0.35, sq(i), Math.sin(f / 4 + i) * 30 + a * 20); }).join('');
/** no sound: everything a bit pale */
export const Hush: React.FC<any> = ({ k = 1, children }) => <g style={k > 0 ? { filter: `saturate(${1 - k * 0.42}) brightness(${1 - k * 0.05})` } : undefined}>{children}</g>;
export const mth = (f: number, i = 0) => 0.12 + Math.abs(Math.sin(f / 4.3 + i * 1.3)) * 0.55;
/** a hand, five fingers, k 0 open .. 5 = a fist */
export const hand5 = (k: number, skin = '#a8704c', cu = '#2f3a9a') => D.limb([0, 420], [0, 200], [0, 60], 120, 104, 84, skin, 0) + D.cloth('M-92,230 H92 L140,1900 H-140 Z', cu) + D.cloth('M-86,70 C-104,-10 -80,-70 0,-76 C80,-70 104,-10 86,70 Q0,110 -86,70 Z', skin, 'M-40,10 Q0,-10 46,14') + [-66, -24, 20, 62].map((x, i) => { const b = clamp(k - i); return D.limb([x, -50], [x * 1.1, lerp(-128, -92, b)], [x * lerp(1.2, 1, b), lerp(-205 - (i === 1 || i === 2 ? 22 : 0), -34, b)], 38, 35, 31, skin, 0); }).join('') + (() => { const b = clamp(k - 4); return D.limb([84, 40], [lerp(140, 90, b), lerp(10, 20, b)], [lerp(172, 0, b), lerp(-50, 6, b)], 40, 37, 32, skin, 0); })();
/** a carved landing under your feet: a big star, for looking down */
export const pinch = (f: number, x: number, y: number) => { const q = (f % 16) / 16; return [0, 1, 2, 3, 4].map((i) => { const a = i * 1.257 - 1.57; return `<path d="M${x + Math.cos(a) * (16 + q * 16)},${y + Math.sin(a) * (16 + q * 16)} l${Math.cos(a) * 18},${Math.sin(a) * 18}" stroke="#ffd84a" stroke-width="7" stroke-linecap="round" opacity="${1 - q * 0.6}"/>`; }).join(''); };
void Glow;
