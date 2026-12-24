// The Crown's rule: the kneeling hall, Salim's broom as a fighting stick, the stairs, the tidy night street (first used in Episode 70).
import React from 'react';
import { clamp, lerp, ramp } from '../engine/core';
import { EMO } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { Ld } from './yardL';
import { SandS } from './ironkit';
import { Guard } from './yardkit';
import { CrownM, HallB, Ho, broom, feath } from './thronekit';
// @ts-ignore
import * as D from './lhdesign';
export const HK: any = { ...EMO.worried, open: 0, smile: -0.4, kneel: 0.8, eyeY: 0.5, lhx: -70, lhy: -190, rhx: 70, rhy: -190 };
const LEFT = [[-400, 10, 1, 0], [-620, 7, 1, 1], [-850, 12, 1, 2], [-1080, 3, 1, 3], [-1300, 14, 1, 4]], RIGHT = [[520, 6, 2, 0], [740, 5, 0, 1], [960, 9, 0, 2], [1180, 8, 0, 3], [1400, 31, 0, 0]];
/** the hall under the Crown. o = {'10': {…}} extra pose per person number; nohat: list of people whose hat is off */
export const KHall: React.FC<any> = ({ f, n = 0.8, o = {}, crown = true, arm = 0, head = 0, up = 0, nohat = [], back, sol = true, fr = 0, soft = 14, skip = [], children }) => <HallB f={f} n={n} th={0} lamp={0} back={<>{sol && [-1080, -910, -740, 740, 910, 1080].map((x, i) => <SandS key={i} c="#b88a5c" f={f} n={i} x={x} y={24} s={0.98} dir={x < 0 ? 1 : -1} />)}{back}</>}>{crown && <><CrownM f={f} x={0} y={20 - up * 30} s={1 + up * 0.03} sit={1} arm={arm} head={head} /><Glow x={0} y={-330} r={420} color="#8a6ae0" o={0.25} /></>}{[...LEFT, ...RIGHT].filter(([, q]) => !skip.includes(q)).map(([x, q, h, k], i) => <Ho key={i} f={f} n={q} x={x} y={150 + (i % 2) * 40} h={nohat.includes(q) ? 2 : h} k={k} up={0} o={{ ...HK, eyeX: x < 0 ? 0.5 : -0.5, lean: Math.sin(f / 21 + i) * 2, ...(o[q] || {}) }} />)}<Raw d={() => feath(f, soft)} />{children}{fr && null}</HallB>;
/** Layan on her knees */
export const LK: React.FC<any> = ({ f, x = 0, y = 158, o = {}, k = 1 }) => <Ld f={f} x={x} y={y} g={0} o={{ ...EMO.determined, open: 0, browIn: 6, smile: -0.4, kneel: 0.8 * k, sit: 1, hipY: 130 * k, lfx: -10, rfx: 10, lhx: -92, lhy: -190, rhx: 92, rhy: -190, ...o }} />;
/** the doorway of the hall, seen from inside, with Layan kneeling in it */
export const DoorL: React.FC<any> = ({ f, o = {}, k = 1, children }) => <HallB f={f} n={0.75} dais={0} th={0} lamp={0} back={<Raw y={20} d={() => D.cloth('M-300,0 V-640 Q0,-860 300,-640 V0 Z', '#6a4030') + D.cloth('M-260,0 V-630 Q0,-820 260,-630 V0 Z', '#c87a58')} />}><LK f={f} o={o} k={k} /><Raw d={() => feath(f, 8)} />{children}</HallB>;
/** the broom held as a fighting stick; (x,y) = the middle */
export const Staff: React.FC<any> = ({ x, y, r = 80, s = 1 }) => <Raw x={x} y={y} r={r} s={s} d={() => D.T(0, 200, 1, broom())} />;
export const stairsH = (n = 0) => { const c = n > 0.5; return D.cloth('M-1500,150 V-420 H-560 V150 Z', c ? '#4a4080' : '#d8a878') + Array.from({ length: 9 }, (_, i) => D.cloth(`M${-560 + i * 90},150 V${-420 + i * 62} H${-470 + i * 90} V150 Z`, c ? (i % 2 ? '#6a60a8' : '#5a5098') : (i % 2 ? '#f0cc9c' : '#e4bc88'))).join(''); };
/** the y of the stairs at x */
export const stY = (x: number) => (x < -560 ? -420 : x > 250 ? 130 : -420 + Math.floor((x + 560) / 90) * 62);
/** the edge above nothing: floor right of x = -250 */
export const ledge = () => D.cloth('M-250,120 H3000 V1600 H-250 Z', '#5a5098', 'M-250,180 H3000') + D.cloth('M-280,96 H3000 V140 H-280 Z', '#7a70b8') + D.cloth('M60,96 L-40,96 L260,900 H380 Z', '#b83040');
export const GUN = (q = 1): any => ({ ...EMO.worried, open: 0.15, smile: -0.6, tear: 1, browUp: 8, eyeX: q });
/** a guard who does not want to; hit = stick swing */
export const Gd: React.FC<any> = ({ f, n, x, y = 110, d = -1, o = {}, sw = 1, k = 0, r = 0, st }) => <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><Guard f={f} n={n} x={x} y={y} st={st === undefined ? d * (40 + Math.sin(f / 5 + n * 2) * 26 * sw) : st} o={{ ...GUN(d * 0.8), turn: d * 0.3, rhx: d * 70, rhy: -290 + Math.sin(f / 5 + n * 2) * 34 * sw, lhx: -d * 60, lhy: -200, kneel: k, lean: d * 5 * sw, ...o }} /></g>;
/** house fronts at night with people kneeling in front of their doors */
export const Row: React.FC<any> = ({ f, x0 = -900, n = 8, gap = 460, y = 40 }) => <>{Array.from({ length: n }, (_, i) => { const x = x0 + i * gap, c = ['#4a4890', '#5a4a88', '#3f5290', '#54407c'][i % 4]; return <g key={i}><Raw x={x} y={y - 20} d={() => D.cloth(`M-220,20 V${-560 - (i % 3) * 90} H220 V20 Z`, c) + D.cloth('M-84,20 V-250 Q0,-340 84,-250 V20 Z', '#2a2050') + D.cloth('M-160,-380 V-470 Q-120,-510 -80,-470 V-380 Z M80,-380 V-470 Q120,-510 160,-470 V-380 Z', i % 2 ? '#e8b060' : '#2a2050')} /><Tn f={f} n={[5, 12, 7, 14, 3, 13, 4, 1][i % 8]} x={x - 50} y={y + 24} s={0.92} o={{ ...HK, eyeY: 0.7, open: 0 }} /><Tn f={f} n={[8, 31, 6, 9, 10, 11, 2, 5][i % 8]} x={x + 120} y={y + 40} s={0.92} o={{ ...HK, eyeY: 0.7, open: 0 }} /></g>; })}</>;
export const rose = (c = '#d8455a') => Array.from({ length: 9 }, (_, i) => D.T(-180 + i * 45, -30 - (i % 3) * 40, 1, `<circle r="46" fill="#2f6a4a" stroke="#1a1020" stroke-width="4"/>`)).join('') + Array.from({ length: 7 }, (_, i) => D.T(-150 + i * 52, -50 - (i % 3) * 34, 0.9, `<circle r="20" fill="${c}" stroke="#1a1020" stroke-width="4"/><path d="M-8,0 q8,-12 14,2 q-6,8 -12,2" fill="none" stroke="#1a1020" stroke-width="3"/>`)).join('');
void clamp; void lerp; void ramp;
