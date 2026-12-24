// Small helpers for the forest scenes (Episode 39).
import React from 'react';
import { Raw } from './epkit';
import { Sf } from './duokit';
import { QueS } from './gardenkit';
import { EMO } from '../engine/acting';
import { La } from './actkit';
// @ts-ignore
import * as D from './lhdesign';
export const Ks = (p: any) => <Sf shod y={118} {...p} />;
export const Sword: React.FC<any> = ({ x, y, r = 0, s = 1 }) => <Raw x={x} y={y} r={r} s={s} d={() => D.cloth('M-12,-20 C-10,-150 6,-230 50,-300 C44,-200 36,-100 16,-20 Z', '#dfe6f4', 'M4,-40 C8,-130 20,-200 40,-260') + D.cloth('M-34,-24 H38 V-8 H-34 Z', '#d8a03a') + D.cloth('M-9,-8 H13 V40 H-9 Z', '#7a3a1a')} />;
/** Layan sits on the ground with crossed legs. tap 0..1 lifts one foot */
export const SitL: React.FC<any> = ({ f, x, tap = 0, id = 'sitl', ...r }) => <><clipPath id={id}><rect x={x - 400} y={-900} width={800} height={996} /></clipPath><g clipPath={`url(#${id})`}><La f={f} x={x} y={206} shadow={false} {...r} /></g><Raw x={x} y={124} d={() => '<ellipse cx="0" cy="8" rx="170" ry="18" fill="#1a1020" opacity=".18"/>' + D.limb([-50, -40], [-140, -20], [30, -2], 40, 36, 24, '#1f7a7a', 0) + D.T(46, -4, 1, D.cloth('M-20,12 C-26,-18 10,-22 30,-10 C56,-8 60,10 44,12 Z', '#a06a44')) + D.limb([50, -40], [144, -24 - tap * 16], [-30, 4 - tap * 10], 40, 36, 24, '#2a8a8a', 0) + D.T(-46, 2 - tap * 26, -1, D.cloth('M-20,12 C-26,-18 10,-22 30,-10 C56,-8 60,10 44,12 Z', '#a06a44'))} /></>;
export const Qn = ({ o = {}, ...p }: any) => <QueS staff={false} y={118} {...p} o={{ ...EMO.neutral, open: undefined, ...o }} />;
