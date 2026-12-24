// Layan with the bandage on her foot (Episodes 51 and later)
import React from 'react';
import { Raw } from './epkit';
import { La } from './actkit';
// @ts-ignore
import * as D from './lhdesign';
export const band = (x: number, y: number, s = 1) => D.T(x, y, s, D.cloth('M-34,-34 C-10,-40 20,-40 32,-32 L46,-6 C46,8 -20,12 -36,4 Z', '#f0f6ff', 'M-20,-36 L-16,6 M2,-38 L10,6 M22,-36 L32,2'));
/** standing: the bandage follows her right foot. walking (o.rfx known): it follows the step */
export const LaB: React.FC<any> = ({ f, x, y = 140, o = {}, g = 0, ...r }) => <><La f={f} x={x} y={y} g={g} o={o} {...r} /><Raw x={x + (o.rfx === undefined ? 36 : 26 + o.rfx)} y={y + (o.rfy || 0)} s={0.9} d={() => band(0, 0)} /></>;
