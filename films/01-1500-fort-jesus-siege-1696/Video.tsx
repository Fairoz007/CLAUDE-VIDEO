// Fort Jesus 1696-1698: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, this story's sets in fjkit.tsx, the cast in bbkit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Close, Deck, EMap, Glass, Harbour, O, Prop, Rampart, Room, SeaShip, Title, Town, Walls, Yard, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the relief ships are already closing on the fort at frame 0)
  1: [[Harbour, { k: 'dusk', ships: 2, arrive: true, flag: 'om', v: 0, gx: 500, big: { text: '7 DAYS', w: 'seven', x: 0.75, y: 0.08 } }]],
  2: [[Deck, { k: 'dusk', who: [['sailor', 'point', -350], [1, 'watch', 150], ['cap', 'stand', 500]], fortFar: 'om', v: 1, name: { name: 'MOMBASA', sub: 'December 1698', w: 'mombasa' } }], [Deck, { k: 'dusk', at: 'december', who: [['cap', 'watch', 0]], fortFar: 'om', v: 3, cw: 1500 }]],
  3: [[Deck, { k: 'dusk', who: [['cap', 'watch', -200], [2, 'watch', 300]], v: 2, fortFar: 'om', w: 'towers' }]],
  4: [[Glass, { k: 'dusk', flag: 'om', v: 0 }], [Harbour, { k: 'dusk', flag: 'om', at: 'oman', v: 2, fs: 0.95, cx: -400, cw: 1700, ships: 0 }]],
  5: [[Card, { v: 1, glow: '#C8102E', big: { count: [0, 33], sub: 'months of siege', w: 'thirty', y: 0.4 } }]],
  6: [[Walls, { k: 'gold', flag: 'om', v: 0, siege: 5 }], [Title, { at: 'jesus', ar: 'حصن يسوع', en: 'FORT JESUS · 1696-1698' }]],
  // 2. the Swahili coast
  7: [[EMap, { focus: 'all', zoom: 5200, routes: { gama: 'draw' }, pins: ['mombasa'], v: 0, big: { text: '1498', w: 'gama', x: 0.75, y: 0.1 }, name: { name: 'VASCO DA GAMA', sub: 'around Africa', w: 'vasco' } }], [Town, { k: 'morning', at: 'coast', dhows: true, v: 1, who: [['sw1', 'watch', -300], ['sw2', 'point', 200]] }]],
  8: [[EMap, { focus: 'coast', zoom: 1800, pins: ['mombasa', 'malindi', 'zanzibar', 'kilwa'], v: 1, w: 'rich' }]],
  9: [[Town, { k: 'morning', trade: true, dhows: true, v: 0, who: [['trader', 'talk', 200], ['sw1', 'nod', 520], ['sw2', 'walk', -900]] }], [Town, { k: 'gold', at: 'india', dhows: true, v: 2, cx: 300, tags: [{ text: 'GOLD', x: 0.3, y: 0.3, w: 'gold' }, { text: 'IVORY', x: 0.6, y: 0.3, w: 'ivory' }] }]],
  10: [[SeaShip, { k: 'noon', ships: 3, sail: true, v: 0, w: 'cannons' }]],
  11: [[Town, { k: 'dusk', burn: true, ships: 3, v: 1, w: 'burned' }], [Deck, { k: 'noon', who: [['cap', 'order', -300], ['trader', 'refuse', 350]], at: 'taxed', v: 0, stamp: { text: 'TAX', w: 'taxed', y: 0.22 } }]],
  12: [[Town, { k: 'morning', v: 3, who: [['sw0', 'proud', -300], ['sw3', 'refuse', 100], ['sw1', 'guard', 450]], name: { name: 'MOMBASA', sub: 'the stubborn city', w: 'mombasa' } }]],
  13: [[Town, { k: 'dusk', burn: true, v: 0, w: 'burned' }], [Town, { k: 'morning', at: 'rose', v: 2, who: [['sw2', 'walk', -900], ['wo1', 'walk', 900]] }]],
  14: [[Room, { kind: 'council', who: [['cap2', 'order', -250], ['cairati', 'nod', 300]], papers: true, v: 1, stamp: { text: 'BUILD IN STONE', w: 'build', y: 0.22 } }]],
  // 3. building the fort
  15: [[Walls, { k: 'morning', build: 'grow', builders: true, v: 0, big: { text: '1593', w: '1593', x: 0.75, y: 0.1 } }], [Harbour, { k: 'morning', at: 'harbour', build: 0.5, v: 2, fs: 0.8 }]],
  16: [[Room, { kind: 'council', who: [['cairati', 'read', 0]], papers: true, v: 2, name: { name: 'GIOVANNI BATTISTA CAIRATI', sub: 'Italian architect', w: 'cairati' } }], [Prop, { kind: 'plan', drawIn: true, at: 'designed', v: 0 }]],
  17: [[Walls, { k: 'noon', v: 1, w: 'bastions', tags: [{ text: 'BASTION', x: 0.2, y: 0.35, w: 'bastions' }, { text: 'BASTION', x: 0.8, y: 0.35, w: 'corners' }] }], [Prop, { kind: 'plan', at: 'corners', v: 1 }]],
  18: [[Prop, { kind: 'plan', man: true, v: 3, w: 'man' }]],
  19: [[Harbour, { k: 'gold', flag: 'pt', v: 0, fs: 0.85, name: { name: 'FORT JESUS', sub: 'Forte de Jesus, Mombasa', w: 'jesus' } }]],
  20: [[Walls, { k: 'gold', flag: 'pt', v: 2, defenders: 4, defAct: 'stand', big: { text: '1596', w: 'three', x: 0.75, y: 0.1 } }], [Rampart, { k: 'gold', at: 'cannons', v: 1, who: [[0, 'stand', -300], [1, 'point', 200]], sea: 'dhows' }]],
  21: [[Harbour, { k: 'noon', flag: 'pt', dhows: 3, v: 1, cw: 2600 }], [Rampart, { k: 'noon', at: 'harbour', sea: 'dhows', who: [[0, 'point', -200], [1, 'watch', 250]], v: 2 }]],
  22: [[Walls, { k: 'dusk', flag: 'pt', v: 3, defenders: 5, defAct: 'stand', cw: 2700 }]],
  // 4. Yusuf ibn al-Hasan
  23: [[Card, { v: 0, glow: '#7A2A3A', big: { text: '1631', sub: 'the walls fell once', w: 'once', y: 0.4 } }]],
  24: [[Room, { kind: 'hall', flag: 'pt', who: [['yusuf', 'proud', -200], ['cap2', 'nod', 300]], v: 0, name: { name: 'YUSUF IBN AL-HASAN', sub: 'ruler of Mombasa, 1631', w: 'yusuf' } }], [Walls, { k: 'gold', flag: 'pt', at: 'yusuf', v: 1, who: [['yusuf', 'walk', -900], ['sw1', 'walk', -1100]] }]],
  25: [[EMap, { focus: 'india', zoom: 3000, pins: ['goa', 'mombasa'], routes: { back: 0.999 }, v: 1, w: 'goa' }], [Room, { kind: 'hall', flag: 'pt', who: [['cap2', 'talk', -300], ['yusuf', 'listen', 250]], at: 'thought', v: 2 }]],
  26: [[Walls, { k: 'gold', flag: 'pt', gate: 'shut', w: 'seized', v: 1, who: [['yusuf', 'raise', -200], ['sw1', 'guard', 150], ['sw2', 'guard', 450]] }]],
  27: [[SeaShip, { k: 'morning', ships: 2, coast: true, sail: true, v: 2, big: { text: '1632', w: 'later', x: 0.75, y: 0.1 } }]],
  28: [[Walls, { k: 'dusk', flag: 'pt', v: 0, cw: 2600 }], [Card, { at: 'impossible', v: 3, glow: '#E8B84A', stamp: { text: 'NOT IMPOSSIBLE', w: 'impossible', y: 0.4, x: 0.5 } }]],
  // 5. Oman rises
  29: [[EMap, { focus: 'north', zoom: 3400, pins: ['muscat'], v: 0, w: 'north' }]],
  30: [[SeaShip, { k: 'morning', ships: 0, coast: true, fort: true, fflag: 'om', dhows: true, v: 1, big: { text: '1650', w: '1650', x: 0.75, y: 0.1 } }], [Room, { kind: 'majlis', at: 'imam', who: [['sultan', 'proud', 0], [-3, 'stand', 520]], v: 0, name: { name: 'IMAM SULTAN BIN SAIF', sub: "al-Ya'rubi", w: 'imam' } }]],
  31: [[Room, { kind: 'majlis', who: [['sultan', 'talk', -250], ['oman1', 'nod', 300]], v: 2, w: 'content' }]],
  32: [[SeaShip, { k: 'gold', ships: 0, dhows: true, fleet: 'om', v: 0, w: 'fleet' }], [SeaShip, { k: 'noon', ships: 1, sail: true, dir: -1, dhows: true, at: 'chasing', v: 3 }]],
  33: [[EMap, { focus: 'all', zoom: 4400, monsoon: true, pins: ['muscat', 'mombasa'], v: 1, w: 'monsoon' }]],
  34: [[Prop, { kind: 'letter', ink: true, v: 2, w: 'letters' }], [Deck, { k: 'morning', flag: 'om', letter: true, at: 'help', who: [['sw2', 'talk', -350], ['oman1', 'listen', 300]], v: 0 }]],
  // 6. the first attacks
  35: [[Harbour, { k: 'morning', flag: 'pt', dhows: 4, town: true, v: 0, big: { text: '1660', w: '1660', x: 0.75, y: 0.1 } }]],
  36: [[Town, { k: 'noon', v: 1, who: [[-1, 'walk', -1100], [-2, 'walk', -900], [-3, 'walk', -700]] }], [Walls, { k: 'noon', flag: 'pt', at: 'fort', defenders: 5, v: 2 }]],
  37: [[SeaShip, { k: 'dusk', ships: 0, fleet: 'om', v: 2, w: 'raids' }]],
  38: [[EMap, { focus: 'coast', zoom: 1900, pins: ['malindi', 'mombasa', 'pemba', 'zanzibar', 'kilwa'], v: 0, w: 'fell' }], [Harbour, { k: 'gold', flag: 'pt', at: 'stood', v: 3, cw: 2600 }]],
  39: [[Walls, { k: 'gold', flag: 'pt', v: 1, stamp: { text: 'THE KEY TO THE COAST', w: 'coast', y: 0.22 } }]],
  40: [[Harbour, { k: 'dusk', flag: 'pt', v: 2, cw: 2800, w: 'longer' }], [Card, { at: 'longer', v: 0, glow: '#2E6B55', big: { text: 'LONGER', w: 'longer', y: 0.4 } }]],
  // 7. Imam Saif bin Sultan
  41: [[Room, { kind: 'majlis', who: [['saif', 'proud', 0], [-4, 'stand', 520], [-5, 'stand', -520]], v: 0, name: { name: 'IMAM SAIF BIN SULTAN', sub: 'Oman, from 1692', w: 'saif' } }], [Town, { k: 'gold', at: 'imam', v: 2, cx: -200, who: [['oman1', 'walk', -900]] }]],
  42: [[Room, { kind: 'majlis', who: [['saif', 'talk', -250], ['oman1', 'nod', 300]], v: 1, tags: [{ text: 'Qaid al-Ard', x: 0.5, y: 0.2, w: 'qaid' }] }], [Prop, { kind: 'letter', at: 'palms', v: 0, bg: '#2A3A24', floor: '#3A4A2A', tags: [{ text: 'PALMS', x: 0.3, y: 0.3, w: 'palms' }, { text: 'FALAJ', x: 0.7, y: 0.3, w: 'falaj' }] }]],
  43: [[SeaShip, { k: 'morning', ships: 0, coast: true, fort: true, fflag: 'om', fleet: 'om', dhows: true, v: 2, w: 'fleet' }]],
  44: [[Room, { kind: 'majlis', who: [['saif', 'point', -100], [-4, 'listen', 450]], v: 3, cw: 1500 }], [Card, { at: 'fort', v: 0, glow: '#C8102E', big: { text: 'FORT JESUS', w: 'fort', y: 0.4 } }]],
  45: [[EMap, { focus: 'all', zoom: 4400, routes: { muscat: 'draw' }, pins: ['muscat', 'mombasa'], v: 0, big: { text: '1696', w: '1696', x: 0.75, y: 0.1 } }], [SeaShip, { k: 'morning', at: 'sailed', ships: 0, dhows: true, fleet: 'om', v: 3 }]],
  // 8. the thirteenth of March
  46: [[Harbour, { k: 'morning', flag: 'pt', dhows: 5, v: 0, name: { name: '13 MARCH 1696', sub: 'Mombasa', w: 'thirteenth' } }]],
  47: [[Walls, { k: 'morning', flag: 'pt', camp: true, siege: 6, flags: true, v: 1, w: 'landed', defenders: 4 }]],
  48: [[Harbour, { k: 'noon', flag: 'pt', dhows: 6, v: 2, cw: 2800, w: 'closed' }]],
  49: [[Walls, { k: 'noon', flag: 'pt', gate: 'shut', w: 'shut', v: 3, cw: 1800, cy: -360 }]],
  50: [[Walls, { k: 'dusk', flag: 'pt', camp: true, siege: 5, v: 0, cw: 2800 }], [Card, { at: 'thirty', v: 1, glow: '#C8102E', big: { text: '33 MONTHS', sub: 'begin', w: 'thirty', y: 0.4 } }]],
  // 9. who was inside
  51: [[Yard, { k: 'noon', crowd: 6, v: 0, barrels: true, w: 'inside' }]],
  52: [[Yard, { k: 'noon', v: 1, who: [[0, 'stand', -700], [1, 'stand', -350], ['cap', 'proud', 0], [2, 'stand', 350], [3, 'stand', 700]], big: { text: '50-70', sub: 'Portuguese soldiers', w: 'fifty', x: 0.72 } }]],
  53: [[Yard, { k: 'noon', crowd: 8, crx: -1300, well: true, v: 2, w: 'refuge' }]],
  54: [[Yard, { k: 'gold', v: 3, who: [['daud', 'talk', -200], ['sw1', 'stand', 150], ['wo2', 'listen', 420], ['boy', 'listen', 620]], name: { name: 'SHEIKH DAUD', sub: 'of Faza', w: 'daud' } }], [Yard, { k: 'gold', at: 'family', v: 1, who: [['wo1', 'listen', -400], ['boy', 'listen', -150], ['sw3', 'stand', 150], ['daud', 'proud', 450]] }]],
  55: [[Yard, { k: 'gold', v: 0, who: [['daud', 'proud', -250], ['cap', 'nod', 250]] }]],
  56: [[Walls, { k: 'noon', flag: 'pt', defenders: 5, v: 1, w: 'walls' }], [Rampart, { k: 'noon', at: 'cannons', who: [[1, 'load', -300], [2, 'aim', 250]], v: 0, sea: 'dhows' }]],
  57: [[Rampart, { k: 'gold', who: [['cap', 'watch', -100]], sea: 'dhows', v: 2 }], [EMap, { focus: 'india', zoom: 3200, pins: ['goa', 'mombasa'], at: 'goa', v: 1 }]],
  // 10. the weapon of patience
  58: [[Walls, { k: 'morning', flag: 'pt', camp: true, siege: 6, defenders: 5, v: 0, w: 'storming' }]],
  59: [[Card, { v: 2, glow: '#2E6B55', big: { text: 'PATIENCE', w: 'slower', y: 0.4 } }]],
  60: [[Walls, { k: 'night', flag: 'pt', camp: true, siege: 4, v: 1, cw: 2800, w: 'night' }]],
  61: [[Room, { kind: 'hall', flag: 'none', who: [['fatuma', 'order', -250], ['sw2', 'nod', 300]], v: 0, name: { name: 'QUEEN FATUMA', sub: 'ruler of Zanzibar', w: 'fatuma' } }], [SeaShip, { k: 'morning', ships: 0, dhows: true, at: 'three', v: 1, big: { text: '3', sub: 'supply ships', w: 'three', x: 0.72 } }]],
  62: [[Harbour, { k: 'dusk', flag: 'pt', burnDhows: true, dhows: 3, v: 2, w: 'burned' }]],
  63: [[Prop, { kind: 'grain', less: true, v: 0, w: 'handful' }]],
  // 11. the unseen enemy
  64: [[Card, { v: 1, glow: '#5A7A3A', big: { text: 'DISEASE', w: 'enemy', y: 0.4 } }]],
  65: [[Yard, { k: 'noon', sick: 4, v: 0, w: 'disease' }]],
  66: [[Rampart, { k: 'noon', heat: true, who: [[1, 'stand', -500], [2, 'stand', 200]], tally: 0.4, v: 1 }], [Prop, { kind: 'tally', t0: 0.2, t1: 0.5, at: 'fewer', v: 0 }]],
  67: [[Yard, { k: 'gold', sick: 4, skx: -1000, v: 2, who: [['priest', 'grieve', 600]] }]],
  68: [[Rampart, { k: 'dusk', who: [[3, 'walk', -900]], v: 3, cw: 2600, w: 'guarded' }]],
  69: [[Walls, { k: 'dusk', flag: 'pt', defenders: 2, v: 0, w: 'fall' }]],
  70: [[Walls, { k: 'night', flag: 'pt', camp: true, v: 2, who: [[-2, 'point', -1100], [-3, 'listen', -850]] }], [Walls, { k: 'night', at: 'time', flag: 'pt', defenders: 2, defAct: 'stand', v: 1, cw: 2800 }]],
  // 12. relief
  71: [[Rampart, { k: 'morning', sea: 'ships', w: 'sails', who: [[2, 'point', -300], [3, 'watch', 250]], v: 0, big: { text: 'SEPT 1697', w: 'september', x: 0.72, y: 0.1 } }], [SeaShip, { k: 'morning', at: 'horizon', ships: 3, v: 3, cw: 3000 }]],
  72: [[SeaShip, { k: 'morning', ships: 3, sail: true, v: 1, name: { name: 'RELIEF FROM GOA', sub: 'soldiers, food, gunpowder', w: 'goa' } }]],
  73: [[Yard, { k: 'morning', cheer: true, v: 2, w: 'hope' }]],
  74: [[Deck, { k: 'morning', barrels: true, who: [[4, 'walk', -900], [5, 'walk', -700]], fortFar: 'pt', v: 0, w: 'landed' }], [Prop, { kind: 'stores', at: 'stores', v: 1 }]],
  75: [[SeaShip, { k: 'gold', ships: 2, sail: true, v: 2, big: { text: 'DEC 1697', w: 'december', x: 0.72, y: 0.1 } }]],
  76: [[Walls, { k: 'gold', flag: 'pt', camp: true, siege: 6, v: 3, w: 'waiting' }], [Card, { at: 'waiting', v: 2, glow: '#2E6B55', big: { text: 'WAITING', w: 'waiting', y: 0.4 } }]],
  // 13. the second year
  77: [[Prop, { kind: 'calendar', months: ['1697', '1698', '1698'], v: 0 }]],
  78: [[Yard, { k: 'noon', sick: 5, skx: -1100, v: 1, w: 'hunger' }]],
  79: [[Harbour, { k: 'noon', flag: 'pt', dhows: 6, camp: true, v: 2, cw: 2800, w: 'closed' }]],
  80: [[EMap, { focus: 'india', zoom: 3600, pins: ['goa', 'mombasa'], monsoon: true, routes: { goa: 0.999 }, v: 0, w: 'weeks' }], [SeaShip, { k: 'morning', at: 'monsoon', ships: 1, v: 2, gulls: true }]],
  81: [[Room, { kind: 'council', who: [['clerk', 'read', -300], ['viceroy', 'listen', 300]], papers: true, v: 1, w: 'late' }]],
  82: [[Rampart, { k: 'dusk', who: [[2, 'walk', -900]], tally: 0.8, v: 2, w: 'replace' }]],
  83: [[Rampart, { k: 'dawn', who: [['cap', 'watch', -200]], v: 3, cw: 1700 }], [Rampart, { k: 'dawn', at: 'searching', sea: 'dhows', who: [[1, 'watch', 300]], v: 1 }]],
  // 14. eleven
  84: [[Walls, { k: 'dawn', flag: 'pt', empty: true, defenders: 2, defAct: 'stand', v: 0, big: { text: 'DEC 1698', w: 'december', x: 0.75, y: 0.1 } }], [Yard, { k: 'dawn', at: 'few', v: 2, who: [['cap', 'grieve', -200], ['priest', 'listen', 200]] }]],
  85: [[Yard, { k: 'dawn', v: 1, who: [['cap', 'stand', -600], [1, 'stand', -350], [2, 'stand', -120], [3, 'stand', 120], ['priest', 'stand', 380], [4, 'stand', 640]] }]],
  86: [[Card, { v: 2, glow: '#C8642E', big: { count: [0, 11], sub: 'guarding a fortress built for an army', w: 'eleven', y: 0.4 } }]],
  87: [[Rampart, { k: 'dawn', guns: true, v: 0, cw: 2600, w: 'silent' }]],
  88: [[Walls, { k: 'dawn', flag: 'pt', camp: true, siege: 6, flags: true, v: 1, w: 'nearly' }], [Card, { at: 'nearly', v: 2, glow: '#C8642E', big: { text: '~3 YEARS', sub: 'before these walls', w: 'nearly', y: 0.4 } }]],
  89: [[Walls, { k: 'dawn', flag: 'pt', v: 3, cw: 1800, who: [[-1, 'raise', -400], [-2, 'guard', 0], [-3, 'guard', 400]] }]],
  // 15. the last assault
  90: [[Walls, { k: 'morning', flag: 'pt', assault: true, ladders: true, w: 'moved', v: 0, big: { text: '13 DEC 1698', w: 'thirteenth', x: 0.72, y: 0.1 } }]],
  91: [[Walls, { k: 'morning', flag: 'pt', assault: true, ladders: true, smoke: true, v: 1, w: 'stormed' }]],
  92: [[Rampart, { k: 'morning', who: [[1, 'aim', -400], ['cap', 'order', 100], [2, 'load', 500]], v: 2 }], [Walls, { k: 'morning', at: 'few', flag: 'pt', assault: true, ladders: true, defenders: 2, v: 3 }]],
  93: [[Walls, { k: 'noon', flag: 'swap', gate: 'open', w: 'fort', v: 2, who: [[-1, 'raise', -500], [-2, 'cheer', -200]] }]],
  94: [[Card, { v: 0, glow: '#C8102E', big: { text: '33 MONTHS', sub: 'over', w: 'siege', y: 0.4 } }]],
  95: [[Prop, { kind: 'calendar', months: ['MARCH 1696', '1697', 'DEC 1698'], v: 1 }], [Walls, { k: 'gold', at: 'december', flag: 'om', v: 3, cw: 2600 }]],
  // 16. the red flag
  96: [[Walls, { k: 'gold', flag: 'swap', w: 'down', v: 0, cw: 1600, cy: -620 }]],
  97: [[Harbour, { k: 'gold', flag: 'om', v: 1, fs: 0.9, w: 'red' }]],
  98: [[SeaShip, { k: 'morning', ships: 0, dhows: true, v: 2, w: 'news' }], [Room, { kind: 'majlis', who: [['saif', 'read', 0], [-4, 'cheer', 500]], at: 'muscat', v: 0 }]],
  99: [[EMap, { focus: 'coast', zoom: 2200, pins: ['mombasa'], om: ['mombasa'], v: 1, stamp: { text: 'OMANI', w: 'omani', y: 0.22 } }]],
  100: [[Room, { kind: 'hall', flag: 'om', who: [['oman1', 'proud', -200], [-5, 'stand', 300]], v: 2, w: 'governor' }], [Rampart, { k: 'gold', at: 'cannons', sea: 'dhows', who: [[-4, 'stand', -300], [-5, 'point', 250]], v: 1 }]],
  // 17. seven days
  101: [[SeaShip, { k: 'dusk', ships: 3, sail: true, v: 0, big: { text: '+7 DAYS', w: 'seven', x: 0.72, y: 0.1 } }]],
  102: [[Harbour, { k: 'dusk', flag: 'om', ships: 2, arrive: true, v: 1 }]],
  103: [[Glass, { k: 'dusk', flag: 'om', v: 2 }]],
  104: [[Deck, { k: 'dusk', who: [['cap', 'shock', -150], [1, 'grieve', 300]], fortFar: 'om', v: 3, stamp: { text: 'TOO LATE', w: 'late', y: 0.22 } }]],
  105: [[Harbour, { k: 'dusk', flag: 'om', ships: 2, turn: true, w: 'turned', v: 2, cw: 2800 }]],
  106: [[Card, { v: 1, glow: '#E8B84A', big: { text: '1 WEEK', sub: 'earlier?', w: 'had', y: 0.4 } }]],
  // 18. the sea chooses
  107: [[Room, { kind: 'council', who: [['viceroy', 'angry', -200], ['clerk', 'nod', 300]], papers: true, v: 0, w: 'lisbon' }]],
  108: [[SeaShip, { k: 'morning', ships: 3, sail: true, fleet: true, v: 1, big: { count: [0, 950], sub: 'soldiers', w: 'nine', x: 0.72 } }], [EMap, { focus: 'all', zoom: 5200, at: 'nine', routes: { gama: 'draw' }, pins: ['cape'], v: 0 }]],
  109: [[EMap, { focus: 'all', zoom: 5200, routes: { gama: 0.6 }, pins: ['cape', 'mombasa', 'goa'], v: 2, w: 'never' }], [Card, { at: 'disease', v: 0, glow: '#5A7A3A', big: { text: '-300', sub: 'lost to disease', w: 'three', y: 0.4 } }]],
  110: [[SeaShip, { k: 'storm', ships: 3, v: 3, w: 'storm' }], [Room, { kind: 'council', at: 'storm', who: [['viceroy', 'shock', 0]], v: 3, cw: 1500 }]],
  111: [[SeaShip, { k: 'storm', ships: 1, v: 0, cw: 2600 }]],
  // 19. the Omani coast
  112: [[EMap, { focus: 'coast', zoom: 2000, pins: ['mombasa'], routes: { coast: 'draw' }, om: ['mombasa'], v: 0, w: 'advanced' }]],
  113: [[EMap, { focus: 'coast', zoom: 2000, pins: ['mombasa', 'zanzibar', 'pemba', 'kilwa'], om: ['zanzibar', 'pemba', 'kilwa'], routes: { coast: 0.999 }, v: 1, w: 'zanzibar' }]],
  114: [[EMap, { focus: 'all', zoom: 4600, pins: ['muscat', 'mombasa', 'zanzibar'], om: ['muscat', 'mombasa', 'zanzibar'], routes: { muscat: 0.999 }, v: 2, w: 'muscat' }], [Town, { k: 'gold', at: 'muscat', dhows: true, trade: true, v: 0, who: [['trader', 'nod', -300], ['oman1', 'talk', 100]] }]],
  115: [[Town, { k: 'gold', dhows: true, trade: true, v: 3, who: [['trader', 'talk', 150], ['oman1', 'nod', 450]], name: { name: 'ZANZIBAR', sub: 'capital of Sayyid Said', w: 'zanzibar' } }], [EMap, { focus: 'coast', zoom: 1700, at: 'capital', pins: ['zanzibar'], om: ['zanzibar'], v: 3 }]],
  116: [[Walls, { k: 'gold', flag: 'om', v: 0, cw: 2600 }], [Harbour, { k: 'gold', at: 'walls', flag: 'om', v: 3, fs: 0.95, cw: 2000 }]],
  // 20. the end
  117: [[Harbour, { k: 'noon', flag: 'none', v: 0, fs: 0.85, town: true, name: { name: 'FORT JESUS TODAY', sub: 'Mombasa, Kenya', w: 'today' } }]],
  118: [[Rampart, { k: 'noon', guns: false, who: [['visitor', 'point', -300], ['visitor2', 'watch', 200]], v: 1, big: { text: 'UNESCO', sub: 'World Heritage, 2011', w: 'unesco', x: 0.72, y: 0.1 } }], [Walls, { k: 'noon', at: 'unesco', flag: 'none', v: 1, who: [['visitor', 'walk', -900], ['visitor2', 'walk', -1100]] }]],
  119: [[Prop, { kind: 'carvings', v: 2, w: 'carvings', bg: '#3A2A24' }]],
  120: [[Walls, { k: 'gold', flag: 'om', camp: true, v: 1, cw: 2800 }]],
  121: [[Card, { v: 3, glow: '#E8B84A', big: { text: '7 DAYS', sub: 'an end and a beginning', w: 'seven', y: 0.4 } }]],
  122: [[Harbour, { k: 'dusk', flag: 'none', v: 2, fs: 0.85 }], [Title, { at: 'comments', ar: 'حصن يسوع', en: 'FORT JESUS · 1696-1698' }]],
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
