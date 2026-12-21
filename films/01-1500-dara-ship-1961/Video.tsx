// MV Dara, 1961: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the sets in darakit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { Bridge, Card, Court, Deck, Evidence, Father, Hills, Hull, MapS, O, SeaShip, Shore, Title, Ward, Water, Wreck, Yard, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[SeaShip, { k: 'night', lit: 1, v: 0, cw: 2600 }], [SeaShip, { k: 'night', fire: 'grow', w: 'exploded', glow: true, shakeOn: true, v: 2, at: 'exploded', stamp: { text: 'WHO?', w: 'unknown', x: 0.72, y: 0.25 } }]],
  2: [[Card, { clock: [4, 40], big: { text: '8 APRIL 1961', x: 0.68, y: 0.3, w: '8' }, v: 1 }]],
  3: [[Shore, { k: 'night', glow: true, people: 4, v: 0 }], [SeaShip, { k: 'night', fire: 1, glow: true, far: true, v: 3 }]],
  4: [[Card, { floaters: 18, big: { count: [0, 238], sub: 'lives lost', w: '238' }, glow: '#FFB04A' }]],
  5: [[Wreck, { dark: 0.5, v: 1 }], [Card, { q: true, big: { text: '60+ YEARS', y: 0.62, w: '60' } }]],
  6: [[Evidence, { suspects: true, v: 0 }]],
  7: [[SeaShip, { k: 'dusk', lit: 0.8, v: 1, stamp: { text: 'WHY THIS SHIP?', w: 'ship', y: 0.2 } }]],
  8: [[Title, { ar: 'سفينة دارا', en: 'M.V. DARA · 1961' }]],
  // 2. a ship of workers and dreams
  9: [[Yard, { v: 0, tags: [{ text: 'Glasgow', x: 0.25, y: 0.2, w: 'glasgow' }] }], [Yard, { v: 2, big: { text: '1948', x: 0.75, y: 0.1, w: '1948' } }]],
  10: [[SeaShip, { k: 'morning', v: 1, gulls: true, big: { count: [0, 120], suffix: ' m', w: '120', x: 0.3 } }], [SeaShip, { k: 'morning', v: 0, cw: 1600, name: { name: 'BRITISH INDIA S.N. CO.', sub: 'Owner of the Dara', w: 'british' } }]],
  11: [[MapS, { route: 'draw', ship: true, pins: ['bombay', 'dubai', 'basra'], tags: [{ text: 'Bombay', x: 0.78, y: 0.62, w: 'bombay' }, { text: 'The Gulf', x: 0.3, y: 0.3, w: 'gulf' }] }]],
  12: [[Deck, { k: 'noon', mood: 'calm', people: 6, v: 0 }], [Deck, { k: 'noon', mood: 'calm', people: 4, seed: 6, v: 1, tags: [{ text: 'India', x: 0.2, y: 0.25, w: 'india' }, { text: 'Pakistan', x: 0.5, y: 0.2, w: 'pakistan' }, { text: 'The Gulf', x: 0.8, y: 0.25, w: 'gulf' }] }]],
  13: [[Deck, { k: 'peach', mood: 'calm', people: 3, seed: 2, v: 3 }]],
  14: [[SeaShip, { k: 'peach', lit: 0.5, v: 2, gulls: true }]],
  // 3. the last voyage
  15: [[MapS, { route: 'draw', ship: true, pins: ['bombay'], focus: 'bombay', zoom: 2800, big: { text: '23 MARCH', x: 0.3, w: '23' } }], [MapS, { route: 1, pins: ['basra', 'kuwait'], focus: 'gulf', zoom: 2600, v: 1, tags: [{ text: 'Basra', x: 0.3, y: 0.25, w: 'basra' }] }]],
  16: [[MapS, { route: 1, pins: ['kuwait', 'bahrain', 'doha', 'dubai', 'muscat'], focus: 'gulf', zoom: 3000, v: 3 }]],
  17: [[SeaShip, { k: 'morning', coast: true, v: 0, big: { text: '7 APRIL', w: '7', x: 0.72 } }], [SeaShip, { k: 'morning', coast: true, dhows: true, cw: 1700, v: 1, at: 'dubai', tags: [{ text: 'Dubai', x: 0.3, y: 0.3, w: 'dubai' }] }]],
  18: [[Shore, { k: 'morning', people: 3, launch: false, v: 1 }]],
  19: [[SeaShip, { k: 'morning', boats: 4, v: 2, cw: 1900 }], [Water, { k: 'morning', boats: true, v: 0 }]],
  20: [[Deck, { k: 'noon', mood: 'hug', people: 4, seed: 10, v: 0 }], [Deck, { k: 'noon', mood: 'hug', people: 3, seed: 14, v: 2, shore: true }]],
  // 4. the storm
  21: [[SeaShip, { k: 'peach', coast: true, v: 1 }], [SeaShip, { k: 'storm', coast: true, storm: true, v: 0 }]],
  22: [[Deck, { k: 'storm', mood: 'storm', people: 4, seed: 3, v: 0 }], [Water, { k: 'storm', boats: true, v: 3 }]],
  23: [[SeaShip, { k: 'storm', storm: true, cargo: true, shakeOn: true, w: 'struck', v: 1, big: { text: '5:30 PM', x: 0.75, w: '530' } }], [SeaShip, { k: 'storm', storm: true, cw: 1600, v: 0, at: 'struck', stamp: { text: 'CRASH', w: 'struck' } }]],
  24: [[Bridge, { k: 'storm', storm: true, emo: 'worried', v: 0, name: { name: 'CAPT. CHARLES ELSON', sub: 'Master of the Dara', w: 'captain' } }], [Bridge, { k: 'storm', storm: true, emo: 'determined', v: 2 }]],
  25: [[SeaShip, { k: 'storm', storm: true, lightning: true, v: 3, cw: 2600 }]],
  26: [[Deck, { k: 'storm', mood: 'storm', people: 5, seed: 20, v: 1, shore: true, big: { count: [0, 128], sub: 'only came to say goodbye', w: '128', y: 0.06 } }]],
  // 5. a night at sea
  27: [[SeaShip, { k: 'night', storm: true, lit: 1, v: 0 }], [SeaShip, { k: 'night', lit: 1, v: 2, big: { text: '~820 ON BOARD', w: '820', y: 0.06 } }]],
  28: [[SeaShip, { k: 'night', lit: 1, cw: 1300, sx: 0, v: 1 }], [Deck, { k: 'night', mood: 'sad', people: 6, seed: 4, v: 0 }]],
  29: [[Deck, { k: 'night', mood: 'sad', people: 4, seed: 22, v: 3 }]],
  30: [[Card, { clock: [4, 0], v: 2, big: { text: '4:00 AM', x: 0.75, y: 0.4, w: '4' } }], [SeaShip, { k: 'night', lit: 1, v: 1 }]],
  31: [[Bridge, { k: 'night', emo: 'warm', v: 1 }], [SeaShip, { k: 'dawn', lit: 0.7, v: 0, dir: -1 }]],
  32: [[Card, { ship: true, big: { count: [60, 43], sub: 'minutes left', w: '43' }, glow: '#D7263D' }]],
  // 6. the blast
  33: [[SeaShip, { k: 'dawn', fire: 'grow', w: 'blast', glow: true, shakeOn: true, v: 0 }], [Deck, { k: 'dawn', mood: 'smoke', shakeOn: true, people: 4, v: 2, at: 'blast' }]],
  34: [[Hull, { blast: true, w: 'hole', v: 0, big: { text: '~2 METRES', x: 0.72, y: 0.62, w: '2' } }]],
  35: [[Hull, { fire: true, w: 'fire', v: 2 }], [Deck, { k: 'dawn', mood: 'smoke', people: 5, seed: 8, v: 1 }]],
  36: [[Hull, { dark: true, w: 'power', v: 1 }], [Bridge, { k: 'night', spin: true, dark: true, emo: 'shocked', w: 'steering', v: 0 }]],
  37: [[Hull, { fire: true, v: 3, w: 'fuel' }], [SeaShip, { k: 'dawn', fire: 1, glow: true, cw: 1500, v: 0 }]],
  38: [[SeaShip, { k: 'night', fire: 1, lit: 0, glow: true, v: 2, stamp: { text: 'NO LIGHT · NO STEERING', w: 'steering', y: 0.18 } }]],
  // 7. chaos
  39: [[Deck, { k: 'night', mood: 'smoke', people: 2, seed: 30, v: 0, shakeOn: true, w: 'woke' }], [Card, { big: { text: 'AGE 23', sub: 'a young crewman', w: '23' }, v: 1 }]],
  40: [[Deck, { k: 'night', mood: 'panic', people: 6, seed: 1, v: 1, stamp: { text: 'TOTAL CHAOS', w: 'chaos' } }]],
  41: [[SeaShip, { k: 'night', fire: 1, glow: true, storm: true, cw: 1400, v: 3 }], [Deck, { k: 'night', mood: 'smoke', people: 5, seed: 12, v: 0 }]],
  42: [[Bridge, { k: 'night', order: true, officer: true, w: 'abandon', v: 1, stamp: { text: 'ABANDON SHIP', w: 'abandon', y: 0.2 } }]],
  43: [[SeaShip, { k: 'dawn', fire: 1, glow: true, storm: true, v: 0 }]],
  44: [[Deck, { k: 'dawn', mood: 'panic', people: 5, seed: 40, v: 2 }]],
  // 8. lifeboats and the sea
  45: [[Water, { k: 'dawn', lower: true, w: 'capsized', v: 0, big: { text: '6 LIFEBOATS', x: 0.3, w: '6' } }], [Water, { k: 'dawn', lower: true, w: 'capsized', v: 2, at: 'two', stamp: { text: '2 CAPSIZED', w: 'capsized' } }]],
  46: [[Water, { k: 'dawn', jump: true, v: 1 }]],
  47: [[Water, { k: 'dawn', pull: true, seed: 3, w: 'catch', v: 0 }], [Water, { k: 'dawn', pull: true, seed: 9, w: 'catch', v: 3 }]],
  48: [[Card, { floaters: 5, big: { text: '4 DAUGHTERS', sub: 'and their mother', y: 0.1, w: 'four' }, glow: '#FFB04A', v: 0 }]],
  49: [[Card, { floaters: 5, glow: '#7A6AA8', v: 2, big: { text: '3 MONTHS', sub: 'the youngest', y: 0.55, w: '3' } }]],
  50: [[Father, { v: 0 }], [Father, { v: 2 }]],
  // 9. Dubai wakes
  51: [[Shore, { k: 'dawn', glow: true, people: 5, v: 0 }]],
  52: [[Shore, { k: 'dawn', glow: true, launch: true, people: 3, v: 1 }], [SeaShip, { k: 'dawn', fire: 1, glow: true, dhows: true, boats: 3, v: 0, far: true }]],
  53: [[MapS, { pins: ['sharjah', 'ajman', 'uaq', 'dubai'], focus: 'dubai', zoom: 1500, tags: [{ text: 'Sharjah', x: 0.6, y: 0.2, w: 'sharjah' }, { text: 'Ajman', x: 0.75, y: 0.3, w: 'ajman' }, { text: 'Umm Al Quwain', x: 0.7, y: 0.45, w: 'umm' }] }]],
  54: [[Shore, { k: 'dawn', glow: true, launch: true, sheikh: true, people: 3, v: 3, name: { name: 'SHEIKH RASHID BIN SAEED', sub: 'Ruler of Dubai', w: 'rashid' } }]],
  55: [[SeaShip, { k: 'dawn', fire: 1, glow: true, boats: 2, v: 1, tags: [{ text: 'Royal Navy', x: 0.25, y: 0.25, w: 'british' }, { text: 'Germany', x: 0.55, y: 0.2, w: 'germany' }, { text: 'Japan', x: 0.8, y: 0.25, w: 'japan' }] }]],
  56: [[SeaShip, { k: 'dawn', fire: 0.8, glow: true, boats: 5, dhows: true, v: 2, cw: 2800 }]],
  // 10. rescue
  57: [[Water, { k: 'dawn', pull: true, seed: 5, v: 0 }], [Water, { k: 'morning', pull: true, seed: 11, v: 1 }]],
  58: [[Card, { big: { count: [0, 565], sub: 'survived', w: '565' }, glow: '#5AC8A8' }], [Ward, { v: 0 }]],
  59: [[Ward, { v: 1, name: { name: 'AL MAKTOUM HOSPITAL', sub: 'Dubai, 1961', w: 'maktoum' } }]],
  60: [[Ward, { bare: true, v: 2, tags: [{ text: 'Customs offices', x: 0.3, y: 0.2, w: 'customs' }, { text: 'Unfinished hotel', x: 0.7, y: 0.2, w: 'hotel' }] }]],
  61: [[Ward, { helper: true, v: 3 }], [Shore, { k: 'morning', people: 4, v: 2 }]],
  62: [[SeaShip, { k: 'morning', fire: 1, glow: true, list: 4, v: 0 }]],
  // 11. two days of fire
  63: [[SeaShip, { k: 'noon', fire: 1, burnt: 0.8, list: 5, v: 1, big: { text: '2 DAYS', w: '2', x: 0.72 } }], [SeaShip, { k: 'night', fire: 0.8, burnt: 0.9, list: 6, glow: true, v: 0 }]],
  64: [[SeaShip, { k: 'morning', fire: 0.6, burnt: 0.9, list: 6, boats: 2, v: 2, tags: [{ text: 'Royal Navy', x: 0.3, y: 0.2, w: 'british' }, { text: 'US destroyer', x: 0.7, y: 0.2, w: 'american' }] }]],
  65: [[SeaShip, { k: 'morning', fire: 0.3, burnt: 1, list: 8, tow: true, v: 1 }], [SeaShip, { k: 'peach', fire: 0.2, burnt: 1, list: 10, tow: true, v: 3 }]],
  66: [[SeaShip, { k: 'peach', fire: 0.1, burnt: 1, list: 14, tow: true, v: 0, cw: 1700 }]],
  67: [[SeaShip, { k: 'morning', burnt: 1, list: 22, tow: true, v: 2, big: { text: '10 APRIL', w: '10', x: 0.3 } }]],
  68: [[Card, { clock: [9, 20], v: 0, big: { text: '9:20 AM', x: 0.75, y: 0.4, w: '920' } }], [SeaShip, { k: 'morning', burnt: 1, list: 28, sink: true, w: 'disappeared', v: 0 }]],
  // 12. the toll
  69: [[Card, { floaters: 24, big: { text: '238', w: '238' }, glow: '#FFB04A', v: 1 }]],
  70: [[MapS, { pins: ['bombay', 'karachi', 'dubai', 'bahrain'], v: 0, tags: [{ text: '19 officers', x: 0.25, y: 0.15, w: '19' }, { text: '113 crew', x: 0.75, y: 0.15, w: '113' }] }]],
  71: [[SeaShip, { k: 'dusk', burnt: 0.5, lit: 0.6, v: 1, stamp: { text: 'WORST SINCE TITANIC', w: 'titanic', y: 0.2, rot: -6 } }]],
  72: [[Wreck, { dark: 0.5, v: 0 }]],
  73: [[Hull, { blast: true, w: 'exploded', v: 3, stamp: { text: 'WHY?', w: 'why', x: 0.75 } }]],
  74: [[SeaShip, { k: 'storm', storm: true, lit: 0.8, v: 2 }], [Hull, { blast: true, v: 0, w: 'hole' }]],
  // 13. the court
  75: [[Court, { who: 'judge', v: 0, big: { text: '1962', w: 'year', x: 0.82, y: 0.06 } }]],
  76: [[Court, { who: 'clerk', v: 1, big: { text: '15 DAYS', w: '15', x: 0.2, y: 0.06 } }]],
  77: [[Wreck, { dark: 0.2, v: 0, dx: -300 }], [Wreck, { dark: 0.3, v: 2, dx: 100 }]],
  78: [[Court, { who: 'divers', v: 2, stamp: { text: 'NOT AN ENGINE FAULT', w: 'engine', y: 0.2 } }]],
  79: [[Court, { who: 'judge', v: 3 }], [Evidence, { tray: true, v: 0, stamp: { text: 'ANTI-TANK MINE?', w: 'mine', y: 0.22 } }]],
  80: [[Evidence, { suspects: true, file: true, v: 1, stamp: { text: 'PERSONS UNKNOWN', w: 'unknown' } }]],
  // 14. the Gulf in those years
  81: [[MapS, { route: 1, pins: ['dubai', 'muscat', 'bahrain'], v: 1, big: { text: '1961', w: '1961', y: 0.06 } }]],
  82: [[MapS, { uk: true, focus: 'dubai', zoom: 2200, v: 0, tags: [{ text: 'Under British protection', x: 0.5, y: 0.15, w: 'british' }] }]],
  83: [[SeaShip, { k: 'peach', gulls: true, v: 1 }], [MapS, { route: 'draw', ship: true, v: 2 }]],
  84: [[MapS, { oman: true, focus: 'oman', zoom: 2400, v: 0 }], [Hills, { v: 0, big: { text: '1957-1959', w: 'war', y: 0.06 } }]],
  85: [[Hills, { v: 1, k: 'dusk' }], [Hills, { v: 3, smoke: true }]],
  86: [[Hills, { v: 2, smoke: true, k: 'dusk' }], [MapS, { blasts: true, focus: 'gulf', zoom: 3000, v: 1 }]],
  // 15. who is accused?
  87: [[Court, { who: 'lawyer', v: 0, name: { name: 'SIR JOHN HOBSON', sub: 'Solicitor General', w: 'british' } }], [Court, { who: 'lawyer', v: 2, stamp: { text: 'DELIBERATE', w: 'deliberate' } }]],
  88: [[Court, { who: 'lawyer', v: 1 }], [MapS, { oman: true, focus: 'oman', zoom: 2600, v: 3 }]],
  89: [[Evidence, { file: true, v: 0, stamp: { text: 'NO CLAIM · NO TRIAL', w: 'tried' } }]],
  90: [[Evidence, { suspects: true, v: 2 }]],
  91: [[MapS, { route: 1, pins: ['dubai', 'muscat'], focus: 'oman', zoom: 2200, v: 1, tags: [{ text: 'Next port: Muscat', x: 0.6, y: 0.3, w: 'muscat' }] }]],
  92: [[Wreck, { dark: 0.6, v: 3 }]],
  // 16. was it a bomb at all?
  93: [[Card, { q: true, v: 0 }]],
  94: [[Evidence, { tray: true, v: 1, stamp: { text: 'NO FORENSIC PROOF', w: 'evidence' } }]],
  95: [[Hull, { blast: true, v: 2 }], [Wreck, { v: 1, dx: 0 }]],
  96: [[Evidence, { suspects: true, file: true, open: true, v: 3 }]],
  97: [[Court, { who: 'judge', v: 2 }], [Evidence, { file: true, v: 1 }]],
  98: [[Evidence, { file: true, open: true, v: 0, stamp: { text: 'CASE OPEN', w: 'open' } }]],
  // 17. years of bombs
  99: [[MapS, { focus: 'gulf', zoom: 3200, v: 0 }]],
  100: [[MapS, { blasts: true, focus: 'gulf', zoom: 3200, v: 1, big: { text: '1959 - 1962', w: '1959', y: 0.06 } }]],
  101: [[SeaShip, { k: 'noon', lit: 0.3, v: 2, name: { name: 'S.S. DWARKA', sub: 'Targeted 3 times', w: 'dwarka' } }]],
  102: [[MapS, { pins: ['doha', 'sharjah'], focus: 'gulf', zoom: 2200, v: 3, tags: [{ text: '16 aboard', x: 0.5, y: 0.2, w: '16' }] }], [Card, { q: true, v: 1 }]],
  103: [[MapS, { pins: ['bahrain'], focus: 'gulf', zoom: 1800, v: 0, stamp: { text: 'MAILBAG BOMB', w: 'mailbag' } }]],
  104: [[Evidence, { suspects: true, v: 1 }], [Evidence, { file: true, open: true, v: 2 }]],
  105: [[SeaShip, { k: 'morning', coast: true, dhows: true, v: 0 }]],
  // 18. what remains
  106: [[Evidence, { file: true, v: 3 }]],
  107: [[Card, { big: { text: 'NO NAME · NO TRIAL', w: 'name' }, v: 2 }]],
  108: [[Wreck, { v: 0, diver: false, big: { text: '15 M DEEP', w: '15', y: 0.06 } }], [Wreck, { v: 1 }]],
  109: [[Wreck, { v: 2, plate: true }]],
  110: [[Wreck, { v: 3, dx: -200 }]],
  111: [[Card, { floaters: 14, v: 1, big: { text: '60 YEARS', w: '60', y: 0.06 } }]],
  112: [[Evidence, { list: true, hi: 7, v: 0 }]],
  // 19. ending
  113: [[SeaShip, { k: 'morning', gulls: true, lit: 0.4, v: 1 }], [Deck, { k: 'morning', mood: 'calm', people: 5, seed: 7, v: 0 }]],
  114: [[SeaShip, { k: 'dusk', lit: 0.8, v: 0, cw: 2600 }]],
  115: [[SeaShip, { k: 'dawn', fire: 1, glow: true, dhows: true, boats: 5, v: 2, far: true }]],
  116: [[Card, { floaters: 20, glow: '#7A6AA8', v: 0 }]],
  117: [[Card, { floaters: 20, big: { text: '238', w: '238' }, v: 2 }], [Wreck, { dark: 0.6, diver: false, v: 0 }]],
  118: [[Wreck, { dark: 0.8, diver: false, v: 2 }], [Card, { q: true, glow: '#D7263D', v: 1 }]],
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
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
