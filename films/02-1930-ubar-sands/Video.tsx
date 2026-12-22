// Ubar: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, this story's cast and sets in ubkit.tsx
// (+ abkit, mughkit, bahlakit, dukit, duwkit, silkit, qkit, zzkit copied from Wadi Abqar).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, DesertS, Legend, MapS, Modern, O, Prop, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const SA = (a: string, x = 0, y?: number) => ['salim', a, x, y];
const MU = (a: string, x = -400, y?: number) => ['musallam', a, x, y];
const AH = (a: string, x = 400, y?: number) => ['ahmad', a, x, y];
const OS = (a: string, x = -200, y?: number) => ['oldsalim', a, x, y];
const RUIN = { x: 200, rise: 1 };
const THREE = [['musallam', -1000, 300], ['ahmad', -1300, 0], ['salim', -1600, -300]];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[DesertS, { k: 'night', ghost: { y: -40, s: 0.75, o: 1 }, crest: { x: 0, y: -20, w: 2400 }, v: 0 }], [Prop, { kind: 'stone', at: 'takes', w: 'takes', v: 1 }]],
  2: [[DesertS, { k: 'day', camels: 3, load: true, camx: -900, who: [['m2', 'walk', -300], ['m3', 'walk', 200]], v: 1, tags: [{ text: 'UBAR', x: 0.3, y: 0.16, w: 'ubar' }, { text: 'They passed in silence', x: 0.66, y: 0.26, w: 'voices' }] }]],
  3: [[DesertS, { k: 'dusk', storm: 'storm', v: 2, big: { text: '1931', sub: 'Dhofar', w: '1931', x: 0.24, y: 0.1 } }], [DesertS, { k: 'dawn', ruin: { x: 200, at: 'uncovered' }, at: 'uncovered', v: 0 }]],
  4: [[DesertS, { k: 'day', ruin: { x: 600, s: 0.7 }, who: [SA('stare', -300), MU('look', -750), AH('point', 100)], cx: -200, v: 1 }]],
  5: [[Prop, { kind: 'satimg', v: 0, big: { text: '1992', sub: 'sixty years later', w: 'sixty', x: 0.78, y: 0.1 } }]],
  6: [[Title, {}]],
  // 2. what is Ubar
  7: [[Prop, { kind: 'book', w: 'tales', v: 0 }], [Legend, { kind: 'oasis', at: 'fertile', v: 1, tags: [{ text: 'Palms, water, palaces', x: 0.66, y: 0.16, w: 'palms' }] }]],
  8: [[Legend, { kind: 'proud', w: 'rich', v: 2, stamp: { text: 'PROUD', w: 'proud', x: 0.72, y: 0.22 } }]],
  9: [[Legend, { kind: 'wind', w: 'wind', v: 0, tags: [{ text: 'A wind for days', x: 0.5, y: 0.14, w: 'days' }] }]],
  10: [[Legend, { kind: 'jinnland', v: 1, tags: [{ text: 'A land of jinn', x: 0.5, y: 0.14, w: 'jinn' }], stamp: { text: 'A LEGEND', w: 'lives', x: 0.72, y: 0.24 } }]],
  11: [[Legend, { kind: 'lost', w: 'lost', v: 3, stamp: { text: 'LOST', w: 'lost', x: 0.7, y: 0.2 } }]],
  12: [[Legend, { kind: 'wallring', w: 'singing', v: 2 }]],
  // 3. 'Ad and Iram
  13: [[Card, { ar: 'إرم ذات العماد', arSize: 170, v: 0, tags: [{ text: 'QURAN 89:6-8', x: 0.5, y: 0.72, w: 'quran' }] }]],
  14: [[MapS, { pins: ['south'], hi: 'south', shade: { x: -150, y: 700, rx: 650, ry: 260 }, mcx: 100, mcy: 450, mw: 2600, v: 1, tags: [{ text: "'AD: south Arabia", x: 0.3, y: 0.18, w: 'ad' }] }]],
  15: [[Card, { q: true, v: 1, tags: [{ text: 'IRAM = UBAR?', x: 0.5, y: 0.2, w: 'iram' }] }]],
  16: [[Legend, { kind: 'scholar', w: 'reject', v: 0, stamp: { text: 'NO PROOF', w: 'evidence', x: 0.7, y: 0.22 } }]],
  17: [[MapS, { shade: { x: 150, y: 450, rx: 600, ry: 300 }, pins: ['rubkhali'], hi: 'rubkhali', mcx: 200, mcy: 450, mw: 2400, v: 2, tags: [{ text: 'A LAND AND TRIBES', x: 0.5, y: 0.16, w: 'land' }] }]],
  18: [[Legend, { kind: 'caravan', w: 'tale', v: 3 }]],
  // 4. the frankincense road
  19: [[Prop, { kind: 'resin', w: 'tree', v: 0, tags: [{ text: 'DHOFAR', x: 0.3, y: 0.16, w: 'dhofar' }] }]],
  20: [[MapS, { routes: [['salalah', 'levant']], camels: ['salalah', 'levant'], pins: ['salalah'], hi: 'salalah', w: 'camels', mcx: -300, mcy: -300, mw: 3400, v: 1, tags: [{ text: 'LEVANT', x: 0.22, y: 0.16, w: 'levant' }, { text: 'EGYPT', x: 0.4, y: 0.24, w: 'egypt' }, { text: 'ROME', x: 0.22, y: 0.32, w: 'rome' }] }]],
  21: [[DesertS, { k: 'day', well: { x: -500 }, camels: 3, load: true, camx: 100, who: [['m2', 'work', -250]], v: 2, tags: [{ text: 'A WELL AND A FORT', x: 0.66, y: 0.16, w: 'well' }] }]],
  22: [[MapS, { routes: [['salalah', 'shisr'], ['shisr', 'c2']], pins: ['salalah', 'shisr'], hi: 'shisr', w: 'station', mcx: 350, mcy: 450, mw: 1800, v: 0, tags: [{ text: 'UBAR?', x: 0.56, y: 0.3, w: 'ubar' }] }]],
  23: [[Prop, { kind: 'parchment', w: 'map', v: 1, tags: [{ text: 'PTOLEMY', x: 0.3, y: 0.14, w: 'ptolemy' }, { text: '~1,900 YEARS AGO', x: 0.7, y: 0.14, w: '1900' }, { text: 'OMANUM EMPORIUM', x: 0.5, y: 0.24, w: 'market' }] }]],
  24: [[Prop, { kind: 'parchment', w: 'ubar', v: 2, stamp: { text: 'UBAR?', w: 'ubar', x: 0.72, y: 0.24 } }]],
  // 5. our story
  25: [[DesertS, { k: 'dusk', crest: { x: 0, y: -20, w: 2400 }, fire: -600, v: 0, stamp: { text: 'FICTION', w: 'imagined', x: 0.3, y: 0.22 }, tags: [{ text: 'built on the legend', x: 0.68, y: 0.14, w: 'built' }] }]],
  26: [[MapS, { pins: ['shisr'], hi: 'shisr', mcx: 380, mcy: 520, mw: 1300, v: 1, name: { name: 'SHISR, DHOFAR', sub: 'winter 1931', w: 'shisr' }, big: { text: '1931', w: '1931', x: 0.8, y: 0.1 } }]],
  27: [[DesertS, { k: 'day', camels: 2, camwalk: true, camx: 300, who: [SA('walk', -300)], v: 0, name: { name: 'SALIM', sub: 'twelve', w: 'salim' } }], [DesertS, { k: 'day', rider: { c: 'musallam', x0: -700, x1: 300 }, at: 'musallam', v: 1, name: { name: 'MUSALLAM', sub: 'his grandfather', w: 'musallam' } }]],
  28: [[DesertS, { k: 'day', crest: { x: 0, y: -40, w: 2000 }, who: [AH('run', -200, -40)], v: 2, name: { name: 'AHMAD', sub: 'his cousin, sixteen', w: 'ahmad' } }]],
  29: [[DesertS, { k: 'day', who: [MU('kneel', 0)], prints: { x0: -1100, y0: 150, n: 10 }, v: 3, tags: [{ text: 'Every dune, every well', x: 0.5, y: 0.14, w: 'dune' }] }]],
  30: [[MapS, { routes: [['shisr', 'farwell']], pins: ['shisr', 'farwell'], hi: 'farwell', w: 'distant', mcx: 330, mcy: 520, mw: 1300, v: 0, tags: [{ text: 'A DISTANT WELL', x: 0.4, y: 0.2, w: 'distant' }] }]],
  // 6. the road to Ubar
  31: [[DesertS, { k: 'day', tracks: { at: 'lines' }, who: [MU('point', -500), SA('look', 100), AH('look', 450)], camels: 2, camx: -1300, v: 1, w: 'pointed' }]],
  32: [[DesertS, { k: 'day', tracks: { t: 1 }, who: [MU('tell', -300)], v: 2, tags: [{ text: 'THE ROAD TO UBAR', x: 0.5, y: 0.16, w: 'road' }] }]],
  33: [[DesertS, { k: 'day', who: [AH('shrug', 200), SA('look', -350)], v: 0, w: 'laughing', tags: [{ text: 'GOLD?', x: 0.66, y: 0.2, w: 'gold' }] }]],
  34: [[Prop, { kind: 'face', who: 'musallam', act: 'warn', w: 'laugh', warm: true, v: 1, stamp: { text: 'UBAR TAKES', w: 'takes', x: 0.72, y: 0.24 } }]],
  35: [[DesertS, { k: 'day', who: [MU('warn', -200), SA('listen', -600), AH('look', 300)], w: 'stone', v: 2, tags: [{ text: 'NOT ONE STONE', x: 0.5, y: 0.14, w: 'single' }] }]],
  36: [[DesertS, { k: 'day', tracks: { t: 0.7 }, rider: { c: 'thomas', x0: -900, x1: 400, s: 0.6 }, v: 3, big: { text: '1930', sub: 'a foreign traveller', w: 'year', x: 0.78, y: 0.1 } }]],
  // 7. the storm
  37: [[DesertS, { k: 'dusk', camels: 3, camx: 300, who: [SA('look', -400)], v: 0, w: 'yellow', tags: [{ text: 'SILENCE', x: 0.66, y: 0.18, w: 'silent' }] }]],
  38: [[DesertS, { k: 'dusk', camels: 2, camx: 400, who: [MU('warn', -300), SA('listen', -700)], v: 1, w: 'kneel' }]],
  39: [[DesertS, { k: 'dusk', storm: 'storm', who: [SA('scared', -500), MU('stare', -850)], v: 2 }]],
  40: [[DesertS, { k: 'dusk', storm: 0.85, who: [SA('cloth', 0)], cw: 1600, v: 0, w: 'wrapped' }]],
  41: [[DesertS, { k: 'night', storm: 0.6, rings: { x: 400, y: -400, at: 'drums' }, who: [SA('listen', -300)], v: 1 }]],
  42: [[DesertS, { k: 'dawn', camels: 2, camx: 600, who: [SA('sit', -400), MU('sit', -750), AH('sit', 0)], v: 3, w: 'dawn' }]],
  // 8. the wall
  43: [[DesertS, { k: 'dawn', crest: { x: 300, y: -30, w: 2200 }, camels: 2, camx: -1100, v: 0, w: 'changed' }]],
  44: [[DesertS, { k: 'dawn', ruin: { x: 300, at: 'wall' }, who: [SA('shock', -800)], cx: -100, v: 1 }]],
  45: [[DesertS, { k: 'day', ruin: RUIN, cx: 900, cw: 1600, v: 2, tags: [{ text: 'CARVINGS', x: 0.3, y: 0.16, w: 'carvings' }] }]],
  46: [[DesertS, { k: 'day', ruin: RUIN, who: [AH('dig', -100)], v: 0, w: 'digging' }]],
  47: [[DesertS, { k: 'day', ruin: { x: 600, s: 0.7 }, who: [MU('pray', -700)], cx: -200, v: 1, w: 'recited' }]],
  48: [[DesertS, { k: 'day', ruin: { x: 700, s: 0.7 }, who: [MU('comfort', -800), SA('look', -450)], cx: -200, v: 3, tags: [{ text: "LOOK, DON'T TOUCH", x: 0.5, y: 0.14, w: 'touch' }] }]],
  // 9. the singing sand
  49: [[DesertS, { k: 'night', fire: -300, who: [SA('sit', -650), MU('sit', 100), AH('sit', 450)], v: 0, w: 'night' }]],
  50: [[DesertS, { k: 'night', fire: -300, ridge: { x: 500, y: -380, w: 1400 }, rings: { x: 500, y: -420, at: 'sound' }, who: [SA('listen', -650)], v: 1 }]],
  51: [[DesertS, { k: 'night', fire: -600, rings: { x: 0, y: -350, s: 0.7 }, who: [SA('listen', 0)], cw: 1400, v: 2, w: 'chest' }]],
  52: [[DesertS, { k: 'night', ghost: { y: -80, s: 0.6, at: 'drums', o: 0.6 }, fire: -700, who: [AH('whisper', -300)], v: 0 }]],
  53: [[DesertS, { k: 'night', fire: -300, rings: { x: 500, y: -350 }, who: [MU('tell', 0)], v: 3, tags: [{ text: 'SINGING SANDS', x: 0.66, y: 0.16, w: 'sings' }] }]],
  54: [[DesertS, { k: 'night', ruin: { x: 600, s: 0.6 }, who: [SA('lie', -400, 150)], fire: -900, v: 1, w: 'slept' }]],
  // 10. the piece
  55: [[DesertS, { k: 'dawn', ruin: { x: 500, s: 0.7 }, who: [SA('wake', -900, 150), AH('kneel', 300)], v: 0, w: 'woke' }]],
  56: [[Prop, { kind: 'burner', w: 'incense', v: 1, tags: [{ text: 'A CARVED STONE BURNER', x: 0.5, y: 0.14, w: 'carved' }] }]],
  57: [[DesertS, { k: 'dawn', camels: 1, camx: 400, who: [AH('cloth', 0)], v: 2, w: 'hid' }]],
  58: [[Prop, { kind: 'face', who: 'ahmad', act: 'whisper', w: 'finger', v: 0 }]],
  59: [[Prop, { kind: 'face', who: 'salim', act: 'look', w: 'brave', v: 3 }]],
  60: [[DesertS, { k: 'dawn', riders: THREE, v: 1, w: 'rode' }]],
  // 11. lost
  61: [[DesertS, { k: 'day', riders: THREE, tracks: { t: 0.5 }, v: 0, w: 'whole' }]],
  62: [[DesertS, { k: 'dusk', ruin: { x: 700, s: 0.7 }, riders: [['musallam', -1200, -500], ['ahmad', -1500, -800], ['salim', -1800, -1100]], v: 2, tags: [{ text: 'DAY 1', x: 0.3, y: 0.16, w: 'sunset' }] }]],
  63: [[Prop, { kind: 'face', who: 'musallam', act: 'shock', w: 'impossible', warm: true, v: 1 }]],
  64: [[DesertS, { k: 'dusk', ruin: { x: 600, s: 0.7 }, riders: [['musallam', -1100, -400], ['ahmad', -1400, -700]], v: 3, tags: [{ text: 'DAY 2', x: 0.3, y: 0.16, w: 'second' }] }]],
  65: [[Prop, { kind: 'skin', w: 'water', v: 0 }], [DesertS, { k: 'day', camels: 2, camx: 300, who: [AH('tired', -300)], at: 'camels', v: 1 }]],
  66: [[DesertS, { k: 'day', well: { x: 0 }, who: [MU('shock', 450)], v: 2, tags: [{ text: 'DAY 3', x: 0.3, y: 0.16, w: 'third' }], stamp: { text: 'DRY', w: 'dry', x: 0.7, y: 0.24 } }]],
  // 12. the confession
  67: [[DesertS, { k: 'night', fire: 0, who: [SA('tired', -400), MU('sit', 450)], v: 0, w: 'silent' }]],
  68: [[DesertS, { k: 'night', fire: 500, who: [SA('whisper', -200), MU('listen', 150)], cw: 1700, v: 1, w: 'took' }]],
  69: [[Prop, { kind: 'face', who: 'musallam', act: 'stare', w: 'looked', warm: true, v: 2 }]],
  70: [[DesertS, { k: 'night', fire: -500, who: [AH('shake', 200)], v: 3, w: 'denied' }], [DesertS, { k: 'night', fire: -500, who: [AH('offer', 0)], burner: { x: 260, y: -290, s: 0.5 }, at: 'stood', v: 0 }]],
  71: [[Prop, { kind: 'face', who: 'musallam', act: 'tell', w: 'sand', warm: true, v: 1, tags: [{ text: 'THE SAND KNOWS', x: 0.5, y: 0.14, w: 'knows' }] }]],
  72: [[DesertS, { k: 'night', fire: 0, who: [MU('tell', -300), AH('tired', 400)], v: 2, tags: [{ text: 'TONIGHT', x: 0.66, y: 0.18, w: 'tonight' }] }]],
  // 13. the return
  73: [[DesertS, { k: 'night', ruin: { x: 700, s: 0.7 }, rings: { x: 700, y: -400, s: 0.8 }, who: [MU('walk', -900), AH('walk', -600), SA('walk', -300)], v: 0, w: 'walked' }]],
  74: [[DesertS, { k: 'night', ruin: RUIN, who: [AH('dig', -150)], v: 1, w: 'dug' }]],
  75: [[DesertS, { k: 'night', ruin: RUIN, who: [AH('kneel', -250)], burner: { x: 40, y: 40, s: 0.5, glow: 1 }, cw: 1600, v: 2, w: 'burner' }]],
  76: [[DesertS, { k: 'night', ruin: RUIN, rings: { x: 200, y: -450, off: 'silent' }, who: [SA('freeze', -800)], v: 0, stamp: { text: 'SILENCE', w: 'silent', x: 0.7, y: 0.22 } }]],
  77: [[DesertS, { k: 'night', ruin: { x: 200, cover: 'wind' }, v: 3, w: 'wind' }]],
  78: [[DesertS, { k: 'night', camels: 2, camx: 600, who: [MU('leavel', 200), AH('leavel', 450), SA('leavel', 700)], v: 1, w: 'looked' }]],
  // 14. the road
  79: [[DesertS, { k: 'dawn', tracks: { at: 'tracks' }, riders: THREE, v: 0 }]],
  80: [[DesertS, { k: 'day', well: { x: -300 }, camels: 3, camx: 200, who: [SA('smile', -800)], v: 1, w: 'water' }]],
  81: [[DesertS, { k: 'day', crest: { x: 300, y: -30, w: 2000 }, who: [SA('look', -500)], v: 2, w: 'turned' }]],
  82: [[DesertS, { k: 'day', who: [SA('ask', -200), MU('listen', 250)], cw: 1700, v: 0, w: 'asked' }]],
  83: [[Prop, { kind: 'face', who: 'musallam', act: 'tender', w: 'ours', warm: true, v: 3 }]],
  84: [[DesertS, { k: 'dusk', rider: { c: 'ahmad', x0: -800, x1: 400 }, v: 1, w: 'never' }]],
  // 15. the foreign man
  85: [[DesertS, { k: 'day', rider: { c: 'thomas', x0: -700, x1: 300 }, v: 0, name: { name: 'BERTRAM THOMAS', sub: 'British traveller', w: 'thomas' } }]],
  86: [[MapS, { shade: { x: 100, y: 420, rx: 620, ry: 280 }, pins: ['rubkhali'], hi: 'rubkhali', mcx: 200, mcy: 420, mw: 2200, v: 1, big: { text: '1930', w: '1930', x: 0.8, y: 0.1 }, tags: [{ text: 'THE EMPTY QUARTER', x: 0.4, y: 0.2, w: 'empty' }] }]],
  87: [[Legend, { kind: 'caravan', w: 'city', v: 2 }]],
  88: [[DesertS, { k: 'day', tracks: { t: 1 }, who: [['thomas', 'stare', -500], ['m2', 'point', 250]], v: 3, tags: [{ text: 'THE ROAD TO UBAR', x: 0.5, y: 0.14, w: 'road' }] }]],
  89: [[MapS, { routes: [['salalah', 'shisr']], pins: ['salalah'], hi: 'salalah', w: 'drew', mcx: 400, mcy: 560, mw: 1400, v: 0, stamp: { text: 'NEVER RETURNED', w: 'never', x: 0.7, y: 0.24 } }]],
  90: [[Prop, { kind: 'book', w: 'words', v: 1, tags: [{ text: 'THE SPARK', x: 0.5, y: 0.14, w: 'spark' }] }]],
  // 16. fire from the sky
  91: [[DesertS, { k: 'day', rider: { c: 'philby', x0: -800, x1: 300 }, v: 2, big: { text: '1932', w: '1932', x: 0.8, y: 0.1 }, name: { name: 'JOHN PHILBY', sub: 'British explorer', w: 'philby' } }]],
  92: [[Legend, { kind: 'caravan', w: 'burned', v: 0, stamp: { text: 'FIRE FROM THE SKY', w: 'sky', x: 0.66, y: 0.22 } }]],
  93: [[MapS, { pins: ['wabar'], hi: 'wabar', mcx: 0, mcy: 320, mw: 1500, v: 1, name: { name: 'WABAR', sub: '2 February 1932', w: 'february' } }]],
  94: [[Prop, { kind: 'glass', w: 'craters', v: 2, tags: [{ text: 'BLACK GLASS', x: 0.3, y: 0.16, w: 'glass' }, { text: 'IRON', x: 0.7, y: 0.16, w: 'iron' }] }]],
  95: [[Prop, { kind: 'meteor', w: 'rock', v: 0, tags: [{ text: 'UNDER 250 YEARS AGO', x: 0.5, y: 0.14, w: 'hundred' }] }]],
  96: [[Prop, { kind: 'glass', w: 'city', v: 3, stamp: { text: 'NO CITY', w: 'city', x: 0.7, y: 0.24 } }]],
  // 17. pictures from space
  97: [[Modern, { kind: 'desk', v: 0, name: { name: 'NICHOLAS CLAPP', sub: 'filmmaker', w: 'clapp' } }]],
  98: [[Prop, { kind: 'sat', w: 'satellite', v: 1, tags: [{ text: 'NASA', x: 0.3, y: 0.16, w: 'nasa' }] }]],
  99: [[Prop, { kind: 'satimg', w: 'lines', v: 2, tags: [{ text: 'SHISR', x: 0.62, y: 0.3, w: 'shisr' }] }]],
  100: [[DesertS, { k: 'day', sink: { x: 400, fall: 0 }, who: [['zarins', 'dig', -500], ['m2', 'dig', -900]], v: 0, name: { name: 'JURIS ZARINS', sub: 'archaeologist', w: 'zarins' } }]],
  101: [[Prop, { kind: 'sinkhole', w: 'fallen', v: 1 }]],
  102: [[Prop, { kind: 'news', w: 'announced', v: 2, stamp: { text: 'FEB 1992', w: '1992', x: 0.76, y: 0.7 } }]],
  // 18. Salim returns
  103: [[DesertS, { k: 'day', sink: { x: 600 }, who: [OS('walks', -500), ['grandson2', 'walk', -150]], v: 0, w: 'cane', big: { text: '1992', w: 'winter', x: 0.2, y: 0.1 } }]],
  104: [[Prop, { kind: 'face', who: 'oldsalim', act: 'gaze', w: 'salim', warm: true, v: 1, name: { name: 'SALIM', sub: 'seventy-three', w: 'salim' } }]],
  105: [[DesertS, { k: 'day', sink: { x: 300 }, who: [OS('stare', -600)], v: 2, w: 'fallen' }]],
  106: [[Prop, { kind: 'face', who: 'oldsalim', act: 'shake', w: 'one', warm: true, v: 3, stamp: { text: 'NOT THIS ONE', w: 'one', x: 0.72, y: 0.24 } }]],
  107: [[DesertS, { k: 'night', ruin: RUIN, who: [SA('stare', -700)], v: 0, tags: [{ text: 'DEEPER IN THE SANDS', x: 0.5, y: 0.14, w: 'deeper' }] }]],
  108: [[DesertS, { k: 'dusk', suv: { x: 700 }, rings: { x: -400, y: -450, s: 0.5, at: 'singing' }, who: [OS('walks', -400)], v: 1, w: 'car' }]],
  // 19. what science says
  109: [[Modern, { kind: 'board', word: 'UBAR?', w: 'scientists', v: 0 }]],
  110: [[Prop, { kind: 'quote', by: 'JURIS ZARINS, 1996', w: 'zarins', v: 1 }]],
  111: [[MapS, { routes: [['salalah', 'shisr'], ['shisr', 'c1'], ['c1', 'c2'], ['c2', 'c3'], ['c3', 'c4']], pins: ['shisr', 'c1', 'c2', 'c3', 'c4'], hi: 'shisr', w: 'caravan', mcx: 150, mcy: 200, mw: 2200, v: 2, tags: [{ text: 'A CHAIN OF CARAVAN STOPS', x: 0.5, y: 0.14, w: 'station' }] }]],
  112: [[Prop, { kind: 'wellpull', w: 'water', v: 0 }]],
  113: [[Prop, { kind: 'grains', w: 'sliding', v: 3, tags: [{ text: 'BOOMING DUNES', x: 0.3, y: 0.16, w: 'real' }] }]],
  114: [[Card, { q: true, v: 2, w: 'another' }]],
  // 20. ending
  115: [[DesertS, { k: 'night', ghost: { y: -40, s: 0.6, o: 0.9 }, crest: { x: 0, y: -20, w: 2400 }, v: 0, w: 'tale' }]],
  116: [[DesertS, { k: 'night', ruin: { x: 200, rise: 0.2 }, v: 2, w: 'dune' }]],
  117: [[Legend, { kind: 'teller', w: 'wall', v: 1, stamp: { text: 'TAKE NOTHING', w: 'nothing', x: 0.7, y: 0.24 } }]],
  118: [[Prop, { kind: 'face', who: 'musallam', act: 'tell', w: 'sand', warm: true, v: 0 }]],
  119: [[DesertS, { k: 'night', ghost: { y: -40, s: 0.5, o: 0.6 }, v: 1, w: 'god' }]],
  120: [[Modern, { kind: 'end', w: 'comments', v: 0 }]],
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
