// The Speed Camera Photo: the film. One to three shots per narrated sentence (part n); a later shot starts at
// its cue word (`at`) or at an even share of the sentence. Templates are in shots.tsx, the cast and sets in camkit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { CardS, CarParkS, MajlisS, O, ParkS, RoadS, RoomS, ScreenS, SplitS, TalkS, TitleS, TownS, YardS, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const M = 'mariam', K = 'khalid', U = 'umm', H = 'huda';
const fam = (e = 'warm') => [{ who: K, x: -420, e, g: 'chest' }, { who: M, x: -60, e, flip: true }, { who: 'lulwa', x: 300, e: 'happy', g: 'cheer' }, { who: 'hamad', x: 560, e: 'happy' }];
const SMS = ['Speeding: 132 km/h at 02:14 AM', 'Vehicle registered to you'];

const beats: Record<number, B[]> = {
  // 1. hook
  1: [[RoadS, { drive: true, cam: true, camx: 700, w: 'speeding', v: 1 }], [ScreenS, { mode: 'lock', title: '02:14', items: SMS, k: 1, at: 'speeding', buzz: true, v: 2 }]],
  2: [[RoadS, { drive: true, wide: true, cam: true, camx: 900, w: 'coast', v: 0, big: { text: '132 KM/H', w: 'hundred', x: 0.72 } }]],
  3: [[RoomS, { room: 'mountain', night: true, cast: [{ who: U, x: 260, e: 'warm', g: 'chest', flip: true }], v: 2, stamp: { text: 'ASLEEP?', w: 'asleep', y: 0.22 } }]],
  4: [[TitleS, { v: 0, tags: [{ text: 'FICTION', x: 0.5, y: 0.7, w: 'fiction' }] }]],
  5: [[CardS, { fine: 1, glow: '#9FD3FF', v: 1 }], [CardS, { photo: 1, glow: '#E2264D', at: 'laughing', v: 0 }]],
  6: [[CardS, { fine: 'zoom', glow: '#2FB36B', v: 2, stamp: { text: 'GREEN & GOLD', w: 'green', x: 0.72, y: 0.86 } }]],
  7: [[RoomS, { room: 'night', props: ['lamp'], lampx: 700, cast: [{ who: M, x: -200, e: 'tender', g: 'chest', hold: 'shawl', flip: true }], v: 3 }], [CardS, { shawl: 1, glow: '#FFC93C', at: 'gift', v: 1, stamp: { text: 'HER GIFT', w: 'gift' } }]],
  8: [[TitleS, { v: 1, name: { name: 'MARIAM', sub: 'A fictional story' } }]],
  // 2. a quiet home
  9: [[TownS, { k: 'peach', v: 0, big: { text: '10 YEARS', w: 'ten', x: 0.72 } }]],
  10: [[RoomS, { room: 'pharmacy', cast: [{ who: M, x: 200, e: 'warm', g: 'point', flip: true }], v: 1, name: { name: 'MARIAM', sub: 'Pharmacist', w: 'mariam' } }]],
  11: [[RoomS, { room: 'office', props: ['desk'], cast: [{ who: K, x: -260, e: 'warm', g: 'chin', flip: true }], v: 0, name: { name: 'KHALID', sub: 'Site engineer', w: 'khalid' } }]],
  12: [[RoomS, { room: 'living', props: ['sofa'], cast: fam(), v: 2, tags: [{ text: 'Lulwa, 7', x: 0.62, y: 0.3, w: 'lulwa' }, { text: 'Hamad, 4', x: 0.8, y: 0.36, w: 'hamad' }] }]],
  13: [[RoomS, { room: 'living', props: ['table'], tx: -350, cast: [{ who: M, x: 500, e: 'determined', g: 'point' }], v: 1, stamp: { text: 'NOTHING HIDDEN', w: 'nothing' } }]],
  14: [[ScreenS, { mode: 'off', side: M, e: 'warm', v: 0, tags: [{ text: 'Phones on the table', x: 0.3, y: 0.15, w: 'phones' }, { text: 'No secrets', x: 0.3, y: 0.85, w: 'secrets' }] }]],
  15: [[TalkS, { room: 'living', a: { who: M, e: 'happy' }, b: { who: K, e: 'happy', g: 'chest' }, sp: 'b', v: 2 }]],
  // 3. the white car
  16: [[RoomS, { room: 'showroom', cast: [{ who: M, x: -500, e: 'proud', g: 'paper', flip: true }], v: 0, big: { text: '8 YEARS OF SAVINGS', w: 'eight', y: 0.1 } }]],
  17: [[CardS, { reg: true, glow: '#3E6FB0', v: 1, stamp: { text: 'HER NAME', w: 'name', x: 0.76, y: 0.22 } }]],
  18: [[YardS, { k: 'noon', v: 0 }]],
  19: [[YardS, { k: 'gold', laugh: true, boot: true, w: 'careful', v: 1 }]],
  20: [[TalkS, { room: 'living', a: { who: M, e: 'happy' }, b: { who: K, e: 'happy', g: 'chest' }, sp: 'b', v: 3, stamp: { text: 'A PROMISE', w: 'promise', y: 0.2 } }]],
  21: [[RoadS, { k: 'noon', drive: true, cam: true, camx: 1200, w: 'empty', v: 2 }]],
  22: [[CardS, { heart: 1, glow: '#FFC93C', v: 0, big: { text: '2 YEARS', w: 'two', y: 0.75 } }]],
  // 4. the mother's illness
  23: [[SplitS, { lw: K, rw: M, fe: 'worried', ne: 'worried', sp: 'a', v: 0, tags: [{ text: 'Mother · ill?', x: 0.25, y: 0.2, w: 'mother' }] }]],
  24: [[CardS, { map: true, glow: '#8A6A4A', v: 1, big: { text: '2 HOURS', w: 'two', y: 0.08 } }]],
  25: [[RoadS, { k: 'dusk', drive: true, v: 3, tags: [{ text: 'EVERY WEDNESDAY', x: 0.3, y: 0.2, w: 'wednesday' }] }]],
  26: [[RoomS, { room: 'kitchen', props: ['table', 'papers'], cast: [{ who: M, x: 300, e: 'tender', g: 'reach' }], v: 0 }]],
  27: [[RoomS, { room: 'night', props: ['lamp'], lampx: 700, cast: [{ who: M, x: -200, e: 'tender', g: 'chest', hold: 'shawl', flip: true }], v: 2 }], [CardS, { shawl: 'open', glow: '#FFC93C', at: 'green', v: 0 }]],
  28: [[TalkS, { room: 'night', a: { who: M, e: 'tender', g: 'reach' }, b: { who: K, e: 'warm' }, sp: 'a', v: 1 }]],
  29: [[TalkS, { room: 'night', a: { who: M, e: 'happy' }, b: { who: K, e: 'tender', g: 'chest' }, sp: 'b', v: 3 }]],
  // 5. fourteen minutes past two
  30: [[RoomS, { room: 'kids', props: ['bed'], night: true, cast: [{ who: M, x: -300, e: 'tender', g: 'chest' }], v: 0 }]],
  31: [[RoomS, { room: 'night', clock: true, props: ['table'], tx: -350, cast: [], v: 1, big: { text: '2:14 AM', w: 'fourteen', x: 0.7 } }], [ScreenS, { mode: 'lock', title: '02:14', items: SMS, k: 1, buzz: true, at: 'lit', v: 0 }]],
  32: [[ScreenS, { mode: 'lock', title: '02:14', items: SMS, t: 'cue', w: 'speeding', v: 2, stamp: { text: 'SPEEDING', w: 'speeding' } }]],
  33: [[RoomS, { room: 'night', props: ['bed'], night: true, cast: [{ who: M, x: -250, e: 'shocked', g: 'chest', hold: 'phone' }], v: 3 }]],
  34: [[CardS, { map: true, glow: '#B5473C', v: 0 }]],
  35: [[CardS, { map: true, glow: '#E2264D', v: 2, stamp: { text: 'OPPOSITE WAY', w: 'opposite', y: 0.2 } }]],
  36: [[RoadS, { k: 'night', drive: true, cam: true, camx: 800, w: 'fast', v: 1 }], [CardS, { q: true, glow: '#6A55A8', at: 'far', v: 0 }]],
  // 6. the photo
  37: [[ScreenS, { mode: 'bank', title: 'TRAFFIC FINES', from: 1, to: 1, items: ['Wed 02:14 AM'], side: M, e: 'worried', v: 0, stamp: { text: 'PAID', w: 'paid' } }]],
  38: [[ScreenS, { mode: 'app', side: M, e: 'worried', e2: 'scared', w2: 'photo', v: 1, stamp: { text: 'VIEW PHOTO', w: 'photo', y: 0.2 } }]],
  39: [[CardS, { fine: 1, glow: '#9FD3FF', v: 2 }]],
  40: [[CardS, { fine: 1, glow: '#E2264D', v: 0, tags: [{ text: 'Khalid', x: 0.38, y: 0.3, w: 'khalid' }] }]],
  41: [[CardS, { fine: 'zoom', glow: '#2FB36B', v: 1, tags: [{ text: 'Who is she?', x: 0.62, y: 0.25, w: 'young' }] }]],
  42: [[ScreenS, { mode: 'photo', title: 'zoom', t: 'cue', w: 'zoomed', side: M, e: 'shocked', e2: 'grieving', w2: 'threads', v: 3 }]],
  43: [[RoomS, { room: 'night', props: ['bed'], night: true, clock: true, cast: [{ who: M, x: -250, e: 'grieving', g: 'face' }], v: 2 }]],
  // 7. the morning call
  44: [[SplitS, { lw: U, rw: M, fe: 'happy', ne: 'neutral', sp: 'b', v: 0 }]],
  45: [[SplitS, { lw: U, rw: M, fe: 'happy', ne: 'worried', sp: 'a', v: 1, stamp: { text: 'NOT ILL', w: 'never', y: 0.2 } }]],
  46: [[SplitS, { lw: U, rw: M, fe: 'happy', ne: 'neutral', sp: 'b', v: 2 }]],
  47: [[SplitS, { lw: U, rw: M, fe: 'scared', ne: 'neutral', sp: 'a', sw: 'yes', v: 3, big: { text: '2 SECONDS', w: 'two', x: 0.5, y: 0.1 } }]],
  48: [[RoomS, { room: 'kitchen', cast: [{ who: M, x: -100, e: 'grieving', g: 'chest', hold: 'phone', flip: true }], v: 0 }]],
  49: [[CardS, { q: true, glow: '#E2264D', v: 1, stamp: { text: 'SHE KNEW', w: 'knew', y: 0.2 } }]],
  // 8. five fines
  50: [[ScreenS, { mode: 'bank', title: 'TRAFFIC FINES', from: 1, to: 5, t: 'cue', w: 'full', side: M, e: 'determined', v: 2 }]],
  51: [[ScreenS, { mode: 'bank', title: 'TRAFFIC FINES', from: 1, to: 5, items: ['Wed 02:14 AM', 'Thu 01:40 AM', 'Wed 11:52 PM', 'Thu 02:05 AM', 'Wed 12:30 AM'], v: 0, big: { text: '5 FINES', w: 'five', x: 0.75 } }]],
  52: [[ScreenS, { mode: 'bank', title: 'TRAFFIC FINES', from: 5, to: 5, items: ['Wed · coast road', 'Thu · coast road', 'Wed · coast road', 'Thu · coast road', 'Wed · coast road'], v: 1 }]],
  53: [[CardS, { photo: 1, glow: '#2FB36B', v: 3, stamp: { text: 'SAME WOMAN', w: 'same', y: 0.2 } }]],
  54: [[CarParkS, { e: 'happy', v: 0, stamp: { text: 'PAID QUIETLY', w: 'silently', y: 0.2 } }]],
  55: [[CardS, { reg: true, glow: '#3E6FB0', v: 2, stamp: { text: 'ON HER RECORD', w: 'record', x: 0.74, y: 0.2 } }]],
  56: [[RoomS, { room: 'night', props: ['desk'], dx: 200, cast: [{ who: M, x: -300, e: 'determined', g: 'paper', flip: true }], v: 1, stamp: { text: 'THE MOUNTAIN ROAD', w: 'named', y: 0.2 } }]],
  // 9. silence
  57: [[RoomS, { room: 'living', cast: [{ who: M, x: 0, e: 'determined', g: 'clasp' }], v: 0 }]],
  58: [[RoomS, { room: 'living', props: ['sofa'], cast: [{ who: K, x: 200, walk: -1, e: 'happy' }, { who: 'lulwa', x: -300, e: 'happy', g: 'cheer' }, { who: 'hamad', x: -520, e: 'happy', g: 'cheer' }], v: 2 }], [TalkS, { room: 'kitchen', table: 'coffee', a: { who: M, e: 'neutral' }, b: { who: K, e: 'warm' }, sp: 'a', at: 'how', v: 1 }]],
  59: [[TalkS, { room: 'kitchen', table: 'coffee', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'happy', g: 'chest' }, sp: 'b', v: 0, stamp: { text: 'LIE', w: 'shawl', y: 0.2 } }]],
  60: [[TalkS, { room: 'kitchen', table: 'coffee', a: { who: M, e: 'warm' }, b: { who: K, e: 'happy' }, sp: 'a', v: 3 }]],
  61: [[RoadS, { k: 'dusk', drive: true, v: 0 }], [RoomS, { room: 'kitchen', props: ['table', 'papers'], cast: [{ who: M, x: 300, e: 'neutral', g: 'reach' }], at: 'saw', v: 2 }]],
  62: [[RoomS, { room: 'night', cast: [{ who: M, x: -100, e: 'determined', g: 'chin', hold: 'phone', flip: true }], v: 1, tags: [{ text: 'Her brother\'s car', x: 0.7, y: 0.25, w: 'borrow' }] }]],
  63: [[CardS, { fine: 1, glow: '#6A55A8', v: 3, stamp: { text: 'SEE FOR HERSELF', w: 'eyes', y: 0.2 } }]],
  // 10. a house in the mountains
  64: [[RoadS, { k: 'morning', small: true, drive: true, kids: true, v: 0 }]],
  65: [[RoadS, { k: 'morning', small: true, carx: -200, v: 1, stamp: { text: 'NO WHITE CAR', w: 'white', y: 0.22 } }]],
  66: [[RoomS, { room: 'mountain', cast: [{ who: U, x: 300, e: 'shocked', g: 'brace' }, { who: M, x: -400, e: 'neutral', flip: true }], v: 2 }]],
  67: [[RoomS, { room: 'mountain', props: ['table'], tx: -100, cast: [{ who: U, x: -300, e: 'worried', g: 'reach', flip: true }], v: 0, tags: [{ text: 'Healthy', x: 0.7, y: 0.25, w: 'healthy' }] }]],
  68: [[RoomS, { room: 'mountain', cast: [{ who: U, x: 100, e: 'worried', g: 'protect' }, { who: 'lulwa', x: -200, e: 'happy', g: 'cheer' }, { who: 'hamad', x: 330, e: 'happy' }, { who: M, x: -700, e: 'neutral', flip: true }], v: 3 }]],
  69: [[TalkS, { room: 'mountain', a: { who: M, e: 'neutral' }, b: { who: U, e: 'scared', g: 'dismiss' }, sp: 'b', v: 1 }]],
  70: [[TalkS, { room: 'mountain', a: { who: M, e: 'determined', g: 'point' }, b: { who: U, e: 'scared', g: 'face' }, sp: 'a', v: 0, stamp: { text: 'NEVER CAME', w: 'never', y: 0.2 } }]],
  // 11. the mother's confession
  71: [[RoomS, { room: 'mountain', cast: [{ who: U, x: 0, e: 'grieving', g: 'clasp', sit: true }], v: 2 }]],
  72: [[RoomS, { room: 'school', cast: [{ who: H, x: -200, e: 'warm', g: 'paper', flip: true }], v: 1, name: { name: 'HUDA', sub: 'Teacher', w: 'huda' } }]],
  73: [[TalkS, { room: 'mountain', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: U, e: 'worried', g: 'reach', talk: true }, sp: 'b', v: 2, tags: [{ text: 'Her idea', x: 0.7, y: 0.2, w: 'suggested' }] }]],
  74: [[TalkS, { room: 'mountain', a: { who: M, e: 'neutral' }, b: { who: U, e: 'determined', g: 'chest' }, sp: 'b', v: 0 }]],
  75: [[TalkS, { room: 'mountain', a: { who: M, e: 'shocked' }, b: { who: U, e: 'worried', g: 'dismiss' }, sp: 'b', v: 1, stamp: { text: 'DELAY THE TRUTH', w: 'delay', y: 0.2 } }]],
  76: [[TalkS, { room: 'mountain', a: { who: M, e: 'determined', g: 'point' }, b: { who: U, e: 'worried' }, sp: 'a', v: 3, stamp: { text: 'NOT TO LIE', w: 'lie', y: 0.2 } }]],
  77: [[TalkS, { room: 'mountain', a: { who: M, e: 'grieving', g: 'chest' }, b: { who: U, e: 'scared' }, sp: 'a', v: 2 }], [CardS, { shawl: 1, glow: '#FFC93C', at: 'shawl', v: 0, stamp: { text: '?', w: 'embroidered' } }]],
  78: [[TalkS, { room: 'mountain', a: { who: M, e: 'grieving' }, b: { who: U, e: 'grieving', g: 'face' }, sp: 'b', v: 1, stamp: { text: 'GIVEN TO HUDA', w: 'huda', y: 0.2 } }]],
  // 12. Huda
  79: [[TownS, { k: 'noon', v: 0, tags: [{ text: 'The coastal city', x: 0.3, y: 0.2, w: 'school' }] }]],
  80: [[RoomS, { room: 'school', cast: [{ who: M, x: -600, e: 'determined', g: 'clasp', flip: true }, { who: H, x: 500, walk: -1, e: 'warm' }], v: 1 }]],
  81: [[TalkS, { room: 'school', a: { who: M, e: 'neutral' }, b: { who: H, e: 'shocked', g: 'chest' }, sp: 'b', v: 2, stamp: { text: '"DIVORCED"', w: 'divorced', y: 0.2 } }]],
  82: [[TalkS, { room: 'school', a: { who: M, e: 'grieving' }, b: { who: H, e: 'worried', g: 'reach' }, sp: 'b', v: 0 }]],
  83: [[ScreenS, { mode: 'shot', side: H, e: 'worried', e2: 'shocked', w2: 'family', v: 1, stamp: { text: 'LAST FRIDAY', w: 'fridays', y: 0.2 } }]],
  84: [[RoomS, { room: 'living', props: ['sofa'], cast: [{ who: K, x: -300, e: 'happy', g: 'cheer' }, { who: 'hamad', x: -300, y: -330, e: 'happy', s: 0.8 }, { who: 'lulwa', x: 0, e: 'happy' }, { who: M, x: 280, e: 'warm', flip: true }], v: 2 }]],
  85: [[ScreenS, { mode: 'photo', side: H, e: 'shocked', e2: 'grieving', w2: 'shawl', v: 3 }]],
  // 13. the shawl comes back
  86: [[RoomS, { room: 'school', cast: [{ who: H, x: 100, e: 'grieving', g: 'clasp', sit: true }, { who: M, x: -450, e: 'tender', flip: true }], v: 0 }]],
  87: [[TalkS, { room: 'school', a: { who: M, e: 'tender' }, b: { who: H, e: 'grieving', g: 'chest' }, sp: 'b', v: 1 }]],
  88: [[RoomS, { room: 'school', cast: [{ who: H, x: 100, e: 'grieving', g: 'reach', sit: true, hold: 'shawl' }, { who: M, x: -450, e: 'tender', flip: true }], v: 2 }], [CardS, { shawl: 1, glow: '#2FB36B', at: 'green', v: 1 }]],
  89: [[TalkS, { room: 'school', a: { who: M, e: 'grieving' }, b: { who: H, e: 'worried', g: 'reach' }, sp: 'b', v: 0, stamp: { text: 'ANOTHER LIE', w: 'hands', y: 0.2 } }]],
  90: [[TalkS, { room: 'school', a: { who: M, e: 'tender', g: 'reach' }, b: { who: H, e: 'determined', g: 'reach' }, sp: 'b', v: 3 }]],
  91: [[CardS, { shawl: 1, ring: 'cue', w: 'ring', glow: '#FFC93C', v: 2 }]],
  92: [[TalkS, { room: 'school', a: { who: M, e: 'tender' }, b: { who: H, e: 'determined', g: 'chest' }, sp: 'b', v: 1, stamp: { text: 'NOT ON HER HOME', w: 'build', y: 0.2 } }]],
  // 14. the table
  93: [[RoomS, { room: 'living', cast: [{ who: K, x: 400, walk: -1, e: 'neutral' }], v: 0, tags: [{ text: 'Saturday', x: 0.25, y: 0.2, w: 'saturday' }] }]],
  94: [[TalkS, { room: 'kitchen', table: 'photos', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'neutral' }, sp: 'b', v: 2, big: { text: '5 PHOTOS', w: 'five', y: 0.08 } }]],
  95: [[TalkS, { room: 'kitchen', table: 'photos', ring: true, a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'shocked' }, sp: 'b', v: 1 }]],
  96: [[TalkS, { room: 'kitchen', table: 'photos', ring: true, a: { who: M, e: 'neutral' }, b: { who: K, e: 'scared', g: 'brace' }, sp: 'b', v: 3 }]],
  97: [[TalkS, { room: 'kitchen', table: 'photos', ring: true, a: { who: M, e: 'determined', g: 'point' }, b: { who: K, e: 'scared' }, sp: 'a', v: 0, stamp: { text: 'MY NAME', w: 'name', y: 0.2 } }]],
  98: [[TalkS, { room: 'kitchen', table: 'photos', a: { who: M, e: 'determined' }, b: { who: K, e: 'worried', g: 'face' }, sp: 'a', v: 2 }]],
  99: [[CardS, { fine: 1, glow: '#E2264D', v: 1, stamp: { text: 'IN HER NAME', w: 'camera', y: 0.2 } }]],
  // 15. the excuses
  100: [[TalkS, { room: 'kitchen', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'scared', g: 'dismiss' }, sp: 'b', v: 0 }]],
  101: [[TalkS, { room: 'kitchen', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'worried', g: 'chest' }, sp: 'b', v: 1, tags: [{ text: 'My mother', x: 0.7, y: 0.2, w: 'mother' }] }]],
  102: [[TalkS, { room: 'kitchen', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'worried', g: 'dismiss' }, sp: 'b', v: 2, tags: [{ text: 'Just an engagement', x: 0.7, y: 0.2, w: 'engagement' }] }]],
  103: [[TalkS, { room: 'kitchen', a: { who: M, e: 'neutral', g: 'clasp' }, b: { who: K, e: 'determined', g: 'point' }, sp: 'b', v: 3, tags: [{ text: 'You\'re always busy', x: 0.7, y: 0.2, w: 'busy' }] }]],
  104: [[RoomS, { room: 'kitchen', cast: [{ who: M, x: 0, e: 'neutral', g: 'clasp' }], v: 0 }]],
  105: [[TalkS, { room: 'kitchen', a: { who: M, e: 'determined', g: 'chest' }, b: { who: K, e: 'worried' }, sp: 'a', v: 1 }]],
  106: [[TalkS, { room: 'kitchen', a: { who: M, e: 'determined', g: 'point' }, b: { who: K, e: 'grieving', g: 'face' }, sp: 'a', v: 2, stamp: { text: 'THE LAST TO KNOW', w: 'last', y: 0.2 } }]],
  // 16. the majlis
  107: [[MajlisS, { focus: 'all', v: 0 }]],
  108: [[MajlisS, { focus: 'saif', v: 1, tags: [{ text: 'Saif · his brother', x: 0.5, y: 0.2, w: 'saif' }] }]],
  109: [[MajlisS, { focus: 'all', photos: true, ne: 'determined', ng2: 'reach', w: 'photos', v: 2 }]],
  110: [[MajlisS, { focus: 'saif', se: 'grieving', sg: 'chest', stalk: true, v: 0 }]],
  111: [[MajlisS, { focus: 'saif', se: 'determined', sg: 'point', stalk: true, v: 3, stamp: { text: 'THROUGH THE DOOR', w: 'door', y: 0.2 } }]],
  112: [[MajlisS, { focus: 'saif', ue: 'grieving', ug: 'face', utalk: true, v: 1, stamp: { text: 'FORGIVE ME', w: 'forgive', y: 0.2 } }]],
  113: [[MajlisS, { focus: 'mariam', ne: 'determined', ng2: 'chest', ntalk: 1, w: 'separation', v: 2 }]],
  114: [[MajlisS, { focus: 'mariam', ne: 'grieving', ntalk: 1, v: 0, stamp: { text: 'TRUST', w: 'trust', y: 0.2 } }]],
  // 17. the agreement
  115: [[MajlisS, { focus: 'father', fg: 'point', v: 1 }]],
  116: [[MajlisS, { focus: 'khalid', fe: 'grieving', fgest: 'face', v: 2 }]],
  117: [[MajlisS, { focus: 'khalid', fe: 'grieving', fgest: 'chest', ftalk: 1, v: 0 }]],
  118: [[MajlisS, { focus: 'all', v: 3, tags: [{ text: 'Kids stay with Mariam', x: 0.3, y: 0.2, w: 'children' }, { text: 'Weekly visits', x: 0.72, y: 0.25, w: 'visit' }] }]],
  119: [[YardS, { k: 'noon', boot: false, v: 1, stamp: { text: 'HERS', w: 'white', y: 0.2 } }]],
  120: [[MajlisS, { focus: 'father', sign: true, w: 'signed', v: 0 }]],
  121: [[TownS, { k: 'dusk', cast: [{ who: K, x: 300, walk: -1, e: 'grieving' }], v: 2 }]],
  // 18. six months later
  122: [[CardS, { ar: 'بعد ستة أشهر', glow: '#FFC93C', v: 1, big: { text: '6 MONTHS LATER', w: 'six', y: 0.75 } }], [RoadS, { k: 'morning', drive: true, kids: true, at: 'drove', v: 0 }]],
  123: [[RoadS, { k: 'morning', drive: true, kids: true, wide: true, v: 3, tags: [{ text: '♪', x: 0.45, y: 0.4, w: 'singing' }] }]],
  124: [[RoadS, { k: 'noon', drive: true, kids: true, cam: true, camx: 1400, w: 'smiles', v: 1 }]],
  125: [[RoomS, { room: 'pharmacy', cast: [{ who: M, x: 200, e: 'happy', g: 'chest', flip: true }], v: 2, stamp: { text: 'NO FEAR OF LIGHT', w: 'honest', y: 0.2 } }]],
  126: [[SplitS, { lw: U, rw: M, fe: 'grieving', ne: 'neutral', sp: 'a', v: 0 }]],
  127: [[RoadS, { k: 'morning', drive: true, kids: true, v: 2 }], [RoomS, { room: 'mountain', cast: [{ who: U, x: 200, e: 'tender', g: 'reach' }, { who: 'lulwa', x: -200, e: 'happy', g: 'cheer' }, { who: 'hamad', x: -420, e: 'happy' }, { who: M, x: -760, e: 'warm', hold: 'shawl', flip: true }], at: 'took', v: 1 }]],
  128: [[RoomS, { room: 'mountain', cast: [{ who: 'ummshawl', x: 200, e: 'grieving', g: 'chest' }, { who: M, x: -260, e: 'tender', g: 'reach', flip: true }], v: 3, stamp: { text: 'A GIFT STAYS', w: 'gift', y: 0.2 } }]],
  // 19. ending
  129: [[CarParkS, { e: 'happy', v: 1 }]],
  130: [[RoadS, { k: 'night', empty: true, cam: true, camx: 300, w: 'eyes', v: 0 }]],
  131: [[RoomS, { room: 'living', props: ['sofa'], cast: [{ who: M, x: -200, e: 'warm', flip: true }, { who: 'lulwa', x: 150, e: 'happy', g: 'cheer' }, { who: 'hamad', x: 380, e: 'happy' }], v: 2 }]],
  132: [[RoomS, { room: 'school', cast: [{ who: H, x: -200, e: 'warm', g: 'point', flip: true, talk: true }], v: 0 }]],
  133: [[CardS, { q: true, glow: '#FFC93C', v: 1, stamp: { text: 'KHALID OR HIS MOTHER?', w: 'wrong', y: 0.2 } }]],
  134: [[CardS, { shawl: 1, glow: '#2FB36B', v: 3, stamp: { text: 'COMMENT', w: 'comments', y: 0.22 } }]],
  135: [[RoadS, { k: 'night', drive: true, cam: true, camx: 900, w: 'flash', v: 2 }]],
};

const LIST: [Shot, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[CardS, { v: p.n % 4 }]];
  const m = bs.length;
  bs.forEach(([Tm, o], i) => {
    if (i > 0 && p.dur < 2.6 * (i + 1)) return; // too short for another shot
    const even = p.start + (p.dur * i) / m;
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3 * i, o.at ? tw(p.n, o.at, i / m) - 0.1 : even));
    LIST.push([Tm({ ...o, n: p.n } as O), t0]);
  });
}
LIST.sort((a, b) => a[1] - b[1]);
// drop any shot that would last under 1.2 s (it reads as a glitch)
for (let i = LIST.length - 2; i >= 0; i--) if (LIST[i + 1][1] - LIST[i][1] < 1.2) LIST.splice(i + 1, 1);

const F30 = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F30(a)} durationInFrames={Math.max(1, F30(b) - F30(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
