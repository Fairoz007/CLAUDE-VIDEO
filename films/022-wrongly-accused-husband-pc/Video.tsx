// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit22';
import { Balcony, Calls, Calm, DoorClosed, End, FatimaReads, Fiction, Hook, JacketReveal, LateDoor, MajidTypes, Nightstand1, NoName, NoSleep, PhoneSlide, Plan, Prep, Promoted, Ring, Rivals, Sorry, TenYears, TrustTree, WhoIsShe } from './shots22';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [Nightstand1, pt(1, 0.72)], [FatimaReads, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [TenYears, ps(4) - 0.3], [LateDoor, ps(5) - 0.15], [Balcony, pt(5, 0.5)],
  [NoName, ps(6) - 0.15], [NoSleep, ps(7) - 0.15],
  [PhoneSlide, ps(8) - 0.3], [WhoIsShe, pt(8, 0.55)], [Calm, ps(9) - 0.15], [Calls, ps(10) - 0.15],
  [Ring, ps(11) - 0.15], [JacketReveal, pt(11, 0.6)],
  [MajidTypes, ps(12) - 0.3], [Rivals, ps(13) - 0.15], [Plan, ps(14) - 0.15], [Prep, ps(15) - 0.15],
  [Sorry, ps(16) - 0.3], [Promoted, ps(17) - 0.15], [DoorClosed, pt(17, 0.55)],
  [TrustTree, ps(18) - 0.15], [End, ps(19) - 0.15],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
