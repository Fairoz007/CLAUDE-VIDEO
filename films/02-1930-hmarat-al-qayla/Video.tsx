// Hmarat al-Qayla: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in qaykit.tsx (+ duwkit, darakit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Lane, Legend, MapS, Modern, O, Prop, Room, Shore, Title, WellS, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const M = (a: string, x = 100, y?: number) => ['maryam', a, x, y];
const J = (a: string, x = 420, y?: number) => ['jassim', a, x, y];
const SH = (a: string, x = 720, y?: number) => ['sheikha', a, x, y];
const SLEEP = [J('lie', 420, 30), SH('lie', 760, 30)];
const HM = { x: 450, haze: 1 };
const TAP = (w = 'tap') => ({ stamp: { text: 'TAP TAP TAP', w, y: 0.22, x: 0.72 } });
const R3 = [{ text: "1. Don't look through the crack", x: 0.3, y: 0.14 }, { text: '2. Say the name of God first', x: 0.3, y: 0.24 }, { text: "3. Don't open for water", x: 0.3, y: 0.34 }];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Lane, { hm: { x: 1200, haze: 0.8, walk: -3 }, cw: 2300, v: 0, ...TAP('hooves') }], [Room, { who: [M('awake', 100, 30), ...SLEEP], at: 'asleep', v: 2 }]],
  2: [[Room, { door: { knock: 'knocked', shadow: 'stopped', shadowStay: true }, who: [M('scared', 80), ...SLEEP], cx: -250, v: 1, stamp: { text: 'KNOCK KNOCK KNOCK', w: 'three', y: 0.2, x: 0.62 } }]],
  3: [[Prop, { kind: 'crack', stay: true, w: 'soft', v: 0 }], [Room, { door: { shadow: true, shadowStay: true }, who: [M('listen', 80), ...SLEEP], at: 'drink', v: 3 }]],
  4: [[Lane, { cw: 2500, v: 1, tags: [{ text: 'Not a man', x: 0.3, y: 0.2, w: 'man' }, { text: 'Not a woman', x: 0.7, y: 0.2, w: 'woman' }] }]],
  5: [[Legend, { kind: 'mothers', v: 0 }]],
  6: [[Title, {}], [Lane, { who: [M('idle', -300), J('laugh', 0)], at: 'summer', cw: 1800, v: 2 }]],
  // 2. who is she
  7: [[MapS, { pins: ['doha', 'kuwait', 'dubai', 'bahrain'], tags: [{ text: 'Qatar', x: 0.45, y: 0.6, w: 'qatar' }, { text: 'Kuwait', x: 0.3, y: 0.2, w: 'kuwait' }, { text: 'Emirates', x: 0.68, y: 0.55, w: 'emirates' }, { text: 'Bahrain', x: 0.38, y: 0.4, w: 'bahrain' }] }]],
  8: [[Prop, { kind: 'sun', v: 0, big: { text: 'QAYLA', sub: 'high noon', w: 'qayla', y: 0.62 } }], [Room, { who: SLEEP, at: 'sleep', v: 1 }]],
  9: [[Legend, { kind: 'creature', w: 'donkey', v: 0, tags: [{ text: 'Half woman', x: 0.28, y: 0.25, w: 'woman' }, { text: 'Half donkey', x: 0.72, y: 0.25, w: 'donkey' }] }]],
  10: [[Lane, { hm: { x: -900, walk: 3, haze: 0.6 }, v: 1 }], [Room, { who: SLEEP, at: 'roams', v: 3 }]],
  11: [[Legend, { kind: 'knock', v: 2 }]],
  12: [[Legend, { kind: 'dogs', v: 3 }], [Legend, { kind: 'climb', at: 'climb', v: 1 }]],
  // 3. a village on the sea
  13: [[Shore, { big: { text: '70 YEARS', sub: 'ago', w: 'seventy' }, tags: [{ text: 'Near Al Khor, Qatar', x: 0.3, y: 0.3, w: 'khor' }], v: 0 }]],
  14: [[Shore, { well: true, cx: 500, cw: 2000, v: 1, tags: [{ text: 'The old well', x: 0.72, y: 0.3, w: 'well' }] }]],
  15: [[Shore, { dhow: true, v: 2, tags: [{ text: 'Pearling season', x: 0.6, y: 0.25, w: 'pearl' }] }]],
  16: [[Shore, { dhow: true, who: [['father', 'wave', -300]], v: 3, name: { name: 'THE FATHER', sub: 'a pearling captain', w: 'captain' } }]],
  17: [[Room, { who: [SH('talk', -100, 60), M('listen', 320), J('laugh', 560)], v: 0, name: { name: 'SHEIKHA', sub: 'their mother', w: 'sheikha' } }], [Room, { who: [SH('talk', -100, 60), M('listen', 320), J('laugh', 560)], at: 'nineyearold', cx: 400, cw: 1300, v: 1, name: { name: 'MARYAM', sub: '9, and Jassim, 6', w: 'nineyearold' } }]],
  18: [[Shore, { who: [SH('sweep', -200), ['m2', 'walk', 500]], jar: true, v: 3 }], [Room, { who: [SH('lie', 500, 30)], at: 'asleep', v: 2 }]],
  // 4. the heat
  19: [[Prop, { kind: 'sun', v: 1 }]],
  20: [[Lane, { v: 0, big: { count: [30, 50], suffix: '°C', sub: 'nearly', w: 'fifty' } }]],
  21: [[Lane, { cw: 1700, v: 2, tags: [{ text: 'Empty lanes', x: 0.3, y: 0.25, w: 'lanes' }] }], [Shore, { at: 'sea', v: 1 }]],
  22: [[Legend, { kind: 'mothers', v: 1, stamp: { text: 'NOON IS NOT FOR CHILDREN', w: 'noon', y: 0.2, x: 0.6, rot: -5 } }]],
  23: [[Room, { who: [SH('warn', -150), M('listen', 250), J('idle', 470)], v: 1 }]],
  24: [[Room, { who: [SH('rules', -150), M('listen', 250), J('listen', 470)], v: 2, stamp: { text: "DON'T OPEN THE DOOR", w: 'open', y: 0.2, x: 0.62 } }]],
  // 5. the warning
  25: [[Room, { who: [SH('lock', -330), M('sit', 300), J('idle', 520)], cx: -250, v: 0, tags: [{ text: 'The wooden bar', x: 0.28, y: 0.3, w: 'beam' }] }]],
  26: [[Prop, { kind: 'crack', w: 'hooves', hoof: true, v: 1, tags: [R3[0]] }]],
  27: [[Room, { who: [SH('rules', -150), M('listen', 250), J('listen', 470)], v: 2, tags: [{ ...R3[0] }, { ...R3[1], w: 'god' }] }]],
  28: [[Room, { who: [SH('rules', -150), M('listen', 250), J('listen', 470)], v: 3, tags: [{ ...R3[0] }, { ...R3[1] }, { ...R3[2], w: 'water' }] }]],
  29: [[Room, { who: [SH('lie', 600, 30), M('sit', -100), J('idle', 200)], v: 0 }]],
  30: [[Room, { who: [M('count', -100), J('lie', 300, 30), SH('lie', 680, 30)], cx: -150, cw: 1400, v: 1 }]],
  // 6. Jassim doesn't believe it
  31: [[Room, { who: [J('mock', 250), M('stare', -100)], cx: 100, cw: 1400, v: 2 }]],
  32: [[Room, { who: [J('laugh', 250), M('listen', -100)], cx: 100, cw: 1400, v: 3, stamp: { text: 'A LIE?', w: 'lie', y: 0.22 } }]],
  33: [[Shore, { who: [J('wave', 0)], dhow: true, v: 0 }]],
  34: [[Shore, { well: true, cx: 800, cw: 1500, v: 2, tags: [{ text: 'The old well', x: 0.6, y: 0.25, w: 'well' }] }]],
  35: [[Room, { who: [J('tell', 250), M('listen', -100)], cx: 100, cw: 1400, v: 1 }]],
  36: [[Room, { who: [M('grip', -50), J('stare', 220)], cx: 100, cw: 1300, v: 0, stamp: { text: "SHE'LL TAKE YOU", w: 'take', y: 0.22 } }]],
  // 7. the first knock
  37: [[Room, { who: [M('awake', 100, 30), ...SLEEP], v: 0 }]],
  38: [[Room, { who: [M('awake', 100, 30), ...SLEEP], cx: 400, cw: 1300, v: 1 }], [Prop, { kind: 'fly', at: 'fly', v: 2 }]],
  39: [[Lane, { hm: { x: 1500, walk: -3, haze: 0.7 }, v: 0, ...TAP('tap') }]],
  40: [[Lane, { doors: true, hm: { x: 1300, walk: -4, haze: 0.4 }, v: 1 }]],
  41: [[Lane, { doors: true, hm: { x: 880, haze: 0.3 }, cx: 600, cw: 1600, v: 2 }], [Room, { door: { shadow: 'silent', shadowStay: true }, who: [M('awake', 100, 30), ...SLEEP], at: 'silent', v: 3 }]],
  42: [[Room, { door: { knock: 'knocks', shadow: true, shadowStay: true }, who: [M('scared', 80), ...SLEEP], cx: -300, cw: 1500, v: 0, stamp: { text: 'KNOCK KNOCK KNOCK', w: 'three', y: 0.2, x: 0.62 } }]],
  // 8. the voice
  43: [[Room, { door: { shadow: true, shadowStay: true }, who: [M('listen', 80), ...SLEEP], cx: -300, cw: 1500, v: 2 }]],
  44: [[Shore, { who: [['ummsalem', 'wave', 0]], v: 3, name: { name: 'UMM SALEM', sub: 'the neighbour', w: 'umm' } }]],
  45: [[Prop, { kind: 'crack', stay: true, w: 'thirsty', v: 2 }], [Room, { door: { shadow: true, shadowStay: true }, who: [M('scared', 80), ...SLEEP], at: 'drink', v: 1 }]],
  46: [[Shore, { k: 'morning', who: [['ummsalem', 'walk', -300]], v: 0, tags: [{ text: 'A week ago', x: 0.3, y: 0.25, w: 'week' }] }]],
  47: [[Prop, { kind: 'crack', hoof: true, stay: true, w: 'shadow', v: 0 }]],
  48: [[Room, { door: { shadow: true, shadowStay: true }, who: [M('hush', 150, 60), ...SLEEP], cx: 200, cw: 1400, v: 1 }]],
  // 9. pounding
  49: [[Room, { door: { pound: 'pounding', shadow: true, shadowStay: true }, who: [M('scared', 100), ...SLEEP], v: 2 }]],
  50: [[Room, { door: { pound: 'called', shadow: true, shadowStay: true }, who: [M('scared', 100), ...SLEEP], cx: -300, cw: 1400, v: 3 }]],
  51: [[Lane, { hm: { x: -300, walk: 4, haze: 0.3 }, cx: 0, cw: 1800, v: 1 }], [Room, { winShadow: 'window', who: [M('scared', 100), ...SLEEP], at: 'window', v: 0 }]],
  52: [[Room, { dust: 'fell', who: [M('scared', 100), ...SLEEP], cy: -560, v: 1 }]],
  53: [[Lane, { cw: 2600, v: 3 }]],
  54: [[Room, { light: 'dusk', who: [SH('talk', -100), M('stare', 300)], v: 2 }]],
  // 10. the second day
  55: [[Room, { who: [M('count', -100), J('lie', 300, 30), SH('lie', 680, 30)], cx: -100, cw: 1400, v: 0 }]],
  56: [[Room, { who: [M('drowsy', -100), J('lie', 300, 30), SH('lie', 680, 30)], cx: -100, cw: 1300, v: 2 }]],
  57: [[Room, { door: { bar: 0, open: 0.15 }, blade: 'light', who: [M('awake', -100, 30), SH('lie', 680, 30)], v: 1 }]],
  58: [[Room, { door: { bar: 0, open: 0.15 }, blade: true, cx: -400, cw: 1300, v: 3 }]],
  59: [[Room, { door: { bar: 0, open: 0.15 }, blade: true, who: [SH('lie', 680, 30)], cx: 300, cw: 1300, v: 0, stamp: { text: 'EMPTY', w: 'empty', y: 0.22 } }]],
  60: [[Room, { door: { bar: 0, open: 0.15 }, blade: true, who: [M('shock', 150), SH('lie', 680, 30)], v: 2 }]],
  // 11. the prints
  61: [[Lane, { doors: true, who: [M('scared', -560)], v: 0 }]],
  62: [[Prop, { kind: 'tracks', feetOnly: true, v: 1 }]],
  63: [[Prop, { kind: 'tracks', w: 'other', v: 2 }]],
  64: [[Lane, { doors: true, tracks: { x0: -560, t: 'began' }, cx: 200, cw: 1700, v: 3 }]],
  65: [[Lane, { tracks: { x0: -1000, t: 1, n: 12 }, cx: 300, cw: 2600, v: 1, tags: [{ text: 'To the old well', x: 0.7, y: 0.25, w: 'well' }] }]],
  66: [[Room, { door: { bar: 0, open: 0.4 }, blade: true, who: [M('look', -200), SH('lie', 680, 30)], v: 0 }]],
  // 12. the empty noon
  67: [[Lane, { who: [M('run', -700)], v: 1 }]],
  68: [[Lane, { who: [M('run', -400)], cw: 1700, v: 2, tags: [{ text: 'No shade', x: 0.3, y: 0.25, w: 'shade' }] }]],
  69: [[Lane, { doors: true, who: [M('run', -400)], v: 0 }]],
  70: [[Lane, { cw: 1600, v: 3 }]],
  71: [[Lane, { who: [M('stare', -500)], hm: { x: 1000, haze: 1, o: 0.7 }, v: 1, ...TAP('ahead') }]],
  72: [[Lane, { who: [M('run', -600)], hm: { x: 1300, walk: 3, haze: 1, o: 0.6 }, v: 2, ...TAP('tap') }]],
  // 13. the mirage
  73: [[WellS, { jassim: 'rim', who: [M('stare', -1000)], cw: 2600, v: 0 }]],
  74: [[WellS, { jassim: 'rim', cw: 1500, v: 1 }]],
  75: [[WellS, { jassim: 'rim', hm: { ...HM, gone: false }, v: 2 }]],
  76: [[WellS, { jassim: 'rim', hm: HM, cx: 300, cw: 1300, v: 3 }]],
  77: [[WellS, { jassim: 'rim', hm: { ...HM, haze: 0.5 }, cx: 450, cy: -40, cw: 900, v: 0 }]],
  78: [[WellS, { jassim: 'sway', hm: HM, cw: 1500, v: 1 }]],
  // 14. the old well
  79: [[Prop, { kind: 'mouth', drop: true, w: 'dried', v: 0 }]],
  80: [[Shore, { well: true, who: [['m1', 'warn', -200], [2, 'listen', 200]], v: 2 }]],
  81: [[WellS, { jassim: 'sway', who: [M('shout', -900)], hm: HM, cx: -300, v: 1 }]],
  82: [[WellS, { jassim: 'sway', who: [M('shout', -900)], hm: { ...HM, haze: 0.7, stomp: 'struck' }, cx: 200, cw: 1600, v: 2 }], [Prop, { kind: 'hoof', at: 'hoof', w: 'hoof', v: 0 }]],
  83: [[WellS, { jassim: 'fall', fall: 'fell', hm: { ...HM, haze: 0.8 }, cw: 1700, v: 3 }]],
  84: [[WellS, { jassim: 'down', who: [M('run', -1000)], hm: { ...HM, o: 0.6 }, v: 0 }]],
  // 15. the name
  85: [[WellS, { jassim: 'down', who: [M('bismillah', -180)], cx: -300, cw: 1300, v: 1 }]],
  86: [[WellS, { jassim: 'down', who: [M('look', -180)], hm: { ...HM, gone: 'thing' }, cx: 100, cw: 1700, v: 2 }]],
  87: [[WellS, { jassim: 'down', who: [M('stare', -180)], cw: 2200, v: 3 }]],
  88: [[WellS, { jassim: 'down', who: [M('listen', -180)], tracks: 'going', v: 0, ...TAP('tap') }]],
  89: [[WellS, { jassim: false, tracks: true, cx: 1100, cw: 1500, v: 1 }]],
  90: [[Lane, { who: [M('carry', -400)], v: 2 }]],
  // 16. the mother
  91: [[Room, { door: { bar: 0, open: 'pushed' }, who: [M('carry', -300), SH('lie', 680, 30)], v: 1 }]],
  92: [[Room, { door: { bar: 0, open: 1 }, who: [SH('shock', 300), M('scared', -150), J('lie', 560, 30)], v: 0 }]],
  93: [[Room, { who: [SH('grieve', 280), J('sick', 560, 30), M('scared', -150)], v: 2 }]],
  94: [[Prop, { kind: 'jar', v: 1 }], [Room, { who: [SH('cool', 250), J('sick', 560, 30)], cloth: true, clothx: 560, at: 'drop', cx: 300, cw: 1300, v: 3 }]],
  95: [[Room, { light: 'dusk', who: [SH('tender', 250), J('sick', 560, 30), M('sit', -150)], cloth: true, clothx: 560, v: 2 }]],
  96: [[Room, { light: 'dusk', who: [SH('tender', 250), J('awake', 560, 30), M('sit', -150)], cx: 300, cw: 1300, v: 0 }]],
  // 17. what Jassim said
  97: [[Room, { light: 'night', who: [M('talk', -100), J('weak', 350)], v: 0 }]],
  98: [[Lane, { hm: { x: 900, haze: 0.5, o: 0.5 }, who: [J('walkr', -600)], v: 1, stamp: { text: 'COME', w: 'come', y: 0.22 } }]],
  99: [[Lane, { tracks: { x0: -900, t: 'walked' }, who: [J('walkr', -700)], v: 2 }]],
  100: [[WellS, { jassim: 'sway', cw: 1400, v: 3 }]],
  101: [[WellS, { jassim: 'sway', hm: { ...HM, haze: 0.6, stomp: 'struck' }, cw: 1600, v: 0 }]],
  102: [[Room, { light: 'night', who: [M('stare', -100), J('lie', 350, 30)], v: 1 }], [Card, { q: true, at: 'take', v: 2 }]],
  // 18. why is it told
  103: [[Prop, { kind: 'books', v: 0 }]],
  104: [[Shore, { v: 1, tags: [{ text: 'No electricity', x: 0.3, y: 0.22, w: 'electricity' }, { text: 'No air conditioning', x: 0.7, y: 0.22, w: 'air' }] }]],
  105: [[Room, { door: { bar: 0, open: 0.2 }, blade: true, who: [SH('lie', 600, 30), J('stare', -100)], v: 2 }]],
  106: [[Legend, { kind: 'mothers', v: 2 }]],
  107: [[Legend, { kind: 'play', v: 3, tags: [{ text: 'Humarat al-Qaylah, the game', x: 0.5, y: 0.2, w: 'game' }] }]],
  108: [[Shore, { who: [['oldman', 'tell', 0]], cw: 1700, v: 0 }]],
  // 19. seventy years later
  109: [[Modern, { who: [['oldmaryam', 'idle', -400], ['kid1', 'laugh', 300], ['kid2', 'laugh', 520]], v: 0, name: { name: 'MARYAM', sub: 'decades later', w: 'grandchildren' } }]],
  110: [[Modern, { v: 1, tags: [{ text: 'Air conditioning', x: 0.7, y: 0.25, w: 'air' }, { text: 'Door cameras', x: 0.62, y: 0.38, w: 'cameras' }] }]],
  111: [[Modern, { who: [['oldmaryam', 'lock', -200]], cx: -100, cw: 1500, v: 2 }]],
  112: [[Modern, { who: [['oldmaryam', 'warn', -300], ['kid1', 'laugh', 200], ['kid2', 'laugh', 420]], v: 3 }]],
  113: [[Modern, { who: [['oldjassim', 'idle', 760]], cx: 400, cw: 1700, v: 0, name: { name: 'JASSIM', sub: 'an old man now', w: 'jassim' } }]],
  114: [[Shore, { well: true, who: [['oldjassim', 'stare', -200]], v: 1 }]],
  // 20. the end
  115: [[Modern, { v: 0, stamp: { text: 'KNOCK KNOCK KNOCK', w: 'three', y: 0.2 } }]],
  116: [[Prop, { kind: 'screen', v: 1 }]],
  117: [[Modern, { open: 'opened', who: [['oldmaryam', 'stare', -40]], cx: 0, cw: 1500, v: 2 }]],
  118: [[Prop, { kind: 'step', w: 'saw', v: 0 }]],
  119: [[Card, { q: true, hm: { x: 650 }, v: 1 }]],
  120: [[Modern, { cw: 2600, v: 3 }], [Card, { bg: '#100808', at: 'god', v: 0 }]],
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
  <AbsoluteFill style={{ background: '#2A1610' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
