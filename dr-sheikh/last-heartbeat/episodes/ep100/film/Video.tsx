// EPISODE 100: every shot in order. A shot runs from its start to the next shot's start; the film cuts to black after the last look.
import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { END, pe, ps } from '../engine/time';
import { Captions, DISP } from '../engine/text';
import SHORTS from './shorts.json';
import { LIST } from './shots';
export { LIST } from './shots';
const F = (s: number) => Math.round(s * 30);
export const BLACK = Math.min(pe(83) + 2, END);
/** vertical only: each of the 12 Shorts carries its title and its place in the episode */
const Hooks: React.FC = () => { const { width, height } = useVideoConfig(); if (width > height) return null; return <>{(SHORTS as any[]).map((q, i) => { const a = i ? ps(q.a) - 0.2 : 0, b = i + 1 < SHORTS.length ? ps((SHORTS as any[])[i + 1].a) - 0.2 : BLACK; return <Sequence key={i} from={F(a)} durationInFrames={F(b) - F(a)}><div style={{ position: 'absolute', top: 96, width: '100%', textAlign: 'center', fontFamily: DISP, fontSize: 34, color: '#FFC83C', WebkitTextStroke: '9px #1a1020', paintOrder: 'stroke' } as any}>DR. SHEIKH · EPISODE 100 · {q.n}/12</div><Sequence durationInFrames={Math.min(125, F(b) - F(a))}><div style={{ position: 'absolute', top: 180, width: '100%', textAlign: 'center', fontFamily: DISP, fontSize: 84, lineHeight: 1.05, color: '#FFF6E0', WebkitTextStroke: '15px #1a1020', paintOrder: 'stroke' } as any}><div style={{ padding: '0 110px' }}>{q.hook}</div></div></Sequence></Sequence>; })}</>; };
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : BLACK; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Sequence from={F(BLACK)} durationInFrames={F(END) - F(BLACK) + 30}><AbsoluteFill style={{ background: '#05060F' }} /></Sequence>
    <Captions />
    <Hooks />
  </AbsoluteFill>
);
