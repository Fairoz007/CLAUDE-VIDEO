// The one look back to the boat of episode 4: Jaber with his eyes shut, listening.
import React from 'react';
import { EMO } from '../engine/acting';
import { Fig, Glow, Raw } from './epkit';
import { FrontSea, OpenSea, SandFinger, boatBack, boatFront } from './seakit';
export const Below: React.FC<{ f: number }> = ({ f }) => <OpenSea f={f}>{[-330, -90, 220, 430].map((x, i) => <SandFinger key={i} x={x} y={140} h={860 + (i % 2) * 60} bend={(x > 60 ? -1 : 1) * 230} f={f} c="#837c92" wet={1} />)}<Raw d={() => boatBack(12)} /><Fig who={2} shadow={false} x={90} y={10} s={0.98} frame={f} pose={{ ...EMO.worried, lids: 1, blink: 1, headTilt: 7, lhx: -86, lhy: -210, rhx: -10, rhy: -250 }} handL="open" handR="open" /><Glow x={0} y={-60} r={200} color="#FFC83C" o={0.4} /><Fig who="layan" shadow={false} x={-20} y={-10} s={1.06} frame={f} pose={{ ...EMO.worried, open: 0, glow: 0.7, headTilt: 8, eyeY: -0.6, lhx: -20, lhy: -260, rhx: 30, rhy: -270 }} /><Raw d={() => boatFront(1)} /><FrontSea f={f} /></OpenSea>;
