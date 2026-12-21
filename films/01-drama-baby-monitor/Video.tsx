// The Baby Monitor: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// (`at`) or half way through the sentence. An empty list keeps the shot before running (for very short lines).
// Shot templates are in shots.tsx, the cast and sets in dramakit.tsx and kit21.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { BankT, Bed, Card, CafeT, Drive, Living, MajlisT, MirrorT, Nurse, O, Screen, ShopT, Sketch, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const N = (e = 'neutral', more: any = {}) => ({ k: 'noura', x: 380, emo: e, ...more });
const Fh = (e = 'warm', more: any = {}) => ({ k: 'fahad', x: -380, emo: e, ...more });
const HESSA_SEAT = [{ k: 'abuhessa', x: -700, emo: 'warm' }, { k: 'fahad', x: -100, emo: 'proud' }, { k: 'hessa', x: 600, emo: 'determined' }];

const beats: Record<number, B[]> = {
  // 1. introduction (hook: the monitor speaks in the first second)
  1: [[Bed, { pose: 'sit', level: 1, man: true, close: true, emo: 'shocked', v: 0, stamp: { text: '3:00 AM', w: 'three', x: 0.78, y: 0.2 } }], [Nurse, { who: 'fahad', camview: true, at: 'love', v: 1 }]],
  2: [[Bed, { pose: 'sit', level: 0.7, emo: 'shocked', v: 2 }]],
  3: [[Nurse, { who: 'fahad', v: 0, name: { name: 'FAHAD', sub: 'her husband', w: 'fahad' } }]],
  4: [[Nurse, { who: 'none', close: true, turn: true, v: 3, big: { text: '3 MONTHS', w: 'three', y: 0.08 } }]],
  5: [[Card, { icon: 'q', glow: '#D7263D' }]],
  6: [[Card, { ar: ['قصةٌ من', 'نسجِ الخيال'], glow: '#B06AE0' }]],
  // 2. a quiet home
  7: [[Living, { night: 0, frame: true, who: [Fh('happy', { x: -250 }), N('happy', { x: 250 })], v: 0, big: { text: '5 YEARS', w: 'five', y: 0.07 } }]],
  8: [[Sketch, { dream: true, v: 0, name: { name: 'NOURA', sub: 'draws abayas', w: 'abayas' } }]],
  9: [[Nurse, { who: 'noura', night: 0, v: 1, name: { name: 'SALEM', sub: 'their first child', w: 'salem' } }]],
  10: [[Living, { night: 0, who: [Fh('proud', { talk: true, hold: 'monitor' }), N('happy')], v: 2 }], [Card, { icon: 'monitor', level: 0.2, at: 'camera', tags: [{ text: 'camera', x: 0.3, y: 0.2, w: 'camera' }, { text: 'speaker', x: 0.72, y: 0.2, w: 'speaker' }] }]],
  11: [[Nurse, { who: 'none', night: 0, close: true, v: 0 }], [Living, { night: 0, close: true, cx: -300, who: [Fh('warm', { talk: true })], at: 'said', v: 1 }]],
  12: [[Living, { night: 0, close: true, cx: 300, who: [N('tender')], v: 3 }]],
  // 3. sleepless nights
  13: [[Card, { clock: [1, 0], spin: true, glow: '#3A5AB0' }]],
  14: [[Nurse, { who: 'noura', emo: 'worried', v: 0, big: { text: 'EVERY 2 HRS', w: 'two', y: 0.07 } }]],
  15: [[Living, { night: 0.9, who: [Fh('warm', { talk: true }), N('tender')], v: 1, tags: [{ text: 'the majlis', x: 0.2, y: 0.2, w: 'majlis' }] }]],
  16: [[Living, { night: 0.9, close: true, cx: -300, who: [Fh('warm', { talk: true })], v: 0 }]],
  17: [[Living, { night: 0.9, close: true, cx: 300, who: [N('warm', { nodAt: 'glad' })], v: 2 }]],
  18: [[Bed, { pose: 'lie', sleep: true, level: 0, v: 1 }]],
  // 4. the voice
  19: [[Bed, { pose: 'lie', level: 'cue', w: 'faint', v: 0 }]],
  20: [[Bed, { pose: 'rise', level: 0.5, w: 'lifted', emo: 'worried', close: true, v: 3 }]],
  21: [[Nurse, { who: 'fahad', camview: true, v: 0 }]],
  22: [[Bed, { pose: 'sit', level: 0.6, emo: 'scared', close: true, v: 2 }]],
  23: [[Nurse, { who: 'fahad', v: 1, close: true }]],
  24: [[Nurse, { who: 'fahad', turn: true, v: 3, stamp: { text: 'IT HEARS EVERYTHING', w: 'everything', y: 0.2 } }]],
  25: [[Nurse, { who: 'fahad', close: true, emo: 'tender', v: 0, tags: [{ text: 'Hessa', x: 0.72, y: 0.22, w: 'hessa' }] }]],
  26: [[Nurse, { who: 'fahad', laugh: true, w: 'laughed', v: 2 }], [Bed, { pose: 'sit', level: 1, emo: 'shocked', close: true, at: 'knows', v: 0, stamp: { text: 'SHE KNOWS NOTHING', w: 'nothing', y: 0.2 } }]],
  // 5. the other face
  27: [[Card, { clock: [3, 10], spin: true, glow: '#2A3A8A' }]],
  28: [[Living, { night: 0, table: 'breakfast', tableX: 0, who: [Fh('happy', { x: -450 }), N('neutral', { x: 450, hold: 'baby' })], v: 0 }]],
  29: [[Living, { night: 0, close: true, cx: -350, who: [Fh('warm', { talk: true })], v: 1 }]],
  30: [[Living, { night: 0, close: true, cx: 350, who: [N('determined', { hold: 'baby' })], v: 2 }]],
  31: [[Living, { night: 0, close: true, cx: -350, who: [Fh('happy')], v: 0 }], [Nurse, { who: 'fahad', camview: true, close: true, at: 'one', v: 3 }]],
  32: [[Card, { ar: ['من هي حصة؟'], glow: '#D7263D' }]],
  // 6. the memory
  33: [[Bed, { pose: 'sit', night: 1, level: 0, close: true, emo: 'determined', v: 1 }]],
  34: [[Screen, { mode: 'log', v: 0 }]],
  35: [[Screen, { mode: 'log', v: 2, big: { text: '1 - 3 AM', w: 'one', y: 0.06 } }]],
  36: [[Nurse, { who: 'fahad', v: 1, big: { count: [0, 93], sub: 'nights', w: 'ninety', y: 0.06 } }]],
  37: [[Nurse, { who: 'fahad', camview: true, emo: 'happy', v: 0, tags: [{ text: 'new house', x: 0.3, y: 0.25, w: 'house' }, { text: 'wedding', x: 0.7, y: 0.25, w: 'wedding' }] }]],
  38: [[Nurse, { who: 'fahad', close: true, emo: 'proud', v: 2, stamp: { text: 'HER CAR', w: 'car', y: 0.22 } }]],
  39: [[Screen, { mode: 'log', v: 3, stamp: { text: 'SAVED', w: 'saved', x: 0.75, y: 0.3 } }]],
  // 7. Thursday trips
  40: [[Bed, { pose: 'sit', night: 0.3, level: 0, mon: false, close: true, emo: 'determined', v: 0 }]],
  41: [[Drive, { map: true, v: 0, big: { text: 'THURSDAYS', w: 'thursday', y: 0.06 } }]],
  42: [[MirrorT, { spray: true, w: 'perfume', v: 0 }], [Living, { night: 0.2, table: 'tea', close: true, who: [], at: 'phone', v: 1, tags: [{ text: 'face down', x: 0.5, y: 0.2, w: 'face' }] }]],
  43: [[Living, { night: 0.2, close: true, cx: 300, who: [N('tender')], v: 3 }]],
  44: [[Living, { night: 0.2, close: true, cx: 300, who: [N('determined')], v: 0, stamp: { text: 'TO KNOW', w: 'know', y: 0.22 } }]],
  45: [[Card, { ar: ['حصة'], glow: '#4A7AE0', big: { text: 'ONLY A NAME', w: 'name', y: 0.72 } }]],
  // 8. Fahad's mother
  46: [[Living, { night: 0, wall: '#C9B08A', who: [{ k: 'ummfahad', x: -350, emo: 'happy', hold: 'baby' }, N('warm', { walkIn: 400 })], v: 1, name: { name: 'UMM FAHAD', sub: "Fahad's mother", w: 'mother' } }]],
  47: [[Living, { night: 0, wall: '#C9B08A', close: true, cx: -350, who: [{ k: 'ummfahad', x: -350, emo: 'tender', hold: 'baby', act: 'rock', talk: true }], v: 0 }]],
  48: [[Living, { night: 0, wall: '#C9B08A', table: 'tea', who: [{ k: 'ummfahad', x: -450, emo: 'warm' }, N('happy', { x: 450, talk: true })], v: 2 }]],
  49: [[Living, { night: 0, wall: '#C9B08A', close: true, cx: -450, who: [{ k: 'ummfahad', x: -450, emo: 'worried', talk: true }], v: 1 }]],
  50: [],
  51: [[Living, { night: 0, wall: '#C9B08A', close: true, cx: 400, who: [N('warm', { x: 400, hold: 'tea' })], v: 3 }]],
  52: [[Card, { glow: '#D7263D', stamp: { text: 'LIES TO HIS MOTHER TOO', w: 'mother', y: 0.45, rot: -6 } }]],
  // 9. the second user
  53: [[Screen, { mode: 'settings', who: 'HESSA', v: 0 }]],
  54: [[Screen, { mode: 'settings', who: 'HESSA', v: 2, stamp: { text: 'SHARED', w: 'shared', x: 0.25, y: 0.3 } }]],
  55: [[Nurse, { who: 'none', turn: true, camview: true, v: 1 }]],
  56: [[Nurse, { who: 'none', close: true, turn: true, v: 0, tags: [{ text: 'watched', x: 0.7, y: 0.2, w: 'watching' }] }]],
  57: [[Living, { night: 0.6, who: [N('grieving', { x: 0 })], v: 2 }]],
  58: [[Screen, { mode: 'settings', who: 'HESSA', v: 3, tags: [{ text: 'one email', x: 0.75, y: 0.75, w: 'email' }] }]],
  // 10. the message
  59: [[Screen, { mode: 'chat', bg: 'room', night: 0.4, chat: [{ me: true, text: '...' }], v: 0 }]],
  60: [[Screen, { mode: 'chat', bg: 'room', night: 0.4, chat: [{ me: true, text: 'I am his mother' }], v: 1 }]],
  61: [[Card, { clock: [5, 0], spin: false, glow: '#3A5AB0', big: { text: '1 HOUR', w: 'hour', y: 0.08 } }]],
  62: [[Screen, { mode: 'chat', bg: 'room', night: 0.3, chat: [{ me: true, text: 'I am his mother' }, { text: 'Who are you?' }, { text: 'He is an orphan' }], v: 2 }]],
  63: [],
  64: [[Living, { night: 0.3, close: true, who: [N('happy', { x: 0, emo: 'grieving' })], v: 0 }]],
  65: [[Card, { icon: 'two', glow: '#B06AE0', stamp: { text: 'LIED TO TWO', w: 'two', y: 0.15 } }]],
  // 11. the café
  66: [[CafeT, { eN: 'determined', eH: 'worried', v: 0 }]],
  67: [[CafeT, { eH: 'worried', photo: true, close: 'h', v: 1, name: { name: 'HESSA', sub: 'the other woman', w: 'hessa' } }]],
  68: [[CafeT, { eH: 'worried', talkH: true, close: 'h', v: 2, stamp: { text: '"DIVORCED"', w: 'divorced', y: 0.2 } }]],
  69: [[CafeT, { eH: 'tender', talkH: true, v: 3 }]],
  70: [[CafeT, { eN: 'determined', phoneN: true, earbud: true, close: 'n', v: 0 }]],
  71: [],
  72: [[CafeT, { spill: true, w: 'spilled', earbud: true, close: 'h', v: 1 }]],
  // 12. Hessa's story (flashback)
  73: [[CafeT, { eH: 'grieving', talkH: true, close: 'h', v: 2, big: { text: '4 MONTHS AGO', w: 'four', y: 0.07 } }]],
  74: [[BankT, { walk: true, v: 0, tags: [{ text: 'every Thursday', x: 0.3, y: 0.2, w: 'thursday' }] }]],
  75: [[BankT, { gift: true, w: 'gift', eH: 'happy', v: 1 }]],
  76: [[BankT, { showPhone: true, eF: 'grieving', v: 2 }], [Card, { icon: 'monitor', at: 'sister', level: 0.1 }]],
  77: [[BankT, { cry: true, w: 'cried', eH: 'tender', talkH: true, v: 3 }]],
  78: [[Card, { stamp: { text: 'A BIG LIE', w: 'lie', y: 0.45, rot: -8 }, glow: '#D7263D' }]],
  // 13. the engagement
  79: [[CafeT, { eH: 'worried', eN: 'neutral', v: 0 }]],
  80: [[CafeT, { eH: 'worried', talkH: true, close: 'h', v: 1, stamp: { text: 'NEXT THURSDAY', w: 'thursday', y: 0.2 } }]],
  81: [[CafeT, { eH: 'grieving', talkH: true, v: 2 }]],
  82: [[CafeT, { eH: 'grieving', eN: 'determined', dusk: 0.6, v: 3 }]],
  83: [[CafeT, { eH: 'grieving', close: 'h', v: 0 }], [CafeT, { eN: 'determined', close: 'n', at: 'noura', v: 1 }]],
  84: [[CafeT, { eN: 'determined', talkN: true, close: 'n', v: 2 }]],
  // 14. the plan
  85: [[Living, { night: 0.8, who: [N('determined', { x: 0 })], v: 0, stamp: { text: 'THE WHOLE TRUTH', w: 'truth', y: 0.2 } }]],
  86: [[Card, { icon: 'monitor', level: 0.9 }]],
  87: [[Card, { icon: 'two', glow: '#4A7AE0' }]],
  88: [[Screen, { mode: 'chat', bg: 'room', night: 0.8, chat: [{ me: true, text: 'Thursday' }, { text: 'Yes' }, { me: true, text: '10 minutes' }], v: 1 }]],
  89: [[MajlisT, { seat: [{ k: 'hessa', x: 200, emo: 'warm' }], v: 0 }]],
  90: [[Drive, { map: true, v: 2, big: { text: '+10 MIN', w: 'ten', y: 0.06 } }]],
  // 15. the password
  91: [[Living, { night: 0.7, who: [Fh('neutral', { hold: 'phone' }), N('neutral')], v: 0 }]],
  92: [[Screen, { mode: 'warn', bg: 'room', night: 0.7, v: 1 }], [Living, { night: 0.7, close: true, cx: -380, who: [Fh('worried', { talk: true, hold: 'phone' })], at: 'asked', v: 2 }]],
  93: [[Living, { night: 0.7, close: true, cx: 380, who: [N('neutral')], v: 0 }]],
  94: [[Living, { night: 0.7, close: true, cx: 380, who: [N('warm', { talk: true })], v: 3 }]],
  95: [[Living, { night: 0.7, who: [Fh('neutral', { hold: 'phone', nodAt: 'nodded' }), N('neutral')], v: 1 }]],
  96: [[Living, { night: 0.7, close: true, cx: 380, who: [N('determined')], v: 2 }]],
  // 16. the last night
  97: [[Living, { night: 0.8, carpet: true, who: [Fh('happy', { x: -150 }), N('tender', { x: 600 })], v: 0 }]],
  98: [[Living, { night: 0.8, carpet: true, close: true, cx: -50, who: [Fh('happy', { x: -150, talk: true })], v: 1 }]],
  99: [[Living, { night: 0.8, close: true, cx: 600, who: [N('grieving', { x: 600 })], v: 2 }]],
  100: [[Bed, { pose: 'sit', night: 0.9, mon: false, close: true, emo: 'grieving', v: 0 }]],
  101: [[Card, { ar: ['الكرامة لا تُطلب', 'الكرامة تُؤخذ'], arSize: 104, glow: '#E8B84A' }]],
  102: [[Bed, { pose: 'sit', level: 'cue', w: 'whispered', man: true, close: true, emo: 'determined', v: 3, tags: [{ text: 'good night, Hessa', x: 0.5, y: 0.2, w: 'night' }] }]],
  // 17. Thursday morning
  103: [[MirrorT, { v: 0, stamp: { text: 'THURSDAY', w: 'thursday', y: 0.18 } }]],
  104: [[MirrorT, { spray: true, w: 'sprayed', v: 2 }]],
  105: [[MirrorT, { bag: true, v: 1, tags: [{ text: 'back Saturday', x: 0.3, y: 0.2, w: 'saturday' }] }]],
  106: [[Living, { night: 0, who: [N('warm', { x: 300, g: 'raise' })], v: 0 }]],
  107: [[Drive, { v: 1, big: { text: '1 HOUR LATER', w: 'hour', y: 0.06 } }]],
  108: [[Drive, { mother: true, v: 3 }]],
  // 18. the majlis
  109: [[MajlisT, { seat: HESSA_SEAT, v: 0 }]],
  110: [[MajlisT, { seat: [{ ...HESSA_SEAT[1], g: 'chest' }], cam: [-100, -600, 1400], v: 1 }]],
  111: [[MajlisT, { seat: [{ ...HESSA_SEAT[1], g: 'chest', emo: 'tender', talk: true }], cam: [-100, -600, 1400], v: 2 }]],
  112: [[MajlisT, { seat: [{ ...HESSA_SEAT[0], emo: 'happy' }, HESSA_SEAT[1]], dallahX: -400, cam: [-400, -600, 1800], v: 0 }]],
  113: [[MajlisT, { seat: [{ ...HESSA_SEAT[2], hold: 'phone' }], cam: [600, -600, 1400], v: 3 }]],
  114: [[MajlisT, { seat: [{ ...HESSA_SEAT[0], emo: 'happy', talk: true }, HESSA_SEAT[1], HESSA_SEAT[2]], v: 1 }]],
  115: [[MajlisT, { seat: HESSA_SEAT, door: 'knock', w: 'knock', v: 2 }]],
  // 19. the entrance
  116: [[MajlisT, { seat: HESSA_SEAT, door: 'open', w: 'walked', cam: [400, -560, 2900], v: 0 }]],
  117: [[MajlisT, { seat: [HESSA_SEAT[1]], cupDrop: 'fell', cam: [-100, -600, 1400], v: 1 }]],
  118: [[MajlisT, { seat: [{ ...HESSA_SEAT[2], talk: true }], cam: [600, -600, 1400], v: 2, stamp: { text: 'NEPHEW?', w: 'nephew', y: 0.22 } }]],
  119: [[MajlisT, { seat: [{ ...HESSA_SEAT[1], emo: 'scared' }], cam: [-100, -600, 1300], v: 0 }]],
  120: [[MajlisT, { seat: [HESSA_SEAT[2]], phoneUp: 'raised', cam: [600, -600, 1500], v: 3 }]],
  121: [[MajlisT, { seat: [{ ...HESSA_SEAT[0], emo: 'shocked' }, { ...HESSA_SEAT[1], emo: 'scared' }, HESSA_SEAT[2]], phoneUp: 'own', door: 'in', v: 1, stamp: { text: 'SHE KNOWS NOTHING', w: 'nothing', y: 0.2 } }]],
  // 20. the fall
  122: [[MajlisT, { seat: [{ ...HESSA_SEAT[0], emo: 'determined' }, { ...HESSA_SEAT[1], emo: 'scared' }], stand: 'stood', cam: [-400, -620, 1900], v: 0 }]],
  123: [[MajlisT, { seat: [{ ...HESSA_SEAT[0], emo: 'determined', talk: true, g: 'point' }], stand: 'said', cam: [-700, -700, 1400], v: 2 }]],
  124: [[MajlisT, { seat: [{ ...HESSA_SEAT[2], turn: 0.5 }], ring: 'returned', cam: [400, -600, 1500], v: 1 }]],
  125: [[MajlisT, { seat: [{ ...HESSA_SEAT[1], emo: 'worried', talk: true, g: 'reach', turn: 0.5 }], cam: [-100, -600, 1400], v: 3 }]],
  126: [[MajlisT, { seat: [], door: 'in', cam: [1450, -620, 1300], eN: 'determined', v: 0 }]],
  127: [[Drive, { mother: true, v: 1 }]],
  128: [[Card, { ar: ['الآن أخذتِها'], glow: '#E8B84A' }]],
  // 21. after the storm
  129: [[Screen, { mode: 'calls', calls: 40, bg: 'room', night: 0.9, v: 0 }]],
  130: [[Bed, { pose: 'sit', night: 0.9, mon: false, close: true, emo: 'determined', v: 2 }]],
  131: [[MajlisT, { seat: [{ k: 'abufahad', x: -900, emo: 'worried' }, { k: 'fahad', x: -350, emo: 'grieving' }, { k: 'mother', x: 300, emo: 'determined' }, { k: 'noura', x: 850, emo: 'determined' }], night: 0.1, v: 0, big: { text: '1 WEEK LATER', w: 'week', y: 0.06 } }]],
  132: [[MajlisT, { seat: [{ k: 'abufahad', x: -900, emo: 'grieving', talk: true }], night: 0.1, cam: [-900, -600, 1400], v: 1 }]],
  133: [[MajlisT, { seat: [{ k: 'noura', x: 850, emo: 'determined', talk: true }], night: 0.1, cam: [850, -600, 1400], v: 2 }]],
  134: [[Drive, { v: 3, color: '#E8E4DC' }]],
  // 22. what remained
  135: [[ShopT, { v: 0, big: { text: '6 MONTHS ON', w: 'six', y: 0.06 } }]],
  136: [[ShopT, { v: 1, cx: -800, cw: 1800 }]],
  137: [[ShopT, { hessa: true, v: 2 }]],
  138: [[ShopT, { hessa: true, talkN: true, v: 3 }]],
  139: [[Living, { night: 0.1, who: [Fh('grieving', { hold: 'baby', x: -200 })], v: 1 }]],
  140: [[Card, { icon: 'drawer' }]],
  // 23. conclusion
  141: [[Nurse, { who: 'noura', night: 0.9, v: 0 }]],
  142: [[Nurse, { who: 'fahad', camview: true, v: 2 }]],
  143: [[Card, { icon: 'monitor', level: 0 }]],
  144: [[Nurse, { who: 'none', night: 1, v: 1 }]],
  145: [[Card, { icon: 'q', glow: '#B06AE0' }]],
  146: [[Card, { ar: ['جهاز مراقبة الطفل'], glow: '#4A7AE0' }]],
};

const F = (s: number) => Math.round(s * 30);
const LIST: [Shot, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [];
  bs.forEach(([t, o], i) => {
    const s0 = i === 0 ? (LIST.length ? p.start - 0.15 : 0) : Math.max(p.start + 1.3, tw(p.n, o.at, 0.5) - 0.1);
    LIST.push([t({ ...o, n: p.n } as O), s0]);
  });
}

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
