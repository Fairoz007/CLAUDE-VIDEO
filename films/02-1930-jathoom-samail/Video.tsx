// Al-Jathoom: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Templates: jshots.tsx (room, close-ups, sand, world, house, dawn, title) and shots.tsx
// (lane, grove, storybook, map, card). Sets: jathkit.tsx + mughkit.tsx (cast) + bahlakit, dukit, duwkit, silkit.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Grove, Lane, Legend, MapS, O, tw } from './shots';
import { BedS, DawnS, HouseS, JProp, JTitle, SandS, WorldS } from './jshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const K = (state: string, x = 250) => ({ who: 'khalfan', state, x });
const KH = (a: string, x = 0, y?: number) => ['khalfan', a, x, y];
const KO = (a: string, x = 0, y?: number) => ['khalfanold', a, x, y];
const SH = (a: string, x = -300) => ['shamsa', a, x];
const MO = (a: string, x = -300) => ['mouza', a, x];
const SA = (a: string, x = -300) => ['saeed', a, x];
const SIT = { o: 1 };
const DOOR = { at: true, from: -1500, to: -1500 };
const NF = { fort: false };
// world pins
const GULF = [300, -400], JAPAN = [1270, -690], NEWF = [-900, -780], SWISS = [-60, -760];
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[BedS, { sleeper: K('frozen'), cx: -250, cy: -260, cw: 1300, v: 0 }], [BedS, { sleeper: K('frozen'), cw: 2000, at: 'finger', v: 1, stamp: { text: "CAN'T MOVE", w: 'finger', x: 0.7, y: 0.22 } }]],
  2: [[BedS, { sleeper: K('frozen'), sitter: { o: 'sits' }, cw: 1800, cx: -100, v: 2 }], [JProp, { kind: 'eyes', at: 'looks', v: 0 }]],
  3: [[JProp, { kind: 'mouth', w: 'scream', v: 1 }]],
  4: [[Card, { ar: 'الجاثوم', v: 0 }], [Legend, { kind: 'granny', at: 'grandmothers', v: 1 }]],
  5: [[HouseS, { k: 'night', figs: 3, w: 'three', v: 1, tags: [{ text: 'Samail, Oman', x: 0.3, y: 0.14, w: 'samail' }] }]],
  6: [[JTitle, {}]],
  // 2. what is al-jathoom
  7: [[Card, { ar: 'جَثَمَ', v: 1, tags: [{ text: 'To sit and press down', x: 0.5, y: 0.62, w: 'press' }] }]],
  8: [[BedS, { sleeper: K('sleep'), sitter: { o: 'sits' }, cw: 2000, v: 3 }]],
  9: [[BedS, { sleeper: K('frozen'), sitter: SIT, cw: 1600, cx: -150, v: 0, tags: [{ text: 'Mind awake', x: 0.3, y: 0.14, w: 'mind' }, { text: 'Body asleep', x: 0.7, y: 0.24, w: 'body' }] }]],
  10: [[BedS, { sleeper: K('frozen'), shade: DOOR, cw: 2400, cx: -500, v: 1 }], [JProp, { kind: 'eyes', at: 'eyes', v: 2 }]],
  11: [[Lane, { ...NF, k: 'dusk', who: [['w1', 'whisper', -350], ['w2', 'listen', -80], ['m2', 'listen', 420]], v: 2, tags: [{ text: 'Never after sunset', x: 0.5, y: 0.14, w: 'sunset' }] }]],
  12: [[Legend, { kind: 'today', v: 3, w: 'today' }]],
  // 3. a name in every language
  13: [[WorldS, { pins: [[...GULF, 'gulf']], v: 0 }]],
  14: [[WorldS, { pins: [[...GULF, 'in'], [...JAPAN, 'japan']], wcx: 600, ww: 2600, v: 1, tags: [{ text: 'Kanashibari', x: 0.7, y: 0.2, w: 'kanashibari' }] }]],
  15: [[WorldS, { pins: [[...GULF, 'on'], [...JAPAN, 'on'], [...NEWF, 'newfoundland']], wcx: -500, ww: 2600, v: 2, tags: [{ text: 'The Old Hag', x: 0.3, y: 0.2, w: 'hag' }] }]],
  16: [[JProp, { kind: 'painting', v: 0, big: { text: '1781', w: 'seventeen', x: 0.82, y: 0.08 }, tags: [{ text: 'A Swiss painter', x: 0.22, y: 0.14, w: 'swiss' }] }]],
  17: [[WorldS, { pins: [[...GULF, 'peoples'], [...JAPAN, 'peoples'], [...NEWF, 'peoples'], [...SWISS, 'met']], v: 3, tags: [{ text: 'The same guest', x: 0.5, y: 0.14, w: 'guest' }] }]],
  18: [[Card, { q: true, v: 2 }]],
  // 4. Samail, 1958
  19: [[MapS, { pins: ['samail'], w: 'samail', mcx: 650, mcy: 260, mw: 2300, v: 1, big: { text: '1958', w: 'nineteen', x: 0.5, y: 0.1 } }]],
  20: [[Grove, { k: 'day', who: [], v: 0, tags: [{ text: 'Wadi Samail', x: 0.5, y: 0.14, w: 'mud' }] }]],
  21: [[HouseS, { k: 'day', lit: false, who: [KH('smile', -450)], v: 2, name: { name: 'KHALFAN', sub: '19 years old', w: 'khalfan' } }]],
  22: [[Lane, { ...NF, k: 'day', houses: [], stalls: true, who: [KH('carryw', -500), ['m3', 'sell', 500]], v: 1, tags: [{ text: 'Date merchant', x: 0.5, y: 0.14, w: 'merchant' }] }]],
  23: [[Lane, { ...NF, k: 'dusk', houses: [{ x: 700 }], who: [KH('tired', -100)], cw: 1900, v: 3, w: 'aching' }]],
  24: [[Lane, { ...NF, k: 'dusk', houses: [{ x: -700 }], who: [KH('walk', 0)], cw: 2200, v: 0, tags: [{ text: 'A character we imagined', x: 0.5, y: 0.14, w: 'imagined' }] }]],
  // 5. grandfather's room
  25: [[BedS, { k: 'day', lamp: 0, cw: 2600, v: 1, tags: [{ text: 'Grandfather Suleiman', x: 0.5, y: 0.14, w: 'suleiman' }] }]],
  26: [[Lane, { ...NF, k: 'day', houses: [{ x: -500 }], who: [SH('talk', -200), KH('listen', 250)], cw: 1900, v: 2, name: { name: 'SHAMSA', sub: 'his mother', w: 'shamsa' } }]],
  27: [[BedS, { k: 'day', lamp: 0, who: [KH('carry', -900)], cw: 2400, cx: -300, v: 0, w: 'climbed' }]],
  28: [[BedS, { k: 'day', lamp: 0, cw: 1800, cx: 800, v: 1, tags: [{ text: "Grandfather's cane", x: 0.7, y: 0.14, w: 'cane' }] }]],
  29: [[BedS, { sleeper: K('sleep'), cw: 2000, v: 3, tags: [{ text: 'A hot night', x: 0.5, y: 0.14, w: 'hot' }] }]],
  30: [[HouseS, { k: 'night', who: [MO('stare', -700)], cw: 2200, cx: -200, v: 2, w: 'grandmother' }]],
  // 6. the first night
  31: [[Grove, { k: 'night', who: [], v: 1, tags: [{ text: 'Thursday night', x: 0.5, y: 0.14, w: 'thursday' }] }]],
  32: [[BedS, { sleeper: K('sleep'), cw: 1600, cx: -100, v: 0 }]],
  33: [[BedS, { sleeper: K('frozen'), cw: 1200, cx: -280, cy: -240, v: 2 }]],
  34: [[JProp, { kind: 'ceiling', v: 1, w: 'ceiling' }]],
  35: [[BedS, { sleeper: K('frozen'), cw: 1900, v: 3, stamp: { text: 'NOTHING MOVED', w: 'nothing', x: 0.68, y: 0.22 } }]],
  36: [[BedS, { sleeper: K('frozen'), cw: 1050, cx: -330, cy: -230, v: 0 }]],
  // 7. the weight
  37: [[BedS, { sleeper: K('frozen'), cw: 2200, v: 1, tags: [{ text: 'Not his own breath', x: 0.5, y: 0.14, w: 'own' }] }]],
  38: [[BedS, { sleeper: K('frozen'), shade: DOOR, cw: 2100, cx: -800, cy: -440, v: 2 }]],
  39: [[BedS, { sleeper: K('frozen'), shade: { at: true, from: -1500, to: -350 }, cw: 2400, cx: -500, v: 0 }], [BedS, { sleeper: K('frozen'), sitter: { o: 'sat' }, at: 'sat', cw: 1700, cx: -150, v: 3 }]],
  40: [[JProp, { kind: 'sack', v: 1, stamp: { text: 'HEAVY', w: 'weight', x: 0.72, y: 0.22 } }]],
  41: [[JProp, { kind: 'mouth', w: 'whisper', v: 2 }]],
  42: [[JProp, { kind: 'eyes', v: 3 }]],
  // 8. dawn
  43: [[BedS, { sleeper: K('frozen'), sitter: SIT, cw: 1700, cx: -150, v: 0 }]],
  44: [[JProp, { kind: 'timer', v: 1, tags: [{ text: 'A minute?', x: 0.25, y: 0.16, w: 'minute' }, { text: 'An hour?', x: 0.75, y: 0.16, w: 'hour' }] }]],
  45: [[DawnS, { v: 0 }]],
  46: [[BedS, { k: 'dawn', lamp: 0, sleeper: K('gasp'), cw: 1800, v: 2 }]],
  47: [[BedS, { k: 'dawn', lamp: 0, who: [KH('scared', 250)], cw: 1900, v: 3 }]],
  48: [[BedS, { k: 'dawn', lamp: 0, who: [KH('look', 200)], cw: 2400, cx: -600, v: 1, stamp: { text: 'NO ONE', w: 'one', x: 0.3, y: 0.24 } }]],
  // 9. the grandmother
  49: [[Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [KH('tell', -350), SH('shrug', 200)], cw: 2000, v: 0, w: 'laughed' }]],
  50: [[Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [MO('stare', 0)], cw: 1500, v: 2, name: { name: 'MOUZA', sub: 'his grandmother', w: 'mouza' } }]],
  51: [[Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [MO('sit', -200), KH('listen', 300)], cw: 1800, v: 1 }]],
  52: [[Lane, { ...NF, k: 'dusk', houses: [{ x: 600 }], who: [MO('whisper', -100)], cw: 1300, v: 3, w: 'jathoom' }]],
  53: [[BedS, { sleeper: { who: 'suleiman', state: 'frozen' }, shade: DOOR, cw: 2300, cx: -400, v: 0, tags: [{ text: 'Suleiman, when young', x: 0.5, y: 0.14, w: 'suleiman' }] }]],
  54: [[Lane, { ...NF, k: 'dusk', houses: [{ x: 600 }], who: [MO('tender', -100)], cw: 1500, v: 2, tags: [{ text: 'When the heart is tired', x: 0.5, y: 0.14, w: 'heart' }] }]],
  // 10. the grandmothers' advice
  55: [[Legend, { kind: 'granny', v: 0, w: 'taught' }]],
  56: [[BedS, { sleeper: K('side'), cw: 1800, v: 1, tags: [{ text: 'Sleep on your right side', x: 0.5, y: 0.14, w: 'right' }] }]],
  57: [[JProp, { kind: 'stand', v: 2, tags: [{ text: 'Recite before sleep', x: 0.5, y: 0.14, w: 'recite' }] }]],
  58: [[JProp, { kind: 'lampout', out: 0, v: 3, tags: [{ text: 'Leave the lamp burning', x: 0.5, y: 0.14, w: 'lamp' }] }], [JProp, { kind: 'dates', at: 'hungry', v: 0, tags: [{ text: 'Not hungry, not too full', x: 0.5, y: 0.14, w: 'full' }] }]],
  59: [[JProp, { kind: 'key', v: 1, tags: [{ text: 'Iron, some said', x: 0.5, y: 0.14, w: 'iron' }] }]],
  60: [[JProp, { kind: 'toe', v: 2, w: 'finger', stamp: { text: 'ONE FINGER', w: 'finger', x: 0.7, y: 0.22 } }]],
  // 11. the second night
  61: [[Lane, { ...NF, k: 'night', houses: [{ x: -600, lamp: true }], who: [KH('tired', 100)], cw: 2000, v: 0, w: 'tired' }]],
  62: [[BedS, { sleeper: K('side'), cw: 1700, v: 2 }]],
  63: [[JProp, { kind: 'lampout', out: 'lamp', v: 1 }]],
  64: [[BedS, { lamp: 0, sleeper: K('frozen'), cw: 1300, cx: -260, cy: -250, v: 3 }]],
  65: [[BedS, { lamp: 0, sleeper: K('frozen'), sitter: SIT, cw: 1500, cx: -200, v: 0 }]],
  66: [[BedS, { lamp: 0, sleeper: K('frozen'), sitter: { o: 1, beard: 1 }, cw: 850, cx: -110, cy: -330, v: 2 }]],
  // 12. the finger
  67: [[BedS, { lamp: 0, sleeper: K('frozen'), sitter: SIT, cw: 1400, cx: -150, v: 1, tags: [{ text: 'One finger', x: 0.5, y: 0.14, w: 'finger' }] }]],
  68: [[JProp, { kind: 'toe', still: true, v: 0 }]],
  69: [[JProp, { kind: 'toe', w: 'toe', v: 2, stamp: { text: 'MOVED', w: 'moved', x: 0.7, y: 0.22 } }]],
  70: [[BedS, { lamp: 0, sleeper: K('gasp'), cw: 1800, v: 3, stamp: { text: 'FREE', w: 'broke', x: 0.7, y: 0.22 } }]],
  71: [[BedS, { lamp: 0, sleeper: K('gasp'), cw: 2300, v: 1 }]],
  72: [[JProp, { kind: 'cane', v: 0 }]],
  // 13. the quarter whispers
  73: [[Lane, { ...NF, k: 'day', houses: [{ x: 700 }], who: [['w1', 'whisper', -550], ['w2', 'listen', -300], ['m1', 'point', 300]], v: 1, tags: [{ text: "Suleiman's house", x: 0.7, y: 0.14, w: 'house' }] }]],
  74: [[Grove, { k: 'day', who: [['w1', 'whisper', -350], ['w3', 'scared', -100], ['w2', 'listen', 300]], v: 2, tags: [{ text: 'Haunted', x: 0.5, y: 0.14, w: 'haunted' }] }]],
  75: [[Lane, { ...NF, k: 'day', houses: [], stalls: true, who: [['m1', 'warn', -450], ['m3', 'tell', 350]], v: 3, tags: [{ text: 'Lock the room', x: 0.5, y: 0.14, w: 'lock' }] }]],
  76: [[Lane, { ...NF, k: 'dusk', houses: [{ x: 600 }], who: [SH('cry', -250), KH('listen', 250)], cw: 1800, v: 0 }]],
  77: [[Lane, { ...NF, k: 'dusk', houses: [{ x: 600 }], who: [KH('tell', 0)], cw: 1500, v: 2, w: 'know' }]],
  78: [[Lane, { ...NF, k: 'day', houses: [], who: [SA('walk', -400)], cw: 2600, v: 1, tags: [{ text: 'Back from Bahrain', x: 0.5, y: 0.14, w: 'bahrain' }] }]],
  // 14. uncle Saeed
  79: [[JProp, { kind: 'hospital', v: 0, tags: [{ text: 'Bahrain', x: 0.25, y: 0.14, w: 'bahrain' }, { text: 'Oil company hospital', x: 0.65, y: 0.24, w: 'hospital' }] }]],
  80: [[Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [SA('walk', -200)], cw: 2000, v: 2, name: { name: 'SAEED', sub: 'his uncle', w: 'came' } }]],
  81: [[Grove, { k: 'day', who: [SA('listen', -250), KH('tell', 250)], cw: 1800, v: 1 }]],
  82: [[Grove, { k: 'day', who: [SA('smile', -250), KH('listen', 250)], cw: 1500, cx: -200, cy: -380, v: 3 }]],
  83: [[Lane, { ...NF, k: 'day', houses: [], who: [['m1', 'tell', -550], ['m4', 'talk', 0], ['m2', 'talk', 550]], v: 0, tags: [{ text: 'India', x: 0.25, y: 0.14, w: 'india' }, { text: 'England', x: 0.5, y: 0.14, w: 'england' }, { text: 'The Gulf', x: 0.75, y: 0.14, w: 'gulf' }] }]],
  84: [[Card, { v: 1, glow: '#BFD8E8', big: { text: 'SLEEP', sub: 'PARALYSIS', w: 'sleep', y: 0.24 } }]],
  // 15. the waking mind
  85: [[SandS, { kind: 'fig', v: 0 }]],
  86: [[SandS, { kind: 'dream', v: 1, w: 'dream' }], [SandS, { kind: 'locks', at: 'locks', w: 'locks', v: 2 }]],
  87: [[SandS, { kind: 'awake', v: 3, tags: [{ text: 'Mind: awake', x: 0.25, y: 0.16, w: 'mind' }, { text: 'Body: locked', x: 0.75, y: 0.16, w: 'body' }] }]],
  88: [[BedS, { sleeper: K('frozen'), cw: 1500, cx: -150, v: 0, tags: [{ text: 'Awake', x: 0.3, y: 0.14, w: 'awake' }, { text: 'Asleep', x: 0.7, y: 0.24, w: 'asleep' }] }]],
  89: [[BedS, { sleeper: K('frozen'), cw: 1150, cx: -300, cy: -240, v: 2 }]],
  90: [[SandS, { kind: 'open', w: 'toe', v: 1, stamp: { text: 'FIRST LOCK', w: 'first', x: 0.7, y: 0.22 } }]],
  // 16. what the sleeper sees
  91: [[Grove, { k: 'day', who: [KH('ask', 250), SA('listen', -250)], cw: 1800, v: 2 }]],
  92: [[JProp, { kind: 'split', w: 'half', v: 0, tags: [{ text: 'Dream', x: 0.3, y: 0.14, w: 'dream' }, { text: 'Room', x: 0.7, y: 0.14, w: 'room' }] }]],
  93: [[BedS, { sleeper: K('frozen'), shade: DOOR, cw: 2300, cx: -500, v: 1 }], [BedS, { sleeper: K('frozen'), sitter: { o: 'weight' }, at: 'weight', cw: 1700, cx: -150, v: 3 }]],
  94: [[Card, { v: 0, big: { text: '3 IN 4', sub: 'see or hear something', w: 'three', y: 0.2 } }]],
  95: [[Card, { v: 2, glow: '#BFD8E8', stamp: { text: 'FEAR', w: 'fear', x: 0.5, y: 0.3, rot: -6 } }]],
  96: [[JProp, { kind: 'eyes', v: 1, tags: [{ text: 'A stranger in the room', x: 0.3, y: 0.14, w: 'stranger' }, { text: 'A weight on the chest', x: 0.7, y: 0.24, w: 'weight' }] }]],
  // 17. why Khalfan
  97: [[Grove, { k: 'day', who: [SA('point', -250), KH('listen', 250)], cw: 1800, v: 0 }]],
  98: [[Lane, { ...NF, k: 'dusk', houses: [], stalls: true, who: [KH('carryw', -300)], cw: 2200, v: 1, tags: [{ text: 'Little sleep', x: 0.3, y: 0.14, w: 'little' }, { text: 'Grief', x: 0.7, y: 0.14, w: 'grieves' }] }]],
  99: [[BedS, { sleeper: K('sleep'), cw: 1900, v: 2, tags: [{ text: 'On his back', x: 0.3, y: 0.14, w: 'back' }, { text: 'In the heat', x: 0.7, y: 0.14, w: 'heat' }] }]],
  100: [[JProp, { kind: 'people', lit: 8, v: 3, w: 'eight', big: { text: '8 IN 100', w: 'eight', y: 0.06 } }]],
  101: [[JProp, { kind: 'timer', v: 0, tags: [{ text: 'Seconds or minutes', x: 0.5, y: 0.14, w: 'seconds' }] }]],
  102: [[Card, { v: 3, stamp: { text: 'THE FEAR', w: 'fear', x: 0.5, y: 0.3, rot: -8 } }]],
  // 18. the quiet
  103: [[Grove, { k: 'dusk', mosque: 800, who: [KH('walk', -300)], v: 1, tags: [{ text: 'Friday: a day of rest', x: 0.5, y: 0.14, w: 'friday' }] }]],
  104: [[BedS, { sleeper: K('side'), cw: 1600, v: 0 }]],
  105: [[Grove, { k: 'night', who: [], v: 2, tags: [{ text: 'Weeks', x: 0.3, y: 0.14, w: 'weeks' }, { text: 'Months', x: 0.7, y: 0.24, w: 'months' }] }]],
  106: [[Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [MO('warn', -100)], cw: 1500, v: 3, w: 'recited' }]],
  107: [[Grove, { k: 'day', who: [SA('tell', 100)], cw: 1500, v: 0, w: 'slept' }]],
  108: [[Lane, { ...NF, k: 'day', houses: [{ x: 700 }], who: [MO('talk', -450), KH('smile', 0), SA('talk', 450)], cw: 2000, v: 1 }]],
  // 19. forty years later
  109: [[Card, { v: 0, big: { text: '40 YEARS', sub: 'later', w: 'forty', y: 0.2 } }], [Lane, { ...NF, k: 'day', houses: [{ x: 600 }], who: [KO('smile', 0)], at: 'grandfather', cw: 1600, v: 2, name: { name: 'KHALFAN', sub: 'a grandfather now', w: 'beard' } }]],
  110: [[BedS, { lamp: 0, fan: true, sleeper: { who: 'hamad', state: 'sleep' }, cw: 2000, v: 1, name: { name: 'HAMAD', sub: 'his grandson', w: 'hamad' } }]],
  111: [[HouseS, { k: 'night', who: [KO('listen', -650)], cw: 2200, cx: -200, v: 2, w: 'breathing' }]],
  112: [[BedS, { lamp: 0, fan: true, sleeper: { who: 'hamad', state: 'frozen' }, who: [KO('comfort', -650)], cw: 2900, cx: -250, v: 3 }], [BedS, { lamp: 0, fan: true, sleeper: { who: 'hamad', state: 'wake' }, who: [KO('tender', -650)], at: 'opened', cw: 2900, cx: -150, v: 0 }]],
  113: [[BedS, { lamp: 0, fan: true, sleeper: { who: 'hamad', state: 'wake' }, who: [KO('listen', -650)], cw: 2800, cx: -150, v: 2, tags: [{ text: 'An old man, smiling', x: 0.6, y: 0.14, w: 'smiling' }] }]],
  114: [[JProp, { kind: 'cane', still: true, v: 1 }]],
  // 20. the end
  115: [[SandS, { kind: 'awake', v: 0, w: 'science', tags: [{ text: 'Science', x: 0.5, y: 0.14, w: 'science' }] }]],
  116: [[Legend, { kind: 'granny', v: 2, w: 'grandmothers' }]],
  117: [[Grove, { k: 'night', who: [], v: 3, w: 'agrees' }]],
  118: [[BedS, { sleeper: K('frozen'), sitter: { o: 0.7 }, cw: 1800, v: 1, tags: [{ text: 'You are awake', x: 0.3, y: 0.14, w: 'awake' }, { text: 'It will pass', x: 0.7, y: 0.24, w: 'pass' }] }]],
  119: [[JProp, { kind: 'toe', w: 'finger', v: 0 }], [DawnS, { at: 'dawn', v: 2 }]],
  120: [[HouseS, { k: 'dawn', lit: false, who: [KO('smile', -650), ['hamad', 'smile', -420]], cw: 2400, v: 1, w: 'morning' }]],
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
