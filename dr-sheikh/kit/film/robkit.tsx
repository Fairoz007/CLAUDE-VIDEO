// The five robbers and Peanut, their camp behind the big rock (first used in Episode 68).
import React from 'react';
import { lerp } from '../engine/core';
import { EMO } from '../engine/acting';
import { Glow, Raw } from './epkit';
import { Tn } from './actkit';
import { Desert } from './ironkit';
import { HOT } from './dunekit';
import { MOONY } from './roofkit';
// @ts-ignore
import * as D from './lhdesign';
const O = '#1a1020', sk = (w = 4) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const NIGHT: any = { ...MOONY, sand: '#5f5a8a', rim: '#a8a0d8' };
/** 0 chief, 1 tooth, 2 no hat, 3 net, 4 the big one */
export const RC: any[] = [
  { y: '#5a4a6a', b: '#a8322a', sk: '#9a6240', st: '#c8903a', beard: true },
  { y: '#7a8a4a', b: '#d8a03a', sk: '#b07850', st: '#6a3a2a' },
  { y: '#3f7f8a', b: '#3f7f8a', sk: '#8e5b3c', st: '#c9502e', hc: '#24130e' },
  { y: '#b8683a', b: '#4a6aa0', sk: '#a87048', st: '#2f5f66' },
  { y: '#8a4a5a', b: '#e0c088', sk: '#9a6240', st: '#4a3a6a' }];
