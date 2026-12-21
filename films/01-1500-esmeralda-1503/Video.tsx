// Esmeralda 1503: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the sets in eskit.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Below, Card, Deck, India, Lab, MapS, O, Palace, Prop, SeaShip, Shore, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const FI = [['fisher', 'warn', -300], ['fisher2', 'sky', 0], ['fisher3', 'point', 300]];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro
  1: [[Shore, { k: 'peach', who: FI, ships: 2, v: 0, w: 'warned' }], [Deck, { k: 'peach', who: [['vicente', 'refuse', 200]], v: 2, at: 'refused', stamp: { text: 'NO', w: 'refused', y: 0.25 } }]],
  2: [[SeaShip, { k: 'storm', storm: true, ships: 1, sink: true, w: 'floor', v: 1 }], [Below, { dark: 0.5, bury: 0.2, v: 0, at: 'went' }]],
  3: [[Below, { dark: 0.6, finds: true, v: 2 }], [Prop, { kind: 'trio', v: 0, at: 'tool' }]],
  4: [[Below, { dark: 0.6, bury: 'grow', v: 3, big: { text: '5 CENTURIES', w: 'five', y: 0.1 } }], [MapS, { focus: 'islands', zoom: 2400, islands: true, w: 'island', at: 'island' }]],
  5: [[SeaShip, { k: 'morning', ships: 1, v: 0, cw: 1800, name: { name: 'ESMERALDA', sub: 'a Portuguese carrack', w: 'esmeralda' } }], [Deck, { k: 'morning', who: [['vicente', 'proud', 0]], v: 1, at: 'captain', tags: [{ text: "Vasco da Gama's uncle", x: 0.5, y: 0.2, w: 'uncle' }] }]],
  6: [[Title, { ar: 'إزميرالدا', en: 'ESMERALDA · 1503' }]],
  // 2. the road to India
  7: [[MapS, { cape: 'draw', pins: ['lisbon', 'calicut'], w: 'reached', big: { text: '1498', w: 'fourteen', x: 0.75, y: 0.1 } }]],
  8: [[MapS, { cape: 1, focus: 'india', zoom: 3600, pins: ['calicut'], v: 1, tags: [{ text: 'Around Africa', x: 0.3, y: 0.6, w: 'africa' }, { text: 'Spice ports', x: 0.7, y: 0.3, w: 'spice' }] }]],
  9: [[Deck, { k: 'gold', sacks: true, who: [['gama', 'tell', 300], [0, 'cheer', -300]], v: 0 }], [Palace, { sacks: true, kact: 'shock', who: [['gama', 'tell', 500]], at: 'news', v: 2 }]],
  10: [[SeaShip, { k: 'gold', dhows: true, ships: 0, v: 1, tags: [{ text: 'Arab merchants', x: 0.3, y: 0.25, w: 'arab' }] }], [MapS, { cape: 1, v: 3, at: 'another', stamp: { text: 'A NEW ROAD', w: 'road', y: 0.2 } }]],
  11: [[Palace, { gold: true, kact: 'greed', v: 0, name: { name: 'KING MANUEL I', sub: 'of Portugal', w: 'manuel' } }]],
  12: [[Palace, { kact: 'order', who: [['gama', 'nod', 500]], v: 1 }], [SeaShip, { k: 'morning', fleet: true, ships: 1, v: 2, at: 'war' }]],
  // 3. the fleet
  13: [[SeaShip, { k: 'morning', fleet: true, ships: 0, port: false, v: 0, big: { count: [0, 20], sub: 'ships', w: 'twenty' }, tags: [{ text: 'Lisbon, 1502', x: 0.25, y: 0.25, w: 'lisbon' }] }]],
  14: [[SeaShip, { k: 'noon', ships: 1, cw: 1500, v: 1 }], [Deck, { k: 'noon', cannon: true, who: [[1, 'idle', 300], [2, 'talk', 700]], v: 3, at: 'cannons' }]],
  15: [[SeaShip, { k: 'noon', ships: 1, cw: 1700, v: 2, big: { text: 'ESMERALDA', sub: 'the emerald', w: 'esmeralda' } }]],
  16: [[Deck, { k: 'noon', who: [['vicente', 'order', 0], [3, 'nod', 500]], v: 0, name: { name: 'VICENTE SODRE', sub: "da Gama's uncle", w: 'vicente' } }]],
  17: [[SeaShip, { k: 'noon', ships: 2, v: 1, tags: [{ text: 'Esmeralda', x: 0.3, y: 0.3, w: 'beside' }, { text: 'Sao Pedro', x: 0.7, y: 0.3, w: 'pedro' }] }], [Deck, { k: 'noon', who: [['bras', 'proud', 100]], v: 2, at: 'brother', name: { name: 'BRAS SODRE', sub: 'his brother', w: 'bras' } }]],
  18: [[Deck, { k: 'peach', who: [['vicente', 'proud', -250], ['bras', 'talk', 250]], v: 3 }]],
  // 4. the order
  19: [[Deck, { k: 'dawn', coast: true, who: [['gama', 'tell', -150]], v: 0, big: { text: '1503', w: 'fifteen', x: 0.75, y: 0.1 } }]],
  20: [[Deck, { k: 'dawn', coast: true, who: [['gama', 'order', -300], ['vicente', 'nod', 250]], v: 1 }], [Card, { ships: 5, at: 'five', big: { count: [0, 5], sub: 'small ships', w: 'five', y: 0.62 } }]],
  21: [[Deck, { k: 'dawn', coast: true, who: [['gama', 'order', -200], ['vicente', 'listen', 280]], v: 2, cw: 1600, stamp: { text: 'GUARD INDIA', w: 'guard', y: 0.22 } }]],
  22: [[India, { k: 'gold', who: [['ally', 'watch', -300], [0, 'watch', 200]], v: 0, tags: [{ text: 'Cochin', x: 0.25, y: 0.2, w: 'cochin' }, { text: 'Cannanore', x: 0.7, y: 0.2, w: 'cannanore' }] }]],
  23: [[India, { k: 'dusk', palace: true, who: [['zamorin', 'watch', 400]], ships: 3, v: 1, name: { name: 'RULER OF CALICUT', sub: 'the Zamorin', w: 'ruler' } }]],
  24: [[SeaShip, { k: 'peach', ships: 3, sail: true, dir: -1, v: 2 }], [MapS, { focus: 'arabia', zoom: 4200, cape: 0.92, v: 0, at: 'believing' }]],
  // 5. disobedience
  25: [[Prop, { kind: 'letter', v: 0, stamp: { text: 'ROYAL COMMISSION', w: 'commission', y: 0.25 } }], [MapS, { focus: 'aden', zoom: 3600, pins: ['aden'], v: 1, at: 'red', tags: [{ text: 'Red Sea', x: 0.4, y: 0.3, w: 'red' }] }]],
  26: [[SeaShip, { k: 'noon', dhows: true, ships: 0, v: 2 }]],
  27: [[India, { k: 'gold', who: [['ally', 'scared', 0]], ships: 4, v: 2 }], [MapS, { aden: 'draw', focus: 'aden', zoom: 4200, pins: ['cochin', 'aden'], at: 'sailed' }]],
  28: [[Deck, { k: 'noon', who: [['vicente', 'order', -400], [1, 'angry', 100], [2, 'refuse', 450]], v: 0 }]],
  29: [[Deck, { k: 'noon', who: [['vicente', 'shake', -250], ['bras', 'refuse', 250]], v: 1 }]],
  30: [[India, { k: 'dusk', who: [['ally', 'grieve', -100], [0, 'scared', 300]], v: 3, stamp: { text: 'LEFT ALONE', w: 'alone', y: 0.25 } }]],
  // 6. the plunder
  31: [[SeaShip, { k: 'noon', ships: 2, chase: true, sail: true, v: 0 }]],
  32: [[Deck, { k: 'noon', chest: true, w: 'goods', who: [['bras', 'greed', -350], [1, 'cheer', 450]], v: 1, big: { count: [0, 5], sub: 'Arab ships seized', w: 'five', x: 0.72 } }]],
  33: [[Deck, { k: 'peach', chest: true, chestX: 0, who: [['bras', 'greed', -350], [2, 'angry', 400]], v: 2 }], [Card, { q: true, at: 'who' }]],
  34: [[Prop, { kind: 'pages', v: 1 }], [Deck, { k: 'peach', chest: true, chestX: 0, who: [['vicente', 'count', -300], ['bras', 'greed', 300]], at: 'far', v: 0 }]],
  35: [[Prop, { kind: 'gold', v: 2, stamp: { text: "THE KING'S FIFTH", w: 'fifth', y: 0.22 } }]],
  36: [[Deck, { k: 'dusk', who: [[1, 'angry', -500], [2, 'angry', -150], [3, 'angry', 200], ['vicente', 'refuse', 560]], v: 3 }], [SeaShip, { k: 'dusk', ships: 3, sail: true, v: 1, at: 'east' }]],
  // 7. the Hallaniyat islands
  37: [[MapS, { aden: 'draw', focus: 'arabia', zoom: 3600, pins: ['dhofar'], islands: true, w: 'islands' }]],
  38: [[MapS, { aden: 1, focus: 'islands', zoom: 2200, islands: true, v: 1, tags: [{ text: 'Hallaniyat Islands', x: 0.5, y: 0.25, w: 'hallaniyat' }, { text: 'Kuria Muria', x: 0.5, y: 0.72, w: 'kuria' }] }]],
  39: [[Shore, { k: 'morning', v: 0, cx: -400 }], [Shore, { k: 'morning', v: 3, at: 'narrow', skiffs: true, name: { name: 'AL HALLANIYAH', sub: 'off Dhofar, Oman', w: 'hallaniyah' } }]],
  40: [[Shore, { k: 'morning', nets: true, skiffs: true, who: [['fisher', 'net', -500], ['fisher2', 'talk', 400]], v: 1 }]],
  41: [[SeaShip, { k: 'peach', ships: 3, isle: true, v: 2 }], [Shore, { k: 'peach', ships: 3, who: [['fisher3', 'watch', -200]], v: 0, at: 'repair' }]],
  42: [[SeaShip, { k: 'dusk', ships: 2, isle: true, v: 3, cw: 2600 }]],
  // 8. the warning
  43: [[Deck, { k: 'peach', fishers: true, isle: true, who: [['vicente', 'listen', 350]], v: 0 }]],
  44: [[Shore, { k: 'dusk', who: FI, ships: 2, v: 1, w: 'storm' }], [Deck, { k: 'dusk', fishers: true, who: [['bras', 'listen', 350]], v: 2, at: 'protect', stamp: { text: 'STORM COMING', w: 'storm', y: 0.22 } }]],
  45: [[MapS, { focus: 'islands', zoom: 1600, islands: true, v: 0, tags: [{ text: 'South side: shelter', x: 0.5, y: 0.75, w: 'south' }] }]],
  46: [[Shore, { k: 'peach', nets: true, skiffs: true, who: [['fisher', 'talk', -200], ['fisher2', 'nod', 200]], v: 2 }]],
  47: [[Shore, { k: 'dusk', skiffs: true, who: [['fisher3', 'sky', 0]], v: 3 }], [SeaShip, { k: 'storm', storm: true, ships: 0, rocks: true, v: 1, at: 'seen' }]],
  48: [[Deck, { k: 'dusk', fishers: true, who: [['vicente', 'watch', 350]], v: 1 }], [Card, { q: true, glow: '#FFC93C', at: 'will' }]],
  // 9. the split
  49: [[SeaShip, { k: 'peach', ships: 4, sail: true, isle: 'left', v: 0, big: { count: [0, 4], sub: 'captains listened', w: 'four', x: 0.72 } }]],
  50: [[Deck, { k: 'dusk', who: [['vicente', 'shake', -250], ['bras', 'refuse', 250]], v: 2, stamp: { text: 'REFUSED', w: 'refused', y: 0.22 } }]],
  51: [[Deck, { k: 'dusk', chest: true, chestX: 0, who: [['bras', 'greed', -350], ['vicente', 'proud', 350]], v: 3 }]],
  52: [[Deck, { k: 'dusk', who: [[1, 'angry', -500], [2, 'angry', -200], ['vicente', 'watch', 400]], v: 0 }]],
  53: [[Prop, { kind: 'anchor', v: 1 }], [SeaShip, { k: 'dusk', ships: 2, s: 1.1, cw: 1800, v: 0, at: 'huge' }]],
  54: [[SeaShip, { k: 'dusk', ships: 2, isle: true, v: 1, cw: 2800, tags: [{ text: 'Esmeralda', x: 0.35, y: 0.3, w: 'esmeralda' }, { text: 'Sao Pedro', x: 0.65, y: 0.3, w: 'sao' }] }]],
  // 10. the storm
  55: [[SeaShip, { k: 'storm', storm: true, ships: 2, isle: true, lightning: true, v: 0, big: { text: 'MAY 1503', w: 'may', x: 0.72 } }]],
  56: [[SeaShip, { k: 'storm', storm: true, ships: 1, cw: 1800, lightning: true, v: 2 }]],
  57: [[Deck, { k: 'storm', storm: true, ropes: true, w: 'snapped', who: [[1, 'brace', -300], ['vicente', 'scared', 300]], v: 1 }]],
  58: [[Below, { anchor: true, dark: 0.5, bury: 0, v: 0 }]],
  59: [[SeaShip, { k: 'storm', storm: true, ships: 2, drag: true, rocks: true, v: 1, cw: 2600 }], [Deck, { k: 'storm', storm: true, who: [[2, 'brace', -300], ['bras', 'scared', 300]], v: 3, at: 'stop' }]],
  60: [[SeaShip, { k: 'peach', ships: 4, isle: 'left', v: 2, stamp: { text: 'SAFE', w: 'safe', y: 0.22 } }]],
  // 11. the wreck
  61: [[Shore, { k: 'storm', storm: true, survivors: true, w: 'reached', drift: true, v: 0 }]],
  62: [[SeaShip, { k: 'storm', storm: true, ships: 1, cw: 2000, v: 1 }]],
  63: [[SeaShip, { k: 'storm', storm: true, ships: 1, sink: true, w: 'split', rocks: true, v: 2 }]],
  64: [[SeaShip, { k: 'storm', storm: true, ships: 1, sink: true, w: 'down', sy: 200, v: 0 }], [Card, { ship: true, at: 'uncle', name: { name: 'VICENTE SODRE', sub: 'went down with his ship', w: 'uncle' } }]],
  65: [[SeaShip, { k: 'dusk', ships: 0, drift: true, v: 3 }], [Shore, { k: 'dusk', drift: true, v: 1, at: 'shore' }]],
  66: [[SeaShip, { k: 'dusk', ships: 0, isle: true, gulls: true, v: 0, cw: 2800 }]],
  // 12. after the storm
  67: [[Shore, { k: 'dawn', who: [['bras', 'grieve', 0]], drift: true, v: 0 }]],
  68: [[Shore, { k: 'dawn', who: [['bras', 'grieve', -100]], v: 2 }], [Card, { q: true, glow: '#7A6AA8', at: 'knows' }]],
  69: [[Shore, { k: 'morning', who: [[1, 'grieve', -400], [2, 'talk', 0], [3, 'listen', 400]], v: 1 }]],
  70: [[Deck, { k: 'morning', who: [['ataide', 'order', 0], [1, 'cheer', -450], [2, 'nod', 450]], v: 0, name: { name: 'PERO DE ATAIDE', sub: 'the new commander', w: 'pero' } }]],
  71: [[SeaShip, { k: 'morning', ships: 4, sail: true, v: 1 }], [MapS, { focus: 'arabia', zoom: 4200, aden: 0, pins: ['hallaniyat', 'india'], v: 2, at: 'india' }]],
  72: [[Below, { dark: 0.6, bury: 0.2, v: 3 }]],
  // 13. five centuries
  73: [[Below, { dark: 0.6, bury: 'grow', time: true, v: 0 }]],
  74: [[SeaShip, { k: 'gold', dhows: true, port: true, ships: 0, v: 1, gulls: true }]],
  75: [[Below, { dark: 0.6, bury: 'grow', v: 2 }]],
  76: [[Below, { dark: 0.7, bury: 0.7, v: 1 }]],
  77: [[Below, { dark: 0.7, bury: 0.8, finds: true, v: 0 }]],
  78: [[Below, { dark: 0.7, bury: 0.8, finds: true, v: 3 }], [Prop, { kind: 'trio', v: 2, at: 'waiting' }]],
  // 14. the search
  79: [[Prop, { kind: 'pages', v: 0, big: { text: '1998', w: 'nineteen', x: 0.75, y: 0.1 } }]],
  80: [[SeaShip, { k: 'morning', research: true, ships: 0, isle: true, v: 1, name: { name: 'DAVID MEARNS', sub: 'shipwreck hunter', w: 'david' } }]],
  81: [[Prop, { kind: 'pages', v: 2, big: { text: '6 MONTHS', sub: 'in the archives', w: 'six' } }]],
  82: [[Prop, { kind: 'letter', v: 3 }], [Prop, { kind: 'pages', v: 1, at: 'descriptions' }]],
  83: [[SeaShip, { k: 'morning', research: true, ships: 0, isle: true, v: 2 }], [Below, { dark: 0.3, bury: 0.8, divers: 2, down: true, at: 'divers' }]],
  84: [[Below, { dark: 0.3, bury: 0.8, divers: 1, finds: true, v: 0, stamp: { text: 'FOUND', w: 'found', y: 0.22 } }]],
  // 15. the dig
  85: [[Card, { v: 1, big: { text: '15 YEARS', sub: 'later', w: 'fifteen' } }]],
  86: [[Below, { dark: 0.3, bury: 0.7, divers: 2, v: 2, big: { text: '2013-2015', w: 'twenty', x: 0.72 } }]],
  87: [[SeaShip, { k: 'noon', research: true, ships: 0, isle: true, v: 3, tags: [{ text: "Oman's Ministry of Heritage and Culture", x: 0.5, y: 0.2, w: 'ministry' }] }]],
  88: [[Below, { dark: 0.3, bury: 0.6, divers: 1, fan: true, grid: true, v: 0 }]],
  89: [[Below, { dark: 0.3, bury: 0.5, finds: true, grid: true, v: 1, big: { count: [0, 2800], sub: 'objects', w: 'two' } }]],
  90: [[Below, { dark: 0.35, bury: 0.5, finds: true, v: 2 }], [Card, { q: true, glow: '#FFC93C', at: 'three', big: { text: '3', sub: 'surprises', w: 'three', y: 0.62 } }]],
  // 16. the bell
  91: [[Below, { dark: 0.3, bury: 0.5, divers: 1, obj: 'bell', lift: true, w: 'bell', v: 0 }], [Prop, { kind: 'bell', crust: 0.2, v: 1, at: 'twenty', big: { text: '2013', w: 'twenty', x: 0.75, y: 0.1 } }]],
  92: [[Prop, { kind: 'bell', crust: 1, v: 2 }]],
  93: [[Lab, { kind: 'bell', w: 'scanned', v: 0 }]],
  94: [[Prop, { kind: 'bell', scan: true, w: 'numbers', v: 1, lab: true }]],
  95: [[Card, { v: 0, big: { text: '1498', w: 'fourteen' } }], [MapS, { cape: 1, pins: ['calicut'], focus: 'india', zoom: 3600, at: 'year', v: 1 }]],
  96: [[Prop, { kind: 'bell', crust: 0.1, v: 3, swing: 6, stamp: { text: "OLDEST SHIP'S BELL", w: 'oldest', y: 0.2 } }]],
  // 17. the letters and the coin
  97: [[Below, { dark: 0.3, bury: 0.5, obj: 'ball', divers: 1, v: 0 }], [Prop, { kind: 'ball', w: 'letters', v: 1, at: 'thirty', big: { count: [0, 35], sub: 'carved', w: 'thirty', x: 0.75 } }]],
  98: [[Prop, { kind: 'ball', w: 'v', v: 2, stamp: { text: 'V S = VICENTE SODRE', w: 'initials', y: 0.2 } }]],
  99: [[Deck, { k: 'dusk', cannon: true, who: [['vicente', 'proud', 200]], v: 3 }]],
  100: [[Below, { dark: 0.3, bury: 0.5, obj: 'coin', lift: true, w: 'coin', v: 1 }], [Prop, { kind: 'coin', v: 0, at: 'king', big: { text: '1499', w: 'fourteen', x: 0.75, y: 0.1 } }]],
  101: [[Prop, { kind: 'coin', v: 2, tags: [{ text: 'The Indio', x: 0.3, y: 0.7, w: 'indio' }, { text: 'Only 1 other known', x: 0.7, y: 0.7, w: 'one' }] }]],
  102: [[Prop, { kind: 'coin', v: 3, bg: '#1C1430', stamp: { text: 'THE GHOST COIN', w: 'ghost', y: 0.2 } }]],
  // 18. the disc
  103: [[Below, { dark: 0.3, bury: 0.5, obj: 'disc', lift: true, divers: 1, v: 0 }], [Prop, { kind: 'disc', v: 1, at: 'twenty', big: { text: '2014', w: 'twenty', x: 0.75, y: 0.1 } }]],
  104: [[Prop, { kind: 'disc', v: 2, tags: [{ text: 'Royal arms', x: 0.3, y: 0.3, w: 'arms' }, { text: "King Manuel's sphere", x: 0.7, y: 0.7, w: 'sphere' }] }]],
  105: [[Card, { q: true, v: 0 }], [Lab, { kind: 'disc', w: 'laser', at: 'engineers', v: 1, name: { name: 'UNIVERSITY OF WARWICK', sub: 'laser scan', w: 'warwick' } }]],
  106: [[Prop, { kind: 'disc', laser: true, w: 'eighteen', v: 3, big: { count: [0, 18], sub: 'lines, 5 degrees apart', w: 'eighteen', y: 0.72 } }]],
  107: [[Deck, { k: 'noon', astro: true, who: [[1, 'measure', 0]], v: 0, tags: [{ text: "Mariner's astrolabe", x: 0.5, y: 0.2, w: 'astrolabe' }] }]],
  108: [[Prop, { kind: 'disc', v: 1, stamp: { text: 'OLDEST ASTROLABE', w: 'oldest', y: 0.2 } }]],
  // 19. what remained
  109: [[Prop, { kind: 'news', v: 0, big: { text: '2016', w: 'twenty', x: 0.5, y: 0.05 } }]],
  110: [[SeaShip, { k: 'gold', ships: 1, v: 1, tags: [{ text: 'Age of Discovery', x: 0.5, y: 0.2, w: 'discovery' }] }]],
  111: [[SeaShip, { k: 'gold', fleet: true, ships: 0, v: 2 }], [MapS, { focus: 'islands', zoom: 2200, islands: true, at: 'sea', v: 3 }]],
  112: [[Prop, { kind: 'trio', v: 0 }]],
  113: [[Below, { dark: 0.6, bury: 0.6, v: 1 }]],
  114: [[Shore, { k: 'gold', who: FI, nets: true, skiffs: true, v: 2 }]],
  // 20. the end
  115: [[Deck, { k: 'noon', cannon: true, letter: true, who: [['vicente', 'proud', 300]], v: 0 }], [Shore, { k: 'peach', who: [['fisher', 'sky', 0]], v: 1, at: 'fishermen' }]],
  116: [[SeaShip, { k: 'morning', ships: 4, sail: true, v: 1, big: { count: [0, 4], sub: 'ships survived', w: 'four', x: 0.72 } }]],
  117: [[Deck, { k: 'dusk', who: [['vicente', 'refuse', -250], ['bras', 'refuse', 250]], v: 2 }], [SeaShip, { k: 'storm', storm: true, ships: 1, sink: true, at: 'drowned', v: 3 }]],
  118: [[Prop, { kind: 'bell', crust: 0.6, v: 1 }], [Prop, { kind: 'disc', v: 2, at: 'astrolabe' }]],
  119: [[Shore, { k: 'dusk', who: FI, ships: 0, v: 0 }], [Title, { at: 'omani' }]],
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
