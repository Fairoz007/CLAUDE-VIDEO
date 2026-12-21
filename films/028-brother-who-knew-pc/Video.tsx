// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit28';
import { Arrives, Asma, Begs, Calm, End, Fiction, Friday, Hands, Hook, Hug, Knew, Lays, LeftBehind, Leaves, Moral, Pale, Partners, Proof, Rows, Same, Smile, Trip } from './shots28';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [Hands, pt(1, 0.6)], [Smile, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [Partners, ps(4) - 0.3], [Asma, ps(5) - 0.15],
  [Proof, ps(6) - 0.3], [Rows, ps(7) - 0.15], [Trip, ps(8) - 0.15],
  [Lays, ps(9) - 0.3], [Pale, ps(10) - 0.15], [Friday, ps(11) - 0.15], [Begs, ps(12) - 0.15],
  [Arrives, ps(13) - 0.3], [Same, ps(14) - 0.15], [Calm, ps(15) - 0.15], [Knew, ps(16) - 0.15],
  [Leaves, ps(17) - 0.3], [LeftBehind, pt(17, 0.6)], [Hug, ps(18) - 0.15],
  [Moral, ps(19) - 0.15], [End, pt(19, 0.75)],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
