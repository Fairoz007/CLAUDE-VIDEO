// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit24';
import { AloneCar, CafeMeet, Corner, Empty, End, Fiction, Flip, HairpinS, Hid, Hook, HudaLooks, KeyNote, Lied, Lipstick, MorningCar, NextMorning, Number, Photos, Reply, Saeed, SeatBack, Silent, Tall, Tuck, VisorS, Writes } from './shots24';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [HudaLooks, pt(1, 0.55)], [Tall, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [Saeed, ps(4) - 0.3], [VisorS, ps(5) - 0.15], [Lipstick, pt(5, 0.55)], [HairpinS, ps(6) - 0.15],
  [Silent, ps(7) - 0.3], [Writes, ps(8) - 0.15], [Tuck, pt(8, 0.5)], [NextMorning, ps(9) - 0.15], [Flip, pt(9, 0.55)],
  [Reply, ps(10) - 0.15], [Number, ps(11) - 0.3], [CafeMeet, ps(12) - 0.15], [Photos, pt(12, 0.55)], [Lied, ps(13) - 0.15],
  [Corner, ps(14) - 0.3], [Empty, pt(14, 0.6)], [MorningCar, ps(15) - 0.3], [SeatBack, pt(15, 0.5)],
  [KeyNote, ps(16) - 0.15], [AloneCar, pt(16, 0.75)], [Hid, ps(17) - 0.15], [End, ps(18) - 0.15],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
