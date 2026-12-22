// The Dr. Sheikh sample: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, cue, pe, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { AtTop, Climb, Cutting, EndCard, Face, Healer, Mask, Ruler, SkyDown, Snap, Street, Thread, Tie, Title, Wood } from './shots';
const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [SkyDown, 0], [Cutting, cue(1, 'someone') - 0.12], [Street, ps(2) - 0.15], [Thread, cue(2, 'every') - 0.1],
  [Snap, ps(3) - 0.12], [Wood, ps(4) - 0.12], [Tie, ps(5) - 0.12], [Healer, cue(5, 'back') + 0.22], [Ruler, cue(6, 'a', 1) - 0.02], [Mask, cue(6, 'removes') - 0.08],
  [Title, ps(7) - 0.25], [Climb, ps(8) - 0.12], [AtTop, cue(8, 'to', 1) - 0.1], [Face, ps(9) - 0.45], [EndCard, pe(9) + 0.45],
];
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
