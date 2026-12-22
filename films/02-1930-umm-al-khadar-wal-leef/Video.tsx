// Umm al-Khadar wal-Leef: the film. One or two shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Templates: grove.tsx (Grove, GProp, GStory, Pearl, GTitle) and shots.tsx from the Al-Qutrub kit (Room, Card, MapS).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, MapS, O, Room, tw } from './shots';
import { GProp, GStory, GTitle, Grove, Pearl } from './grove';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const YO = (a: string, x = -700, y?: number, sc?: number) => ['yousef', a, x, y, sc];
const LA = (a: string, x = -300, y?: number, sc?: number) => ['latifa', a, x, y, sc];
const SH = (a: string, x = 300, y?: number, sc?: number) => ['sharifa', a, x, y, sc];
const MO = (a: string, x = 300, y?: number, sc?: number) => ['mother', a, x, y, sc];
const OY = (a: string, x = -700, y?: number) => ['oldyousef', a, x, y];
const GR = (a: string, x = -200, y?: number) => ['grand', a, x, y];
const M = (i: number, a: string, x: number, y?: number) => ['b' + i, a, x, y];
/** the boy holding the lantern at x (pose 'hold'): the lantern hangs from his hand */
const LY = (x: number, b: any = 1) => ({ x: x + 104, y: 6, s: 0.55, b, swing: 8 });
const NT = (o: any = {}) => ({ k: 'night', ...o });
const DK = (o: any = {}) => ({ k: 'dusk', ...o });
const DY = (o: any = {}) => ({ k: 'day', ...o });
const HUT = (o: any = {}) => ({ k: 'night', lamp: { x: -200 }, bed: false, cradle: false, door: { x: 1150 }, cw: 2000, cx: 0, cy: -420, ...o }); // inside the hut by the oil lamp
const HOME = { x: -1500 };

// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Grove, { ...DK(), hut: HOME, who: [LA('walk', 300)], near: [-2200], v: 1, tags: [{ text: 'SUNSET', x: 0.5, y: 0.14, w: 'sunset' }] }], [Grove, { ...DK(), wind: 0.4, wind2: true, near: [2200], at: 'come', cw: 2200, v: 3 }]],
  2: [[Grove, { ...DK(), who: [YO('shout', -300)], cw: 2000, v: 0 }], [GProp, { kind: 'face', who: 'yousef', act: 'afraid', k: 'dusk', bg: '#3A2440', at: 'answered', v: 1 }]],
  3: [[Grove, { ...DK(), wind: 0.5, cy: -760, who: [YO('lookup', -500)], voice: { x: 400, y: -1080, w: 'voice' }, v: 4 }], [GProp, { kind: 'fronds', k: 'dusk', at: 'fronds', v: 2 }]],
  4: [[Grove, { ...DK(), hut: { x: -300 }, who: [YO('runl', 900)], cx: 200, v: 1 }], [Room, { ...HUT(), who: [SH('stare', 300)], at: 'grandmother', v: 0 }]],
  5: [[GProp, { kind: 'face', who: 'sharifa', act: 'whisper', k: 'night', bg: '#2A1A14', v: 0, tags: [{ text: 'UMM AL-KHADAR WAL-LEEF', x: 0.5, y: 0.14, w: 'umm' }] }]],
  6: [[GTitle, {}]],
  // 2. who she is
  7: [[GStory, { kind: 'khadar', v: 1, tags: [{ text: 'A legend', x: 0.5, y: 0.1, w: 'tales' }], name: { name: 'UMM AL-KHADAR WAL-LEEF', sub: 'of Gulf tales', w: 'umm' } }]],
  8: [[GStory, { kind: 'khadar', at2: 'tall', v: 3, tags: [{ text: 'FROND HAIR', x: 0.3, y: 0.2, w: 'fronds' }, { text: 'FIBRE BODY', x: 0.7, y: 0.2, w: 'fibre' }] }], [GStory, { kind: 'khadar', v: 0, at: 'body' }]],
  9: [[GStory, { kind: 'times', w1: 'noon', w2: 'sunset', v: 2 }], [Grove, { ...DK(), khadar: { x: 700, o: 0.35 }, at: 'dark', cw: 2600, v: 2 }]],
  10: [[GStory, { kind: 'names', v: 1, tags: [{ text: 'LOST', x: 0.78, y: 0.2, w: 'lost' }] }]],
  11: [[GStory, { kind: 'mother', v: 0, tags: [{ text: 'BAHRAIN', x: 0.25, y: 0.14, w: 'bahrain' }, { text: 'THE GULF', x: 0.75, y: 0.14, w: 'gulf' }] }], [Grove, { k: 'noon', houses: true, who: [MO('warn', -500), LA('walk', -100), YO('walk', 300)], at: 'little', cw: 2400, v: 1 }]],
  12: [[GStory, { kind: 'hmara', at2: 'hmarat', v: 3, tags: [{ text: 'HMARAT AL-QAYLA', x: 0.68, y: 0.16, w: 'hmarat' }] }]],
  // 3. the palm's voice
  13: [[Card, { q: true, v: 1, tags: [{ text: 'HER NAME', x: 0.5, y: 0.8, w: 'name' }] }]],
  14: [[GStory, { kind: 'name', join: 0, w1: 'khadar', w2: 'leef', v: 0 }]],
  15: [[GStory, { kind: 'name', join: 'palm', w1: 0, w2: 0, v: 2, stamp: { text: 'THE PALM ITSELF', w: 'itself', x: 0.5, y: 0.86, rot: -4 } }]],
  16: [[GStory, { kind: 'wind', v: 1, tags: [{ text: 'MOANS', x: 0.3, y: 0.16, w: 'moans' }, { text: 'WHISTLES', x: 0.7, y: 0.16, w: 'whistles' }] }], [Grove, { ...NT(), shadows: true, khadar: { x: 500, o: 0.3, walk: true }, wind: 0.6, at: 'shadow', cw: 2400, v: 3 }]],
  17: [[GStory, { kind: 'whisper', v: 3, tags: [{ text: 'PALMS THAT STORE VOICES', x: 0.5, y: 0.14, w: 'voices' }] }], [GProp, { kind: 'fronds', k: 'night', at: 'whispering', v: 3 }]],
  18: [[GStory, { kind: 'yard', move: 'edges', v: 2, tags: [{ text: 'AT THE EDGES', x: 0.5, y: 0.86, w: 'edges' }] }]],
  // 4. Bahrain, 1948
  19: [[MapS, { pins: ['bahrain'], mcx: -250, mcy: -300, mw: 1700, v: 2 }], [Grove, { ...DY(), near: [-2300], at: 'summer', v: 1, big: { text: 'BAHRAIN', sub: 'summer 1948', w: 'summer' } }]],
  20: [[Grove, { ...DY(), channel: 200, cw: 3000, v: 1, tags: [{ text: 'PALMS', x: 0.3, y: 0.16, w: 'palms' }, { text: 'SPRINGS', x: 0.7, y: 0.16, w: 'springs' }] }], [Grove, { ...DY(), channel: 230, cx: 800, cw: 1800, at: 'north', v: 0 }]],
  21: [[Pearl, { v: 1, tags: [{ text: 'PEARLING SEASON', x: 0.5, y: 0.14, w: 'pearling' }] }], [Grove, { ...DY(), houses: true, hut: { x: -600 }, who: [MO('look', 200), ['neigh', 'idle', 600]], at: 'months', cw: 2400, v: 1 }]],
  22: [[Grove, { ...DY(), hut: { x: 0 }, cy: -400, cw: 1700, v: 2 }], [Grove, { ...DY(), hut: { x: -700 }, who: [YO('talk', 300)], cx: -200, cw: 2200, v: 0, at: 'yousef', name: { name: 'YOUSEF', sub: 'eleven years old', w: 'yousef' } }]],
  23: [[Grove, { ...DY(), hut: { x: -900 }, who: [LA('smile', -200), MO('talk', 250), YO('idle', -500)], cx: -200, cw: 2200, v: 3, name: { name: 'LATIFA', sub: 'his sister, 6', w: 'latifa' } }], [Grove, { ...DY(), hut: { x: -900 }, who: [SH('nod', 0), LA('hold', -350)], cx: -200, cw: 2000, v: 1, at: 'sharifa', name: { name: 'SHARIFA', sub: 'their grandmother', w: 'sharifa' } }]],
  24: [[Card, { lantern: true, v: 1, stamp: { text: 'FICTION', w: 'imagined', x: 0.5, y: 0.3, rot: -6 }, tags: [{ text: 'Based on a legend', x: 0.5, y: 0.7, w: 'legend' }] }]],
  // 5. the third row
  25: [[Grove, { ...DY(), who: [YO('run', -900), LA('run', -400)], near: [2400], v: 1 }]],
  26: [[Grove, { ...DY(), channel: 230, who: [LA('wash', -200, 140)], cw: 1900, cy: -250, v: 2, tags: [{ text: 'SPRING CHANNEL', x: 0.5, y: 0.14, w: 'channel' }] }]],
  27: [[Grove, { ...DY(), who: [SH('warn', -500), YO('listen', 0), LA('afraid', 300)], rowtag: [1, 2, 3], cw: 2400, v: 0, stamp: { text: 'NOT PAST ROW 3', w: 'third', x: 0.72, y: 0.3, rot: -6 } }], [GProp, { kind: 'face', who: 'sharifa', act: 'warn', k: 'day', at: 'never', v: 0 }]],
  28: [[Grove, { ...DK(), khadar: { x: 1000, o: [0, 0.45, 'waiting', 30] }, who: [SH('warn', -800)], cw: 2800, v: 1 }]],
  29: [[GProp, { kind: 'face', who: 'yousef', act: 'laugh', k: 'day', v: 2 }], [Grove, { ...DY(), who: [YO('laugh', -300), LA('idle', 200)], at: 'afraid', cw: 1900, v: 1 }]],
  30: [[Grove, { ...DY(), wind: 0.6, wind2: true, who: [SH('hold', -100), LA('cling', 180)], cw: 1900, v: 3 }]],
  // 6. the goat
  31: [[Grove, { ...DY(), goat: { x: 350 }, who: [LA('smile', -150)], cw: 1800, v: 1, name: { name: 'ZAFRANA', sub: 'the little goat', w: 'zafrana' } }]],
  32: [[Grove, { ...DK(), goat: { x: [350, 1900, 'snapped', 50], run: true, rope: 1 }, who: [LA('shock', -300)], cw: 2400, v: 0, tags: [{ text: 'AUGUST', x: 0.5, y: 0.14, w: 'august' }] }], [GProp, { kind: 'goat', run: true, rope: 1, k: 'dusk', bg: '#3A2440', at: 'ran', v: 1 }]],
  33: [[Grove, { ...DK(), houses: true, hut: { x: -400 }, who: [MO('talk', 300), ['neigh', 'talk', 700]], cw: 2200, v: 1 }], [Room, { ...HUT({ k: 'dusk' }), who: [SH('pray', 300)], at: 'praying', v: 2 }], [GProp, { kind: 'jar', k: 'dusk', bg: '#3A2440', at: 'filling', v: 0 }]],
  34: [[Grove, { ...DK(), goat: { x: 1500, run: true }, who: [LA('run', -500)], v: 1, tags: [{ text: '"ZAFRANA!"', x: 0.35, y: 0.2, w: 'calling' }] }]],
  35: [[Grove, { ...DK(), who: [LA('run', -200)], rowtag: [1, 2, 3], cw: 2600, v: 3 }]],
  36: [[Grove, { ...DK(), wind: 0.02, cw: 3000, v: 2, stamp: { text: 'SILENCE', w: 'silent', x: 0.5, y: 0.3, rot: -4 } }]],
  // 7. the voice from the fronds
  37: [[Grove, { ...DK(), hut: { x: -1100 }, jar: -300, who: [YO('carry', -600)], cw: 2200, v: 0 }], [GProp, { kind: 'face', who: 'yousef', act: 'look', k: 'dusk', bg: '#3A2440', at: 'sister', v: 1 }]],
  38: [[Grove, { ...DK(), who: [YO('shout', -400)], wind2: true, v: 1, tags: [{ text: '"LATIFA!"', x: 0.4, y: 0.2, w: 'name' }] }]],
  39: [[Grove, { ...DK(), wind: 0.9, wind2: true, cy: -650, v: 4 }], [GProp, { kind: 'fronds', k: 'dusk', at: 'moaning', v: 1 }]],
  40: [[GProp, { kind: 'face', who: 'yousef', act: 'afraid', k: 'dusk', bg: '#2A1A30', v: 2 }]],
  41: [[Grove, { ...DK(), cy: -820, wind: 0.5, voice: { x: 0, y: -1100, w: 'voice' }, v: 4, tags: [{ text: '"LATIFA... LATIFA..."', x: 0.5, y: 0.16, w: 'latifa' }] }]],
  42: [[GProp, { kind: 'face', who: 'yousef', act: 'lookup', k: 'night', bg: '#1A1430', v: 0, tags: [{ text: 'NOT MOTHER', x: 0.25, y: 0.2, w: 'mothers' }, { text: 'NOT GRANDMOTHER', x: 0.75, y: 0.2, w: 'grandmothers' }] }]],
  // 8. the grandmother's word
  43: [[Room, { ...HUT(), who: [SH('check', 300), YO('runl', -500)], v: 1 }]],
  44: [[Room, { ...HUT(), who: [YO('point', -400), SH('listen', 350)], v: 3 }], [GProp, { kind: 'face', who: 'yousef', act: 'shout', k: 'night', bg: '#2A1A14', at: 'someone', v: 2 }]],
  45: [[GProp, { kind: 'face', who: 'sharifa', act: 'stare', k: 'night', bg: '#2A1A14', v: 2 }]],
  46: [[Room, { ...HUT(), who: [SH('whisper', 0)], cw: 1600, v: 0, tags: [{ text: 'UMM AL-KHADAR WAL-LEEF', x: 0.5, y: 0.14, w: 'umm' }] }]],
  47: [[GProp, { kind: 'lantern', b: [0, 1, 'lit', 20], hand: true, k: 'night', bg: '#2A1A14', v: 0 }], [Room, { ...HUT(), who: [SH('tell', 250), YO('hold', -350)], at: 'follow', v: 1, tags: [{ text: 'FOLLOW THE WATER', x: 0.5, y: 0.14, w: 'water' }] }]],
  48: [[Grove, { ...NT(), houses: true, hut: { x: -900 }, who: [SH('runl', 600)], cw: 2400, v: 1 }]],
  // 9. between the trunks
  49: [[Grove, { ...NT(), who: [YO('hold', -300)], lanterns: [LY(-300)], near: [1700], cx: -100, cw: 2000, v: 1 }]],
  50: [[Grove, { ...NT(), who: [YO('afraid', -600)], lanterns: [LY(-600)], near: [-1500, 900], cw: 2200, v: 0, tags: [{ text: 'A MAN?', x: 0.66, y: 0.24, w: 'man' }, { text: 'A HAND?', x: 0.34, y: 0.2, w: 'hand' }] }]],
  51: [[Grove, { ...NT(), channel: 240, who: [YO('hold', 0)], lanterns: [LY(0)], rowtag: [1, 2], cw: 2200, v: 1 }]],
  52: [[Grove, { ...NT(), wind: 0.02, who: [YO('hold', -200)], lanterns: [LY(-200)], rowtag: [3], cw: 2200, v: 2, stamp: { text: 'SILENCE', w: 'stopped', x: 0.7, y: 0.3, rot: -6 } }]],
  53: [[Grove, { ...NT(), khadar: { x: 1300, o: [0, 1, 'tall', 40] }, who: [YO('hold', -900)], lanterns: [LY(-900)], cw: 3000, v: 0 }]],
  54: [[Grove, { ...NT(), khadar: { x: 900 }, cx: 900, cy: -700, cw: 1500, v: 4 }]],
  // 10. the tall woman
  55: [[Grove, { ...NT(), khadar: { x: 1100 }, who: [YO('afraid', -800)], lanterns: [LY(-800)], cw: 2800, v: 1 }]],
  56: [[Grove, { ...NT(), khadar: { x: 1000, dir: -1, arm: [0, 1, 'raised', 30] }, who: [YO('stare', -900)], lanterns: [LY(-900)], cw: 2800, v: 0, tags: [{ text: '<- LEFT', x: 0.18, y: 0.3, w: 'left' }] }]],
  57: [[GProp, { kind: 'face', who: 'yousef', act: 'listen', k: 'night', bg: '#1A1430', v: 1, tags: [{ text: 'FOLLOW THE WATER', x: 0.5, y: 0.14, w: 'water' }] }]],
  58: [[Grove, { ...NT(), channel: 240, who: [YO('look', 0)], lanterns: [LY(0)], cry: { x: -1500 }, cw: 2600, v: 1 }], [Grove, { ...NT(), well: { x: -1400, open: 1 }, channel: false, cry: { x: -1500 }, cx: -1300, cw: 1700, at: 'crying', v: 2 }]],
  59: [[Grove, { ...NT(), who: [YO('runl', 400)], near: [-1200], wind2: true, cw: 2400, v: 3 }]],
  60: [[Grove, { ...NT(), who: [YO('look', -900)], lanterns: [LY(-900)], cx: 300, cw: 2600, v: 1, stamp: { text: 'GONE', w: 'darkness', x: 0.7, y: 0.3 } }]],
  // 11. the old well
  61: [[Grove, { ...NT(), well: { x: 500, open: 1 }, channel: false, cw: 3000, v: 2, tags: [{ text: 'THE OLD WELL', x: 0.6, y: 0.16, w: 'well' }] }], [GProp, { kind: 'well', at: 'dry', v: 1 }]],
  62: [[Grove, { k: 'gold', well: { x: 300, open: 0 }, channel: false, who: [M(1, 'load', -500), M(2, 'carry', 900)], cw: 2400, v: 1, tags: [{ text: 'LONG AGO', x: 0.5, y: 0.14, w: 'grandfathers' }] }]],
  63: [[Grove, { ...NT(), well: { x: 0, open: [0.2, 1, 'fallen', 40] }, channel: false, lanterns: [{ x: -600, y: 200, s: 0.6 }], cy: -100, cw: 1700, v: 2 }], [GProp, { kind: 'well', at: 'black', v: 0 }]],
  64: [[Grove, { ...NT(), well: { x: 700, open: 1 }, channel: false, who: [LA('scared', -200, 140)], goat: { x: -450, sit: true, s: 0.5 }, cry: { x: -260 }, lanterns: [{ x: -900, y: 230, s: 0.5 }], cw: 2200, v: 1, big: { text: '2', sub: 'steps', w: 'two', x: 0.82, y: 0.12 } }]],
  65: [[Grove, { ...NT(), well: { x: 700, open: 1 }, channel: false, who: [YO('hold', -350), LA('cling', -100, 140)], lanterns: [{ x: -900, y: 230, s: 0.5 }], cw: 2000, v: 0 }], [GProp, { kind: 'well', at: 'bottom', v: 2 }]],
  66: [[GProp, { kind: 'face', who: 'latifa', act: 'scared', k: 'night', bg: '#2A1A30', v: 1 }]],
  // 12. what Latifa said
  67: [[GProp, { kind: 'face', who: 'yousef', act: 'ask', k: 'night', bg: '#2A1A30', v: 3 }]],
  68: [[GStory, { kind: 'khadar', at2: 'tall', v: 1, tags: [{ text: 'TALLER THAN THE DOOR', x: 0.5, y: 0.12, w: 'door' }] }]],
  69: [[GStory, { kind: 'flash', step: 'stood', v: 2 }]],
  70: [[GStory, { kind: 'flash', step: 0.99, open: 'opened', v: 0, tags: [{ text: '"GO BACK"', x: 0.62, y: 0.18, w: 'back' }] }]],
  71: [[GStory, { kind: 'flash', step: 0.99, open: 1, sit: 'sit', v: 3, tags: [{ text: '"YOUR BROTHER IS COMING"', x: 0.5, y: 0.14, w: 'brother' }] }]],
  72: [[Grove, { ...NT(), well: { x: 900, open: 1 }, channel: false, who: [YO('look', -500), LA('sit', -150, 140)], goat: { x: 250, sit: true, s: 0.5, braid: 1 }, lanterns: [{ x: -900, y: 230, s: 0.5 }], cw: 2400, v: 1 }], [GProp, { kind: 'goat', sit: true, braid: [0, 1, 'rope', 30], k: 'night', at: 'rope', v: 0 }]],
  // 13. the men and the lanterns
  73: [[Grove, { ...NT(), lanterns: [{ x: -1500, y: -100, s: 0.4 }, { x: -900, y: -60, s: 0.4 }, { x: -300, y: -120, s: 0.4 }], cw: 3000, v: 1 }]],
  74: [[Grove, { ...NT(), who: [SH('walk', -1100), MO('walk', -600), M(1, 'walk', 0), M(2, 'walk', 500), M(3, 'walk', 1000)], lanterns: [{ x: 100, y: -170, s: 0.45 }, { x: 1100, y: -170, s: 0.45 }], cw: 3000, v: 3 }]],
  75: [[Grove, { ...NT(), well: { x: 0, open: 1 }, channel: false, who: [M(1, 'point', -800), M(2, 'shock', 700), M(3, 'grim', 1100)], lanterns: [{ x: -600, y: 220, s: 0.5 }, { x: 900, y: 220, s: 0.5 }], cw: 2800, v: 0, tags: [{ text: 'TWO STEPS', x: 0.5, y: 0.16, w: 'steps' }] }]],
  76: [[GProp, { kind: 'face', who: 'b1', act: 'grim', k: 'night', bg: '#1A1430', v: 1, big: { text: '1', sub: 'step', w: 'one', x: 0.8, y: 0.12 } }]],
  77: [[Grove, { ...NT(), who: [MO('tired', -200), LA('cling', 100, 140)], lanterns: [{ x: 500, y: 230, s: 0.5 }], cw: 2000, v: 1 }]],
  78: [[Grove, { ...NT(), well: { x: 300, open: 1 }, channel: false, who: [SH('sky', -300)], lanterns: [{ x: -700, y: 230, s: 0.5 }], cy: -520, cw: 2400, v: 4 }], [Grove, { ...NT(), cy: -850, wind: 0.4, khadar: { x: 500, o: 0.2 }, at: 'tops', v: 4 }]],
  // 14. stones on the well
  79: [[Grove, { k: 'dawn', well: { x: 400, open: 1 }, channel: false, who: [M(1, 'carry', -900), M(2, 'load', -400), M(3, 'carry', 1100)], cw: 2800, v: 1, tags: [{ text: 'MORNING', x: 0.5, y: 0.14, w: 'morning' }] }]],
  80: [[Grove, { ...DY(), well: { x: 0, open: 1, covered: [0, 1, 'covered', 60] }, channel: false, who: [M(2, 'mend', -800), M(3, 'mend', 800)], cw: 2400, v: 2 }]],
  81: [[Grove, { ...DY(), near: [-1500], who: [SH('talk', -400), YO('listen', 150)], cw: 1900, v: 0 }], [GProp, { kind: 'face', who: 'yousef', act: 'listen', k: 'day', at: 'never', v: 2 }]],
  82: [[GProp, { kind: 'face', who: 'sharifa', act: 'tell', k: 'day', v: 1, stamp: { text: 'TO KEEP YOU SAFE', w: 'safe', x: 0.5, y: 0.2, rot: -4 } }]],
  83: [[GStory, { kind: 'icons', g: [['well', 'wells'], ['channel', 'channels'], ['sun', 'noon']], v: 0 }]],
  84: [[GStory, { kind: 'icons', g: [['ears', 'careful'], ['tall', 'tall']], v: 2 }]],
  // 15. what science says
  85: [[Card, { glow: '#7AA8FF', v: 1, stamp: { text: 'SCIENCE', w: 'science', x: 0.5, y: 0.4, rot: -4 } }]],
  86: [[GProp, { kind: 'fronds', k: 'night', v: 0, tags: [{ text: 'FRONDS RUBBING', x: 0.5, y: 0.14, w: 'rubbing' }] }], [GStory, { kind: 'wind', at: 'echo', v: 3 }]],
  87: [[GStory, { kind: 'heat', v: 1, tags: [{ text: 'HEATSTROKE', x: 0.5, y: 0.14, w: 'heatstroke' }] }]],
  88: [[GStory, { kind: 'shadow', v: 2, tags: [{ text: 'MOVING SHADOWS', x: 0.5, y: 0.14, w: 'shadows' }] }]],
  89: [[GStory, { kind: 'face', at2: 'face', v: 0, tags: [{ text: 'SEEING FACES', x: 0.5, y: 0.12, w: 'face' }] }]],
  90: [[GStory, { kind: 'swap', w1: 'wind', w2: 'shadow', w3: 'frond', v: 1 }]],
  // 16. the fibre braid
  91: [[GProp, { kind: 'face', who: 'yousef', act: 'stare', k: 'day', v: 3 }]],
  92: [[GProp, { kind: 'rope', k: 'day', v: 1, tags: [{ text: 'THE OLD ROPE', x: 0.5, y: 0.14, w: 'snapped' }] }]],
  93: [[GProp, { kind: 'braid', t: [0.1, 1, 'braid', 50], k: 'day', v: 0, tags: [{ text: 'FIBRE', x: 0.3, y: 0.2, w: 'fibre' }, { text: 'GREEN LEAF', x: 0.7, y: 0.2, w: 'leaf' }] }]],
  94: [[Grove, { ...DY(), hut: { x: 900 }, who: [YO('ask', -600), MO('no', -100), SH('no', 350)], cw: 2200, v: 1 }], [Grove, { ...DY(), who: [YO('ask', -700), M(1, 'shrug', -100), M(2, 'no', 400)], at: 'men', cw: 2200, v: 3 }]],
  95: [[Grove, { ...DY(), goat: { x: 300, sit: true, s: 0.55, braid: 1 }, who: [LA('smile', -100), YO('listen', -600)], cw: 1800, v: 0 }], [GProp, { kind: 'face', who: 'latifa', act: 'smile', k: 'day', at: 'simply', v: 1 }]],
  96: [[GProp, { kind: 'box', lid: [1, 0, 'box', 40], k: 'day', bg: '#3A2A20', v: 2 }]],
  // 17. the last palm
  97: [[Grove, { ...DY(), modern: true, cars: false, palmx: -900, cw: 3000, v: 1, tags: [{ text: 'THE YEARS PASSED', x: 0.5, y: 0.14, w: 'years' }] }]],
  98: [[Grove, { ...NT(), modern: true, palmx: 1800, cw: 3000, v: 0 }]],
  99: [[Grove, { ...DK(), modern: true, cars: false, palmx: 700, who: [OY('sit', -500)], cw: 2400, v: 1, name: { name: 'YOUSEF', sub: 'eighty years old', w: 'eighty' } }], [Grove, { ...DK(), modern: true, cars: false, palmx: 0, cy: -560, cw: 1600, at: 'single', v: 4 }]],
  100: [[Grove, { ...DK(), modern: true, cars: false, palmx: 900, who: [GR('point', -100), OY('listen', -650)], cw: 2400, v: 3 }], [GProp, { kind: 'face', who: 'grand', act: 'point', k: 'dusk', bg: '#3A2440', at: 'tall', v: 0 }]],
  101: [[Grove, { ...NT(), modern: true, palmx: 700, khadar: { x: 1000, o: 0.3 }, cw: 2800, v: 1, tags: [{ text: 'CARS', x: 0.5, y: 0.82, w: 'cars' }] }]],
  102: [[GProp, { kind: 'box', lid: [0, 1, 'opened', 30], glowg: [0, 1, 'green', 30], k: 'night', bg: '#2A1A14', v: 0 }]],
  103: [[Grove, { ...DK(), modern: true, cars: false, palmx: 300, khadar: { x: 650, o: 0.25 }, cy: -500, cw: 2200, v: 4 }], [GProp, { kind: 'braid', green: 1, k: 'night', at: 'children', v: 2 }]],
  104: [[Grove, { ...DK(), wind: 0.4, cy: -760, voice: { x: 0, y: -1080, w: 'name' }, v: 4 }], [GTitle, { at: 'afraid' }]],
};

const LIST: [React.FC<{ start: number; end: number }>, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[Card, { v: p.n % 4 }]];
  let last = -1;
  bs.forEach(([Tm, o], i) => {
    if (i > 0 && p.dur < 3.2) return; // too short for two shots
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3, o.at ? tw(p.n, o.at, 0.5) - 0.1 : p.start + p.dur * (i / bs.length)));
    if (i > 0 && t0 - last < 1.3) return; // keep every shot at least 1.3 s
    last = t0;
    LIST.push([Tm({ ...o, n: p.n } as O), t0]);
  });
}
LIST.sort((a, b) => a[1] - b[1]);

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#140E20' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
