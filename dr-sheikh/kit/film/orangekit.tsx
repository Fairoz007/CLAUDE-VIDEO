// Orange: the jar of dye, the splashes, the team with the splashes, the half boat, colours that come back (Episode 63).
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { EMO, walk } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Cap } from './actkit';
import { FaM, M } from './fam';
import { Rami, Reem } from './squarekit';
import { Zah } from './grovekit';
import { Simsim } from './lhkit';
import { boatFront } from './seakit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020', sk = (w = 4) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const OR = '#ff8a1c';
export const spl = (seed = 0) => { const n = 14, p = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283, r = 50 + (rnd(i * 3 + seed * 7) - 0.4) * 30 + (i === 4 + (seed % 3) ? 26 : 0); return [Math.cos(a) * r, Math.sin(a) * r]; }); return `<path d="M${p.map((q, i) => { const m = p[(i + 1) % n]; return `${i ? '' : `${(q[0] + p[n - 1][0]) / 2},${(q[1] + p[n - 1][1]) / 2} `}Q${q[0]},${q[1]} ${(q[0] + m[0]) / 2},${(q[1] + m[1]) / 2}`; }).join(' ')} Z" fill="${OR}" ${sk(4)}/><path d="M-20,-16 q10,-12 24,-10" fill="none" stroke="#ffd08a" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="-34" r="9" fill="${OR}" ${sk(3)}/><circle cx="-62" cy="36" r="7" fill="${OR}" ${sk(3)}/>`; };
export const Sp: React.FC<any> = ({ x, y, s = 0.5, k = 1, seed = 0, glow = 1 }) => k <= 0 ? null : <>{glow > 0 && <Glow x={x} y={y} r={130 * s + 40} color={OR} o={0.45 * k} />}<Raw x={x} y={y} s={s * k} d={() => spl(seed)} /></>;
/** the orange feather */
export const featO = (c = OR) => D.cloth('M0,60 C-34,20 -30,-50 6,-84 C34,-46 30,20 0,60 Z', c, 'M2,-70 L0,76 M0,20 L-18,0 M0,20 L18,2 M2,-10 L-16,-30 M2,-10 L18,-28');
/** the jar. open: the lid is off; the dye shines */
export const dyeJ = (open = 0, lid = 1) => D.cloth('M-60,0 C-84,-40 -80,-100 -44,-124 H44 C80,-100 84,-40 60,0 Q0,16 -60,0 Z', '#a8765a', 'M-66,-60 Q0,-46 66,-60') + (open ? `<ellipse cy="-126" rx="46" ry="14" fill="${OR}" ${sk(4)}/><path d="M-24,-130 q14,-6 28,-4" stroke="#ffd08a" stroke-width="6" stroke-linecap="round" fill="none"/>` : '') + (lid ? D.T(0, -126 - open * 0, 1, D.cloth('M-54,6 H54 V-22 H-54 Z', '#5a4a44') + '<path d="M-54,6 q10,20 20,2 q10,16 22,0 q12,22 24,0 q12,16 22,0 q10,14 20,-2" fill="#2a2024" stroke="#1a1020" stroke-width="4"/>') : '');
export const halfB = () => boatFront(2) + D.cloth('M-300,-104 H40 V-84 H-300 Z', '#a8703c');
export const TX = [-480, -330, -200, -80, 60, 220];
/** the six friends. wk = walking, look = eyes */
export const Team: React.FC<any> = ({ f, wk = 0, dx = 0, eyeX = 0, em = {}, sim = 1, bow = 0, mo = '' , r = {} }) => { const w = (i: number) => wk ? { ...walk(f + i * 6, { cps: 1.7, dir: 1 }).pose } : {}; const o = (i: number) => ({ ...EMO.determined, open: 0, eyeX, turn: eyeX * 0.5, lhx: -56, lhy: -190, rhx: 56, rhy: -190, ...em, ...w(i), ...(r[i] || {}) }); void mo; return <>{sim > 0 && <Simsim x={TX[5] + dx + 260} y={112} s={0.8} f={f} glance={0} dir={-1} />}<Cap f={f} x={TX[0] + dx} y={112} s={1.08} shield={false} o={o(0)} /><FaM f={f} x={TX[1] + dx} y={114} o={o(1)} /><Reem f={f} x={TX[2] + dx} y={116} o={o(2)} /><Rami f={f} x={TX[3] + dx} y={116} o={o(3)} /><Zah f={f} x={TX[4] + dx} y={114} bow={bow > 0} o={{ ...o(4), rhx: 66, rhy: -270 }} /><M f={f} x={TX[5] + dx} y={114} o={o(5)} /></>; };
/** their splashes. k = how many already have one (0..6), can be a fraction */
export const TeamS: React.FC<any> = ({ k = 6, dx = 0 }) => { const q = (i: number) => clamp(k - i); return <><Sp x={TX[0] + dx} y={-190} s={0.62} k={q(0)} /><Sp x={TX[1] + dx} y={-352} s={0.5} k={q(1)} seed={3} /><Sp x={TX[2] + dx} y={-286} s={0.17} k={q(2)} /><Sp x={TX[3] + dx} y={-286} s={0.17} k={q(3)} />{q(4) > 0 && <><Glow x={TX[4] + dx + 74} y={-200} r={90} color={OR} o={0.4} /><Raw x={TX[4] + dx + 74} y={-210} s={0.62 * q(4)} r={14} d={() => featO()} /></>}<Sp x={TX[5] + dx} y={-368} s={0.22} k={q(5)} seed={5} /></>; };
/** colours falling out of the big one. t = frames */
export const rainC = (t: number, cs: string[], n = 90, w = 1100) => t < 0 ? '' : Array.from({ length: n }, (_, i) => { const u = (t / 26 + rnd(i)) % 1; if (t / 26 + rnd(i) < rnd(i)) return ''; const x = (rnd(i + 7) - 0.5) * 2 * w * lerp(0.2, 1, u); return `<path d="M${x},${lerp(-900, 180, u)} q-13,24 0,40 q13,-16 0,-40 Z" fill="${cs[i % cs.length]}" ${sk(3)}/>`; }).join('');
export const footO = (k = 1) => k <= 0 ? '' : D.T(0, 0, [1.3 * k, 0.6 * k], `<path d="M-20,34 C-34,0 -30,-30 -6,-34 C24,-36 32,0 18,34 C8,48 -12,48 -20,34 Z" fill="${OR}" ${sk(4)}/>` + [-26, -12, 2, 16, 28].map((x, i) => `<circle cx="${x}" cy="${-48 + Math.abs(i - 1) * 4}" r="${9 - i}" fill="${OR}" ${sk(3)}/>`).join(''));
export const eggO = () => `<path d="M0,-30 C20,-28 26,20 0,24 C-26,20 -20,-28 0,-30 Z" fill="${OR}" ${sk(4)}/>`;
