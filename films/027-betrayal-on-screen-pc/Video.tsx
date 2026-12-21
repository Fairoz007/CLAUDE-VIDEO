// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit27';
import { Asleep, Before, Chats, EightYears, Empty, End, Fiction, Heart, HisWords, Hook, LockCode, Message, Moral, Morning, NeverCame, NightHand, OneLine, OnlyScreen, Reads, Stranger, Unlocked, Waits, Window } from './shots27';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [Asleep, pt(1, 0.55)], [Message, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [EightYears, ps(4) - 0.3], [Empty, ps(5) - 0.15], [Stranger, ps(6) - 0.15],
  [NightHand, ps(7) - 0.3], [LockCode, ps(8) - 0.15], [Unlocked, ps(9) - 0.15],
  [Reads, ps(10) - 0.3], [Chats, pt(10, 0.4)], [OneLine, ps(11) - 0.15], [HisWords, pt(11, 0.45)],
  [Morning, ps(12) - 0.3], [OnlyScreen, ps(13) - 0.15], [Heart, ps(14) - 0.15], [Before, ps(15) - 0.15],
  [Window, ps(16) - 0.3], [Waits, ps(17) - 0.15], [NeverCame, pt(17, 0.6)],
  [Moral, ps(18) - 0.15], [End, pt(18, 0.7)],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
