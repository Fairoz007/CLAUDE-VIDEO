// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, cue, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { Attack, Burn, Captain, Century, Chase, Empire, End, Forgot, Free, Hook, Jan, Map1507, Mombasa, Name, Spoil, Strange, Sultan, Talk, TwoForts, Walls, Writes } from './shots';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Empire, 0], [TwoForts, cue(1, 'two') - 0.1], [Hook, cue(1, 'all') - 0.1],
  [Map1507, ps(2) - 0.15], [Burn, ps(3) - 0.12], [Century, ps(4) - 0.12], [Forgot, ps(5) - 0.12],
  [Sultan, ps(6) - 0.12], [Walls, ps(7) - 0.1], [Strange, ps(8) - 0.2], [Captain, ps(9) - 0.15], [Name, ps(10) - 0.12],
  [Talk, ps(11) - 0.15], [Writes, ps(15) - 0.15], [Spoil, cue(15, 'and') - 0.1], [Jan, ps(16) - 0.15],
  [Attack, ps(17) - 0.12], [Free, ps(18) - 0.12], [Chase, ps(19) - 0.15], [Mombasa, cue(19, 'all') - 0.1], [End, ps(20) - 0.15],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
