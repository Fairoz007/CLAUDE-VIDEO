// The king with one white sock, the queen without her crown, and the two of them in a boat (Episodes 36 and 37).
import React from 'react';
import { Raw } from './epkit';
import { EMO } from '../engine/acting';
import { ShB } from './listenkit';
import { QueS } from './gardenkit';
import { bathB, bathF, hullB, hullF } from './floodkit';
// @ts-ignore
import * as D from './lhdesign';
/** the king with one white sock and one bare foot */
export const Sf: React.FC<any> = ({ f, x = 0, y = 70, o = {}, shod = false, ...r }) => <><ShB f={f} x={x} y={y} blind={0} bare={shod ? 0 : 1} shadow={false} o={{ lhx: -44, lhy: -200, rhx: 44, rhy: -200, ...o }} {...r} /><Raw x={x} y={y + 2} d={() => shod ? [-34, 34].map((q) => D.T(q, 18, 0.64, D.cloth('M-46,2 C-56,-34 -40,-54 0,-54 C40,-54 56,-34 46,2 Z', '#5a3a2a', 'M-26,-24 H26 M-20,-12 H20') + D.line('M0,-40 L-24,-58 M0,-40 L24,-58', '#e8d8b8', 6))).join('') : D.T(-34, 6, 0.66, D.cloth('M-42,-34 C-50,10 -44,30 0,32 C44,30 50,10 42,-34 Z', '#ffffff', 'M-36,-22 H36') + D.cloth('M0,-14 L12,2 L0,18 L-12,2 Z', '#f08ab0'))} /></>;
export const Mq: React.FC<any> = ({ o = {}, ...r }) => <QueS staff={false} shadow={false} {...r} o={{ nocrown: true, ...o }} />;
/** the two of them in a boat. sit 0..1 */
export const Duo: React.FC<any> = ({ f, n = 0, sit = 1, sx = -120, mx = 130, S = {}, M = {}, by = 0, r = 0, back, front, bath = false }) => { const b = by + Math.sin(f / 15) * 7; return <g transform={`translate(0,${b}) rotate(${r + Math.sin(f / 21) * 1.2})`}><Raw y={bath ? 60 : 26} s={bath ? 1.1 : 1.4} d={() => bath ? bathB() : hullB(n)} />{back}<Sf f={f} x={sx} y={sit > 0.5 ? 58 : 70} o={{ kneel: 0.8 * sit, eyeX: 0.7, turn: 0.35, ...S }} /><Mq f={f} x={mx} y={sit > 0.5 ? 58 : 70} o={{ ...EMO.neutral, open: undefined, kneel: 0.8 * sit, eyeX: -0.7, turn: -0.35, lhx: -54, lhy: -200, rhx: 54, rhy: -200, ...M }} /><Raw y={bath ? 60 : 26} s={bath ? 1.1 : 1.4} d={() => bath ? bathF() : hullF(n)} />{front}</g>; };
