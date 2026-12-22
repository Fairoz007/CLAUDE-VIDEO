// The Nasnas: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in nnkit.tsx (+ dukit, silkit, darakit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Camp, Card, Legend, MapS, Modern, O, Prop, Road, Room, Title, Town, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const SL = (a: string, x = 200, y?: number) => ['salim', a, x, y];
const AL = (a: string, x = -300, y?: number) => ['ali', a, x, y];
const BK = (a: string, x = -500, y?: number) => ['bukhamis', a, x, y];
const MO = (a: string, x = -300, y?: number) => ['mother', a, x, y];
const OS = (a: string, x = -300, y?: number) => ['oldsalim', a, x, y];
const HU = (a: string, x = 300) => [['hunter', a, x], ['hunter2', a, x + 260]];
const TH = { thick: { x: 300, w: 3600, s: 0.85 } };
const THN = (shake?: string | number) => ({ thick: { x: 300, w: 3600, s: 0.85, shake } });
const V1 = 'يا راحلين، ونصفُ القلبِ يتبعُكم';
const V2 = 'عودوا، فنصفي بلا نصفٍ يناديكم';
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Camp, { ...THN(0.2), tent: -900, fire: { x: -700 }, who: [SL('listen', -350)], song: { x: 700, y: -560, at: 'verse', out: 'stopped' }, cx: 200, v: 0 }]],
  2: [[Camp, { ...TH, tent: -900, fire: { x: -500 }, who: [SL('stare', -200)], cw: 1700, cx: -200, v: 1, name: { name: 'SALIM', sub: 'fourteen', w: 'salim' } }], [Room, { kind: 'home', who: [MO('sing', -300), SL('smile', 250)], song: { x: -300, y: -760 }, at: 'mother', v: 2 }]],
  3: [[Camp, { k: 'dusk', ...TH, tent: -800, fire: false, who: [BK('warn', -350), SL('listen', 200)], cw: 1800, v: 2, stamp: { text: 'DO NOT ANSWER', w: 'answer', x: 0.5, y: 0.2 } }]],
  4: [[Prop, { kind: 'face', whisper: true, open: 0.3, v: 0, w: 'answered' }]],
  5: [[Camp, { k: 'dawn', ...TH, tent: -100, fire: false, hops: { ring: { cx: -100, cy: 200, rx: 700, ry: 150, laps: 1 }, n: 16, t: 'tracks' }, who: [['m2', 'point', -1000]], v: 3, stamp: { text: 'ONE FOOT', w: 'foot', x: 0.7, y: 0.22 } }]],
  6: [[Title, {}]],
  // 2. what is the nasnas
  7: [[Prop, { kind: 'book', w: 'wonders', v: 0, tags: [{ text: 'Books of wonders', x: 0.7, y: 0.14, w: 'books' }] }]],
  8: [[Legend, { kind: 'half', v: 1, tags: [{ text: 'HALF A HEAD', x: 0.68, y: 0.2, w: 'head' }, { text: 'ONE EYE', x: 0.68, y: 0.3, w: 'eye' }, { text: 'ONE ARM', x: 0.3, y: 0.4, w: 'arm' }, { text: 'ONE LEG', x: 0.3, y: 0.52, w: 'leg' }] }]],
  9: [[Legend, { kind: 'hop', v: 0, w: 'hops' }], [Prop, { kind: 'book', at: 'lane', v: 2, name: { name: 'EDWARD LANE', sub: '19th century', w: 'lane' } }]],
  10: [[MapS, { pins: ['hadramawt', 'shihr'], w: 'thickets', hadra: 'hadramawt', mcx: -500, mw: 2600, v: 1, tags: [{ text: 'Thickets of Hadramawt', x: 0.32, y: 0.2, w: 'hadramawt' }] }]],
  11: [[Legend, { kind: 'branch', v: 2, w: 'speaks', stamp: { text: 'IT SPEAKS', w: 'speaks', x: 0.68, y: 0.22 } }]],
  12: [[Legend, { kind: 'hunt', v: 3, w: 'tongue' }]],
  // 3. where did it come from
  13: [[Legend, { kind: 'granny', v: 0 }]],
  14: [[Legend, { kind: 'iram', v: 1, w: 'iram', tags: [{ text: 'Old Iram', x: 0.5, y: 0.16, w: 'iram' }] }]],
  15: [[Legend, { kind: 'kohl', v: 2, w: 'kohl', tags: [{ text: 'A Thousand and One Nights', x: 0.5, y: 0.14, w: 'thousand' }] }]],
  16: [[Legend, { kind: 'shiqq', v: 0, w: 'shiqq', tags: [{ text: 'THE SHIQQ', x: 0.65, y: 0.16, w: 'shiqq' }] }]],
  17: [[Legend, { kind: 'jahiz', v: 1, name: { name: 'AL-JAHIZ', sub: 'writer of Basra, 9th century', w: 'jahiz' } }]],
  18: [[Legend, { kind: 'insult', v: 3, w: 'word', stamp: { text: 'JUST A WORD', w: 'word', x: 0.3, y: 0.24 } }]],
  // 4. the frankincense coast, 1936
  19: [[Road, { hills: true, trees: [-900, -200, 700], camels: 0, v: 0, big: { text: '1936', sub: 'Dhofar, Oman', w: 'nineteen', y: 0.1 } }]],
  20: [[Prop, { kind: 'resin', v: 1, w: 'frankincense', tags: [{ text: 'Frankincense', x: 0.3, y: 0.16, w: 'frankincense' }] }], [Road, { hills: true, trees: [-1100, -500, 200, 900], who: [['m3', 'work', -200]], at: 'wealth', v: 2 }]],
  21: [[Road, { k: 'dawn', hills: true, camels: 3, camx: 900, who: [['m1', 'walk', 400], ['m2', 'work', -800]], v: 3, tags: [{ text: 'Every winter', x: 0.5, y: 0.14, w: 'winter' }] }]],
  22: [[MapS, { pins: ['salalah', 'shihr'], route: 'shihr', caravan: true, dhofar: 1, hadra: 'hadramawt', v: 0, w: 'port', name: { name: 'AL-SHIHR', sub: 'port of Hadramawt', w: 'shihr' } }]],
  23: [[Road, { coast: true, camels: 4, camx: 1300, who: [['m1', 'walkl', 300]], v: 1 }], [Road, { wadi: true, camels: 3, camx: 900, at: 'valleys', v: 0 }]],
  24: [[Road, { k: 'dusk', coast: true, camels: 4, camx: 1100, v: 2, stamp: { text: 'FICTION', w: 'fiction', x: 0.3, y: 0.22 }, tags: [{ text: 'The frankincense roads', x: 0.62, y: 0.14, w: 'roads' }] }]],
  // 5. Salim
  25: [[Road, { coast: true, camels: 2, camx: 700, who: [SL('walkl', 0)], cw: 1800, v: 0, name: { name: 'SALIM', sub: '14, his first journey', w: 'salim' } }]],
  26: [[Road, { coast: true, camels: 2, camx: 800, who: [AL('count', -400), SL('smile', 200)], cw: 1900, v: 1, name: { name: 'UNCLE ALI', sub: 'frankincense trader', w: 'uncle' } }]],
  27: [[Legend, { kind: 'sea', v: 2, w: 'lost' }], [Room, { kind: 'door', who: [MO('wave', -360)], at: 'salalah', v: 0, tags: [{ text: 'Salalah', x: 0.6, y: 0.16, w: 'salalah' }] }]],
  28: [[Room, { kind: 'home', who: [MO('sing', -300), SL('sit', 280)], song: { x: -300, y: -760, at: 'sang' }, v: 1 }]],
  29: [[Room, { kind: 'home', who: [MO('tender', -300), SL('smile', 280)], cw: 1700, v: 3 }]],
  30: [[Card, { ar: V1, ar2: V2, ar2at: 'come', v: 0 }]],
  // 6. the guide
  31: [[Road, { k: 'dusk', coast: true, camels: 3, camx: 900, who: [BK('stars', -300), SL('listen', 200)], cw: 2000, v: 0, name: { name: 'BU KHAMIS', sub: 'the old guide', w: 'bu' } }]],
  32: [[Road, { k: 'night', well: 300, camels: 2, camx: -1000, who: [BK('stars', -300)], v: 1, w: 'stars' }]],
  33: [[Road, { k: 'dusk', thick: { x: 0, w: 4000 }, camels: 4, camx: 1200, who: [BK('walk', -600)], v: 2, tags: [{ text: 'The seventh night', x: 0.5, y: 0.14, w: 'seventh' }] }]],
  34: [[Camp, { k: 'dusk', thick: { x: 300, w: 3600, s: 0.85 }, tent: false, fire: false, who: [BK('stare', -400)], cw: 1700, cx: -200, v: 3 }]],
  35: [[Camp, { k: 'dusk', ...TH, tent: -900, fire: false, camels: 2, camx: 900, loads: true, who: [BK('tell', -450), ['m1', 'listen', 0], AL('listen', 250), SL('listen', 500)], v: 0 }]],
  36: [[Camp, { k: 'dusk', ...TH, tent: -900, fire: false, who: [BK('warn', -350), SL('scared', 250)], cw: 1700, v: 1, stamp: { text: 'DO NOT ANSWER', w: 'answer', x: 0.5, y: 0.2 } }]],
  // 7. the rule
  37: [[Camp, { k: 'dusk', ...TH, tent: -900, fire: { x: -200 }, who: [SL('ask', 300), BK('idle', -500)], cw: 1700, v: 2 }]],
  38: [[Camp, { k: 'dusk', ...TH, tent: -900, fire: { x: -200 }, who: [BK('tell', -450), SL('listen', 300)], cw: 1700, v: 3 }]],
  39: [[Legend, { kind: 'half', v: 0, tags: [{ text: 'HALF A HEAD', x: 0.68, y: 0.2, w: 'head' }, { text: 'HALF A BODY', x: 0.68, y: 0.32, w: 'body' }, { text: 'HALF A VERSE', x: 0.3, y: 0.44, w: 'verse' }] }]],
  40: [[Card, { ar: V1, blank: true, v: 1 }]],
  41: [[Camp, { k: 'dusk', ...TH, tent: -900, fire: { x: -200 }, who: [['m1', 'laugh', -650], AL('shrug', -300), ['m2', 'laugh', 450], SL('idle', 750)], v: 0 }]],
  42: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -200 }, who: [['m1', 'look', -650], AL('look', -300), ['m2', 'look', 450]], v: 2, w: 'sunset' }]],
  // 8. the watch
  43: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -300 }, camels: 2, camx: 900, ring: 300, who: [['m1', 'lie', -700, 40], ['m2', 'lie', 0, 40]], v: 0 }]],
  44: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -300 }, ring: 300, who: [SL('sit', -100), ['m1', 'lie', -700, 40]], cw: 1800, v: 1, tags: [{ text: 'After midnight', x: 0.5, y: 0.14, w: 'midnight' }] }]],
  45: [[Camp, { k: 'night', ...THN(0.25), tent: false, fire: false, mx: 0, cy: -560, cw: 2000, v: 2, w: 'moon' }]],
  46: [[Camp, { k: 'night', ...THN(0.15), tent: -900, fire: { x: -500 }, who: [SL('listen', -150)], song: { x: 700, y: -560, at: 'voice' }, v: 3 }]],
  47: [[Card, { ar: V1, song: true, v: 0 }]],
  48: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -500 }, who: [SL('stare', -150)], song: { x: 700, y: -560, out: 'silent' }, cw: 1800, v: 1 }]],
  // 9. the answer
  49: [[Prop, { kind: 'face', bubble: true, v: 0, w: 'mothers', stamp: { text: "HIS MOTHER'S SONG", w: 'song', x: 0.68, y: 0.16 } }]],
  50: [[Camp, { k: 'night', ...THN(0.1), tent: false, fire: false, cw: 1900, cy: -460, v: 2 }], [Card, { q: true, at: 'family', v: 1 }]],
  51: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -500 }, who: [SL('shiver', -150)], cw: 1900, v: 3, w: 'silence' }]],
  52: [[Camp, { k: 'dusk', ...TH, tent: -800, fire: false, who: [BK('warn', -250)], cw: 1500, v: 0, stamp: { text: 'DO NOT ANSWER', w: 'answer', x: 0.5, y: 0.2 } }]],
  53: [[Prop, { kind: 'face', bubble: true, v: 2, w: 'longing' }]],
  54: [[Prop, { kind: 'face', whisper: true, open: 0.3, v: 1, w: 'whispered' }], [Card, { ar: V2, at: 'come', v: 3 }]],
  // 10. the hopping
  55: [[Camp, { k: 'night', ...THN('moving'), tent: -900, fire: { x: -500 }, who: [SL('scared', -150)], v: 0 }]],
  56: [[Camp, { k: 'night', ...THN(0.3), tent: false, fire: false, puffs: { x0: 900, y: 120, dx: -260, n: 4, at: 'hopping', every: 16 }, cw: 2000, v: 1, stamp: { text: 'HOP', w: 'hopping', x: 0.65, y: 0.22 } }]],
  57: [[Camp, { k: 'night', ...THN(0.3), tent: false, fire: { x: -900 }, puffs: { x0: 700, y: 140, dx: -300, n: 3, at: 'one', every: 22 }, who: [SL('shiver', -600)], cw: 2000, v: 2 }]],
  58: [[Prop, { kind: 'eye', w: 'eye', out: 'branches', v: 0 }]],
  59: [[Camp, { k: 'night', ...THN('went'), tent: false, fire: { x: -700 }, puffs: { x0: 200, y: 120, dx: 300, n: 3, at: 'went', every: 20 }, who: [SL('stare', -400)], v: 3 }]],
  60: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -300 }, who: [SL('shiver', -50), ['m1', 'lie', -700, 40]], cw: 1700, v: 0 }], [Camp, { k: 'dawn', ...TH, tent: -900, fire: false, who: [SL('tired', -50)], at: 'dawn', cw: 1800, v: 1 }]],
  // 11. the tracks
  61: [[Camp, { k: 'dawn', ...TH, tent: -400, fire: false, who: [['m2', 'scream', -900], AL('shock', 300)], v: 0 }]],
  62: [[Camp, { k: 'dawn', ...TH, tent: -100, fire: false, hops: { ring: { cx: -100, cy: 200, rx: 700, ry: 150 }, n: 18, t: 'ring' }, cw: 2400, cy: -260, v: 1, stamp: { text: 'ONE FOOT ONLY', w: 'foot', x: 0.7, y: 0.18 } }]],
  63: [[Prop, { kind: 'tracks', day: true, stick: true, w: 'right', v: 2, tags: [{ text: 'Right foot only', x: 0.5, y: 0.14, w: 'right' }] }]],
  64: [[Camp, { k: 'dawn', ...TH, tent: false, fire: false, hops: { ring: { cx: -200, cy: 220, rx: 500, ry: 120, laps: 3 }, n: 30, t: true }, who: [SL('sit', -200)], cw: 2400, cy: -260, v: 3, stamp: { text: 'x3', w: 'three', x: 0.7, y: 0.22 } }]],
  65: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, who: [BK('stare', -350), SL('grief', 250)], cw: 1600, v: 0 }]],
  66: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, who: [SL('grief', 0)], cw: 1300, v: 2 }]],
  // 12. Bu Khamis's secret
  67: [[Road, { coast: true, camels: 3, camx: 1200, who: [BK('walkl', -200), SL('walkl', 150)], v: 0 }]],
  68: [[Legend, { kind: 'young', v: 1, w: 'fifty', big: { text: '50 YEARS', sub: 'ago', w: 'fifty', y: 0.1 } }]],
  69: [[Road, { k: 'night', thick: { x: 0, w: 4000 }, camels: 0, who: [BK('listen', -300)], song: { x: 600, y: -600, at: 'calling' }, v: 2, stamp: { text: '"KHAMIS..."', w: 'name', x: 0.66, y: 0.2 } }]],
  70: [[Road, { coast: true, camels: 2, camx: 1100, who: [BK('shake', -200), SL('listen', 150)], cw: 1700, v: 3 }]],
  71: [[Road, { coast: true, camels: 0, who: [SL('ask', 150), BK('idle', -250)], cw: 1600, v: 0 }]],
  72: [[Road, { k: 'dusk', coast: true, camels: 0, who: [BK('gaze', -200)], cw: 1600, v: 1, tags: [{ text: 'The other half of everything', x: 0.62, y: 0.16, w: 'half' }] }]],
  // 13. al-Shihr
  73: [[Town, { kind: 'shore', who: [['m1', 'walk', -400]], v: 0, name: { name: 'AL-SHIHR', sub: 'the white town', w: 'shihr' } }]],
  74: [[Town, { kind: 'market', v: 1, tags: [{ text: 'India', x: 0.25, y: 0.16, w: 'india' }, { text: 'Aden', x: 0.5, y: 0.12, w: 'aden' }, { text: 'Zanzibar', x: 0.75, y: 0.16, w: 'zanzibar' }] }]],
  75: [[Town, { kind: 'market', who: [AL('count', -300), ['m3', 'talk', 200]], coins: 9, cx: -100, cw: 1800, v: 2, stamp: { text: 'SOLD', w: 'sold', x: 0.7, y: 0.22 } }]],
  76: [[Town, { kind: 'market', who: [SL('listen', 0)], cw: 1700, v: 3 }]],
  77: [[Town, { kind: 'market', dogs: [{ x: -700, dir: 1, bark: true }, { x: -350, dir: 1 }], leash: [-400, -60], who: HU('talk', -300), poles: [600], cw: 2000, v: 0 }]],
  78: [[Town, { kind: 'market', dogs: [{ x: -700, dir: 1, bark: true }], who: [...HU('angry', -200), SL('scared', 800)], poles: [500], cw: 2000, v: 1, stamp: { text: 'TONIGHT', w: 'tonight', x: 0.66, y: 0.22 } }]],
  // 14. the hunters
  79: [[Legend, { kind: 'hunt', v: 0, w: 'dogs' }]],
  80: [[Legend, { kind: 'hunt', v: 2, w: 'poetry', tags: [{ text: 'Poetry as it runs', x: 0.5, y: 0.14, w: 'poetry' }] }]],
  81: [[Town, { kind: 'market', who: [SL('tug', 100), AL('idle', 400)], cw: 1600, v: 3 }]],
  82: [[Town, { kind: 'market', who: [AL('shrug', -200), SL('grief', 200)], cw: 1600, v: 0 }]],
  83: [[MapS, { pins: ['shihr'], back: 'back', mcx: -400, mcy: 200, mw: 2400, v: 1, w: 'caravan' }], [Road, { coast: true, camels: 4, camx: -1200, dir: 1, who: [SL('walk', -300)], at: 'sleep', v: 2 }]],
  84: [[Camp, { k: 'night', ...TH, tent: -900, fire: { x: -300 }, who: [SL('stare', 0)], cw: 1700, v: 3 }]],
  // 15. the night of the dogs
  85: [[Camp, { k: 'night', ...THN(0.4), tent: false, fire: false, torches: [100, 600, 1100], dogs: [{ x: 300, dir: -1, bark: true }, { x: 800, dir: -1, bark: true }], v: 0 }]],
  86: [[Road, { k: 'night', thick: { x: 400, w: 3000 }, camels: 0, who: [SL('creepl', 200)], cw: 2000, v: 1 }]],
  87: [[Road, { k: 'night', thick: { x: 1200, w: 2400 }, camels: 0, who: [SL('belt', -300)], song: { x: -300, y: -780, at: 'raised', s: 1.2 }, cw: 1900, v: 2, stamp: { text: 'LOUD', w: 'loud', x: 0.7, y: 0.22 } }]],
  88: [[Road, { k: 'night', thick: { x: 1500, w: 2000 }, camels: 0, who: [SL('runl', 0)], song: { x: 0, y: -760 }, v: 3 }]],
  89: [[Road, { k: 'night', camels: 0, dogs: [{ x: -200, dir: -1, bark: true, run: true }, { x: 200, dir: -1, bark: true, run: true }], torches: [800, 1200], torchRun: -1, who: [['hunter', 'runl', 900]], v: 0 }]],
  90: [[Camp, { k: 'night', ...THN(0.05), tent: false, fire: false, nas: { x: 200, s: 0.6, o: 0.7 }, cw: 2000, v: 1 }]],
  // 16. on the dune
  91: [[Road, { k: 'night', crest: { x: 0, y: -40, w: 1600 }, camels: 0, who: [SL('pant', 0, -40)], cw: 1800, v: 0 }]],
  92: [[Road, { k: 'night', crest: { x: 0, y: -40, w: 1600 }, camels: 0, dogs: [{ x: -500, dir: 1 }, { x: 500, dir: -1 }], who: [SL('sing', 0, -40)], cw: 2000, v: 1 }]],
  93: [[Road, { k: 'night', crest: { x: 300, y: -40, w: 1400 }, camels: 0, torches: [-900, -500], who: [...HU('angry', -800), SL('scared', 400, -40)], v: 2 }]],
  94: [[Road, { k: 'night', camels: 0, torches: [900], who: [BK('pull', -500), AL('angry', -150), SL('scared', 150), ['hunter', 'angry', 700]], v: 3 }]],
  95: [[Road, { k: 'night', camels: 0, torches: [900, 1250], torchRun: 1, who: [['hunter', 'leave', 100], ['hunter2', 'leave', 400]], dogs: [{ x: -100, dir: 1, run: true }], cx: 300, v: 0, stamp: { text: 'NOTHING', w: 'nothing', x: 0.32, y: 0.22 } }]],
  96: [[Camp, { k: 'night', ...THN(0.15), tent: false, fire: false, song: { x: 400, y: -600 }, who: [SL('listen', -700)], v: 1 }], [Card, { ar: V1, ar2: V2, ar2at: 'other', at: 'other', v: 2 }]],
  // 17. the gift
  97: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, stone: { x: 200 }, hops: { ring: { cx: 200, cy: 170, rx: 420, ry: 110 }, n: 14, t: 'tracks' }, who: [SL('stare', -400)], v: 0 }]],
  98: [[Prop, { kind: 'luban', v: 1, w: 'white', tags: [{ text: 'White frankincense', x: 0.5, y: 0.14, w: 'white' }] }]],
  99: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, ring: 200, empty: true, camels: 2, camx: 900, who: [['m2', 'shrug', -400]], cw: 1700, v: 2, stamp: { text: 'ALL SOLD', w: 'sold', x: 0.6, y: 0.2 } }]],
  100: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, who: [AL('turnit', -100)], cw: 1500, v: 3 }]],
  101: [[Camp, { k: 'dawn', ...TH, tent: -900, fire: false, who: [BK('smile', -200), SL('smile', 250)], cw: 1600, v: 0 }]],
  102: [[Camp, { k: 'dawn', ...TH, tent: false, fire: false, who: [BK('tell', -300)], cw: 1600, v: 1, tags: [{ text: 'Half is ours, half is theirs', x: 0.6, y: 0.16, w: 'half' }] }]],
  // 18. what was there
  103: [[Card, { q: true, v: 0 }]],
  104: [[Legend, { kind: 'monkeys', v: 1, w: 'monkeys', tags: [{ text: 'Like monkeys', x: 0.5, y: 0.14, w: 'monkeys' }] }]],
  105: [[Legend, { kind: 'teller', v: 2, w: 'animals' }]],
  106: [[Legend, { kind: 'shepherd', v: 3, w: 'shepherd', tags: [{ text: 'A lame shepherd?', x: 0.5, y: 0.14, w: 'shepherd' }] }]],
  107: [[Legend, { kind: 'jahiz', v: 0, name: { name: 'AL-JAHIZ', w: 'jahiz' } }]],
  108: [[MapS, { hop: true, mcx: -400, mw: 2600, v: 1, tags: [{ text: 'Always the next valley', x: 0.5, y: 0.14, w: 'next' }] }]],
  // 19. the grandson
  109: [[Room, { kind: 'shop', who: [OS('proud', -400)], v: 0, name: { name: 'SALIM', sub: 'decades later', w: 'salim' } }]],
  110: [[Room, { kind: 'shop', box: 'box', boxx: 300, who: [OS('tender', -300)], cw: 1800, v: 1 }]],
  111: [[Room, { kind: 'shop', who: [OS('warn', -400), ['gkid', 'listen', 250], ['gkid2', 'listen', 520]], v: 2 }]],
  112: [[Room, { kind: 'shop', who: [OS('smile', -400), ['gkid', 'laugh', 250], ['gkid2', 'smile', 520]], cw: 2000, v: 3 }]],
  113: [[Modern, { kind: 'road', v: 0, big: { text: '1990', w: 'nineteen', y: 0.1 } }]],
  114: [[Room, { kind: 'shop', who: [OS('tell', -350), ['grandson', 'listen', 250]], cw: 1800, v: 1, tags: [{ text: 'Say half. Wait.', x: 0.6, y: 0.16, w: 'wait' }] }]],
  // 20. the end
  115: [[Modern, { kind: 'edge', who: [['grandson', 'sing', -500]], song: { x: -500, at: 'first' }, shake: 'wind', v: 0 }]],
  116: [[Modern, { kind: 'bonnet', w: 'bonnet', print: 'foot', v: 1 }]],
  117: [[Prop, { kind: 'book', w: 'half', close: 'man', v: 2 }]],
  118: [[Camp, { k: 'night', ...THN(0.1), tent: false, fire: false, nas: { x: 300, s: 0.6, o: 0.9, go: 'other', dir: 1 }, cw: 1900, v: 3 }]],
  119: [[Card, { q: true, v: 0 }]],
  120: [[Camp, { k: 'night', ...THN(0.2), tent: false, fire: false, song: { x: 300, y: -600 }, cw: 2000, v: 1 }], [Card, { ar: V1, blank: true, at: 'think', v: 2 }]],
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
