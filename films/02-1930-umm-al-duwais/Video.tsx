// Umm al-Duwais: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in duwkit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Fireside, Lane, Legend, MapS, O, Prop, Room, Title, Village, Wedding, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const N = { k: 'night' };
const SM = { x: -1700, y: -60, dir: 1 };
const HER = { x: 450 };
const R = (a: string, x = -350) => ['rashid', a, x];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Lane, { ...N, smoke: SM, cw: 2500, v: 0 }], [Lane, { ...N, smoke: { ...SM, x: -1200 }, who: [R('stare', -500)], at: 'turn', v: 2, stamp: { text: "DON'T TURN AROUND", w: 'turn', y: 0.22 } }]],
  2: [[Fireside, { v: 1, tags: [{ text: 'The Emirates', x: 0.3, y: 0.2, w: 'emirates' }, { text: 'The Gulf coasts', x: 0.7, y: 0.2, w: 'gulf' }] }]],
  3: [[Lane, { ...N, smoke: { ...SM, grow: 'perfume' }, duw: { x: 900, s: 0.8 }, cx: 300, v: 3 }]],
  4: [[Prop, { kind: 'eyes', v: 0 }], [Lane, { ...N, duw: { ...HER, blade: 0.25 }, cx: 400, cw: 1500, at: 'shines', v: 1 }]],
  5: [[Title, { at: 'umm' }]],
  6: [[Lane, { ...N, who: [R('walk', -400)], smoke: { ...SM, grow: 'perfume' }, v: 1, name: { name: 'RASHID', sub: '19, a palm farmer', w: 'rashid' } }]],
  // 2. who is she
  7: [[MapS, { pins: ['rak', 'dubai', 'kuwait', 'doha', 'muscat'], tags: [{ text: 'Emirates', x: 0.62, y: 0.42, w: 'emirates' }, { text: 'Kuwait', x: 0.3, y: 0.2, w: 'kuwait' }, { text: 'Qatar', x: 0.45, y: 0.5, w: 'qatar' }, { text: 'Oman', x: 0.75, y: 0.66, w: 'oman' }] }]],
  8: [[Legend, { kind: 'beauty', v: 0 }], [Prop, { kind: 'eyes', at: 'incense', v: 2, tags: [{ text: 'Incense', x: 0.3, y: 0.75, w: 'incense' }, { text: 'Jasmine', x: 0.7, y: 0.75, w: 'jasmine' }] }]],
  9: [[Legend, { kind: 'road', v: 1 }]],
  10: [[Legend, { kind: 'turn', w: 'changes', v: 2 }]],
  11: [[Prop, { kind: 'sickle', v: 0, big: { text: 'DAAS', sub: 'sickle', w: 'daas', x: 0.7, y: 0.6 } }]],
  12: [[Legend, { kind: 'beauty', v: 3 }], [Card, { q: true, at: 'feet' }]],
  // 3. a village in the palms
  13: [[Village, { k: 'noon', who: [[2, 'walk', -500], ['w2', 'walk', 400]], big: { text: '70 YEARS', sub: 'ago', w: 'seventy' }, tags: [{ text: 'Near Ras Al Khaimah', x: 0.3, y: 0.3, w: 'ras' }] }]],
  14: [[Village, { k: 'morning', cy: -300, cw: 1700, who: [[3, 'idle', 600]], v: 1, tags: [{ text: 'Falaj', x: 0.5, y: 0.72, w: 'channels' }] }]],
  15: [[Village, { k: 'night', who: [], v: 2 }]],
  16: [[Village, { k: 'morning', climb: true, px: 300, who: [['khalfan', 'talk', -600]], v: 3, big: { text: '19', sub: 'years old', w: 'nineteen', x: 0.75 } }]],
  17: [[Village, { k: 'dusk', door: true, who: [['moza', 'warn', -480]], v: 0, name: { name: 'MOZA', sub: 'his grandmother', w: 'moza' } }], [Room, { who: [['moza', 'grieve', -100]], at: 'sea', v: 1 }]],
  18: [[Village, { k: 'dusk', door: true, who: [['moza', 'rules', -480], R('laugh', 200)], v: 1, stamp: { text: 'THE NIGHT IS NOT FOR PEOPLE', w: 'night', y: 0.2, rot: -5 } }]],
  // 4. grandmother Moza
  19: [[Room, { who: [['moza', 'tell', -200], R('listen', 300)], v: 0 }]],
  20: [[Room, { who: [['moza', 'rules', -200], R('listen', 300)], v: 1, tags: [{ text: '1. Say the name of God', x: 0.3, y: 0.2, w: 'god' }] }]],
  21: [[Room, { who: [['moza', 'rules', -200], R('listen', 300)], v: 2, tags: [{ text: '1. Say the name of God', x: 0.3, y: 0.14 }, { text: '2. Look at the ground', x: 0.3, y: 0.24, w: 'ground' }] }]],
  22: [[Room, { who: [['moza', 'rules', -200], R('listen', 300)], v: 3, tags: [{ text: '1. Say the name of God', x: 0.3, y: 0.14 }, { text: '2. Look at the ground', x: 0.3, y: 0.24 }, { text: "3. Don't run", x: 0.3, y: 0.34, w: 'run' }] }]],
  23: [[Room, { who: [['moza', 'listen', -200], R('laugh', 300)], v: 0 }]],
  24: [[Room, { who: [['moza', 'stare', -200], R('idle', 300)], cx: -150, v: 2 }]],
  // 5. the wedding
  25: [[Wedding, { v: 0, coffee: true }]],
  26: [[Village, { k: 'dusk', door: true, who: [['moza', 'warn', -480], R('wave', 100), ['khalfan', 'walk', 500]], v: 1, name: { name: 'KHALFAN', sub: 'his friend', w: 'khalfan' } }]],
  27: [[Wedding, { v: 1, drums: 3 }], [Prop, { kind: 'dallah', at: 'coffee', v: 0 }]],
  28: [[Wedding, { v: 2, dying: true, w: 'died', who: [R('laugh', -200), ['khalfan', 'yawn', 250]], drums: 0, lanterns: true }]],
  29: [[Wedding, { v: 3, dying: 1, who: [['khalfan', 'yawn', -200], R('listen', 250)], drums: 0, cw: 1600, cx: 0 }]],
  30: [[Wedding, { v: 0, dying: 1, empty: false, who: [R('watch', 300)], drums: 0, cw: 1700, cx: 300 }], [Lane, { ...N, at: 'decided', cw: 2600, v: 2 }]],
  // 6. the road
  31: [[Lane, { ...N, who: [R('walk', -500)], v: 0, big: { text: '1 HOUR', sub: 'on foot', w: 'hour', x: 0.75 } }]],
  32: [[Lane, { ...N, cy: -620, cw: 1800, v: 1 }]],
  33: [[Lane, { ...N, who: [R('walk', -200)], v: 2 }]],
  34: [[Lane, { ...N, who: [R('walk', 100)], cw: 1600, v: 3 }]],
  35: [[Lane, { ...N, still: 'stopped', who: [R('stare', 100)], cw: 1600, v: 0, stamp: { text: 'SILENCE', w: 'everything', y: 0.25 } }]],
  36: [[Lane, { ...N, still: true, who: [R('listen', 0)], smoke: { ...SM, grow: 'else' }, cw: 1700, v: 1 }]],
  // 7. the perfume
  37: [[Lane, { ...N, still: true, who: [R('sniff', 0)], smoke: SM, cw: 1600, v: 2, tags: [{ text: 'Incense', x: 0.3, y: 0.25, w: 'incense' }, { text: 'Jasmine', x: 0.7, y: 0.25, w: 'jasmine' }] }]],
  38: [[Lane, { ...N, still: true, who: [R('watch', 0)], smoke: SM, cw: 2400, v: 3 }]],
  39: [[Lane, { ...N, still: true, who: [R('walk', -300)], smoke: { ...SM, x: 1700, dir: -1, grow: 'stronger' }, v: 0 }]],
  40: [[Lane, { ...N, still: true, who: [R('laugh', 0)], smoke: SM, cw: 1500, v: 1 }]],
  41: [[Lane, { ...N, still: true, who: [R('talk', 0)], smoke: SM, cw: 1700, v: 2 }], [Legend, { kind: 'beauty', at: 'woman', v: 1 }]],
  42: [[Lane, { ...N, still: true, who: [R('shock', -300)], smoke: { x: 1700, y: -60, dir: -1 }, w: 'ahead', v: 3 }]],
  // 8. the woman
  43: [[Lane, { ...N, still: true, who: [R('shock', -500)], duw: HER, w: 'her', cx: 0, v: 0 }]],
  44: [[Lane, { ...N, still: true, duw: HER, smoke: { x: 1200, y: -60, dir: -1 }, cx: 450, cw: 1400, v: 1 }]],
  45: [[Prop, { kind: 'eyes', v: 2 }], [Lane, { ...N, still: true, duw: HER, cx: 450, cw: 1200, at: 'hands', v: 0 }]],
  46: [[Lane, { ...N, still: true, duw: HER, who: [R('listen', -300)], cx: 100, cw: 1700, v: 2 }]],
  47: [[Lane, { ...N, still: true, duw: HER, who: [R('watch', -300)], cx: 900, cw: 2400, v: 1 }]],
  48: [[Lane, { ...N, still: true, duw: HER, who: [R('idle', -300)], cx: 100, cw: 1800, v: 3 }], [Card, { q: true, at: 'hour', v: 0 }]],
  // 9. the first step
  49: [[Lane, { ...N, still: true, duw: HER, who: [R('walk', -300)], smoke: { x: 400, y: -120, dir: -1, len: 1200 }, v: 0 }]],
  50: [[Lane, { ...N, still: true, duw: HER, who: [R('sleepw', -100)], smoke: { x: 400, y: -160, dir: -1, len: 900, o: 0.9 }, cx: 150, cw: 1400, v: 1 }]],
  51: [[Lane, { ...N, still: true, duw: HER, cx: 450, cw: 1000, v: 2 }]],
  52: [[Lane, { ...N, still: true, duw: { ...HER, blade: 0.15 }, cx: 450, cy: -200, cw: 1100, v: 3, stamp: { text: 'SCRAPE', w: 'iron', y: 0.7 } }]],
  53: [[Room, { who: [['moza', 'rules', -100]], v: 0 }]],
  54: [[Room, { who: [['moza', 'rules', 0]], cx: 0, v: 2, big: { text: 'LOOK DOWN', w: 'ground', y: 0.12 } }]],
  // 10. the feet
  55: [[Lane, { ...N, still: true, duw: HER, cx: 450, down: true, v: 0 }]],
  56: [[Lane, { ...N, still: true, moon: 'moon', duw: HER, who: [R('downlook', -150)], cx: 200, v: 1 }]],
  57: [[Prop, { kind: 'hooves', w: 'no', v: 0 }]],
  58: [[Prop, { kind: 'hooves', w: 'hooves', v: 2, stamp: { text: 'HOOVES', w: 'hooves', y: 0.25 } }]],
  59: [[Lane, { ...N, still: true, moon: true, duw: { ...HER, hooves: 1 }, who: [R('scared', -150)], cx: 150, cw: 1500, v: 3 }]],
  60: [[Lane, { ...N, still: true, moon: true, duw: { ...HER, hooves: 1 }, who: [R('scared', -150)], cx: 150, cw: 1800, v: 0, tags: [{ text: "3. Don't run", x: 0.25, y: 0.2, w: 'run' }] }]],
  // 11. the name
  61: [[Lane, { ...N, still: true, moon: true, duw: { ...HER, hooves: 1 }, who: [R('bismillah', -150)], cx: 150, cw: 1500, v: 1 }]],
  62: [[Prop, { kind: 'face', v: 2 }]],
  63: [[Lane, { ...N, still: true, moon: true, duw: { ...HER, hooves: 1, blade: 'sickle' }, who: [R('scared', -250)], cx: 250, cw: 1500, v: 0 }], [Prop, { kind: 'sickle', at: 'sickle', v: 1 }]],
  64: [[Lane, { ...N, still: true, moon: true, duw: { ...HER, hooves: 1, blade: 1 }, who: [R('bismillah', -250)], cx: 100, cw: 1700, v: 3 }]],
  65: [[Lane, { ...N, still: true, moon: true, duw: { x: 550, hooves: 1, blade: 1, old: 'wax' }, who: [R('bismillah', -250)], cx: 200, cw: 1600, v: 1 }]],
  66: [[Lane, { ...N, still: true, moon: true, duw: { x: 550, hooves: 1, blade: 1, old: 1, gone: 'ash' }, who: [R('scared', -250)], v: 2 }]],
  // 12. the Quran
  67: [[Lane, { ...N, moon: true, who: [R('back', -250)], duw: { x: 550, hooves: 1, blade: 1, old: 1, scream: 0.3 }, v: 0 }]],
  68: [[Lane, { ...N, moon: true, who: [R('back', -250)], duw: { x: 600, old: 1, hooves: 1, blade: 1 }, cx: -250, cw: 1400, v: 1, tags: [{ text: 'The Verse of the Throne', x: 0.3, y: 0.2, w: 'verse' }] }]],
  69: [[Lane, { ...N, moon: true, who: [R('back', -300)], duw: { x: 650, old: 1, hooves: 1, blade: 1 }, v: 2 }]],
  70: [[Lane, { ...N, moon: true, duw: { x: 300, old: 1, hooves: 1, blade: 1, scream: 1 }, cx: 300, cw: 1300, v: 3, stamp: { text: 'SCREAM', w: 'scream', y: 0.72 } }]],
  71: [[Lane, { ...N, moon: true, minaret: true, minx: -500, who: [R('back', 200)], cx: -300, cw: 2400, v: 0, tags: [{ text: 'The call to prayer', x: 0.3, y: 0.18, w: 'call' }] }]],
  72: [[Lane, { ...N, moon: true, who: [R('watch', -400)], duw: { x: 500, old: 1, hooves: 1, gone: 'one' }, v: 1, w: 'one' }]],
  // 13. home
  73: [[Village, { k: 'dawn', door: true, who: [['moza', 'watch', -480], R('walk', 300)], v: 0 }]],
  74: [[Village, { k: 'dawn', door: true, who: [['moza', 'stare', -480]], cx: -480, cw: 1400, v: 1 }]],
  75: [[Village, { k: 'dawn', door: true, who: [['moza', 'stare', -480], R('scared', -120)], cx: -300, cw: 1500, v: 2 }]],
  76: [[Village, { k: 'dawn', door: true, burner: true, bx: -280, who: [['moza', 'give', -480], R('idle', -80)], cx: -300, cw: 1500, v: 3 }], [Prop, { kind: 'burner', at: 'three', v: 0, big: { text: '3 TIMES', w: 'three', y: 0.12 } }]],
  77: [[Village, { k: 'dawn', door: true, who: [['moza', 'warn', -480], R('listen', -100)], cx: -300, cw: 1300, v: 0 }]],
  78: [[Village, { k: 'dawn', door: true, warm: true, who: [['moza', 'hug', -360], R('hug', -160)], cx: -260, cw: 1200, v: 1 }]],
  // 14. the prints
  79: [[Lane, { k: 'morning', who: [R('walk', -600), [2, 'walk', -300], [4, 'walk', 0], [6, 'walk', 300]], v: 0 }]],
  80: [[Lane, { k: 'morning', who: [R('watch', -600), [2, 'watch', -300], [4, 'talk', 0]], v: 1 }]],
  81: [[Lane, { k: 'morning', prints: { t: 'prints', x0: -400 }, who: [R('shock', -800), [2, 'watch', 700]], cy: -200, v: 2 }], [Prop, { kind: 'prints', at: 'line', v: 0 }]],
  82: [[Prop, { kind: 'ground', v: 1, stamp: { text: 'NO TRACKS IN', w: 'track', y: 0.25 } }]],
  83: [[Prop, { kind: 'prints', v: 2, tags: [{ text: 'Water', x: 0.82, y: 0.3, w: 'water' }] }]],
  84: [[Lane, { k: 'morning', prints: { t: 1, x0: -400 }, who: [R('stare', -800), [2, 'stare', -500], [4, 'stare', 600], [6, 'stare', 850]], cy: -260, v: 3 }]],
  // 15. Khalfan
  85: [[Village, { k: 'noon', who: [['khalfan', 'walk', 300], R('talk', -300)], v: 0 }]],
  86: [[Village, { k: 'noon', who: [['khalfan', 'laugh', 200], R('stare', -200)], cx: 0, cw: 1500, v: 1 }]],
  87: [[Village, { k: 'noon', who: [['khalfan', 'tell', 200], R('listen', -200)], cx: 0, cw: 1500, v: 2 }]],
  88: [[Legend, { kind: 'road', v: 1 }]],
  89: [[Legend, { kind: 'man', v: 0 }]],
  90: [[Legend, { kind: 'man', v: 2 }], [Village, { k: 'noon', who: [['khalfan', 'stare', 200], R('stare', -200)], cx: 0, cw: 1500, at: 'never', v: 3 }]],
  // 16. why is it told
  91: [[Fireside, { v: 0 }]],
  92: [[Card, { road: true, v: 1 }]],
  93: [[Card, { mask: true, w: 'soft', v: 2 }]],
  94: [[Village, { k: 'night', who: [], v: 3, tags: [{ text: 'No lights', x: 0.22, y: 0.2, w: 'lights' }, { text: 'No police', x: 0.5, y: 0.2, w: 'police' }, { text: 'No phones', x: 0.78, y: 0.2, w: 'phones' }] }]],
  95: [[Fireside, { who: [['oldwoman', 'tell', -300], ['w2', 'listen', 250]], cw: 1500, v: 1 }]],
  96: [[Fireside, { who: [['oldwoman', 'rules', -300], ['grandson', 'listen', 250]], cw: 1600, v: 2 }]],
  // 17. her sisters
  97: [[Legend, { kind: 'gallery', v: 0 }]],
  98: [[Legend, { kind: 'sea', v: 1, name: { name: 'BU DARYA', sub: 'the sea', w: 'darya' } }]],
  99: [[Legend, { kind: 'house', v: 2, name: { name: 'UMM AL-SIBYAN', sub: 'the old houses', w: 'alsibyan' } }]],
  100: [[Legend, { kind: 'desert', v: 3, name: { name: 'THE GHOULA', sub: 'the desert', w: 'ghoula' } }]],
  101: [[Legend, { kind: 'gallery', v: 1 }]],
  102: [[Card, { mask: true, v: 0 }], [Lane, { ...N, who: [R('walk', 0)], cw: 2600, at: 'alone', v: 2 }]],
  // 18. what remains
  103: [[Village, { k: 'dusk', modern: true, who: [], v: 0 }]],
  104: [[Village, { k: 'night', modern: true, who: [[3, 'walk', -400]], v: 1 }]],
  105: [[Fireside, { who: [['oldwoman', 'tell', -300], ['grandson', 'listen', 250]], v: 2 }]],
  106: [[Card, { smoke: true, v: 3, stamp: { text: 'THE NIGHT IS NOT FOR PEOPLE', w: 'night', y: 0.3, x: 0.5, rot: -5 } }]],
  107: [[Village, { k: 'night', modern: true, who: [[5, 'sniff', 100]], cx: 100, cw: 1500, v: 0 }]],
  108: [[Lane, { ...N, still: true, cw: 2600, v: 1 }]],
  // 19. the grandson
  109: [[Fireside, { who: [['oldrashid', 'tell', -450], ['grandson', 'listen', 300]], v: 0, big: { text: '50 YEARS', sub: 'later', w: 'fifty' } }]],
  110: [[Fireside, { who: [['oldrashid', 'listen', -450], ['grandson', 'laugh', 300]], cw: 1500, v: 1 }]],
  111: [[Fireside, { who: [['oldrashid', 'stare', -450], ['grandson', 'idle', 300]], cx: -300, cw: 1300, v: 2 }]],
  112: [[Room, { who: [['moza', 'stare', -200], R('idle', 300)], cx: -150, v: 3 }]],
  113: [[Fireside, { who: [['oldrashid', 'warn', -450], ['grandson', 'listen', 300]], cw: 1500, v: 0 }]],
  114: [[Fireside, { who: [['oldrashid', 'watch', -450], ['grandson', 'scared', 300]], smoke: true, w: 'far', cw: 2300, cx: 400, v: 1 }]],
  // 20. the end
  115: [[Card, { q: true, v: 0 }]],
  116: [[Lane, { ...N, cw: 2400, v: 1 }]],
  117: [[Village, { k: 'dusk', who: [['w1', 'tell', -300], ['grandson', 'listen', 200]], v: 2 }]],
  118: [[Lane, { ...N, still: 'stops', cw: 2600, v: 3 }]],
  119: [[Lane, { ...N, still: true, smoke: SM, down: true, cw: 2000, v: 0 }]],
  120: [[Prop, { kind: 'ground', w: 'look', v: 2, big: { text: 'LOOK DOWN', w: 'look', y: 0.12 } }]],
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
  <AbsoluteFill style={{ background: '#100C1E' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
