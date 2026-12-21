// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit23';
import { Alone, Anniversary, Calm, Colleague, Dinner, End, Engraved, Engraving, Fiction, Goldsmith, Hook, Leaves, Meetings, Moral, NeverNoura, NotHer, Opens, PaysRest, RingDown, ToShop, TwelveYears, WrongNumber } from './shots23';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [Engraved, pt(1, 0.45)], [NotHer, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [TwelveYears, ps(4) - 0.3], [Meetings, ps(5) - 0.15], [Anniversary, ps(6) - 0.15],
  [ToShop, ps(7) - 0.3], [Goldsmith, ps(8) - 0.15], [WrongNumber, pt(8, 0.62)], [Engraving, ps(9) - 0.15], [PaysRest, ps(10) - 0.15],
  [Dinner, ps(11) - 0.3], [Opens, ps(12) - 0.15], [Colleague, ps(13) - 0.15], [Calm, ps(14) - 0.15],
  [RingDown, ps(15) - 0.3], [Leaves, pt(15, 0.5)], [Alone, ps(16) - 0.15], [NeverNoura, ps(17) - 0.15],
  [Moral, ps(18) - 0.15], [End, ps(19) - 0.15],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
