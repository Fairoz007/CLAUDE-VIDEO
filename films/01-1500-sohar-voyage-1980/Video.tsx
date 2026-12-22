// The Sohar voyage (1980-1981): the film. One or two shots per narrated sentence (part n); a second shot starts at its cue
// word (o.at) or half way through the sentence. Templates: soshots.tsx (SSea, SDeck, SYard, SForest, SPortM, SRound, SDeep,
// SObj, SMap, STitle) with this film's sets in sokit.tsx; IPort, IRoom and Night from the Ibn Majid kit (ibshots.tsx);
// Card from shots.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import './ibkit';
import './sokit';
import { IPort, IRoom, Night } from './ibshots';
import { SDeck, SDeep, SForest, SMap, SObj, SPortM, SRound, SSea, STitle, SYard } from './soshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the ship is already in the night storm, men on deck)
  1: [[SSea, { k: 'night', storm: true, crew: 4, ss: 0.6, v: 0, cw: 2200, w: 'four', big: { text: '4:00 AM', w: 'four', x: 0.5, y: 0.08 } }], [SSea, { at: 'wooden', k: 'night', storm: true, crew: 4, ss: 0.8, snap: true, cy: -500, cw: 2000, v: 2, w: 'snapped' }]],
  2: [[SSea, { hull: true, k: 'gold', v: 1, w: 'nail', big: { text: '0 NAILS', w: 'nail', x: 0.5, y: 0.1 } }], [SObj, { at: 'sewn', kind: 'seam', v: 0, w: 'sewn', tags: [{ text: 'COCONUT ROPE', x: 0.5, y: 0.78, w: 'coconut' }] }]],
  3: [[SMap, { focus: 'all', zoom: 3000, routes: { voyage: 'draw' }, ship: ['voyage', 'go'], pins: ['sur', 'canton'], left: ['sur'], v: 0, w: 'thousands', big: { text: '9,600 KM', sub: 'Oman to China', w: 'thousands', x: 0.5, y: 0.6 } }]],
  4: [[SObj, { kind: 'tale', pic: 'roc', v: 1, w: 'sindbad', tags: [{ text: 'THE AGE OF SINDBAD?', x: 0.5, y: 0.1, w: 'age' }] }], [Card, { at: 'nineteen', v: 2, big: { text: '1981', w: 'nineteen', y: 0.38 } }]],
  5: [[SSea, { k: 'gold', sail: true, shipX: -500, ss: 0.62, crew: 3, v: 3, gulls: true, w: 'sohar', name: { name: 'SOHAR', sub: 'an Omani ship', w: 'sohar' } }]],
  6: [[Card, { q: true, v: 0, w: 'question' }], [STitle, { at: 'china' }]],
  // 2. the hallway of China
  7: [[IPort, { place: 'julfar', k: 'morning', ships: [['dhow', -700, 0.4, 'moor'], ['dhow', 900, 0.38, 'leave'], ['ganj', 300, 0.35, 'moor']], crowd: 5, ckind: 'om', cargo: true, v: 1, w: 'sohar', name: { name: 'SOHAR', sub: 'port of the Arabs, 10th century', w: 'sohar' } }]],
  8: [[IRoom, { kind: 'study', desk: 'coast', who: [['muq', 'write', -400]], deskX: -400, v: 0, w: 'geographer', name: { name: 'AL-MUQADDASI', sub: 'geographer, 10th century', w: 'geographer' } }], [IRoom, { at: 'hallway', kind: 'study', desk: 'coast', who: [['muq', 'tell', 300]], deskX: -500, v: 2, stamp: { text: 'THE HALLWAY OF CHINA', w: 'hallway', y: 0.22 } }]],
  9: [[IPort, { place: 'julfar', k: 'noon', ships: [['dhow', 400, 0.45, 'leave'], ['dhow', 1100, 0.38, 'leave']], cargo: true, who: [['om2', 'pull', -700], ['om5', 'pull', -400], ['om8', 'nod', 0]], v: 2, w: 'dates', tags: [{ text: 'DATES', x: 0.25, y: 0.2, w: 'dates' }, { text: 'FRANKINCENSE', x: 0.5, y: 0.2, w: 'frankincense' }, { text: 'HORSES', x: 0.76, y: 0.2, w: 'horses' }] }]],
  10: [[IPort, { place: 'julfar', k: 'gold', ships: [['ganj', 900, 0.45, 'arrive'], ['dhow', -800, 0.35, 'moor']], gifts: true, crowd: 4, ckind: 'om', v: 3, w: 'silk', tags: [{ text: 'SILK', x: 0.25, y: 0.2, w: 'silk' }, { text: 'PORCELAIN', x: 0.5, y: 0.2, w: 'porcelain' }, { text: 'SPICES', x: 0.75, y: 0.2, w: 'spices' }] }]],
  11: [[SDeck, { k: 'gold', who: [['ubayda', 'proud', -200], ['om3', 'pull', 500], ['om6', 'nod', 850, 150, 0.9]], v: 1, w: 'merchant', name: { name: 'ABU UBAYDA', sub: 'Omani merchant, 8th century', w: 'merchant' } }], [SMap, { at: 'china', focus: 'all', zoom: 3200, routes: { oldroad: 'draw' }, ship: ['oldroad', 'go'], pins: ['sohar', 'canton'], left: ['sohar'], v: 0 }]],
  12: [[SMap, { focus: 'all', zoom: 3400, routes: { oldroad: 'draw' }, pins: ['basra', 'siraf', 'sohar', 'canton'], left: ['basra', 'siraf', 'sohar'], v: 2, w: 'gulf', stamp: { text: 'ONE OF THE LONGEST SEA ROADS', w: 'longest', y: 0.2, x: 0.55 } }]],
  // 3. Sindbad
  13: [[IRoom, { kind: 'majlis', night: true, who: [['teller', 'tell', -300, 170, 1], ['om4', 'listen', 300], ['om7', 'listen', 650, 170, 0.9], ['om9', 'nod', 950, 175, 0.85]], v: 1, w: 'sindbad', tags: [{ text: 'SINDBAD THE SAILOR', x: 0.5, y: 0.16, w: 'sindbad' }] }]],
  14: [[SObj, { kind: 'tale', pics: ['whale', 'roc'], v: 0, w: 'whale', cw: 2500, big: { text: '7 VOYAGES', w: 'seven', x: 0.5, y: 0.06 } }], [SObj, { at: 'islands', kind: 'tale', pic: 'whale', v: 2 }]],
  15: [[IPort, { place: 'julfar', k: 'dusk', ships: [['dhow', 700, 0.45, 'moor']], who: [['sindbad', 'walk', -900, 200, 0.85]], maxWalk: 800, v: 1, w: 'born', tags: [{ text: 'BORN IN SOHAR?', x: 0.5, y: 0.18, w: 'born' }], stamp: { text: 'NOT PROVEN', w: 'proven', y: 0.34 } }]],
  16: [[SMap, { focus: 'ocean', zoom: 3200, routes: { oldroad: 1 }, pins: ['sohar', 'calicut', 'galle', 'malacca', 'canton'], left: ['sohar'], wind: 'sw', windX: 1300, windY: 120, v: 3, w: 'ports' }]],
  17: [[SObj, { kind: 'scale', v: 1, w: 'real', tip: 14 }]],
  // 4. the man who rebuilds voyages
  18: [[IRoom, { kind: 'majlis', who: [['severin', 'walk', -900, 170, 1], ['offc', 'nod', 600]], maxWalk: 700, v: 0, w: 'tim', name: { name: 'TIM SEVERIN', sub: 'British explorer and writer', w: 'tim' } }]],
  19: [[IRoom, { kind: 'study', desk: 'coast', who: [['severin', 'write', -400]], deskX: -400, v: 2, w: 'explorer' }], [SObj, { at: 'rebuilding', kind: 'sketch', v: 0, tags: [{ text: 'SHIPS FROM OLD TALES', x: 0.5, y: 0.82, w: 'tales' }] }]],
  20: [[SSea, { leather: true, sail: true, shipX: -400, v: 1, w: 'atlantic', big: { text: 'ATLANTIC', sub: 'in a leather boat', w: 'atlantic', x: 0.5, y: 0.08 } }]],
  21: [[SObj, { kind: 'sketch', v: 3, w: 'arab', tags: [{ text: '9TH-CENTURY ARAB SHIP', x: 0.5, y: 0.82, w: 'arab' }] }], [SMap, { at: 'oman', focus: 'all', zoom: 3000, routes: { voyage: 'draw' }, pins: ['sur', 'canton'], left: ['sur'], v: 2 }]],
  22: [[SObj, { kind: 'letter', title: 'MINISTRY OF HERITAGE AND CULTURE', v: 1, w: 'approval', tags: [{ text: 'APPROVED BY SULTAN QABOOS', x: 0.5, y: 0.84, w: 'sultan' }] }]],
  // 5. a ship without nails
  23: [[Card, { q: true, v: 0, w: 'how', stamp: { text: 'HOW?', w: 'how', y: 0.3, x: 0.5 } }]],
  24: [[SObj, { kind: 'page', title: 'OLD TRAVELLERS', v: 2, w: 'nails', stamp: { text: 'NO NAILS', w: 'nails', y: 0.3, x: 0.72 } }]],
  25: [[SObj, { kind: 'seam', v: 1, w: 'drilled', tags: [{ text: 'SEWN LIKE CLOTH', x: 0.5, y: 0.82, w: 'cloth' }] }]],
  26: [[SSea, { k: 'noon', ss: 0.75, shipX: -100, crew: 3, v: 0, w: 'flexible', tags: [{ text: 'FLEXIBLE?', x: 0.5, y: 0.18, w: 'flexible' }] }]],
  27: [[Card, { v: 3, w: 'nothing', bg: '#1A2A3A', glow: '#2E8AB0', big: { text: 'NOTHING LEFT', sub: 'not one old sewn ship to copy', w: 'nothing', y: 0.38 } }]],
  28: [[SObj, { kind: 'page', title: 'OLD DESCRIPTIONS', v: 0, w: 'descriptions' }], [SYard, { at: 'builders', build: [0.35, 0.55], who: [['in1', 'pry', -600], ['in4', 'pry', -200], ['in6', 'point', 700]], v: 2, tags: [{ text: 'SEWN-BOAT BUILDERS OF INDIA', x: 0.5, y: 0.16, w: 'india' }] }]],
  // 6. wood and rope
  29: [[SForest, { kind: 'forest', v: 1, w: 'india', name: { name: 'SOUTH INDIA', sub: 'the timber', w: 'india' } }], [SForest, { at: 'elephants', kind: 'forest', cw: 1800, cx: 300, v: 0 }]],
  30: [[SForest, { kind: 'rope', v: 2, w: 'soaked', tags: [{ text: 'COCONUT FIBRE', x: 0.3, y: 0.2, w: 'coconut' }, { text: 'SOAKED IN SEAWATER', x: 0.65, y: 0.28, w: 'seawater' }] }]],
  31: [[SObj, { kind: 'coils', v: 3, w: 'six', big: { count: [0, 640], suffix: ' KM', sub: 'of hand-rolled rope', w: 'six', y: 0.08 } }]],
  32: [[SObj, { kind: 'husks', v: 0, w: 'seventyfive', big: { count: [0, 75000], sub: 'coconut husks', w: 'seventyfive', y: 0.08 } }]],
  33: [[SObj, { kind: 'swell', v: 1, w: 'wet', tags: [{ text: 'IT SWELLS', x: 0.5, y: 0.2, w: 'swells' }, { text: 'WATERTIGHT', x: 0.5, y: 0.82, w: 'water' }] }]],
  // 7. the Sur yard
  34: [[SYard, { build: [0.05, 0.3], who: [['gs1', 'walk', -1100], ['gs4', 'walk', -900, 200, 0.85]], maxWalk: 600, v: 0, w: 'sur', name: { name: 'SUR', sub: "Oman's city of ships", w: 'sur' }, planks: true }]],
  35: [[SYard, { build: [0.3, 0.5], who: [['gs2', 'pry', -800], ['in2', 'pry', -400], ['master', 'point', 300], ['gs5', 'pull', 750], ['in5', 'nod', 1050, 195, 0.85]], v: 1, w: 'omanis', tags: [{ text: 'OMANIS', x: 0.25, y: 0.18, w: 'omanis' }, { text: 'INDIANS', x: 0.45, y: 0.18, w: 'indians' }, { text: 'MASTER BUILDER FROM MINICOY', x: 0.62, y: 0.3, w: 'minicoy' }] }]],
  36: [[SObj, { kind: 'seam', v: 2, w: 'drilled' }], [SYard, { at: 'pulled', build: [0.6, 0.85], cw: 1600, cy: -300, who: [['gs3', 'pry', -400], ['in3', 'pry', 0], ['gs6', 'pull', 400]], v: 0 }]],
  37: [[SYard, { build: 1, masts: true, rig: true, measure: true, v: 3, w: 'twentysix', big: { count: [0, 26], suffix: ' M', sub: 'long', w: 'twentysix', x: 0.5, y: 0.06 }, tags: [{ text: 'TWO MASTS', x: 0.2, y: 0.42, w: 'masts' }, { text: 'COTTON SAILS', x: 0.8, y: 0.42, w: 'cotton' }] }]],
  38: [[SSea, { k: 'noon', sail: true, shipX: -400, ss: 0.6, crew: 3, v: 1, w: 'engine', stamp: { text: 'NO ENGINE', w: 'engine', y: 0.24 }, tags: [{ text: 'NO MODERN INSTRUMENTS', x: 0.5, y: 0.82, w: 'navigation' }] }]],
  39: [[SYard, { build: 1, masts: true, rig: true, who: [['gs1', 'cheer', -1000], ['gs7', 'cheer', -700], ['in2', 'cheer', 800], ['master', 'nod', 1100]], v: 2, w: 'seven', big: { text: '7 MONTHS', w: 'seven', x: 0.5, y: 0.06 }, name: { name: 'SOHAR', sub: 'the ship is named', w: 'sohar' } }]],
  // 8. the crew
  40: [[SDeck, { k: 'morning', who: [['om1', 'stand', -900], ['om3', 'nod', -550], ['severin', 'proud', -150], ['om6', 'stand', 250], ['wx1', 'nod', 600], ['om9', 'stand', 950]], v: 0, w: 'twentyfive', big: { count: [0, 25], sub: 'men aboard', w: 'twentyfive', x: 0.5, y: 0.06 }, tags: [{ text: 'OMANI SAILORS', x: 0.3, y: 0.24, w: 'omani' }] }]],
  41: [[SDeck, { k: 'morning', who: [['sci', 'read', -800], ['cam', 'glass', -300], ['doc', 'nod', 250], ['cook', 'stand', 750]], v: 1, w: 'scientists', tags: [{ text: 'SCIENTISTS', x: 0.2, y: 0.22, w: 'scientists' }, { text: 'CAMERAMEN', x: 0.4, y: 0.3, w: 'cameramen' }, { text: 'DOCTOR', x: 0.6, y: 0.22, w: 'doctor' }, { text: 'COOK', x: 0.8, y: 0.3, w: 'cook' }] }]],
  42: [[Night, { who: [['om3', 'kamal', 0, 130, 1.05]], v: 2, w: 'kamal', name: { name: 'THE KAMAL', sub: 'board and knotted string', w: 'kamal' } }]],
  43: [[Night, { close: true, v: 0, w: 'arab', tags: [{ text: 'POLE STAR', x: 0.62, y: 0.12, w: 'arab' }] }]],
  44: [[SPortM, { place: 'sur', k: 'morning', shipX: 500, crowd: 7, ckind: 'om', flags: true, v: 1, w: 'twentyfirst', big: { text: '21 NOV 1980', w: 'twentyfirst', x: 0.5, y: 0.06 } }]],
  45: [[SSea, { k: 'morning', sail: true, shipX: -300, crew: 4, navy: true, navyX: -700, gulls: true, v: 3, w: 'navy', tags: [{ text: 'OMANI NAVY ESCORT', x: 0.3, y: 0.2, w: 'navy' }] }]],
  // 9. a hard start
  46: [[SSea, { k: 'noon', shipX: 0, ss: 0.65, crew: 4, v: 0, w: 'easy', stamp: { text: 'NOT EASY', w: 'easy', y: 0.24 } }]],
  47: [[SSea, { k: 'noon', shipX: -100, ss: 0.6, crew: 4, v: 2, w: 'slow', big: { text: 'HEAVY · SLOW', w: 'heavy', x: 0.5, y: 0.08 } }]],
  48: [[SDeck, { k: 'noon', who: [['om2', 'pull', -800], ['om5', 'pull', -450], ['wx2', 'pull', -100], ['om8', 'point', 700]], buckets: true, v: 1, w: 'swing', tags: [{ text: 'THE SAIL', x: 0.25, y: 0.2, w: 'swing' }, { text: 'THE ROPES', x: 0.5, y: 0.2, w: 'ropes' }, { text: 'BAILING', x: 0.75, y: 0.2, w: 'bail' }] }]],
  49: [[SMap, { focus: 'india', zoom: 2600, routes: { leg1: 'draw' }, ship: ['leg1', 'go'], pins: ['sur', 'calicut'], left: ['calicut'], wind: 'ne', windX: 1150, windY: 0, v: 0, w: 'monsoon', tags: [{ text: 'NORTH-EAST MONSOON', x: 0.5, y: 0.14, w: 'monsoon' }] }]],
  50: [[SPortM, { place: 'calicut', k: 'gold', arrive: true, crowd: 4, ckind: 'in', cacts: ['watch', 'wave'], v: 2, w: 'calicut', name: { name: 'CALICUT', sub: 'December 1980', w: 'calicut' } }]],
  // 10. Serendib
  51: [[SPortM, { place: 'calicut', k: 'morning', who: [['om2', 'pull', -900], ['om4', 'pull', -600], ['in3', 'nod', -200], ['wx3', 'nod', 100]], v: 1, w: 'repaired' }]],
  52: [[SMap, { focus: 'india', zoom: 2300, mx: 1500, my: 40, routes: { leg1: 1, leg2: 'draw' }, ship: ['leg2', 'go'], pins: ['calicut', 'galle'], left: ['calicut'], v: 3, w: 'galle', tags: [{ text: 'SERENDIB', x: 0.62, y: 0.7, w: 'serendib' }] }]],
  53: [[SObj, { kind: 'tale', pic: 'rubies', v: 0, w: 'rubies' }]],
  54: [[SPortM, { place: 'galle', k: 'dusk', shipX: 400, who: [['om1', 'sit', -700], ['wx1', 'stand', -350], ['om7', 'nod', 0]], v: 2, w: 'rest', name: { name: 'GALLE', sub: 'Sri Lanka', w: 'rest' } }]],
  55: [[SSea, { k: 'morning', sail: true, shipX: -600, crew: 3, v: 1, w: 'january', big: { text: 'JANUARY 1981', w: 'january', x: 0.5, y: 0.08 } }]],
  // 11. the doldrums
  56: [[SSea, { k: 'noon', calm: true, shipX: 0, ss: 0.6, crew: 3, v: 0, w: 'died', stamp: { text: 'NO WIND', w: 'died', y: 0.24 } }]],
  57: [[SSea, { k: 'peach', calm: true, shipX: 200, ss: 0.45, v: 2, cw: 3000, w: 'calm', tags: [{ text: 'THE DOLDRUMS', x: 0.3, y: 0.18, w: 'calm' }, { text: 'NEAR THE EQUATOR', x: 0.65, y: 0.26, w: 'equator' }] }]],
  58: [[SDeck, { k: 'noon', calm: true, who: [['om1', 'sit', -800], ['wx2', 'watch', -350], ['om6', 'stand', 300], ['om9', 'sit', 750]], v: 1, w: 'month', big: { count: [0, 30], sub: 'days without wind', w: 'month', x: 0.5, y: 0.06 } }]],
  59: [[SDeck, { k: 'noon', calm: true, jars: true, food: true, who: [['cook', 'stand', 1100, 150, 0.9]], v: 3, w: 'water', tags: [{ text: 'DATES', x: 0.55, y: 0.25, w: 'dates' }, { text: 'RICE', x: 0.68, y: 0.33, w: 'rice' }, { text: 'FISH', x: 0.81, y: 0.25, w: 'fish' }] }]],
  60: [[SDeck, { k: 'noon', calm: true, who: [['om2', 'angry', -400], ['wx1', 'refuse', 100], ['om5', 'watch', 700]], v: 0, w: 'tension' }]],
  61: [[SSea, { hull: true, k: 'noon', v: 2, w: 'ropes', stamp: { text: 'THE ROPES HELD', w: 'held', y: 0.24 } }]],
  // 12. sharks
  62: [[SSea, { k: 'noon', calm: true, shipX: 0, ss: 0.5, crew: 3, sharks: 3, finR: 800, v: 1, w: 'sharks' }]],
  63: [[SDeck, { k: 'noon', calm: true, who: [['om3', 'pull', -700], ['wx2', 'pull', -350], ['om8', 'cheer', 300], ['om4', 'cheer', 700]], v: 3, w: 'fifteen', big: { count: [0, 15], sub: 'sharks in 15 minutes', w: 'fifteen', x: 0.5, y: 0.06 } }]],
  64: [[SDeep, { mode: 'shark', v: 0, w: 'growl' }]],
  65: [[SDeck, { k: 'gold', calm: true, who: [['om1', 'cheer', -700], ['wx1', 'cheer', -300], ['om6', 'cheer', 200], ['cook', 'nod', 650]], v: 2, w: 'laughed' }]],
  // 13. the storm
  66: [[SSea, { k: 'dusk', shipX: -200, ss: 0.55, crew: 3, v: 1, w: 'storms' }], [SSea, { at: 'storms', storm: true, k: 'dusk', shipX: 0, ss: 0.6, crew: 3, v: 0 }]],
  67: [[SSea, { k: 'night', storm: true, crew: 4, ss: 0.7, cy: -460, v: 2, w: 'four', big: { text: '4:00 AM', w: 'four', x: 0.5, y: 0.08 }, tags: [{ text: 'THE WRONG SIDE', x: 0.7, y: 0.26, w: 'wrong' }] }]],
  68: [[SSea, { k: 'night', storm: true, crew: 4, ss: 0.85, cy: -520, cw: 2000, snap: true, v: 3, w: 'snapped' }], [SDeck, { at: 'crashed', k: 'night', storm: true, yard: true, who: [['om2', 'scared', -800], ['wx1', 'scared', 700]], v: 1 }]],
  69: [[SSea, { k: 'night', storm: true, shipX: 0, ss: 0.3, cw: 3400, spare: false, v: 0, w: 'port', stamp: { text: 'NO PORT · NO WORKSHOP', w: 'port', y: 0.24, x: 0.5 } }]],
  70: [[SDeck, { k: 'dawn', raise: true, who: [['om3', 'pull', -800], ['om5', 'pull', -450], ['wx2', 'pull', -100], ['om7', 'point', 750]], v: 2, w: 'spare' }]],
  71: [[SPortM, { place: 'sabang', k: 'morning', arrive: true, crowd: 3, ckind: 'in', cacts: ['watch', 'wave'], v: 1, w: 'april', name: { name: 'SABANG', sub: 'Sumatra, April 1981', w: 'april' } }]],
  // 14. the Strait of Malacca
  72: [[SMap, { focus: 'malacca', zoom: 1500, traffic: true, routes: { leg3: 1, leg4: 'draw' }, ship: ['leg4', 'go'], pins: ['sabang', 'singapore'], left: ['sabang'], v: 0, w: 'strait', tags: [{ text: 'STRAIT OF MALACCA', x: 0.5, y: 0.12, w: 'strait' }] }]],
  73: [[SSea, { k: 'noon', tanker: 'pass', boxer: true, shipX: -500, ss: 0.4, crew: 2, v: 2, w: 'tankers' }]],
  74: [[SSea, { k: 'night', tanker: 'near', shipX: -500, ss: 0.55, crew: 3, v: 1, w: 'nearly' }]],
  75: [[SSea, { k: 'night', strobe: true, shipX: 0, ss: 0.6, crew: 2, tanker: 'far', v: 3, w: 'flashing', stamp: { text: 'A LIGHTHOUSE?', w: 'lighthouse', y: 0.24 } }]],
  76: [[SPortM, { place: 'singapore', k: 'morning', arrive: true, v: 0, w: 'june', name: { name: 'SINGAPORE', sub: 'June 1981', w: 'june' } }]],
  // 15. the South China Sea
  77: [[SMap, { focus: 'china', zoom: 2600, routes: { leg5: 'draw' }, pins: ['singapore', 'canton'], left: ['singapore'], v: 2, w: 'south', tags: [{ text: 'SOUTH CHINA SEA', x: 0.45, y: 0.6, w: 'china' }] }]],
  78: [[SDeck, { k: 'morning', who: [['om4', 'glass', -600], ['wx3', 'glass', 400]], v: 1, w: 'pirates', tags: [{ text: 'PIRATES?', x: 0.3, y: 0.2, w: 'pirates' }, { text: 'TYPHOONS?', x: 0.7, y: 0.2, w: 'typhoons' }] }]],
  79: [[SSea, { k: 'morning', sail: true, shipX: -500, crew: 3, gulls: true, v: 0, w: 'kind' }]],
  80: [[SMap, { focus: 'china', zoom: 2400, routes: { leg5: 1 }, ship: ['leg5', 'go'], wind: 'sw', windX: 1850, windY: 120, v: 3, w: 'north' }], [SSea, { at: 'arab', k: 'gold', sail: true, shipX: -100, old: true, ss: 0.55, v: 1 }]],
  // 16. Canton
  81: [[SPortM, { place: 'canton', k: 'morning', arrive: true, v: 2, w: 'canton', name: { name: 'CANTON', sub: 'today Guangzhou · July 1981', w: 'canton' } }]],
  82: [[Card, { v: 1, w: 'nine', bg: '#1A2A3A', glow: '#2E8AB0', big: { count: [0, 9600], suffix: ' KM', sub: 'in almost 8 months', w: 'after', y: 0.38 } }]],
  83: [[SPortM, { place: 'canton', k: 'noon', shipX: 700, flags: true, drums: true, crowd: 7, ckind: 'cn', cacts: ['wave', 'cheer', 'wave', 'watch'], v: 0, w: 'welcome' }]],
  84: [[SPortM, { place: 'canton', k: 'noon', shipX: 900, flags: true, who: [['cnmin', 'talk', -300], ['severin', 'nod', 200], ['om3', 'listen', 550]], v: 1, w: 'minister', stamp: { text: 'FRIENDSHIP', w: 'friendship', y: 0.26 } }]],
  85: [[SPortM, { place: 'canton', k: 'gold', shipX: 1100, minaret: true, v: 3, cx: -300, w: 'mosque', tags: [{ text: 'AN OLD MOSQUE', x: 0.33, y: 0.16, w: 'mosque' }] }]],
  // 17. home
  86: [[SMap, { focus: 'all', zoom: 3200, routes: { voyage: 1 }, ship: ['voyage', 1], pins: ['canton'], v: 2, w: 'back', stamp: { text: 'NO VOYAGE BACK', w: 'back', y: 0.24 } }]],
  87: [[SPortM, { place: 'hongkong', k: 'morning', lift: true, v: 0, w: 'hong', name: { name: 'HONG KONG', sub: '1981', w: 'hong' } }], [SMap, { at: 'navy', focus: 'home', zoom: 3200, routes: { home: 'draw' }, ship: ['home', 'go'], pins: ['hongkong', 'muscat'], left: ['muscat'], v: 1 }]],
  88: [[SRound, { k: 'morning', v: 0, w: 'muscat', name: { name: 'MUSCAT', sub: 'near Al Bustan Palace, today', w: 'muscat' } }]],
  89: [[SRound, { k: 'morning', v: 2, cw: 2200, w: 'few', tags: [{ text: 'SHE SAILED TO CHINA', x: 0.5, y: 0.14, w: 'china' }] }]],
  // 18. the proof under the sea
  90: [[Card, { q: true, v: 3, w: 'question', stamp: { text: 'JUST AN EXPERIMENT?', w: 'experiment', y: 0.75, x: 0.5 } }]],
  91: [[SDeep, { mode: 'wreck', v: 0, w: 'divers', name: { name: 'BELITUNG', sub: 'Indonesia, 1998', w: 'belitung' } }], [SMap, { at: 'belitung', focus: 'wreck', zoom: 1800, pins: ['belitung', 'singapore'], left: ['singapore'], v: 2 }]],
  92: [[SDeep, { mode: 'wreck', v: 1, w: 'sewn', stamp: { text: 'SEWN WITH ROPE', w: 'sewn', y: 0.24, x: 0.6 }, tags: [{ text: '9TH CENTURY', x: 0.3, y: 0.14, w: 'ninthcentury' }] }]],
  93: [[SDeep, { mode: 'wreck', v: 2, w: 'tens', big: { text: '10,000s', sub: 'of Chinese bowls and pots', w: 'tens', y: 0.08 } }], [SMap, { at: 'west', focus: 'all', zoom: 3200, routes: { wreckway: 'draw' }, pins: ['belitung', 'sohar'], left: ['sohar'], v: 0 }]],
  94: [[SDeep, { mode: 'shadow', v: 3, w: 'proof', stamp: { text: 'PROOF', w: 'proof', y: 0.24 } }]],
  // 19. the Jewel of Muscat
  95: [[SYard, { build: [0.5, 0.99], v: 1, w: 'jewel', who: [['gs2', 'pry', -700], ['in4', 'pry', -300], ['gs5', 'pull', 400], ['master', 'point', 850]], name: { name: 'JEWEL OF MUSCAT', sub: 'a copy of the Belitung ship', w: 'jewel' } }]],
  96: [[SMap, { focus: 'ocean', zoom: 3000, routes: { jewel: 'draw' }, ship: ['jewel', 'go'], pins: ['muscat', 'singapore'], left: ['muscat'], v: 2, w: 'twenty', big: { text: '2010', w: 'twenty', x: 0.3, y: 0.62 } }]],
  97: [[SSea, { k: 'gold', sail: true, shipX: 300, old: true, ss: 0.5, v: 0, w: 'thirty', big: { text: '30 YEARS', sub: 'the same road', w: 'thirty', x: 0.5, y: 0.08 } }]],
  // 20. the close
  98: [[SObj, { kind: 'chair', v: 1, w: 'tim', name: { name: 'TIM SEVERIN', sub: '1940 – 2020', w: 'tim' } }]],
  99: [[SRound, { k: 'dusk', lights: true, v: 3, w: 'roundabout' }]],
  100: [[SSea, { hull: true, k: 'gold', v: 0, w: 'nail', stamp: { text: 'NOT ONE NAIL', w: 'nail', y: 0.24 } }], [SMap, { at: 'crossed', focus: 'all', zoom: 3000, routes: { voyage: 1 }, ship: ['voyage', 1], pins: ['sur', 'canton'], left: ['sur'], v: 2 }]],
  101: [[SMap, { focus: 'all', zoom: 3300, routes: { voyage: 1, oldroad: 'draw' }, pins: ['sohar', 'canton'], left: ['sohar'], v: 1, w: 'road' }]],
  102: [[SObj, { kind: 'book', title: 'SINDBAD', v: 2, w: 'tale' }]],
  103: [[SSea, { k: 'dawn', sail: true, shipX: -600, ss: 0.65, crew: 4, gulls: true, v: 0, w: 'sea' }], [STitle, { at: 'real', k: 'dusk' }]],
};

const RAW: [T, O, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[Card, { v: p.n % 4 }]];
  bs.forEach(([Tm, o], i) => {
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3, o.at ? tw(p.n, o.at, 0.5) - 0.1 : p.start + p.dur * 0.5));
    if (i > 0 && p.dur < 3.2) return; // too short for two shots
    RAW.push([Tm, { ...o, n: p.n } as O, t0]);
  });
}
RAW.sort((a, b) => a[2] - b[2]);
// a shot longer than 6.8 s is cut in two: the second half is the same set from another camera (no re-arrival, words already shown)
const LIST: [Shot, number][] = [];
RAW.forEach(([Tm, o, t0], i) => {
  const t1 = i + 1 < RAW.length ? RAW[i + 1][2] : END;
  LIST.push([Tm(o), t0]);
  if (t1 - t0 > 6.8 && Tm !== STitle) LIST.push([Tm({ ...o, v: (o.v ?? 0) + 1, cw: Math.round((o.cw ?? (Tm === SMap ? 0 : 2300)) * 0.82) || undefined, zoom: o.zoom ? Math.round(o.zoom * 0.8) : undefined, arrive: false, twin: true }), t0 + (t1 - t0) / 2]);
});

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#141022' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
