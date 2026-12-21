// The Si'luwa: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in silkit.tsx (+ dukit, darakit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Camp, Card, Desert, Door, Home, Legend, MapS, O, Prop, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const HA = (a: string, x = -200, y?: number) => ['hamad', a, x, y];
const SA = (a: string, x = 200, y?: number, op?: number) => ['sada', a, x, y, op];
const UM = (a: string, x = -450, y?: number) => ['umm', a, x, y];
const BS = (a: string, x = -400, y?: number) => ['busaif', a, x, y];
const AM = (a: string, x = 300, y?: number) => ['amer', a, x, y];
const ZA = (a: string, x = 480, y?: number) => ['zaina', a, x, y];
const OA = (a: string, x = -300, y?: number) => ['oldamer', a, x, y];
const GK = (a: string, x = 200) => [['gson', a, x], ['gdaughter', a, x + 220]];
const WELL = { well: 300, ws: 1 };
const DOG = (x: number, bark = true, dir: 1 | -1 = -1) => ({ x, dir, bark, back: true });
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Desert, { ...WELL, who: [SA('sit', 600, 60)], cw: 2000, v: 0 }]],
  2: [[Camp, { who: [HA('smile', -250), SA('tender', 150), AM('smile', 420), ZA('smile', 600)], v: 1, stamp: { text: '7 YEARS', w: 'seven', x: 0.7, y: 0.22 } }]],
  3: [[Door, { open: 1, shut: 'never', out: 'clouds', who: [SA('shiver', -350)], v: 0, stamp: { text: 'NEVER THE LIGHTNING', w: 'never', x: 0.5, y: 0.2 } }]],
  4: [[Camp, { k: 'storm', bolt: 'lightning', who: [SA('gaze', -560)], v: 2 }], [Door, { open: 1, bolt: 'stood', outside: [SA('gaze', 0, 60)], at: 'stood', v: 0 }]],
  5: [[Desert, { k: 'storm', who: [SA('leave', 0)], w: 'dark', bolt: true, cw: 2000, v: 1 }]],
  6: [[Title, {}]],
  // 2. what is the si'luwa
  7: [[Legend, { kind: 'shape', v: 0, w: 'oldest' }]],
  8: [[Legend, { kind: 'lone', v: 2, w: 'lost', tags: [{ text: 'The female ghoul', x: 0.5, y: 0.16, w: 'female' }] }]],
  9: [[Legend, { kind: 'woman', v: 1, tags: [{ text: 'It changes its shape', x: 0.3, y: 0.16, w: 'changes' }, { text: 'A beautiful woman', x: 0.7, y: 0.26, w: 'beautiful' }] }]],
  10: [[Legend, { kind: 'astray', v: 3, w: 'astray' }]],
  11: [[Legend, { kind: 'wed', v: 0, w: 'married', stamp: { text: 'SECRET', w: 'secret', x: 0.7, y: 0.22 } }]],
  12: [[Legend, { kind: 'granny', v: 2, w: 'grandmothers' }]],
  // 3. Amr ibn Yarbu'
  13: [[Prop, { kind: 'book', v: 0, w: 'married', name: { name: "AMR IBN YARBU'", sub: 'an old Arab tale', w: 'amr' } }]],
  14: [[Legend, { kind: 'amr', v: 1 }]],
  15: [[Legend, { kind: 'amrbolt', v: 2, w: 'lightning' }]],
  16: [[Legend, { kind: 'amrbolt', v: 0, w: 'rose', tags: [{ text: 'A line of poetry', x: 0.5, y: 0.16, w: 'poetry' }] }]],
  17: [[Card, { ar: 'أمسِك بنيك عمرو إني آبقُ', ar2: 'برقٌ على أرض السعالي آلقُ', bolt: true, v: 1 }]],
  18: [[Legend, { kind: 'amrgo', v: 3, w: 'went' }]],
  // 4. the desert a hundred years ago
  19: [[MapS, { desert: true, w: 'desert', big: { text: '100 YEARS', sub: 'ago', w: 'hundred', y: 0.1 }, tags: [{ text: 'The desert of the Gulf', x: 0.3, y: 0.5, w: 'gulf' }] }]],
  20: [[Camp, { k: 'day', camels: 3, camx: 400, tent: -800, fire: false, v: 0, tags: [{ text: 'Rain: grass, wells, life', x: 0.5, y: 0.14, w: 'grass' }] }], [Desert, { k: 'day', well: 0, camels: 2, camx: 500, at: 'wells', v: 1 }]],
  21: [[Desert, { k: 'day', camels: 4, camx: -900, camwalk: true, who: [['m2', 'walk', -300], ['m4', 'walk', 50]], same: true, v: 3, stamp: { text: 'NO RAIN', w: 'failed', x: 0.7, y: 0.2 } }]],
  22: [[Camp, { k: 'day', fire: false, tent: 0, who: [UM('work', -700), ['k3', 'work', 700]], v: 2, tags: [{ text: 'Goat-hair tents', x: 0.5, y: 0.14, w: 'goat' }] }]],
  23: [[Desert, { k: 'dawn', camels: 3, camx: -600, camwalk: true, camdir: 1, who: [HA('walks', 400)], crest: { x: 0, y: -30 }, v: 1 }]],
  24: [[Desert, { k: 'dawn', camels: 2, camx: -900, who: [HA('proud', 100)], cw: 1700, v: 0, name: { name: 'HAMAD', sub: 'a young camel herder', w: 'hamad' } }]],
  // 5. Hamad
  25: [[Desert, { k: 'day', camels: 3, camx: 300, who: [HA('stick', -500)], cw: 2000, v: 2, tags: [{ text: '22, poor', x: 0.3, y: 0.16, w: 'twenty' }, { text: 'A stick and a few camels', x: 0.3, y: 0.26, w: 'stick' }] }]],
  26: [[Camp, { who: [UM('ask', -450), HA('shrug', 150)], cw: 1700, v: 1, name: { name: 'UMM HAMAD', sub: 'his mother', w: 'umm' } }]],
  27: [[Prop, { kind: 'coins', v: 0, stamp: { text: 'THE DOWRY', w: 'dowry', x: 0.68, y: 0.24 } }]],
  28: [[Desert, { camels: 3, camx: 200, fire: -500, who: [HA('tired', -750)], v: 3 }]],
  29: [[Desert, { k: 'day', ...WELL, camels: 3, camx: -1200, camwalk: true, camdir: 1, who: [HA('walks', -500)], cw: 2600, v: 1 }]],
  30: [[Desert, { k: 'dawn', ...WELL, cw: 1800, v: 0, stamp: { text: "THE STRANGER'S WELL", w: 'strangers', x: 0.58, y: 0.22 } }]],
  // 6. the well at night
  31: [[Desert, { ...WELL, fire: -700, who: [HA('lie', -1000, 30)], camels: 2, camx: 1100, v: 2, tags: [{ text: 'The third night', x: 0.5, y: 0.14, w: 'third' }] }]],
  32: [[Desert, { ...WELL, fire: -700, who: [HA('wake', -1000, 30)], song: { x: 300, y: -600, at: 'singing' }, cx: -500, cw: 1900, v: 0 }]],
  33: [[Prop, { kind: 'song', v: 1, tags: [{ text: 'A language he did not know', x: 0.5, y: 0.8, w: 'language' }] }]],
  34: [[Desert, { ...WELL, who: [HA('walks', -900)], song: { x: 300, y: -620 }, cw: 2200, v: 1 }]],
  35: [[Desert, { ...WELL, who: [SA('sit', 600, 60)], cx: 450, cw: 1500, v: 0 }]],
  36: [[Desert, { ...WELL, who: [SA('sit', 600, 60), HA('shock', -600)], smooth: 'footprint', v: 2, stamp: { text: 'NO FOOTPRINTS', w: 'footprint', x: 0.7, y: 0.2 } }]],
  // 7. Sa'da
  37: [[Desert, { ...WELL, fire: -100, who: [HA('ask', -500), SA('sit', 600, 60)], cx: -100, cw: 1700, v: 1 }]],
  38: [[Desert, { ...WELL, fire: -100, who: [HA('listen', -500), SA('talk', 300, -80)], cx: 100, cw: 1600, v: 3, name: { name: "SA'DA", sub: 'lost from her caravan, she said', w: 'sada' } }]],
  39: [[Prop, { kind: 'eyes', v: 0 }]],
  40: [[Prop, { kind: 'skin', v: 2 }], [Desert, { ...WELL, fire: -100, who: [['hamad', 'away', -400], SA('sit', 600, 60)], cx: -50, cw: 1500, at: 'drink', v: 1 }]],
  41: [[Desert, { k: 'dawn', same: true, who: [HA('look', 0)], cw: 2400, v: 0, stamp: { text: 'NOTHING', w: 'nothing', x: 0.7, y: 0.22 } }]],
  42: [[Desert, { k: 'dawn', camels: 3, camx: -1100, camwalk: true, camdir: 1, who: [HA('walks', -400), SA('walk', -100)], crest: { x: 0, y: -40 }, v: 3 }]],
  // 8. the marriage
  43: [[Camp, { k: 'day', fire: false, who: [UM('hug', -300), SA('smile', 100)], cw: 1800, v: 0 }]],
  44: [[Camp, { k: 'day', fire: false, tent: -1100, camels: 3, camx: 300, who: [BS('ask', -500), ['m3', 'shake', 0]], v: 1, name: { name: 'BU SAIF', sub: 'the camp elder', w: 'bu' } }]],
  45: [[Camp, { k: 'day', fire: false, camels: 3, camx: 400, camwalk: true, who: [BS('listen', -500), ['m1', 'shake', -100], ['m5', 'shake', 150]], v: 2, stamp: { text: 'UNKNOWN', w: 'nobody', x: 0.7, y: 0.2 } }]],
  46: [[Camp, { k: 'day', fire: false, who: [SA('work', -200), UM('smile', -600)], camels: 1, camx: 400, v: 3, tags: [{ text: 'Milking', x: 0.3, y: 0.16, w: 'milked' }, { text: 'Weaving', x: 0.5, y: 0.16, w: 'wove' }, { text: 'Cooking', x: 0.7, y: 0.16, w: 'cooked' }] }]],
  47: [[Camp, { who: [HA('ask', -300), SA('smile', 200)], cw: 1600, v: 1, stamp: { text: 'NO DOWRY', w: 'dowry', x: 0.68, y: 0.22 } }]],
  48: [[Camp, { tent: -1100, tent2: 400, fire: { x: -300, big: 0.4 }, who: [['k1', 'clap', -800], UM('clap', -550), HA('smile', 150), SA('smile', 380), ['k3', 'clap', 750]], cw: 2400, v: 0, tags: [{ text: 'The wedding', x: 0.5, y: 0.14, w: 'wedding' }] }]],
  // 9. strange things
  49: [[Camp, { k: 'day', fire: false, tent: -400, who: [['k5', 'whisper', -800], UM('listen', -500), ['m2', 'look', 600]], v: 2 }]],
  50: [[Camp, { k: 'day', fire: { x: -400 }, who: [UM('work', -700), ['k3', 'work', -100], SA('eat', 600)], v: 1 }], [Prop, { kind: 'dates', at: 'dates', v: 0 }]],
  51: [[Camp, { tent: -200, dogs: [DOG(500), DOG(800, true, -1)], who: [SA('walk', -700)], v: 3 }]],
  52: [[Desert, { who: [SA('walk', -300)], mx: 500, cw: 2200, v: 0, tags: [{ text: 'Full moon', x: 0.72, y: 0.16, w: 'moon' }] }]],
  53: [[Desert, { k: 'dawn', who: [SA('walkl', 400)], tracks: { x0: 1600, dx: -190, t: 0.9, turn: 9, vanish: false }, cw: 1900, v: 1, tags: [{ text: 'Sand up to the knees', x: 0.5, y: 0.14, w: 'knees' }] }]],
  54: [[Camp, { k: 'dawn', fire: false, who: [HA('shrug', -200)], cw: 1500, v: 2 }]],
  // 10. Amer and Zaina
  55: [[Camp, { who: [SA('baby', -150), HA('smile', -500)], cw: 1600, v: 0, name: { name: 'AMER', sub: 'their son', w: 'amer' } }], [Camp, { who: [SA('baby', -150), AM('smile', 250)], cw: 1600, at: 'zaina', v: 1, name: { name: 'ZAINA', sub: 'two years later', w: 'zaina' } }]],
  56: [[Camp, { k: 'day', fire: false, who: [SA('tender', -300), AM('smile', 50), ZA('smile', 250)], cw: 1700, v: 2 }]],
  57: [[Door, { open: 0, who: [SA('sing', -350), ['amer', 'lie', 200, 60], ['zaina', 'lie', 420, 60]], song: { x: -350, y: -760 }, v: 3 }]],
  58: [[Camp, { k: 'day', fire: false, who: [['m1', 'ask', -500], ['m4', 'ask', -200], HA('listen', 300)], v: 0 }]],
  59: [[Camp, { k: 'day', fire: false, who: [HA('shrug', 0)], cw: 1500, v: 1 }]],
  60: [[Camp, { who: [HA('smile', -400), SA('tender', -100), AM('smile', 250), ZA('smile', 420)], fire: { x: 600 }, v: 2, big: { text: '7 YEARS', sub: 'the happiest of his life', w: 'seven', y: 0.1 } }]],
  // 11. the condition
  61: [[Camp, { tent2: 300, tent: -1100, fire: { x: -400 }, who: [HA('smile', -100), SA('talk', 150)], cw: 1700, v: 0 }]],
  62: [[Camp, { tent2: 300, tent: -1100, fire: { x: -400 }, who: [HA('listen', -100), SA('warn', 150)], cw: 1500, v: 1, stamp: { text: 'NEVER LET ME SEE IT', w: 'never', x: 0.66, y: 0.2 } }]],
  63: [[Camp, { tent2: 300, tent: -1100, fire: { x: -400 }, who: [HA('laugh', -100), SA('stare', 150)], cw: 1500, v: 2 }]],
  64: [[Prop, { kind: 'eyes', v: 1 }]],
  65: [[Camp, { k: 'dawn', clouds: true, fire: false, tent: 200, who: [HA('tie', -200)], cw: 1700, v: 3 }], [Door, { open: 1, shut: 'shut', out: 'clouds', who: [SA('shiver', -350)], at: 'tie', v: 0 }]],
  66: [[Door, { open: 0, who: [SA('shiver', -300), AM('cling', 0), ZA('cling', 200)], v: 1 }]],
  // 12. the tracks
  67: [[Camp, { k: 'dawn', fire: false, tent: -900, camels: 3, camx: 300, who: [BS('walks', -200)], v: 0 }]],
  68: [[Desert, { k: 'dawn', tracks: { x0: -1000, y: 90, dx: 210, t: 'tracks', turn: 0.4, vanish: false }, who: [BS('look', -1000)], cx: -200, cw: 2200, v: 1 }]],
  69: [[Prop, { kind: 'tracks', v: 2, w: 'first', tags: [{ text: "A woman's feet", x: 0.3, y: 0.16, w: 'woman' }] }]],
  70: [[Prop, { kind: 'tracks', v: 0, w: 'changed', stamp: { text: 'HOOVES?', w: 'hoof', x: 0.72, y: 0.22 } }]],
  71: [[Camp, { k: 'dawn', fire: false, tent: 600, who: [BS('whisper', -250), HA('listen', 150)], cw: 1500, v: 1 }]],
  72: [[Camp, { k: 'dawn', fire: false, tent: 600, who: [BS('listen', -250), HA('angry', 150)], cw: 1500, v: 2 }]],
  // 13. the drought
  73: [[Prop, { kind: 'dry', v: 0, stamp: { text: 'DROUGHT', w: 'drought', x: 0.68, y: 0.24 } }]],
  74: [[Camp, { k: 'day', dry: true, fire: false, tent: -800, camels: 2, camx: 400, v: 1, big: { text: '2 WINTERS', sub: 'no rain', w: 'second', y: 0.1 } }]],
  75: [[Desert, { k: 'day', ...WELL, camels: 2, camx: -700, who: [HA('tired', -200)], v: 3, tags: [{ text: 'The wells sank', x: 0.6, y: 0.16, w: 'wells' }] }]],
  76: [[Camp, { k: 'day', dry: true, fire: false, tent: -1000, who: [['m1', 'pray', -500], BS('pray', -200), ['m3', 'pray', 100], UM('pray', 400)], v: 0 }]],
  77: [[Camp, { k: 'dawn', clouds: true, fire: false, tent: -800, v: 2, tags: [{ text: 'Clouds in the west', x: 0.5, y: 0.14, w: 'clouds' }] }]],
  78: [[Camp, { k: 'dawn', clouds: true, fire: false, tent: 900, who: [['m1', 'cheer', -800], ['k2', 'cheer', -500], UM('cheer', -200), SA('scared', 700)], v: 1 }]],
  // 14. the night of lightning
  79: [[Desert, { k: 'storm', ...WELL, camels: 3, camx: -900, who: [HA('stick', -200)], v: 0 }]],
  80: [[Door, { open: 0, who: [SA('shiver', -350), AM('sit', 50), ZA('sit', 250)], v: 1 }]],
  81: [[Camp, { k: 'storm', tent: 0, rain: true, fire: false, v: 2 }], [Door, { open: 0, who: [SA('shiver', -500), AM('cheer', 50), ZA('cheer', 250)], at: 'delighted', v: 3 }]],
  82: [[Door, { open: 'opened', who: [AM('pull', 100), ZA('cling', 450), SA('scared', -500)], v: 0 }]],
  83: [[Prop, { kind: 'bolt', v: 1 }]],
  84: [[Door, { open: 1, bolt: 'saw', who: [SA('shock', -100), AM('scared', 300), ZA('scared', 480)], w: 'saw', cw: 1900, v: 2 }]],
  // 15. the last sentence
  85: [[Door, { open: 1, bolt: true, outside: [], who: [SA('gaze', 0)], cw: 1700, v: 3 }]],
  86: [[Prop, { kind: 'kiss', v: 0 }]],
  87: [[Door, { open: 1, bolt: 'lightning', who: [SA('kneel', -150), AM('cry', 200), ZA('cry', 400)], cw: 1700, v: 1, stamp: { text: 'TELL YOUR FATHER', w: 'tell', x: 0.68, y: 0.2 } }]],
  88: [[Door, { open: 1, who: [SA('sing', -150), AM('cry', 200), ZA('cry', 400)], song: { x: -150, y: -780 }, cw: 1800, v: 2 }]],
  89: [[Desert, { k: 'storm', who: [SA('leave', -200)], w: 'dark', bolt: 'lightning', cw: 2200, v: 0 }]],
  90: [[Door, { open: 1, bolt: true, who: [AM('stare', -100)], cw: 1700, v: 1 }]],
  // 16. the search
  91: [[Door, { open: 1, out: 'night', who: [HA('shock', -400), AM('cry', 100), ZA('cry', 300)], v: 0 }]],
  92: [[Desert, { k: 'dawn', who: [['m1', 'walk', -900], ['m3', 'walkl', 500], HA('look', -200)], same: true, cw: 2600, v: 1 }]],
  93: [[Desert, { k: 'dawn', tracks: { x0: -1000, y: 90, dx: 220, t: 'tracks', turn: 0.3 }, who: [HA('look', -1000)], cx: -200, cw: 2300, v: 2, tags: [{ text: 'Toward the west', x: 0.7, y: 0.16, w: 'west' }] }]],
  94: [[Prop, { kind: 'tracks', vanish: true, wet: true, v: 3, tags: [{ text: 'A woman', x: 0.22, y: 0.16, w: 'womans' }, { text: 'Hooves', x: 0.5, y: 0.16, w: 'hoof' }, { text: 'Nothing', x: 0.78, y: 0.16, w: 'nothing' }] }]],
  95: [[Desert, { k: 'day', same: true, who: [HA('walks', -300)], cw: 2400, v: 0 }], [Desert, { k: 'dawn', who: [BS('warn', -300), HA('grief', 150)], cw: 1500, at: 'held', v: 1, stamp: { text: "DON'T FOLLOW HER", w: 'follow', x: 0.68, y: 0.22 } }]],
  96: [[Camp, { k: 'dawn', fire: false, tent: 400, who: [HA('walk', -500)], cw: 1800, v: 2 }]],
  // 17. after
  97: [[Camp, { fire: { x: -500 }, who: [HA('grief', 0)], cw: 1600, v: 3 }]],
  98: [[Camp, { k: 'day', fire: false, who: [UM('tender', -400), HA('idle', -100), ['amerman', 'smile', 250], ['zainawoman', 'smile', 500]], v: 0, tags: [{ text: 'The years go by', x: 0.5, y: 0.14, w: 'grown' }] }]],
  99: [[Door, { open: 1, out: 'night', bolt: 'lightning', who: [['hamadold', 'gaze', -100]], cw: 1700, v: 1 }]],
  100: [[Camp, { fire: { x: 100 }, who: [['zainawoman', 'stare', -250]], cw: 1300, v: 2 }], [Prop, { kind: 'eyes', at: 'mothers', v: 3 }]],
  101: [[Camp, { fire: { x: 0 }, who: [['k4', 'ask', -450], ['zainawoman', 'smile', 300]], cw: 1500, v: 0 }]],
  102: [[Camp, { fire: { x: 0 }, who: [['zainawoman', 'stare', 100]], cw: 1300, v: 1 }]],
  // 18. what is the truth
  103: [[Card, { q: true, v: 2 }]],
  104: [[Prop, { kind: 'book', v: 0, tags: [{ text: 'An old warning', x: 0.5, y: 0.82, w: 'warning' }] }]],
  105: [[Legend, { kind: 'stranger', v: 1, w: 'strangers' }], [Legend, { kind: 'lone', at: 'desert', v: 3 }]],
  106: [[Prop, { kind: 'book', v: 2, name: { name: "AMR IBN YARBU'", sub: 'in Arab books for centuries', w: 'amr' } }]],
  107: [[Desert, { who: [SA('walk', -200, 60, 0.8)], cw: 2200, v: 1 }]],
  108: [[Prop, { kind: 'tracks', vanish: true, v: 0, stamp: { text: '?', w: 'explain', x: 0.75, y: 0.24 } }]],
  // 19. today
  109: [[Home, { rain: false, who: [OA('sit', -500)], v: 0, name: { name: 'AMER', sub: 'ninety years old, today', w: 'ninety' } }]],
  110: [[Home, { rain: false, who: [OA('tell', -700), ...GK('listen', -300)], cx: -400, cw: 2000, v: 1 }]],
  111: [[Home, { bolt: 'lightning', who: [OA('tell', -700), ...GK('scared', -300)], v: 2 }]],
  112: [[Home, { bolt: true, who: [OA('walk', -100)], cx: 300, cw: 1900, v: 3 }]],
  113: [[Home, { bolt: true, who: [OA('gaze', 250)], song: { at: 'singing' }, cx: 450, cw: 1600, v: 0 }]],
  114: [[Prop, { kind: 'song', v: 1, tags: [{ text: 'The same song', x: 0.5, y: 0.8, w: 'same' }] }]],
  // 20. the end
  115: [[Home, { who: [OA('gaze', 250)], song: {}, cx: 450, cw: 1500, v: 2 }]],
  116: [[Prop, { kind: 'glass', v: 0 }]],
  117: [[Home, { bolt: 'lightning', who: [OA('warn', -600), ...GK('listen', -200)], v: 1, stamp: { text: 'CLOSE THE DOOR', w: 'door', x: 0.68, y: 0.2 } }]],
  118: [[Prop, { kind: 'wet', v: 2 }]],
  119: [[Prop, { kind: 'wet', v: 3, tags: [{ text: 'From the desert', x: 0.75, y: 0.7, w: 'desert' }, { text: 'Then back', x: 0.3, y: 0.7, w: 'back' }] }]],
  120: [[Desert, { k: 'storm', bolt: 'lightning', cw: 2600, v: 0 }], [Card, { song: true, bolt: true, bg: '#08060C', at: 'singing', v: 1 }]],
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
