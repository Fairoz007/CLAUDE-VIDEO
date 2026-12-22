// Khattaf Rafai: the film. One or two shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in khkit.tsx (+ darakit, dukit, ghkit, tankit, gulfkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, KProp, Lane, MapS, Modern, O, Room, Roof, SeaK, Shore, Story, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MY = (a: string, x = 0, y?: number, sc?: number) => ['maryam', a, x, y, sc];
const MB = (a: string, x = 0, y?: number, sc?: number) => ['maryamb', a, x, y, sc];
const HM = (a: string, x = -400, y?: number) => ['hamda', a, x, y];
const SH = (a: string, x = -300, y?: number) => ['shamma', a, x, y];
const OB = (a: string, x = 300, y?: number) => ['obaid', a, x, y];
const RS = (a: string, x = 0, y?: number) => ['rashid', a, x, y];
const BS = (a: string, x = 0, y?: number) => ['busalem', a, x, y];
const AY = (a: string, x = -300, y?: number) => ['aysha', a, x, y];
const OR = (a: string, x = 0, y?: number) => ['oldrashid', a, x, y];
const GR = (a: string, x = 0, y?: number) => ['grand', a, x, y];
// the night shore: town on the left, the midwife's lit house and the fort on the right, two hauled-up dhows
const SB = { k: 'night', town: [-2400, -1700, -1000], lit: 1800, fort: 2500, hulls: [{ x: -1500 }, { x: 1300, dir: -1 }] };
const DAY = { k: 'day', town: [-2400, -1700], hulls: [{ x: -1300 }, { x: 1300, dir: -1 }] };
const GOLD = { k: 'gold', town: [-2200, -1500, -800] };
const FR = (x = -200, s = 1.6) => [{ x, y: 420, s }];
// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Shore, { ...SB, hulls: [], flag: -700, rafai: { x: 300, y: -100, s: 0.55, rise: [0.35, 1, 'night', 75] }, cw: 2000, cy: -500, v: 2, tags: [{ text: 'Sharjah', x: 0.25, y: 0.14, w: 'sharjah' }] }]],
  2: [[Shore, { ...SB, hulls: [], rafai: { x: 300, y: -100, s: 0.7, flap: 0.5 }, cx: 300, cy: -650, cw: 1500, v: 4, stamp: { text: 'NO BOAT', w: 'boat', x: 0.25, y: 0.3 } }]],
  3: [[Shore, { ...SB, rafai: { x: [700, 150, 'came', 120], y: -40, s: 0.75, walk: true }, v: 1 }], [KProp, { kind: 'rope', at: 'rope', v: 0 }]],
  4: [[Story, { kind: 'granny', w: 'grandmothers' }], [Lane, { who: [['w1', 'walk+L', -200]], at: 'houses', v: 1 }]],
  5: [[Card, { sail: true, ar: 'خطّاف رفّاي', tags: [{ text: 'Fears only strong men', x: 0.4, y: 0.72, w: 'strong' }] }]],
  6: [[Lane, { who: [MY('walk+L', -200)], v: 2, w: 'maryam' }], [Title, { at: 'alone' }]],
  // 2. what is Khattaf Rafai
  7: [[Story, { kind: 'stride', tags: [{ text: 'An Emirati sea legend', x: 0.5, y: 0.14, w: 'emirates' }] }]],
  8: [[Shore, { ...SB, hulls: [], rafai: { x: 200, y: 60, s: 0.85, walk: true }, cw: 2000, cy: -700, v: 4, tags: [{ text: 'Long limbs', x: 0.72, y: 0.72, w: 'limbs' }] }]],
  9: [[Story, { kind: 'stride', v: 1, w: 'chases' }]],
  10: [[KProp, { kind: 'rope', v: 2, stamp: { text: 'SNATCH', w: 'snatch', x: 0.25, y: 0.3 } }]],
  11: [[Story, { kind: 'woman', w: 'women' }]],
  12: [[KProp, { kind: 'quran', v: 0, tags: [{ text: 'Verses of the Quran', x: 0.3, y: 0.14, w: 'quran' }, { text: 'A strong voice', x: 0.72, y: 0.14, w: 'voice' }] }]],
  // 3. the end of pearling
  13: [[MapS, { pins: ['sharjah'], big: { text: '1940s', w: 'nineteen' }, mcx: 370, mcy: -150, mw: 1600 }], [Shore, { k: 'day', town: [-1800, -1100, -400, 300, 1000], fort: 1700, at: 'coral', cy: -500, v: 1, tags: [{ text: 'Coral and gypsum', x: 0.5, y: 0.14, w: 'coral' }] }]],
  14: [[SeaK, { k: 'day', sails: [{ x: -900, dx: 4 }, { x: 100, dx: 4, s: 0.6 }], v: 1, big: { text: '4 MONTHS', w: 'four' } }]],
  15: [[KProp, { kind: 'scale', tip: 'fell', tags: [{ text: 'Japanese cultured pearls', x: 0.5, y: 0.12, w: 'japanese' }] }]],
  16: [[Shore, { k: 'dusk', town: [-1800, -1000], hulls: [{ x: -1100, s: 0.8 }, { x: 0, dir: -1, s: 0.8 }, { x: 1100, s: 0.8 }], v: 3, stamp: { text: 'IDLE', w: 'stopped' } }]],
  17: [[Shore, { k: 'night', town: [-2200, -1500, -800], rafai: { x: [900, 300, 'left', 100], y: -60, s: 0.5, walk: true }, v: 1, w: 'emptied' }]],
  18: [[Lane, { blocked: 0, v: 0, stamp: { text: 'ROAD BLOCKED', w: 'block' } }]],
  // 4. Maryam
  19: [[Card, { big: { text: '1949', w: 'nineteen', y: 0.36 }, v: 1 }], [Lane, { k: 'day', who: [MY('smile', -200)], at: 'maryam', name: { name: 'MARYAM', sub: '20 years old', w: 'maryam' }, v: 2 }]],
  20: [[SeaK, { k: 'day', shore: true, cy: -300, who: [MY('wave', -700, 180), OB('wave', -250, 180)], sails: [{ x: 300, dx: 3, s: 0.7 }], v: 1, name: { name: 'RASHID', sub: 'her father, a pearl diver', w: 'rashid' }, stamp: { text: 'LAST SEASON', w: 'last', x: 0.68, y: 0.55 } }]],
  21: [[Room, { who: [SH('tired', -300), MY('listen', 300)], name: { name: 'SHAMMA', sub: 'her mother', w: 'shamma' }, tags: [{ text: 'A baby on the way', x: 0.5, y: 0.14, w: 'baby' }] }]],
  22: [[Room, { who: [HM('tell+S', -200)], v: 2, name: { name: 'HAMDA', sub: 'her grandmother', w: 'hamda' } }]],
  23: [[Lane, { k: 'day', who: [OB('stick', 0)], v: 1, name: { name: 'OBAID', sub: '8 years old', w: 'obaid' }, stamp: { text: 'MAN OF THE HOUSE', w: 'man' } }]],
  24: [[Room, { who: [HM('smile', -500), MY('smile', 0), OB('stick', 400)], v: 3, tags: [{ text: 'A family we imagined', x: 0.5, y: 0.14, w: 'imagined' }] }]],
  // 5. the rooftop tale
  25: [[Roof, { who: [HM('sit', -300), OB('sit', 300)], v: 1, tags: [{ text: 'Sleeping on the roofs', x: 0.5, y: 0.14, w: 'rooftops' }] }]],
  26: [[Roof, { who: [HM('tell', -400), OB('listen', 100)], lamp: -800, cw: 1800, v: 2 }]],
  27: [[Roof, { memory: true, who: [HM('pointup', -700)], cw: 2000, cy: -600, v: 1, w: 'saw' }]],
  28: [[Roof, { who: [OB('stick', 0), HM('smile', -500)], cw: 1700, v: 0 }]],
  29: [[Roof, { who: [MY('stare', 600)], cx: 300, cw: 1800, v: 3 }]],
  30: [[Roof, { who: [HM('warn', -300), MY('listen', 300)], lamp: -700, cw: 1700, v: 2 }], [SeaK, { k: 'night', sails: [{ x: -400, s: 0.45 }, { x: 500, s: 0.4 }], at: 'sea', v: 1 }]],
  // 6. the night of the birth
  31: [[Shore, { ...SB, hulls: [], flag: -200, cw: 1600, cx: -200, v: 4, w: 'still' }], [Room, { curtain: 400, cry: 'cried', who: [HM('shock', -600), OB('scared', -200)], at: 'cried' }]],
  32: [[Room, { curtain: 400, who: [MY('scared', -400)], v: 1, tags: [{ text: 'The midwife', x: 0.3, y: 0.14, w: 'midwife' }] }]],
  33: [[Shore, { k: 'night', town: [-2000, -1300, -600], lit: 900, fort: 1500, cx: 900, cw: 1800, v: 1, tags: [{ text: "The midwife's house", x: 0.5, y: 0.2, w: 'house' }] }]],
  34: [[Room, { who: [HM('no', -600), OB('listen', -150), MY('stare', 350)], v: 3, w: 'maryam' }]],
  35: [[Room, { who: [HM('warn', -250), MY('listen', 250)], cw: 1500, v: 0 }]],
  36: [[Room, { who: [HM('pointup', -250), MY('scared', 250)], cw: 1400, v: 2, stamp: { text: "DON'T LOOK UP", w: 'lift' } }]],
  // 7. the lane
  37: [[Room, { who: [MY('tie', 0)], door: 900, cw: 1600, v: 1 }], [Lane, { who: [MY('walk+L', -400)], at: 'went', v: 2 }]],
  38: [[Lane, { who: [MY('walk+L', 0, undefined, 0.8)], cy: -600, v: 4, tags: [{ text: 'Wind towers', x: 0.5, y: 0.12, w: 'towers' }] }]],
  39: [[Lane, { who: [MY('walk+L', 600, undefined, 0.6)], lit: 0, v: 1, w: 'shut' }]],
  40: [[Lane, { who: [MY('scared+L', 0)], cw: 1500, cy: -420, v: 0 }]],
  41: [[Lane, { open: true, litFar: 900, who: [MY('stare+L', 0)], v: 2 }]],
  42: [[Shore, { ...SB, who: [MY('walk+L', -1500)], cw: 3000, v: 1, tags: [{ text: 'Across the sand', x: 0.5, y: 0.14, w: 'sand' }] }]],
  // 8. the sail
  43: [[Shore, { ...SB, hulls: [{ x: -1100, s: 0.8 }, { x: 0, dir: -1, s: 0.8 }, { x: 1100, s: 0.8 }], v: 1, w: 'hauled' }]],
  44: [[Shore, { ...SB, who: [MY('run+L', -500)], cw: 2000, v: 0 }]],
  45: [[Shore, { ...SB, who: [MY('stare+L', -900)], rafai: { x: 500, y: -80, s: 0.5, rise: [0, 0.6, 'white', 60] }, cw: 2200, v: 2 }]],
  46: [[Shore, { ...SB, rafai: { x: 400, y: -80, s: 0.6 }, flag: -500, cw: 1800, v: 4, stamp: { text: 'NO WIND', w: 'wind', x: 0.25, y: 0.3 } }]],
  47: [[Shore, { ...SB, rafai: { x: [700, 200, 'came', 120], y: -40, s: 0.7, walk: true }, cw: 2000, cy: -500, v: 1 }], [KProp, { kind: 'limbs', at: 'limbs', v: 0 }]],
  48: [[Shore, { ...SB, rafai: { x: -200, y: 80, s: 0.85 }, who: [MY('scared+L', 700)], cw: 2600, v: 3 }]],
  // 9. the rope
  49: [[Shore, { ...SB, rafai: { x: -200, y: 80, s: 0.85, rope: 1 }, who: [MY('scared+L', 700)], ripple: { x: -150, y: -1250, at: 'whistle' }, cw: 2000, cy: -700, v: 4 }]],
  50: [[KProp, { kind: 'rope', v: 1, stamp: { text: 'FASTER', w: 'faster', x: 0.25, y: 0.3 } }]],
  51: [[Shore, { ...SB, rafai: { x: -500, y: 80, s: 0.8, rope: 1 }, who: [MY('run+L', 300)], cw: 2400, v: 1 }]],
  52: [[Shore, { ...SB, rafai: { x: -800, y: 80, s: 0.8, rope: 1, reach: [0, 0.8, 'rope', 12] }, who: [MB('scared+L', 400)], shawl: { x0: 400, y0: -560, x1: -400, y1: -1500, at: 'pulled', d: 30, fade: true }, cw: 2000, v: 0 }]],
  53: [[Shore, { ...SB, hulls: [], broken: 200, who: [MB('hide', 500, 140)], front: FR(-300), cx: 300, cw: 1800, v: 2 }]],
  54: [[KProp, { kind: 'face', v: 0 }]],
  // 10. behind the ship
  55: [[Shore, { ...SB, hulls: [], rafai: { x: -900, y: 80, s: 0.9, flap: 1 }, who: [MB('recite', 500, 140)], front: FR(-100), cw: 2000, cy: -600, v: 4 }]],
  56: [[KProp, { kind: 'limbs', v: 1 }]],
  57: [[KProp, { kind: 'hull', v: 2 }]],
  58: [[Shore, { ...SB, hulls: [{ x: 0, s: 1.6, y: 200, hatch: true }], who: [MB('listen', 950, 140)], cx: 300, cw: 1700, v: 0, ripple: { x: -40, y: -420, at: 'sound', s: 0.6 } }]],
  59: [[KProp, { kind: 'hull', v: 3, stamp: { text: "WHO'S THERE?", w: 'shouting', x: 0.5, y: 0.3 } }]],
  60: [[Shore, { ...SB, rafai: { x: -900, y: 80, s: 0.9, rope: [1, 0, 'stopped', 12] }, cx: -600, cw: 1800, v: 2 }]],
  // 11. Bu Salem
  61: [[Shore, { ...SB, hulls: [{ x: 0, s: 1.6, y: 200, hatch: true }], who: [BS('blind', -60, -280)], cw: 1700, cy: -650, v: 4 }]],
  62: [[Shore, { ...SB, hulls: [{ x: -300, s: 1.4, y: 200 }], who: [BS('blind', 500, 140)], cw: 1800, v: 1, name: { name: 'BU SALEM', sub: 'an old pearl diver', w: 'salem' } }]],
  63: [[Shore, { ...SB, hulls: [], rafai: { x: -700, y: 80, s: 0.85 }, who: [BS('shoutup', 500, 140)], cw: 2200, v: 0, stamp: { text: 'GO BACK', w: 'back', x: 0.7, y: 0.26 } }]],
  64: [[Shore, { ...SB, hulls: [], rafai: { x: -300, y: -40, s: 0.7, fold: [0, 1, 'fold', 110], o: [1, 0, 'vanished', 20] }, who: [MB('stare', 800, 140)], cw: 2600, v: 2 }]],
  65: [[Shore, { ...SB, hulls: [], who: [BS('kind', -250, 140), MB('listen', 250, 140)], cw: 1500, cy: -450, v: 1 }]],
  66: [[Shore, { ...SB, hulls: [], who: [BS('stickw', -200), MB('walk', 100)], lit: 900, cx: 300, cw: 2400, v: 1 }]],
  // 12. the newborn
  67: [[Lane, { who: [AY('walk', -300), MB('walk', 100)], v: 1, name: { name: 'AYSHA', sub: 'the midwife', w: 'aysha' } }]],
  68: [[Roof, { who: [HM('pray', -200), OB('tired', 300)], lamp: -700, v: 2 }]],
  69: [[Roof, { k: 'dawn', who: [HM('shock', -200)], v: 4, w: 'dawn' }], [KProp, { kind: 'baby', cry: 'cry', at: 'baby' }]],
  70: [[Room, { k: 'dawn', baby: 0, who: [AY('smile', -650), MY('smile', 550)], v: 1, name: { name: 'LITTLE RASHID', sub: 'born that night', w: 'rashid' } }]],
  71: [[Room, { k: 'dawn', who: [HM('laugh', -250), MY('hold', 300)], v: 0 }]],
  72: [[Roof, { k: 'dawn', who: [MY('stare', 300)], cx: 200, cw: 1700, v: 3 }], [KProp, { kind: 'shawl', fly: 0.6, at: 'shawl', v: 1, bg: '#1A1626' }]],
  // 13. the morning
  73: [[Shore, { ...DAY, who: [MY('walk', -900)], v: 1 }]],
  74: [[Shore, { ...DAY, hulls: [{ x: -1300 }], marks: [-1500, 2400], cy: -250, cw: 2200, v: 1, tags: [{ text: 'Long thin lines', x: 0.5, y: 0.14, w: 'lines' }] }]],
  75: [[KProp, { kind: 'lamp', k: 'day', marks: true, v: 0, stamp: { text: 'NO SHAWL', w: 'never' } }]],
  76: [[Shore, { ...DAY, hulls: [], marks: [-1500, 2400], who: [['m1', 'shrug', -500], ['m2', 'talk', -100], MY('listen', 400)], v: 2 }]],
  77: [[Shore, { ...DAY, hulls: [{ x: -300, s: 1.3, y: 200 }], who: [BS('blind', 500, 140)], cw: 1700, v: 3 }]],
  78: [[Shore, { ...DAY, hulls: [], marks: [-1500, 2400], wash: 'washed', cy: -250, v: 0 }]],
  // 14. the return
  79: [[KProp, { kind: 'cal', mark: 'qafal', v: 1, tags: [{ text: 'Al-Qafal: the return', x: 0.5, y: 0.1, w: 'qafal' }] }]],
  80: [[Shore, { ...GOLD, who: [['w1', 'sing', -900], ['w2', 'sing', -500], ['k1', 'cheer', -100], ['k2', 'run', 300], ['m3', 'wave', 700]], v: 1, tags: [{ text: 'Sharjah', x: 0.5, y: 0.14, w: 'sharjah' }] }]],
  81: [[SeaK, { k: 'gold', sails: [{ x: -900, s: 0.35, at: 'white' }, { x: -200, s: 0.4, at: 'horizon' }, { x: 600, s: 0.35, at: 'after' }], v: 2 }]],
  82: [[Shore, { ...GOLD, sails: [{ x: -500, s: 0.4, dx: -1 }, { x: 500, s: 0.35, dx: -1 }], who: [MY('hold', 0)], cw: 1600, cy: -450, v: 0 }]],
  83: [[Shore, { ...GOLD, sails: [{ x: 200, y: -120, s: 0.6 }], who: [RS('laugh', -200)], cw: 1800, v: 1 }]],
  84: [[Shore, { ...GOLD, who: [RS('lift', -100), MY('smile', 400)], cw: 1500, cy: -500, v: 2, stamp: { text: 'THE FINEST PEARL', w: 'pearl' } }]],
  // 15. what fell on the deck
  85: [[Roof, { who: [HM('listen', -800), RS('tell', -300), MY('listen', 300), OB('listen', 700)], lamp: 0, v: 1 }]],
  86: [[SeaK, { k: 'night', boat: true, crew: [['m1', 'sit', -300, -10], ['nakhuda', 'sit', 100, -10], RS('sit', 450, -10)], v: 1, tags: [{ text: 'The pearl banks', x: 0.5, y: 0.14, w: 'banks' }] }]],
  87: [[SeaK, { k: 'night', sails: [{ x: -1000, s: 0.55 }], rafai: { x: [1300, 300, 'pass', 120], y: -100, s: 0.45, walk: true }, v: 2 }]],
  88: [[SeaK, { k: 'night', boat: true, crew: [['nakhuda', 'pray', -200, -10], ['m1', 'scared', 200, -10], ['m2', 'scared', 500, -10]], rafai: { x: [1500, 2000, 'passed', 120], y: -150, s: 0.35 }, v: 0 }]],
  89: [[SeaK, { k: 'night', boat: true, crew: [RS('lookup', -300, -10)], fall: { at: 'fell', x: 200 }, cy: -600, v: 4 }]],
  90: [[KProp, { kind: 'bundle', open: 'opened', v: 0 }], [KProp, { kind: 'shawl', at: 'embroidered', v: 2, stamp: { text: "MARYAM'S SHAWL", w: 'maryams', x: 0.5, y: 0.78, rot: -4 } }]],
  // 16. the same night
  91: [[Roof, { who: [HM('turn', 0)], lamp: -500, cw: 1500, v: 0 }]],
  92: [[Roof, { who: [MY('ask', -200), RS('listen', 300)], lamp: 0, cw: 1600, v: 1 }]],
  93: [[Roof, { who: [RS('count', 0)], lamp: -500, cw: 1500, v: 2, stamp: { text: 'THURSDAY', w: 'thursday', x: 0.68, y: 0.2 } }]],
  94: [[KProp, { kind: 'cal', mark: 'night', baby: true, v: 3 }]],
  95: [[MapS, { pins: ['sharjah'], banks: 'banks', mcx: 200, mcy: -280, mw: 1500, tags: [{ text: 'A day and a night by ship', x: 0.5, y: 0.12, w: 'day' }], stamp: { text: 'BEFORE DAWN', w: 'dawn' } }]],
  96: [[Room, { clip: 0, who: [RS('tired', -450)], cy: -500, v: 1 }]],
  // 17. the legend in Emirati heritage
  97: [[Card, { v: 0, stamp: { text: 'THE STORY IS FICTION', w: 'imagined', x: 0.5, y: 0.32, rot: -4 }, tags: [{ text: 'The legend is real', x: 0.5, y: 0.62, w: 'real' }] }]],
  98: [[KProp, { kind: 'book', v: 1, big: { count: [0, 37], text: '', w: 'thirty', x: 0.8, y: 0.08 }, tags: [{ text: 'Dr Abdulaziz Al Musallam', x: 0.3, y: 0.1, w: 'abdulaziz' }] }]],
  99: [[KProp, { kind: 'book', hi: 'khattaf', v: 2 }]],
  100: [[KProp, { kind: 'case', v: 0, tags: [{ text: 'Sharjah Heritage Museum', x: 0.5, y: 0.12, w: 'museum' }] }]],
  101: [[Story, { kind: 'storm', w: 'sailors' }], [Story, { kind: 'hover', at: 'hover', v: 1 }]],
  102: [[Lane, { blocked: 0, v: 2, tags: [{ text: 'After the pearl age', x: 0.5, y: 0.14, w: 'ended' }] }]],
  // 18. why the grandmothers told it
  103: [[Story, { kind: 'granny', v: 0, w: 'grandmothers' }]],
  104: [[Shore, { ...SB, wash: 'tide', v: 1, tags: [{ text: 'Dangerous in the dark', x: 0.5, y: 0.14, w: 'dangerous' }] }]],
  105: [[Lane, { k: 'day', who: [['w1', 'talk', -500], ['k1', 'idle', -100], ['w2', 'listen', 400]], v: 3, big: { text: '4 MONTHS', w: 'months' } }]],
  106: [[Story, { kind: 'guard', w: 'guard' }]],
  107: [[Story, { kind: 'divers', v: 1 }]],
  108: [[Story, { kind: 'join', w: 'between', v: 2 }]],
  // 19. today
  109: [[Modern, { kind: 'corniche', who: [['m1', 'walk', -600], ['w1', 'walkl', 500]], v: 1, tags: [{ text: 'Sharjah today', x: 0.5, y: 0.14, w: 'today' }] }]],
  110: [[Modern, { kind: 'heart', who: [['m2', 'walk', -700], ['k1', 'walk', -400], ['w2', 'talk', 500]], v: 2, tags: [{ text: 'Heart of Sharjah', x: 0.5, y: 0.14, w: 'heart' }] }]],
  111: [[Modern, { kind: 'home', who: [OR('smile', 0)], v: 1, name: { name: 'RASHID', sub: 'born that night in 1949', w: 'rashid' } }]],
  112: [[KProp, { kind: 'chest', open: 'keeps', v: 0 }]],
  113: [[Modern, { kind: 'corniche', who: [GR('walk', -300)], far: 900, cw: 2000, v: 1 }]],
  114: [[Modern, { kind: 'home', who: [OR('phone', 0)], v: 2 }], [KProp, { kind: 'phone', at: 'come', v: 1 }]],
  // 20. the end
  115: [[Modern, { kind: 'home', who: [GR('ask', -300), OR('listen', 300)], v: 0 }]],
  116: [[Modern, { kind: 'home', shawl: -150, who: [OR('talk', 350)], cw: 1700, v: 1 }]],
  117: [[Card, { q: true, v: 2, tags: [{ text: 'Jinn?', x: 0.2, y: 0.22, w: 'jinn' }, { text: 'A tale?', x: 0.5, y: 0.68, w: 'tale' }, { text: 'Something else?', x: 0.8, y: 0.22, w: 'something' }] }]],
  118: [[Card, { v: 1, stamp: { text: 'COMMENT BELOW', w: 'comments', x: 0.5, y: 0.4, rot: -5 } }]],
  119: [[Shore, { ...SB, hulls: [], cw: 2400, cy: -500, v: 1 }]],
  120: [[Shore, { ...SB, hulls: [], rafai: { x: 300, y: -100, s: 0.4, rise: [0, 1, 'sail', 60] }, cw: 2200, cy: -500, v: 2 }]],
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
