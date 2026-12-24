// A thousand masks: empty coats who know everything, and an army in orange (first used in Episode 91).
import React from 'react';
import { clamp, lerp, mix, rnd } from '../engine/core';
import { EMO, walk } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { TOWN } from './Fig';
import { ShB } from './beatkit';
import { Desert } from './ironkit';
import { SALT } from './tablekit';
import { heap } from './namekit';
import { maskW } from './lonelykit';
import { HMa } from './lakekit';
import { Gen } from './gatekit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
export const FMOOD = { ...SALT, top: '#8aa8d8', mid: '#c8c4e4', low: '#f0d8d8', sky: '#c8c4e4', sand: '#b4aac8', rim: '#8a7c9c' };
export const OC = ['#f0802a', '#e8702a', '#f59a3a', '#e88a20'];
export const oc = (n: number, i = n) => ({ ...(TOWN as any)[n % (TOWN as any).length], y: OC[i % 4], b: '#fff0d0' });
const A = { lhx: -56, lhy: -190, rhx: 56, rhy: -190 };
/** somebody in orange */
export const Or: React.FC<any> = ({ f, n, x = 0, y = 190, s = 0.94, o = {} }) => <Tn f={f} n={n} x={x} y={y} s={s} o={{ ...EMO.determined, open: 0, ...A, c: oc(n), ...o }} />;
/** running to the right */
export const run = (f: number, i = 0) => ({ ...walk(f + i * 7, { cps: 2.8, dir: 1 }).pose, lean: 10, turn: 0.4, eyeX: 0.8 });
export const sashO = (w = 1) => D.cloth('M-78,-330 L-46,-352 L74,-196 L50,-170 Z', '#f0802a', 'M-58,-334 L58,-186') + D.T(-52, -330, 0.42 * w, D.cloth('M0,0 C-60,-60 -110,-40 -100,6 C-96,40 -40,30 0,0 Z', '#f59a3a') + D.cloth('M0,0 C60,-70 110,-30 96,14 C80,44 40,30 0,0 Z', '#e8702a') + D.cloth('M-10,4 C-40,60 -50,90 -70,130 L-34,126 C-20,80 0,50 8,8 Z', '#f0802a') + `<circle r="18" fill="#f59a3a" stroke="${O}" stroke-width="7"/>`);
/** the real one: orange across the chest */
export const Real: React.FC<any> = ({ f, x = 0, y = 190, o = {}, sash = 1, r = 0 }) => <g transform={`rotate(${r} ${x} ${y})`}><ShB f={f} x={x} y={y} o={{ turn: 0, eyeX: 0, ...A, ...o }} />{sash > 0 && <Raw x={x + (o.lean || 0) * 3} y={y + (o.kneel || 0) * 190} d={() => sashO()} />}</g>;
/** a false one. fall 0..1 coat drops to an empty heap; nothing in it */
export const Fa: React.FC<any> = ({ f, x = 0, y = 190, s = 1, o = {}, fall = 0, r = 0, d = -1, m = 1 }) => fall >= 1 ? <><Raw x={x} y={y} s={0.7 * s} d={heap} />{m > 0 && <Raw x={x + 170 * s} y={y - 8} s={0.6 * s} r={70} d={() => maskW(1, 1)} />}</> : <g transform={`translate(${x},${y}) rotate(${r}) scale(${s},${s * (1 - fall * 0.7)})`} opacity={1 - fall * 0.2}><ShB f={f} x={0} y={0} o={{ turn: d * 0.4, eyeX: d * 0.6, ...A, ...o }} /></g>;
const tM = (x: number, y: number, s: number) => `<path d="M${x - 10 * s},${y} L${x - 5 * s},${y - 30 * s} H${x + 5 * s} L${x + 10 * s},${y} Z" fill="#26307a"/><path d="M${x - 7 * s},${y - 42 * s} H${x + 7 * s} L${x + 5 * s},${y - 31 * s} L${x},${y - 25 * s} L${x - 5 * s},${y - 31 * s} Z" fill="#fff8e8" stroke="${O}" stroke-width="${1.4 * s}"/><path d="M${x - 4 * s},${y - 37 * s} h${3 * s} M${x + s},${y - 37 * s} h${3 * s}" stroke="${O}" stroke-width="${1.8 * s}"/>`;
const tO = (x: number, y: number, s: number, i: number, q = 0) => `<path d="M${x - 9 * s},${y - q} L${x - 5 * s},${y - 28 * s - q} H${x + 5 * s} L${x + 9 * s},${y - q} Z" fill="${OC[i % 4]}" stroke="${O}" stroke-width="${1.2 * s}"/><circle cx="${x}" cy="${y - 34 * s - q}" r="${7 * s}" fill="${['#8a5a3a', '#c08a60', '#a87048'][i % 3]}" stroke="${O}" stroke-width="${1.2 * s}"/><path d="M${x - 7 * s},${y - 36 * s - q} q${7 * s},${-12 * s} ${14 * s},0 Z" fill="${['#ffffff', '#e8702a', '#5a9ac0'][i % 3]}"/>`;
/** far rows of masks between x0 and x1, y from the horizon */
export const rowsM = (x0: number, x1: number, y0 = 12, n = 5, s0 = 0.5, w = 0) => Array.from({ length: n }, (_, r) => { const s = s0 + r * 0.16, st = 34 * s + 12, y = y0 + r * r * 5 + r * 14; return Array.from({ length: Math.ceil((x1 - x0) / st) }, (_, i) => tM(x0 + i * st + (r % 2) * st / 2, y - (w ? Math.abs(Math.sin(w + r)) * 8 * s : 0), s)).join(''); }).join('');
const city = () => Array.from({ length: 13 }, (_, i) => { const x = 700 + i * 78, h = 70 + rnd(i + 3) * 120; return `<path d="M${x},4 V${-h} H${x + 62} V4 Z" fill="#8a80b4"/>` + (i % 3 === 0 ? `<path d="M${x + 4},${-h} Q${x + 31},${-h - 50} ${x + 58},${-h} Z" fill="#a89ac4"/>` : ''); }).join('');
/** the battlefield. far = far masks; mm = their number of rows; dn = coats on the ground */
export const Fld: React.FC<any> = ({ f, far = 1, dn = 0, x0 = -2400, back, children }) => <Desert f={f} mood={FMOOD}><Raw d={city} />{back}{far > 0 && <Raw d={() => rowsM(x0, 2600, 14, 4, 0.5)} />}{dn > 0 && <Raw d={() => Array.from({ length: dn }, (_, i) => D.T(-1300 + rnd(i) * 2600, 100 + rnd(i + 9) * 60, 0.24 + rnd(i + 4) * 0.1, heap())).join('')} />}{children}</Desert>;
/** our side of the canyon, looking over */
export const Bank: React.FC<any> = ({ f, turn = 1, children }) => <Desert f={f} mood={FMOOD}>{turn > 0 && <Raw d={city} />}{turn > 0 && <Raw d={() => rowsM(-2600, 2600, 10, 3, 0.45)} />}<Raw d={() => `<path d="M-6000,70 H6000 V124 H-6000 Z" fill="#4a3a6a" stroke="${O}" stroke-width="6"/><path d="M-6000,124 H6000 V3000 H-6000 Z" fill="#efe4ee"/>`} />{children}</Desert>;
/** the battle from far away. a = front of the orange people (x), g = gap to the masks, bend 0..1, brk 0..1, two = masks in pairs hold hands */
export const War: React.FC<any> = ({ f, a = -300, g = 60, bend = 0, brk = 0, thin = 0, run: rn = 1, flag = 1, down = 0, step = 0 }) => <Desert f={f} mood={FMOOD}><Raw d={city} /><Raw d={() => { let s = ''; for (let r = 0; r < 11; r++) { const z = 0.8 + r * 0.17, y = 34 + r * 34 + r * r * 2.2, bd = Math.exp(-((r - 5) ** 2) / 8) * 420 * bend, fx = a - bd; for (let i = 0; i < 22; i++) { const h = rnd(r * 31 + i), x = fx - i * 58 * z - h * 22 - (brk ? brk * (300 + h * 900) : 0), yy = y + (brk ? (rnd(r * 7 + i) - 0.5) * 160 * brk : 0); if (thin && h < thin) { s += D.T(x, yy, 0.2 * z, D.cloth('M-90,0 C-90,-60 90,-60 90,0 Z', OC[i % 4])); continue; } s += tO(x, yy, z, i + r, rn ? Math.abs(Math.sin(f / 3 + i + r * 2)) * 12 * z : 0); } for (let i = 0; i < 30; i++) { const h = rnd(r * 17 + i + 90), x = fx + g + 30 + i * 56 * z + h * 14; if (down && h < down && i < 14) s += D.T(x, y, 0.15 * z, heap()); else s += tM(x - step * 40, y, z); } if (r === 5 && flag) s += D.T(fx + 20, y, 0.24, D.line('M0,20 V-760', '#8a5a3a', 26) + D.cloth(`M6,-740 C120,${-780 + Math.sin(f / 5) * 30} 220,${-690 + Math.sin(f / 5 + 1) * 30} 420,-730 V-620 C220,-590 120,-680 6,-640 Z`, '#d8302a')); } return s; }} /></Desert>;
/** Maysa on Biscuit with the general behind her */
export const Two: React.FC<any> = ({ f, x = 0, y = 190, gal = 0, duck = 0, mo = {}, go = {}, gen = 1, d = 1, s = 1 }) => <g transform={`translate(${x},${y + duck * 90}) scale(${d * s},${s * (1 - duck * 0.12)})`}>{gen > 0 && <><defs><clipPath id="genclip"><rect x={-600} y={-1200} width={900} height={1050} /></clipPath></defs><g clipPath="url(#genclip)"><Gen f={f} x={-150} y={24} bk={0} o={{ eyeX: -0.6, turn: -0.3, ...go }} /></g></>}<HMa f={f} x={0} y={0} gal={gal} o={mo} /><Raw x={150} y={-216} r={-34} d={() => D.cloth('M-16,-46 H18 L22,48 H-20 Z', '#f0802a') + D.cloth('M-6,40 L-30,92 L0,84 L20,96 L14,40 Z', '#f59a3a')} /></g>;
/** the washing line with everything orange */
export const lineO = (f: number) => D.line('M-1500,-440 Q-750,-380 0,-420 T1500,-430', '#fff4dc', 7) + Array.from({ length: 15 }, (_, i) => { const x = -1400 + i * 200, w = Math.sin(f / 13 + i) * 5, c = OC[i % 4]; const t = i % 4; return D.T(x, -404, 1, t === 0 ? D.cloth('M-60,0 H60 L104,54 L74,84 L52,62 V190 H-52 V62 L-74,84 L-104,54 Z', c, 'M0,20 V170') : t === 1 ? D.cloth('M-24,0 H24 V250 H-24 Z', c, 'M-24,220 H24') : t === 2 ? D.cloth('M-22,0 H20 V92 C60,98 64,130 20,134 H-22 Z', c, 'M-22,24 H20') : [-60, -10, 40].map((k) => D.cloth(`M${k},0 h34 v${200 + k} h-34 Z`, c)).join(''), w); }).join('');
export const potO = (f: number) => D.cloth('M-150,-120 C-170,20 -90,50 0,50 C90,50 170,20 150,-120 Z', '#6a5a7a', 'M-110,-70 Q-120,0 -70,30') + `<ellipse cy="-120" rx="150" ry="34" fill="#f0802a" stroke="${O}" stroke-width="7"/><ellipse cx="${Math.sin(f / 12) * 30}" cy="-122" rx="70" ry="12" fill="#ffb860"/>`;
/** a stick swung round: k -1..1 */
export const stickS = (k: number) => D.T(0, 0, 1, D.line('M0,30 V-250', '#a87a4a', 18), k * 80);
export const dustG = (k: number, x: number, y: number, n = 12) => k <= 0 || k >= 1 ? '' : Array.from({ length: n }, (_, i) => `<circle cx="${x + (rnd(i) - 0.5) * 460 * k}" cy="${y - rnd(i + 5) * 130 * k}" r="${16 + 20 * rnd(i + 2)}" fill="#d8d0e4" stroke="${O}" stroke-width="3" opacity="${1 - k}"/>`).join('');
export const boomR = (k: number, x: number, y: number) => k <= 0 || k >= 1 ? '' : D.T(x, y, 0.5 + k * 0.7, `<path d="${Array.from({ length: 20 }, (_, i) => `${i ? 'L' : 'M'}${Math.cos(i * 0.314) * (i % 2 ? 70 : 130)},${Math.sin(i * 0.314) * (i % 2 ? 70 : 130)}`).join(' ')} Z" fill="#ffd84a" stroke="${O}" stroke-width="8" opacity="${1 - k * 0.6}"/>`);
void clamp; void lerp; void mix; void Glow;
/** the spear pointing to the right, and the red sash stands straight out behind the point */
export const lanceR = (f: number) => { const w = (q: number) => Math.sin(f / 5 + q) * 14; return D.line('M-60,0 H700', '#8a5a3a', 18) + D.cloth('M790,0 L712,22 L686,0 L712,-22 Z', '#dfe6f2') + D.cloth(`M672,-8 C600,${-60 + w(0)} 540,${-20 + w(1)} 460,${-62 + w(2)} C410,${-84 + w(3)} 370,${-50 + w(4)} 320,${-74 + w(5)} L316,${-120 + w(5)} C370,${-100 + w(4)} 410,${-134 + w(3)} 460,${-112 + w(2)} C540,${-72 + w(1)} 600,${-112 + w(0)} 676,-50 Z`, '#c8302a') + D.cloth('M654,-26 C660,-44 694,-40 698,-18 C702,10 690,34 672,32 C654,30 648,-4 654,-26 Z', '#d8403a'); };
