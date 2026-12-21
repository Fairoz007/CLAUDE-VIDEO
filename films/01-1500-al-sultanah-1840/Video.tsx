// Al-Sultanah 1840: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// (`at`) or half way through the sentence. Templates: sushots.tsx (Port, Voyage, Under, WMapS, Inside, Show, Rail, Deck2,
// STitle) and shots.tsx (Card). Cast and sets in sukit.tsx (ny0.. New Yorkers, nw0.. women, nk0.. children, cr0.. Omani
// sailors, yk0.. American sailors; named: said, ahmad, ahmadold, roberts, uscap, engcap, amcap, trader, painter, governor,
// vp, police, newsboy, reporter, vanburen, senator, diver, groom, carp, porter, merchant, visitor, kid, auction).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import { Deck2, Inside, Port, Rail, STitle, Show, Under, Voyage, WMapS } from './sushots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MJ = { kind: 'majlis' } as const;
const NY = { place: 'ny' } as const;
const MU = { place: 'muscat' } as const;
const ZN = { place: 'zanzibar' } as const;
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the New York crowd and the ship coming in, frame 0)
  1: [[Port, { ...NY, k: 'morning', ship: 'arrive', crowd: 9, cmode: 'watch', v: 0, w: 'crowds', big: { text: '30 APRIL 1840', w: 'april', x: 0.5, y: 0.08 } }]],
  2: [[Port, { ...NY, k: 'morning', ship: 'moored', furl: false, crowd: 0, cw: 1500, cx: 650, cy: -520, v: 1, w: 'flag', tags: [{ text: 'RED FLAG', w: 'flag', x: 0.62, y: 0.2 }] }]],
  3: [[Port, { ...NY, k: 'morning', gang: true, crowd: 5, crowdX: -1700, cw: 1800, cx: 250, v: 2, w: 'man' }]],
  4: [[WMapS, { focus: 'all', zoom: 4400, routes: { out: 'draw' }, pins: ['muscat', 'zanzibar', 'newyork'], ship: ['out', 'go'], v: 0, w: 'muscat', big: { text: '87 DAYS', w: 'eightyseven', x: 0.8, y: 0.08 } }]],
  5: [[Port, { ...NY, k: 'morning', ship: 'moored', crowd: 6, crowdX: -1800, who: [['ahmad', 'proud', -150]], cw: 1600, v: 3, w: 'envoy', name: { name: 'FIRST ARAB ENVOY', sub: 'to the United States', w: 'envoy' } }]],
  6: [[STitle, { ar: 'السلطانة', en: 'AL-SULTANAH · 1840', w: 'story' }]],
  // 2. Sayyid Said
  7: [[Inside, { ...MJ, who: [['said', 'proud', 0], ['cr1', 'guard', 520], ['cr2', 'guard', -520]], v: 0, w: 'sayyid', name: { name: 'SAYYID SAID BIN SULTAN', sub: 'ruler of Oman and Zanzibar', w: 'sayyid' } }]],
  8: [[Card, { v: 1, glow: '#C8102E', big: { text: '1806', w: 'inherited', y: 0.38 } }], [Card, { at: 'fifty', v: 2, glow: '#8E2638', big: { text: '~50', sub: 'years of rule', w: 'fifty', y: 0.36 } }]],
  9: [[WMapS, { focus: 'oman', zoom: 2300, realm: true, pins: ['muscat', 'zanzibar'], v: 1, w: 'muscat' }]],
  10: [[Port, { ...MU, k: 'morning', ship: 'moored', furl: false, sx: 450, ss: 0.6, dhows: true, who: [['said', 'point', -800], ['cr3', 'listen', -1100]], v: 2, w: 'fleet' }]],
  11: [[Port, { ...MU, k: 'noon', ship: 'moored', cargo: true, who: [['said', 'talk', -550], ['cr4', 'listen', -250]], v: 3, w: 'trader', tags: [{ text: 'TRADER', w: 'trader', x: 0.3, y: 0.22 }] }]],
  12: [[Port, { ...MU, k: 'gold', ship: 'leave', furl: false, sx: 300, who: [['said', 'point', -900]], v: 0, w: 'farthest' }]],
  // 3. Zanzibar and cloves
  13: [[Port, { ...ZN, k: 'morning', ship: 'none', cloves: true, who: [['sw1', 'stand', -1050], ['wo1', 'stand', -560], ['said', 'point', 0]], v: 1, w: 'clove', name: { name: 'ZANZIBAR', sub: 'East Africa', w: 'zanzibar' } }]],
  14: [[WMapS, { focus: 'africa', zoom: 1900, pins: ['zanzibar'], v: 2, w: 'island', big: { text: 'CLOVES', sub: 'one of the largest sources', w: 'cloves', x: 0.75, y: 0.1 } }]],
  15: [[Port, { ...ZN, k: 'noon', ship: 'arrive', dhows: true, shipFlag: 'us', v: 3, w: 'ships' }], [WMapS, { at: 'america', focus: 'all', zoom: 4600, routes: { salem: 'draw' }, pins: ['salem', 'zanzibar'], v: 0 }]],
  16: [[Port, { ...ZN, k: 'noon', ship: 'moored', shipFlag: 'us', who: [['trader', 'talk', -350], ['sw3', 'listen', -50], ['porter', 'carry', -1200]], v: 1, w: 'salem', name: { name: 'SALEM TRADERS', sub: 'Massachusetts', w: 'salem' } }]],
  17: [[Port, { ...ZN, k: 'gold', ship: 'moored', shipFlag: 'us', who: [['trader', 'angry', -250], ['sw2', 'listen', 150]], v: 2, w: 'traders', tags: [{ text: 'LOWER TAXES', w: 'taxes', x: 0.5, y: 0.22 }] }]],
  18: [[Show, { kind: 'treaty', v: 3, w: 'story', head: 'MUSCAT · 1833' }]],
  // 4. the treaty
  19: [[Port, { ...MU, k: 'morning', ship: 'moored', shipFlag: 'us', who: [['roberts', 'walk', -1100], ['yk1', 'walk', -1350]], maxWalk: 700, v: 0, w: 'roberts', name: { name: 'EDMUND ROBERTS', sub: 'American envoy', w: 'roberts' }, big: { text: '1833', w: '1833', x: 0.82, y: 0.08 } }]],
  20: [[Show, { kind: 'letter', v: 1, w: 'letter' }], [Inside, { at: 'treaty', ...MJ, who: [['roberts', 'talk', -250], ['said', 'listen', 300]], v: 2 }]],
  21: [[Inside, { ...MJ, who: [['said', 'sign', -60], ['roberts', 'nod', 460]], papers: true, paperX: 40, v: 3, w: 'signed', big: { text: '21 SEPT 1833', w: 'september', x: 0.5, y: 0.08 }, stamp: { text: 'SIGNED', w: 'signed', y: 0.46, x: 0.74 } }]],
  22: [[Port, { ...MU, k: 'noon', ship: 'moored', shipFlag: 'us', who: [['trader', 'cheer', -400], ['cr2', 'nod', -100]], v: 1, w: 'ships', tags: [{ text: 'LOWEST DUTIES', w: 'lowest', x: 0.4, y: 0.22 }] }]],
  23: [[Show, { kind: 'treaty', v: 2, w: 'treaties', stamp: { text: 'AMONG THE FIRST', w: 'first', y: 0.62, x: 0.62 } }]],
  24: [[Voyage, { k: 'dusk', ship: false, reef: true, cw: 1900, v: 3, w: 'tested', big: { text: '1835', w: 'two', x: 0.8, y: 0.08 } }]],
  // 5. the Peacock
  25: [[Voyage, { k: 'morning', ship: false, peacock: 'sail', px: -400, v: 0, w: 'peacock', name: { name: 'USS PEACOCK', sub: 'American warship', w: 'peacock' } }]],
  26: [[Inside, { kind: 'cabin', log: false, who: [['roberts', 'read', -150]], cw: 1600, v: 1, w: 'ratified', tags: [{ text: 'RATIFIED TREATY', w: 'ratified', x: 0.62, y: 0.25 }] }]],
  27: [[Voyage, { k: 'dawn', ship: false, peacock: 'reef', px: -100, v: 2, w: 'struck', big: { text: '25 SEPT 1835', w: 'september', x: 0.5, y: 0.08 } }], [WMapS, { at: 'masirah', focus: 'masirah', zoom: 1500, pins: ['masirah', 'muscat'], v: 0 }]],
  28: [[Voyage, { k: 'dawn', ship: false, peacock: 'reef', px: -100, ps: 0.8, cw: 1700, cx: -100, v: 1, w: 'stuck' }]],
  29: [[Voyage, { k: 'dawn', ship: false, peacock: 'reef', px: -200, guns: true, v: 3, w: 'cannons' }]],
  30: [[Voyage, { k: 'morning', ship: false, peacock: 'reef', px: -500, boat: true, bx: -200, v: 0, w: 'boat' }]],
  // 6. a friend in need
  31: [[Inside, { ...MJ, who: [['said', 'proud', 0]], cw: 1400, v: 2, w: 'hesitate' }]],
  32: [[Inside, { ...MJ, who: [['said', 'order', -250], ['cr3', 'nod', 300]], v: 1, w: 'sent' }], [Port, { at: 'governors', ...MU, k: 'morning', ship: 'leave', furl: false, sx: 200, who: [['cr1', 'wave', -800], ['cr4', 'wave', -1100]], v: 0 }]],
  33: [[Voyage, { k: 'morning', peacock: 'free', px: -700, rescue: true, v: 3, w: 'met', name: { name: 'RAS AL HADD', sub: 'Oman', w: 'hadd' } }]],
  34: [[Card, { v: 0, q: true, glow: '#C8102E', w: 'expect' }]],
  35: [[Under, { v: 1, w: 'divers', tags: [{ text: 'OMANI DIVERS', w: 'divers', x: 0.3, y: 0.2 }] }]],
  36: [[Port, { ...MU, k: 'gold', ship: 'moored', who: [['uscap', 'cheer', -500], ['yk1', 'cheer', -800], ['said', 'nod', -150]], v: 2, w: 'kindness' }]],
  // 7. the idea
  37: [[Inside, { ...MJ, who: [['trader', 'talk', -350], ['trader2', 'listen', -700], ['said', 'listen', 350]], v: 3, w: 'traders', big: { text: '1839', w: '1839', x: 0.82, y: 0.08 } }]],
  38: [[WMapS, { focus: 'ny', zoom: 1500, pins: ['newyork'], v: 0, w: 'city' }], [Port, { at: 'markets', ...NY, k: 'noon', ship: 'none', crowd: 6, cargo: true, v: 1 }]],
  39: [[Inside, { ...MJ, who: [['said', 'watch', 0]], cw: 1300, v: 2, w: 'idea', tags: [{ text: 'A BOLD IDEA', w: 'bold', x: 0.5, y: 0.2 }] }]],
  40: [[Card, { v: 3, q: true, glow: '#2E5E7E', big: { text: 'TO AMERICA?', w: 'america', y: 0.58 } }]],
  41: [[Show, { kind: 'gifts', items: ['goods', 'gifts', 'greetings', 'president'], v: 0, w: 'gifts' }]],
  42: [[Port, { ...MU, k: 'morning', ship: 'moored', furl: false, sx: 500, v: 1, w: 'sultanah', name: { name: 'AL-SULTANAH', sub: 'the ship of Sayyid Said', w: 'sultanah' } }]],
  // 8. Ahmad bin Na'aman
  43: [[Inside, { ...MJ, who: [['said', 'talk', -250], ['ahmad', 'listen', 300]], v: 2, w: 'man' }]],
  44: [[Inside, { ...MJ, who: [['ahmad', 'proud', 0], ['said', 'nod', -460]], v: 3, w: 'ahmad', name: { name: "AHMAD BIN NA'AMAN AL KAABI", sub: 'secretary and adviser', w: 'ahmad' } }]],
  45: [[Inside, { ...MJ, who: [['ahmad', 'stand', 0]], cw: 1300, v: 0, w: '1784', big: { text: 'c. 1784', w: '1784', x: 0.8, y: 0.08 } }], [Card, { at: 'fiftyfive', v: 1, glow: '#9A6B1F', big: { count: [0, 55], sub: 'years old', w: 'fiftyfive', y: 0.36 } }]],
  46: [[Inside, { ...MJ, who: [['ahmad', 'talk', -150], ['trader', 'listen', 350]], v: 1, w: 'trade', tags: [{ text: 'TRADE', w: 'trade', x: 0.3, y: 0.22 }, { text: 'ENGLISH', w: 'english', x: 0.7, y: 0.22 }] }]],
  47: [[Inside, { kind: 'cabin', who: [['ahmad', 'write', -560]], v: 2, w: 'notebook' }]],
  48: [[Show, { kind: 'logbook', full: true, bg: '#1E2A3A', v: 3, w: 'museum', tags: [{ text: 'MUSEUM · MUSCAT', w: 'museum', x: 0.5, y: 0.14 }] }]],
  // 9. the cargo
  49: [[Port, { ...MU, k: 'morning', ship: 'moored', cargo: true, who: [['porter', 'carry', -1300], ['porter2', 'carry', -1600]], dirX: 1, v: 0, w: 'hold' }]],
  50: [[Show, { kind: 'cargo', items: ['dates', 'coffee', 'cloves'], v: 1 }]],
  51: [[Show, { kind: 'ivory', items: ['ivory', 'copal', 'hides'], v: 2 }]],
  52: [[Show, { kind: 'carpets', items: ['chests', 'carpets'], v: 3, w: 'carpets' }]],
  53: [[Show, { kind: 'gifts', items: ['horses', 'pearls', 'gold', 'carpet'], v: 0, w: 'gifts', tags: [{ text: 'FOR THE PRESIDENT', w: 'president', x: 0.5, y: 0.12 }] }]],
  54: [[Voyage, { k: 'gold', island: 'muscat', sail: false, sx: 100, sy: 30, v: 1, w: 'treasure' }]],
  // 10. setting sail
  55: [[Port, { ...MU, k: 'morning', ship: 'leave', furl: false, sx: 250, who: [['said', 'wave', -900], ['cr1', 'wave', -600]], v: 2, w: 'sailed', big: { text: '23 DEC 1839', w: 'december', x: 0.5, y: 0.08 } }]],
  56: [[Port, { ...ZN, k: 'noon', ship: 'moored', dhows: true, who: [['porter', 'carry', -1300]], dirX: 1, v: 3, w: 'zanzibar' }], [WMapS, { at: 'south', focus: 'africa', zoom: 2600, routes: { oman: 'draw' }, pins: ['muscat', 'zanzibar'], v: 0 }]],
  57: [[Deck2, { k: 'noon', crowdN: 9, wheel: false, v: 1, w: 'aboard', big: { count: [0, 50], suffix: '+', sub: 'men aboard', w: 'fifty', x: 0.78, y: 0.08 } }]],
  58: [[Deck2, { k: 'noon', who: [['engcap', 'stand', 0], ['cr2', 'listen', 420]], v: 2, w: 'english', name: { name: 'ENGLISH CAPTAIN', sub: 'sailing master', w: 'english' } }]],
  59: [[WMapS, { focus: 'suez', zoom: 1700, suez: true, v: 3, w: 'suez' }]],
  60: [[WMapS, { focus: 'all', zoom: 4400, routes: { out: 'draw' }, ship: ['out', 'go'], pins: ['muscat', 'zanzibar', 'cape', 'newyork'], v: 0, w: 'around' }]],
  // 11. the Cape
  61: [[Voyage, { k: 'peach', island: 'cape', sx: 500, v: 1, w: 'cape', name: { name: 'CAPE OF GOOD HOPE', sub: 'southern Africa', w: 'cape' } }]],
  62: [[WMapS, { focus: 'capex', zoom: 2100, pins: ['cape'], v: 2, w: 'oceans', tags: [{ text: 'ATLANTIC', w: 'two', x: 0.2, y: 0.42 }, { text: 'INDIAN OCEAN', w: 'oceans', x: 0.8, y: 0.62 }] }]],
  63: [[Voyage, { storm: true, k: 'storm', ss: 0.85, sail: false, sx: 0, v: 3, w: 'waves' }]],
  64: [[Voyage, { k: 'morning', island: 'cape', sx: -200, dir: -1, v: 0, w: 'rounded' }], [WMapS, { at: 'atlantic', focus: 'cape', zoom: 2600, routes: { out: 0.45 }, ship: ['out', 0.45], pins: ['cape'], v: 1 }]],
  65: [[Voyage, { k: 'noon', island: 'helena', sx: 600, v: 2, w: 'helena', name: { name: 'SAINT HELENA', sub: 'South Atlantic', w: 'helena' } }]],
  66: [[Card, { v: 3, glow: '#5A3A6A', big: { text: 'NAPOLEON', sub: 'died here in exile, 1821', w: 'napoleon', y: 0.38 } }]],
  // 12. the Atlantic
  67: [[Voyage, { k: 'noon', ss: 0.45, cw: 2700, v: 0, w: 'water' }]],
  68: [[Voyage, { k: 'noon', sunX: 0, v: 1, w: 'days' }], [Voyage, { at: 'nights', k: 'night', crewN: 1, v: 2 }]],
  69: [[Show, { kind: 'water', v: 3, w: 'water', tags: [{ text: 'FRESH WATER', w: 'fresh', x: 0.5, y: 0.14 }] }]],
  70: [[Inside, { kind: 'hold', who: [['groom', 'stand', -500]], v: 0, w: 'horses' }]],
  71: [[Inside, { kind: 'cabin', night: true, who: [['ahmad', 'write', -560]], v: 1, w: 'wrote' }]],
  72: [[Voyage, { k: 'dawn', island: 'coast', sx: 500, v: 2, w: 'coast', big: { count: [0, 87], sub: 'days at sea', w: 'eightyseven', x: 0.78, y: 0.08 } }]],
  // 13. arrival
  73: [[Port, { ...NY, k: 'morning', ship: 'arrive', crowd: 0, who: [['ny1', 'watch', -900], ['nw2', 'watch', -1150]], v: 3, w: 'entered', big: { text: '30 APRIL 1840', w: 'april', x: 0.5, y: 0.08 } }]],
  74: [[Port, { ...NY, k: 'morning', ship: 'moored', crowd: 4, crowdX: -1700, v: 0, w: 'rector', name: { name: 'RECTOR STREET', sub: 'lower Manhattan', w: 'rector' } }]],
  75: [[Port, { ...NY, k: 'noon', ship: 'moored', who: [['newsboy', 'wave', -300], ['ny3', 'run', -1300], ['nw2', 'run', -1550]], maxWalk: 900, v: 1, w: 'news', stamp: { text: 'AN ARAB SHIP!', w: 'arab', y: 0.26 } }]],
  76: [[Port, { ...NY, k: 'noon', ship: 'moored', crowd: 11, cmode: 'wave', v: 2, w: 'people', tags: [{ text: 'TALL HATS', w: 'hats', x: 0.25, y: 0.24 }, { text: 'BONNETS', w: 'bonnets', x: 0.55, y: 0.2 }] }]],
  77: [[Show, { kind: 'herald', bg: '#2A2430', v: 3, w: 'herald' }], [Port, { at: 'police', ...NY, k: 'noon', ship: 'moored', crowd: 10, police: true, policeX: 100, v: 0 }]],
  78: [[Port, { ...NY, k: 'noon', ship: 'moored', crowd: 3, crowdX: -1500, who: [['nk1', 'watch', -250], ['cr2', 'wave', 250]], cw: 1500, v: 1, w: 'seen' }]],
  // 14. the envoy
  79: [[Port, { ...NY, k: 'noon', gang: true, crowd: 7, crowdX: -1800, v: 2, w: 'stepped' }]],
  80: [[Port, { ...NY, k: 'noon', ship: 'moored', who: [['ahmad', 'talk', -250], ['ny0', 'listen', 200], ['police', 'listen', 500]], v: 3, w: 'declared', stamp: { text: 'OFFICIAL MISSION', w: 'official', y: 0.24 } }]],
  81: [[Port, { ...NY, k: 'noon', ship: 'moored', crowd: 8, who: [['reporter', 'write', -250]], v: 0, w: 'reporters' }]],
  82: [[Inside, { kind: 'studio', who: [['painter', 'paint', -320], ['ahmad', 'proud', 650]], ex: 150, paint: 'cue', v: 1, w: 'painter', name: { name: 'EDWARD LUDLOW MOONEY', sub: 'painter', w: 'mooney' } }]],
  83: [[Inside, { kind: 'museum', who: [['visitor', 'watch', -700], ['visitor2', 'watch', 700]], v: 2, w: 'painting', name: { name: 'PEABODY ESSEX MUSEUM', sub: 'Salem, Massachusetts', w: 'peabody' } }]],
  84: [[Inside, { kind: 'museum', cw: 1050, cy: -560, v: 0, w: 'face', big: { text: '1840', w: '1840', x: 0.82, y: 0.08 } }]],
  // 15. the welcome
  85: [[Port, { ...NY, k: 'noon', ship: 'moored', crowd: 6, crowdX: -1900, cmode: 'wave', who: [['ahmad', 'nod', -150], ['governor', 'talk', 250]], v: 1, w: 'welcomed' }]],
  86: [[Port, { place: 'yard', k: 'morning', ship: 'moored', who: [['ahmad', 'walk', -1300], ['cr1', 'walk', -1550], ['uscap', 'talk', 300]], maxWalk: 900, v: 2, w: 'navy', name: { name: 'NAVY YARD', sub: 'New York', w: 'navy' } }]],
  87: [[Rail, { k: 'morning', v: 3, w: 'train', tags: [{ text: 'STEAM TRAIN', w: 'steam', x: 0.3, y: 0.2 }] }]],
  88: [[Inside, { kind: 'hall', who: [['ahmad', 'talk', -300], ['governor', 'listen', 200], ['vp', 'nod', 550], ['nw1', 'listen', -700]], v: 0, w: 'reception', tags: [{ text: 'GOVERNOR', w: 'governor', x: 0.55, y: 0.24 }, { text: 'VICE PRESIDENT', w: 'vice', x: 0.76, y: 0.3 }] }]],
  89: [[Port, { place: 'yard', k: 'noon', ship: 'moored', repair: true, v: 1, w: 'repaired', stamp: { text: 'REPAIRED', w: 'expense', y: 0.24 } }]],
  90: [[Voyage, { k: 'morning', peacock: 'free', px: -700, rescue: true, v: 2, w: 'peacock', big: { text: '1835', w: 'peacock', x: 0.8, y: 0.08 } }]],
  // 16. the market
  91: [[Port, { ...NY, k: 'noon', ship: 'moored', cargo: true, who: [['ahmad', 'talk', -350], ['merchant', 'listen', 0]], v: 3, w: 'sell' }]],
  92: [[Port, { ...NY, k: 'noon', ship: 'moored', cargo: true, who: [['merchant', 'talk', -450], ['trader2', 'nod', -150], ['porter', 'carry', 300]], dirX: -1, v: 0, w: 'sold' }]],
  93: [[Inside, { kind: 'shop', who: [['ahmad', 'point', -350], ['merchant', 'talk', 150]], v: 1, w: 'bought' }]],
  94: [[Inside, { kind: 'shop', who: [['ahmad', 'proud', -650]], v: 2, w: 'chandeliers', tags: [{ text: 'CHANDELIERS', w: 'chandeliers', x: 0.38, y: 0.2 }, { text: 'MIRRORS', w: 'mirrors', x: 0.72, y: 0.24 }] }]],
  95: [[Show, { kind: 'ledger', v: 3, w: 'account', stamp: { text: 'SMALL PROFIT', w: 'large', y: 0.66, x: 0.66 } }]],
  96: [[Inside, { kind: 'hall', who: [['ahmad', 'proud', -200], ['governor', 'nod', 250]], v: 0, w: 'value' }]],
  // 17. the gifts and Congress
  97: [[Show, { kind: 'gifts', items: ['problem', 'gifts', 'president', 'van'], v: 1, w: 'van', name: { name: 'MARTIN VAN BUREN', sub: '8th President of the United States', w: 'van' } }]],
  98: [[Inside, { kind: 'office', who: [['vanburen', 'refuse', 0]], cw: 1400, v: 2, w: 'law', tags: [{ text: 'THE LAW', w: 'law', x: 0.3, y: 0.22 }], stamp: { text: 'NOT FOR HIMSELF', w: 'himself', y: 0.3 } }]],
  99: [[Inside, { kind: 'congress', who: [['senator', 'talk', 0]], v: 3, w: 'debated', name: { name: 'CONGRESS', sub: 'Washington', w: 'congress' } }], [Inside, { at: 'agreed', kind: 'congress', vote: true, v: 0, stamp: { text: 'ACCEPTED', w: 'government', y: 0.24 } }]],
  100: [[Port, { ...NY, k: 'noon', ship: 'none', horses: true, hx: 300, crowd: 4, crowdX: -1700, who: [['auction', 'order', -350]], v: 1, w: 'auction', stamp: { text: 'SOLD', w: 'sold', y: 0.26, x: 0.7 } }], [WMapS, { at: 'washington', focus: 'ny', zoom: 2000, pins: ['washington', 'newyork'], v: 2 }]],
  101: [[Show, { kind: 'pearls', gone: true, found: 'found', v: 3, w: 'stolen', stamp: { text: 'STOLEN', w: 'stolen', y: 0.22 } }]],
  102: [[Show, { kind: 'carpets', items: ['carpet', 'carpet'], v: 0, w: 'carpet', bg: '#1E2A3A', tags: [{ text: 'SMITHSONIAN', w: 'smithsonian', x: 0.5, y: 0.14 }] }]],
  // 18. gifts for home
  103: [[Port, { ...NY, k: 'gold', ship: 'moored', who: [['porter', 'carry', -1300], ['porter2', 'carry', -1600]], dirX: 1, v: 1, w: 'home' }]],
  104: [[Port, { ...NY, k: 'gold', ship: 'moored', who: [['uscap', 'talk', -250], ['ahmad', 'nod', 200]], v: 2, w: 'gifts' }]],
  105: [[Show, { kind: 'retgifts', items: ['barge', 'colt', 'mirrors', 'chandelier'], v: 3 }]],
  106: [[Port, { ...NY, k: 'morning', ship: 'leave', furl: false, sx: 400, crowd: 8, cmode: 'wave', v: 0, w: 'left', big: { text: '7 AUGUST 1840', w: 'august', x: 0.5, y: 0.08 } }]],
  107: [[Deck2, { k: 'morning', coast: 'ny', who: [['amcap', 'stand', 0], ['ahmad', 'talk', 450]], v: 1, w: 'american', name: { name: 'AMERICAN CAPTAIN', sub: 'for the voyage home', w: 'american' } }]],
  108: [[Port, { ...NY, k: 'gold', ship: 'leave', furl: false, sx: 600, crowd: 10, cmode: 'wave', v: 2, w: 'city' }]],
  // 19. home
  109: [[Port, { ...ZN, k: 'morning', ship: 'arrive', dhows: true, who: [['sw1', 'wave', -1000], ['wo2', 'wave', -700]], v: 3, w: 'anchored', big: { text: '8 DEC 1840', w: 'december', x: 0.5, y: 0.08 } }]],
  110: [[Port, { ...ZN, k: 'noon', gang: true, who: [['sw2', 'cheer', -1150], ['wo1', 'cheer', -1400]], v: 0, w: 'ashore' }]],
  111: [[WMapS, { focus: 'all', zoom: 4600, routes: { out: 1, back: 'draw' }, pins: ['muscat', 'zanzibar', 'helena', 'newyork'], v: 1, w: 'voyage', big: { text: '~1 YEAR', w: 'year', x: 0.8, y: 0.08 } }]],
  112: [[Port, { ...ZN, k: 'dusk', ship: 'none', who: [['ahmadold', 'walk', -800]], maxWalk: 600, v: 2, w: 'lived', big: { text: '1869', w: '1869', x: 0.8, y: 0.08 } }]],
  113: [[Inside, { ...MJ, who: [['said', 'proud', 0], ['cr1', 'guard', 520]], v: 3, w: 'sayyid', big: { text: '1806 - 1856', w: '1856', x: 0.5, y: 0.08 } }]],
  114: [[Voyage, { k: 'dusk', sx: 200, v: 0, w: 'story' }]],
  // 20. the legacy
  115: [[Voyage, { k: 'noon', ss: 0.85, sx: 300, gulls: true, v: 1, w: 'first', name: { name: 'AL-SULTANAH', sub: 'first known Arab mission ship to the US', w: 'ship' } }]],
  116: [[Inside, { kind: 'hall', who: [['ahmad', 'nod', -250], ['governor', 'nod', 250]], v: 2, w: 'friendship' }], [Show, { at: 'oldest', kind: 'treaty', v: 3 }]],
  117: [[Inside, { kind: 'museum', who: [['visitor', 'watch', -700], ['kid', 'watch', -420]], v: 0, w: 'museum' }]],
  118: [[Inside, { kind: 'museum', who: [['kid', 'point', -320], ['visitor2', 'listen', 620]], cw: 1500, v: 1, w: 'oceans' }]],
  119: [[Card, { v: 2, glow: '#C8642E', big: { text: '1 SHIP · 87 DAYS', sub: 'and one small notebook', w: 'one', y: 0.38 } }]],
  120: [[Voyage, { k: 'gold', sunX: 0, sx: 200, ss: 0.7, v: 0, w: 'world' }]],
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
