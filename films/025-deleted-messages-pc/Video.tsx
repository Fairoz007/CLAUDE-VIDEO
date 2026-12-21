// The film: every shot in order. A shot runs from its start to the next shot's start.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { pt } from './kit25';
import { Answers, AwakeMsg, Beside, Birthday, ChatName, Deleted, Eleven, End, Fiction, Gallery, Hook, InCar, Leaves, Memory, NoWord, OnlyPhotos, Opens, Parents, Pays, Peace, Question, Splash, TariqShock, TariqShrug, ToShop, Wraps, YusufCall } from './shots25';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Hook, 0], [YusufCall, pt(1, 0.4)], [OnlyPhotos, ps(2) - 0.15], [Fiction, ps(3) - 0.2],
  [Splash, ps(4) - 0.3], [ToShop, pt(4, 0.5)], [TariqShrug, ps(5) - 0.15], [Birthday, ps(6) - 0.15],
  [InCar, ps(7) - 0.3], [Gallery, ps(8) - 0.15], [ChatName, pt(8, 0.5)], [Eleven, ps(9) - 0.15], [Answers, ps(10) - 0.1],
  [Beside, ps(11) - 0.15], [Pays, ps(12) - 0.3], [Wraps, ps(13) - 0.15], [Opens, ps(14) - 0.15], [Question, pt(14, 0.45)],
  [AwakeMsg, ps(15) - 0.15], [TariqShock, pt(15, 0.85)], [NoWord, pt(16, 0.3)], [Leaves, ps(17) - 0.15], [Parents, pt(17, 0.6)],
  [Deleted, ps(18) - 0.15], [Memory, pt(18, 0.55)], [Peace, ps(19) - 0.15], [End, pt(19, 0.7)],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
