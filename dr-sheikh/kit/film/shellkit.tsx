// The red dust, the ring of dry shells, eight people back to back, and a brick shoe.
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { L } from '../engine/stage';
import { Glow, Raw } from './epkit';
import { Cap, La, Sh } from './actkit';
import { Fa } from './ironkit';
import { Zah } from './grovekit';
import { Cam } from './camelkit';
import { Reem, Rami } from './squarekit';
import { NRED } from './passkit';
import { moonD } from './footkit';
import { Val, mp } from './potkit';
// @ts-ignore
import * as D from './lhdesign';
/** one dry shell, about 80 wide */
export const shell = (c = '#f4e6cc') => D.cloth('M0,30 C-16,28 -46,4 -42,-20 C-34,-40 -14,-44 0,-44 C14,-44 34,-40 42,-20 C46,4 16,28 0,30 Z', c, 'M0,24 L-28,-30 M0,24 L-10,-40 M0,24 L10,-40 M0,24 L28,-30', '');
export const broken = () => D.T(-22, 4, 0.8, D.cloth('M0,30 C-16,28 -46,4 -42,-20 L-14,-10 L-20,6 Z', '#f4e6cc', ''), -14) + D.T(24, 6, 0.8, D.cloth('M0,30 C16,28 46,4 42,-20 L16,-14 L20,6 Z', '#f4e6cc', ''), 18) + D.T(0, -6, 0.7, D.cloth('M-14,10 L0,-30 L16,8 Z', '#ead8b8', ''));
/** red dust everywhere. k = how thick the near dust is */
export const DustW: React.FC<any> = ({ f, k = 0.4, children, front }) => { const pf = (n: number, y0: number, r: number, sp: number, o: number, c: string, s: number) => Array.from({ length: n }, (_, i) => { const w = 3000, x = ((rnd(i + s) * w + f * sp * (0.7 + rnd(i + s + 5) * 0.6)) % w) - w / 2; return <Glow key={i} x={x} y={y0 + rnd(i + s + 9) * 560} r={r * (0.7 + rnd(i + s + 3) * 0.6)} color={c} o={o} />; }); return <><rect x={-200} y={-200} width={3000} height={3000} fill="#c9734c" /><L><rect x={-4000} y={40} width={8000} height={3000} fill="#b05e40" /><Raw o={0.28} d={() => Array.from({ length: 11 }, (_, i) => `<g transform="translate(${-1500 + i * 300},${-900 + (i % 3) * 90}) rotate(${Math.sin(f / 24) * 5})">${mp(60, 0.8, i)}</g>`).join('')} />{pf(9, -620, 520, 3, 0.55, '#e8a47a', 1)}{children}{pf(7, -320, 420, 6, k, '#e09468', 40)}<Raw o={0.5} d={() => Array.from({ length: 40 }, (_, i) => { const x = ((rnd(i) * 2400 + f * (9 + rnd(i + 3) * 8)) % 2400) - 1200; return `<circle cx="${x}" cy="${-560 + rnd(i + 7) * 800 + Math.sin(f / 9 + i) * 12}" r="${3 + rnd(i + 2) * 5}" fill="#ffd8a8"/>`; }).join('')} />{front}</L></>; };
/** a puff that hides somebody for a moment */
export const Puff: React.FC<any> = ({ f, at, x, y = -200, r = 520 }) => { const u = (f - at) / 22; return u < -1 || u > 1 ? null : <>{[0, 1, 2, 3].map((i) => <Glow key={i} x={x + (i - 1.5) * r * 0.4 + u * 60} y={y + (i % 2) * 110} r={r} color="#eaa67c" o={1 - Math.abs(u)} />)}</>; };
/** ring of shells round 0,130; hid = sand blown over; br = [[index, frame]] broken ones */
export const RN = 38, ringP = (i: number, rx = 760, ry = 120): [number, number] => { const q = (i / RN) * 6.283; return [Math.cos(q) * (rx + (i % 3) * 34), 130 + Math.sin(q) * (ry + (i % 3) * 10)]; };
export const Ring8: React.FC<any> = ({ f, n = RN, hid = 0, back = true, front = true, br = [], rx, ry }) => <Raw d={() => Array.from({ length: Math.floor(n) }, (_, i) => { const [x, y] = ringP(i, rx, ry), bk = y < 130; if (bk ? !back : !front) return ''; const b = br.find((q: any) => q[0] === i && f >= q[1]); return `<g opacity="${b ? 1 : 1 - hid * 0.72}">${D.T(x, y, bk ? 0.36 : 0.5, b ? broken() : shell(), (i * 47) % 60 - 30)}</g>`; }).join('')} />;
/** the bottom of the valley at night, or in the evening */
export const Bed: React.FC<any> = ({ f, night = 1, children, moon = true, k = 1 }) => <Val f={f} mood={night > 0.5 ? NRED : undefined} rope={0} k={k}><rect x={-6000} y={-6000} width={12000} height={12000} fill="#17124a" opacity={0.5 * night} />{night > 0.5 && moon && <><Glow x={90} y={-1010} r={420} color="#cfe0ff" o={0.55} /><Raw x={90} y={-1010} s={1.3} d={moonD} /></>}{children}</Val>;
/** eight, back to back. p = poses by name, sk = names to leave out */
export const Eight: React.FC<any> = ({ f, p = {}, sk = '', only = '' }) => { const has = (n: string) => !sk.includes(n) && (!only || only.includes(n)), kn = { kneel: 1, open: 0, lhx: -50, lhy: -120, rhx: 50, rhy: -120 }; return <>{has('cam') && <Cam f={f} x={40} y={70} s={0.9} sit={1} cross={0.6} {...(p.camP || {})} o={p.cam || {}} />}{has('zah') && <Zah f={f} x={-330} y={88} bow={false} o={{ ...kn, ...(p.zah || {}) }} />}{has('rami') && <Rami f={f} x={400} y={88} o={{ ...kn, ...(p.rami || {}) }} />}{has('reem') && <Reem f={f} x={-520} y={135} o={{ ...kn, ...(p.reem || {}) }} />}{has('cap') && <Cap f={f} x={-270} y={140} shield={false} o={{ ...kn, ...(p.cap || {}) }} />}{has('fa') && <Fa f={f} x={530} y={135} hot={0.15} o={{ ...kn, ...(p.fa || {}) }} />}{has('she') && <Sh f={f} x={250} y={140} o={{ ...kn, ...(p.she || {}) }} />}{has('la') && <La f={f} x={0} y={150} o={{ hipY: 100, lfx: -50, rfx: 50, lhx: -50, lhy: -90, rhx: 50, rhy: -90, ...(p.la || {}) }} />}</>; };
/** a brick shoe */
export const brickShoe = (g = 1) => D.cloth('M-110,0 V-90 H20 C40,-60 130,-60 150,0 Z', '#c8602e', '') + `<path d="M-106,-60 H30 M-108,-30 H128 M-60,-90 V-60 M0,-90 V-60 M-84,-60 V-30 M-24,-60 V-30 M40,-56 V-30 M-50,-30 V0 M10,-30 V0 M76,-30 V0" stroke="#ffd8a0" stroke-width="6" opacity="${0.8 * g}"/>`;
/** the old black pot */
export const OldPot: React.FC<any> = ({ x, y, s = 1, open = 0, r = 0 }) => <Raw x={x} y={y} s={s} r={r} d={() => D.cloth('M-34,-92 C-84,-74 -80,-6 -40,0 H40 C80,-6 84,-74 34,-92 Z', '#3a3038', 'M-60,-56 Q0,-40 60,-56', 'M-52,-70 Q-64,-40 -44,-14') + (open ? '<ellipse cx="0" cy="-92" rx="34" ry="9" fill="#0a0810"/>' : '') + '<path d="M22,-88 L10,-62 L26,-44 L12,-20" stroke="#0a0810" stroke-width="5" fill="none"/>' + D.T(open * 34, -open * 40, 1, D.cloth('M-42,-92 Q0,-80 42,-92 L36,-108 Q0,-118 -36,-108 Z', '#2a2230', ''), open * 26) + D.line('M-64,-66 Q0,-46 64,-66 M-62,-58 Q0,-38 62,-58', '#4aa0e0', 6) + D.line('M-10,-52 q-16,18 -10,34 M-6,-52 q14,18 6,36', '#4aa0e0', 5)} />;
/** an open palm from below, and a closed one */
export const palmU = (k = 0) => (k < 0.5 ? D.cloth('M-150,60 C-190,0 -130,-30 -90,-20 L90,-20 C140,-30 190,0 150,60 C120,120 -120,120 -150,60 Z', '#8e5b3c', '') + [0, 1, 2, 3].map((i) => D.limb([110 - i * 10, 10 + i * 22], [170, -10 + i * 22], [226 - i * 10, -26 + i * 24], 21, 19, 14, '#8e5b3c', 0)).join('') + D.limb([-110, 10], [-160, -40], [-150, -90], 23, 20, 15, '#8e5b3c', 0) : D.cloth('M-120,70 C-160,10 -130,-70 -60,-84 C0,-96 90,-90 120,-40 C140,10 120,80 60,100 C0,114 -90,110 -120,70 Z', '#8e5b3c', '') + [0, 1, 2, 3].map((i) => D.limb([-66 + i * 46, -70], [-70 + i * 48, -20], [-58 + i * 44, 24], 25, 24, 20, '#8e5b3c', 0)).join(''));
export const sm = { smile: 1, browUp: 7 };
export const rise = (f: number, a: number, b: number) => { const u = clamp((f - a) / Math.max(1, b - a)); return u * u * (3 - 2 * u); };
export const mixN = lerp;
