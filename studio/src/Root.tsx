import React from 'react';
import {Composition} from 'remotion';
import {StoryVideo} from './engine/Video';
import type {Plan} from './engine/types';

const demo: Plan = {
  id: 'demo', fps: 30, duration: 24,
  scenes: [{from: 0, to: 8, title: 'a'}, {from: 8, to: 16, title: 'b'}, {from: 16, to: 24, title: 'c'}],
  shots: [
    {from: 0, to: 4, set: 'map', map: {focus: [47.5, 29.5], span: 12, highlight: ['KWT'], red: ['IRQ'], arrows: [{from: [46.5, 31.2], to: [47.9, 29.4]}], pins: [{at: [47.98, 29.37], label: 'الكويت'}]}, card: {date: '2 أغسطس 1990'}},
    {from: 4, to: 8, set: 'city', light: 'dawn', fx: ['tanks', 'helis'], props: ['mosque', 'towers'], cast: [{role: 'man', act: 'worried', face: 'worried', x: -2, z: 4}, {role: 'woman', act: 'stand', face: 'worried', x: 0, z: 4.4}], crowd: 6},
    {from: 8, to: 12, set: 'desert', light: 'smoke', fx: ['fires', 'firefighters'], cast: [{role: 'worker', act: 'point', x: 2, z: 3}]},
    {from: 12, to: 16, set: 'room', light: 'day', props: ['documents', 'map_wall'], cast: [{role: 'diplomat', act: 'talk', x: -1.2, z: -0.2}, {role: 'officer', act: 'stand', face: 'stern', x: 1.2, z: -0.2}]},
    {from: 16, to: 20, set: 'city', light: 'day', fx: ['flags'], cast: [{role: 'man_red', act: 'cheer', face: 'happy', flag: 'kuwait', x: -1, z: 4}, {role: 'kid', act: 'cheer', face: 'happy', flag: 'kuwait', x: 1, z: 4.5}], crowd: 16},
    {from: 20, to: 24, set: 'title', light: 'golden', card: {title: 'اختفت في ساعات', date: '1990', pos: 'center'}},
  ],
};

export const Root: React.FC = () => (
  <>
    <Composition id="Story" component={StoryVideo as any} width={1920} height={1080} fps={30} durationInFrames={30 * 24}
      defaultProps={{plan: demo}}
      calculateMetadata={({props}: any) => ({durationInFrames: Math.ceil(props.plan.duration * props.plan.fps), fps: props.plan.fps})} />
  </>
);
