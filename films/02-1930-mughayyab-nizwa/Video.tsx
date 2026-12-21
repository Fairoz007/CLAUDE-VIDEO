// Al-Mughayyab: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in mughkit.tsx (+ bahlakit, dukit, duwkit, silkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, DesertS, GraveS, Grove, Lane, Legend, MapS, O, Prop, RoomS, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const SAL = (a: string, x = 0, y?: number) => ['salma', a, x, y];
const SG = (a: string, x = 0, y?: number) => ['salmag', a, x, y];
const OS = (a: string, x = -200, y?: number) => ['oldsalma', a, x, y];
const HI = (a: string, x = -300, y?: number) => ['hilal', a, x, y];
const SH = (a: string, x = -300, y?: number) => ['shamsa', a, x, y];
const MO = (a: string, x = -400, y?: number) => ['mouza', a, x, y];
const UM = (a: string, x = -200, y?: number) => ['ummub', a, x, y];
const BS = (a: string, x = -300, y?: number) => ['busaid', a, x, y];
const GK = (a: string, x = 250) => [['gkid1', a, x], ['gkid2', a, x + 200]];
const SICK = (a = 'sick') => ['salma', a, 150];
const NEW = { x: 0, state: 'set', fresh: 1 };
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[GraveS, { k: 'dusk', grave: NEW, who: [SH('cry', -650), HI('grief', -380)], cw: 2200, v: 0 }], [DesertS, { k: 'dusk', crest: { x: 0, y: -40 }, flock: { x: -700, n: 5, y: 40 }, who: [SG('walks', 500, -20)], at: 'years', v: 1, stamp: { text: 'ALIVE', w: 'alive', x: 0.7, y: 0.22 } }]],
  2: [[Prop, { kind: 'book', v: 0, w: 'book' }]],
  3: [[GraveS, { k: 'dusk', grave: { x: 0, state: 'none', fresh: 1 }, who: [SH('cry', -700), HI('kneel', -330)], cx: -200, cw: 1900, v: 2 }], [Prop, { kind: 'stone', at: 'stone', v: 1 }]],
  4: [[GraveS, { k: 'dawn', grave: { x: 0, state: 'open' }, who: [['m1', 'shock', -700], ['m3', 'point', 650]], v: 3, stamp: { text: 'EMPTY', w: 'empty', x: 0.7, y: 0.22 } }]],
  5: [[Lane, { k: 'dusk', who: [SG('tell', 100), ['m1', 'scared', -550], ['w2', 'scared', -300], ['m3', 'scared', 550]], v: 1 }]],
  6: [[Title, {}]],
  // 2. who is the mughayyab
  7: [[Legend, { kind: 'village', v: 0, w: 'feared' }], [Card, { ar: 'المغيَّب', at: 'almughayyab', v: 1 }]],
  8: [[Legend, { kind: 'shadow', v: 2, tags: [{ text: 'A sorcerer, they say', x: 0.5, y: 0.14, w: 'sorcerer' }] }]],
  9: [[Legend, { kind: 'family', v: 1, tags: [{ text: 'Something that looks like them', x: 0.5, y: 0.14, w: 'looks' }] }]],
  10: [[Legend, { kind: 'worker', v: 3, tags: [{ text: 'Working at night', x: 0.3, y: 0.14, w: 'night' }, { text: 'No name, no family', x: 0.7, y: 0.24, w: 'name' }] }]],
  11: [[Legend, { kind: 'granny', v: 0, stamp: { text: 'NEVER CALL HIS NAME', w: 'never', x: 0.6, y: 0.18 } }]],
  12: [[Legend, { kind: 'today', v: 2, w: 'told' }]],
  // 3. what the books say
  13: [[Prop, { kind: 'book', v: 1, stamp: { text: 'WRITTEN DOWN', w: 'live', x: 0.7, y: 0.22 } }]],
  14: [[Prop, { kind: 'book', v: 2, name: { name: "TUHFAT AL-A'YAN", sub: 'by Nur al-Din al-Salimi', w: 'alsalimi' } }]],
  15: [[Card, { v: 0, big: { text: '1109', sub: 'AH (1697-98 AD)', w: 'year', y: 0.16, count: [1000, 1109] }, tags: [{ text: 'Imam Sayf bin Sultan', x: 0.5, y: 0.62, w: 'imam' }] }]],
  16: [[MapS, { pins: ['nizwa'], w: 'nizwa', v: 1, big: { text: '300+ YEARS', sub: 'ago', w: 'three', x: 0.5, y: 0.1 } }]],
  17: [[Prop, { kind: 'poem', v: 3, w: 'unknown', tags: [{ text: 'An old poem', x: 0.7, y: 0.16, w: 'poem' }, { text: 'Poet unknown', x: 0.3, y: 0.16, w: 'unknown' }] }]],
  18: [[Grove, { k: 'day', who: [SAL('smile', 150)], cx: 100, cy: -340, cw: 1300, v: 0, name: { name: 'SALMA', sub: 'the name we give her', w: 'salma' } }]],
  // 4. Nizwa three hundred years ago
  19: [[Lane, { k: 'day', houses: [], fort: 300, fs: 0.85, who: [['m2', 'walk', -600], ['w1', 'walkl', 400]], cw: 3000, v: 1, tags: [{ text: 'Nizwa', x: 0.3, y: 0.14, w: 'nizwa' }, { text: 'Under the Green Mountain', x: 0.62, y: 0.24, w: 'green' }] }]],
  20: [[Lane, { k: 'day', houses: [], fort: 0, fs: 1.05, palms: false, who: [], cy: -560, cw: 2500, v: 0, tags: [{ text: 'The great round tower', x: 0.5, y: 0.14, w: 'round' }] }]],
  21: [[Grove, { k: 'day', who: [['m2', 'work', -600], ['m4', 'idle', 700]], v: 2, tags: [{ text: 'The falaj', x: 0.5, y: 0.14, w: 'falaj' }] }]],
  22: [[Lane, { k: 'day', houses: [], stalls: true, who: [['m1', 'sell', -900], ['m3', 'sell', -200], ['w2', 'look', 950]], v: 3 }], [Prop, { kind: 'goods', at: 'swords', v: 0, tags: [{ text: 'Dates', x: 0.2, y: 0.16, w: 'dates' }, { text: 'Silver', x: 0.42, y: 0.16, w: 'silver' }, { text: 'Swords', x: 0.6, y: 0.16, w: 'swords' }, { text: 'Coffee', x: 0.82, y: 0.16, w: 'coffee' }] }]],
  23: [[Lane, { k: 'day', houses: [{ x: -300 }], who: [HI('smile', 250)], cw: 2000, v: 1, name: { name: 'HILAL', sub: 'a man of Nizwa', w: 'hilal' } }]],
  24: [[Lane, { k: 'day', houses: [{ x: -300 }], who: [HI('tender', 100), SAL('smile', 400)], cx: 150, cw: 1800, v: 2, big: { text: '12', sub: 'years old', w: 'twelve', x: 0.8, y: 0.1 } }]],
  // 5. Salma
  25: [[Grove, { k: 'day', who: [SAL('smile', 0)], cy: -350, cw: 1500, v: 1 }]],
  26: [[Grove, { k: 'day', who: [SAL('sing', -250), SH('smile', 450)], song: { x: -250, y: -620, at: 'sing' }, v: 0, name: { name: 'SHAMSA', sub: 'her mother', w: 'shamsa' } }]],
  27: [[Grove, { k: 'day', who: [SAL('shock', 0)], cx: 0, cy: -350, cw: 1400, v: 3 }], [Prop, { kind: 'cut', at: 'cut', v: 2 }]],
  28: [[Prop, { kind: 'hand', v: 0, w: 'scar', tags: [{ text: 'A crescent: hilal', x: 0.5, y: 0.14, w: 'crescent' }] }]],
  29: [[Grove, { k: 'dusk', who: [MO('warn', -400), SAL('listen', 250)], cw: 2000, v: 2, name: { name: 'MOUZA', sub: 'her grandmother', w: 'mouza' } }]],
  30: [[Grove, { k: 'night', mosque: 900, who: [], wisp: { x: 400, y: -250, at: 'night' }, cw: 2600, v: 1 }]],
  // 6. the fever
  31: [[Lane, { k: 'day', houses: [{ x: 700 }], who: [SAL('dizzy', -200)], cw: 2000, v: 1, tags: [{ text: 'Fever', x: 0.3, y: 0.16, w: 'burning' }] }]],
  32: [[RoomS, { k: 'day', cx: 80, cy: 40, cw: 1150, patient: SICK(), lamp: 0, v: 0 }]],
  33: [[RoomS, { k: 'night', patient: SICK(), who: [SH('cloth', -250)], v: 1 }], [Prop, { kind: 'cloth', at: 'cloth', v: 0 }]],
  34: [[RoomS, { k: 'night', patient: SICK(), herbs: true, who: [['herb', 'offer', -650], ['w1', 'pray', 650], ['w2', 'pray', 880]], cw: 2100, v: 2 }]],
  35: [[RoomS, { k: 'night', patient: SICK(), who: [SH('grief', -300)], lamp: 0.6, cw: 1800, v: 3 }]],
  36: [[RoomS, { k: 'night', cx: 80, cy: 40, cw: 1150, patient: SICK('lie'), lamp: 0.35, v: 0, stamp: { text: 'THIRD NIGHT', w: 'third', x: 0.7, y: 0.22 } }]],
  // 7. dawn
  37: [[RoomS, { k: 'dawn', cx: 80, cy: 40, cw: 1150, patient: SICK('lie'), lamp: 'quiet', v: 2 }]],
  38: [[RoomS, { k: 'dawn', cx: 80, cy: 40, cw: 1150, patient: SICK('lie'), lamp: 0, who: [SH('kneel', -260)], v: 1 }]],
  39: [[Lane, { k: 'night', houses: [{ x: 0, lit: 1 }], who: [['w2', 'run', -700], ['m3', 'runl', 700]], v: 3 }]],
  40: [[RoomS, { k: 'dawn', patient: SICK('lie'), lamp: 0, who: [['w1', 'cry', -850], ['w2', 'comfort', -600], SH('cry', -330), ['w3', 'cry', 650]], cw: 2100, v: 2 }]],
  41: [[RoomS, { k: 'dawn', lamp: 0, who: [HI('grief', 500)], cx: 500, cw: 1500, v: 0 }]],
  42: [[RoomS, { k: 'dawn', lamp: 0, who: [HI('gaze', 250)], cx: 550, cw: 1500, v: 1 }], [Grove, { k: 'dawn', who: [], at: 'believe', cw: 2400, v: 0 }]],
  // 8. the burial
  43: [[GraveS, { k: 'dusk', bier: { x0: -1300, x1: -100 }, cw: 2600, v: 1, tags: [{ text: 'The same day', x: 0.5, y: 0.14, w: 'same' }] }]],
  44: [[GraveS, { k: 'dusk', bier: { x0: -500, x1: 700 }, cw: 2300, v: 0 }]],
  45: [[GraveS, { k: 'dusk', grave: { x: 0, state: 'none', fresh: 1 }, who: [HI('grief', -480), ['m1', 'dig', 430], ['m2', 'dig', 640]], cw: 2000, v: 2 }]],
  46: [[Prop, { kind: 'stone', v: 3, tags: [{ text: 'A stone at her head', x: 0.3, y: 0.16, w: 'head' }, { text: 'A stone at her feet', x: 0.7, y: 0.16, w: 'feet' }] }]],
  47: [[GraveS, { k: 'dusk', grave: NEW, who: [['m1', 'walkl', 500], ['m3', 'walkl', 800], HI('walkl', 250)], v: 3 }]],
  48: [[GraveS, { k: 'night', grave: NEW, cw: 2800, v: 0 }]],
  // 9. the night of the graveyard
  49: [[Lane, { k: 'night', houses: [], dogs: [{ x: -700, y: -270 }, { x: 250, y: -250 }, { x: 900, y: -280, dir: -1 }], v: 1, tags: [{ text: 'Midnight', x: 0.5, y: 0.14, w: 'midnight' }] }]],
  50: [[GraveS, { k: 'night', grave: NEW, dogs: [{ x: -900 }], v: 2 }], [GraveS, { k: 'night', grave: NEW, at: 'silent', cw: 3000, v: 0 }]],
  51: [[GraveS, { k: 'night', grave: NEW, wisp: { x: 250, y: -150, at: 'light' }, who: [['watch', 'stick', -950]], v: 1, name: { name: 'THE WATCHMAN', sub: 'of the palm gardens', w: 'watchman' } }]],
  52: [[GraveS, { k: 'night', grave: NEW, wisp: { x: 250, y: -150 }, who: [['watch', 'look', -1000]], cx: -400, cw: 2000, v: 3 }]],
  53: [[Lane, { k: 'day', houses: [{ x: -900 }], who: [['watch', 'tell', -500], ['m1', 'scared', -150], ['w2', 'scared', 150], ['m4', 'listen', 450]], v: 2 }]],
  54: [[Lane, { k: 'day', houses: [{ x: -500 }], who: [MO('whisper', 0)], cw: 1500, v: 0 }], [Card, { ar: 'المغيَّب', at: 'almughayyab', v: 2 }]],
  // 10. the whispers
  55: [[Lane, { k: 'day', wind: true, who: [['w1', 'whisper', -700], ['w2', 'listen', -480], ['m2', 'whisper', 400], ['m3', 'listen', 620]], v: 1 }]],
  56: [[Lane, { k: 'day', houses: [], stalls: true, who: [['stranger', 'walk', 0], ['m1', 'look', -800], ['m3', 'look', 800]], v: 3, tags: [{ text: 'A stranger?', x: 0.5, y: 0.14, w: 'stranger' }] }]],
  57: [[Grove, { k: 'dusk', who: [SAL('sing', 0)], song: { x: 0, y: -600 }, cw: 1900, v: 2 }]],
  58: [[Lane, { k: 'day', houses: [{ x: -300 }], who: [HI('angry', -100), ['m2', 'listen', 400], ['w1', 'listen', 650]], v: 0 }]],
  59: [[Lane, { k: 'day', houses: [{ x: 0 }], who: [HI('dismiss', -250)], cx: -200, cw: 1700, v: 1 }]],
  60: [[GraveS, { k: 'dawn', grave: NEW, who: [HI('walks', -700)], v: 1 }]],
  // 11. the grave
  61: [[GraveS, { k: 'dawn', grave: { x: 0, state: 'fallen' }, who: [HI('freeze', -450)], cx: -150, cw: 1800, v: 0 }]],
  62: [[Prop, { kind: 'fallen', k: 'dawn', v: 2 }]],
  63: [[GraveS, { k: 'dawn', grave: { x: 0, state: 'fallen' }, who: [HI('kneel', -480)], cx: -100, cw: 1600, v: 3 }]],
  64: [[GraveS, { k: 'dawn', grave: { x: 0, state: 'open' }, who: [['m1', 'shock', -700], ['m3', 'shock', -470], HI('freeze', 520), ['w2', 'scared', 760]], v: 1, stamp: { text: 'EMPTY', w: 'empty', x: 0.68, y: 0.22 } }]],
  65: [[Prop, { kind: 'earth', k: 'dawn', v: 0 }]],
  66: [[Lane, { k: 'day', houses: [{ x: 0 }], who: [['m1', 'look', -700], ['w2', 'whisper', -480], ['w3', 'listen', 600]], v: 2 }]],
  // 12. the years of waiting
  67: [[Lane, { k: 'day', houses: [], stalls: true, who: [HI('walks', -300)], v: 1 }]],
  68: [[DesertS, { k: 'day', camels: 3, load: true, camx: -100, who: [HI('ask', -900)], v: 0 }]],
  69: [[Lane, { k: 'night', houses: [{ x: 0, lamp: 'lamp' }], who: [SH('kneel', -150)], cw: 1900, v: 2 }]],
  70: [[Lane, { k: 'night', houses: [{ x: 0, lamp: 1 }], who: [SH('sing', -250)], song: { x: -250, y: -700 }, cw: 1800, v: 1 }]],
  71: [[Prop, { kind: 'years', v: 0 }]],
  72: [[Lane, { k: 'day', houses: [{ x: 0 }], who: [['m2', 'walk', -650], ['w1', 'walkl', 650]], v: 3 }]],
  // 13. in the desert
  73: [[MapS, { pins: ['nizwa', 'sands'], routes: [['nizwa', 'sands']], w: 'far', v: 0 }], [DesertS, { k: 'day', tentsfar: [-600, 500], at: 'bedouin', cw: 3000, v: 1 }]],
  74: [[DesertS, { k: 'day', tents: [-700], camels: 2, camx: 500, flock: { x: -250, n: 4, y: 120 }, v: 2, tags: [{ text: 'Goat-hair tents', x: 0.3, y: 0.14, w: 'goat' }] }]],
  75: [[DesertS, { k: 'day', crest: { x: 0, y: -40 }, flock: { x: -800, n: 6, y: 40 }, who: [SG('walks', 400, -20)], v: 0 }]],
  76: [[DesertS, { k: 'day', tents: [-1000], who: [UM('look', -550), ['w2', 'look', -300], SG('blank', 400)], v: 1, tags: [{ text: 'Her speech', x: 0.25, y: 0.14, w: 'speech' }, { text: 'Her clothes', x: 0.5, y: 0.14, w: 'clothes' }, { text: 'Her walk', x: 0.75, y: 0.14, w: 'walk' }] }]],
  77: [[DesertS, { k: 'dusk', crest: { x: 0, y: -40 }, flock: { x: -800, n: 5, y: 40 }, who: [SG('sing', 300, -20)], song: { x: 300, y: -650, at: 'sang' }, v: 2 }]],
  78: [[Prop, { kind: 'song', v: 1 }], [Grove, { k: 'day', who: [], at: 'palm', cw: 2600, v: 3 }]],
  // 14. the shepherdess
  79: [[DesertS, { k: 'night', tents: [-500], fire: 150, who: [UM('comfort', -150), SG('sit', 350)], v: 0, name: { name: 'UMM MUBARAK', sub: 'a Bedouin woman', w: 'umm' } }]],
  80: [[DesertS, { k: 'night', tents: [-600], fire: 100, who: [UM('ask', -200), SG('blank', 350)], cx: 100, cw: 1700, v: 1 }]],
  81: [[Legend, { kind: 'wake', v: 0 }]],
  82: [[Legend, { kind: 'memory', v: 2, tags: [{ text: 'A tall shadow', x: 0.3, y: 0.14, w: 'shadow' }, { text: 'A lamp', x: 0.55, y: 0.14, w: 'lamp' }, { text: 'Do not look back', x: 0.72, y: 0.26, w: 'back' }] }]],
  83: [[DesertS, { k: 'night', tents: [-500], fire: 150, who: [UM('tender', -150), SG('sit', 350)], v: 2 }]],
  84: [[Prop, { kind: 'eyes', skin: '#B87D55', v: 1, tags: [{ text: 'Where is my home?', x: 0.5, y: 0.82, w: 'home' }] }]],
  // 15. the caravan
  85: [[DesertS, { k: 'day', tents: [-1100], camels: 4, load: true, camx: -200, v: 1, tags: [{ text: 'Spring', x: 0.5, y: 0.14, w: 'spring' }] }]],
  86: [[DesertS, { k: 'day', camels: 2, load: true, camx: 450, who: [BS('proud', -250)], v: 0, name: { name: 'BU SAID', sub: 'a trader from Nizwa', w: 'bu' } }]],
  87: [[DesertS, { k: 'dusk', flock: { x: 250, n: 4, y: 110 }, who: [BS('listen', -650), SG('sing', 500)], song: { x: 500, y: -650, at: 'singing' }, v: 2 }]],
  88: [[Lane, { k: 'night', houses: [{ x: 0, lamp: 1 }], who: [SH('sing', -250)], song: { x: -250, y: -700 }, cw: 1800, v: 3 }]],
  89: [[DesertS, { k: 'dusk', flock: { x: 600, n: 3, y: 110 }, who: [BS('ask', -300), SG('listen', 250)], cw: 1700, v: 1 }]],
  90: [[DesertS, { k: 'dusk', who: [BS('shock', -350), SG('tell', 250)], cw: 1600, v: 0, stamp: { text: 'NIZWA', w: 'nizwa', x: 0.7, y: 0.22 } }]],
  // 16. the return
  91: [[Lane, { k: 'day', houses: [], caravan: 3, who: [[2, 'run', 600], [3, 'run', 850]], v: 1 }]],
  92: [[Lane, { k: 'day', houses: [{ x: -900 }], who: [HI('run', -300)], v: 3 }]],
  93: [[Lane, { k: 'day', houses: [{ x: 900 }], who: [HI('look', -350), SG('blank', 350)], cw: 1700, v: 0 }]],
  94: [[Lane, { k: 'day', houses: [{ x: 900 }], who: [HI('stare', -350), SG('palm', 350)], w: 'opened', cw: 1600, v: 2 }], [Prop, { kind: 'hand', skin: '#B87D55', at: 'palm', v: 1 }]],
  95: [[Prop, { kind: 'hand', skin: '#B87D55', w: 'scar', v: 3, tags: [{ text: 'The crescent', x: 0.5, y: 0.14, w: 'crescent' }] }]],
  96: [[Prop, { kind: 'nolamp', v: 0 }]],
  // 17. what she said
  97: [[Lane, { k: 'day', houses: [{ x: -900 }, { x: 900 }], who: [['m1', 'ask', -750], ['w2', 'ask', -480], SG('blank', 0), ['m3', 'listen', 480], ['w1', 'listen', 750]], v: 1 }]],
  98: [[Lane, { k: 'dusk', houses: [{ x: 900 }], who: [SG('tell', 0), ['m1', 'scared', -520], ['w2', 'scared', -280], ['m4', 'scared', 500]], v: 0 }], [Legend, { kind: 'carry', at: 'grave', v: 1 }]],
  99: [[Legend, { kind: 'carry', v: 2, tags: [{ text: 'Far from her family', x: 0.5, y: 0.14, w: 'family' }] }]],
  100: [[Card, { shade: { x: 0 }, v: 3, w: 'shadow' }]],
  101: [[Lane, { k: 'dusk', houses: [{ x: -700 }, { x: 700 }], who: [['w1', 'walkl', -100], ['m2', 'walk', 200]], wind: true, v: 1, tags: [{ text: 'Doors shut before sunset', x: 0.5, y: 0.14, w: 'sunset' }] }]],
  102: [[Prop, { kind: 'book', v: 3, w: 'famous' }]],
  // 18. what is the truth
  103: [[Card, { q: true, v: 0 }]],
  104: [[Prop, { kind: 'poem', v: 1, tags: [{ text: 'Sorcery?', x: 0.3, y: 0.16, w: 'sorcery' }, { text: 'Who wrote the poem?', x: 0.66, y: 0.16, w: 'poem' }] }]],
  105: [[GraveS, { k: 'day', bier: { x0: -900, x1: 300 }, v: 2, tags: [{ text: 'No doctors', x: 0.5, y: 0.14, w: 'doctors' }] }]],
  106: [[RoomS, { k: 'dawn', cx: 80, cy: 40, cw: 1150, patient: SICK('lie'), lamp: 0.3, v: 3, tags: [{ text: 'Death?', x: 0.3, y: 0.16, w: 'death' }, { text: 'A deep faint?', x: 0.68, y: 0.16, w: 'faint' }] }]],
  107: [[Legend, { kind: 'shadow', v: 0, tags: [{ text: 'A symbol of fear', x: 0.5, y: 0.14, w: 'symbol' }] }]],
  108: [[GraveS, { k: 'night', grave: NEW, cw: 3000, v: 2, big: { text: '300 YEARS', w: 'three', x: 0.5, y: 0.1 } }]],
  // 19. other taken ones
  109: [[Prop, { kind: 'book2', v: 0, w: 'only' }]],
  110: [[Prop, { kind: 'book2', v: 1, name: { name: "ITHAF AL-A'YAN", sub: 'by Sayf al-Battashi', w: 'ithaf' } }], [MapS, { pins: ['qurayat'], at: 'wadi', w: 'wadi', v: 0, tags: [{ text: 'Wadi Qurayat', x: 0.7, y: 0.3, w: 'qurayat' }] }]],
  111: [[MapS, { pins: ['qurayat', 'liwa'], routes: [['qurayat', 'liwa']], w: 'found', mcx: 700, mcy: 100, v: 2, tags: [{ text: 'Liwa, Batinah coast', x: 0.4, y: 0.2, w: 'liwa' }] }]],
  112: [[Legend, { kind: 'beach', v: 1, tags: [{ text: 'Bound by oaths', x: 0.5, y: 0.14, w: 'oaths' }] }]],
  113: [[Prop, { kind: 'paper', v: 2, w: 'missing', stamp: { text: 'MISSING, NOT DEAD', w: 'missing', x: 0.55, y: 0.24 } }]],
  114: [[Prop, { kind: 'shelf', v: 0, tags: [{ text: 'Novels and stories', x: 0.5, y: 0.14, w: 'novels' }] }]],
  // 20. the end
  115: [[Grove, { k: 'day', cy: -360, cw: 1800, who: [OS('smile', -250), ...GK('listen', 200)], v: 0, name: { name: 'SALMA', sub: 'a grandmother', w: 'grandmother' } }]],
  116: [[Grove, { k: 'day', cy: -360, cw: 1800, who: [OS('sing', -250), ...GK('smile', 200)], song: { x: -250, y: -620 }, v: 1 }]],
  117: [[Grove, { k: 'dusk', cy: -360, cw: 1800, who: [OS('leavel', -100), ...GK('look', 300)], w: 'inside', v: 2 }]],
  118: [[Grove, { k: 'dusk', who: [OS('warn', -350), ['gkid1', 'ask', 150], ['gkid2', 'listen', 350]], cy: -360, cw: 1600, v: 3 }]],
  119: [[DesertS, { k: 'dusk', crest: { x: 0, y: -40 }, flock: { x: -700, n: 5, y: 40 }, who: [SG('walks', 500, -20)], v: 0 }]],
  120: [[GraveS, { k: 'night', grave: { x: 0, state: 'fallen' }, wisp: { x: 250, y: -150, at: 'knows' }, cw: 2600, v: 1 }], [Card, { wisp: true, at: 'grave', bg: '#08060C', v: 2 }]],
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
  <AbsoluteFill style={{ background: '#140E1C' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
