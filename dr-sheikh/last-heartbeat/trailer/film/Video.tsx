// The trailer: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, cue, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { Again, Belly, Buried, Camel, City, EchoShot, King, Lamps, Light, Listen, Queen, ShowMe, Stamp, Step, Title, TrueV } from './shots';
const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [City, 0], [Lamps, cue(1, 'one') - 0.12], [King, ps(2) - 0.12], [Listen, ps(3) - 0.12], [Stamp, ps(4) - 0.12], [Again, ps(5) - 0.08], [Belly, ps(6) - 0.05], [Step, ps(7) - 0.12],
  [Queen, ps(8) - 0.1], [ShowMe, ps(9) - 0.12], [Light, ps(10) - 0.1], [TrueV, ps(11) - 0.12], [Camel, ps(12) - 0.1], [Buried, ps(13) - 0.1], [EchoShot, ps(14) - 0.15], [Title, ps(15) - 0.1],
];
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