const SC = ['#c9302e', '#3f8a4a', '#e0a030', '#8a4aa0', '#3a6ab8'];
export const scarfN = (c: string) => D.cloth('M-47,-424 Q0,-436 47,-424 C46,-392 26,-366 2,-352 C-24,-366 -46,-392 -47,-424 Z', c, 'M-30,-414 Q0,-402 30,-414 M-20,-392 Q0,-382 20,-392') + '<path d="M-26,-400 h1 M0,-392 h1 M26,-400 h1 M-10,-374 h1 M12,-376 h1" stroke="#fff4dc" stroke-width="8" stroke-linecap="round"/>';
/** robber. sc = scarf on 0/1; r = rotate (fall); down = sits on the ground; in the hand via hold (drawn at the right hand) */
export const Rob: React.FC<any> = ({ f, k = 0, x = 0, y = 110, s = 1, o = {}, sc = 1, r = 0, down = 0, hold, ha = 0, front }) => { const ss = s * (k === 4 ? 1.24 : k === 1 ? 0.96 : 1), p: any = { ...EMO.neutral, open: 0, c: RC[k], bald: k === 2 ? 1 : 0, lhx: -56, lhy: -180, rhx: 60, rhy: -180, ...(down ? { kneel: 0.8 } : {}), ...o }, dy = (p.kneel || 0) * 212 + 30 * (1 - Math.min(1, (p.kneel || 0) / 0.5)); return <g transform={`translate(${x},${y}) rotate(${r}) scale(${ss * (k === 4 ? 1.12 : 1)},${ss})`}><Tn f={f + k * 17} n={34 + k * 2} x={0} y={0} o={p} />{sc > 0 && <Raw y={dy} d={() => scarfN(SC[k])} />}{hold && <Raw x={p.rhx * 1.057} y={p.rhy} r={ha} d={() => hold} />}{front}</g>; };
export const stickR = () => D.line('M0,70 V-190', O, 24) + D.line('M0,70 V-190', '#a8703a', 15) + D.line('M0,-90 L30,-116', '#a8703a', 11);
export const swordR = () => D.cloth('M-13,-20 L-11,-230 Q14,-262 26,-226 L15,-20 Z', '#a8683a', 'M4,-210 V-40 M-6,-150 l12,8 M-4,-90 l14,-6') + '<g fill="#7a4020"><circle cx="0" cy="-180" r="6"/><circle cx="8" cy="-120" r="8"/><circle cx="-2" cy="-70" r="5"/></g>' + D.cloth('M-34,-24 H36 V-8 H-34 Z', '#c8a040') + D.line('M1,-8 V36', '#5a3018', 17) + D.line('M18,-190 q20,-10 24,-30', '#3f8a4a', 6) + `<g transform="translate(44,-226)">${[0, 72, 144, 216, 288].map((q) => `<ellipse transform="rotate(${q})" cx="0" cy="-12" rx="7" ry="11" fill="#f8a0c0" ${sk(2)}/>`).join('')}<circle r="6" fill="#ffd860"/></g>`;
export const panR = () => D.line('M0,40 V-90', O, 22) + D.line('M0,40 V-90', '#4a3a3a', 14) + `<ellipse cx="0" cy="-160" rx="74" ry="78" fill="#4a5068" ${sk(6)}/><ellipse cx="0" cy="-160" rx="54" ry="58" fill="#6a7290"/><path d="M-30,-190 q14,-18 36,-16" stroke="#c0c8e0" stroke-width="8" fill="none" stroke-linecap="round"/>`;
export const netR = (w = 240, h = 210) => { const L: string[] = []; for (let i = 0; i <= 6; i++) { const u = i / 6; L.push(`M${lerp(-w / 2, w / 2, u)},${-h / 2 + Math.sin(u * 3.14) * 24} Q${lerp(-w / 2, w / 2, u) * 0.86},0 ${lerp(-w / 2, w / 2, u)},${h / 2 - Math.sin(u * 3.14) * 20}`, `M${-w / 2},${lerp(-h / 2, h / 2, u)} Q0,${lerp(-h / 2, h / 2, u) + 26} ${w / 2},${lerp(-h / 2, h / 2, u)}`); } return `<path d="${L.join(' ')}" fill="none" stroke="${O}" stroke-width="9"/><path d="${L.join(' ')}" fill="none" stroke="#e8d0a0" stroke-width="5"/>`; };
/** a robber as a parcel in his own net */
export const parcel = () => { const c = 'M-74,-330 C-120,-240 -112,-60 -90,0 Q0,24 90,0 C112,-60 120,-240 74,-330 Q0,-366 -74,-330 Z'; return `<clipPath id="pcl"><path d="${c}"/></clipPath><g clip-path="url(#pcl)">${D.T(0, -170, [1.15, 1.9], netR(230, 220))}</g><path d="${c}" fill="none" stroke="#e8d0a0" stroke-width="10"/>` + D.line('M-108,-200 Q0,-168 108,-200 M-104,-90 Q0,-58 104,-90', '#c9502e', 13) + D.cloth('M0,-182 C-50,-230 -70,-170 0,-176 C70,-170 50,-230 0,-182 Z', '#c9502e'); };
export const ropeG = (sag = 60, c = '#e8d0a0') => `<path d="M-420,0 Q0,${sag} 420,0" fill="none" stroke="${O}" stroke-width="19"/><path d="M-420,0 Q0,${sag} 420,0" fill="none" stroke="${c}" stroke-width="12"/><path d="M-420,0 Q0,${sag} 420,0" fill="none" stroke="#a8804a" stroke-width="12" stroke-dasharray="5 16"/>`;
export const rockB = (k = 1, c = '#b87050') => D.T(0, 0, k, D.cloth('M-240,40 C-260,-120 -190,-300 -80,-340 C20,-370 90,-300 150,-290 C230,-260 260,-90 240,40 Z', c, 'M-150,-250 Q-110,-120 -160,20 M-20,-330 Q20,-160 -10,30 M130,-270 Q110,-120 150,20', 'M-190,-160 Q-140,-280 -70,-310'));
export const hornS = () => D.T(-60, 0, 1.25, D.horn) + D.line('M-54,4 C-90,50 40,70 88,30', '#c9923a', 7);
export const ringS = (k = 1) => `<ellipse rx="${26 * k}" ry="${17 * k}" fill="none" ${sk(16 * k)}/><ellipse rx="${26 * k}" ry="${17 * k}" fill="none" stroke="#e0a030" stroke-width="${9 * k}"/>` + D.cloth(`M${-15 * k},${-22 * k} L0,${-38 * k} L${15 * k},${-22 * k} L0,${-9 * k} Z`, '#5cc4de');
export const twz = () => D.cloth('M-60,-6 L40,-12 L48,-4 L-56,2 Z', '#c0c8d8') + D.cloth('M-60,4 L40,14 L48,6 L-56,0 Z', '#a8b0c8');
export const lidJ = () => `<ellipse rx="120" ry="40" fill="#c89a50" ${sk(6)}/><ellipse rx="94" ry="28" cy="-6" fill="#e8c888"/>` + D.cloth('M-62,2 L66,-22 L70,-14 L-58,12 Z', '#6a3a2a');
/** the desert by day or night with the big rock on the left */
export const Camp: React.FC<any> = ({ f, night = 0, mood, rock = 1, back, children }) => <Desert f={f} mood={mood || (night ? NIGHT : HOT)} sun={!night}>{back}{rock ? <Raw x={-620} y={60} d={() => rockB(1.5, night ? '#6a5080' : '#b87050')} /> : null}{children}</Desert>;
/** Peanut under his blanket. feet at x-210, head at x+190 */
export const Pea: React.FC<any> = ({ f, x = 0, y = 170, o = {}, shiver = 0, bl = 1, fat = 1, sit = 0, thorn = 1 }) => { const j = Math.sin(f * 1.9) * 3.4 * shiver; return <g transform={`translate(${x + j},${y})`}><Raw d={() => D.cloth('M-250,14 Q-20,-14 260,8 L276,46 Q0,64 -262,46 Z', '#8a5a7a', 'M-200,30 H200')} />{sit ? null : <Raw x={196} y={6} d={() => D.cloth('M-60,-10 C-70,-44 70,-46 64,-8 C70,26 -64,28 -60,-10 Z', '#d8c39a')} />}<g transform={`translate(-210,0) rotate(88)`}><Tn f={f} n={44} x={0} y={0} s={0.96} o={{ ...EMO.neutral, open: 0, lids: 1, c: { y: '#d8b070', b: '#d8b070', sk: '#b57c54', st: '#a8683a' }, bald: 1, lhx: -40, lhy: -200, rhx: 44, rhy: -200, ...o }} /></g>{bl > 0 && <Raw d={() => D.cloth(`M-150,-56 C-60,-${84 + Math.sin(f / 11) * 4} 40,-${84 + Math.sin(f / 11) * 4} 96,-62 L104,42 Q-20,64 -156,48 Z`, '#c98a4a', 'M-120,-20 L80,-26 M-124,14 L84,8') + '<path d="M-140,-38 L96,-46 M-146,30 L100,26" stroke="#a83a2c" stroke-width="11" fill="none"/>'} />}<Raw x={-206} y={-10} d={() => fat ? D.cloth('M60,30 C0,40 -44,34 -52,4 C-70,-40 -66,-82 -40,-88 C-14,-90 -6,-50 6,-34 C30,-30 56,-26 62,-10 Z', '#c87058', 'M-34,-40 Q-20,-10 10,4') + [0, 1, 2, 3].map((i) => `<circle cx="${-54 + i * 13}" cy="${-90 - (i < 2 ? 4 : -2)}" r="${10 - i}" fill="#c87058" ${sk(3)}/>`).join('') + (thorn ? '<path d="M-60,-36 L-86,-44" stroke="#3a2010" stroke-width="7" stroke-linecap="round"/>' : '') : D.cloth('M60,26 C10,34 -36,30 -42,4 C-54,-30 -50,-66 -32,-70 C-14,-72 -8,-44 4,-30 C28,-26 56,-22 62,-8 Z', '#b57c54') + D.cloth('M-52,-46 C-30,-56 -14,-52 -4,-38 L6,20 C-14,32 -36,28 -46,10 Z', '#fff4dc', 'M-46,-24 L0,-20 M-44,-2 L4,0')} /></g>; };
export const lampO = (f: number) => D.cloth('M-34,0 C-30,-40 30,-40 34,0 Q0,14 -34,0 Z', '#c89040') + D.cloth('M-24,-34 C-30,-80 30,-80 24,-34 Z', '#ffe9a0') + D.line('M-26,-70 Q0,-112 26,-70', '#8a5a20', 7) + `<ellipse cy="-52" rx="8" ry="${14 + Math.sin(f / 3) * 3}" fill="#ff9a3a"/>`;
export const LG: React.FC<any> = ({ f, x, y, o = 0.5 }) => <><Glow x={x} y={y - 50} r={330} color="#ffb850" o={o} /><Raw x={x} y={y} d={() => lampO(f)} /></>;
export const btn = () => `<circle r="30" fill="#e8c860" ${sk(6)}/><circle cx="-8" cy="-8" r="5" fill="${O}"/><circle cx="8" cy="8" r="5" fill="${O}"/>`;
/** wooden spoon */
export const spoonW = () => D.line('M0,90 V-40', O, 22) + D.line('M0,90 V-40', '#b8743a', 14) + D.cloth('M-28,-70 C-28,-110 28,-110 28,-70 C28,-36 -28,-36 -28,-70 Z', '#c8844a', 'M-10,-84 Q0,-60 12,-84');
