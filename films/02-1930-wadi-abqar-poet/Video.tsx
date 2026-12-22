// Wadi Abqar: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. An empty list keeps the shot before it running (very short sentences).
// Shot templates are in shots.tsx, the cast and sets in abkit.tsx (+ mughkit, bahlakit, dukit, duwkit, silkit, qkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, DesertS, Grove, Lane, Legend, Majlis, MapS, Modern, O, Prop, RoomS, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const HA = (a: string, x = 0, y?: number) => ['hamad', a, x, y];
const MA = (a: string, x = -300, y?: number) => ['maryam', a, x, y];
const SU = (a: string, x = 300, y?: number) => ['sultan', a, x, y];
const OH = (a: string, x = -300, y?: number) => ['oldhamad', a, x, y];
const NIGHT = { k: 'night', ridge: { x: 500, y: -380, w: 1300 } };
const V = (o: any = {}) => ({ x: 0, s: 0.8, lean: 0.3, ...o });
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Prop, { kind: 'genius', w: 'genius', v: 0 }], [Legend, { kind: 'valley', at: 'valley', v: 1 }]],
  2: [[Legend, { kind: 'sleeper', v: 2, tags: [{ text: 'WADI ABQAR', x: 0.3, y: 0.16, w: 'wadi' }, { text: 'A companion for every poet', x: 0.66, y: 0.26, w: 'companion' }] }]],
  3: [[Lane, { k: 'dawn', riders: [['hamad', -700, 1]], houses: [{ x: -1100 }, { x: 1200 }], v: 0, big: { text: '1947', sub: 'Ibri, Oman', w: 'nineteen', x: 0.78, y: 0.1 } }]],
  4: [[Majlis, { k: 'night', speaker: ['hamad', 'recite', 0], camel: 1100, cheer: 'greatest', verse: { x: 0, y: -900, at: 'came' }, v: 1, stamp: { text: 'THE GREATEST', w: 'greatest', x: 0.74, y: 0.2 } }]],
  5: [[DesertS, { ...NIGHT, fire: -500, who: [HA('sit', -150)], voice: V({ speak: 1 }), verse: { x: -100, y: -820, s: 0.5 }, memories: { x: -300, y: -380, at: 'something' }, v: 2 }]],
  6: [[Title, {}]],
  // 2. what is Wadi Abqar
  7: [[Prop, { kind: 'book', w: 'tales', v: 0 }], [MapS, { pins: ['najd'], hi: 'najd', at: 'najd', mcx: -150, mcy: 250, mw: 2600, v: 1, tags: [{ text: 'ABQAR, in Najd (they say)', x: 0.32, y: 0.18, w: 'najd' }] }]],
  8: [[Legend, { kind: 'traveller', v: 2, tags: [{ text: 'A land of the jinn', x: 0.5, y: 0.14, w: 'jinn' }] }]],
  9: [[Legend, { kind: 'sleeper', v: 1, w: 'visited' }]],
  10: [[Legend, { kind: 'wonder', v: 3, stamp: { text: 'ABQARI', w: 'abqari', x: 0.7, y: 0.2 } }]],
  11: [[Modern, { kind: 'class', v: 0, w: 'clever', tags: [{ text: 'GENIUS = ABQARI', x: 0.72, y: 0.16, w: 'gifted' }] }]],
  12: [[Legend, { kind: 'poets', v: 2 }]],
  // 3. the poet's companion
  13: [[Legend, { kind: 'poets', v: 0, tags: [{ text: 'Before Islam', x: 0.5, y: 0.14, w: 'islam' }] }]],
  14: [[Legend, { kind: 'poets', v: 1, name: { name: 'LAFIZ BIN LAHIZ', sub: "companion of Imru' al-Qais", w: 'lafiz' } }]],
  15: [[Legend, { kind: 'poets', v: 3, tags: [{ text: 'HADHIR: al-Nabigha', x: 0.5, y: 0.14, w: 'hadhir' }, { text: "MIS'HAL: al-A'sha", x: 0.78, y: 0.26, w: 'mishal' }] }]],
  16: [[Prop, { kind: 'book', v: 2, name: { name: "JAMHARAT ASH'AR AL-ARAB", sub: 'Abu Zayd al-Qurashi', w: 'jamhara' } }]],
  17: [[Legend, { kind: 'storyteller', v: 0, stamp: { text: 'A LEGEND', w: 'legends', x: 0.7, y: 0.2 } }]],
  18: [[Card, { q: true, v: 1 }]],
  // 4. al-A'sha and the host
  19: [[Legend, { kind: 'lost', v: 0, name: { name: "AL-A'SHA", sub: 'poet of old Arabia', w: 'alasha' } }]],
  20: [[Legend, { kind: 'lost', v: 2, stamp: { text: 'LOST', w: 'lost', x: 0.7, y: 0.2 } }], [MapS, { pins: ['najd', 'hadramawt'], hi: 'hadramawt', at: 'hadramawt', mcx: -150, mcy: 450, mw: 2800, v: 0, tags: [{ text: 'Road to HADRAMAWT', x: 0.3, y: 0.18, w: 'hadramawt' }] }]],
  21: [[Legend, { kind: 'tent', v: 1, w: 'tent' }]],
  22: [[Legend, { kind: 'host', v: 0, w: 'recited' }]],
  23: [[Legend, { kind: 'asha', v: 2, w: 'amazed' }]],
  24: [[Legend, { kind: 'host', v: 3, w: 'mishal', name: { name: "MIS'HAL", sub: 'the companion', w: 'mishal' } }]],
  // 5. Ibri, 1947
  25: [[MapS, { pins: ['ibri'], at: 'ibri', mcx: 480, mcy: 230, mw: 1500, v: 0, name: { name: 'IBRI', sub: 'al-Dhahirah, Oman', w: 'ibri' } }]],
  26: [[Lane, { k: 'day', houses: [{ x: -1000 }, { x: 1000 }], who: [['m2', 'walk', -300], ['w1', 'walkl', 400]], v: 1, big: { text: '1947', sub: 'Ibri', w: 'nineteen', x: 0.24, y: 0.1 } }]],
  27: [[Majlis, { k: 'night', v: 2, tags: [{ text: 'Thursday night', x: 0.3, y: 0.14, w: 'thursday' }] }]],
  28: [[Majlis, { k: 'night', speaker: ['m4', 'recite', -100], cheer: 'honoured', verse: { x: -100, y: -900 }, who: [[2, 'clap', 1150, 150], [3, 'clap', 1350, 160]], v: 0 }]],
  29: [[Majlis, { k: 'night', crowd: 6, who: [HA('listen', 1350)], cx: 900, cw: 1900, v: 1, name: { name: 'HAMAD', sub: 'nineteen', w: 'hamad' } }]],
  30: [[Lane, { k: 'dusk', who: [HA('walk', -200)], v: 3, stamp: { text: 'FICTION', w: 'fiction', x: 0.3, y: 0.22 }, tags: [{ text: 'built on a real legend', x: 0.68, y: 0.14, w: 'legend' }] }]],
  // 6. half a poet
  31: [[RoomS, { k: 'night', who: [HA('write', 100)], book: { x: 330 }, v: 0, cw: 1500 }]],
  32: [[Prop, { kind: 'half', v: 1, w: 'halfway', tags: [{ text: 'HALF A VERSE', x: 0.5, y: 0.16, w: 'halfway' }] }]],
  33: [[Majlis, { k: 'night', crowd: 5, who: [SU('dismiss', 200), HA('look', -350)], cx: 0, cw: 1700, v: 2, name: { name: 'SULTAN', sub: 'his rival', w: 'sultan' }, stamp: { text: 'HALF A POET', w: 'half', x: 0.72, y: 0.22 } }]],
  34: [[RoomS, { k: 'night', who: [MA('weave', -350), HA('listen', 350)], mat: { x: -150 }, v: 1, name: { name: 'GRANDMOTHER MARYAM', sub: 'she raised him', w: 'maryam' } }]],
  35: [[RoomS, { k: 'night', who: [MA('tell', -250)], mat: { x: -50 }, cx: -200, cw: 1300, v: 2 }]],
  36: [[RoomS, { k: 'night', lamp: 0.7, who: [MA('warn', -250), HA('listen', 300)], v: 3, stamp: { text: 'IT TAKES BACK', w: 'takes', x: 0.7, y: 0.22 } }]],
  // 7. the contest
  37: [[Lane, { k: 'day', who: [['sheikh', 'tell', 0], ['m1', 'listen', -550], ['w2', 'listen', -320], ['m3', 'listen', 520]], v: 0, stamp: { text: 'A CONTEST', w: 'contest', x: 0.72, y: 0.22 } }]],
  38: [[Prop, { kind: 'prize', v: 1, tags: [{ text: 'THE PRIZE: A CAMEL', x: 0.5, y: 0.16, w: 'camel' }] }]],
  39: [[Lane, { k: 'day', stalls: true, who: [SU('recite', 0), ['m3', 'nod', -500], ['w2', 'nod', 500]], v: 2 }]],
  40: [[RoomS, { k: 'night', who: [HA('write', 100)], book: { x: 330 }, crumpled: true, v: 3 }], [Prop, { kind: 'paper', at: 'nothing', v: 0 }]],
  41: [[RoomS, { k: 'night', who: [HA('stare', 0)], crumpled: true, v: 1, tags: [{ text: 'NIGHT TEN', x: 0.3, y: 0.16, w: 'tenth' }] }]],
  42: [[Lane, { k: 'dawn', who: [HA('look', 200)], caravan: 1, cvx: -500, v: 2, tags: [{ text: 'Like the old poets', x: 0.66, y: 0.16, w: 'poets' }] }]],
  // 8. between two dunes
  43: [[DesertS, { k: 'day', rider: { x0: -900, x1: 700 }, v: 0, tags: [{ text: 'West, into the sands', x: 0.5, y: 0.14, w: 'west' }] }]],
  44: [[DesertS, { k: 'dusk', ridge: { x: 400, y: -380, w: 1300 }, camels: 1, camx: 900, who: [HA('walk', -400)], v: 1 }]],
  45: [[DesertS, { k: 'night', ridge: { x: 500, y: -380, w: 1300 }, fire: -500, who: [HA('gaze', -150)], v: 2 }]],
  46: [[DesertS, { ...NIGHT, fire: -500, who: [HA('recite', -150)], verse: { x: -150, y: -820, s: 0.55, half: true, gold: false }, v: 3 }]],
  47: [],
  48: [[DesertS, { ...NIGHT, fire: -500, who: [HA('listen', -150)], v: 0 }]],
  // 9. the voice
  49: [[DesertS, { ...NIGHT, fire: -500, who: [HA('sit', -150)], voice: V({ at: 'voice' }), v: 1, tags: [{ text: 'MIDNIGHT', x: 0.3, y: 0.16, w: 'midnight' }] }]],
  50: [[DesertS, { ...NIGHT, fire: -500, who: [HA('stare', -150)], voice: V({ speak: 1, lean: 0.5 }), verse: { x: -100, y: -820, s: 0.55, at: 'finished' }, v: 2 }]],
  51: [[Prop, { kind: 'face', act: 'freeze', v: 0, w: 'froze' }]],
  52: [[DesertS, { ...NIGHT, fire: -500, who: [HA('whisper', -150)], voice: V({ lean: 0.6 }), cx: 200, cw: 2000, v: 3 }]],
  53: [[DesertS, { ...NIGHT, fire: -500, who: [HA('stare', -300)], voice: V({ speak: 1, lean: 0.8 }), cx: 300, cw: 1800, v: 1, name: { name: 'SAMIR', sub: 'the voice of the valley', w: 'samir' } }]],
  54: [[Card, { voice: { x: 500 }, v: 2, stamp: { text: 'I WILL ANSWER', w: 'answer', x: 0.3, y: 0.24 } }]],
  // 10. the price
  55: [[DesertS, { ...NIGHT, fire: -500, who: [HA('ask', -150)], voice: V({ lean: 0.4 }), v: 0 }]],
  56: [[DesertS, { ...NIGHT, fire: -500, who: [HA('listen', -150)], voice: V({ speak: 1, lean: 0.6 }), v: 2, stamp: { text: 'SOMETHING SMALL', w: 'small', x: 0.3, y: 0.22 } }]],
  57: [[Prop, { kind: 'face', act: 'nod', warm: true, v: 1, w: 'hungry' }]],
  58: [[Prop, { kind: 'counter', v: 3, stamp: { text: '12 VERSES', w: 'twelve', x: 0.72, y: 0.22 } }]],
  59: [[DesertS, { k: 'dawn', ridge: { x: 500, y: -380, w: 1300 }, prints: { x0: -1300, y0: 150, n: 12, dx: 170 }, v: 0, tags: [{ text: 'Only his own footprints', x: 0.5, y: 0.14, w: 'own' }] }]],
  60: [[DesertS, { k: 'day', rider: { x0: 700, x1: -800 }, verse: { x: 0, y: -900, s: 0.4 }, v: 1, tags: [{ text: 'Back to IBRI', x: 0.5, y: 0.14, w: 'ibri' }] }]],
  // 11. contest night
  61: [[Majlis, { k: 'night', crowd: 10, v: 0, tags: [{ text: 'CONTEST NIGHT', x: 0.3, y: 0.14, w: 'contest' }] }]],
  62: [[Majlis, { k: 'night', speaker: ['sultan', 'recite', 0], v: 1 }]],
  63: [[Majlis, { k: 'night', speaker: ['hamad', 'recite', 0], verse: { x: 0, y: -900, at: 'recited' }, v: 2 }]],
  64: [[Majlis, { k: 'night', speaker: ['hamad', 'smile', 0], cheer: 'cried', v: 3, stamp: { text: 'ALLAH! ALLAH!', w: 'allah', x: 0.74, y: 0.2 } }]],
  65: [[Majlis, { k: 'night', crowd: 4, who: [['sheikh', 'offer', -300], HA('smile', 250)], camel: 900, cw: 1900, v: 0 }], [Lane, { k: 'night', who: [[2, 'run', -400], [3, 'run', -100], [4, 'run', 200]], at: 'children', v: 1 }]],
  66: [[Majlis, { k: 'night', crowd: 0, lanterns: [-500], who: [SU('warn', -250), HA('stare', 250)], cw: 1500, v: 2 }]],
  // 12. the genius
  67: [[Prop, { kind: 'face', act: 'smile', warm: true, v: 0, w: 'victory' }]],
  68: [[MapS, { pins: ['ibri', 'nizwa', 'bahla', 'buraimi'], routes: [['ibri', 'nizwa'], ['ibri', 'bahla'], ['ibri', 'buraimi']], w: 'nizwa', mcx: 520, mcy: 200, mw: 1500, v: 1 }]],
  69: [[DesertS, { k: 'night', rider: { x0: -900, x1: 400 }, v: 2 }], [DesertS, { ...NIGHT, fire: -500, who: [HA('write', -150)], voice: V({ speak: 1 }), verse: { x: -100, y: -820, s: 0.5 }, at: 'new', v: 3 }]],
  70: [[Majlis, { k: 'night', speaker: ['hamad', 'smile', 0], cheer: 'stood', v: 0, name: { name: 'THE GENIUS', sub: 'they called him', w: 'genius' } }]],
  71: [[RoomS, { k: 'night', who: [MA('stare', -200)], cx: -200, cw: 1300, v: 1 }]],
  72: [[RoomS, { k: 'night', who: [MA('warn', -300), HA('away', 300)], v: 2, tags: [{ text: 'You no longer listen', x: 0.5, y: 0.14, w: 'listen' }] }]],
  // 13. the first thing lost
  73: [[RoomS, { k: 'day', who: [MA('ask', -350), HA('sit', 300)], cradle: { x: -50 }, v: 0, tags: [{ text: 'The lullaby', x: 0.5, y: 0.14, w: 'lullaby' }] }]],
  74: [[Prop, { kind: 'face', act: 'blank', v: 1, w: 'nothing' }]],
  75: [[Prop, { kind: 'cradle', v: 2, w: 'word' }]],
  76: [[RoomS, { k: 'day', who: [HA('shrug', 300), MA('stare', -300)], v: 3 }]],
  77: [[Grove, { k: 'day', who: [['friend', 'talk', -350, undefined, 0.55], ['boy', 'smile', -100]], v: 0, stamp: { text: 'WHAT WAS HIS NAME?', w: 'name', x: 0.68, y: 0.2 } }]],
  78: [[Lane, { k: 'day', stalls: true, who: [HA('look', 0), ['m2', 'sell', -600], ['w3', 'walk', 500]], v: 1, tags: [{ text: "Father's palm grove?", x: 0.5, y: 0.14, w: 'grove' }] }]],
  // 14. the reckoning
  79: [[RoomS, { k: 'night', who: [HA('write', 100)], book: { x: 330 }, v: 2, cw: 1400 }]],
  80: [[Prop, { kind: 'list', v: 0, tags: [{ text: "FATHER'S FACE", x: 0.28, y: 0.14, w: 'face' }, { text: "GRANDMOTHER'S VOICE", x: 0.5, y: 0.24, w: 'voice' }, { text: 'FIRST CAMEL RIDE', x: 0.74, y: 0.14, w: 'ride' }] }]],
  81: [[Prop, { kind: 'counter', v: 1, tags: [{ text: 'VERSES TAKEN', x: 0.25, y: 0.16, w: 'verses' }, { text: 'MEMORIES LOST', x: 0.75, y: 0.16, w: 'lost' }] }]],
  82: [[Prop, { kind: 'face', act: 'shock', v: 2, w: 'understood' }]],
  83: [[Card, { voice: { x: 500 }, v: 3, stamp: { text: 'ONE VERSE, ONE MEMORY', w: 'memory', x: 0.4, y: 0.24 } }]],
  84: [[Prop, { kind: 'list', fade: 6, v: 0, tags: [{ text: 'Shorter every night', x: 0.5, y: 0.14, w: 'shorter' }] }]],
  // 15. the reckoning at the dune
  85: [[DesertS, { k: 'night', rider: { x0: -1000, x1: 500, run: true }, v: 1, tags: [{ text: 'One last time', x: 0.5, y: 0.14, w: 'last' }] }]],
  86: [[DesertS, { ...NIGHT, who: [HA('shout', -150)], voice: V({ lean: 0.2 }), v: 2 }]],
  87: [[DesertS, { ...NIGHT, who: [HA('listen', -250)], voice: V({ speak: 1, lean: 0.6 }), cx: 300, cw: 1900, v: 3 }]],
  88: [[DesertS, { ...NIGHT, who: [HA('offer', -150)], voice: V({ lean: 0.4 }), v: 0 }]],
  89: [[DesertS, { ...NIGHT, who: [HA('listen', -150)], voice: V({ speak: 1 }), verse: { x: 200, y: -820, s: 0.5 }, v: 1 }], [Majlis, { k: 'night', crowd: 6, verse: { x: 0, y: -900 }, at: 'people', v: 2 }]],
  90: [[DesertS, { ...NIGHT, who: [HA('dismiss', -150)], voice: V({ lean: 0.2 }), v: 3, stamp: { text: 'NO MORE', w: 'another', x: 0.3, y: 0.22 } }]],
  // 16. his own verse
  91: [[DesertS, { ...NIGHT, who: [HA('stare', -150)], voice: V({ speak: 1, lean: 0.5 }), v: 0, stamp: { text: 'HALF A POET', w: 'half', x: 0.3, y: 0.22 } }]],
  92: [[DesertS, { ...NIGHT, who: [HA('sit', -150)], voice: V({ lean: 0.5 }), verse: { x: -150, y: -820, s: 0.55, half: true, gold: false, at: 'half' }, v: 1 }]],
  93: [[DesertS, { ...NIGHT, who: [HA('listen', -150)], voice: V({ lean: 0.7 }), cx: 200, cw: 2000, v: 2 }]],
  94: [[DesertS, { ...NIGHT, who: [HA('recite', -150)], voice: V({ lean: 0.5 }), verse: { x: -150, y: -820, s: 0.55, gold: false, wobble: 1, at: 'finished' }, v: 3, stamp: { text: 'HIS OWN', w: 'own', x: 0.72, y: 0.2 } }]],
  95: [[DesertS, { ...NIGHT, who: [HA('listen', -150)], voice: V({ speak: 1, lean: 0.8 }), cx: 300, cw: 1800, v: 0 }]],
  96: [[DesertS, { ...NIGHT, who: [HA('gaze', -150)], voice: V({ lean: 0.3, out: 'still' }), v: 1 }]],
  // 17. the return
  97: [[Lane, { k: 'dawn', who: [HA('walk', -300)], v: 2, tags: [{ text: 'A whole year', x: 0.5, y: 0.14, w: 'year' }] }]],
  98: [[Majlis, { k: 'night', crowd: 7, lanterns: [-700], v: 3, tags: [{ text: 'He lost his gift', x: 0.5, y: 0.14, w: 'lost' }] }]],
  99: [[Majlis, { k: 'dusk', crowd: 4, who: [SU('proud', -250), HA('offer', 250)], camel: 900, cw: 1900, v: 0 }]],
  100: [[RoomS, { k: 'night', who: [MA('sing', -300), HA('write', 300)], book: { x: 530 }, song: { x: -300, y: -700 }, v: 1 }]],
  101: [[Prop, { kind: 'list', fade: 3, v: 2, tags: [{ text: 'Some never came back', x: 0.5, y: 0.14, w: 'never' }] }]],
  102: [[RoomS, { k: 'night', who: [MA('tell', -300), HA('write', 300)], book: { x: 530 }, v: 3 }]],
  // 18. what remained
  103: [[Majlis, { k: 'night', crowd: 6, speaker: ['oldhamad', 'recite', 0], v: 0, name: { name: 'HAMAD', sub: 'poet of al-Dhahirah', w: 'hamad' } }]],
  104: [[Grove, { k: 'day', who: [['w3', 'weave', -250], ['m4', 'work', 300]], v: 1, tags: [{ text: 'PALMS', x: 0.25, y: 0.14, w: 'palms' }, { text: 'FALAJ', x: 0.5, y: 0.24, w: 'falaj' }, { text: 'A GRANDMOTHER', x: 0.75, y: 0.14, w: 'grandmother' }] }]],
  105: [[Prop, { kind: 'chest', v: 2, tags: [{ text: 'The twelve verses, kept away', x: 0.5, y: 0.14, w: 'twelve' }] }]],
  106: [[Majlis, { k: 'day', crowd: 0, who: [OH('tell', -300), ['m5', 'listen', 200], ['m6', 'listen', 450]], cw: 1800, v: 3, stamp: { text: 'IT COSTS YOU', w: 'costs', x: 0.72, y: 0.22 } }]],
  107: [[Majlis, { k: 'night', speaker: ['m7', 'recite', 0], verse: { x: 0, y: -900 }, v: 0, tags: [{ text: 'POET: UNKNOWN', x: 0.5, y: 0.14, w: 'name' }] }]],
  108: [[Card, { q: true, v: 1 }]],
  // 19. what the tale says
  109: [[Legend, { kind: 'scholar', v: 2, w: 'scholars' }]],
  110: [[Prop, { kind: 'verse', v: 3, tags: [{ text: 'FROM WHERE?', x: 0.5, y: 0.16, w: 'where' }] }]],
  111: [[Legend, { kind: 'muses', v: 0, tags: [{ text: 'GREEK MUSES', x: 0.3, y: 0.16, w: 'muses' }, { text: 'JINN OF ABQAR', x: 0.72, y: 0.16, w: 'abqar' }] }]],
  112: [[Modern, { kind: 'class', v: 1, big: { count: [0, 1500], suffix: ' YEARS', w: 'fifteen', x: 0.76, y: 0.1 } }]],
  113: [[Legend, { kind: 'storyteller', v: 2, stamp: { text: 'FICTION', w: 'fiction', x: 0.7, y: 0.2 } }]],
  114: [[DesertS, { ...NIGHT, voice: V({ o: 0.6, lean: 0.2 }), cw: 2800, v: 0, stamp: { text: 'GOD KNOWS BEST', w: 'god', x: 0.3, y: 0.22 } }]],
  // 20. the end
  115: [[Modern, { kind: 'room', v: 0, big: { text: '2005', sub: 'the grandson', w: 'two', x: 0.22, y: 0.1 } }]],
  116: [[Prop, { kind: 'struck', v: 1, w: 'crossed' }]],
  117: [[Prop, { kind: 'struck', last: true, v: 2, w: 'shaky' }]],
  118: [[Prop, { kind: 'struck', last: true, v: 3, tags: [{ text: 'What is mine, I keep, even if it is only half', x: 0.5, y: 0.14, w: 'mine' }] }]],
  119: [[Modern, { kind: 'window', w: 'valley', v: 0, stamp: { text: 'GENIUS', w: 'genius', x: 0.3, y: 0.22 } }]],
  120: [[DesertS, { ...NIGHT, voice: V({ lean: 0.5, out: 'take' }), cw: 2600, v: 1 }], [Card, { bg: '#08060C', at: 'valley', ar: 'وادي عبقر', voice: { x: 600 }, v: 2 }]],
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
