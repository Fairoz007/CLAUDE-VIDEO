// the captain lying on a table (Episodes 50 and 51)
import React from 'react';
import { EMO } from '../engine/acting';
import { Cap } from './actkit';
export const LieC: React.FC<any> = ({ f, x = -250, y = -122, o = {} }) => <g transform={`translate(${x + 215},${y}) rotate(-90)`}><Cap f={f} x={0} y={0} shield={false} shadow={false} o={{ ...EMO.neutral, open: 0, lhx: -80, lhy: -200, rhx: 60, rhy: -260, ...o }} /></g>;
