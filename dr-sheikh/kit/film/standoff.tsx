// The stand-off on the pink lake: queen left, girl in the middle, doctor right, Zahra on top of the big wall, the camel licking it (Episodes 66 and 67).
import React from 'react';
import { EMO } from '../engine/acting';
import { Raw } from './epkit';
import { Ld } from './yardL';
import { Zah } from './grovekit';
import { Cam } from './camelkit';
import { MOONY } from './roofkit';
import { bagG } from './youngkit';
import { Dok } from './mapkit';
import { Lake, Msp, PINKE, saltW } from './lakekit';
// @ts-ignore
import * as D from './lhdesign';
export const PINKN: any = { ...MOONY, sand: '#9a78b8', rim: '#f4e0f8', far: '#5a4a90' };
export const moonL = () => '<circle cx="620" cy="-470" r="84" fill="#fff8dc" stroke="#1a1020" stroke-width="5"/><circle cx="596" cy="-486" r="14" fill="#e8dcb8"/><circle cx="650" cy="-450" r="10" fill="#e8dcb8"/>';
export const moonR = (f: number) => `<ellipse cx="620" cy="400" rx="88" ry="44" fill="#fff8dc" opacity=".85"/>` + [0, 1, 2].map((i) => `<path d="M${520 + Math.sin(f / 14 + i) * 16},${378 + i * 24} h200" stroke="#9a78b8" stroke-width="7" stroke-linecap="round"/>`).join('');
/** m, l, s, z = pose objects. mx,lx,sx = places. sp = spear level 0..1. up = spear lifted (knock). tilt = the big wall falls. hole = how big the lick is */
export const Stand: React.FC<any> = ({ f, mood = PINKE, mx = -760, lx = -10, ly = 150, sx = 260, sp = 1, up = 0, m = {}, l = {}, s = {}, z, zf = {}, tilt = 0, hole = 0, camel, big = 1, bag = 0, bagG0 = 1, back, front, mir = 0.24, gone, sfront }) => { const sheikh = !gone?.s && <Dok f={f} x={sx} y={110} bag={bag} o={{ open: 0, eyeX: -0.6, turn: -0.2, ...s }} />; return <Lake f={f} mood={mood} mir={mir} back={back}>
  <Raw x={1080} y={70} d={() => saltW(170, 620, 1, 6)} />
  {big > 0 && <g transform={`rotate(${tilt} 520 60)`}><Raw x={330} y={40} d={() => saltW(420, 1100, 1, 4)} />{hole > 0 && <Raw x={540} y={-470} s={hole} d={() => { const e = 'M0,-86 L-26,-92 L-44,-70 L-70,-66 L-76,-38 L-100,-20 L-92,8 L-102,34 L-76,50 L-66,76 L-36,74 L-20,94 L0,88'; return `<path d="${e} Z" fill="#a04a7c" stroke="#1a1020" stroke-width="6" stroke-linejoin="round"/><path d="M0,-70 L-22,-74 L-36,-54 L-56,-48 L-60,-24 L-78,-10 L-72,8 L-80,28 L-58,40 L-50,60 L-26,60 L0,74 Z" fill="#e892a8"/>`; }} />}{z && <Zah f={f} x={330} y={-1036} {...zf} o={{ open: 0, ...z }} />}</g>}
  {camel}
  {!gone?.m && <Msp f={f} x={mx} up={up} ang={sp * 90} o={{ ...EMO.determined, smile: -0.2, open: 0, eyeX: 0.7, turn: 0.3, ...m }} />}
  {!sfront && sheikh}{bagG0 > 0 && !bag && <Raw x={sx + 130} y={118} d={() => bagG(1)} />}
  {!gone?.l && <Ld f={f} x={lx} y={ly} g={0} o={{ ...EMO.determined, browIn: 6, smile: -0.4, open: 0, lhx: -56, lhy: -150, rhx: 56, rhy: -150, ...l }} />}{sfront && sheikh}{front}</Lake>; };
/** Simsim on the right of the big wall, his nose on the salt. lick 0..1 */
export const Lick: React.FC<any> = ({ f, x = 800, lick = 1, y = 116 }) => { const t = Math.sin(f / 6); return <><Cam f={f} x={x} y={y} dir={-1} glance={0} cross={0.1} />{lick > 0 && <Raw x={x - 290} y={-428 + t * 26} d={() => `<path d="M34,0 C10,${-8 + t * 10} -20,${-20 * t} -34,${-24 * t}" stroke="#1a1020" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M34,0 C10,${-8 + t * 10} -20,${-20 * t} -34,${-24 * t}" stroke="#f0607a" stroke-width="21" fill="none" stroke-linecap="round"/>`} />}</>; };
