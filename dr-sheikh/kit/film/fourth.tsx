// The fourth landing with the Hammer, as in Episode 96, for later episodes.
import React from 'react';
import { Glow, Raw } from './epkit';
import { Ham } from './hammerkit';
import { Stair } from './stairkit';
import { calmE, wallH } from './hugkit';
const HX = 420, HY = 150;
export const Four: React.FC<any> = ({ f, h = {}, d = 0.4, cal, warm = 0.6, children }) => <Stair f={f} dp={0.5} warm={warm} wx={-300} wy={-200}><Glow x={880} y={-560} r={620} color="#ff7a6a" o={0.5 * d} /><Raw x={880} y={-560} d={() => wallH(d, f)} /><Ham f={f} x={HX} y={HY} s={1} look={0.5} {...h} />{cal !== undefined && <g transform={`translate(${HX},${HY + (h.crouch || 0) * 210})`}><g transform={`rotate(${(h.tilt || 0) * 0.4} 0 -400) rotate(${h.tilt || 0} 0 -1000)`}><Raw d={() => calmE(cal, h.look ?? 0.5)} /></g></g>}{children}</Stair>;
