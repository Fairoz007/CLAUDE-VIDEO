// Bani Bu Ali 1820-1821: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in bbkit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Battle, Beach, Camp, Card, Close, Deck, MapS, March, O, Oasis, Prop, Room, SeaShip, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const ELD = [['elder', 'refuse', 250], ['chief', 'listen', 520], [-3, 'stand', 800]];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the charge is already moving at frame 0)
  1: [[Battle, { mode: 'charge', w: 'a', v: 0, lineX: -800, cw: 2300 }], [Close, { kind: 'sword', i: 3, v: 2, at: 'heart', big: { text: 'OMAN', w: 'oman', x: 0.75, y: 0.1 } }]],
  2: [[MapS, { focus: 'oman', zoom: 2600, pins: ['bba'], jaalan: true, w: 'desert', big: { text: '1820', sub: 'November', w: 'november', x: 0.75, y: 0.08 } }]],
  3: [[Battle, { mode: 'wait', v: 1, w: 'line' }], [Oasis, { k: 'morning', at: 'village', v: 0, cx: 200 }]],
  4: [[Close, { kind: 'sword', i: 1, v: 3 }], [Prop, { kind: 'arms', at: 'swords', v: 1, stamp: { text: 'SWORDS AND SHIELDS', w: 'shields', y: 0.22 } }]],
  5: [[Battle, { mode: 'break', v: 2, w: 'lost' }], [Battle, { mode: 'guns', at: 'guns', v: 0, stamp: { text: 'ALL GUNS LOST', w: 'guns', y: 0.22 } }]],
  6: [[Title, { ar: 'بنو بو علي', en: 'BANI BU ALI · 1820' }]],
  // 2. the British sea
  7: [[SeaShip, { k: 'morning', ships: 3, sail: true, v: 0, name: { name: 'EAST INDIA COMPANY', sub: 'British ships in the Gulf', w: 'east' } }]],
  8: [[SeaShip, { k: 'dusk', ships: 2, fort: 'burn', w: 'struck', v: 1, big: { text: '1819', w: 'nineteen', x: 0.75, y: 0.1 }, tags: [{ text: 'Ras al-Khaimah', x: 0.25, y: 0.3, w: 'ras' }] }]],
  9: [[Deck, { k: 'noon', coast: true, who: [['off0', 'tell', -200], [2, 'stand', 350]], v: 0, stamp: { text: 'STOP PIRACY', w: 'piracy', y: 0.22 } }]],
  10: [[Deck, { k: 'peach', letter: true, who: [['off1', 'talk', -450], ['elder', 'nod', 500]], v: 1, big: { text: '1820', w: 'eighteen', x: 0.75, y: 0.1 } }], [Prop, { kind: 'treaty', at: 'signed', v: 0 }]],
  11: [[Prop, { kind: 'treaty', v: 2, w: 'general', tags: [{ text: 'General Treaty', x: 0.5, y: 0.75, w: 'general' }] }], [MapS, { focus: 'gulf', zoom: 3000, pins: ['rak', 'muscat'], at: 'power', v: 1, stamp: { text: '150 YEARS', w: 'century', y: 0.2 } }]],
  12: [[MapS, { focus: 'gulf', zoom: 3200, routes: { rak: 'draw' }, pins: ['rak', 'muscat'], v: 2, w: 'patrolled' }]],
  13: [[SeaShip, { k: 'gold', ships: 2, coast: true, v: 3, gulls: true }], [March, { k: 'gold', sepoys: 0, levies: 0, at: 'desert', v: 1, palms: true, who: [[-2, 'stand', 200, 160]] }]],
  // 3. Ja'alan
  14: [[MapS, { focus: 'oman', zoom: 2400, pins: ['muscat', 'sur'], jaalan: true, w: 'jaalan', v: 0, tags: [{ text: "Ja'alan", x: 0.62, y: 0.7, w: 'jaalan' }] }]],
  15: [[March, { k: 'morning', sepoys: 0, levies: 0, v: 2, cw: 2600 }], [Oasis, { k: 'morning', at: 'falaj', v: 1, fort: false, cx: -300 }]],
  16: [[Oasis, { k: 'morning', v: 0, who: [[-1, 'walk', -900], [-2, 'talk', 200], [-4, 'nod', 520]], name: { name: 'BILAD BANI BU ALI', sub: "Ja'alan, Oman", w: 'bilad' } }]],
  17: [[Oasis, { k: 'noon', v: 3, who: [[-5, 'guard', -500], ['chief', 'proud', 0], [-6, 'guard', 500]], w: 'swords' }], [Close, { kind: 'sword', i: 6, at: 'swords', v: 1 }]],
  18: [[Oasis, { k: 'gold', v: 1, who: [[-7, 'walk', -1000], ['oldman', 'talk', 300]], kids: true, kx: 600, cx: 150 }]],
  19: [[MapS, { focus: 'jaalan', zoom: 1600, pins: ['bba', 'sur', 'jinz'], v: 3, labels: true, tags: [{ text: 'Old alliances', x: 0.3, y: 0.3, w: 'alliances' }, { text: 'Older feuds', x: 0.7, y: 0.3, w: 'feuds' }] }]],
  20: [[Oasis, { k: 'dusk', v: 2, who: [['elder', 'refuse', -250], ['chief', 'proud', 250]], w: 'ruled' }]],
  // 4. Sayyid Said
  21: [[SeaShip, { k: 'morning', ships: 0, coast: true, fort: true, v: 0, cx: -400 }], [Room, { kind: 'majlis', at: 'sayyid', who: [['said', 'proud', 0], [-8, 'stand', 520]], v: 1, name: { name: 'SAYYID SAID BIN SULTAN', sub: 'Ruler of Muscat', w: 'sayyid' } }]],
  22: [[SeaShip, { k: 'gold', ships: 0, dhows: true, v: 1 }], [MapS, { focus: 'all', zoom: 4600, pins: ['muscat'], at: 'africa', v: 2, tags: [{ text: 'To Africa', x: 0.25, y: 0.75, w: 'africa' }] }]],
  23: [[Room, { kind: 'majlis', who: [['said', 'talk', -280], ['off0', 'nod', 300]], v: 2, w: 'friend' }]],
  24: [[Oasis, { k: 'noon', v: 0, who: [['chief', 'refuse', -200], [-1, 'guard', 250], [-2, 'guard', 550]], stamp: { text: 'OPEN REVOLT', w: 'revolt', y: 0.22 } }]],
  25: [[Oasis, { k: 'peach', v: 3, who: [['elder', 'angry', -150], [-3, 'listen', 300]] }]],
  26: [[Room, { kind: 'majlis', who: [['said', 'watch', 0]], v: 3, cw: 1500 }]],
  // 5. the messenger
  27: [[SeaShip, { k: 'noon', ships: 1, v: 0, stamp: { text: 'PIRACY?', w: 'piracy', y: 0.22 } }]],
  28: [[SeaShip, { k: 'dusk', ships: 1, coast: true, furl: true, v: 1, name: { name: 'RAS AL-JINZ', sub: 'the eastern tip of Oman', w: 'jinz' } }]],
  29: [[Deck, { k: 'dusk', coast: true, who: [['off2', 'order', -300], ['levy', 'nod', 300]], letter: true, letterX: 0, v: 2 }], [SeaShip, { k: 'dusk', ships: 1, coast: true, swimmer: true, at: 'ashore', furl: true, v: 3, sx: 500 }]],
  30: [[Beach, { k: 'dusk', ships: 1, v: 0 }], [Card, { glow: '#7A2A3A', at: 'killed', v: 1, stamp: { text: 'NEVER CAME BACK', w: 'killed', y: 0.3 } }]],
  31: [[MapS, { focus: 'india', zoom: 3400, pins: ['bombay', 'jinz'], v: 1, w: 'bombay' }], [Room, { kind: 'council', at: 'seat', who: [['clerk', 'read', -300], ['off1', 'shock', 300]], v: 0 }]],
  32: [[Room, { kind: 'council', who: [['off1', 'order', -250], ['clerk', 'nod', 300]], papers: true, v: 2, stamp: { text: 'A SMALL FORCE', w: 'small', y: 0.22 } }]],
  // 6. Thompson
  33: [[Deck, { k: 'morning', who: [['thompson', 'proud', 0]], v: 0, name: { name: 'CAPTAIN T. P. THOMPSON', sub: 'Political agent in the Gulf', w: 'thompson' } }]],
  34: [[MapS, { focus: 'gulf', zoom: 2800, pins: ['qishm'], v: 1, w: 'qishm', tags: [{ text: 'Qishm', x: 0.5, y: 0.3, w: 'qishm' }] }], [Deck, { k: 'morning', who: [['thompson', 'order', -300], [0, 'stand', 200], [1, 'stand', 450]], at: 'garrison', v: 2 }]],
  35: [[Beach, { k: 'morning', ships: 2, boats: true, v: 3, who: [[0, 'walk', -1000], [1, 'walk', -800], [2, 'walk', -600], [3, 'walk', -400]], big: { count: [0, 380], sub: 'sepoys, 6 companies', w: 'three', x: 0.72 } }]],
  36: [[Deck, { k: 'morning', guns: true, who: [['off0', 'stand', -250], ['off2', 'talk', 250]], v: 1, w: 'cannons' }]],
  37: [[Prop, { kind: 'sheets', v: 0, heads: ['ORDERS', 'PIRACY ONLY', 'BOMBAY'], stamp: { text: 'NOT TRIBAL WARS', w: 'wars', y: 0.22 } }]],
  38: [[SeaShip, { k: 'noon', ships: 2, furl: true, boats: true, v: 2, tags: [{ text: 'Sur', x: 0.3, y: 0.3, w: 'sur' }] }], [Beach, { k: 'noon', town: true, ships: 1, at: 'waiting', who: [['said', 'proud', -300], ['levy', 'stand', -40], [-9, 'stand', 220], ['thompson', 'talk', 650]], v: 0 }]],
  // 7. the march
  39: [[Beach, { k: 'noon', town: true, who: [['said', 'talk', -350], ['thompson', 'nod', 350]], v: 1 }], [March, { k: 'noon', sepoys: 0, levies: 6, lx: -1600, at: 'two', v: 2, big: { count: [0, 2000], sub: 'tribesmen', w: 'joined', x: 0.72 } }]],
  40: [[MapS, { focus: 'jaalan', zoom: 1500, pins: ['sur', 'bba'], routes: { march: 'draw' }, w: 'marched', v: 0 }]],
  41: [[March, { k: 'noon', sepoys: 6, levies: 0, hot: true, v: 1, w: 'red' }]],
  42: [[March, { k: 'noon', sepoys: 3, guns: true, gx: -400, v: 0, w: 'dragged' }]],
  43: [[March, { k: 'noon', sepoys: 5, levies: 3, hot: true, v: 3, cw: 2700 }]],
  44: [[March, { k: 'dusk', sepoys: 0, tents: true, palms: true, v: 2, who: [['off0', 'point', -300], [1, 'stand', 100]], name: { name: 'FALAJ AL-MASHAIKH', sub: '8 November 1820', w: 'falaj' } }]],
  45: [[Oasis, { k: 'dusk', v: 1, still: true, cw: 2600 }], [MapS, { focus: 'jaalan', zoom: 1200, pins: ['falaj', 'bba'], routes: { march: 0.8 }, at: 'close', v: 3 }]],
  // 8. the talks
  46: [[Room, { kind: 'tent', who: [['thompson', 'talk', -650], ['said', 'listen', -320], ...ELD], v: 0 }]],
  47: [[Room, { kind: 'tent', who: [['thompson', 'order', -500], ['elder', 'listen', 350]], v: 1, w: 'messenger', stamp: { text: 'HAND OVER THE KILLERS', w: 'killed', y: 0.22 } }]],
  48: [[Room, { kind: 'tent', who: [['thompson', 'order', -500], ['chief', 'shock', 350]], v: 2, w: 'walls' }], [Prop, { kind: 'arms', at: 'weapons', v: 3, stamp: { text: 'HAND OVER THE SWORDS', w: 'weapons', y: 0.22 } }]],
  49: [[Room, { kind: 'tent', who: [['chief', 'refuse', 100], ['elder', 'angry', 420]], v: 3, cw: 1500 }]],
  50: [[Close, { kind: 'sword', i: 4, v: 0, w: 'honour' }], [Card, { swords: true, at: 'honour', v: 1, big: { text: 'HONOUR', w: 'honour', y: 0.4 } }]],
  51: [[Room, { kind: 'tent', who: [['thompson', 'angry', -400], ['said', 'watch', -100], ['chief', 'refuse', 400]], v: 1, stamp: { text: 'TALKS FAILED', w: 'failed', y: 0.22 } }]],
  // 9. the morning
  52: [[March, { k: 'dawn', sepoys: 6, guns: true, gx: -700, v: 0, palms: true }]],
  53: [[Battle, { mode: 'wait', k: 'dawn', v: 1, w: 'line' }]],
  54: [[Battle, { mode: 'wait', k: 'dawn', v: 3, cw: 2700, who: [['said', 'watch', -1350, 60], ['levy', 'stand', -1150, 120], [-10, 'stand', -1500, 120]] }]],
  55: [[Close, { kind: 'line', k: 'dawn', v: 0 }], [Close, { kind: 'loader', i: 2, k: 'dawn', at: 'officers', v: 2, cx: 0, who: [['off1', 'proud', 450]] }]],
  56: [[Card, { gun: true, swords: true, v: 0, glow: '#E8B84A', big: { text: 'SWORDS', sub: 'against gunpowder', w: 'swords', y: 0.4 } }]],
  57: [[Oasis, { k: 'dawn', v: 2, cw: 2600, fort: true }]],
  // 10. the charge
  58: [[Battle, { mode: 'charge', k: 'morning', w: 'suddenly', v: 0 }]],
  59: [[Battle, { mode: 'charge', k: 'morning', w: 'ran', v: 2, cx: 300, cw: 2000 }], [Close, { kind: 'sword', i: 7, at: 'straight', v: 3 }]],
  60: [[Battle, { mode: 'volley', k: 'morning', w: 'fired', v: 1 }]],
  61: [[Battle, { mode: 'clash', k: 'morning', w: 'smoke', v: 0, cw: 2000 }]],
  62: [[Close, { kind: 'loader', i: 4, v: 1, w: 'load' }]],
  63: [[Battle, { mode: 'clash', k: 'morning', v: 3, cw: 2200 }]],
  64: [[Battle, { mode: 'break', k: 'morning', v: 2, stamp: { text: 'THE LINE BROKE', w: 'broke', y: 0.22 } }]],
  // 11. the rout
  65: [[Prop, { kind: 'file', head: 'BOMBAY RECORDS · 1820', v: 0, stamp: { text: 'ROUTED', w: 'routed', y: 0.22 } }]],
  66: [[Card, { v: 1, big: { count: [0, 270], sub: 'soldiers killed', w: 'two' } }], [Card, { v: 2, at: 'officers', big: { text: 'OFFICERS', sub: 'most of them killed', w: 'officers' } }]],
  67: [[Battle, { mode: 'guns', k: 'peach', v: 1, stamp: { text: 'ALL GUNS TAKEN', w: 'guns', y: 0.22 } }]],
  68: [[March, { k: 'peach', sepoys: 0, levies: 0, v: 0, who: [['levy', 'flee', 300], [-11, 'flee', 600], [-12, 'watch', -400]] }]],
  69: [[Close, { kind: 'sword', i: 9, v: 2, name: { name: 'THE HAJRIYIN', sub: 'fought to the last man', w: 'hajriyin' } }]],
  70: [[Battle, { mode: 'guns', k: 'dusk', v: 3, cw: 2700 }]],
  // 12. Sayyid Said's hand
  71: [[Card, { q: true, glow: '#E8B84A', v: 0 }]],
  72: [[Close, { kind: 'save', w: 'save', v: 0, cx: 100, name: { name: 'SAYYID SAID', sub: 'among the swords', w: 'sayyid' } }]],
  73: [[Close, { kind: 'save', w: 'save', v: 2, cx: 0 }]],
  74: [[Close, { kind: 'save', w: 'wounded', v: 1, stamp: { text: 'WOUNDED IN THE HAND', w: 'wounded', y: 0.22 } }]],
  75: [[Room, { kind: 'majlis', who: [['said', 'proud', -200], ['off1', 'talk', 350]], v: 0, w: 'government' }], [Prop, { kind: 'case', at: 'sword', v: 1, tags: [{ text: 'A gift from the Government of India', x: 0.5, y: 0.8, w: 'courage' }] }]],
  76: [[Room, { kind: 'majlis', who: [['said', 'watch', 0]], v: 2, cw: 1400 }]],
  // 13. the retreat
  77: [[Camp, { k: 'dusk', fire: true, v: 0, who: [[1, 'wounded', -500], [2, 'grieve', -150], ['off0', 'wounded', 250], [4, 'stand', 600]] }]],
  78: [[Camp, { k: 'night', raid: true, w: 'attacked', v: 1, name: { name: 'BANI BU HASAN', sub: 'a night attack', w: 'hasan' } }]],
  79: [[Camp, { k: 'night', alarm: true, v: 2, stamp: { text: 'BEATEN BACK', w: 'beaten', y: 0.22 } }]],
  80: [[March, { k: 'dawn', sepoys: 4, levies: 0, v: 1, who: [[5, 'wounded', 300, 160]] }]],
  81: [[MapS, { focus: 'jaalan', zoom: 1700, pins: ['bba', 'wadi', 'muscat'], routes: { back: 'draw' }, w: 'north', v: 0 }]],
  82: [[SeaShip, { k: 'peach', ships: 1, coast: true, fort: true, v: 2, cx: -300, tags: [{ text: 'Muscat', x: 0.3, y: 0.3, w: 'muscat' }] }]],
  83: [[SeaShip, { k: 'dusk', ships: 2, sail: true, v: 1 }], [MapS, { focus: 'gulf', zoom: 3000, pins: ['muscat', 'qishm'], routes: { qishm: 1 }, at: 'qishm', v: 3 }]],
  // 14. Bombay
  84: [[Room, { kind: 'council', who: [['clerk', 'read', -350], ['off1', 'shock', 100], ['smith', 'shock', 450]], v: 0, w: 'believe' }]],
  85: [[Card, { swords: true, gun: false, v: 1, big: { text: 'SWORDS', sub: 'beat the guns', w: 'swords', y: 0.4 } }]],
  86: [[Room, { kind: 'council', who: [['off1', 'angry', -300], ['clerk', 'nod', 300]], papers: true, v: 2, w: 'thompson' }]],
  87: [[Prop, { kind: 'sheets', v: 1, heads: ['PIRACY', 'TRIBAL WAR', 'ORDERS'] }]],
  88: [[Prop, { kind: 'file', v: 3, stamp: { text: 'REMOVED FROM HIS POST', w: 'removed', y: 0.24 } }]],
  89: [[MapS, { focus: 'gulf', zoom: 3200, pins: ['rak', 'qishm', 'muscat', 'sur'], v: 0, w: 'coast' }]],
  90: [[Room, { kind: 'council', who: [['smith', 'order', -100], ['off1', 'nod', 350]], v: 1, stamp: { text: 'PRESTIGE BROKEN', w: 'broken', y: 0.22 } }]],
  // 15. the second army
  91: [[SeaShip, { k: 'morning', ships: 3, fleet: true, sail: true, v: 0, big: { text: '1821', sub: '11 January', w: 'january', x: 0.75, y: 0.08 } }]],
  92: [[Deck, { k: 'morning', who: [['smith', 'proud', 0]], v: 1, name: { name: 'MAJOR-GENERAL LIONEL SMITH', sub: 'the second expedition', w: 'lionel' } }]],
  93: [[March, { k: 'morning', sepoys: 8, levies: 0, v: 3, cw: 2800, big: { text: 'THOUSANDS', sub: 'British and Indian soldiers', w: 'thousands', x: 0.5 } }]],
  94: [[March, { k: 'morning', sepoys: 2, guns: true, gx: -600, v: 2, tags: [{ text: 'Heavy guns', x: 0.3, y: 0.25, w: 'heavy' }, { text: 'Engineers', x: 0.55, y: 0.2, w: 'engineers' }, { text: 'Horse artillery', x: 0.78, y: 0.3, w: 'horse' }] }]],
  95: [[Deck, { k: 'noon', who: [['smith', 'order', -250], ['off0', 'nod', 300]], guns: true, v: 0, stamp: { text: 'NOT AGAIN', w: 'again', y: 0.22 } }]],
  96: [[Beach, { k: 'morning', town: true, ships: 3, boats: true, v: 1, who: [[0, 'walk', -1000], [1, 'walk', -760], ['smith', 'point', -300]], big: { text: '27 JAN', sub: '1821', w: 'twentyseventh', x: 0.75, y: 0.08 } }]],
  97: [[MapS, { focus: 'jaalan', zoom: 1500, pins: ['sur', 'bba'], routes: { march: 'draw' }, v: 2 }], [March, { k: 'noon', sepoys: 7, levies: 0, at: 'same', v: 0 }]],
  // 16. the night attack
  98: [[Oasis, { k: 'dusk', v: 0, who: [['chief', 'watch', -200], [-2, 'guard', 200], [-3, 'guard', 500]] }]],
  99: [[Camp, { k: 'night', raid: true, w: 'slipped', v: 1, fire: true, big: { text: 'FEB', sub: '1821', w: 'february', x: 0.75, y: 0.08 } }]],
  100: [[Camp, { k: 'night', raid: true, w: 'struck', alarm: true, v: 2, cx: 200 }]],
  101: [[Camp, { k: 'night', alarm: true, v: 3, who: [['off2', 'grieve', -200, 120]] }], [Card, { glow: '#2A3A6A', at: 'killed', v: 0, swords: true, big: { text: 'CAPT. PARR', sub: 'and several men killed', w: 'killed', y: 0.4 } }]],
  102: [[Camp, { k: 'night', alarm: true, v: 0, cw: 2600, stamp: { text: 'IT HELD', w: 'held', y: 0.22 } }]],
  103: [[Camp, { k: 'dawn', fire: false, v: 1, who: [[0, 'watch', -400], ['smith', 'watch', 200]] }]],
  // 17. the second of March
  104: [[MapS, { focus: 'jaalan', zoom: 1200, pins: ['bba'], v: 0, w: 'met', big: { text: '2 MARCH', sub: '1821', w: 'second', x: 0.3, y: 0.08 } }]],
  105: [[Battle, { mode: 'charge', k: 'gold', w: 'came', lineX: -900, v: 1 }]],
  106: [[Battle, { mode: 'hold', k: 'gold', w: 'faced', lineX: -900, sepoys: 8, v: 0 }]],
  107: [[Close, { kind: 'line', k: 'gold', v: 2, w: 'shoulder' }]],
  108: [[Battle, { mode: 'hold', k: 'gold', w: 'line', lineX: -900, sepoys: 8, v: 3, stamp: { text: 'THE LINE HELD', w: 'break', y: 0.22 } }]],
  109: [[Prop, { kind: 'file', head: 'BATTLE REPORT · 1821', v: 0, big: { text: '15 MIN', sub: 'of fighting', w: 'quarter', x: 0.72, y: 0.3 } }]],
  110: [[Battle, { mode: 'hold', k: 'peach', lineX: -900, sepoys: 8, v: 2, cw: 2800 }]],
  // 18. the fall of the town
  111: [[Card, { v: 0, glow: '#7A2A3A', big: { text: 'HUNDREDS', sub: 'killed or wounded', w: 'hundreds' } }]],
  112: [[Oasis, { k: 'peach', guns: true, shell: true, w: 'fort', v: 1, cx: 100 }], [Oasis, { k: 'peach', at: 'defenders', v: 2, who: [[-2, 'flee', 900], [-3, 'flee', 1100]], dirX: 1, cx: 400 }]],
  113: [[Close, { kind: 'chief', v: 0, k: 'peach', big: { count: [0, 236], sub: 'prisoners', w: 'two', x: 0.72 } }]],
  114: [[Close, { kind: 'chief', v: 2, k: 'peach', name: { name: 'MUHAMMAD BIN ALI', sub: 'chief of the Bani Bu Ali, wounded', w: 'muhammad' } }]],
  115: [[Prop, { kind: 'guns', v: 1, stamp: { text: 'THE LOST GUNS', w: 'guns', y: 0.22 } }]],
  116: [[SeaShip, { k: 'dusk', ships: 3, sail: true, v: 3 }], [MapS, { focus: 'india', zoom: 3600, routes: { bombay: 1 }, pins: ['sur', 'bombay'], at: 'india', v: 0 }]],
  // 19. a name on the colours
  117: [[Card, { v: 0, glow: '#E8B84A', big: { text: '1831', sub: 'ten years later', w: 'eighteen' } }]],
  118: [[Prop, { kind: 'colours', v: 1, w: 'honour', bg: '#1E1A2A', floor: '#2A2234' }]],
  119: [[Prop, { kind: 'colours', stitch: false, v: 2, bg: '#1E1A2A', floor: '#2A2234', stamp: { text: 'BENI BOO ALLI', w: 'beni', y: 0.2 } }]],
  120: [[Oasis, { k: 'gold', v: 1, who: [['oldman', 'talk', 300]], kids: true, kx: 550 }], [Prop, { kind: 'ledger', at: 'records', v: 0 }]],
  121: [[Battle, { mode: 'charge', k: 'morning', w: 'morning', v: 3, cw: 2600 }]],
  122: [[Battle, { mode: 'hold', k: 'gold', w: 'second', lineX: -900, sepoys: 7, v: 1 }], [Battle, { mode: 'break', k: 'morning', at: 'first', v: 2 }]],
  // 20. the end
  123: [[SeaShip, { k: 'gold', ships: 3, fleet: true, v: 0 }]],
  124: [[Oasis, { k: 'gold', v: 2, who: [['chief', 'proud', -300], [-2, 'guard', 0], [-5, 'guard', 300]] }]],
  125: [[Battle, { mode: 'charge', k: 'gold', w: 'first', v: 0, cw: 2200 }]],
  126: [[Card, { v: 1, glow: '#C8642E', big: { text: '2 ARMIES', sub: 'for one village', w: 'two', y: 0.4 } }]],
  127: [[Oasis, { k: 'dusk', v: 1, cw: 2600, who: [['oldman', 'walk', -900]], lit: 0.6 }]],
  128: [[Oasis, { k: 'dusk', v: 3, who: [['oldman', 'tell', -150]], kids: true, kx: 250, lit: 0.8 }], [Title, { at: 'palms', ar: 'بنو بو علي', en: 'BANI BU ALI · 1820-1821' }]],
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
  <AbsoluteFill style={{ background: '#1A1220' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
