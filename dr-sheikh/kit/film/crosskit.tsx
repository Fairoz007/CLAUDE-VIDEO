// Episode 15 on: the night walk, the captain with half a shield on each arm, the slide lines, the canyon mouth.
import React from 'react';
import { clamp, lerp, mix, rnd } from '../engine/core';
import { EMO, walk } from '../engine/acting';
import { Raw } from './epkit';
import { Cap } from './actkit';
import { Desert } from './ironkit';
import { NITE } from './hammerkit';
import { Folk14, halfS, stonesG } from './plainkit';
// @ts-ignore
import * as D from './lhdesign';
export const strs = (n = 200) => Array.from({ length: n }, (_, i) => `<circle cx="${(rnd(i) - 0.5) * 5600}" cy="${-420 - rnd(i + 50) * 2600}" r="${2 + rnd(i + 9) * 4}" fill="#fff" opacity="${0.4 + rnd(i + 3) * 0.5}"/>`).join('');
/** the captain with half a shield on each arm. gd 0 hanging .. 1 held together in front (towards dir) */
export const Cap2: React.FC<{ f: number; x?: number; y?: number; gd?: number; dir?: 1 | -1; o?: any; bare?: boolean; bang?: number; s?: number }> = ({ f, x = 0, y = 130, gd = 0, dir = -1, o = {}, bang = 0, s = 1 }) => { const L = { x: lerp(-96, dir * 70 - 40 + bang * -40, gd), y: lerp(-150, -300, gd) }, R = { x: lerp(96, dir * 70 + 40 + bang * 40, gd), y: lerp(-150, -300, gd) }; return <g transform={`translate(${x},${y}) scale(${s})`}><Cap f={f} x={0} y={0} shield={false} o={{ ...EMO.determined, open: 0, turn: dir * 0.4, eyeX: dir * 0.6, lhx: L.x, lhy: L.y, rhx: R.x, rhy: R.y, ...o }} /><Raw x={L.x - 4} y={L.y + 14} s={0.8} r={gd * 4} d={() => halfS(1)} /><Raw x={R.x + 4} y={R.y + 14} s={0.8} r={-gd * 4} d={() => halfS(-1)} /></g>; };
export const Night: React.FC<{ f: number; mood?: any; st?: boolean; children?: React.ReactNode; g?: React.ReactNode }> = ({ f, mood = NITE, st = true, children, g }) => <Desert f={f} mood={mood}>{st && <Raw d={() => strs()} />}{g}<Raw d={() => [0, 1, 2, 3].map((i) => `<path d="M${-3200 + i * 1600},6 Q${-2400 + i * 1600},${-150 - (i % 2) * 80} ${-1600 + i * 1600},6 Z" fill="${mix(mood.sand, '#1a1a4a', 0.25)}"/>`).join('')} />{children}</Desert>;
/** the line of people holding a rope, walking right */
export const Line: React.FC<{ f: number; x?: number; n?: number; dx?: number; y?: number; go?: number; o?: any; from?: number }> = ({ f, x = 0, n = 10, dx = 150, y = 90, go = 1, o = EMO.worried, from = 0 }) => <><Folk14 f={f} n={n} x={x} dx={dx} y={y} look={0.5} go={go ? walk(f, { cps: 0.7 }).pose : {}} o={{ ...o, rhx: 60, rhy: -210, lhx: -60, lhy: -210 }} from={from} /><Raw d={() => { const w = ((n - 1) * dx) / 2 + 150; return D.line(`M${x - w},${y - 172} ` + Array.from({ length: n + 1 }, (_, i) => `Q${x - w + (i + 0.5) * dx},${y - 150 + Math.sin(f / 9 + i) * 5} ${x - w + (i + 1) * dx},${y - 172}`).join(' '), '#d8b06a', 9); }} /></>;
export const slideL = (x0: number, x1: number, y = 150) => `<path d="M${x0},${y - 8} H${x1 - 26} M${x0},${y + 22} H${x1 + 34}" stroke="#2a2048" stroke-width="15" stroke-linecap="round" opacity=".55"/><path d="M${x0},${y + 1} H${x1 - 26} M${x0},${y + 31} H${x1 + 34}" stroke="#c8c0e8" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
/** canyon mouth: gap about 360 wide at x=0 */
export const canyon = (c = '#7a5a86') => D.cloth('M-1900,60 C-1880,-900 -1500,-1300 -1100,-1240 C-800,-1300 -420,-1240 -300,-1100 C-190,-900 -260,-600 -180,-420 C-150,-260 -190,-100 -170,60 Z', c, 'M-1300,-1200 Q-1240,-600 -1330,40 M-900,-1240 Q-820,-600 -900,40 M-500,-1200 Q-430,-600 -520,40', 'M-300,-1040 Q-210,-860 -270,-600') + D.cloth('M1900,60 C1880,-960 1500,-1240 1150,-1300 C800,-1240 460,-1300 330,-1140 C230,-960 280,-640 190,-440 C160,-280 200,-100 180,60 Z', mix(c, '#3a2a5a', 0.18), 'M1300,-1240 Q1240,-600 1330,40 M900,-1260 Q820,-600 900,40 M520,-1220 Q450,-600 540,40');
export const Canyon: React.FC<{ f: number; mood?: any; c?: string; st?: boolean; children?: React.ReactNode }> = ({ f, mood = NITE, c = '#6a5486', st = true, children }) => <Desert f={f} mood={mood}>{st && <Raw d={() => strs(120)} />}<Raw d={() => '<path d="M-330,-1000 H330 V60 H-330 Z" fill="#1c1636"/>'} /><Raw d={() => canyon(c)} />{children}</Desert>;
export const marble = (c: string) => `<circle r="17" fill="${c}" stroke="#1a1020" stroke-width="4"/><path d="M-9,4 Q0,-12 10,2" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`;
export const MC = ['#5cc4de', '#e0577a', '#ffd06a', '#6ac08a', '#a07ad8', '#ff8a4a'];
export const dates = () => D.cloth('M-34,-10 C-44,40 44,40 34,-10 Z', '#a8743a') + D.cloth('M-26,-12 Q0,-34 26,-12 L16,-34 H-16 Z', '#8a5a2a'), cheese = () => D.cloth('M-44,20 L36,-30 L48,20 Z', '#ffd46a', '', '') + '<circle cx="6" cy="6" r="7" fill="#d8a030"/><circle cx="28" cy="-4" r="5" fill="#d8a030"/>';
