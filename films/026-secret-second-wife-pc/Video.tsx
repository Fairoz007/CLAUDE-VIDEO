// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit26';
import { Alone, Calm, Contract, Dignity, Drawer, End, Fiction, Freezes, HisName, Hook, Lease, NextThu, NoShout, OnTop, Packs, Postman, SecondHome, TenYears, Thursday, ToCourt, Transfers, Trip, Whim } from './shots26';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [Postman, pt(1, 0.45)], [Contract, ps(2) - 0.15], [HisName, pt(2, 0.6)], [Fiction, ps(3) - 0.2],
  [TenYears, ps(4) - 0.3], [Trip, ps(5) - 0.15], [Packs, ps(6) - 0.15],
  [Drawer, ps(7) - 0.3], [Lease, ps(8) - 0.15], [Transfers, ps(9) - 0.15], [SecondHome, ps(10) - 0.15],
  [Thursday, ps(11) - 0.3], [OnTop, ps(12) - 0.15], [Freezes, ps(13) - 0.15], [Whim, ps(14) - 0.15], [Calm, ps(15) - 0.15],
  [NoShout, ps(16) - 0.3], [ToCourt, ps(17) - 0.15], [NextThu, ps(18) - 0.15], [Alone, pt(18, 0.4)],
  [Dignity, ps(19) - 0.15], [End, pt(19, 0.6)],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
