// Umm al-Subyan: the film. One or two shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in umkit.tsx (+ darakit, gulfkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, MapS, O, Prop, Room, Story, Title, Village, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MY = (a: string, x = -450, y?: number, sc?: number) => ['maryam', a, x, y, sc];
const MP = (a: string, x = -450, y?: number) => ['maryamp', a, x, y];
const UH = (a: string, x = -800, y?: number) => ['ummhamad', a, x, y];
const SH = (a: string, x = 300, y?: number) => ['shamsa', a, x, y];
const HM = (a: string, x = 500, y?: number) => ['hamad', a, x, y];
const W = (i: number, a: string, x: number, y?: number) => ['w' + i, a, x, y];
// the room at night: bed and pillow (knife), hanging cradle with beads, the door on the right, the lamp on the left
const RN = (o: any = {}) => ({ k: 'night', lamp: { x: -1000 }, bed: { x: -420 }, cradle: { x: 250, baby: true, beads: true }, door: { x: 820 }, cw: 2100, cx: 0, cy: -420, ...o });
const RD = (o: any = {}) => ({ ...RN(), k: 'day', lamp: { x: -1000, b: 0.5 }, ...o });
const VD = (o: any = {}) => ({ place: 'village', k: 'day', ...o });

// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook: the sixth night
  1: [[Prop, { kind: 'lamp', b: [1, 0, 'out', 26], smoke: [0, 1, 'out', 20], v: 0, tags: [{ text: 'NIGHT 6', x: 0.75, y: 0.2, w: 'sixth' }] }]],
  2: [[Room, { ...RN({ lamp: { x: -1000, b: 0 } }), door: { x: 820, shade: [0, 1, 'woman', 40] }, who: [MY('holdscared+B', -420)], smoke: 1, v: 1 }], [Prop, { kind: 'curtain', shade: 1, at: 'taller', v: 4 }]],
  3: [[Prop, { kind: 'curtain', shade: 1, tilt: [0, 12, 'looked', 40], v: 2, cw: 1500 }], [Prop, { kind: 'cradle', baby: true, swing: 7, at: 'cradle', v: 1 }]],
  4: [[Prop, { kind: 'hand', at2: 'knife', v: 1 }]],
  5: [[Room, { ...RD(), who: [UH('warn', -700), MP('listen', -150)], cradle: false, cw: 2000, cx: -300, v: 2, tags: [{ text: 'UMM AL-SUBYAN', x: 0.68, y: 0.18, w: 'al-Subyan' }] }], [Prop, { kind: 'face', who: 'maryam', act: 'afraid', at: 'eyes', v: 0 }]],
  6: [[Title, { at: 'story' }]],
  // 2. who she is (storybook)
  7: [[Story, { kind: 'walk', v: 1, tags: [{ text: 'A legend', x: 0.5, y: 0.1, w: 'tales' }], name: { name: 'UMM AL-SUBYAN', sub: '"mother of boys"', w: 'al-Subyan' } }]],
  8: [[Story, { kind: 'walk', v: 3, tags: [{ text: 'AL-QARINA', x: 0.32, y: 0.2, w: 'al-Qarina' }, { text: "AL-TABI'A", x: 0.68, y: 0.2, w: "al-Tabi'a" }] }]],
  9: [[Story, { kind: 'walk', v: 2, tags: [{ text: 'Before dawn', x: 0.7, y: 0.15, w: 'dawn' }] }], [Story, { kind: 'hooves', at: 'legs', w: 'cows', v: 0 }]],
  10: [[Story, { kind: 'window', w: 'newborn', v: 4 }]],
  11: [[Story, { kind: 'map', v: 2 }]],
  12: [[Story, { kind: 'book', v: 1, tags: [{ text: 'OLD CHARMS', x: 0.5, y: 0.12, w: 'charms' }] }], [Story, { kind: 'medbook', at: 'medicine', v: 3 }]],
  // 3. the forty-day guards
  13: [[Story, { kind: 'guards', g: [], v: 0, big: { text: '40', sub: 'days after a birth', w: 'forty', x: 0.5, y: 0.2 } }]],
  14: [[Story, { kind: 'guards', g: [['knife', 'knife'], ['scissors', 'scissors']], v: 1 }]],
  15: [[Story, { kind: 'guards', g: [['knife', 'lamp'], ['scissors', 'lamp'], ['lamp', 'night']], v: 2, tags: [{ text: 'Darkness = her door', x: 0.5, y: 0.7, w: 'darkness' }] }]],
  16: [[Story, { kind: 'guards', g: [['knife', 'mother'], ['lamp', 'never'], ['women', 'alone'], ['door', 'sunset']], v: 3 }]],
  17: [[Story, { kind: 'count', w: 'counted', v: 0 }]],
  18: [[Story, { kind: 'count', v: 4, stamp: { text: 'THE 7TH NIGHT', w: 'seventh', x: 0.66, y: 0.24 } }], [Prop, { kind: 'cradle', baby: true, swing: 3, at: 'dangerous', v: 2 }]],
  // 4. Maryam
  19: [[Village, { ...VD(), who: [MP('walk', -900)], palmsNear: true, v: 1, big: { text: 'SHARQIYA, OMAN', sub: 'spring 1954', w: 'sharqiya' } }], [MapS, { pins: ['sharqiya'], at: 'maryam', v: 2 }]],
  20: [[Village, { ...VD({ k: 'gold' }), who: [MP('idle', -250), HM('talk', 250), UH('nod', -700)], v: 0, cw: 2200, tags: [{ text: 'MARYAM, 19', x: 0.38, y: 0.22, w: 'nineteen' }, { text: 'HAMAD', x: 0.6, y: 0.22, w: 'hamad' }] }], [Room, { ...RD(), cradle: false, bed: false, who: [UH('idle', -500), MP('idle', 100)], at: 'mud', v: 3, cw: 2000 }]],
  21: [[Prop, { kind: 'cradle', baby: false, swing: 3, v: 0, tags: [{ text: 'TWO YEARS BEFORE', x: 0.5, y: 0.14, w: 'two' }] }]],
  22: [[Prop, { kind: 'cradle', baby: false, swing: 1.5, v: 2, cw: 1400 }], [Prop, { kind: 'face', who: 'maryam', act: 'grim', at: 'silent', v: 1 }]],
  23: [[Village, { ...VD({ k: 'dusk' }), who: [W(0, 'whisper', -500), W(1, 'listen', -200), W(2, 'whisper', 200), W(3, 'listen', 500)], v: 2, cw: 2000, tags: [{ text: 'UMM AL-SUBYAN', x: 0.5, y: 0.18, w: 'al-Subyan' }] }]],
  24: [[Village, { ...VD(), who: [MP('afraid', 0)], falaj: true, v: 4, cw: 1700, cy: -380, stamp: { text: 'SEVENTH', w: 'seventh', x: 0.72, y: 0.28 } }]],
  // 5. the midwife Shamsa
  25: [[Village, { ...VD(), who: [SH('walk', -700)], palmsNear: true, v: 1, name: { name: 'SHAMSA', sub: 'the village midwife', w: 'shamsa' }, big: { text: '30', sub: 'years', w: 'thirty', x: 0.8, y: 0.12 } }]],
  26: [[Card, { lamp: true, v: 1, stamp: { text: 'FICTION', w: 'imagined', x: 0.5, y: 0.3, rot: -6 }, tags: [{ text: 'Based on a legend', x: 0.5, y: 0.7, w: 'legend' }] }]],
  27: [[MapS, { pins: ['sharqiya', 'mutrah'], route: 'travelled', v: 1 }], [Village, { place: 'mutrah', k: 'day', who: [SH('walk', -900), ['v1', 'idle', -600]], at: 'hospital', v: 0, big: { text: 'MUTRAH', sub: 'the hospital', w: 'hospital' } }]],
  28: [[Village, { place: 'mutrah', k: 'day', who: [['nurse', 'ask', 200], SH('listen', -250)], cx: 200, cw: 2000, v: 2 }]],
  29: [[Prop, { kind: 'rag', v: 1 }], [Village, { place: 'mutrah', k: 'day', who: [['nurse', 'listen', 250], SH('shrug', -200)], cx: 200, cw: 1800, at: 'rag', v: 3 }]],
  30: [[Village, { place: 'mutrah', k: 'day', who: [['nurse', 'tell', 200], SH('shock', -250)], cx: 200, cw: 1900, v: 0, pot: { x: 650 } }], [Prop, { kind: 'pot', at: 'boil', v: 2, tags: [{ text: 'Dirt, not the night', x: 0.5, y: 0.12, w: 'dirt' }] }]],
  // 6. Umm Hamad
  31: [[Village, { ...VD({ k: 'dusk' }), who: [SH('down', 0)], v: 2, cw: 1800 }], [Prop, { kind: 'face', who: 'shamsa', act: 'listen', at: "nurse's", v: 1 }]],
  32: [[Room, { ...RD(), who: [UH('proud', -100)], cradle: false, cw: 1900, cx: -200, v: 1, name: { name: 'UMM HAMAD', sub: "Maryam's mother-in-law", w: 'hamad' } }]],
  33: [[Room, { ...RD(), who: [UH('tuck', -650)], bed: { x: -420, knife: [0, 1, 'knife', 20] }, cradle: false, cw: 1800, cx: -400, v: 0 }], [Prop, { kind: 'knife', at: 'pillow', v: 3 }]],
  34: [[Prop, { kind: 'jar', v: 1, big: { text: '40', sub: 'nights of oil', w: 'forty', x: 0.75, y: 0.15 } }], [Prop, { kind: 'beads', at: 'beads', v: 2 }]],
  35: [[Room, { ...RD(), who: [UH('warn', -650), MP('listen', -150)], v: 2, cw: 2000, cx: -300 }], [Prop, { kind: 'lamp', b: [1, 0.05, 'out', 30], at: 'lamp', v: 0, tags: [{ text: 'NIGHT 6', x: 0.75, y: 0.2, w: 'sixth' }] }]],
  36: [[Prop, { kind: 'lamp', b: 1, v: 4, cw: 1400 }]],
  // 7. the birth
  37: [[Village, { ...VD({ k: 'dawn' }), lit: 1, v: 1, tags: [{ text: 'Before dawn', x: 0.3, y: 0.15, w: 'dawn' }] }], [Prop, { kind: 'baby', cry: 1, awake: true, at: 'boy', v: 0, bg: '#B5473C' }]],
  38: [[Room, { ...RN({ k: 'dawn' }), who: [SH('check', -150), W(1, 'listen', -700)], v: 0, cw: 2000, cx: -300 }], [Prop, { kind: 'hand', k: 'day', at2: 'knife', at: 'pillow', v: 3 }]],
  39: [[Prop, { kind: 'face', who: 'shamsa', act: 'shock', v: 1 }], [Room, { ...RN({ k: 'dawn' }), pot: { x: 600, blade: false }, cradle: false, who: [SH('point', -200)], at: 'fire', v: 2, cw: 2000 }]],
  40: [[Room, { ...RN({ k: 'dawn' }), cradle: false, who: [UH('angry', -700), SH('listen', 0)], v: 3, cw: 2000, cx: -300, stamp: { text: 'THE GUARD', w: 'guard', x: 0.7, y: 0.25 } }]],
  41: [[Room, { ...RN({ k: 'dawn' }), cradle: false, who: [SH('tell', -100), UH('listen', -700)], pot: { x: 600, blade: true }, v: 1, cw: 2000, cx: -200 }], [Prop, { kind: 'split', at: 'blade', v: 0 }]],
  42: [[Prop, { kind: 'pot', v: 1, tags: [{ text: 'BOILED', x: 0.7, y: 0.18, w: 'boiled' }] }], [Prop, { kind: 'wrap', at: 'wrapped', v: 2, tags: [{ text: 'CLEAN CLOTH', x: 0.5, y: 0.12, w: 'clean' }] }]],
  // 8. the first five days
  43: [[Room, { ...RD(), who: [MY('hold+B', -400), W(2, 'talk', 150), W(4, 'smile', 450)], cradle: false, v: 1, cw: 2200 }]],
  44: [[Room, { ...RN(), who: [MY('rock+B', -350), UH('idle', -800)], v: 0, cw: 2300 }]],
  45: [[Room, { ...RN({ k: 'dawn' }), who: [MY('draw', -150)], tally: { x: 50, y: -470, n: [2, 3, 'line', 30] }, cradle: false, v: 2, cw: 1700, cx: -100 }], [Prop, { kind: 'tally', nn: [3, 4, 'dawn', 30], at: 'line', v: 1 }]],
  46: [[Room, { ...RN(), who: [UH('tell', -650), MY('listen+B', -150)], v: 3, cw: 2000, cx: -300, tags: [{ text: 'UMM AL-SUBYAN', x: 0.55, y: 0.16, w: 'al-Subyan' }] }]],
  47: [[Room, { ...RD(), who: [SH('wash', -200)], jar: 300, cradle: false, v: 1, cw: 1800, cx: -200 }], [Prop, { kind: 'baby', at: 'looked', v: 0 }]],
  48: [[Prop, { kind: 'tally', nn: [1, 5, 'one', 90], v: 2, big: { count: [1, 5], text: '', sub: 'days', w: 'one', x: 0.8, y: 0.15 } }]],
  // 9. the sixth night
  49: [[Village, { ...VD({ k: 'night' }), wind: true, lit: 0.6, v: 1, tags: [{ text: 'NIGHT 6', x: 0.5, y: 0.15, w: 'sixth' }] }], [Prop, { kind: 'lamp', b: [1, 0.55, 'shiver', 20], at: 'flame', v: 3 }]],
  50: [[Room, { ...RN({ lamp: { x: -1000, b: 0.6 } }), who: [UH('doze', -800), MY('idle', -350)], v: 0, cw: 2000, cx: -350, big: { text: '5', sub: 'nights awake', w: 'five', x: 0.78, y: 0.15 } }]],
  51: [[Prop, { kind: 'face', who: 'maryam', act: 'listen', k: 'night', v: 1 }], [Prop, { kind: 'hum', at: 'humming', v: 2 }]],
  52: [[Prop, { kind: 'lamp', b: [0.6, 0, 'out', 14], smoke: [0, 1, 'out', 10], v: 0, cw: 1500 }]],
  53: [[Room, { ...RN({ lamp: { x: -1000, b: 0 } }), smoke: 1, door: { x: 820, shade: [0, 1, 'moonlight', 50] }, who: [MY('holdscared+B', -400), UH('doze', -850)], v: 1, cw: 2400 }], [Prop, { kind: 'curtain', shade: 1, at: 'tall', v: 4 }]],
  54: [[Prop, { kind: 'hand', at2: 'knife', v: 2 }], [Prop, { kind: 'face', who: 'maryam', act: 'holdscared', at: 'held', v: 0, k: 'night' }]],
  // 10. the stand-off
  55: [[Prop, { kind: 'face', who: 'maryam', act: 'pray', k: 'night', v: 1 }]],
  56: [[Prop, { kind: 'curtain', shade: 1, tilt: [0, 14, 'tilted', 50], v: 2, cw: 1500 }]],
  57: [[Prop, { kind: 'baby', cry: 1, awake: true, v: 0, bg: '#2A2440', k: 'night' }], [Room, { ...RN({ lamp: { x: -1000, b: 0 } }), door: { x: 820, shade: [1, 0.6, 'cry', 30] }, cry: 1, who: [MY('holdscared+B', -400), UH('doze', -850)], at: 'cry', v: 3, cw: 2400 }]],
  58: [[Prop, { kind: 'flint', light: 'lit', v: 1 }], [Room, { ...RN({ lamp: { x: -1000, b: [0, 1, 'lamp', 20] } }), door: { x: 820, shade: [0.5, 0, 'lamp', 10] }, who: [UH('flint', -850), MY('holdscared+B', -400)], at: 'lamp', v: 0, cw: 2400 }]],
  59: [[Prop, { kind: 'curtain', k: 'night', shade: 0, sway: 1.2, v: 1 }]],
  60: [[Prop, { kind: 'curtain', k: 'night', shade: 0, sway: 1.6, smoke: true, v: 3, cw: 1500 }]],
  // 11. the morning
  61: [[Room, { ...RD(), who: [MY('height', -300), UH('listen', -800), HM('listen', 300)], cradle: false, v: 1, cw: 2200, cx: -200 }]],
  62: [[Room, { ...RD(), who: [UH('nod', -650)], bed: { x: -420, knife: 1 }, cradle: false, v: 0, cw: 1800, cx: -400 }], [Prop, { kind: 'knife', at: 'knife', v: 2 }]],
  63: [[Room, { ...RD(), who: [HM('laugh', 300), MY('down', -300)], cradle: false, v: 2, cw: 1900, cx: 100, name: { name: 'HAMAD', sub: "Maryam's husband", w: 'hamad' } }], [Prop, { kind: 'curtain', k: 'day', sway: 1, at: 'curtain', v: 1 }]],
  64: [[Room, { ...RD(), who: [SH('check', -100), MY('hold+B', -600)], cradle: false, v: 3, cw: 1800, cx: -300 }]],
  65: [[Prop, { kind: 'baby', v: 1, tags: [{ text: 'NURSING', x: 0.25, y: 0.2, w: 'nursing' }, { text: 'JAW SOFT', x: 0.5, y: 0.14, w: 'jaw' }, { text: 'DRY', x: 0.76, y: 0.2, w: 'dry' }] }]],
  66: [[Prop, { kind: 'face', who: 'shamsa', act: 'worried', v: 0, stamp: { text: 'NEXT: NIGHT 7', w: 'seventh', x: 0.7, y: 0.25 } }]],
  // 12. the seventh day
  67: [[Village, { ...VD({ k: 'dawn' }), lit: 0.6, v: 1, big: { text: 'DAY 7', w: 'day', x: 0.5, y: 0.15 } }]],
  68: [[Room, { ...RD(), who: [MY('tired+B', -500), SH('idle', 400)], cradle: false, v: 2, cw: 2000 }]],
  69: [[Room, { ...RD(), who: [W(3, 'look', -800), MY('hold+B', -350), SH('look', 150), UH('look', 500)], cradle: false, v: 0, cw: 2100, cx: -150 }], [Prop, { kind: 'baby', at: 'mouth', v: 3 }]],
  70: [[Village, { ...VD({ k: 'day' }), v: 2, tags: [{ text: 'NOON', x: 0.3, y: 0.2, w: 'noon' }, { text: 'AFTERNOON', x: 0.68, y: 0.2, w: 'afternoon' }] }], [Prop, { kind: 'baby', cry: 1, awake: true, at: 'cried', v: 1, bg: '#C9603A' }]],
  71: [[Room, { ...RN(), who: [UH('sit', -800), MY('rock+B', -350)], v: 1, cw: 2400 }]],
  72: [[Prop, { kind: 'curtain', k: 'night', shade: 0, sway: 0.3, v: 2 }], [Prop, { kind: 'tally', nn: [6, 7, 'passed', 30], at: 'passed', v: 0 }]],
  // 13. the fortieth day
  73: [[Prop, { kind: 'tally', nn: [7, 15, 'eighth', 80], v: 1 }]],
  74: [[Prop, { kind: 'tally', nn: [15, 40, 'fortieth', 40], tx: -1200, cw: 2400, v: 2, big: { text: '40', sub: 'days', w: 'fortieth', x: 0.8, y: 0.12 } }], [Village, { ...VD({ k: 'gold' }), who: [['maryam40', 'walk+B', -600], W(1, 'ululate', 400), W(2, 'ululate', 700), W(5, 'cheer', 1000)], at: 'dress', v: 0, cw: 2400 }]],
  75: [[Village, { ...VD({ k: 'gold' }), who: [['maryam40', 'hold+B', -200], W(1, 'cheer', 300), W(2, 'ululate', 600)], cw: 1800, v: 3, name: { name: 'SALIM', sub: '"the safe one"', w: 'salim' } }]],
  76: [[Room, { ...RD(), who: [UH('carry', -300)], bed: { x: -420, knife: [1, 0, 'took', 20] }, cradle: false, v: 1, cw: 1900, cx: -300 }]],
  77: [[Prop, { kind: 'face', who: 'ummhamad', act: 'proud', v: 0 }]],
  78: [[Prop, { kind: 'face', who: 'shamsa', act: 'smile', v: 2 }]],
  // 14. what medicine says
  79: [[Card, { q: true, v: 1, tags: [{ text: 'DAY 7', x: 0.5, y: 0.82, w: 'seventh' }] }]],
  80: [[Card, { v: 0, big: { text: 'TETANUS', sub: 'of the newborn', w: 'doctors', x: 0.5, y: 0.32 }, tags: [{ text: 'What doctors say today', x: 0.5, y: 0.15, w: 'doctors' }] }]],
  81: [[Prop, { kind: 'germs', v: 1, tags: [{ text: 'SOIL', x: 0.25, y: 0.75, w: 'soil' }, { text: 'DUST', x: 0.45, y: 0.82, w: 'dust' }] }]],
  82: [[Prop, { kind: 'germs', clean: 'cut', v: 2, cx: 300, cw: 2000 }], [Prop, { kind: 'rag', at: 'dirty', v: 0 }]],
  83: [[Story, { kind: 'medbook', v: 3, tags: [{ text: 'CANNOT NURSE', x: 0.32, y: 0.4, w: 'nurse' }, { text: 'STIFF JAW', x: 0.68, y: 0.4, w: 'jaw' }, { text: 'STIFF BODY', x: 0.5, y: 0.6, w: 'body' }] }]],
  84: [[Prop, { kind: 'days', band: 'four', peak: 'seventh', v: 0, cw: 2700 }]],
  // 15. the simple cure
  85: [[Story, { kind: 'count', v: 2 }], [Prop, { kind: 'days', band: true, peak: true, at: 'doctors', v: 1, cw: 2700 }]],
  86: [[Prop, { kind: 'cradle', baby: false, swing: 2, v: 3 }]],
  87: [[Card, { v: 1, big: { count: [0, 515000], text: '', sub: 'newborn deaths, 1993 (estimate)', w: 'five', x: 0.5, y: 0.3 }, tags: [{ text: 'WORLDWIDE', x: 0.5, y: 0.72, w: 'world' }] }]],
  88: [[Prop, { kind: 'vial', v: 1, tags: [{ text: 'VACCINATE MOTHERS', x: 0.5, y: 0.12, w: 'vaccinate' }] }]],
  89: [[Prop, { kind: 'pot', v: 0, tags: [{ text: 'CLEAN BLADE', x: 0.25, y: 0.15, w: 'blade' }, { text: 'CLEAN THREAD', x: 0.5, y: 0.1, w: 'thread' }, { text: 'WASHED HANDS', x: 0.75, y: 0.15, w: 'hands' }] }]],
  90: [[Prop, { kind: 'world', v: 2, tags: [{ text: 'ELIMINATED', x: 0.5, y: 0.15, w: 'rid' }] }]],
  // 16. the two guards
  91: [[Room, { ...RN({ k: 'dawn' }), pot: { x: 600, blade: true }, cradle: false, who: [SH('blade', -100), W(4, 'hold+B', -650)], v: 1, cw: 2100 }]],
  92: [[Village, { ...VD({ k: 'gold' }), who: [SH('teach', -400), ['m0', 'listen', 0], ['m1', 'nod', 300], ['m2', 'listen', 600]], pot: { x: 1100 }, v: 0, cw: 2400, tags: [{ text: 'SIDR TREE', x: 0.25, y: 0.2, w: 'sidr' }, { text: 'FALAJ', x: 0.7, y: 0.75, w: 'falaj' }] }]],
  93: [[Room, { ...RD(), who: [UH('tuck', -650), SH('listen', 300)], bed: { x: -420, knife: [0, 1, 'knife', 20] }, cradle: false, v: 2, cw: 2000, cx: -200 }]],
  94: [[Room, { ...RD(), who: [SH('talk', 100), UH('nod', -600), W(4, 'rock+B', 500)], cradle: false, v: 3, cw: 2100, cx: 0 }]],
  95: [[Prop, { kind: 'split', v: 1, tags: [{ text: 'OLD GUARD', x: 0.25, y: 0.15, w: 'old' }, { text: 'NEW GUARD', x: 0.75, y: 0.15, w: 'new' }] }]],
  96: [[Prop, { kind: 'knife', v: 3, cw: 1400 }], [Prop, { kind: 'pot', at: 'pot', v: 2 }]],
  // 17. what did Maryam see?
  97: [[Prop, { kind: 'curtain', shade: [1, 0, 'night', 60], v: 0 }]],
  98: [[Prop, { kind: 'face', who: 'maryam', act: 'tired', k: 'night', v: 1, tags: [{ text: '6 NIGHTS NO SLEEP', x: 0.72, y: 0.2, w: 'six' }] }]],
  99: [[Prop, { kind: 'lamp', b: [0.7, 0, 'out', 20], smoke: [0, 1, 'out', 20], v: 2 }], [Prop, { kind: 'curtain', shade: [0, 0.6, 'mind', 40], sway: 1.2, at: 'curtain', v: 3 }]],
  100: [[Prop, { kind: 'curtain', shade: 1, tilt: 8, v: 4 }]],
  101: [[Prop, { kind: 'balance', v: 0, tags: [{ text: 'TIRED EYES', x: 0.25, y: 0.18, w: 'story' }, { text: 'UMM AL-SUBYAN', x: 0.75, y: 0.18, w: 'decide' }] }]],
  102: [[Prop, { kind: 'cradle', baby: false, swing: 1, v: 1, cw: 1500 }]],
  // 18. 1975
  103: [[Village, { place: 'centre', k: 'day', v: 1, big: { text: '1975', w: '1975', x: 0.5, y: 0.15 }, tags: [{ text: 'HEALTH CENTRE', x: 0.5, y: 0.32, w: 'centre' }] }]],
  104: [[Village, { place: 'centre', k: 'day', falaj: false, who: [['nurse75', 'vacc', 0], W(1, 'idle', 450), W(3, 'idle', 700), W(5, 'idle', 950)], cx: 400, cw: 2000, v: 0 }], [Prop, { kind: 'vial', at: 'one', v: 2 }]],
  105: [[Village, { place: 'centre', k: 'day', falaj: false, who: [['salim', 'walk+C', -600]], cw: 2000, v: 2, name: { name: 'SALIM, 21', sub: 'the baby of 1954', w: 'salim' } }]],
  106: [[Village, { place: 'centre', k: 'day', falaj: false, bench: -900, who: [['oldshamsa', 'sit', -900]], cx: -500, cw: 1800, v: 3 }]],
  107: [[Village, { place: 'centre', k: 'day', falaj: false, pot: { x: 400 }, who: [['m0', 'check', 0], ['m1', 'wash', 750], ['oldshamsa', 'laugh', -800]], cw: 2400, v: 1 }]],
  108: [[Prop, { kind: 'face', who: 'oldshamsa', act: 'laugh', v: 0, k: 'day' }]],
  // 19. today
  109: [[Village, { place: 'ruins', k: 'gold', falaj: false, v: 1, tags: [{ text: 'TODAY', x: 0.5, y: 0.15, w: 'today' }] }]],
  110: [[Room, { modern: true, k: 'day', lamp: false, bed: { x: -300, knife: [0, 1, 'knife', 20] }, who: [['granny', 'tuck', -550]], cw: 1900, cx: -200, v: 2 }]],
  111: [[Room, { modern: true, k: 'day', lamp: false, bed: { x: -300, knife: 1 }, who: [['granny', 'smile', -650], ['mother', 'hold+B', 100]], cw: 2000, cx: -200, v: 0, tags: [{ text: 'LOVE, NOT FEAR', x: 0.66, y: 0.2, w: 'love' }] }]],
  112: [[Village, { place: 'centre', k: 'day', falaj: false, who: [['mother', 'walk+B', -500], ['nurse75', 'cheer', 400]], cw: 2000, v: 1 }]],
  113: [[Card, { v: 2, choices: ['DOCTORS', '+', 'GRANDMOTHERS'] }]],
  114: [[Room, { ...RD(), who: [W(2, 'talk', -800), MY('hold+B', -350), UH('smile', 150), W(4, 'talk', 550)], cradle: false, cw: 2300, v: 3, big: { text: '40', sub: 'days, never alone', w: 'forty', x: 0.8, y: 0.12 } }]],
  // 20. the end
  115: [[Room, { modern: true, k: 'night', lamp: { x: -700 }, bed: false, who: [['oldmaryam', 'tell', -300], ['grandkid', 'listen', 250]], cw: 1500, cx: 0, v: 1 }]],
  116: [[Room, { modern: true, k: 'night', lamp: { x: -700 }, bed: false, who: [['oldmaryam', 'height', -300], ['grandkid', 'afraid', 250]], cw: 1450, cx: 0, v: 2 }]],
  117: [[Card, { choices: ['UMM AL-SUBYAN', 'FEAR', 'THE WIND'], v: 0 }]],
  118: [[Card, { v: 1, tags: [{ text: 'Tell us in the comments', x: 0.5, y: 0.35, w: 'comments' }, { text: 'What was that woman?', x: 0.5, y: 0.55, w: 'woman' }] }]],
  119: [[Prop, { kind: 'knife', v: 2 }]],
  120: [[Prop, { kind: 'curtain', k: 'night', shade: 0, sway: 0.5, v: 0 }], [Card, { lamp: true, at: 'tale', v: 3 }]],
};

const LIST: [Shot, number][] = [];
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
