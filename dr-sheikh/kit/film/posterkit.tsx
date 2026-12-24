// Episode 50: the posters of the tired face, a street wall full of them, faces falling like snow, buckets for tired feet.
import React from 'react';
import { clamp, lerp, rnd } from '../engine/core';
import { Raw } from './epkit';
import { Desert } from './ironkit';
import { Nabda } from './lhkit';
import { MOONY } from './roofkit';
import { DAY } from './marketkit';
import { La } from './actkit';
import { stool } from './whisperkit';
import { faceS } from './titankit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020';
const ears = '<path d="M-29,-8 C-42,-14 -42,14 -27,12 M34,-8 C48,-14 46,14 32,12" fill="#a39a9c" stroke="#1a1020" stroke-width="1.6"/>';
/** the paper. nose, mouth, eyes, ears 0..1, words 0..1. middle at 0,0, 300 x 400 */
export const pap = (n = 1, m = 1, e = 1, words = 1, ear = 1) => D.cloth('M-150,-204 L148,-198 L152,202 L-147,198 Z', '#fff0d4', 'M-140,-190 L-120,-196') + D.T(-6, -40, 2.9, (ear > 0 ? ears : '') + (n >= 1 ? faceS(n, m, e, 0).replace(/<circle cx="[^"]*" cy="[^"]*" r="1\.1"[^>]*>/g, '') + '<path d="M-29,-14 C-36,-52 38,-56 36,-14 C32,-22 30,-30 22,-33 C8,-28 -10,-30 -18,-34 C-24,-30 -27,-22 -29,-14 Z" fill="#4a4048" stroke="#1a1020" stroke-width="1.6"/>' : n > 0 ? '<path d="M4,-12 C1,2 -5,8 -3,12 C1,15 7,15 10,12" fill="none" stroke="#1a1020" stroke-width="2.4" stroke-linecap="round"/>' : '')) + (words > 0 ? `<text y="176" text-anchor="middle" font-size="44" textLength="${Math.max(20, Math.ceil(words * 12) * 21)}" lengthAdjust="spacingAndGlyphs" font-weight="900" font-family="Alfa Slab One, sans-serif" fill="#c8323a">${'WHO IS THIS?'.slice(0, Math.ceil(words * 12))}</text>` : '');
/** the corner that stays on the wall when a paper is torn off */
export const stub = () => D.cloth('M-150,-204 L20,-200 L-8,-176 L-40,-180 L-70,-150 L-150,-140 Z', '#fff0d4') + D.cloth('M152,202 L70,200 L96,180 L110,150 L151,130 Z', '#fff0d4');
/** a long street wall. list = [x, y, turn, size, gone?]. night = moon colours */
export const WallS: React.FC<any> = ({ f, night = false, list = [], doors = true, back, children }) => { const m: any = night ? MOONY : DAY, c = night ? '#6a70a8' : '#e8b878', c2 = night ? '#4e5490' : '#d09858'; return <Desert f={f} mood={m} sun={false}><Nabda y={-520} s={0.8} c={m.far} f={f} seed={21} w={5200} gap={240} lit={night} />{back}<Raw d={() => D.cloth('M-3600,30 V-760 H3600 V30 Z', c) + `<g stroke="${c2}" stroke-width="7" fill="none">` + Array.from({ length: 46 }, (_, i) => `<path d="M${-3400 + (i * 397) % 6900},${-60 - ((i * 7) % 11) * 62} h${90 + (i % 3) * 40}"/>`).join('') + '</g>' + D.cloth('M-3620,-740 H3620 V-790 H-3620 Z', night ? '#8a90c8' : '#f8d8a0') + (doors ? [-2300, -1150, 1150, 2300].map((x) => D.T(x, 30, 1, D.cloth('M-150,0 V-420 Q0,-560 150,-420 V0 Z', night ? '#3a2a5a' : '#8a4a24', 'M0,-486 V-6') + `<circle cx="34" cy="-220" r="14" fill="#e0a030" stroke="${O}" stroke-width="4"/>`)).join('') : '')} />{list.map(([x, y, r, s, gone]: any, i: number) => <Raw key={i} x={x} y={y} r={r} s={s} d={() => gone ? stub() : pap()} />)}{children}</Desert>; };
export const LIST = Array.from({ length: 26 }, (_, i) => [-3000 + i * 240 + ([-2300, -1150, 1150, 2300].some((d) => Math.abs(-3000 + i * 240 - d) < 200) ? 0 : 0), -330 - (i % 3) * 90 + (i % 2) * 60, ((i * 7) % 13) - 6, 0.62 + (i % 3) * 0.1]).filter(([x]) => ![-2300, -1150, 1150, 2300].some((d) => Math.abs(x - d) < 240));
/** faces flying. stop = the frame where everything hangs still, go = frame where it moves again */
export const snowF = (f: number, n = 34, w = 2200) => Array.from({ length: n }, (_, i) => { const u = (f / (120 + rnd(i) * 80) + rnd(i + 4)) % 1; return D.T((rnd(i + 2) - 0.5) * 2 * w + Math.sin(f / 18 + i) * 60, lerp(-1000, 500, u), [(0.3 + (i % 3) * 0.12) * Math.cos(f / 13 + i * 2), 0.3 + (i % 3) * 0.12], pap(1, 1, 1, i % 3 ? 1 : 0), Math.sin(f / 20 + i) * 40); }).join('');
/** a bucket, right way up. standing at 0,0 */
export const buck = (boil = 0, f = 0) => D.cloth('M-62,-120 H62 L48,0 H-48 Z', '#a8602e', 'M-58,-84 H58 M-52,-36 H52 M-20,-118 L-16,-4 M20,-118 L16,-4') + `<ellipse cy="-120" rx="62" ry="14" fill="#7ad0e8" stroke="${O}" stroke-width="5"/>` + (boil ? [0, 1, 2, 3, 4].map((i) => { const u = (f / 16 + i / 5) % 1; return `<circle cx="${-40 + i * 20}" cy="${-122 - u * 30}" r="${5 + u * 9}" fill="#d8f6ff" stroke="${O}" stroke-width="2.5" opacity="${1 - u}"/>`; }).join('') + puffs(f, -130, 1) : '');
export const puffs = (f: number, y = 0, k = 1) => [0, 1, 2].map((i) => { const u = (f / 50 + i / 3) % 1; return `<path d="M${-30 + i * 30},${y - u * 150} q26,-24 0,-50 q-26,-24 0,-50" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity="${0.6 * k * Math.sin(u * 3.14)}"/>`; }).join('');
/** Layan on a stool with one foot in each bucket. out = the right foot is out and lies on somebody's knee */
export const SitBk: React.FC<any> = ({ f, x = 0, y = 110, o = {}, out = 0, cloth = 0 }) => <><Raw x={x} y={y} d={stool} /><clipPath id={`sb${Math.round(x)}`}><rect x={x - 500} y={y - 1000} width={1000} height={892} /></clipPath><g clipPath={`url(#sb${Math.round(x)})`}><La f={f} x={x} y={y + 24} g={0} shadow={false} o={o} /></g><Raw x={x} y={y} d={() => D.limb([-22, -128], [-88, -112], [-92, -60], 30, 27, 20, '#1f7a7a', 0) + D.T(-92, 0, 0.82, buck(0, f)) + (out ? D.limb([22, -128], [100, -124], [lerp(92, 178, out), lerp(-60, -96, out)], 30, 26, 20, '#2a8a8a', 0) + D.T(lerp(92, 200, out), lerp(-60, -92, out), 1, D.cloth('M-24,-18 C0,-26 30,-24 44,-6 C50,12 10,18 -24,16 Z', '#8a5230') + (cloth ? D.cloth(`M-30,-22 C0,-34 ${20 * cloth},-34 ${34 * cloth},-22 L${34 * cloth},20 C0,28 -10,24 -30,20 Z`, '#e8f4ff', 'M-18,-24 L-10,20 M4,-28 L10,20') : '')) + D.T(92, 0, 0.82, buck(0, f)) : D.limb([22, -128], [88, -112], [92, -60], 30, 27, 20, '#2a8a8a', 0) + D.T(92, 0, 0.82, buck(0, f)))} /></>;
export const pileP = (n = 8) => Array.from({ length: n }, (_, i) => D.T(0, -i * 4, [0.4, 0.4], pap(1, 1, 1, 0), 84 + (i * 7) % 12)).join('');
