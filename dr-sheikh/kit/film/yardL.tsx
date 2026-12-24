// Layan with her bandaged foot, moved as one body (jump, fall, turn).
import React from 'react';
import { LaB } from './laykit';
export const Ld: React.FC<any> = ({ f, x = 0, y = 120, r = 0, up = 0, g = 0.2, sx = 1, o = {} }) => <g transform={`translate(${x},${y - up})`}><g transform={`rotate(${r} 0 -170) scale(${sx},1)`}><LaB f={f} x={0} y={0} g={g} shadow={up < 4} o={o} /></g></g>;
