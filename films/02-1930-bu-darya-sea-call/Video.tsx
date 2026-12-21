// Bu Darya: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in bukit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Below, Beach, Card, Deck, Elders, Legend, MapS, O, Prop, Room, SeaView, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const ST = { k: 'night', still: true, sail: 'dead' };
const FOG = { k: 'night', still: true, sail: 'dead', fog: 0.75 };
const TIED = [['rashid', 'warn', -650], [1, 'tied', -130], [3, 'tied', 130], ['salim', 'tied', 420]];
const W = (...a: any[]) => a;
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[SeaView, { ...ST, lit: 1, call: true, cw: 2700, v: 0 }], [SeaView, { ...ST, far: true, call: true, callx: 300, v: 2, at: 'answered', stamp: { text: 'NEVER CAME BACK', w: 'never', y: 0.22 } }]],
  2: [[Elders, { v: 1 }], [Title, { at: 'bu' }]],
  3: [[SeaView, { ...ST, fog: 0.3, call: true, v: 3 }]],
  4: [[Deck, { ...ST, who: [['salim', 'listen', -200]], call: true, w: 'name', v: 0 }], [Card, { eyes: true, at: 'alone' }]],
  5: [[Beach, { k: 'gold', warm: true, shoulders: true, v: 1 }], [Deck, { ...ST, who: [['salim', 'stare', 0]], call: true, callx: 0, cw: 1500, at: 'drowned', v: 0 }]],
  6: [[Deck, { ...ST, fog: 0.4, who: [['salim', 'stare', -100]], v: 1, name: { name: 'SALIM', sub: 'a pearl diver, 17', w: 'salim' } }]],
  // 2. who is Bu Darya
  7: [[MapS, { pins: ['muscat', 'dubai', 'doha', 'bahrain', 'kuwait'], tags: [{ text: 'Oman', x: 0.72, y: 0.62, w: 'oman' }, { text: 'Kuwait', x: 0.3, y: 0.2, w: 'kuwait' }] }]],
  8: [[Legend, { beast: true, v: 0, w: 'huge' }]],
  9: [[Legend, { ship: true, climb: true, v: 1, w: 'climbs' }]],
  10: [[Legend, { ship: true, call: true, v: 2 }]],
  11: [[Deck, { k: 'night', who: [[2, 'sick', -250, 80], [4, 'scared', 350]], v: 3 }]],
  12: [[Deck, { k: 'night', lamps: 2, who: [[4, 'watch', -450], [2, 'recite', 250]], v: 0, tags: [{ text: 'The night watch', x: 0.28, y: 0.2, w: 'watch' }, { text: 'The Quran', x: 0.68, y: 0.2, w: 'quran' }] }]],
  // 3. a boy from Sur
  13: [[Beach, { k: 'morning', ships: 'moored', who: [[3, 'talk', -300], [5, 'walk', 200]], big: { text: '100 YEARS', sub: 'ago', w: 'hundred' }, tags: [{ text: 'Sur, Oman', x: 0.3, y: 0.3, w: 'sur' }] }]],
  14: [[Beach, { k: 'morning', ships: 'moored', boats: true, who: [['salim', 'watch', -250]], v: 1 }]],
  15: [[SeaView, { k: 'dusk', far: true, sdir: -1, v: 2 }], [Card, { q: true, big: { text: '10 YEARS', y: 0.62, w: 'ten' } }]],
  16: [[Room, { who: [['mother', 'grieve', -150], ['boy', 'scared', 180]], v: 0 }]],
  17: [[Prop, { kind: 'debt', v: 1 }], [Room, { debt: true, who: [['mother', 'grieve', -150], ['boy', 'tender', 180]], at: 'lonely', v: 2 }]],
  18: [[Beach, { k: 'morning', ships: 'moored', who: [['mother', 'tender', -300], ['salim', 'talk', 100]], big: { text: '17', sub: 'years old', w: 'seventeen', x: 0.72 } }]],
  // 4. the ship
  19: [[Deck, { k: 'morning', who: [['rashid', 'talk', -300], [1, 'idle', 120], [3, 'idle', 450]], name: { name: 'CAPTAIN RASHID', sub: 'the nokhada', w: 'rashid' } }], [Card, { people: 30, at: 'thirty', big: { count: [0, 30], sub: 'men on board', w: 'thirty', y: 0.62 } }]],
  20: [[Deck, { k: 'morning', who: [[1, 'pull', 220], [3, 'talk', -450]], rope: { x: 220 }, v: 1, tags: [{ text: 'Diver', x: 0.25, y: 0.25, w: 'divers' }, { text: 'Puller', x: 0.6, y: 0.25, w: 'pullers' }] }]],
  21: [[Deck, { k: 'morning', who: [['hamad', 'talk', -200], ['salim', 'listen', 250]], v: 2, name: { name: 'HAMAD', sub: 'the puller (saib)', w: 'hamad' } }]],
  22: [[Deck, { k: 'morning', who: [['jumaa', 'sing', 0], [2, 'idle', -500], [3, 'idle', 480]], v: 3, name: { name: 'JUMAA', sub: 'the singer (nahham)', w: 'jumaa' } }]],
  23: [[Deck, { k: 'dusk', who: [['hamad', 'stare', -200], ['salim', 'listen', 250]], v: 0 }]],
  24: [[Deck, { k: 'dusk', who: [['hamad', 'warn', -200], ['salim', 'scared', 250]], cw: 1500, v: 1, stamp: { text: 'DO NOT ANSWER', w: 'not', y: 0.2 } }]],
  // 5. leaving Sur
  25: [[Beach, { k: 'morning', ships: 'leave', who: [['w0', 'wave', -500], ['w1', 'wave', -200]], big: { text: 'MAY', w: 'may', x: 0.72 } }]],
  26: [[Beach, { k: 'morning', ships: 'leave', who: [['w0', 'wave', -600], ['w1', 'wave', -300], ['w2', 'wave', 0], ['w3', 'wave', 300]], v: 1 }]],
  27: [[SeaView, { k: 'morning', fleet: true, ship: false, v: 2, big: { text: '4 MONTHS', sub: 'and 10 days at sea', w: 'four', y: 0.08 } }]],
  28: [[Deck, { k: 'noon', who: [[1, 'idle', -350], [3, 'talk', 200]], v: 3 }], [Prop, { kind: 'pearls', at: 'pearl' }]],
  29: [[Beach, { k: 'morning', dot: true, who: [['mother', 'wave', -100]], v: 0 }]],
  30: [[Prop, { kind: 'clip', v: 0, tags: [{ text: 'Gazelle horn nose clip', x: 0.5, y: 0.8, w: 'clip' }] }]],
  // 6. diving days
  31: [[SeaView, { k: 'dawn', sail: 'furled', v: 1 }], [Deck, { k: 'peach', sail: 'furled', who: [[1, 'idle', -400], [2, 'pull', 300]], rope: { x: 300 } }]],
  32: [[Prop, { kind: 'stone', v: 2 }], [Below, { descend: true, at: 'dragged' }]],
  33: [[Below, { descend: true, v: 1, big: { count: [0, 10], suffix: ' m', w: 'ten', x: 0.75 } }]],
  34: [[Below, { reach: true, v: 0 }], [Below, { tugs: true, v: 3, at: 'tugged' }]],
  35: [[Deck, { k: 'noon', sail: 'furled', who: [['hamad', 'pull', 250]], rope: { x: 250 }, tug: true, v: 0, stamp: { text: '2 TUGS = PULL', w: 'two', y: 0.2 } }]],
  36: [[Below, { two: true, reach: true, v: 2 }], [Card, { big: { count: [0, 50], sub: 'dives a day', w: 'fifty' } }]],
  // 7. rules of the night
  37: [[Deck, { k: 'night', lamps: 2, who: [[2, 'lie', -500, 80], [5, 'lie', -50, 90], [4, 'watch', 420]], v: 1 }]],
  38: [[Deck, { k: 'night', lamps: 2, who: [[2, 'lie', -350, 80], [3, 'watch', 300]], v: 2 }]],
  39: [[Deck, { k: 'night', who: [[1, 'watch', -400], [4, 'watch', -130]], v: 3, big: { text: '2 BY 2', w: 'two' } }]],
  40: [[Deck, { k: 'night', who: [['jumaa', 'sing', 0], [2, 'listen', -420], [5, 'listen', 420]], v: 0 }]],
  41: [[Deck, { k: 'night', who: [['salim', 'talk', -420], [1, 'laugh', 0], [3, 'laugh', 360]], v: 1 }]],
  42: [[Deck, { k: 'night', who: [['hamad', 'stare', 0]], cw: 1400, v: 0 }]],
  // 8. the first night
  43: [[SeaView, { ...ST, lit: 1, v: 0, big: { text: 'NIGHT 11', w: 'eleventh' } }]],
  44: [[SeaView, { ...ST, lit: 1, v: 2 }], [Deck, { ...ST, who: [[4, 'listen', -300]], v: 1, at: 'creaking' }]],
  45: [[Deck, { ...ST, lx: 0, who: [['salim', 'watch', -280], ['hamad', 'watch', 260]], v: 0 }]],
  46: [[Deck, { ...ST, lx: 0, call: true, who: [['salim', 'shock', -280], ['hamad', 'shock', 260]], w: 'sound', v: 3 }], [SeaView, { ...ST, far: true, call: true, callx: 400, v: 1, at: 'weeping' }]],
  47: [[Deck, { ...ST, lx: 0, who: [['hamad', 'recite', -120], ['salim', 'scared', 260]], cw: 1600, v: 0 }]],
  48: [[SeaView, { k: 'night', lit: 1, sail: 'full', v: 2 }]],
  // 9. the name
  49: [[Deck, { ...ST, who: [['salim', 'watch', 0]], v: 1 }]],
  50: [[Deck, { ...ST, who: [['hamad', 'walk', -350], ['salim', 'watch', 300]], v: 2 }]],
  51: [[SeaView, { ...ST, shadow: true, call: true, callx: 0, v: 0, w: 'voice' }]],
  52: [[Deck, { ...ST, call: true, callx: -100, who: [['salim', 'shock', 0]], cw: 1200, v: 0 }]],
  53: [[Deck, { ...ST, call: true, who: [['salim', 'stare', 0]], cw: 1400, v: 3 }]],
  54: [[Beach, { k: 'gold', warm: true, shoulders: true, v: 2 }]],
  // 10. Hamad's secret
  55: [[Deck, { ...ST, who: [['hamad', 'shock', -500], ['salim', 'stare', 350]], v: 1 }]],
  56: [[Deck, { ...ST, lx: 100, who: [['hamad', 'grieve', -150], ['salim', 'scared', 250]], v: 0 }]],
  57: [[Deck, { ...ST, who: [['hamad', 'grieve', 0]], cw: 1400, v: 2 }]],
  58: [[Deck, { ...ST, call: true, who: [['father', 'listen', 0]], v: 1, tags: [{ text: '10 years ago', x: 0.25, y: 0.2, w: 'father' }] }]],
  59: [[Deck, { ...ST, fog: 0.3, call: true, callx: -500, who: [['father', 'sleepw', 300]], v: 3 }]],
  60: [[Deck, { ...ST, who: [['hamad', 'grieve', -150], ['salim', 'grieve', 250]], v: 0 }]],
  // 11. the signs
  61: [[SeaView, { k: 'dawn', sail: 'furled', v: 1 }]],
  62: [[Deck, { k: 'dawn', sail: 'furled', shells: true, who: [[1, 'shock', 600]], v: 1 }], [Prop, { kind: 'shells', at: 'line' }]],
  63: [[Deck, { k: 'dawn', sail: 'furled', prints: true, who: [], v: 2 }]],
  64: [[Deck, { k: 'dawn', sail: 'furled', who: [[1, 'talk', -400], [3, 'talk', 0], [5, 'scared', 400]], v: 3 }]],
  65: [[Below, { dark: 0.6, shadow: true, v: 0 }], [Deck, { k: 'noon', sail: 'furled', who: [['obaid', 'sick', -150, 80], [1, 'scared', 400]], at: 'sick', name: { name: 'OBAID', sub: 'a diver', w: 'obaid' } }]],
  66: [[Deck, { k: 'night', who: [['obaid', 'sick', -50, 80], [3, 'listen', 450]], v: 1, stamp: { text: 'EYES', w: 'eyes' } }]],
  67: [[Deck, { k: 'dusk', sail: 'furled', who: [['rashid', 'watch', 0]], cw: 1500, v: 2 }]],
  // 12. under the water
  68: [[SeaView, { k: 'peach', still: true, sail: 'furled', v: 0, big: { text: 'DIVE 30', w: 'thirtieth' } }], [Below, { descend: true, dark: 0.5, at: 'down' }]],
  69: [[Below, { descend: true, dark: 0.75, cold: true, v: 1 }]],
  70: [[Below, { dark: 0.75, cold: true, shadow: true, look: -1, v: 2, w: 'shadow' }]],
  71: [[Below, { dark: 0.75, cold: true, hand: true, hy: -60, w: 'hand', v: 0 }]],
  72: [[Below, { dark: 0.75, cold: true, tug: true, w: 'itself', v: 3 }]],
  73: [[Below, { dark: 0.8, cold: true, tug: true, hand: true, hx: -400, hy: -500, hrot: 30, w: 'tug', v: 1 }]],
  // 13. the rope
  74: [[Deck, { k: 'peach', sail: 'furled', who: [['hamad', 'pull', 250]], rope: { x: 250 }, tug: true, shakeOn: true, w: 'dragged', v: 0 }]],
  75: [[Deck, { k: 'peach', sail: 'furled', who: [['hamad', 'pull', 250]], rope: { x: 250 }, tug: true, v: 2, stamp: { text: 'TOO HEAVY', w: 'heavier' } }]],
  76: [[Deck, { k: 'peach', sail: 'furled', who: [['hamad', 'pull', 400], [1, 'pull', 120], [3, 'pull', -160], [5, 'pull', -440]], rope: { x: 400 }, tug: true, v: 1 }]],
  77: [[Deck, { k: 'peach', sail: 'furled', who: [['hamad', 'tender', -300], ['salim', 'scared', 150]], v: 3 }]],
  78: [[Prop, { kind: 'ankle', wet: true, w: 'blue', v: 0 }]],
  79: [[Deck, { k: 'dusk', sail: 'furled', who: [['rashid', 'warn', 0], [1, 'listen', 420]], v: 1 }]],
  // 14. the calm
  80: [[SeaView, { k: 'noon', still: true, sail: 'dead', v: 0 }]],
  81: [[Deck, { k: 'noon', still: true, sail: 'dead', who: [[1, 'talk', -520], [3, 'talk', -250], ['salim', 'scared', 400]], v: 2 }]],
  82: [[SeaView, { k: 'gold', still: true, sail: 'dead', v: 3, big: { text: '3 DAYS', w: 'three' } }]],
  83: [[SeaView, { ...ST, fog: 'grow', w: 'fog', v: 1 }]],
  84: [[Deck, { ...FOG, call: true, who: [[1, 'scared', -300], [4, 'scared', 250]], v: 0 }], [SeaView, { ...FOG, call: true, callx: -600, v: 2, at: 'side' }]],
  85: [[Deck, { ...FOG, who: [[1, 'sleepw', -300], [4, 'listen', 300]], v: 3 }]],
  86: [[Deck, { ...FOG, who: [[1, 'sleepw', -500], [3, 'sleepw', -150], ['salim', 'shock', 450]], v: 1 }]],
  // 15. the longest night
  87: [[Deck, { ...FOG, mastx: 120, tied: true, who: TIED, v: 0 }]],
  88: [[Deck, { ...FOG, mastx: 120, tied: true, who: [['jumaa', 'sing', -520], [1, 'tied', -130], [3, 'tied', 130], ['salim', 'tied', 420]], v: 2 }]],
  89: [[Deck, { ...FOG, mastx: 120, tied: true, who: [['rashid', 'recite', -620], [1, 'tied', -130], [3, 'tied', 130], [5, 'recite', 600]], v: 1 }]],
  90: [[Deck, { ...FOG, mastx: 120, tied: true, tilt: true, shakeOn: true, w: 'tilted', who: W([1, 'tied', -130], [3, 'tied', 130], ['salim', 'scared', 500]), v: 3 }]],
  91: [[Deck, { ...FOG, lx: 300, beast: { x: -450, hands: 0.5 }, w: 'hand', who: [['salim', 'shock', 450]], v: 0 }]],
  92: [[Deck, { ...FOG, lx: 300, beast: { x: -450, hands: 1, rise: 1, slow: 70 }, w: 'second', who: [['salim', 'scared', 450]], v: 2 }]],
  93: [[Card, { eyes: true, v: 0 }]],
  // 16. the choice
  94: [[Deck, { ...FOG, lx: 300, beast: { x: -450, hands: 1, rise: 1, slow: 1 }, who: [['salim', 'stare', 450]], v: 1 }]],
  95: [[Card, { eyes: true, v: 2 }], [Deck, { ...FOG, lx: 300, beast: { x: -500, hands: 1, rise: 1, slow: 1 }, who: [['salim', 'sleepw', 350]], at: 'warm', v: 0 }]],
  96: [[Deck, { ...FOG, lx: 300, beast: { x: -500, hands: 1, rise: 1, slow: 1 }, who: [['salim', 'sleepw', 250]], v: 3 }]],
  97: [[Beach, { k: 'gold', warm: true, shoulders: true, v: 0 }]],
  98: [[Deck, { ...FOG, lx: 300, beast: { x: -500, hands: 1, rise: 1, slow: 1 }, who: [['salim', 'warn', 300]], cw: 1700, v: 2 }]],
  99: [[Deck, { ...FOG, lx: 300, beast: { x: -500, hands: 1, rise: 1, slow: 1 }, out: true, w: 'out', who: [['salim', 'shock', 300]], shakeOn: true, v: 1 }]],
  // 17. dawn
  100: [[SeaView, { k: 'dawn', sail: 'full', v: 0 }]],
  101: [[Deck, { k: 'dawn', who: [['rashid', 'count', -450], [1, 'idle', -100], [3, 'idle', 180], ['salim', 'scared', 450]], v: 2 }]],
  102: [[Card, { people: 30, missing: true, big: { text: '29', w: 'twenty', y: 0.74 } }]],
  103: [[Deck, { k: 'dawn', who: [['rashid', 'count', -200], [1, 'shock', 200], [3, 'shock', 480]], v: 3 }]],
  104: [[Deck, { k: 'dawn', who: [['salim', 'watch', 300]], rope: { x: 300 }, v: 0 }]],
  105: [[Prop, { kind: 'wrist', w: 'wrist', v: 1 }]],
  106: [[SeaView, { k: 'dawn', far: true, sail: 'full', v: 2 }], [Deck, { k: 'dawn', who: [[1, 'talk', -250], [3, 'grieve', 220]], at: 'debt', v: 1 }]],
  // 18. back to Sur
  107: [[Beach, { k: 'morning', ships: 'come', who: [['w0', 'cheer', -500], ['w2', 'cheer', -200], [3, 'cheer', 100], ['boy', 'cheer', 350]], tags: [{ text: 'September', x: 0.7, y: 0.2, w: 'september' }] }]],
  108: [[Room, { day: true, who: [['salim', 'give', -120], ['widow', 'grieve', 220]], v: 0 }], [Prop, { kind: 'pearls', hands: true, at: 'widow' }]],
  109: [[Beach, { k: 'dusk', ships: 'moored', who: [['salim', 'stare', 0]], v: 1 }]],
  110: [[Deck, { k: 'morning', sail: 'furled', who: [['salim', 'pull', 250], [2, 'idle', -400]], rope: { x: 250 }, v: 2, name: { name: 'SALIM', sub: 'now a puller', w: 'puller' } }]],
  111: [[Deck, { k: 'morning', sail: 'furled', who: [['salim', 'warn', -150], [2, 'listen', 300]], v: 3 }]],
  // 19. what remained
  112: [[Beach, { k: 'dusk', ships: 'moored', who: [], v: 0 }]],
  113: [[Below, { dark: 0.1, two: true, reach: true, pearl: true, v: 1, big: { text: '1000s', sub: 'of years of pearl diving', w: 'thousands' } }]],
  114: [[Prop, { kind: 'pearls', many: true, v: 2, tags: [{ text: 'Cultured pearls · Japan', x: 0.5, y: 0.82, w: 'japan' }] }]],
  115: [[Card, { big: { text: 'OIL', sub: 'new work, away from the sea', w: 'oil' }, glow: '#FFB04A' }]],
  116: [[Elders, { who: [['old', 'tell', -380], ['grandson', 'listen', 120], ['boy', 'listen', 420]], v: 2 }]],
  117: [[Below, { dark: 0.5, look: 1, v: 3 }], [Card, { q: true, at: 'hear' }]],
  118: [[SeaView, { ...ST, far: true, lit: 1, v: 1 }]],
  // 20. the end
  119: [[Room, { who: [['old', 'idle', -220]], v: 0, name: { name: 'SALIM', sub: 'age 90', w: 'ninety' } }]],
  120: [[Room, { who: [['old', 'stare', 0]], v: 1 }]],
  121: [[Room, { still: true, who: [['old', 'stare', -200]], shut: true, w: 'shut', v: 2 }], [Room, { still: true, who: [['old', 'idle', -200]], shut: true, lamp: true, w: 'lit', at: 'lit', v: 0 }]],
  122: [[Room, { who: [['old', 'listen', -250], ['grandson', 'talk', 220]], v: 3 }]],
  123: [[Room, { who: [['old', 'warn', -250], ['grandson', 'scared', 220]], v: 0, stamp: { text: 'DO NOT ANSWER', w: 'not', y: 0.2 } }]],
  124: [[SeaView, { ...ST, far: true, lit: 1, call: true, callx: -300, v: 2 }], [Title, { at: 'called' }]],
};

const LIST: [Shot, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[Card, { v: p.n % 4 }]];
  bs.forEach(([Tm, o], i) => {
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3, o.at ? tw(p.n, o.at, 0.5) - 0.1 : p.start + p.dur * 0.5));
    if (i > 0 && p.dur < 3.2) return; // too short for two shots
    LIST.push([Tm({ ...o, n: p.n } as O), t0]);
  });
}
LIST.sort((a, b) => a[1] - b[1]);

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#0C1824' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
