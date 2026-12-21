// Al Wajbah 1893: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// (`at`) or half way through the sentence. Templates: qshots.tsx (Hold, Bay, Desert, QBattle, Siege, QMapS, QProp, QTitle)
// and shots.tsx (Fort Jesus / Zanzibar kit: Room, Card, Prop, Town). Sets in qkit.tsx, cast in bbkit.tsx
// (numbers >= 0: Ottoman soldiers; negative numbers: Qatari men; named: jassim, ahmed, pasha, effendi, envoy, rival, scribe).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, Prop, Room, Town, tw } from './shots';
import { Bay, Desert, Hold, QBattle, QMapS, QProp, QTitle, Siege } from './qshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MAJ = { kind: 'majlis', flag: 'none' } as const;
const OFF = { kind: 'council' } as const;
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the warship and the captives at frame 0)
  1: [[Bay, { k: 'dusk', sx: 300, ss: 1, cw: 1700, cx: 250, v: 0, w: 'brother', fort: false }], [Hold, { at: 'prisoners', captives: 5, v: 1, stamp: { text: 'PRISONERS', w: 'prisoners', y: 0.24 } }]],
  2: [[Desert, { k: 'noon', fs: 0.75, v: 2, w: 'sheikh', who: [['jassim', 'refuse', 0, -10, 0.55]], men: 3, mx: -900, my: 320 }]],
  3: [[Card, { v: 1, glow: '#C8102E', big: { text: 'MARCH 1893', w: 'march', y: 0.4 } }]],
  4: [[Bay, { k: 'morning', sx: 700, v: 3, w: 'governor', name: { name: 'THE GOVERNOR OF BASRA', sub: 'Ottoman Empire', w: 'governor' } }], [QMapS, { at: 'peninsula', focus: 'gulf', zoom: 4200, q: 'on', v: 0 }]],
  5: [[Desert, { k: 'gold', fs: 0.5, riders: 5, ridge: true, w: 'day', v: 1, dust: true }]],
  6: [[QTitle, { ar: 'معركة الوجبة', en: 'AL WAJBAH · 1893', w: 'story' }]],
  // 2. the peninsula
  7: [[QMapS, { focus: 'gulf', zoom: 4400, q: 'on', w: 'peninsula', v: 0, tags: [{ text: 'QATAR', w: 'qatar', x: 0.62, y: 0.55 }] }]],
  8: [[Town, { k: 'morning', dhows: true, v: 1, who: [['diver', 'talk', -300], ['merchant', 'nod', 100]], w: 'sea' }]],
  9: [[Town, { k: 'gold', dhows: true, v: 2, who: [['diver', 'walk', -900], [-3, 'walk', -1150]], w: 'pearls', tags: [{ text: 'PEARLS', w: 'pearls', x: 0.3, y: 0.3 }] }], [Prop, { at: 'seasons', kind: 'calendar', months: ['SEPT', 'JULY', 'JUNE'], v: 0, bg: '#1E2A3A' }]],
  10: [[Bay, { k: 'morning', ship: false, fort: false, dhows: true, v: 0, w: 'bidda', name: { name: 'AL BIDDA', sub: 'later Doha', w: 'bidda' } }]],
  11: [[Town, { k: 'noon', trade: true, dhows: true, v: 3, who: [['merchant', 'talk', 200], [-2, 'nod', 520]], w: 'market' }]],
  12: [[Desert, { k: 'noon', fort: false, wells: true, camels: 4, v: 1, w: 'desert', who: [[-4, 'walk', -1200]] }]],
  // 3. Sheikh Jassim
  13: [[Room, { ...MAJ, who: [['jassim', 'proud', 0], [-1, 'guard', 520], [-2, 'guard', -520]], v: 0, w: 'jassim', name: { name: 'JASSIM BIN MOHAMMED AL THANI', sub: 'Qatar', w: 'jassim' } }]],
  14: [[Desert, { k: 'morning', fort: false, camels: 2, v: 2, w: 'born', who: [['jassim', 'walk', -800]], big: { text: 'c. 1825', w: 'born', x: 0.78, y: 0.08 } }]],
  15: [[Room, { ...MAJ, who: [['jassim', 'talk', -250], ['merchant', 'listen', 300]], v: 1, w: 'merchant', tags: [{ text: 'PEARL MERCHANT', w: 'pearl', x: 0.3, y: 0.3 }] }], [Desert, { at: 'horseman', fort: false, k: 'gold', riders: 1, rx: 0, rs: 0.9, v: 0 }]],
  16: [[Room, { ...MAJ, who: [['jassim', 'proud', 0], [-1, 'cheer', 520], [-3, 'cheer', -520]], v: 2, w: 'ruler', big: { text: '18 DEC 1878', w: 'december', x: 0.5, y: 0.08 } }], [Bay, { at: 'father', k: 'gold', ship: false, fort: false, v: 0, who: [[-1, 'cheer', -300], [-2, 'cheer', 0], ['wo2', 'cheer', 300]] }]],
  17: [[Card, { v: 2, glow: '#8E2638', big: { text: '18 DEC', sub: 'Qatar National Day', w: 'that', y: 0.38 } }]],
  18: [[Bay, { k: 'gold', ship: false, v: 1, w: 'say', fx: -400, cx: -300 }]],
  // 4. the Ottoman flag
  19: [[QMapS, { focus: 'gulf', zoom: 4000, pins: ['ahsa'], routes: { ahsa: 'draw' }, v: 1, w: 'ottomans', big: { text: '1871', w: 'seventyone', x: 0.78, y: 0.08 } }]],
  20: [[Room, { ...MAJ, who: [['envoy', 'talk', -300], ['jassim', 'listen', 250]], v: 3, w: 'protection' }], [QProp, { at: 'flag', kind: 'flag', raise: true, v: 0, bg: '#1E2A3A' }]],
  21: [[Bay, { k: 'morning', ship: false, fx: -300, cx: -400, cw: 1800, v: 2, w: 'accepted', who: [['jassim', 'stand', -700]] }]],
  22: [[Room, { ...MAJ, who: [['jassim', 'proud', 0], ['envoy', 'nod', 450]], v: 0, w: 'kaymakam', stamp: { text: 'KAYMAKAM', w: 'kaymakam', y: 0.22 } }]],
  23: [[Bay, { k: 'noon', ship: false, fx: -500, cx: -500, cw: 1900, v: 1, w: 'garrison', who: [[1, 'walk', 300], [2, 'walk', 500], [3, 'walk', 700]] }]],
  24: [[Room, { ...MAJ, who: [['jassim', 'nod', -250], ['envoy', 'talk', 250]], v: 2, w: 'good' }]],
  // 5. the rift grows
  25: [[Room, { ...OFF, who: [['scribe', 'read', 0]], papers: true, v: 1, w: 'years' }]],
  26: [[Bay, { k: 'noon', ship: false, fx: -900, v: 3, w: 'taxes', who: [['scribe', 'talk', -200], ['merchant', 'listen', 150]], tags: [{ text: 'TAXES', w: 'taxes', x: 0.3, y: 0.25 }, { text: 'PORT OFFICIALS', w: 'officials', x: 0.55, y: 0.2 }, { text: 'TROOPS', w: 'troops', x: 0.78, y: 0.3 }] }]],
  27: [[Room, { ...MAJ, who: [['jassim', 'angry', 0]], cw: 1500, v: 0, w: 'promised' }]],
  28: [[Card, { v: 3, glow: '#5A3A6A', big: { text: '1882', w: 'in', y: 0.36 } }], [Room, { at: 'help', ...MAJ, who: [['jassim', 'watch', -100]], v: 1, cw: 1600 }]],
  29: [[Room, { ...OFF, who: [['rival', 'proud', -250], ['envoy', 'talk', 250]], v: 2, w: 'backed', big: { text: '1888', w: 'eightyeight', x: 0.78, y: 0.08 } }]],
  30: [[Card, { v: 0, glow: '#5A3A6A', w: 'broken', big: { text: 'TRUST', w: 'that', y: 0.36 }, stamp: { text: 'BROKEN', w: 'broken', y: 0.5, x: 0.55 } }]],
  // 6. the resignation
  31: [[Bay, { k: 'noon', ship: false, fx: -400, cx: -500, v: 0, w: 'soldiers', who: [[1, 'guard', -100], [2, 'guard', 150], [3, 'guard', 400], [4, 'guard', 650]], big: { text: '1890', w: 'ninety', x: 0.8, y: 0.08 } }]],
  32: [[Room, { ...MAJ, who: [['jassim', 'read', 0]], cw: 1500, v: 1, w: 'decision', big: { text: 'AUGUST 1892', w: 'august', x: 0.5, y: 0.08 } }]],
  33: [[Prop, { kind: 'letter', v: 2, w: 'resigned', stamp: { text: 'RESIGNED', w: 'resigned', y: 0.22 } }], [Prop, { at: 'stopped', kind: 'file', head: 'TAXES: NONE', v: 0, stamp: { text: 'NO TAXES', w: 'taxes', y: 0.2 } }]],
  34: [[Desert, { k: 'gold', fort: false, v: 3, cw: 1700, who: [['jassim', 'proud', 0]], w: 'far' }]],
  35: [[QMapS, { focus: 'all', zoom: 5200, pins: ['bidda', 'basra'], routes: { sea: 'draw', istanbul: 'draw' }, v: 1, w: 'news', tags: [{ text: 'ISTANBUL', w: 'istanbul', x: 0.15, y: 0.2 }] }]],
  36: [[Room, { ...OFF, who: [['pasha', 'angry', -200], ['scribe', 'listen', 300]], v: 0, w: 'force', stamp: { text: 'FORCE', w: 'force', y: 0.25 } }]],
  // 7. the governor of Basra
  37: [[Room, { ...OFF, who: [['pasha', 'proud', 0], [1, 'guard', -520], [2, 'guard', 520]], v: 1, w: 'mehmed', name: { name: 'MEHMED HAFIZ PASHA', sub: 'governor of Basra', w: 'mehmed' } }]],
  38: [[QMapS, { focus: 'all', zoom: 5000, pins: ['basra', 'bidda'], routes: { sea: 'draw' }, v: 2, w: 'sent', big: { text: 'OCTOBER 1892', w: 'october', x: 0.5, y: 0.08 } }]],
  39: [[QBattle, { mode: 'march', k: 'morning', fort: false, sold: 7, v: 0, w: 'small', big: { count: [0, 200], sub: 'soldiers', w: 'hundred', x: 0.75, y: 0.08 } }]],
  40: [[Bay, { k: 'morning', arrive: true, sx: 700, fort: false, v: 1, w: 'warship', name: { name: 'MERRIKH', sub: 'Ottoman warship', w: 'merrikh' } }]],
  41: [[Bay, { k: 'gold', sx: 900, v: 2, w: 'arrived', who: [['pasha', 'walk', -200], [1, 'walk', -450], [2, 'walk', -650]], big: { text: 'FEBRUARY 1893', w: 'february', x: 0.5, y: 0.08 } }]],
  42: [[QMapS, { focus: 'all', zoom: 4400, pins: ['kuwait', 'bidda'], routes: { kuwait: 'draw' }, v: 3, w: 'kuwait' }]],
  // 8. to Al Wajbah
  43: [[Bay, { k: 'morning', sx: 1000, v: 0, cx: -200, w: 'wait', who: [['jassim', 'walk', 600]], dirX: -1 }]],
  44: [[QMapS, { focus: 'doha', zoom: 700, pins: ['bidda', 'daayen', 'wajbah'], routes: { inland: 'draw' }, v: 1, w: 'inland', labels: false }]],
  45: [[Desert, { k: 'noon', fs: 0.7, wells: true, v: 2, w: 'fort', tags: [{ text: 'FORT', w: 'fort', x: 0.5, y: 0.25 }, { text: 'WELLS', w: 'wells', x: 0.25, y: 0.5 }], big: { text: '16 KM', sub: 'west of Doha', w: 'sixteen', x: 0.8, y: 0.08 } }]],
  46: [[Desert, { k: 'gold', fs: 0.45, fx: -900, riders: 6, arrive: true, v: 3, w: 'tribes' }]],
  47: [[Room, { kind: 'tent', who: [['jassim', 'stand', 0]], cw: 1400, v: 0, w: 'sixtyeight', big: { text: '68', sub: 'years old', w: 'sixtyeight', x: 0.8, y: 0.08 } }]],
  48: [[Desert, { k: 'dusk', fort: false, v: 1, cw: 1800, who: [['jassim', 'point', -100], ['ahmed', 'listen', 300]], w: 'knew' }]],
  // 9. the terms
  49: [[Room, { ...OFF, who: [['pasha', 'order', -250], ['scribe', 'read', 300]], papers: true, v: 2, w: 'terms', tags: [{ text: 'DISBAND', w: 'disband', x: 0.3, y: 0.25 }, { text: 'OBEY', w: 'obedience', x: 0.7, y: 0.25 }] }]],
  50: [[Room, { kind: 'tent', who: [['jassim', 'refuse', 0]], cw: 1500, v: 3, w: 'refused' }]],
  51: [[Room, { kind: 'tent', who: [['jassim', 'tell', -250], ['ahmed', 'nod', 300]], v: 1, w: 'brother', name: { name: 'SHEIKH AHMED BIN MOHAMMED', sub: "Jassim's brother", w: 'ahmed' } }]],
  52: [[Desert, { k: 'morning', fort: false, riders: 2, arrive: true, rx: -300, v: 0, w: 'talks' }], [Prop, { at: 'letters', kind: 'calendar', months: ['MARCH', 'FEB', 'FEB'], v: 2, bg: '#1E2A3A' }]],
  53: [[Desert, { k: 'gold', fs: 0.45, fx: 900, men: 3, mx: -1100, v: 1, w: 'way' }]],
  54: [[Bay, { k: 'dusk', sx: 400, fort: false, v: 3, cw: 1900, w: 'expected' }]],
  // 10. the captives
  55: [[Room, { ...OFF, who: [['ahmed', 'shock', -100], [1, 'guard', -500], [2, 'guard', 350], ['pasha', 'order', 650]], v: 0, w: 'arrested' }]],
  56: [[Card, { v: 1, glow: '#C8102E', big: { text: '13-16', sub: 'notables seized', w: 'sources', y: 0.38 } }]],
  57: [[Bay, { k: 'dusk', sx: 700, boat: true, fort: false, v: 2, w: 'warship' }]],
  58: [[Hold, { captives: 6, talk: true, v: 3, w: 'hostages', stamp: { text: 'HOSTAGES', w: 'hostages', y: 0.22 } }]],
  59: [[Desert, { k: 'noon', fs: 0.5, fx: 600, v: 0, w: 'blockade', who: [[1, 'guard', -900], [2, 'guard', -650], [3, 'guard', -400]], stamp: { text: 'BLOCKADE', w: 'blockade', y: 0.25 } }]],
  60: [[Room, { kind: 'tent', who: [['jassim', 'angry', 0], [-2, 'grieve', -480], [-3, 'grieve', 480]], v: 1, w: 'honour' }]],
  // 11. the ransom
  61: [[Room, { kind: 'tent', who: [['jassim', 'talk', -200], [-1, 'listen', 300]], v: 2, w: 'settle' }]],
  62: [[QProp, { kind: 'chest', fill: true, v: 0, w: 'offered', big: { count: [0, 10000], sub: 'liras', w: 'thousand', x: 0.5, y: 0.06 } }]],
  63: [[QProp, { kind: 'chest', v: 3, w: 'sum', bg: '#3A2A1A' }]],
  64: [[Room, { ...OFF, who: [['pasha', 'refuse', 0]], cw: 1500, v: 1, w: 'refused', stamp: { text: 'REFUSED', w: 'refused', y: 0.25 } }]],
  65: [[Room, { ...OFF, who: [['pasha', 'point', -200], ['effendi', 'listen', 300]], v: 2, w: 'money' }]],
  66: [[Bay, { k: 'morning', ship: false, fx: -300, cx: -400, v: 3, w: 'readied', who: [[1, 'load', -100], [2, 'load', 180], [3, 'load', 460], ['effendi', 'order', 760]] }]],
  // 12. the march
  67: [[QBattle, { mode: 'march', k: 'morning', fort: false, sold: 6, v: 0, w: 'force', name: { name: 'YUSUF EFFENDI', sub: 'commander of the column', w: 'yusuf' } }]],
  68: [[QBattle, { mode: 'march', k: 'noon', fort: false, sold: 7, v: 1, cw: 1800, w: 'soldiers', tags: [{ text: 'BLUE UNIFORMS', w: 'blue', x: 0.3, y: 0.25 }, { text: 'RED FEZZES', w: 'red', x: 0.7, y: 0.25 }] }]],
  69: [[QBattle, { mode: 'march', k: 'noon', hot: true, sold: 6, v: 2, cw: 2600, w: 'open' }]],
  70: [[QBattle, { mode: 'march', k: 'noon', sold: 6, v: 3, w: 'neared', big: { text: '25 MARCH 1893', w: 'twentyfifth', x: 0.5, y: 0.08 } }]],
  71: [[Desert, { k: 'noon', fs: 0.4, fx: 600, men: 3, mx: -1100, v: 0, w: 'waiting' }]],
  72: [[Desert, { k: 'noon', fort: false, riders: 7, ridge: true, raise: true, rx: -1300, rdx: 380, v: 1, w: 'thousands', dust: true }]],
  // 13. the battle
  73: [[Desert, { k: 'noon', fort: false, riders: 7, rx: -1400, rdx: 400, men: 4, mx: -900, my: 330, v: 2, w: 'estimates', big: { text: '3,000-4,000', sub: 'men', w: 'three', x: 0.5, y: 0.06 } }]],
  74: [[QBattle, { mode: 'fire', k: 'noon', v: 0, w: 'fire' }], [QBattle, { at: 'dust', mode: 'fire', k: 'noon', v: 1, cw: 1800, cx: -500 }]],
  75: [[QBattle, { mode: 'fire', k: 'noon', v: 2, cw: 1700, cx: -900, w: 'hold' }]],
  76: [[QBattle, { mode: 'fire', k: 'gold', sun: true, v: 3, w: 'seven', big: { text: '7 HOURS', w: 'seven', x: 0.75, y: 0.08 } }]],
  77: [[QBattle, { mode: 'retreat', k: 'gold', v: 0, w: 'fall' }]],
  78: [[QMapS, { focus: 'doha', zoom: 650, pins: ['wajbah', 'shaqab'], routes: { back: 0.4 }, v: 1, w: 'shaqab', labels: false }]],
  // 14. Al Shaqab
  79: [[QBattle, { mode: 'shaqab', k: 'gold', v: 2, w: 'shelter', name: { name: 'AL SHAQAB', sub: 'a small fort', w: 'shaqab' } }]],
  80: [[QBattle, { mode: 'shaqab', k: 'gold', v: 3, cw: 2000, w: 'attacked' }]],
  81: [[QProp, { kind: 'skins', empty: true, v: 0, w: 'water', bg: '#3A2A1A' }]],
  82: [[Desert, { k: 'dusk', fort: false, riders: 2, rx: -200, rdx: 500, v: 1, w: 'bedouin', who: [[-5, 'watch', -800]] }]],
  83: [[Desert, { k: 'dusk', fort: false, v: 2, cw: 1600, who: [[-5, 'raise', -200], [-6, 'cheer', 200]], w: 'letters' }], [QProp, { at: 'kuwait', kind: 'letter', heads: ['TO KUWAIT', 'SEND MEN'], v: 0 }]],
  84: [[QMapS, { focus: 'all', zoom: 4400, pins: ['kuwait', 'bidda'], routes: { kuwait: 1 }, cut: 'cut', v: 3, w: 'cut' }]],
  // 15. back to Al Bidda
  85: [[QBattle, { mode: 'retreat', k: 'dusk', v: 1, w: 'road' }]],
  86: [[Bay, { k: 'dusk', sx: 800, v: 2, w: 'retreated', who: [[1, 'walk', -1400], [2, 'walk', -1600], ['effendi', 'walk', -1800]], dirX: 1 }]],
  87: [[Bay, { k: 'dusk', sx: 700, fire: true, fort: false, cx: 300, cw: 2000, v: 3, w: 'shell' }]],
  88: [[Bay, { k: 'dusk', sx: 1300, fire: true, fort: false, cx: -200, cw: 1900, v: 0, w: 'houses' }]],
  89: [[Bay, { k: 'dusk', ship: false, fort: false, flee: true, v: 1, w: 'families' }]],
  90: [[Bay, { k: 'night', sx: 900, v: 2, w: 'nothing' }]],
  // 16. the water
  91: [[Siege, { k: 'morning', ring: 5, v: 0, w: 'surrounded' }]],
  92: [[Siege, { k: 'morning', fs: 0.5, fx: -900, well: true, wx: 700, v: 1, cw: 2200, cx: 100, w: 'smartest', who: [[-3, 'point', 250], [-4, 'nod', 450], ['jassim', 'tell', 1050]] }]],
  93: [[QProp, { kind: 'well', cut: true, v: 2, w: 'water', stamp: { text: 'WATER CUT', w: 'water', y: 0.2 } }]],
  94: [[Siege, { k: 'noon', wall: true, cw: 1800, v: 3, w: 'trapped' }]],
  95: [[Siege, { k: 'noon', wall: true, ring: 4, v: 0, w: 'thirst' }], [QProp, { at: 'stronger', kind: 'skins', empty: true, v: 1, bg: '#3A2A1A' }]],
  96: [[Siege, { k: 'gold', white: true, ring: 4, v: 2, w: 'deal' }]],
  // 17. the deal
  97: [[QProp, { kind: 'letter', heads: ['THE CAPTIVES', 'SAFE PASSAGE'], v: 0, w: 'deal' }]],
  98: [[Bay, { k: 'morning', sx: 800, boat: true, fort: false, v: 1, w: 'freed', who: [['jassim', 'stand', -800], [-1, 'stand', -1050]], dirX: 1 }]],
  99: [[QMapS, { focus: 'south', zoom: 1800, pins: ['bidda', 'ahsa'], routes: { hofuf: 'draw' }, v: 2, w: 'cavalry', labels: false }]],
  100: [[Desert, { k: 'morning', fort: false, v: 3, cw: 1800, who: [['ahmed', 'cheer', -300], ['jassim', 'cheer', 0], [-2, 'cheer', 300]], w: 'captives' }]],
  101: [[Card, { v: 0, q: true, glow: '#5A3A6A', w: 'losses' }]],
  102: [[Prop, { kind: 'file', head: 'BRITISH REPORT, 1893', v: 1, w: 'british', tags: [{ text: 'QATARIS: ~400', w: 'four', x: 0.3, y: 0.25 }, { text: 'OTTOMANS: 40-100', w: 'forty', x: 0.7, y: 0.25 }] }], [Card, { at: 'forty', v: 2, glow: '#5A3A6A', big: { text: '40-100', sub: 'Ottoman soldiers', w: 'forty', y: 0.38 } }]],
  // 18. Istanbul
  103: [[QMapS, { focus: 'all', zoom: 5200, pins: ['bidda'], routes: { istanbul: 'draw' }, v: 0, w: 'istanbul', tags: [{ text: 'ISTANBUL', w: 'istanbul', x: 0.15, y: 0.2 }], name: { name: 'SULTAN ABDUL HAMID II', sub: 'Istanbul', w: 'abdul' } }]],
  104: [[QMapS, { focus: 'gulf', zoom: 4000, q: 'on', v: 1, w: 'revolt' }]],
  105: [[QProp, { kind: 'decree', head: 'FULL PARDON', v: 2, w: 'pardon', stamp: { text: 'PARDON', w: 'pardon', y: 0.2 } }]],
  106: [[Room, { ...OFF, who: [['pasha', 'grieve', 0]], cw: 1500, v: 3, w: 'removed', stamp: { text: 'REMOVED', w: 'removed', y: 0.25 } }]],
  107: [[Bay, { k: 'gold', ship: false, fx: -400, cx: -400, v: 0, w: 'garrison', who: [[1, 'stand', -700]] }], [Room, { at: 'jassims', ...MAJ, who: [['jassim', 'proud', 0], [-1, 'nod', 520], [-4, 'nod', -520]], v: 1 }]],
  108: [[Desert, { k: 'gold', fort: false, riders: 5, rx: -1000, rdx: 450, v: 2, w: 'proved' }]],
  // 19. after Al Wajbah
  109: [[Bay, { k: 'dusk', ship: false, fort: false, v: 3, w: 'lusail', big: { text: 'JULY 1913', w: 'july', x: 0.5, y: 0.08 }, tags: [{ text: 'LUSAIL', w: 'lusail', x: 0.3, y: 0.3 }] }]],
  110: [[Bay, { k: 'morning', sx: 600, boat: true, v: 0, w: 'left', big: { text: '1915', w: 'two', x: 0.8, y: 0.08 } }]],
  111: [[QProp, { kind: 'decree', head: 'TREATY · 1916', v: 1, w: 'treaty' }], [Card, { at: 'independent', v: 2, glow: '#8E2638', big: { text: '1971', sub: 'independence', w: 'independent', y: 0.38 } }]],
  112: [[Desert, { k: 'morning', fs: 0.55, v: 3, w: 'march', who: [['visitor', 'watch', -700], ['visitor2', 'watch', -450]] }]],
  113: [[Desert, { k: 'dawn', fort: false, riders: 4, rx: -800, rdx: 500, v: 0, w: 'modern' }]],
  114: [[Desert, { k: 'gold', fort: false, riders: 5, rx: -1300, rdx: 420, raise: true, v: 1, w: 'sheikh', who: [['jassim', 'proud', 0, 230]] }]],
  // 20. the fort today
  115: [[Desert, { k: 'gold', fs: 0.75, today: true, palms: true, v: 2, w: 'stands', who: [['visitor', 'walk', -1100], ['visitor2', 'walk', -1300]], tags: [{ text: 'AL RAYYAN', w: 'rayyan', x: 0.25, y: 0.25 }] }]],
  116: [[Desert, { k: 'gold', fs: 0.85, today: true, cw: 2000, v: 0, w: 'towers', tags: [{ text: 'ROUND', w: 'round', x: 0.2, y: 0.2 }, { text: 'SQUARE', w: 'square', x: 0.4, y: 0.15 }] }]],
  117: [[QProp, { kind: 'well', v: 3, w: 'wells', bg: '#3A2A1A' }]],
  118: [[Desert, { k: 'gold', fs: 0.6, today: true, v: 1, w: 'visit', who: [['visitor', 'walk', -900], ['visitor2', 'walk', -1100], ['boy', 'walk', -1300]] }]],
  119: [[Hold, { captives: 5, v: 2, w: 'captives' }], [Bay, { at: 'home', k: 'gold', ship: false, fort: false, v: 0, who: [['ahmed', 'walk', -600], [-2, 'walk', -850], ['wo1', 'cheer', 500]] }]],
  120: [[QTitle, { ar: 'معركة الوجبة', en: 'AL WAJBAH · 1893', w: 'wajbah' }]],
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
