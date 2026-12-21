// The Tantal: the film. One to three shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in tankit.tsx (+ dukit, darakit, ghkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Gate, Legend, MapS, Modern, O, Oasis, Prop, Road, Room, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MB = (a: string, x = 0, y?: number, sc?: number) => ['mubarak', a, x, y, sc];
const HS = (a: string, x = -400, y?: number) => ['hessa', a, x, y];
const BD = (a: string, x = 300, y?: number) => ['badr', a, x, y];
const NS = (a: string, x = -300, y?: number) => ['nasser', a, x, y];
const OM = (a: string, x = -450, y?: number) => ['oldmub', a, x, y];
const GS = (a: string, x = 300, y?: number) => ['grandson', a, x, y];
// the donkey: walking right by default, behind Mubarak
const DK = (o: any = {}) => ({ x: -150, walk: true, ...o });
const TN = (h: any, x = 650, o: any = {}) => ({ x, h, ...o });
// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Road, { palms: -700, tantal: TN(1, 300, { eyes: 0 }), v: 0, cw: 2400 }]],
  2: [[Road, { palms: -900, tantal: TN(1, 350, { eyes: 0.3 }), who: [MB('look', -250)], cw: 1700, v: 1, stamp: { text: 'YOUR HEIGHT', w: 'height', x: 0.72, y: 0.22 } }]],
  3: [[Road, { palms: -1000, tantal: TN([1, 1.5, 'second', 30], 450), donkey: DK({ x: -200, walk: false, stop: 1 }), who: [MB('lookup', -550)], cw: 2000, v: 4 }]],
  4: [[Road, { palms: 300, ps: 1.5, tantal: TN([1.5, 2.6, 'third', 40], 520, { arms: 0.1 }), cw: 2600, cy: -650, v: 4, stamp: { text: 'AMONG THE PALMS', w: 'palm', x: 0.3, y: 0.2, rot: 7 } }]],
  5: [[Legend, { kind: 'granny', v: 0, w: 'grandmothers' }], [Prop, { kind: 'eyesdown', at: 'eyes', v: 2 }]],
  6: [[Title, { tags: [{ text: 'The Jahra road, old Kuwait', x: 0.5, y: 0.7, w: 'mubarak' }] }]],
  // 2. what is the Tantal
  7: [[Legend, { kind: 'tantal', v: 0, w: 'creature', tags: [{ text: 'Kuwait · Iraq · Bahrain', x: 0.5, y: 0.15, w: 'kuwait' }] }]],
  8: [[Card, { tantal: true, v: 1, tags: [{ text: 'Very tall', x: 0.22, y: 0.2, w: 'tall' }, { text: 'Long arms', x: 0.22, y: 0.32, w: 'arms' }, { text: 'A big head', x: 0.22, y: 0.44, w: 'head' }, { text: 'Frightening eyes', x: 0.22, y: 0.56, w: 'eyes' }] }]],
  9: [[Legend, { kind: 'walker', v: 1, w: 'roads', tags: [{ text: 'Empty roads at night', x: 0.5, y: 0.15, w: 'empty' }] }]],
  10: [[Legend, { kind: 'marsh', v: 2, w: 'marshes', name: { name: 'THE MARSHES', sub: 'southern Iraq', w: 'marshes' } }]],
  11: [[Legend, { kind: 'needle', v: 0, w: 'needle', stamp: { text: 'A LONG NEEDLE', w: 'needle', x: 0.5, y: 0.75, rot: -4 } }]],
  12: [[Legend, { kind: 'granny', v: 3, w: 'grandmothers', stamp: { text: "DON'T LOOK UP", w: 'lift', x: 0.7, y: 0.22 } }]],
  // 3. Kuwait and Jahra
  13: [[MapS, { pins: ['kuwait'], w: 'kuwait', big: { text: '100 YEARS', sub: 'ago', w: 'hundred', y: 0.1 } }], [Gate, { k: 'day', sea: true, open: 1, at: 'wall', v: 1, tags: [{ text: 'A mud wall', x: 0.5, y: 0.15, w: 'wall' }] }]],
  14: [[Gate, { k: 'dusk', close: 'closed', open: 1, who: [NS('guard', -500)], v: 0, tags: [{ text: 'Shut at night, open at dawn', x: 0.5, y: 0.14, w: 'closed' }] }]],
  15: [[MapS, { pins: ['kuwait', 'jahra'], w: 'west', mcx: -560 }], [Oasis, { k: 'day', well: 300, at: 'oasis', v: 1, name: { name: 'JAHRA', sub: 'an oasis west of Kuwait town', w: 'oasis' } }]],
  16: [[Oasis, { k: 'day', donkey: DK({ x: 200, walk: false }), who: [['m1', 'load', -100], ['m2', 'talk', 600]], v: 0, tags: [{ text: 'Dates · fodder · greens', x: 0.5, y: 0.14, w: 'dates' }] }]],
  17: [[Road, { k: 'dusk', moon: false, donkey: DK({ x: 700, s: 0.6 }), who: [['m2', 'lead', 950, 60, 0.6]], v: 1, cw: 2800, tags: [{ text: 'No house · no well', x: 0.5, y: 0.15, w: 'house' }] }]],
  18: [[Legend, { kind: 'donkeys', v: 1, w: 'donkey', tags: [{ text: 'Walk by night, reach the gate at dawn', x: 0.5, y: 0.15, w: 'dawn' }] }]],
  // 4. Mubarak
  19: [[Oasis, { k: 'day', who: [MB('proud', 0)], houses: false, cw: 1800, v: 0, name: { name: 'MUBARAK', sub: 'nineteen years old', w: 'nineteen' } }]],
  20: [[Oasis, { k: 'gold', who: [MB('down', -200), HS('tender', 250)], cw: 1700, v: 2, tags: [{ text: 'The man of the house', x: 0.66, y: 0.2, w: 'man' }] }]],
  21: [[Oasis, { k: 'day', donkey: DK({ x: 250, walk: false }), who: [MB('load', -50)], v: 1 }], [Road, { k: 'dusk', moon: false, donkey: DK({ x: -300 }), who: [MB('lead', 150)], at: 'walked', v: 1, tags: [{ text: 'To the Kuwait market', x: 0.6, y: 0.16, w: 'market' }] }]],
  22: [[Road, { donkey: DK({ x: 0, s: 1.2, ears: 0.3 }), cw: 1600, v: 0, tags: [{ text: 'An old donkey', x: 0.3, y: 0.2, w: 'old' }] }]],
  23: [[Road, { k: 'dusk', moon: false, who: [MB('walk', -300)], donkey: DK({ x: -650 }), cw: 1800, v: 3 }]],
  24: [[Oasis, { k: 'gold', who: [MB('laugh', -200), [2, 'scared', 250], [4, 'listen', 500]], v: 0, stamp: { text: 'JUST TALES', w: 'scare', x: 0.7, y: 0.24 } }]],
  // 5. Hessa and the needle
  25: [[Room, { who: [HS('sew', -200)], v: 0, name: { name: 'HESSA', sub: 'his grandmother', w: 'hessa' } }], [Prop, { kind: 'stitches', at: 'needle', v: 1 }]],
  26: [[Room, { who: [HS('talk', -350), MB('listen', 250)], v: 2 }]],
  27: [[Room, { who: [HS('tie', -150), MB('idle', 250)], cw: 1500, v: 1 }], [Prop, { kind: 'knot', at: 'knot', v: 0 }]],
  28: [[Room, { who: [HS('warn', -350), MB('listen', 250)], v: 3 }], [Legend, { kind: 'tantal', at: 'grows', v: 4 }]],
  29: [[Prop, { kind: 'raise', w: 'raise', v: 0, tags: [{ text: 'Raise it high', x: 0.3, y: 0.2, w: 'raise' }, { text: "Don't turn", x: 0.3, y: 0.32, w: 'turning' }] }]],
  30: [[Room, { who: [HS('smile', -200), MB('kiss', 60)], cw: 1500, v: 2 }]],
  // 6. Badr
  31: [[Oasis, { k: 'gold', well: 0, donkey: DK({ x: -450, walk: false, drink: 1, dir: 1 }), who: [MB('idle', 300), BD('wave', 800)], v: 0, name: { name: 'BADR', sub: 'his friend', w: 'badr' } }]],
  32: [[Oasis, { k: 'gold', well: 0, who: [MB('idle', -300), BD('mock', 200)], cw: 1600, v: 1 }]],
  33: [[Oasis, { k: 'gold', well: 0, stone: -160, who: [MB('wash', 250)], cw: 1500, v: 2 }]],
  34: [[Oasis, { k: 'gold', well: 0, stone: -160, who: [MB('wash', 250), BD('sneak', -600)], cw: 1700, v: 3, tags: [{ text: 'He loved pranks', x: 0.3, y: 0.2, w: 'pranks' }] }]],
  35: [[Oasis, { k: 'gold', well: 0, who: [MB('idle', -250), BD('wave', 300)], cw: 1600, v: 0 }]],
  36: [[Oasis, { k: 'dusk', who: [BD('walkl', 200), MB('look', -600)], v: 1 }]],
  // 7. setting out
  37: [[Oasis, { k: 'night', donkey: DK({ x: 100, walk: false }), who: [MB('load', -150)], v: 0 }]],
  38: [[Prop, { kind: 'stitches', v: 1, tags: [{ text: 'Sewn by Hessa', x: 0.5, y: 0.15, w: 'grandmother' }] }]],
  39: [[Prop, { kind: 'knot', v: 2 }]],
  40: [[Room, { kind: 'door', who: [HS('pray', -420), MB('idle', 200)], donkey: DK({ x: 650, walk: false }), v: 0 }]],
  41: [[Oasis, { k: 'night', houses: false, cw: 2600, cy: -600, v: 4 }]],
  42: [[Road, { jahra: 1, jx: 400, donkey: DK({ x: -300 }), who: [MB('lead', 100)], v: 1, stamp: { text: 'ALONE', w: 'alone', x: 0.72, y: 0.22 } }]],
  // 8. the road
  43: [[Road, { jahra: 'vanished', donkey: DK({ x: -200 }), who: [MB('lead', 200)], v: 2, cw: 2600 }]],
  44: [[Road, { v: 1, cw: 2800, cy: -300, tags: [{ text: 'The sabkha: salt flat', x: 0.5, y: 0.15, w: 'salt' }] }]],
  45: [[Prop, { kind: 'bell', v: 0, w: 'bell' }]],
  46: [[Road, { wolf: { x: 900, howl: 'howled' }, donkey: DK({ x: -500, ears: 0.6 }), who: [MB('lead', -150)], v: 3, cw: 2600 }]],
  47: [[Road, { donkey: DK({ x: -300 }), who: [MB('sing', 150)], cw: 1700, v: 0 }]],
  48: [[Road, { donkey: DK({ x: -100, walk: false, ears: [0, 1, 'stopped', 12] }), who: [MB('look', 300)], cw: 1700, v: 2 }], [Prop, { kind: 'ears', up: true, at: 'pricked', v: 0 }]],
  // 9. the man by the road
  49: [[Road, { palms: 600, tantal: TN(1, 450, { eyes: 0 }), donkey: DK({ x: -700, walk: false, ears: 1 }), who: [MB('look', -400)], cw: 2400, v: 1 }]],
  50: [[Road, { palms: 500, tantal: TN(1, 350, { eyes: 0 }), cw: 1500, cx: 300, v: 0, tags: [{ text: 'No donkey', x: 0.25, y: 0.2, w: 'donkey' }, { text: 'No camel', x: 0.25, y: 0.3, w: 'camel' }, { text: 'No lantern', x: 0.25, y: 0.4, w: 'lantern' }] }]],
  51: [[Road, { palms: 700, tantal: TN(1, 450, { eyes: 0 }), donkey: DK({ x: -650, walk: false, ears: 1 }), who: [MB('greet', -250)], cw: 1900, v: 2 }]],
  52: [[Road, { palms: 700, tantal: TN(1, 450, { eyes: 0 }), who: [MB('stare', -250)], cw: 1700, v: 3 }]],
  53: [[Road, { palms: 900, tantal: TN(1, 300, { eyes: 0 }), who: [MB('stare', -150)], cw: 1300, v: 0, tags: [{ text: 'The same height', x: 0.5, y: 0.14, w: 'height' }] }]],
  54: [[Road, { palms: 800, tantal: TN(1, 750, { eyes: 0 }), donkey: DK({ x: -400 }), who: [MB('lead', -50)], cw: 2200, v: 1 }]],
  // 10. taller
  55: [[Prop, { kind: 'eyesdown', v: 2 }], [Road, { palms: 600, tantal: TN(1, 600), who: [MB('look', -300)], at: 'eyes', cw: 1800, v: 3 }]],
  56: [[Road, { palms: 900, tantal: TN([1, 1.5, 'taller', 30], 450, { arms: 0 }), donkey: DK({ x: -250, walk: false, stop: 1 }), who: [MB('lookup', -650)], cw: 2100, v: 4, tags: [{ text: 'Taller than the donkey', x: 0.7, y: 0.18, w: 'taller' }] }]],
  57: [[Road, { tantal: TN(1.5, 0), cw: 1300, cy: -760, v: 0, stamp: { text: 'NOT HUMAN', w: 'human', x: 0.72, y: 0.24 } }]],
  58: [[Prop, { kind: 'eyesdown', v: 1 }], [Road, { palms: 300, ps: 1.5, tantal: TN([1.6, 2.7, 'opened', 30], 650), who: [MB('lookup', -500)], at: 'opened', cw: 2700, cy: -700, v: 4 }]],
  59: [[Road, { palms: 900, tantal: TN(2.7, 800), shade: { x: 800, len: [200, 1300, 'stretched', 60], dir: -1 }, who: [MB('scared', -550)], cw: 2400, cy: -500, v: 1, tags: [{ text: 'To his feet', x: 0.3, y: 0.2, w: 'feet' }] }]],
  60: [[Road, { donkey: DK({ x: 0, walk: false, stop: 1, ears: 1, s: 1.2 }), shade: { x: 900, len: 1200, dir: -1 }, dark: 0.5, cw: 1600, v: 0 }]],
  // 11. the needle
  61: [[Road, { tantal: TN(2.7, 700), dark: 0.4, who: [MB('knot', -300)], cw: 1700, v: 1 }]],
  62: [[Prop, { kind: 'knot', v: 0, w: 'knot' }]],
  63: [[Prop, { kind: 'empty', w: 'empty', v: 2 }]],
  64: [[Prop, { kind: 'empty', v: 0, w: 'needle', stamp: { text: 'NO NEEDLE', w: 'needle', x: 0.5, y: 0.25, rot: -6 } }]],
  65: [[Road, { tantal: TN(2.7, 800), dark: 0.4, who: [MB('search', -300)], donkey: DK({ x: -800, walk: false, stop: 1 }), cw: 2000, v: 2 }]],
  66: [[Road, { palms: 500, ps: 1.5, gust: 'wind', tantal: TN(2.7, 200, { bend: [0, 0.25, 'above', 40] }), who: [MB('shiver', -350)], dark: 0.5, cw: 2600, cy: -650, v: 4 }]],
  // 12. don't look up
  67: [[Legend, { kind: 'granny', v: 1, w: 'advice', stamp: { text: "DON'T LIFT YOUR HEAD", w: 'lift', x: 0.66, y: 0.24 } }]],
  68: [[Prop, { kind: 'ears', v: 0, shadow: true, tags: [{ text: 'Eyes on the road', x: 0.5, y: 0.15, w: 'road' }] }]],
  69: [[Road, { tantal: TN(2.6, 500, { walk: true, eyes: 0.6 }), donkey: DK({ x: -450, move: false }), who: [MB('lead', -100)], dark: 0.4, cw: 2400, cy: -600, v: 1, tags: [{ text: 'Not a sound of feet', x: 0.3, y: 0.15, w: 'sound' }] }]],
  70: [[Road, { tantal: TN(2.6, 400, { walk: true, bend: 0.12, eyes: 0.6 }), shade: { x: 400, len: 900, dir: -1 }, donkey: DK({ x: -500, move: false }), who: [MB('lead', -150)], dark: [0.3, 0.9, 'covered', 30], cw: 2200, cy: -520, v: 2 }]],
  71: [[Road, { tantal: TN(2.6, 350, { bend: [0.1, 0.75, 'bent', 70], eyes: 1 }), who: [MB('down', -250)], donkey: DK({ x: -650, walk: false }), dark: 0.6, cw: 2200, cy: -560, v: 0 }], [Prop, { kind: 'breath', at: 'breath', v: 3 }]],
  72: [[Prop, { kind: 'breath', v: 1 }], [Prop, { kind: 'ripple', text: 'MUBARAK...', at: 'see', v: 0 }]],
  // 13. the sack
  73: [[Prop, { kind: 'lip', v: 2, w: 'lip' }]],
  74: [[Road, { tantal: TN(2.6, 450, { bend: 0.6, eyes: 1 }), donkey: DK({ x: -200, walk: false, stop: 1 }), who: [MB('push', -550)], dark: 0.55, cw: 2100, cy: -520, v: 3 }]],
  75: [[Prop, { kind: 'prick', w: 'pricked', v: 0 }]],
  76: [[Prop, { kind: 'prick', w: 'iron', v: 2, stamp: { text: 'IRON', w: 'iron', x: 0.3, y: 0.22, rot: 8 } }]],
  77: [[Prop, { kind: 'pull', w: 'needle', v: 1, tags: [{ text: 'Left in the last stitch', x: 0.5, y: 0.15, w: 'last' }] }]],
  78: [[Room, { who: [HS('sew', -200)], cw: 1600, v: 1 }], [Card, { q: true, needle: true, at: 'forgotten', v: 0 }]],
  // 14. the needle raised
  79: [[Prop, { kind: 'pull', w: 'pulled', v: 2 }]],
  80: [[Prop, { kind: 'raise', w: 'raised', v: 0 }], [Road, { tantal: TN(2.6, 500, { bend: 0.5 }), donkey: DK({ x: -650, walk: false }), who: [MB('needle', -250)], dark: 0.5, at: 'high', cw: 2300, cy: -560, v: 4 }]],
  81: [[Road, { palms: 400, ps: 1.6, gust: 'scream', tantal: TN(2.6, 700, { bend: [0.5, 0, 'scream', 20] }), who: [MB('needle', -400)], dark: 0.4, cw: 2700, cy: -650, v: 3 }]],
  82: [[Road, { tantal: TN([2.6, 1.8, 'shrink', 60], 600), shade: { x: 600, len: [900, 400, 'shrink', 60], dir: -1 }, donkey: DK({ x: -650, walk: false }), who: [MB('needle', -250)], dark: [0.4, 0.2, 'shrink', 60], cw: 2400, cy: -560, v: 2 }]],
  83: [[Road, { palms: 900, tantal: TN([1.8, 0.05, 'tall', 140], 500, { o: [1, 0, 'nothing', 20] }), donkey: DK({ x: -600, walk: false }), who: [MB('needle', -250)], cw: 2300, v: 0, tags: [{ text: 'A palm', x: 0.7, y: 0.15, w: 'palm' }, { text: 'A man', x: 0.7, y: 0.25, w: 'man' }, { text: 'A donkey', x: 0.7, y: 0.35, w: 'donkey' }, { text: 'Nothing', x: 0.7, y: 0.45, w: 'nothing' }] }]],
  84: [[Road, { donkey: DK({ x: -300 }), who: [MB('leadn', 150)], cw: 2200, v: 1 }]],
  // 15. the gate
  85: [[Gate, { k: 'dawn', v: 0, cw: 2800, donkey: DK({ x: -1300, move: false, s: 0.7 }), who: [MB('leadn', -1050, undefined, 0.7)], name: { name: 'THE JAHRA GATE', sub: 'Kuwait town wall', w: 'gate' } }]],
  86: [[Gate, { k: 'dawn', open: 'opening', who: [NS('shock', -500), MB('pale', 500)], v: 1, name: { name: 'BU NASSER', sub: 'the gate guard', w: 'nasser' } }]],
  87: [[Gate, { k: 'dawn', open: 1, who: [MB('pale', 0)], cw: 1300, v: 0 }]],
  88: [[Gate, { k: 'dawn', open: 1, who: [MB('tell', 250), NS('listen', -300)], cw: 1700, v: 2 }]],
  89: [[Gate, { k: 'dawn', open: 1, who: [NS('guard', -300), MB('no', 250)], cw: 1600, v: 3 }]],
  90: [[Gate, { k: 'dawn', open: 1, who: [NS('down', -300), MB('stare', 250)], cw: 1700, v: 1 }], [Road, { k: 'dawn', moon: false, palms: 900, ps: 0.9, cw: 2800, at: 'silent', v: 1 }]],
  // 16. Badr confesses
  91: [[Oasis, { k: 'day', well: 0, who: [MB('idle', -350), BD('walkl', 600)], v: 0 }]],
  92: [[Oasis, { k: 'day', well: 0, who: [BD('tired', 200)], cw: 1300, v: 2, tags: [{ text: 'No sleep', x: 0.7, y: 0.2, w: 'sleeplessness' }] }]],
  93: [[Oasis, { k: 'day', well: 0, who: [BD('give', -250), MB('listen', 300)], cw: 1600, v: 1 }], [Prop, { kind: 'palm', at: 'hand', v: 0 }]],
  94: [[Prop, { kind: 'slip', v: 2, w: 'took' }]],
  95: [[Oasis, { k: 'dusk', fronds: 100, who: [BD('walk', -200)], v: 3 }], [Prop, { kind: 'costume', at: 'basket', v: 1 }]],
  96: [[Road, { k: 'dusk', moon: false, palms: 300, costume: -300, who: [BD('laugh', 400)], cw: 2000, v: 0 }]],
  // 17. what Badr saw
  97: [[Oasis, { k: 'day', well: 0, who: [MB('point', -300), BD('no', 300)], cw: 1600, v: 2 }]],
  98: [[Road, { palms: 0, who: [BD('crouch', -200)], costume: -500, cw: 1600, v: 1 }], [Prop, { kind: 'bell', at: 'bell', v: 2 }]],
  99: [[Road, { palms: -1300, tantal: TN(2.6, 600, { walk: true, eyes: 0.6 }), donkey: DK({ x: 0, move: false }), who: [MB('lead', 300)], cw: 2400, cy: -560, v: 1 }]],
  100: [[Road, { tantal: TN(3, 200, { walk: true, eyes: 0 }), cw: 1600, cy: -260, v: 4, stamp: { text: 'NO HEAD IN SIGHT', w: 'head', x: 0.5, y: 0.2, rot: -4 } }]],
  101: [[Road, { palms: 0, costume: -200, who: [BD('runl', 300)], cw: 2200, v: 3 }]],
  102: [[Oasis, { k: 'gold', who: [BD('down', 0), ['m1', 'laugh', -500], ['m3', 'talk', 500]], v: 0 }]],
  // 18. tales of the road
  103: [[Card, { v: 0, big: { text: 'THE STORY IS FICTION', sub: 'the Tantal is a real Gulf tale', w: 'imagined' } }]],
  104: [[MapS, { pins: ['kuwait'], w: 'kuwait', mcx: -520, mcy: -680, mw: 1500 }], [Legend, { kind: 'needle', at: 'needle', v: 2 }]],
  105: [[MapS, { pins: ['basra'], w: 'marshes', mcx: -540, mcy: -760, mw: 1500 }], [Legend, { kind: 'treasure', at: 'treasures', v: 1 }]],
  106: [[Legend, { kind: 'walker', v: 0, w: 'travellers', tags: [{ text: 'A warning for travellers', x: 0.5, y: 0.15, w: 'protected' }] }]],
  107: [[Legend, { kind: 'sabkha', v: 3, w: 'salt' }]],
  108: [[Legend, { kind: 'companion', v: 1, w: 'companion', tags: [{ text: 'Fear as a companion', x: 0.5, y: 0.15, w: 'companion' }] }]],
  // 19. today
  109: [[Modern, { kind: 'highway', v: 0, big: { text: 'YEARS LATER', w: 'years' } }]],
  110: [[Modern, { kind: 'gate', v: 2, tags: [{ text: 'The old gates remain', x: 0.5, y: 0.14, w: 'gates' }] }]],
  111: [[Modern, { kind: 'car', who: [OM('drive', -500, 130), GS('sit', 450, 20)], v: 1, name: { name: 'MUBARAK', sub: 'an old man now', w: 'old' } }]],
  112: [[Prop, { kind: 'visor', w: 'visor', v: 0 }]],
  113: [[Modern, { kind: 'car', dark: true, far: 300, who: [OM('drive', -500, 130), GS('point', 450, 20)], v: 2 }]],
  114: [[Modern, { kind: 'car', dark: true, far: 200, visor: true, who: [OM('visor', -500, 130), GS('look', 450, 20)], v: 3 }]],
  // 20. ending
  115: [[Modern, { kind: 'home', who: [GS('talk', 300), OM('listen', -300)], cw: 1700, v: 0 }]],
  116: [[Modern, { kind: 'home', who: [GS('listen', 300), OM('smile', -300)], cw: 1500, v: 1 }]],
  117: [[Card, { q: true, v: 0, tags: [{ text: 'A tale?', x: 0.2, y: 0.25, w: 'tale' }, { text: 'A prank?', x: 0.8, y: 0.25, w: 'prank' }, { text: 'Something unseen?', x: 0.5, y: 0.8, w: 'unseen' }] }]],
  118: [[Card, { tantal: true, v: 1, big: { text: 'LOOK UP?', sub: 'would you? tell us in the comments', w: 'comments' } }]],
  119: [[Road, { who: [MB('walkd', -300)], cw: 2000, v: 1, shade: { x: -300, len: 400, dir: 1 } }]],
  120: [[Road, { who: [MB('walkd', -300)], shade: { x: -150, len: [400, 1400, 'longer', 80], dir: 1 }, dark: [0, 0.6, 'longer', 80], cw: 2000, v: 2, stamp: { text: "DON'T LOOK UP", w: 'lift', x: 0.5, y: 0.22, rot: -4 } }]],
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
