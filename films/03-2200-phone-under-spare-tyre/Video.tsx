// The Phone Under the Spare Tyre: the film. One to three shots per narrated sentence (part n); a later shot starts at
// its cue word (`at`) or at an even share of the sentence. Templates are in shots.tsx, the cast and sets in tyrekit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { BootS, CardS, CarParkS, MajlisS, O, ParkS, PoliceS, RoadS, RoomS, ScamS, ScreenS, SplitS, TalkS, TitleS, TownS, YardS, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const N = 'noura', F = 'faisal';
const fam = (e = 'warm') => [{ who: F, x: -420, e, g: 'chest' }, { who: N, x: -60, e, flip: true }, { who: 'salem', x: 300, e: 'happy', g: 'cheer' }, { who: 'jood', x: 560, e: 'happy' }];
const MSG1 = 'My love, don\'t forget the transfer. I need you.';
const MSG2 = 'You\'re the only one who understands me.';

const beats: Record<number, B[]> = {
  // 1. hook
  1: [[RoadS, { drive: true, flat: 'cue', bang: true, w: 'burst', kids: true, v: 1 }], [BootS, { lift: 1, buzz: 1, at: 'under', v: 0 }], [ScreenS, { mode: 'call', at: 'phone', buzz: true, v: 2 }]],
  2: [[ScreenS, { mode: 'call', buzz: true, v: 0, stamp: { text: 'REEM ♥', w: 'reem', x: 0.74, y: 0.3 } }]],
  3: [[RoadS, { flat: true, noura: 'torch', e: 'shocked', v: 3 }], [CardS, { heart: 'break', w: 'husbands', at: 'husbands', glow: '#E2264D', stamp: { text: 'HIS 2ND PHONE', w: 'second', y: 0.2 } }]],
  4: [[TitleS, { v: 0, tags: [{ text: 'FICTION', x: 0.5, y: 0.7, w: 'fiction' }] }]],
  5: [[RoadS, { flat: true, noura: 'stand', e: 'grieving', wide: true, v: 2 }]],
  6: [[CardS, { q: true, glow: '#6A55A8', v: 1, stamp: { text: 'STRANGER', w: 'stranger', y: 0.22 } }]],
  7: [[CardS, { photo: 1, glow: '#9FD3FF', v: 0 }], [CardS, { photo: 'crack', glow: '#E2264D', at: 'secret', w: 'secret', v: 2, stamp: { text: 'SECRET', w: 'secret' } }]],
  8: [[TitleS, { v: 1, name: { name: 'NOURA & FAISAL', sub: 'A fictional story' } }]],
  // 2. a happy-looking home
  9: [[TownS, { k: 'peach', v: 0, big: { text: '9 YEARS', w: 'nine', x: 0.72 } }]],
  10: [[RoomS, { room: 'office', props: ['desk'], cast: [{ who: F, x: -260, e: 'neutral', g: 'chin', flip: true }], v: 1, name: { name: 'FAISAL', sub: 'Accountant', w: 'faisal' } }]],
  11: [[RoomS, { room: 'class', cast: [{ who: N, x: -260, e: 'warm', g: 'point', flip: true }], v: 0, name: { name: 'NOURA', sub: 'Maths teacher', w: 'noura' } }]],
  12: [[RoomS, { room: 'living', props: ['sofa'], cast: fam(), v: 2, tags: [{ text: 'Salem, 8', x: 0.62, y: 0.3, w: 'salem' }, { text: 'Jood, 5', x: 0.8, y: 0.36, w: 'jood' }] }]],
  13: [[RoomS, { room: 'living', props: ['dream'], dreamx: 380, cast: [{ who: F, x: -560, e: 'tender' }, { who: N, x: -230, e: 'tender', flip: true }], v: 0 }], [CardS, { house: 1, glow: '#FFC93C', at: 'house', v: 1 }]],
  14: [[ScreenS, { mode: 'bank', from: 0, to: 0, title: 'HOUSE ACCOUNT', side: N, e: 'happy', v: 3 }]],
  15: [[ScreenS, { mode: 'bank', from: 12000, to: 46000, t: 'cue', w: 'every', side: F, e: 'happy', v: 0 }]],
  // 3. the car no one else drives
  16: [[YardS, { k: 'noon', v: 0, big: { text: '4x4', w: 'four', x: 0.25 } }]],
  17: [[YardS, { k: 'gold', v: 1, stamp: { text: 'HIS RULE', w: 'rule' } }]],
  18: [[YardS, { k: 'gold', e: 'determined', v: 2 }]],
  19: [[YardS, { k: 'gold', v: 3, tags: [{ text: 'EVERY THURSDAY', x: 0.3, y: 0.2, w: 'thursday' }] }], [YardS, { k: 'gold', boot: true, at: 'boot', w: 'shut', v: 0 }]],
  20: [[TalkS, { room: 'living', a: { who: N, e: 'warm', g: 'reach' }, b: { who: F, e: 'neutral', g: 'dismiss' }, sp: 'a', sw: 'said' }]],
  21: [[YardS, { k: 'gold', laugh: true, boot: true, w: 'treasure', v: 1 }]],
  22: [[TalkS, { room: 'living', a: { who: N, e: 'happy' }, b: { who: F, e: 'determined' }, sp: 'b', v: 0, w: 'laugh' }]],
  // 4. thursday nights
  23: [[RoomS, { room: 'night', props: ['lamp'], clock: true, v: 0, cast: [{ who: N, x: -200, e: 'worried', g: 'clasp', flip: true }], tags: [{ text: 'THURSDAY', x: 0.25, y: 0.2, w: 'thursday' }] }]],
  24: [[SplitS, { fe: 'worried', ne: 'neutral', sp: 'a', v: 1, stamp: { text: 'STOCK COUNT?', w: 'stock', y: 0.2 } }]],
  25: [[RoomS, { room: 'kids', props: ['bed'], night: true, cast: [{ who: F, x: 120, walk: -1, e: 'tender' }], v: 0, big: { text: '12:40 AM', w: 'midnight', x: 0.75 } }]],
  26: [[TalkS, { room: 'kitchen', table: 'coffee', a: { who: N, e: 'worried', g: 'chin' }, b: { who: F, e: 'neutral', g: 'chin' }, sp: 'a', v: 2 }]],
  27: [[RoomS, { room: 'living', cast: [{ who: N, x: -300, e: 'worried', g: 'chin', flip: true }], props: ['table', 'coffee'], tx: 0, v: 1, tags: [{ text: 'No perfume', x: 0.65, y: 0.25, w: 'perfume' }, { text: 'No messages', x: 0.7, y: 0.36, w: 'message' }] }]],
  28: [[ScreenS, { mode: 'app', side: N, e: 'neutral', e2: 'warm', v: 0, stamp: { text: 'NO CODE', w: 'code' } }]],
  29: [[RoomS, { room: 'living', props: ['sofa'], cast: [{ who: N, x: 100, e: 'tender', g: 'chest' }], v: 2 }]],
  // 5. the night the car broke down
  30: [[TownS, { k: 'night', v: 1, big: { text: 'WINTER', w: 'winter', x: 0.7 } }]],
  31: [[SplitS, { fe: 'scared', ne: 'worried', sp: 'b', v: 0, tags: [{ text: 'Mother · ill', x: 0.75, y: 0.2, w: 'mother' }] }]],
  32: [[RoomS, { room: 'night', cast: [{ who: N, x: -100, walk: 1, e: 'determined' }], v: 3 }], [RoadS, { k: 'night', carx: 0, kids: true, at: 'took', v: 1 }]],
  33: [[RoadS, { drive: true, kids: true, wide: true, v: 0 }]],
  34: [[RoadS, { drive: true, kids: true, flat: 'cue', bang: true, w: 'bang', v: 2 }]],
  35: [[RoadS, { flat: true, kids: true, noura: 'stand', e: 'scared', v: 1, big: { text: '11:58 PM', w: 'midnight', x: 0.72 } }]],
  // 6. under the spare wheel
  36: [[RoadS, { flat: true, kids: true, noura: 'torch', v: 3 }], [BootS, { lift: 0, at: 'opened', v: 0 }]],
  37: [[BootS, { lift: 'cue', w: 'spare', v: 2 }]],
  38: [[BootS, { lift: 1, bag: 1, v: 1, stamp: { text: 'TAPED', w: 'tape', y: 0.24 } }]],
  39: [[BootS, { lift: 1, buzz: 'cue', w: 'vibrate', v: 0 }]],
  40: [[BootS, { lift: 1, buzz: 1, phoneUp: 'call', w: 'phone', v: 3 }]],
  41: [[ScreenS, { mode: 'call', buzz: true, hand: true, v: 0, stamp: { text: 'REEM ♥', w: 'reem', x: 0.74 } }]],
  42: [[ScreenS, { mode: 'off', side: N, e: 'grieving', v: 1 }], [RoadS, { flat: true, kids: true, noura: 'stand', e: 'grieving', at: 'children', v: 0 }]],
  // 7. the messages
  43: [[ScreenS, { mode: 'lock', items: [MSG1], v: 0 }]],
  44: [[ScreenS, { mode: 'lock', items: [MSG1], k: 1, v: 2, stamp: { text: 'TRANSFER', w: 'transfer', y: 0.2 } }]],
  45: [[ScreenS, { mode: 'lock', items: [MSG1, MSG2], k: 2, t: 'cue', w: 'second', v: 1 }]],
  46: [[ScreenS, { mode: 'lock', title: '• • • •', items: [], side: N, e: 'determined', v: 3 }]],
  47: [[ScreenS, { mode: 'shot', hand: true, v: 0, big: { text: '3 PHOTOS', w: 'three', x: 0.75 } }]],
  48: [[BootS, { lift: 0, bag: 1, v: 2 }]],
  49: [[RoadS, { flat: true, kids: true, noura: 'tyre', v: 1 }], [BootS, { flatOn: 'cue', w: 'secret', at: 'laid', v: 0 }]],
  // 8. silence
  50: [[RoomS, { room: 'village', props: ['bed'], cast: [{ who: 'mother', x: -650, e: 'tender', y: -60, s: 0.9 }, { who: N, x: 100, e: 'worried', g: 'clasp' }], v: 0 }]],
  51: [[SplitS, { fe: 'scared', ne: 'neutral', sp: 'a', v: 2 }]],
  52: [[SplitS, { fe: 'worried', ne: 'determined', sp: 'b', v: 1 }]],
  53: [[SplitS, { fe: 'scared', ne: 'neutral', sp: 'a', v: 0, stamp: { text: 'SPARE WHEEL?', w: 'spare', y: 0.2 } }]],
  54: [[SplitS, { fe: 'worried', ne: 'warm', sp: 'b', v: 3 }]],
  55: [[RoomS, { room: 'village', cast: [{ who: N, x: 0, e: 'determined', g: 'chest' }], v: 0, cam: { x: 0, y: -440, w: 1100, h: 620 } }]],
  56: [[CardS, { ar: 'الهدوء يجمع الأدلة', glow: '#2C8C99', v: 1, stamp: { text: 'CALM', w: 'calm', y: 0.7 } }]],
  // 9. the house account
  57: [[ScreenS, { mode: 'bank', from: 46000, to: 46000, side: N, e: 'neutral', v: 0 }]],
  58: [[ScreenS, { mode: 'bank', from: 46000, to: 46000, side: N, e: 'shocked', v: 2 }]],
  59: [[ScreenS, { mode: 'bank', from: 46000, to: 28000, t: 'cue', w: 'short', v: 1, big: { text: '-18,000', w: 'eighteen', x: 0.75, y: 0.12 } }]],
  60: [[ScreenS, { mode: 'bank', from: 28000, to: 28000, items: ['Thursday', 'Thursday', 'Thursday', 'Thursday', 'Thursday', 'Thursday'], v: 3, big: { text: '8 MONTHS', w: 'eight', x: 0.75 } }]],
  61: [[ScreenS, { mode: 'bank', from: 28000, to: 28000, items: ['To: abroad', 'To: abroad', 'To: abroad'], side: N, e: 'grieving', v: 0, tags: [{ text: 'Sent by Faisal', x: 0.7, y: 0.2, w: 'faisal' }] }]],
  62: [[CardS, { heart: 1, glow: '#E2264D', v: 1 }]],
  63: [[CardS, { house: 'fall', glow: '#B5473C', v: 2 }]],
  // 10. Hind
  64: [[RoomS, { room: 'hind', cast: [{ who: N, x: -480, walk: 1, e: 'worried' }, { who: 'hind', x: 300, e: 'warm', g: 'reach' }], v: 0, name: { name: 'HIND', sub: 'Bank fraud team', w: 'hind' } }]],
  65: [[TalkS, { room: 'hind', table: 'ev', a: { who: N, e: 'determined', g: 'reach' }, b: { who: 'hind', e: 'neutral', g: 'chin' }, sp: 'a', v: 0 }]],
  66: [[TalkS, { room: 'hind', table: 'ev', a: { who: N, e: 'worried' }, b: { who: 'hind', e: 'neutral', g: 'paper', e2: 'worried' }, sp: 'b', w: 'transfer', stamp: { text: 'TRANSFER', w: 'transfer', y: 0.2 } }]],
  67: [[TalkS, { room: 'hind', a: { who: N, e: 'worried' }, b: { who: 'hind', e: 'worried', g: 'chin' }, sp: 'b', v: 2 }]],
  68: [[TalkS, { room: 'hind', a: { who: N, e: 'determined' }, b: { who: 'hind', e: 'determined', g: 'point' }, sp: 'b', v: 1 }]],
  69: [[CardS, { q: true, glow: '#FFC93C', v: 0, stamp: { text: 'EVER SEEN HER?', w: 'seen', y: 0.2 } }]],
  // 11. the envelope
  70: [[RoomS, { room: 'night', clock: true, props: ['lamp'], cast: [{ who: F, x: -400, walk: 1, e: 'tender' }], v: 1 }]],
  71: [[RoomS, { room: 'kids', props: ['bed'], night: true, cast: [{ who: F, x: -700, e: 'tender', y: -60, s: 0.85 }, { who: N, x: 200, walk: 1, e: 'determined' }], v: 0 }], [BootS, { lift: 'cue', at: 'spare', w: 'spare', v: 2 }]],
  72: [[BootS, { lift: 1, envelope: 1, v: 1, tags: [{ text: 'Receipts', x: 0.3, y: 0.3, w: 'receipts' }] }]],
  73: [[CardS, { note: true, bg: '#1E2A3A', glow: '#9FD3FF', v: 0 }]],
  74: [[CardS, { note: true, bg: '#1E2A3A', glow: '#E2264D', v: 2, stamp: { text: 'AND MORE', w: 'amount', y: 0.8 } }]],
  75: [[ScreenS, { mode: 'shot', hand: true, v: 1 }]],
  76: [[RoomS, { room: 'night', cast: [{ who: N, x: 0, e: 'determined', g: 'hips' }], v: 0, big: { text: 'FRIDAY', w: 'friday', x: 0.75 } }]],
  // 12. the confrontation
  77: [[RoomS, { room: 'kitchen', cast: [{ who: N, x: -300, e: 'tender', g: 'reach' }, { who: 'salem', x: 200, walk: 1, e: 'happy' }, { who: 'jood', x: 420, walk: 1, e: 'happy' }], v: 1 }]],
  78: [[RoomS, { room: 'kitchen', ev: 'cue', tx: -350, cast: [{ who: N, x: -600, e: 'determined', g: 'reach', flip: true }], v: 0 }]],
  79: [[RoomS, { room: 'kitchen', ev: 4, tx: -350, cast: [{ who: F, x: 560, e: 'neutral', e2: 'shocked', g: 'chest', hold: 'cup' }], w: 'froze', v: 2 }]],
  80: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'determined', g: 'clasp' }, b: { who: F, e: 'shocked' }, sp: 'a', v: 0 }]],
  81: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'determined' }, b: { who: F, e: 'worried', g: 'dismiss' }, sp: 'b', sw: 'stopped' }]],
  82: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'determined', g: 'point' }, b: { who: F, e: 'grieving' }, sp: 'a', v: 1, stamp: { text: 'THE TRUTH', w: 'truth', y: 0.2 } }]],
  // 13. the confession
  83: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'neutral' }, b: { who: F, e: 'grieving', g: 'face' }, sp: 'b', v: 2 }]],
  84: [[ScreenS, { mode: 'app', side: F, e: 'tender', v: 0, big: { text: '10 MONTHS', w: 'ten', x: 0.75 } }]],
  85: [[CardS, { photo: 1, glow: '#9FD3FF', v: 1, tags: [{ text: 'Young widow', x: 0.25, y: 0.3, w: 'widow' }, { text: 'Sick mother', x: 0.75, y: 0.4, w: 'mother' }] }]],
  86: [[ScreenS, { mode: 'chat', items: ['You\'re the only one who listens', '>Always ♥', 'Good night my love'], side: F, e: 'tender', v: 3 }]],
  87: [[ScreenS, { mode: 'chat', items: ['Marry me?', '>Yes. Come to the Gulf', 'Soon ♥'], v: 1, stamp: { text: 'PROMISES', w: 'promised', y: 0.2 } }]],
  88: [[CarParkS, { v: 0, tags: [{ text: 'EVERY THURSDAY', x: 0.3, y: 0.2, w: 'thursday' }] }]],
  89: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'grieving', g: 'clasp' }, b: { who: F, e: 'worried' }, sp: 'a', v: 1 }]],
  90: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'grieving' }, b: { who: F, e: 'worried', g: 'dismiss' }, sp: 'b', v: 2 }]],
  // 14. the question
  91: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'determined', g: 'chin' }, b: { who: F, e: 'worried' }, sp: 'a', v: 0 }]],
  92: [[TalkS, { room: 'kitchen', a: { who: N, e: 'determined', g: 'point' }, b: { who: F, e: 'shocked' }, sp: 'a', v: 3, stamp: { text: 'EVER SEEN HER?', w: 'seen', y: 0.2 } }]],
  93: [[TalkS, { room: 'kitchen', a: { who: N, e: 'determined' }, b: { who: F, e: 'worried', g: 'chin' }, sp: 'a', v: 1 }]],
  94: [[ScreenS, { mode: 'nosignal', side: F, e: 'worried', v: 0 }]],
  95: [[CardS, { board: true, w: 'three', bg: '#14121A', glow: '#9FD3FF', v: 2 }]],
  96: [[CardS, { board: true, bg: '#14121A', glow: '#E2264D', v: 0 }]],
  97: [[ScreenS, { mode: 'bank', from: 34000, to: 28000, title: 'TRANSFER', v: 1, stamp: { text: 'AGAIN', w: 'transfer' } }]],
  98: [[TalkS, { room: 'kitchen', a: { who: N, e: 'neutral' }, b: { who: F, e: 'worried', e2: 'scared', g: 'chin' }, sp: 'b', w: 'doubt', v: 2 }]],
  // 15. the photo
  99: [[TalkS, { room: 'kitchen', table: 'ev', a: { who: N, e: 'determined', g: 'reach' }, b: { who: F, e: 'worried' }, sp: 'a', v: 1 }]],
  100: [[ScreenS, { mode: 'chat', items: ['Good night my love'], v: 0 }], [ScreenS, { mode: 'photo', at: 'picture', v: 2 }]],
  101: [[ScreenS, { mode: 'shot', hand: true, v: 3, tags: [{ text: 'To: Hind', x: 0.7, y: 0.25, w: 'hind' }] }]],
  102: [[TalkS, { room: 'kitchen', a: { who: N, e: 'worried' }, b: { who: F, e: 'worried' }, sp: 'a', v: 0, big: { text: '10 MIN', w: 'ten', x: 0.78 } }]],
  103: [[ScreenS, { mode: 'search', side: 'hind', e: 'determined', v: 1 }]],
  104: [[CardS, { photo: 'crack', glow: '#E2264D', v: 0, stamp: { text: 'STOLEN PHOTO', w: 'model', y: 0.18 } }]],
  // 16. the woman who never existed
  105: [[RoomS, { room: 'hind', props: ['desk'], dx: 300, cast: [{ who: 'hind', x: -300, e: 'determined', g: 'point', flip: true }], v: 2 }]],
  106: [[ScreenS, { mode: 'bank', from: 28000, to: 28000, title: 'FRAUD REPORTS', items: ['Account 1', 'Account 2', 'Account 3'], v: 1, stamp: { text: 'REPORTED', w: 'fraud' } }]],
  107: [[ScamS, { v: 0 }], [ScamS, { bubbles: true, at: 'dozens', v: 2, big: { text: 'DOZENS OF MEN', w: 'dozens', y: 0.08 } }]],
  108: [[ScamS, { bubbles: true, v: 1, tags: [{ text: 'The widow', x: 0.2, y: 0.25, w: 'widow' }, { text: 'The sick mother', x: 0.5, y: 0.2, w: 'mother' }, { text: 'The ticket', x: 0.8, y: 0.25, w: 'ticket' }] }]],
  109: [[TalkS, { room: 'kitchen', table: 'phone', pmode: 'off', a: { who: N, e: 'neutral' }, b: { who: F, e: 'scared', g: 'brace' }, sp: 'b', v: 0 }]],
  110: [[CardS, { photo: 'crack', glow: '#6A55A8', v: 2, stamp: { text: 'NEVER EXISTED', w: 'existed', y: 0.18 } }]],
  // 17. the report
  111: [[PoliceS, { v: 0 }]],
  112: [[PoliceS, { w: 'phone', v: 1, stamp: { text: 'FRAUD REPORT', w: 'report', y: 0.2 } }]],
  113: [[PoliceS, { otalk: true, v: 2 }]],
  114: [[TalkS, { room: 'night', a: { who: N, e: 'neutral' }, b: { who: F, e: 'grieving', g: 'chest' }, sp: 'b', v: 1, stamp: { text: 'VICTIM?', w: 'victim', y: 0.2 } }]],
  115: [[TalkS, { room: 'night', a: { who: N, e: 'determined', g: 'clasp' }, b: { who: F, e: 'worried' }, sp: 'a', v: 3 }]],
  116: [[TalkS, { room: 'night', a: { who: N, e: 'determined', g: 'point' }, b: { who: F, e: 'grieving', g: 'face' }, sp: 'a', v: 0, stamp: { text: 'YOUR BETRAYAL', w: 'betrayal', y: 0.2 } }]],
  // 18. the majlis
  117: [[MajlisS, { focus: 'all', v: 0 }]],
  118: [[MajlisS, { focus: 'faisal', fe: 'grieving', fgest: 'face', ftalk: 1, v: 1 }]],
  119: [[MajlisS, { focus: 'faisal', fe: 'grieving', fgest: 'chest', ftalk: 1, v: 2 }]],
  120: [[MajlisS, { focus: 'noura', ne: 'determined', ng2: 'chest', ntalk: 1, w: 'screen', v: 0 }]],
  121: [[MajlisS, { focus: 'all', ne: 'determined', ntalk: 1, v: 3 }]],
  122: [[MajlisS, { focus: 'father', sign: true, w: 'faisal', v: 0, tags: [{ text: 'Faisal repays', x: 0.7, y: 0.2, w: 'repay' }] }]],
  // 19. what remained
  123: [[CardS, { ar: 'بعد سنة', glow: '#FFC93C', v: 1, big: { text: '1 YEAR LATER', w: 'year', y: 0.75 } }]],
  124: [[ParkS, { k: 'noon', sale: true, cast: [{ who: F, x: 400, e: 'neutral', g: 'chin' }], v: 0 }], [RoomS, { room: 'office', props: ['desk'], night: true, cast: [{ who: F, x: -260, e: 'worried', g: 'chin', flip: true }], at: 'second', v: 2 }]],
  125: [[ParkS, { k: 'morning', cast: [{ who: F, x: -300, e: 'tender', g: 'point', talk: true }, { who: 'salem', x: 100, e: 'warm' }, { who: 'jood', x: 320, e: 'happy' }], v: 1 }]],
  126: [[RoadS, { k: 'morning', small: true, carx: 200, noura: 'tyre', cheer: true, v: 0 }], [RoadS, { k: 'morning', small: true, carx: 200, noura: 'stand', e: 'proud', cheer: true, at: 'five', v: 2, big: { text: '5 MIN', w: 'five', x: 0.75 } }]],
  127: [[ScreenS, { mode: 'bank', from: 0, to: 3200, title: 'NOURA · HOUSE', side: N, e: 'proud', v: 1 }]],
  128: [[RoomS, { room: 'lecture', cast: [{ who: 'hind', x: -600, e: 'determined', g: 'point', flip: true, talk: true }], v: 0 }]],
  // 20. ending
  129: [[CardS, { heart: 'break', glow: '#6A55A8', v: 0 }]],
  130: [[CarParkS, { e: 'tender', v: 1 }]],
  131: [[BootS, { lift: 1, bag: 0, v: 2 }]],
  132: [[RoadS, { k: 'night', flat: 'cue', drive: true, bang: true, w: 'burst', v: 0 }]],
  133: [[CardS, { q: true, glow: '#FFC93C', v: 1, stamp: { text: 'SECOND CHANCE?', w: 'chance', y: 0.2 } }]],
  134: [[RoadS, { k: 'dawn', small: true, drive: true, kids: true, v: 3 }]],
  135: [[RoadS, { k: 'dawn', empty: true, v: 0 }], [BootS, { lift: 1, buzz: 1, at: 'phone', v: 1 }]],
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
