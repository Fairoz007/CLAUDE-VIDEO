// Zanzibar 1896: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Templates: shots.tsx (Fort Jesus kit: Room, EMap, Card, Prop, Town) and zzshots.tsx
// (this story: Shore, Square, Steel, Clock, Cloves, Gate, ZTitle); sets in zzkit.tsx, cast in bbkit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, EMap, O, Prop, Room, Town, tw } from './shots';
import { Clock, Cloves, Gate, Shore, Square, Steel, ZTitle } from './zzshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const FLEET = { ships: 4, bigShip: 0, shipX: [-1200, -350, 500, 1300], dirs: [-1, -1, -1, -1] };
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the guns are already firing at frame 0)
  1: [[Shore, { k: 'morning', ...FLEET, fire: true, w: 'war', v: 0, big: { text: '9:02 AM', w: 'nine', x: 0.78, y: 0.08 } }], [Clock, { at: 'over', from: [9, 30], to: [9, 38], glow: '#C8102E' }]],
  2: [[Shore, { k: 'morning', ...FLEET, v: 1, gulls: true, name: { name: 'ZANZIBAR', sub: '27 August 1896', w: 'august' } }]],
  3: [[Shore, { k: 'morning', ...FLEET, v: 2, cw: 2200, w: 'warships' }], [Steel, { k: 'morning', at: 'palace', gun: true, who: [['off0', 'point', -300], ['jack1', 'watch', 200]], v: 1, tags: [{ text: 'OMANI DYNASTY', w: 'omani', x: 0.3, y: 0.3 }] }]],
  4: [[Room, { kind: 'majlis', flag: 'om', who: [['khalid', 'refuse', 0], [2, 'guard', 520], [3, 'guard', -520]], v: 0, w: 'refused' }], [Square, { at: 'flag', k: 'morning', flag: 'up', ps: 0.7, cy: -650, cw: 1500, cx: -150, v: 3 }]],
  5: [[Card, { v: 1, glow: '#C8102E', big: { count: [0, 38], sub: 'minutes', w: 'thirtyeight', y: 0.4 } }], [Shore, { at: 'silent', k: 'morning', burn: 0.6, flag: 'none', ships: 4, bigShip: 0, shipX: FLEET.shipX, dirs: FLEET.dirs, v: 2 }]],
  6: [[ZTitle, { ar: 'ثمانٍ وثلاثون دقيقة', en: 'ZANZIBAR · 1896', w: 'shortest' }]],
  // 2. the island of cloves
  7: [[EMap, { focus: 'coast', zoom: 1900, pins: ['zanzibar'], v: 0, w: 'island' }], [Cloves, { at: 'cloves', who: [['sw1', 'walk', -900], ['wo1', 'nod', 400]], v: 1, sacks: true }]],
  8: [[EMap, { focus: 'all', zoom: 4600, pins: ['muscat', 'zanzibar'], routes: { said: 'draw' }, v: 1, w: 'capital' }], [Room, { kind: 'majlis', at: 'sayyid', flag: 'om', who: [['said', 'proud', 0], ['oman1', 'stand', 520]], v: 2, name: { name: 'SAYYID SAID BIN SULTAN', sub: 'Muscat and Zanzibar', w: 'sayyid' } }]],
  9: [[Cloves, { who: [['sw2', 'raise', -400], ['wo2', 'raise', 100], ['sw3', 'walk', 900]], v: 2, sacks: true, w: 'largest', stamp: { text: 'No. 1 IN THE WORLD', w: 'largest', y: 0.22 } }]],
  10: [[Town, { k: 'morning', trade: true, dhows: true, v: 0, who: [['trader', 'talk', 200], ['sw1', 'nod', 520]], tags: [{ text: 'IVORY', w: 'ivory', x: 0.3, y: 0.3 }, { text: 'SPICES', w: 'spices', x: 0.6, y: 0.3 }] }], [EMap, { at: 'india', focus: 'all', zoom: 5200, pins: ['zanzibar', 'india2'], routes: { trade: 'draw' }, v: 2 }]],
  11: [[Room, { kind: 'majlis', flag: 'om', who: [['oman1', 'grieve', -300], [-3, 'grieve', 300]], v: 1, big: { text: '1856', w: '1856', x: 0.75, y: 0.1 } }], [EMap, { at: 'divided', focus: 'all', zoom: 4600, pins: ['muscat', 'zanzibar'], routes: { said: 1, split: 'draw' }, v: 0 }]],
  12: [[EMap, { focus: 'all', zoom: 4600, pins: ['muscat', 'zanzibar'], om: ['muscat', 'zanzibar'], v: 3, tags: [{ text: 'OMAN', w: 'oman', x: 0.62, y: 0.3 }, { text: 'ZANZIBAR', w: 'zanzibar', x: 0.3, y: 0.6 }], stamp: { text: 'AL BUSAID', w: 'busaid', y: 0.2 } }]],
  // 3. the British shadow
  13: [[Shore, { k: 'gold', ships: 1, shipX: [600], dirs: [-1], v: 0, w: 'britain', ps: 0.5, px: -700, name: { name: 'BRITAIN', sub: 'the Royal Navy on the coast', w: 'britain' } }]],
  14: [[Room, { kind: 'majlis', flag: 'om', who: [['barghash', 'listen', -250], ['off0', 'order', 300]], v: 2, big: { text: '1873', w: '1873', x: 0.75, y: 0.1 }, name: { name: 'SULTAN BARGHASH', sub: 'Zanzibar, 1870-1888', w: 'barghash' } }], [Shore, { k: 'gold', at: 'fleet', ships: 3, shipX: [-600, 300, 1100], dirs: [-1, -1, -1], v: 3, ps: 0.5 }]],
  15: [[Steel, { k: 'noon', far: false, who: [['german', 'talk', -250], ['gsailor', 'stand', 300]], v: 0, w: 'germany', name: { name: 'GERMANY', sub: 'East Africa', w: 'germany' } }]],
  16: [[Room, { kind: 'council', who: [['german', 'point', -300], ['rodd', 'talk', 300]], papers: true, v: 1, big: { text: '1890', w: '1890', x: 0.75, y: 0.1 } }], [EMap, { at: 'maps', focus: 'coast', zoom: 2200, pins: ['zanzibar', 'dar', 'mombasa'], v: 1 }]],
  17: [[EMap, { focus: 'coast', zoom: 2000, pins: ['dar', 'zanzibar'], v: 2, tags: [{ text: 'GERMAN', w: 'germany', x: 0.25, y: 0.5 }], stamp: { text: 'PROTECTORATE', w: 'protectorate', y: 0.25 } }]],
  18: [[Room, { kind: 'council', who: [['rodd', 'read', 0]], papers: true, v: 2, w: 'rule' }], [Prop, { kind: 'file', at: 'sultan', head: 'NO SULTAN WITHOUT THE CONSUL', v: 0, stamp: { text: 'APPROVAL', w: 'approval', y: 0.2 } }]],
  // 4. Sultan Hamad
  19: [[Room, { kind: 'majlis', flag: 'om', who: [['hamad', 'proud', 0], [1, 'guard', -520], [4, 'guard', 520]], v: 0, big: { text: '1893', w: '1893', x: 0.82, y: 0.24 }, name: { name: 'SULTAN HAMAD BIN THUWAINI', sub: 'from 1893', w: 'hamad' } }]],
  20: [[Room, { kind: 'majlis', flag: 'om', who: [['hamad', 'talk', -250], ['rodd', 'nod', 300]], v: 1, w: 'close' }]],
  21: [[Square, { k: 'gold', who: [['khalid', 'watch', -300]], ps: 0.8, cw: 1900, cx: -200, cy: -420, v: 2, name: { name: 'KHALID BIN BARGHASH', sub: 'his cousin', w: 'khalid' } }]],
  22: [[Room, { kind: 'majlis', flag: 'om', who: [['khalid', 'angry', -250], ['rodd', 'tell', 300]], v: 3, w: 'tried' }], [Room, { kind: 'majlis', at: 'persuaded', flag: 'om', who: [['khalid', 'listen', -250], ['rodd', 'talk', 300]], v: 0, cw: 1500 }]],
  23: [[Square, { k: 'dusk', who: [['khalid', 'walk', 600]], dirX: -1, ps: 0.8, cw: 1800, v: 1, w: 'forget' }]],
  24: [[Prop, { kind: 'calendar', months: ['1896', '1895', '1894'], v: 2, w: 'three', bg: '#1E2A3A' }]],
  // 5. the sudden death
  25: [[Square, { k: 'noon', who: [['sw1', 'shock', -500], ['wo1', 'grieve', -150], ['sw2', 'shock', 300], [3, 'stand', 650]], v: 0, w: 'died', big: { text: '25 AUGUST 1896', w: 'august', x: 0.6, y: 0.08 } }]],
  26: [[Room, { kind: 'majlis', flag: 'om', who: [['oman1', 'grieve', -300], [-2, 'shock', 300]], v: 2, w: 'expected' }]],
  27: [[Town, { k: 'noon', v: 1, who: [['sw1', 'talk', -350], ['wo2', 'listen', -100], ['sw3', 'talk', 300]], w: 'poison' }], [Card, { at: 'proven', v: 2, q: true, glow: '#5A3A6A', stamp: { text: 'NEVER PROVEN', w: 'proven', y: 0.25, x: 0.5 } }]],
  28: [[Square, { k: 'noon', who: [['khalid', 'walk', -900], ['saleh', 'walk', -1150], [2, 'walk', -1400]], ps: 0.85, v: 1, w: 'moved' }]],
  29: [[Square, { k: 'noon', gate: 'open', who: [['khalid', 'walk', -700], [2, 'walk', -950]], cw: 1900, v: 3, w: 'entered' }], [Room, { kind: 'majlis', at: 'declared', flag: 'om', who: [['khalid', 'proud', 0], ['saleh', 'cheer', -520], [2, 'cheer', 520]], v: 0 }]],
  30: [[Room, { kind: 'majlis', flag: 'om', who: [['khalid', 'proud', 0]], cw: 1400, v: 1, w: 'without', stamp: { text: 'NO PERMISSION', w: 'permission', y: 0.25 } }]],
  // 6. the man they chose
  31: [[Room, { kind: 'council', who: [['hamoud', 'nod', -200], ['cave', 'talk', 300]], v: 0, w: 'hamoud', name: { name: 'HAMOUD BIN MUHAMMED', sub: "Britain's choice", w: 'hamoud' } }]],
  32: [[Square, { k: 'noon', who: [['cave', 'walk', -900], ['mathews', 'walk', -1150]], ps: 0.85, v: 2, name: { name: 'BASIL CAVE', sub: 'British consul', w: 'cave' } }], [Square, { at: 'mathews', k: 'noon', who: [['mathews', 'stand', -200], ['cave', 'talk', 250]], ps: 0.85, v: 0, cw: 1800, name: { name: 'LLOYD MATHEWS', sub: 'commander of the army', w: 'mathews' } }]],
  33: [[Room, { kind: 'majlis', flag: 'om', who: [['cave', 'order', -400], ['mathews', 'point', -150], ['khalid', 'refuse', 350]], v: 1, w: 'plainly' }]],
  34: [[Square, { k: 'noon', gate: 'shut', w: 'shut', ps: 0.9, cw: 1900, v: 3, who: [['cave', 'shock', 600], ['mathews', 'watch', 850]] }], [Square, { at: 'gather', k: 'noon', crowd: 6, ps: 0.9, v: 1 }]],
  35: [[Square, { k: 'gold', crowd: 12, who: [['saleh', 'order', 0, 160]], v: 2, cy: -420, name: { name: 'CAPTAIN SALEH', sub: 'commander of the guard', w: 'saleh' } }]],
  // 7. the palace arms
  36: [[Square, { k: 'dusk', crowd: 18, v: 0, cw: 2500, big: { count: [0, 2800], sub: 'men around the palace', w: 'thousand', x: 0.74, y: 0.08 } }]],
  37: [[Square, { k: 'dusk', crowd: 12, who: [[1, 'aim', -300, 160], [2, 'aim', 0, 170], [4, 'aim', 300, 160]], v: 1, cw: 1800, big: { text: '700', sub: 'palace guards', w: 'seven', x: 0.75, y: 0.08 } }]],
  38: [[Square, { k: 'dusk', guns: true, roll: true, crowd: 6, v: 2, w: 'guns', tags: [{ text: 'MACHINE GUNS', w: 'machine', x: 0.25, y: 0.3 }, { text: 'FIELD GUNS', w: 'field', x: 0.7, y: 0.3 }] }]],
  39: [[Square, { k: 'dusk', guns: true, v: 3, cw: 1500, cx: 600, cy: -300, who: [[3, 'load', 400, 160]], stamp: { text: 'GIFT OF THE KAISER', w: 'kaiser', y: 0.24 } }]],
  40: [[Square, { k: 'dusk', cannon: true, who: [[1, 'pull', -700, 170], [2, 'pull', -500, 170]], w: 'bronze', v: 0, big: { text: '1600s', sub: 'bronze cannon', w: 'seventeenth', x: 0.75, y: 0.08 } }]],
  41: [[Square, { k: 'dusk', ps: 1.2, cy: -700, cw: 1800, v: 1, w: 'palace', stamp: { text: 'WOOD', w: 'built', y: 0.25 } }], [Shore, { at: 'ships', k: 'dusk', ships: 0, ps: 0.8, cw: 2000, v: 2 }]],
  // 8. the ships arrive
  42: [[Shore, { k: 'morning', arrive: 'mid', v: 0, w: 'warship', big: { text: '26 AUGUST', w: 'august', x: 0.7, y: 0.08 } }]],
  43: [[Shore, { k: 'noon', arrive: 'big', ss: 0.75, v: 1, w: 'george', name: { name: 'HMS ST GEORGE', sub: 'the flagship', w: 'george' } }], [Steel, { at: 'admiral', k: 'noon', who: [['rawson', 'proud', 0], ['off1', 'stand', 450]], v: 0, name: { name: 'ADMIRAL HARRY RAWSON', sub: 'Royal Navy', w: 'rawson' } }]],
  44: [[Shore, { k: 'noon', ships: 5, bigShip: 0, shipX: [-1500, -800, -100, 650, 1400], dirs: [-1, -1, -1, -1, -1], ss: 0.42, v: 2, cw: 2900, w: 'five' }], [Steel, { at: 'guns', k: 'noon', gun: true, otherShips: true, who: [['jack0', 'load', -100], ['jack2', 'point', 300]], v: 1 }]],
  45: [[Room, { kind: 'council', who: [['clerkz', 'read', 0]], papers: true, v: 3, w: 'london', name: { name: 'LONDON', sub: 'the government', w: 'london' } }], [Prop, { kind: 'file', at: 'remove', head: 'REMOVE KHALID · BY ANY MEANS', v: 1, stamp: { text: 'ANY MEANS', w: 'means', y: 0.2 } }]],
  46: [[Card, { v: 0, glow: '#C8102E', big: { text: '5 vs 1', sub: 'warships', w: 'against', y: 0.4 } }]],
  47: [[Shore, { k: 'gold', ships: 0, glasgow: 'anchor', gx: 300, ps: 0.5, px: -500, cw: 2000, cy: -380, v: 3, name: { name: 'HHS GLASGOW', sub: "the sultan's royal yacht", w: 'glasgow' } }]],
  // 9. the salute
  48: [[Town, { k: 'noon', v: 0, who: [['oman1', 'walk', -900], [-2, 'walk', -1100], [-3, 'walk', -1300], [-4, 'walk', -1500]], w: 'buried', big: { text: '2:30 PM', w: 'half', x: 0.75, y: 0.08 } }]],
  49: [[Shore, { k: 'noon', ships: 2, shipX: [-900, 1200], dirs: [-1, -1], salute: true, w: 'thundered', v: 1, ps: 0.75 }]],
  50: [[Square, { k: 'noon', who: [['khalid', 'proud', 0, 120], ['saleh', 'cheer', -400], [2, 'cheer', 400]], ps: 0.9, v: 2, w: 'salute', stamp: { text: 'ROYAL SALUTE', w: 'salute', y: 0.22 } }]],
  51: [[Steel, { k: 'noon', who: [['rawson', 'listen', -250], ['cave', 'watch', 250]], v: 0, w: 'heard' }]],
  52: [[Room, { kind: 'council', who: [['rawson', 'read', 0]], papers: true, v: 1, w: 'ultimatum' }]],
  // 10. the ultimatum
  53: [[Prop, { kind: 'file', head: 'LOWER YOUR FLAG · LEAVE THE PALACE', v: 0, w: 'lower', stamp: { text: 'ULTIMATUM', w: 'ultimatum', y: 0.2 } }]],
  54: [[Clock, { from: [8, 58], to: [9, 0], glow: '#E8B84A', big: { text: '9:00 AM', w: 'nine', x: 0.78, y: 0.12 } }]],
  55: [[Steel, { k: 'dusk', gun: true, who: [['jack1', 'load', -200]], v: 2, w: 'fire' }]],
  56: [[Shore, { k: 'dusk', ships: 3, shipX: [-1300, 700, 1500], dirs: [-1, -1, -1], merchants: true, v: 0, w: 'merchant' }], [Steel, { at: 'women', k: 'dusk', boats: true, who: [['wo1', 'walk', -900], ['jack0', 'point', 300]], v: 1 }]],
  57: [[Room, { kind: 'majlis', flag: 'om', who: [['khalid', 'refuse', -150], ['messenger', 'listen', 350]], v: 2, w: 'rejected' }], [Square, { at: 'flag', k: 'dusk', ps: 0.8, cy: -700, cw: 1400, cx: -150, v: 1 }]],
  58: [[Shore, { k: 'night', ...FLEET, v: 3, w: 'night' }]],
  // 11. the last morning
  59: [[Shore, { k: 'dawn', ...FLEET, boats: true, bx: 0, v: 0, w: 'messenger', big: { text: '8:00 AM', w: 'eight', x: 0.78, y: 0.08 } }]],
  60: [[Steel, { k: 'dawn', who: [['rawson', 'refuse', -250], ['messenger', 'listen', 300]], v: 1, w: 'talks' }]],
  61: [[Room, { kind: 'majlis', flag: 'om', who: [['khalid', 'proud', 0], ['saleh', 'watch', 500]], v: 0, cw: 1600, w: 'believe' }]],
  62: [[Steel, { k: 'morning', signal: true, who: [['jack1', 'pull', -600], ['off0', 'order', 200]], v: 2, w: 'signal', big: { text: '8:55', w: 'fiftyfive', x: 0.78, y: 0.08 }, stamp: { text: 'PREPARE FOR ACTION', w: 'prepare', y: 0.28 } }]],
  63: [[Shore, { k: 'morning', ...FLEET, v: 1, cw: 2300, w: 'silent' }], [Clock, { at: 'clock', from: [8, 55], to: [8, 56] }]],
  64: [[Clock, { from: [8, 56], to: [8, 58], glow: '#C8102E', big: { text: '5 MIN', w: 'five', x: 0.78, y: 0.1 } }]],
  // 12. nine o'clock
  65: [[Clock, { from: [8, 59.6], to: [9, 0.2], glow: '#C8102E', w: 'nine' }]],
  66: [[Steel, { k: 'morning', who: [['mathews', 'order', -200], ['off1', 'nod', 300]], v: 0, w: 'order' }]],
  67: [[Shore, { k: 'morning', ...FLEET, fire: true, w: 'fire', v: 2, big: { text: '9:02', w: 'two', x: 0.78, y: 0.08 } }], [Steel, { at: 'together', k: 'morning', gun: true, fire: true, otherShips: true, who: [['jack0', 'load', -200], ['jack2', 'aim', 250]], v: 1, w: 'together' }]],
  68: [[Square, { k: 'morning', guns: true, fireGuns: false, shake: true, hit: 0.3, v: 3, cw: 1600, cx: -500, cy: -320, w: 'knocked', stamp: { text: 'FIRST SHOT', w: 'first', y: 0.25 } }]],
  69: [[Square, { k: 'morning', hit: 0.7, shake: true, ps: 1.1, cy: -700, cw: 1800, v: 1, w: 'crack' }]],
  70: [[Square, { k: 'morning', crowd: 6, who: [[1, 'aim', -400, 160], [2, 'aim', 300, 170]], guns: true, fireGuns: true, hit: 0.5, smoke: true, v: 2, w: 'rifles' }]],
  // 13. Glasgow
  71: [[Shore, { k: 'morning', ships: 2, bigShip: 0, shipX: [1200, -1300], dirs: [-1, 1], glasgow: 'anchor', gx: 600, ps: 0.5, px: -500, cw: 2200, v: 0, w: 'glasgow', burn: 0.3, fire: true }], [Shore, { at: 'expected', k: 'morning', ships: 0, glasgow: 'fire', gx: 550, ps: 0.45, px: -400, cw: 1700, cy: -350, v: 1, burn: 0.35, big: { text: '9:05', w: 'five', x: 0.78, y: 0.08 } }]],
  72: [[Shore, { k: 'morning', ships: 1, bigShip: 0, shipX: [1100], dirs: [-1], ss: 0.65, glasgow: 'fire', gx: 0, ps: 0.45, px: -700, v: 2, burn: 0.4, w: 'fired' }]],
  73: [[Steel, { k: 'morning', gun: 'cue', who: [['jack0', 'load', -200], ['off0', 'order', 300]], v: 3, w: 'reply', far: false }], [Shore, { at: 'sank', k: 'morning', ships: 0, glasgow: 'sink', gx: 550, ps: 0.45, px: -400, cw: 1900, cy: -350, v: 0, burn: 0.45 }]],
  74: [[Shore, { k: 'morning', ships: 0, glasgow: 'wreck', gx: 550, ps: 0.45, px: -400, cw: 1500, cy: -250, v: 2, burn: 0.5, w: 'masts', tags: [{ text: 'SHALLOW WATER', w: 'shallow', x: 0.3, y: 0.7 }] }]],
  75: [[Shore, { k: 'morning', ships: 0, glasgow: 'surrender', gx: 550, ps: 0.45, px: -400, cw: 1400, cy: -380, v: 1, burn: 0.55, w: 'flag', stamp: { text: 'SURRENDER', w: 'surrender', y: 0.22 } }]],
  76: [[Shore, { k: 'morning', ships: 1, shipX: [1300], dirs: [-1], glasgow: 'wreck', gx: 300, boats: true, bx: 600, ps: 0.45, px: -500, v: 3, burn: 0.6, w: 'boats' }]],
  // 14. the fire
  77: [[Shore, { k: 'morning', ...FLEET, fire: true, burn: true, v: 0, w: 'burning' }]],
  78: [[Square, { k: 'morning', burn: true, ps: 0.9, cx: -500, v: 1, w: 'harem', tags: [{ text: 'HAREM', w: 'harem', x: 0.25, y: 0.3 }] }]],
  79: [[Square, { k: 'morning', burn: 0.7, guns: true, cw: 1600, cx: 600, cy: -320, v: 2, w: 'silent' }]],
  80: [[Square, { k: 'morning', burn: 0.8, flee: true, v: 3, w: 'fled' }]],
  81: [[Card, { v: 1, glow: '#7A2A2A', big: { text: '~500', sub: 'killed or wounded', w: 'hundred', y: 0.4 } }]],
  82: [[Shore, { k: 'morning', ships: 0, burn: 0.95, glasgow: 'wreck', gx: 600, ps: 0.7, cw: 2200, v: 2, w: 'fire' }]],
  // 15. the flag
  83: [[Clock, { from: [9, 39], to: [9, 40], glow: '#C8102E', w: 'forty' }], [Square, { at: 'flagpole', k: 'morning', burn: 0.9, flag: 'fall', w: 'flagpole', ps: 1.1, cy: -900, cw: 1600, cx: -150, v: 0 }]],
  84: [[Shore, { k: 'morning', ships: 2, shipX: [-1200, 1200], dirs: [-1, -1], burn: 0.95, flag: 'fall', w: 'fell', v: 3, cw: 2000 }]],
  85: [[Shore, { k: 'morning', ...FLEET, burn: 0.9, flag: 'none', v: 1, w: 'stopped' }]],
  86: [[Card, { v: 2, glow: '#E8B84A', big: { count: [0, 38], sub: 'minutes · or 40 · or 45', w: 'thirtyeight', y: 0.4 } }]],
  87: [[Steel, { k: 'morning', far: true, burn: 0.9, flag: 'none', who: [['jack0', 'stand', -300], ['jack2', 'watch', 200]], v: 2, w: 'shells', big: { count: [0, 500], sub: 'shells', w: 'five', x: 0.75, y: 0.08 } }]],
  88: [[Steel, { k: 'morning', far: true, burn: 0.85, flag: 'none', who: [['jack3', 'wounded', -150], ['off1', 'talk', 300]], v: 1, w: 'wounded', big: { text: '1', sub: 'British sailor wounded', w: 'one', x: 0.75, y: 0.08 } }]],
  // 16. where is Khalid?
  89: [[Room, { kind: 'majlis', flag: 'om', who: [['jack0', 'watch', -300], ['off0', 'point', 250]], v: 0, w: 'entered', stamp: { text: 'EMPTY', w: 'there', y: 0.25 } }]],
  90: [[Town, { k: 'morning', v: 1, who: [['khalid', 'run', 900], ['saleh', 'run', 1100], [2, 'run', 1300], [3, 'run', 1500]], dirX: -1, w: 'left', big: { text: '~40', sub: 'followers', w: 'forty', x: 0.75, y: 0.08 } }]],
  91: [[Gate, { k: 'morning', who: [['khalid', 'walk', -700], ['saleh', 'walk', -950]], gate: 'open', v: 0, w: 'consulate', name: { name: 'GERMAN CONSULATE', sub: 'Zanzibar', w: 'german' } }]],
  92: [[Gate, { k: 'noon', who: [['off0', 'order', -350], ['german', 'refuse', 300]], v: 2, w: 'refused' }]],
  93: [[Room, { kind: 'majlis', flag: 'om', who: [['hamoud', 'sit', 0], ['cave', 'stand', 480]], v: 1, w: 'throne', name: { name: 'SULTAN HAMOUD', sub: 'from 27 August 1896', w: 'hamoud' } }], [Room, { at: 'power', kind: 'majlis', flag: 'om', who: [['hamoud', 'listen', -200], ['cave', 'tell', 300]], v: 3, cw: 1500, stamp: { text: 'LESS POWER', w: 'power', y: 0.22 } }]],
  94: [[Gate, { k: 'dusk', sentries: 2, v: 3, w: 'story' }]],
  // 17. the garden gate
  95: [[Gate, { k: 'noon', sentries: 4, v: 1, w: 'month', big: { text: '36 DAYS', w: 'month', x: 0.72, y: 0.08 } }]],
  96: [[Shore, { k: 'morning', ships: 0, arrive: 'mid', ps: 0.5, px: -900, v: 0, w: 'warship', big: { text: '2 OCTOBER', w: 'october', x: 0.6, y: 0.08 } }]],
  97: [[Gate, { k: 'morning', seaGate: true, boat: true, gate: 'open', ship: true, who: [['khalid', 'walk', -500], ['gsailor', 'stand', 450]], cw: 1700, v: 2, w: 'garden' }]],
  98: [[EMap, { focus: 'coast', zoom: 1700, pins: ['zanzibar', 'dar'], routes: { dar: 'draw' }, v: 0, w: 'salaam' }]],
  99: [[Card, { v: 3, glow: '#5A6A3A', big: { text: '1916', sub: 'captured in the First World War', w: 'twenty', y: 0.4 } }]],
  100: [[EMap, { focus: 'all', zoom: 3600, pins: ['dar', 'seychelles'], routes: { exile: 'draw' }, v: 1, w: 'seychelles', tags: [{ text: 'then SAINT HELENA', w: 'helena', x: 0.3, y: 0.2 }] }]],
  101: [[Town, { k: 'dusk', dhows: true, v: 2, who: [['oldkhalid', 'watch', 0]], cw: 1700, w: 'died', name: { name: 'MOMBASA', sub: 'Khalid died here, 1927', w: 'mombasa' } }]],
  // 18. the bill
  102: [[Prop, { kind: 'ledger', line: 'THE BILL · ZANZIBAR 1896', v: 0, w: 'bill', bg: '#1E2A2A' }]],
  103: [[Room, { kind: 'council', who: [['saleh', 'grieve', -300], ['cave', 'read', 300]], papers: true, v: 1, w: 'pay' }], [Prop, { at: 'looted', kind: 'sheets', heads: ['SHELLS', 'DAMAGE', 'LOOTING'], v: 2 }]],
  104: [[Card, { v: 0, glow: '#E8B84A', big: { count: [0, 300000], sub: 'rupees', w: 'three', y: 0.4 } }]],
  105: [[Room, { kind: 'majlis', flag: 'om', who: [['hamoud', 'read', -150], ['cave', 'nod', 350]], papers: true, v: 2, w: 'abolished', stamp: { text: 'SLAVERY ABOLISHED', w: 'slavery', y: 0.22 } }]],
  106: [[Square, { k: 'noon', burn: 0, hit: 1, gone: 0.35, flag: 'none', who: [[1, 'pull', -500, 160], [3, 'pull', 300, 160]], v: 1, w: 'pulled' }]],
  107: [[Shore, { k: 'gold', ships: 0, gone: 'cue', flag: 'none', w: 'complex', v: 0, ps: 0.75, cx: 500, name: { name: 'THE HOUSE OF WONDERS', sub: 'Beit al-Ajaib', w: 'wonders' } }]],
  // 19. what remained
  108: [[Square, { k: 'dusk', gone: 1, lit: true, ps: 0.95, px: -500, cx: 400, cw: 2000, v: 2, w: 'electricity', stamp: { text: 'ELECTRICITY', w: 'electricity', y: 0.24 } }]],
  109: [[Room, { kind: 'council', who: [['clerkz', 'read', -250], ['cave', 'talk', 300]], papers: true, v: 0, w: 'british' }]],
  110: [[Square, { k: 'noon', gone: 1, clock: true, ps: 0.95, px: -500, cx: 400, cw: 2000, v: 1, w: 'clock' }]],
  111: [[Shore, { k: 'gold', ships: 0, glasgow: 'wreck', gx: 550, ps: 0.45, px: -400, cw: 1600, cy: -300, v: 3, gone: 1, clock: true, flag: 'none', w: 'wreck', big: { text: '1896-1912', w: 'sixteen', x: 0.72, y: 0.08 } }]],
  112: [[Card, { v: 1, glow: '#2E4A7A', big: { count: [0, 67], sub: 'more years as a protectorate', w: 'sixtyseven', y: 0.4 } }]],
  113: [[Room, { kind: 'majlis', flag: 'om', who: [['hamoud', 'sit', -100], ['cave', 'proud', 400]], v: 2, w: 'name' }]],
  // 20. the end
  114: [[Prop, { kind: 'file', head: 'SHORTEST WAR · 38 MINUTES', v: 3, w: 'record', stamp: { text: 'RECORD', w: 'record', y: 0.2 } }]],
  115: [[Town, { k: 'noon', v: 0, who: [['sw1', 'talk', -300], ['wo1', 'nod', 0], ['sw3', 'nod', 300]], w: 'smile' }], [Clock, { at: 'thirtyeight', from: [9, 0], to: [9, 38] }]],
  116: [[Shore, { k: 'dusk', ships: 0, burn: 0.5, flag: 'none', v: 1, w: 'behind' }]],
  117: [[Town, { k: 'dusk', dhows: true, v: 3, who: [['oldkhalid', 'watch', 0]], cw: 1600, w: 'exile' }]],
  118: [[Clock, { from: [9, 0], to: [9, 38], glow: '#C8102E', w: 'war' }]],
  119: [[Shore, { k: 'dusk', ships: 1, shipX: [1100], dirs: [-1], flag: 'none', gone: 1, clock: true, v: 2, w: 'paid' }], [ZTitle, { at: 'years', ar: 'ثمانٍ وثلاثون دقيقة', en: 'ZANZIBAR · 1896' }]],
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
