// Ahmad ibn Majid: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. This film's templates are in ibshots.tsx (IPort, ISea, Night, IRoom, IMap, IObj, ITitle)
// and its sets and cast in ibkit.tsx; Card comes from the Al Wajbah / Al-Sultanah kit (shots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import './ibkit';
import { IMap, IObj, IPort, IRoom, ISea, ITitle, Night } from './ibshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the pilot is already being rowed out to the Portuguese flagship)
  1: [[IPort, { place: 'malindi', k: 'dawn', ships: [['galleon', 700, 0.5, 'moor'], ['galleon', 1250, 0.38, 'moor'], ['dhow', -900, 0.3, 'moor']], boat: [-700, 380], w: 'aboard', v: 0, cw: 2400 }], [IPort, { at: 'portuguese', place: 'malindi', k: 'dawn', ships: [['galleon', 200, 0.75, 'moor']], who: [['vasco', 'watch', 900, 160, 0.9], ['pt1', 'nod', 1150, 170, 0.85]], v: 2, cw: 2200 }]],
  2: [[IPort, { place: 'malindi', k: 'morning', ships: [['galleon', 900, 0.5, 'moor'], ['dhow', -400, 0.35, 'moor']], crowd: 5, ckind: 'sw', v: 1, w: 'malindi', big: { text: 'MALINDI', sub: 'April 1498', w: 'malindi', x: 0.5, y: 0.08 } }]],
  3: [[ISea, { k: 'noon', galleons: [-300, 300, 800], gs: 0.5, sail: true, v: 0, w: 'twentythree', big: { count: [0, 23], sub: 'days', w: 'twentythree', x: 0.75, y: 0.1 } }], [ISea, { at: 'mountains', k: 'gold', coast: 'ghats', galleons: [-600], gs: 0.4, sail: true, v: 2, w: 'mountains', stamp: { text: 'INDIA', w: 'india', y: 0.24 } }]],
  4: [[ISea, { k: 'dusk', galleons: [-500, 400], gs: 0.6, fire: true, w: 'cannons', v: 3 }]],
  5: [[Card, { q: true, v: 1, w: 'accused' }], [Night, { at: 'showing', who: [['majidO', 'kamal', 200, 130, 1.05]], v: 2 }]],
  6: [[Night, { who: [['majidO', 'kamal', 0, 130, 1.05]], lamp: true, lampX: 900, v: 0, w: 'ahmad', name: { name: 'AHMAD IBN MAJID', sub: 'navigator of Julfar', w: 'ahmad' } }], [Night, { at: 'lion', who: [['majidO', 'proud', 100, 130, 1.1], ['om3', 'listen', -600, 140, 0.95]], v: 3, stamp: { text: 'LION OF THE SEA', w: 'lion', y: 0.22 } }]],
  7: [[Card, { q: true, v: 2, big: { text: 'BETRAYAL?', w: 'betray', y: 0.42 } }], [ITitle, { at: 'history' }]],
  // 2. Julfar
  8: [[IMap, { focus: 'gulf', zoom: 900, pins: ['julfar'], w: 'julfar', v: 0, tags: [{ text: 'TODAY: RAS AL-KHAIMAH', x: 0.32, y: 0.2, w: 'alkhaimah' }] }]],
  9: [[IPort, { place: 'julfar', k: 'morning', ships: [['dhow', -700, 0.4, 'moor'], ['dhow', 900, 0.35, 'leave'], ['ganj', 300, 0.35, 'moor']], crowd: 5, ckind: 'om', cargo: true, v: 1, w: 'port', name: { name: 'JULFAR', sub: 'port city', w: 'port' } }], [IMap, { at: 'hormuz', focus: 'arabia', zoom: 2200, routes: { gulfcal: 'draw', muscmal: 'draw' }, pins: ['julfar', 'hormuz', 'calicut', 'malindi'], left: ['julfar'], v: 2 }]],
  10: [[IRoom, { kind: 'courtyard', who: [['abu', 'nod', -300], ['om8', 'cheer', 300], ['majidK', 'listen', 0, 190, 0.8]], v: 0, w: 'born' }], [IPort, { at: 'quarter', place: 'julfar', k: 'gold', ships: [['dhow', 500, 0.4, 'moor']], who: [['majidK', 'walk', -900, 200, 0.8]], maxWalk: 700, v: 3 }]],
  11: [[IObj, { kind: 'page', title: 'BORN IN JULFAR', w: 'sources', v: 1, big: { text: '1421 – 1432', sub: 'sources differ', w: '1421', y: 0.1 } }]],
  12: [[IPort, { place: 'julfar', k: 'morning', ships: [['dhow', 800, 0.45, 'moor']], who: [['abu', 'tell', -300], ['jad', 'nod', 200, 190, 0.95]], v: 2, w: 'father', tags: [{ text: 'FATHER', x: 0.38, y: 0.3, w: 'father' }, { text: 'GRANDFATHER', x: 0.62, y: 0.3, w: 'grandfather' }], stamp: { text: "MU'ALLIM", w: 'master', y: 0.18 } }]],
  13: [[IObj, { kind: 'scroll', title: 'AL-HIJAZIYYA', w: 'poem', v: 0, big: { count: [0, 1000], suffix: '+', sub: 'verses', w: 'thousand', y: 0.08 } }]],
  // 3. a boy on the ship
  14: [[ISea, { k: 'morning', dhows: [-200], ds: 0.9, still: true, v: 1, cw: 2000, w: 'decks', gulls: true }], [IRoom, { at: 'ropes', kind: 'quay', who: [['majidK', 'pull', -200, 170, 0.85], ['om4', 'pull', 200], ['om6', 'nod', 600]], v: 2 }]],
  15: [[ISea, { k: 'gold', dhows: [0], ds: 1.1, still: true, v: 0, cw: 1900, w: 'guiding', big: { text: 'AGE 17', w: 'seventeen', x: 0.72, y: 0.1 } }]],
  16: [[IPort, { place: 'julfar', k: 'noon', ships: [['dhow', 400, 0.6, 'moor']], who: [['majidY', 'point', 600], ['om2', 'listen', 200], ['om5', 'nod', -200]], v: 1, w: 'called', tags: [{ text: "MU'ALLIM = NAVIGATOR", x: 0.35, y: 0.22, w: 'called' }] }]],
  17: [[IPort, { place: 'julfar', k: 'noon', cargo: true, who: [['owner', 'count', -700], ['majidY', 'point', 500]], v: 3, w: 'owner', tags: [{ text: 'OWNER', x: 0.25, y: 0.3, w: 'owner' }, { text: 'KNOWS THE WAY', x: 0.68, y: 0.3, w: 'knows' }] }]],
  18: [[ISea, { k: 'noon', dhows: [-400], ds: 0.7, v: 2, w: 'winds', tags: [{ text: 'WINDS', x: 0.2, y: 0.22, w: 'winds' }, { text: 'REEFS', x: 0.5, y: 0.22, w: 'reefs' }] }], [ISea, { at: 'sky', k: 'night', sweep: true, dhows: [200], ds: 0.6, v: 0 }]],
  19: [[Night, { k: 'night', who: [['abu', 'tell', -300], ['majidY', 'listen', 300]], lamp: true, lampX: 0, v: 1, w: 'learn' }]],
  // 4. a sea without borders
  20: [[IMap, { focus: 'ocean', zoom: 2600, w: 'road', v: 0, stamp: { text: 'ONE WIDE ROAD', w: 'road', y: 0.22 } }]],
  21: [[IMap, { focus: 'ocean', zoom: 2400, routes: { gulfcal: 'draw' }, pins: ['julfar', 'hormuz', 'calicut'], left: ['julfar'], v: 1, w: 'julfar' }]],
  22: [[IMap, { focus: 'ocean', zoom: 2600, routes: { gulfcal: 1, muscmal: 'draw', adensof: 'draw' }, pins: ['aden', 'muscat', 'malindi', 'kilwa', 'sofala'], left: ['malindi', 'kilwa', 'sofala', 'aden'], v: 2, w: 'aden' }]],
  23: [[IMap, { focus: 'asia', zoom: 3200, routes: { gulfcal: 1, muscmal: 1, adensof: 1, malacca: 'draw' }, pins: ['malacca'], v: 3, w: 'malacca', tags: [{ text: 'TO CHINA', x: 0.8, y: 0.25, w: 'china' }] }]],
  24: [[IMap, { focus: 'ocean', zoom: 2600, monsoon: true, routes: { gulfcal: 1, muscmal: 1 }, v: 0, w: 'secret', tags: [{ text: 'HALF THE YEAR →', x: 0.62, y: 0.22, w: 'india' }, { text: '← HALF THE YEAR', x: 0.3, y: 0.3, w: 'africa' }] }]],
  25: [[Card, { v: 3, big: { text: 'MAWSIM → MONSOON', sub: 'season', w: 'monsoon', y: 0.38 } }]],
  // 5. reading the sky
  26: [[ISea, { k: 'night', dhows: [0], ds: 0.5, still: true, v: 0, cw: 2800, w: 'water' }]],
  27: [[Night, { who: [['majid', 'watch', 0, 130, 1.05]], v: 2, w: 'stars' }]],
  28: [[Night, { who: [['majid', 'point', -300, 130, 1]], ring: true, v: 1, w: 'horizon', cy: -560, big: { count: [0, 32], sub: 'points of the star compass', w: 'thirtytwo', x: 0.25, y: 0.1 } }]],
  29: [[Night, { close: true, w: 'height', v: 0, tags: [{ text: 'POLE STAR', x: 0.62, y: 0.12, w: 'pole' }, { text: "ISBA' = FINGER", x: 0.3, y: 0.7, w: 'fingers' }] }]],
  30: [[Night, { who: [['majid', 'kamal', -500, 130, 1]], climb: true, starX: -300, inset: true, insetX: 700, w: 'higher', v: 3 }]],
  31: [[IRoom, { kind: 'study', desk: 'stars', who: [['majid', 'write', -500]], v: 1, w: 'skilled' }]],
  // 6. the Book of Benefits
  32: [[IRoom, { kind: 'study', desk: 'coast', who: [['majid', 'write', 400]], deskX: 400, v: 0, w: 'wrote' }]],
  33: [[IObj, { kind: 'stack', w: 'forty', v: 2, big: { text: '~40 WORKS', sub: 'poetry and prose', w: 'forty', y: 0.08 } }]],
  34: [[IObj, { kind: 'cover', title: 'KITAB\nAL-FAWAID', sub: 'the Book of Benefits', c: '#5A1E2A', v: 1, w: 'book', big: { text: 'c. 1490', w: '1490', x: 0.78, y: 0.1 } }]],
  35: [[IObj, { kind: 'book', title: 'AL-FAWAID', page: 'stars', w: 'stars', v: 0 }], [IObj, { at: 'moon', kind: 'book', page: 'moon', flip: true, v: 3, tags: [{ text: 'AFRICA → INDONESIA', x: 0.5, y: 0.14, w: 'ports' }] }]],
  36: [[ISea, { k: 'morning', dhows: [-300, 500], ds: 0.7, v: 1, w: 'verse' }], [Night, { at: 'remembers', k: 'night', who: [['om7', 'tell', -200], ['om3', 'listen', 300], ['om9', 'nod', 700]], lamp: true, lampX: -800, v: 0 }]],
  37: [[Night, { k: 'dawn', who: [['om3', 'raise', -500], ['om6', 'raise', 0], ['om9', 'raise', 500]], v: 2, w: 'recited' }]],
  // 7. the Lion of the Sea
  38: [[ISea, { k: 'gold', dhows: [100], ds: 1.1, still: true, cw: 2000, v: 0, w: 'proud' }]],
  39: [[IPort, { place: 'julfar', k: 'gold', who: [['majid', 'proud', 0, 190, 1.05]], v: 1, w: 'lion', tags: [{ text: 'LION OF THE SEA', x: 0.3, y: 0.22, w: 'lion' }, { text: 'PILGRIM OF THE TWO HOLY MOSQUES', x: 0.55, y: 0.34, w: 'pilgrim' }] }]],
  40: [[IPort, { place: 'calicut', k: 'noon', cargo: true, who: [['majid', 'talk', -400], ['pm3', 'listen', 100], ['sw2', 'nod', 500]], v: 2, w: 'languages' }]],
  41: [[IPort, { place: 'julfar', k: 'dusk', ships: [['dhow', 700, 0.45, 'moor']], who: [['majidO', 'stand', -200, 190, 1]], v: 3, w: 'old', big: { text: '50 YEARS', sub: 'at sea', w: 'half', x: 0.62, y: 0.1 } }]],
  42: [[IMap, { focus: 'route', zoom: 4400, pins: ['julfar', 'lisbon'], left: ['lisbon'], v: 0, w: 'kingdom' }]],
  // 8. Portugal looks for a road
  43: [[IPort, { place: 'lisbon', k: 'morning', ships: [['galleon', 600, 0.5, 'moor'], ['galleon', 1100, 0.4, 'moor']], who: [['ptoff', 'proud', -500], ['pt2', 'nod', -200]], v: 1, w: 'portugal', name: { name: 'PORTUGAL', sub: 'far west of Europe', w: 'portugal' } }]],
  44: [[IMap, { focus: 'red', zoom: 3000, routes: { spice: 'draw' }, pins: ['calicut', 'cairo', 'venice'], left: ['calicut'], v: 2, w: 'europe' }], [IObj, { at: 'egypt', kind: 'pepper', v: 0 }]],
  45: [[IRoom, { kind: 'lisbon', who: [['ptoff', 'order', -300], ['dias', 'nod', 300]], v: 3, w: 'road', stamp: { text: 'A SEA ROAD', w: 'road', y: 0.22 } }]],
  46: [[ISea, { k: 'storm', storm: true, coast: 'cape', galleons: [400], gs: 0.6, sail: true, v: 0, w: 'dias', name: { name: 'BARTOLOMEU DIAS', sub: 'Cape of Good Hope, 1488', w: 'bartolomeu' } }], [IMap, { at: 'rounded', focus: 'afr', zoom: 3600, routes: { dias: 'draw' }, pins: ['lisbon', 'cape'], left: ['lisbon'], v: 2 }]],
  47: [[ISea, { k: 'morning', galleons: [-300], gs: 0.55, sail: true, fog: true, v: 1, w: 'beyond' }], [Card, { at: 'none', q: true, v: 0 }]],
  // 9. Vasco da Gama sails
  48: [[IPort, { place: 'lisbon', k: 'morning', ships: [['galleon', -500, 0.45, 'leave'], ['galleon', 0, 0.5, 'leave'], ['galleon', 500, 0.45, 'leave'], ['galleon', 1000, 0.4, 'leave']], crowd: 5, ckind: 'pt', v: 0, w: 'four', big: { text: 'JULY 1497', w: 'summer', x: 0.5, y: 0.08 } }]],
  49: [[ISea, { k: 'morning', galleons: [0], gs: 1.05, sail: true, cw: 2000, v: 2, w: 'commander' }], [IRoom, { at: 'vasco', kind: 'lisbon', who: [['vasco', 'proud', 0, 170, 1.05], ['pt3', 'nod', -600], ['pt4', 'listen', 600]], v: 1, name: { name: 'VASCO DA GAMA', sub: 'Portuguese nobleman', w: 'vasco' } }]],
  50: [[IMap, { focus: 'afr', zoom: 4000, routes: { gama: 'draw' }, ship: ['gama', 'go'], pins: ['lisbon', 'cape', 'mozambique'], left: ['lisbon'], v: 0, w: 'rounded' }]],
  51: [[ISea, { k: 'noon', coast: 'swahili', galleons: [700], gs: 0.5, dhows: [-900, -300], ds: 0.35, v: 1, w: 'world' }], [IPort, { at: 'muslim', place: 'mombasa', k: 'noon', ships: [['dhow', -800, 0.35, 'moor'], ['ganj', 900, 0.35, 'moor']], crowd: 6, ckind: 'sw', cargo: true, v: 2 }]],
  52: [[IPort, { place: 'mombasa', k: 'gold', ships: [['galleon', 1100, 0.4, 'leave']], armed: true, armedX: -700, v: 3, w: 'mombasa', name: { name: 'MOMBASA', sub: 'not welcomed', w: 'mombasa' } }]],
  53: [[ISea, { k: 'gold', galleons: [300], gs: 0.9, cw: 2100, v: 0, w: 'needed' }], [IRoom, { at: 'way', kind: 'quay', who: [['vasco', 'watch', 0, 170, 1.05]], v: 2 }]],
  // 10. Malindi
  54: [[IPort, { place: 'malindi', k: 'morning', ships: [['galleon', 1200, 0.45, 'arrive'], ['galleon', 1700, 0.38, 'arrive'], ['dhow', -800, 0.3, 'moor']], crowd: 5, ckind: 'sw', v: 0, w: 'malindi', name: { name: 'MALINDI', sub: 'April 1498', w: 'april' } }]],
  55: [[IRoom, { kind: 'malindi', who: [['sultanM', 'sit', 0, 60, 0.95], ['sw3', 'guard', -600], ['sw6', 'nod', 600]], v: 1, w: 'sultan', name: { name: 'SULTAN OF MALINDI', sub: 'rival of Mombasa', w: 'sultan' } }], [IRoom, { at: 'welcomed', kind: 'malindi', who: [['sultanM', 'talk', -300, 60, 0.95], ['vasco', 'nod', 400]], v: 3 }]],
  56: [[IPort, { place: 'malindi', k: 'noon', gifts: true, who: [['pt2', 'carry', -900], ['sw4', 'carry', 900]], v: 2, w: 'gifts' }], [IPort, { at: 'raised', place: 'malindi', k: 'noon', ships: [['galleon', 300, 0.55, 'moor'], ['galleon', 900, 0.45, 'moor']], flags: true, v: 0 }]],
  57: [[IRoom, { kind: 'malindi', who: [['vasco', 'tell', 400], ['sultanM', 'listen', -300, 60, 0.95]], v: 1, w: 'pilot' }]],
  58: [[IPort, { place: 'malindi', k: 'gold', ships: [['galleon', 900, 0.5, 'moor']], who: [['malemo', 'walk', -900]], maxWalk: 800, v: 2, w: 'sent' }]],
  59: [[Card, { q: true, v: 0, w: 'question', stamp: { text: 'WHO WAS HE?', w: 'question', x: 0.5, y: 0.22, rot: -6 } }]],
  // 11. the unknown pilot
  60: [[ISea, { k: 'morning', galleons: [500], gs: 0.75, cw: 2200, v: 1, w: 'records', name: { name: 'MALEMO CANA', sub: 'in the Portuguese records', w: 'malemo' } }], [IObj, { at: 'twist', kind: 'page', title: "MALEMO = MU'ALLIM", hi: true, v: 3 }]],
  61: [[IMap, { focus: 'malabar', zoom: 1500, pins: ['gujarat'], v: 0, w: 'gujarat' }], [IRoom, { at: 'christian', kind: 'quay', who: [['malemo', 'stand', 200], ['pt5', 'nod', -400]], v: 2, tags: [{ text: 'THOUGHT HE WAS CHRISTIAN', x: 0.5, y: 0.2, w: 'christian' }] }]],
  62: [[IRoom, { kind: 'quay', who: [['vasco', 'talk', -400], ['malemo', 'listen', 300]], v: 1, w: 'instruments' }], [Night, { at: 'own', k: 'dusk', who: [['malemo', 'kamal', 200, 130, 1], ['vasco', 'watch', -500, 140, 0.95]], v: 3 }]],
  63: [[IMap, { focus: 'ocean', zoom: 2600, monsoon: true, routes: { cross: 'draw' }, ship: ['cross', 'go'], pins: ['malindi'], left: ['malindi'], v: 0, w: 'east', big: { text: '24 APRIL 1498', w: 'twentyfourth', x: 0.5, y: 0.08 } }]],
  64: [[ISea, { k: 'night', sweep: true, galleons: [-300, 400], gs: 0.5, sail: true, v: 2, w: 'days', big: { count: [0, 23], sub: 'days', w: 'twentythree', x: 0.75, y: 0.1 } }], [Night, { at: 'pilot', who: [['malemo', 'kamal', 0, 130, 1.05]], v: 1 }]],
  65: [[ISea, { k: 'morning', coast: 'ghats', galleons: [-800], gs: 0.45, sail: true, v: 0, w: 'mountains', big: { text: 'MAY 1498', w: 'horizon', x: 0.5, y: 0.08 } }]],
  // 12. Calicut
  66: [[IPort, { place: 'calicut', k: 'morning', ships: [['galleon', 1100, 0.45, 'arrive'], ['dhow', -700, 0.3, 'moor']], crowd: 4, ckind: 'pm', v: 1, w: 'calicut', name: { name: 'CALICUT', sub: '20 May 1498', w: 'calicut' } }]],
  67: [[IRoom, { kind: 'zamorin', who: [['zamorin', 'sit', 0, 60, 0.95], ['pm4', 'guard', -600], ['pm6', 'listen', 600]], v: 0, w: 'zamorin', name: { name: 'THE ZAMORIN', sub: 'ruler of Calicut', w: 'zamorin' } }], [IPort, { at: 'merchants', place: 'calicut', k: 'noon', cargo: true, who: [['om4', 'talk', -400], ['om7', 'watch', 0], ['pm2', 'nod', 400]], v: 2 }]],
  68: [[IRoom, { kind: 'zamorin', who: [['zamorin', 'listen', -200, 60, 0.95], ['vasco', 'tell', 450], ['pt2', 'nod', 750]], v: 1, w: 'met' }], [IObj, { at: 'pepper', kind: 'pepper', v: 3 }]],
  69: [[IObj, { kind: 'gifts', v: 2 }], [IRoom, { at: 'impressed', kind: 'zamorin', who: [['zamorin', 'refuse', -200, 60, 0.95], ['pm6', 'listen', 400]], v: 0 }]],
  70: [[IMap, { focus: 'afr', zoom: 4400, routes: { homeL: 'draw' }, ship: ['homeL', 'go'], pins: ['calicut', 'lisbon'], left: ['lisbon'], v: 1, w: 'home', stamp: { text: 'ROUTE FOUND', w: 'known', y: 0.24 } }]],
  // 13. what came after
  71: [[ISea, { k: 'noon', galleons: [-900, -300, 300, 900], gs: 0.45, sail: true, v: 0, w: 'cannons', big: { text: '1500 →', w: 'years', x: 0.25, y: 0.1 } }]],
  72: [[ISea, { k: 'gold', galleons: [-700], gs: 0.6, victim: 500, fire: true, v: 2, w: 'attacked' }], [IObj, { at: 'passes', kind: 'pass', v: 1 }]],
  73: [[IMap, { focus: 'gulf', zoom: 1100, pins: ['muscat', 'hormuz'], left: ['muscat'], v: 1, w: 'muscat', big: { text: '1507', w: '1507', x: 0.8, y: 0.6 }, name: { name: 'AFONSO DE ALBUQUERQUE', sub: 'Portuguese commander', w: 'afonso' } }], [ISea, { at: 'hormuz', k: 'dusk', galleons: [-600, 0, 600], gs: 0.5, fire: true, v: 3 }]],
  74: [[IPort, { place: 'mombasa', k: 'dusk', fort: true, ships: [['galleon', 800, 0.45, 'moor']], who: [['pt6', 'guard', -400], ['pt7', 'stand', 300]], v: 0, w: 'forts' }]],
  75: [[Card, { q: true, v: 3, w: 'door', stamp: { text: 'WHO OPENED THE DOOR?', w: 'door', x: 0.5, y: 0.22, rot: -5 } }]],
  // 14. the accusation
  76: [[IRoom, { kind: 'study', desk: 'verse', who: [['nahra', 'write', -500]], v: 0, w: 'scholar', name: { name: 'QUTB AL-DIN AL-NAHRAWALI', sub: 'scholar of Mecca', w: 'qutb' }, big: { text: '70+ YEARS', sub: 'after the voyage', w: 'seventy', x: 0.74, y: 0.6 } }], [IObj, { at: 'book', kind: 'cover', title: 'AL-BARQ\nAL-YAMANI', sub: 'the Ottoman conquest of Yemen', c: '#2E4A3A', v: 2 }]],
  77: [[IObj, { kind: 'book', title: 'AL-BARQ AL-YAMANI', page: 'verse', flip: true, w: 'story', v: 1 }]],
  78: [[IObj, { kind: 'book', title: 'A SHORT STORY', page: 'coast', w: 'franks', v: 3, tags: [{ text: '"AHMAD IBN MAJID"', x: 0.5, y: 0.82, w: 'ahmad' }] }]],
  79: [[IRoom, { kind: 'majlis', night: true, who: [['vasco', 'talk', -350], ['majidO', 'listen', 350]], v: 2, w: 'captain', stamp: { text: 'HIS ACCOUNT', w: 'befriended', y: 0.2 } }]],
  80: [[Card, { v: 0, w: 'accusation', big: { text: 'ONE ACCOUNT', sub: 'decades later, no source named', w: 'accusation', y: 0.38 } }]],
  // 15. the French orientalist
  81: [[IObj, { kind: 'book', title: 'AL-BARQ AL-YAMANI', page: 'verse', w: 'forgotten', v: 0, bg: '#1E1A22', big: { text: '1922', w: '1922', x: 0.75, y: 0.1 } }]],
  82: [[IRoom, { kind: 'paris', desk: 'page', who: [['ferrand', 'read', -400]], v: 1, w: 'ferrand', name: { name: 'GABRIEL FERRAND', sub: 'French orientalist', w: 'gabriel' } }], [IObj, { at: 'linked', kind: 'names', v: 3 }]],
  83: [[IRoom, { kind: 'paris', who: [['ferrand', 'tell', 0]], v: 2, w: 'master', stamp: { text: 'IBN MAJID?', w: 'himself', y: 0.2 } }]],
  84: [[IObj, { kind: 'papers', w: 'spread', v: 0 }], [IRoom, { at: 'schools', kind: 'school', chart: 'IBN MAJID LED DA GAMA', who: [['hist', 'point', -700]], v: 1 }]],
  85: [[Night, { k: 'night', who: [['majidO', 'grieve', 0, 130, 1.05]], v: 3, w: 'keys', stamp: { text: 'TRAITOR?', w: 'handed', y: 0.22 } }]],
  // 16. the defence
  86: [[IRoom, { kind: 'archive', who: [['hist', 'read', 0]], v: 0, w: 'documents' }]],
  87: [[Night, { k: 'night', who: [['majidO', 'stand', 0, 130, 1.05]], lamp: true, lampX: 700, v: 1, w: 'first', big: { text: '1: HIS AGE', sub: 'past 60, perhaps near 80', w: 'sixty', x: 0.5, y: 0.08 } }]],
  88: [[IObj, { kind: 'page', title: 'CRÓNICA', hi: true, w: 'second', v: 2, big: { text: '2: A GUJARATI', sub: 'his name never appears', w: 'gujarat', y: 0.08 }, stamp: { text: 'NO IBN MAJID', w: 'never', x: 0.7, y: 0.6 } }]],
  89: [[IObj, { kind: 'scroll', title: 'AL-SUFALIYYA', ships: true, w: 'third', v: 1, big: { text: '3: HIS OWN POEM', sub: 'the Franks as strangers', w: 'strangers', y: 0.08 } }]],
  90: [[IObj, { kind: 'cover', title: 'A MEMORANDUM\nFOR HISTORIANS\nON THE INNOCENCE\nOF IBN MAJID', c: '#3A2A1E', v: 3, w: 'book' }]],
  91: [[IRoom, { kind: 'archive', who: [['hist', 'tell', -200]], v: 2, w: 'unlikely', stamp: { text: 'VERY UNLIKELY', w: 'unlikely', y: 0.22 } }]],
  // 17. what the Portuguese knew
  92: [[Card, { q: true, v: 1, w: 'knowledge' }]],
  93: [[ISea, { k: 'gold', dhows: [-100], ds: 0.8, v: 3, cw: 2200 }]],
  94: [[IMap, { focus: 'ocean', zoom: 2600, routes: { gulfcal: 'draw', adensof: 'draw', muscmal: 'draw' }, pins: ['aden', 'hormuz', 'calicut', 'malindi'], left: ['malindi', 'aden'], v: 0, w: 'books' }]],
  95: [[Night, { k: 'night', who: [['malemo', 'read', 0, 130, 1.05]], lamp: true, lampX: 600, v: 2, w: 'gujarati' }]],
  96: [[IObj, { kind: 'chain', w: 'perhaps', v: 1, stamp: { text: 'CENTURIES OF SAILORS', w: 'centuries', x: 0.5, y: 0.2 } }]],
  // 18. the manuscripts
  97: [[IObj, { kind: 'book', title: 'AL-FAWAID', page: 'stars', flip: true, w: 'books', v: 0 }]],
  98: [[IRoom, { kind: 'museum', case: 'AL-FAWAID', v: 1, w: 'library', name: { name: 'PARIS', sub: 'National Library of France', w: 'paris' } }]],
  99: [[IObj, { kind: 'volumes', w: 'three', v: 2, big: { text: '1921 – 1928', w: '1921', y: 0.08 } }]],
  100: [[IRoom, { kind: 'paris', desk: 'verse', who: [['shumov', 'read', 300]], deskX: -300, v: 3, w: 'shumovsky', name: { name: 'SHUMOVSKY', sub: 'Russian orientalist, 1957', w: 'shumovsky' } }]],
  101: [[IObj, { kind: 'book', title: 'IBN MAJID', page: 'stars', w: 'accused', v: 0 }]],
  // 19. Julfar today
  102: [[IPort, { place: 'ruins', k: 'dusk', v: 1, w: 'ruins', name: { name: 'JULFAR TODAY', sub: 'near Ras al-Khaimah', w: 'julfar' } }]],
  103: [[IPort, { place: 'ruins', k: 'gold', v: 3, w: 'house', stamp: { text: 'A STORY', w: 'said', y: 0.22 } }]],
  104: [[IObj, { kind: 'sign', text: 'IBN MAJID ST', w: 'streets', v: 0 }]],
  105: [[IObj, { kind: 'starship', label: 'IBN MAJID', w: 'starship', v: 1, tags: [{ text: 'SCIENCE FICTION', x: 0.5, y: 0.18, w: 'science' }] }]],
  // 20. the close (answers the hook)
  106: [[IPort, { place: 'malindi', k: 'dawn', ships: [['galleon', 700, 0.5, 'moor']], boat: [-700, 380], v: 2, w: 'pilot', stamp: { text: 'NAME UNKNOWN', w: 'name', y: 0.22 } }]],
  107: [[IRoom, { kind: 'study', desk: 'stars', who: [['majidO', 'read', -500]], v: 1, w: 'lasting' }]],
  108: [[Night, { k: 'night', who: [['majidY', 'kamal', 0, 130, 1.05]], v: 0, w: 'books' }], [IObj, { at: 'generations', kind: 'chain', v: 2 }]],
  109: [[Night, { k: 'night', who: [['majidO', 'kamal', 0, 130, 1.05]], climb: true, v: 3, w: 'lion' }], [ITitle, { at: 'science' }]],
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
  <AbsoluteFill style={{ background: '#141022' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
