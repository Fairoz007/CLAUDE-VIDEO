// The Battle of Diu 1509: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. This film's templates are in dishots.tsx (DHarbour, DDeck, DProp) and its cast and sets in
// dikit.tsx; reused: IPort / ISea / IRoom / IMap / IObj / ITitle (Ibn Majid), Harbour / Room (Ganj-i-Sawai), Port (Al-Sultanah),
// Card (Al Wajbah / Al-Sultanah kit in shots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import './ibkit';
import './dikit';
import { IMap, IObj, IPort, IRoom, ISea, ITitle } from './ibshots';
import { Harbour, Room } from './gsshots';
import { Port } from './sushots';
import { DDeck, DHarbour, DProp } from './dishots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
// map views (world-map units: x = (lon + 10) * 17, y = -(lat - 10) * 17)
const WIN = { mx: 1390, my: -110, zoom: 760 };   // west coast of India: Diu to Cochin
const RED = { mx: 900, my: -260, zoom: 1300 };   // Red Sea to Aden
const SUEZDIU = { mx: 1060, my: -230, zoom: 1500 }; // Suez to Diu
const OCEAN = { mx: 1150, my: -60, zoom: 2300 };
// the allied line and the Portuguese at Diu
const LINE = { line: 4, ls: 0.72, lx: -600, lgap: 860 };
const PFAR: [number, number, string][] = [[1300, 0.2, 'far'], [1650, 0.18, 'far'], [2000, 0.2, 'far'], [2350, 0.17, 'far']];

const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the Mamluk line is already lashed in Diu harbour, the Portuguese sails on the horizon)
  1: [[DHarbour, { k: 'morning', ...LINE, pships: PFAR, v: 0, w: 'lost', big: { text: 'DIU', sub: '3 February 1509', w: 'single', y: 0.08 } }], [IMap, { at: 'lost', ...OCEAN, pins: ['diu'], v: 2, stamp: { text: 'INDIAN OCEAN LOST', w: 'ocean', y: 0.24 } }]],
  2: [[DHarbour, { k: 'morning', fort: true, line: 3, ls: 0.4, lx: 200, v: 1, w: 'diu', cx: -600, name: { name: 'DIU', sub: 'west coast of India', w: 'diu' } }]],
  3: [[DHarbour, { k: 'morning', ...LINE, lash: 'cue', v: 3, w: 'tied', cx: 400, tags: [{ text: 'MAMLUK FLEET', x: 0.3, y: 0.2, w: 'mamluk' }, { text: 'FROM EGYPT', x: 0.55, y: 0.3, w: 'egypt' }] }]],
  4: [[DHarbour, { k: 'morning', fort: false, line: 0, pships: [[200, 0.4, 'arrive'], [700, 0.34, 'arrive'], [1150, 0.3, 'arrive'], [-300, 0.3, 'arrive']], v: 2, w: 'eighteen', big: { count: [0, 18], sub: 'Portuguese ships', w: 'eighteen', x: 0.25, y: 0.1 } }]],
  5: [[DHarbour, { k: 'gold', fort: false, line: 0, pships: [[300, 0.75, 'moor']], v: 0, w: 'man', cx: 200 }], [Room, { at: 'man', kind: 'cabin', who: [['almeida', 'watch', 0, 120, 1.05]], v: 2 }]],
  6: [[DProp, { kind: 'locket', w: 'revenge', v: 1, stamp: { text: 'REVENGE', w: 'revenge', y: 0.24 } }]],
  7: [[IMap, { ...OCEAN, pins: ['diu', 'goa', 'malacca', 'hormuz'], v: 3, w: 'century', red: true, big: { text: '100 YEARS', sub: 'of Portuguese rule at sea', w: 'century', y: 0.08 } }], [ITitle, { at: 'rule', ar: 'معركة ديو', en: 'THE BATTLE OF DIU · 1509' }]],
  // 2. the sea of the merchants
  8: [[ISea, { k: 'morning', dhows: [-900, -200, 600], ds: 0.42, ganj: [300], v: 0, w: 'open', gulls: true, stamp: { text: 'AN OPEN SEA', w: 'open', x: 0.5, y: 0.22 } }]],
  9: [[IPort, { place: 'calicut', k: 'morning', ships: [['dhow', -700, 0.4, 'moor'], ['ganj', 700, 0.4, 'moor']], cargo: true, crowd: 5, ckind: 'pm', v: 1, w: 'pepper', tags: [{ text: 'PEPPER', x: 0.25, y: 0.22, w: 'pepper' }, { text: 'CLOVES', x: 0.48, y: 0.3, w: 'cloves' }, { text: 'CLOTH', x: 0.7, y: 0.22, w: 'cloth' }] }]],
  10: [[IMap, { ...RED, mx: 1000, zoom: 1600, routes: { redspice: 'draw' }, pins: ['calicut', 'aden', 'jeddah', 'suez'], left: ['suez', 'jeddah'], v: 2, w: 'aden' }]],
  11: [[Harbour, { place: 'mocha', k: 'noon', ships: [['dhow', 800, 0.4, 'moor']], who: [['om3', 'walk', -900], ['om5', 'walk', -650]], cargo: true, v: 0, w: 'caravans' }], [IMap, { at: 'cairo', ...RED, mx: 760, my: -330, zoom: 700, routes: { caravan: 'draw' }, pins: ['suez', 'cairo', 'alexandria'], left: ['alexandria'], v: 1 }]],
  12: [[Harbour, { place: 'mocha', k: 'gold', ships: [['ganj', 600, 0.45, 'moor']], who: [['ven', 'count', -400], ['om2', 'talk', 200]], cargo: true, v: 3, w: 'venice', tags: [{ text: 'VENICE', x: 0.3, y: 0.2, w: 'venice' }, { text: 'EUROPE', x: 0.6, y: 0.28, w: 'europe' }] }]],
  13: [[Room, { kind: 'office', who: [['mm1', 'write', -300], ['om6', 'carry', 600]], v: 1, w: 'tax', tags: [{ text: 'MAMLUK CUSTOMS', x: 0.3, y: 0.2, w: 'mamluk' }] }], [DProp, { at: 'filled', kind: 'gold', v: 2 }]],
  // 3. the armed guests
  14: [[ISea, { k: 'morning', coast: 'ghats', galleons: [-300, 300, 800], gs: 0.45, sail: true, v: 0, w: 'india', big: { text: '1498', sub: 'Vasco da Gama', w: 'vasco', y: 0.08 } }]],
  15: [[IRoom, { kind: 'zamorin', who: [['vasco', 'angry', -300], ['zamorin', 'listen', 400, 60, 0.95]], v: 1, w: 'own', stamp: { text: 'MONOPOLY', w: 'own', y: 0.22 } }]],
  16: [[IPort, { place: 'calicut', k: 'noon', fort: true, ships: [['galleon', 700, 0.5, 'moor']], who: [['pt1', 'guard', -200], ['pt2', 'point', 200]], v: 2, w: 'cannons' }]],
  17: [[IObj, { kind: 'pass', w: 'cartaz', v: 0, stamp: { text: 'CARTAZ', w: 'cartaz', y: 0.22 } }]],
  18: [[ISea, { k: 'gold', galleons: [-700], gs: 0.55, fire: true, victim: true, v: 3, w: 'seized' }]],
  19: [[Harbour, { place: 'surat', k: 'dusk', ships: [['ganj', 300, 0.55, 'leave']], crowd: 6, ckind: 'pilgrims', v: 1, w: 'pilgrim' }]],
  // 4. letters to Cairo
  20: [[IObj, { kind: 'pepper', w: 'vanish', v: 2, big: { text: 'ALEXANDRIA', sub: 'empty stalls', w: 'alexandria', y: 0.08 } }]],
  21: [[IRoom, { kind: 'zamorin', who: [['zamorin', 'tell', 0, 60, 0.95], ['envoy', 'write', 600]], v: 0, w: 'calicut', name: { name: 'ZAMORIN OF CALICUT', sub: 'al-Samiri to the Arabs', w: 'samiri' } }]],
  22: [[Room, { kind: 'office', who: [['pm2', 'write', -400], ['pm4', 'talk', 200], ['pm7', 'nod', 600]], papers: true, v: 1, w: 'merchants' }]],
  23: [[Room, { kind: 'mughal', who: [['ghawri', 'read', 0, 120, 1.05], ['mm2', 'guard', -700], ['mm5', 'guard', 700]], v: 2, w: 'qansuh', name: { name: 'QANSUH AL-GHAWRI', sub: 'Mamluk sultan, Cairo', w: 'qansuh' } }]],
  24: [[Room, { kind: 'mughal', who: [['ghawri', 'worried', 0, 120, 1.05]], v: 3, w: 'losing', stamp: { text: 'THE STATE AT STAKE', w: 'state', y: 0.24 } }]],
  25: [[Room, { kind: 'hall', who: [['ven', 'nod', -300], ['ghawri', 'listen', 400]], v: 0, w: 'venice', tags: [{ text: 'VENICE', x: 0.3, y: 0.2, w: 'venice' }] }]],
  // 5. a fleet from Suez
  26: [[Room, { kind: 'mughal', who: [['ghawri', 'order', -200, 120, 1.05], ['husayn', 'nod', 500]], v: 1, w: 'fleet' }]],
  27: [[Harbour, { place: 'mocha', k: 'noon', who: [['om4', 'carry', -1000], ['om7', 'carry', -800], ['om9', 'carry', -600]], cargo: true, v: 2, w: 'timber', tags: [{ text: 'TIMBER', x: 0.3, y: 0.22, w: 'timber' }, { text: 'ACROSS THE DESERT', x: 0.6, y: 0.3, w: 'desert' }] }]],
  28: [[Harbour, { place: 'mocha', k: 'morning', ships: [['ganj', 300, 0.5, 'moor']], who: [['venS', 'pry', -600], ['om3', 'pull', -200]], v: 0, w: 'shipwrights', big: { text: 'SUEZ', w: 'suez', y: 0.08 }, tags: [{ text: 'VENETIAN SHIPWRIGHTS', x: 0.4, y: 0.22, w: 'venice' }] }]],
  29: [[Room, { kind: 'mughal', who: [['husayn', 'proud', 0, 120, 1.05], ['mm3', 'guard', -600], ['mm4', 'guard', 600]], v: 1, w: 'husayn', name: { name: 'AMIR HUSAYN AL-KURDI', sub: 'governor of Jeddah', w: 'husayn' } }]],
  30: [[Harbour, { place: 'mocha', k: 'gold', ships: [['ganj', -200, 0.45, 'leave'], ['ganj', 400, 0.38, 'leave']], v: 3, w: 'left' }], [IMap, { at: 'delayed', ...SUEZDIU, routes: { suezdiu: 0.35 }, pins: ['suez', 'jeddah'], left: ['suez'], v: 0 }]],
  31: [[IMap, { ...SUEZDIU, routes: { suezdiu: 'draw' }, pins: ['diu'], ship: ['suezdiu', 'go'], v: 2, w: 'diu', big: { text: '1507', w: '1507', y: 0.08 } }]],
  // 6. the lord of Diu
  32: [[DHarbour, { k: 'morning', line: 2, ls: 0.38, lx: 300, gulls: true, v: 0, w: 'strange', cx: -500 }]],
  33: [[Room, { kind: 'mughal', who: [['ayyaz', 'proud', 0, 120, 1.05], ['gj1', 'guard', -700]], v: 1, w: 'malik', name: { name: 'MALIK AYYAZ', sub: 'governor of Diu for Gujarat', w: 'malik' } }]],
  34: [[Harbour, { place: 'surat', k: 'dusk', who: [['ayyazY', 'scared', -100], ['pm3', 'count', 400], ['pm5', 'point', 700]], v: 2, w: 'slave', stamp: { text: 'SOLD', w: 'sold', y: 0.24 } }]],
  35: [[DHarbour, { k: 'gold', line: 4, ls: 0.38, lx: -200, shore: true, who: [['ayyaz', 'proud', -900, 250, 0.9]], v: 3, w: 'command', tags: [{ text: 'ADMIRAL OF GUJARAT', x: 0.3, y: 0.18, w: 'fleet' }] }]],
  36: [[DProp, { kind: 'scale', left: 'TRADE', w: 'trader', v: 0 }]],
  37: [[Room, { kind: 'mughal', who: [['ayyaz', 'count', -200, 120, 1.05]], v: 2, w: 'door', stamp: { text: 'A DOOR LEFT OPEN', w: 'door', y: 0.24 } }]],
  // 7. Chaul
  38: [[Harbour, { place: 'surat', k: 'morning', ships: [['ganj', -600, 0.4, 'arrive'], ['dhow', 900, 0.35, 'moor']], v: 0, w: 'chaul', big: { text: 'CHAUL', sub: 'March 1508', w: 'chaul', y: 0.08 } }]],
  39: [[ISea, { k: 'morning', coast: 'ghats', galleons: [-200, 500], gs: 0.45, still: true, v: 1, w: 'small' }], [Room, { at: 'lourenco', kind: 'cabin', who: [['lour', 'proud', 0, 120, 1.05]], v: 2, name: { name: 'LOURENÇO DE ALMEIDA', sub: 'the viceroy’s son', w: 'lourenco' } }]],
  40: [[Room, { kind: 'cabin', who: [['lour', 'nod', -300], ['ps2', 'listen', 400]], v: 3, w: 'son', tags: [{ text: 'SON OF THE VICEROY', x: 0.4, y: 0.2, w: 'son' }] }]],
  41: [[DHarbour, { k: 'noon', fort: false, line: 2, ls: 0.38, lx: -900, pships: [[700, 0.4, 'moor'], [1200, 0.34, 'moor']], fire: true, smoke: true, v: 0, w: 'two', big: { text: '2 DAYS', w: 'two', y: 0.08 } }], [DHarbour, { at: 'malik', k: 'noon', fort: false, line: 4, ls: 0.36, lx: -1400, pships: [[900, 0.4, 'moor']], smoke: true, v: 2 }]],
  42: [[DHarbour, { k: 'gold', fort: false, line: 0, pships: [[200, 0.55, 'leave']], smoke: true, v: 1, w: 'mouth' }]],
  43: [[DHarbour, { k: 'dusk', fort: false, line: 0, hat: 0, v: 0, w: 'never', cy: -200 }]],
  44: [[Room, { kind: 'mughal', who: [['husayn', 'write', 0, 120, 1.05]], v: 2, w: 'cairo', stamp: { text: 'VICTORY', w: 'victory', y: 0.24 } }]],
  // 8. the father
  45: [[Harbour, { place: 'surat', k: 'gold', ships: [['ganj', 900, 0.4, 'moor']], who: [['ps1', 'run', -1000], ['almeida', 'watch', 500]], v: 0, w: 'cochin', big: { text: 'COCHIN', w: 'cochin', y: 0.08 } }]],
  46: [[Room, { kind: 'cabin', who: [['almeida', 'proud', 0, 120, 1.05]], v: 1, w: 'francisco', name: { name: 'FRANCISCO DE ALMEIDA', sub: 'first viceroy of Portuguese India', w: 'francisco' } }]],
  47: [[Room, { kind: 'cabin', who: [['almeida', 'stand', -200, 120, 1.05], ['ps3', 'listen', 500]], v: 3, w: 'sixty', big: { text: '~60', sub: 'years old', w: 'sixty', x: 0.75, y: 0.1 } }]],
  48: [[Room, { kind: 'cabin', who: [['almeida', 'grieve', 0, 120, 1.05]], v: 2, w: 'famous' }]],
  49: [[DProp, { kind: 'birds', w: 'chick', v: 0 }]],
  50: [[Room, { kind: 'cabin', who: [['almeida', 'fist', 0, 120, 1.05]], v: 1, w: 'revenge', stamp: { text: 'REVENGE', w: 'revenge', y: 0.24 } }]],
  // 9. the man who would not leave
  51: [[IRoom, { kind: 'lisbon', who: [['ptoff', 'order', -300], ['pt2', 'nod', 300]], v: 0, w: 'else' }]],
  52: [[Harbour, { place: 'surat', k: 'morning', ships: [['ganj', 800, 0.45, 'arrive']], who: [['albuq', 'walk', -900]], maxWalk: 500, v: 2, w: 'afonso', name: { name: 'AFONSO DE ALBUQUERQUE', sub: 'arrives December 1508', w: 'december' } }]],
  53: [[DProp, { kind: 'letter', red: true, w: 'order', v: 1, stamp: { text: 'NEW GOVERNOR', w: 'governor', y: 0.24 } }]],
  54: [[Room, { kind: 'cabin', who: [['almeida', 'refuse', -300, 120, 1.05], ['albuq', 'shock', 400]], v: 3, w: 'refused', stamp: { text: 'REFUSED', w: 'refused', y: 0.24 } }]],
  55: [[Room, { kind: 'cabin', who: [['almeida', 'angry', 0, 120, 1.05]], v: 0, w: 'killers' }]],
  56: [[DProp, { kind: 'calendar', from: '1508', text: '+1 YEAR', w: 'year', v: 2 }]],
  // 10. the road to Diu
  57: [[IMap, { ...WIN, routes: { cochdiu: 'draw' }, pins: ['cochin', 'cannanore', 'goa', 'dabul', 'chaul', 'diu'], ship: ['cochdiu', 'go'], v: 1, w: 'north' }]],
  58: [[Harbour, { place: 'surat', k: 'gold', ships: [['dhow', -600, 0.35, 'moor']], v: 0, w: 'dabul', big: { text: 'DABUL', w: 'dabul', y: 0.08 } }]],
  59: [[Harbour, { place: 'surat', k: 'dusk', who: [['dt1', 'flee', -200], ['dt2', 'flee', 100], ['pw3', 'flee', 300], ['dt4', 'flee', 500]], v: 3, w: 'landed', red: true }]],
  60: [[ISea, { k: 'dusk', galleons: [-300, 300], gs: 0.45, sail: true, smokeShore: true, v: 1, w: 'smoke', coast: 'ghats' }]],
  61: [[ISea, { k: 'noon', dhows: [-600], ds: 0.5, v: 2, w: 'spread', coast: 'ghats' }]],
  62: [[DHarbour, { k: 'gold', ...LINE, shore: true, who: [['dt3', 'scared', -800, 250, 0.9], ['dt5', 'point', -500, 250, 0.9]], v: 0, w: 'coming' }]],
  // 11. Malik Ayyaz calculates
  63: [[Room, { kind: 'mughal', who: [['ayyaz', 'count', 0, 120, 1.05]], v: 1, w: 'calculate' }]],
  64: [[Room, { kind: 'hall', who: [['ps4', 'listen', -500], ['ps5', 'nod', -150], ['gj2', 'stand', 500]], v: 2, w: 'prisoners', tags: [{ text: 'PRISONERS FROM CHAUL', x: 0.4, y: 0.2, w: 'chaul' }] }]],
  65: [[DProp, { kind: 'letter', w: 'letters', v: 0, stamp: { text: 'PEACE?', w: 'peace', y: 0.24 } }]],
  66: [[Harbour, { place: 'surat', k: 'morning', who: [['ayyaz', 'walk', -200], ['gj3', 'walk', -400]], v: 3, w: 'left' }], [Room, { at: 'command', kind: 'mughal', who: [['husayn', 'nod', 0, 120, 1.05]], v: 1 }]],
  67: [[DDeck, { k: 'noon', def: [['husayn', 'watch', 0, 120, 1.05], ['mm6', 'guard', -700], ['mm7', 'guard', 700]], v: 0, w: 'question' }]],
  68: [[Card, { q: true, v: 1, w: 'open', tags: [{ text: 'OPEN SEA', x: 0.3, y: 0.3, w: 'open' }, { text: 'HARBOUR', x: 0.7, y: 0.3, w: 'harbour' }] }]],
  69: [[DHarbour, { k: 'noon', ...LINE, lash: 'cue', v: 2, w: 'tied' }]],
  // 12. the two forces
  70: [[DHarbour, { k: 'morning', fort: false, line: 0, pships: [[-600, 0.38, 'arrive'], [0, 0.34, 'arrive'], [600, 0.38, 'arrive'], [1200, 0.3, 'arrive']], v: 1, w: 'eighteen', big: { count: [0, 18], sub: 'ships', w: 'eighteen', y: 0.08 } }]],
  71: [[DDeck, { k: 'morning', def: [['ps1', 'guard', -700], ['ps2', 'guard', -350], ['nr1', 'guard', 200], ['nr2', 'guard', 550]], v: 2, w: 'eight', tags: [{ text: '~800 PORTUGUESE', x: 0.3, y: 0.18, w: 'eight' }, { text: '400 FROM COCHIN', x: 0.65, y: 0.26, w: 'four' }] }]],
  72: [[DHarbour, { k: 'morning', line: 6, ls: 0.34, lx: -900, lgap: 480, flee: 0, v: 0, w: 'hundred', big: { text: '100+', sub: 'ships and boats', w: 'hundred', y: 0.08 } }]],
  73: [[DHarbour, { k: 'morning', fort: false, line: 4, ls: 0.45, lx: -900, lgap: 640, v: 3, w: 'big', tags: [{ text: 'BIG SHIPS', x: 0.25, y: 0.2, w: 'big' }, { text: 'WAR GALLEYS', x: 0.5, y: 0.28, w: 'galleys' }, { text: 'LIGHT BOATS', x: 0.75, y: 0.2, w: 'light' }] }]],
  74: [[DDeck, { k: 'noon', def: [['mm1', 'guard', -800], ['mm2', 'guard', -450], ['gj4', 'stand', 100], ['gj5', 'stand', 400], ['gj6', 'stand', 700]], v: 1, w: 'mamluks', tags: [{ text: '~450 MAMLUKS', x: 0.3, y: 0.18, w: 'mamluks' }, { text: 'THOUSANDS FROM GUJARAT', x: 0.65, y: 0.26, w: 'thousands' }] }]],
  75: [[DDeck, { k: 'noon', def: [['ar2', 'shoot', -700], ['ar3', 'shoot', -350], ['ar4', 'guard', 0]], who: [['venG', 'load', 500]], v: 0, w: 'turks', tags: [{ text: 'TURKS', x: 0.2, y: 0.18, w: 'turks' }, { text: 'NUBIANS', x: 0.4, y: 0.26, w: 'nubians' }, { text: 'ETHIOPIANS', x: 0.6, y: 0.18, w: 'ethiopians' }, { text: 'VENETIAN GUNNERS', x: 0.75, y: 0.32, w: 'venice' }] }]],
  76: [[DProp, { kind: 'scale', left: 'NUMBERS', w: 'cannons', v: 2 }]],
  // 13. the morning of 3 February
  77: [[DHarbour, { k: 'dawn', fort: true, line: 0, pships: [[1300, 0.22, 'far'], [1600, 0.2, 'far']], v: 0, w: 'diu', cx: -900, big: { text: '2 FEBRUARY', w: 'second', y: 0.08 } }]],
  78: [[Room, { kind: 'cabin', who: [['almeidaA', 'order', -200, 120, 1.05], ['ps6', 'nod', 500]], papers: true, v: 1, w: 'four', big: { count: [0, 4], sub: 'groups', w: 'four', x: 0.75, y: 0.1 } }]],
  79: [[DHarbour, { k: 'morning', fort: false, line: 0, pships: [[-700, 0.36, 'moor'], [-100, 0.36, 'moor'], [500, 0.36, 'moor'], [1100, 0.5, 'moor']], v: 2, w: 'board', tags: [{ text: 'BOARD', x: 0.2, y: 0.2, w: 'board' }, { text: 'GALLEYS', x: 0.42, y: 0.28, w: 'oared' }, { text: 'BOMBARD', x: 0.62, y: 0.2, w: 'bombard' }, { text: 'FLAGSHIP', x: 0.82, y: 0.28, w: 'flagship' }] }]],
  80: [[DHarbour, { k: 'morning', ...LINE, pships: [[1500, 0.4, 'moor'], [2000, 0.36, 'moor']], fire: true, v: 1, w: 'bombardment', cx: 500, big: { text: '11:00 AM', w: 'eleven', y: 0.08 } }]],
  81: [[DHarbour, { k: 'noon', ...LINE, lx: -1300, skip: [900, -700], pships: [[1300, 0.45, 'moor']], fire: true, v: 0, w: 'water' }]],
  82: [[DHarbour, { k: 'noon', ...LINE, skip: [1000, 0], pships: [[1500, 0.4, 'moor']], smoke: true, v: 3, w: 'struck', stamp: { text: 'WATERLINE', w: 'waterline', y: 0.3 } }]],
  // 14. the amir's ship
  83: [[DHarbour, { k: 'noon', fort: false, line: 1, ls: 0.6, lx: -400, pships: [[700, 0.6, 'arrive']], v: 1, w: 'espirito', name: { name: 'ESPÍRITO SANTO', sub: 'Portuguese ship', w: 'espirito' } }]],
  84: [[DDeck, { k: 'noon', grapple: true, def: [['mm3', 'guard', -600], ['mm4', 'guard', -250]], v: 0, w: 'hooks' }]],
  85: [[DDeck, { k: 'noon', def: [['husayn', 'swing', -700, 120, 1.05], ['mm5', 'swing', -350], ['mm6', 'swing', 0]], board: 4, helmet: true, hw: 'captain', smoke: true, v: 2, w: 'fought' }]],
  86: [[DDeck, { k: 'noon', def: [['mm7', 'swing', -500], ['mm8', 'swing', -100], ['mm9', 'cheer', 300]], smoke: true, v: 1, w: 'turned' }]],
  87: [[DDeck, { k: 'noon', def: [['mm5', 'guard', -700], ['mm6', 'scared', -300]], loom: true, lw: 'second', smoke: true, v: 3, w: 'second', name: { name: 'REI GRANDE', sub: 'second carrack', w: 'second' } }]],
  88: [[DDeck, { k: 'noon', def: [['husayn', 'guard', -900, 120, 1.05], ['mm8', 'guard', -550]], board: 6, lean: true, leanW: 'changed', smoke: true, v: 0, w: 'with' }]],
  // 15. the Flower of the Sea closes the channel
  89: [[DHarbour, { k: 'noon', fort: true, line: 3, ls: 0.34, lx: -1000, block: [700, 0.75], v: 1, w: 'flagship', name: { name: 'FLOR DE LA MAR', sub: 'the Flower of the Sea', w: 'flor' } }]],
  90: [[DHarbour, { k: 'noon', fort: false, line: 0, block: [200, 0.85], v: 2, w: 'blocked', big: { count: [0, 600], suffix: '+', sub: 'shots', w: 'six', y: 0.08 } }]],
  91: [[DHarbour, { k: 'noon', fort: false, line: 5, ls: 0.34, lx: -1300, lgap: 420, still: true, block: [1300, 0.6], smoke: true, v: 0, w: 'oared' }]],
  92: [[DDeck, { k: 'noon', archers: true, def: [['ar5', 'shoot', -700], ['mm2', 'guard', 300]], v: 1, w: 'archers' }]],
  93: [[DHarbour, { k: 'gold', fort: false, ...LINE, flee: 3, fleeX: 600, smoke: true, v: 3, w: 'fled' }]],
  94: [[DHarbour, { k: 'gold', fort: false, line: 0, calicut: true, v: 1, w: 'calicut', tags: [{ text: 'BACK TO CALICUT', x: 0.6, y: 0.2, w: 'calicut' }] }]],
  95: [[DHarbour, { k: 'dusk', line: 1, ls: 0.55, lx: -200, sink: 0, smoke: true, v: 0, w: 'sank' }]],
  // 16. the reckoning
  96: [[DHarbour, { k: 'dusk', ...LINE, ptflags: true, v: 2, w: 'victory', stamp: { text: 'PORTUGUESE VICTORY', w: 'complete', y: 0.24 } }]],
  97: [[Card, { v: 1, glow: '#C8102E', big: { count: [0, 32], sub: 'Portuguese dead (sources)', w: 'portuguese', y: 0.38 } }]],
  98: [[Card, { v: 3, glow: '#2F6B55', big: { text: '1,700+', sub: 'Mamluks and Gujaratis', w: 'seventeen', y: 0.38 } }]],
  99: [[DHarbour, { k: 'dusk', fort: true, empty: true, planks: true, v: 0, w: 'sunk' }]],
  100: [[DHarbour, { k: 'night', fort: true, line: 0, flee: 1, fleeKind: 'mm', fleeX: 900, v: 1, w: 'escaped', big: { count: [0, 22], sub: 'men with him', w: 'twentytwo', y: 0.08 } }]],
  101: [[Card, { v: 2, swords: true, w: 'cruel', stamp: { text: 'REVENGE', w: 'revenge', y: 0.24 } }]],
  // 17. the deal of Diu
  102: [[DHarbour, { k: 'morning', fort: true, line: 0, pships: [[900, 0.4, 'moor']], shore: true, who: [['ayyaz', 'walk', -1100, 250, 0.9], ['gj2', 'walk', -1300, 250, 0.9]], maxWalk: 600, v: 0, w: 'malik' }]],
  103: [[Harbour, { place: 'surat', k: 'morning', who: [['ps4', 'walk', -900], ['ps5', 'walk', -700], ['ayyaz', 'nod', 600]], maxWalk: 700, v: 1, w: 'returned', stamp: { text: 'RETURNED', w: 'safe', y: 0.24 } }]],
  104: [[DProp, { kind: 'gold', w: 'paid', v: 2, big: { text: '300,000', sub: 'gold coins', w: 'three', y: 0.08 } }]],
  105: [[DProp, { kind: 'treaty', w: 'signed', v: 0, tags: [{ text: 'TRADE AGREEMENT', x: 0.5, y: 0.18, w: 'trade' }] }]],
  106: [[DProp, { kind: 'plan', w: 'delaying', v: 3, stamp: { text: 'NOT YET', w: 'fort', y: 0.24 } }]],
  107: [[Room, { kind: 'mughal', night: true, who: [['ayyazO', 'sit', 0, 120, 1.05]], v: 1, w: 'rich', big: { text: '1522', w: 'thirteen', x: 0.75, y: 0.1 } }]],
  // 18. a sea without its people
  108: [[ISea, { k: 'noon', galleons: [-600, 0, 600], gs: 0.42, sail: true, v: 0, w: 'fleet' }]],
  109: [[IMap, { ...OCEAN, mx: 1500, my: 0, zoom: 1700, pins: ['goa', 'malacca'], v: 2, w: '1510', tags: [{ text: 'GOA 1510', x: 0.35, y: 0.2, w: 'goa' }, { text: 'MALACCA 1511', x: 0.7, y: 0.28, w: 'malacca' }] }]],
  110: [[IMap, { mx: 1150, my: -280, zoom: 700, pins: ['hormuz'], v: 1, w: 'hormuz', big: { text: 'HORMUZ 1515', sub: 'the gate of the Gulf', w: 'gate', y: 0.08 } }]],
  111: [[IMap, { ...OCEAN, mx: 700, my: 50, zoom: 3000, routes: { capespice: 'draw', redspice: 1 }, pins: ['lisbon', 'cairo'], left: ['lisbon'], v: 0, w: 'africa' }]],
  112: [[Room, { kind: 'office', who: [['mm1', 'worried', 0]], v: 2, w: 'treasury' }]],
  113: [[Room, { kind: 'mughal', who: [['mm2', 'scared', -400], ['mm3', 'watch', 300]], v: 3, w: 'ottomans', big: { text: '1517', sub: 'Ottomans in Cairo', w: 'cairo', y: 0.08 } }]],
  // 19. the end of the men
  114: [[Harbour, { place: 'surat', k: 'gold', ships: [['ganj', 300, 0.45, 'leave']], who: [['almeida', 'walk', -700], ['albuq', 'nod', 500]], maxWalk: 500, v: 0, w: 'handed' }]],
  115: [[ISea, { k: 'gold', coast: 'cape', galleons: [400], gs: 0.5, v: 1, w: 'cape', big: { text: 'THE CAPE', sub: 'of Good Hope', w: 'cape', y: 0.08 } }]],
  116: [[ISea, { k: 'dusk', coast: 'cape', galleons: [900], gs: 0.3, v: 2, w: 'killed' }]],
  117: [[Harbour, { place: 'mocha', k: 'noon', ships: [['ganj', 900, 0.3, 'arrive']], who: [['husayn', 'guard', -500], ['mm9', 'guard', -200], ['mm10', 'point', 200]], v: 3, w: 'jeddah', big: { text: 'JEDDAH 1517', w: '1517', y: 0.08 } }]],
  118: [[Card, { q: true, v: 0, w: 'differ', stamp: { text: 'ACCOUNTS DIFFER', w: 'differ', y: 0.24 } }]],
  119: [[Room, { kind: 'mughal', night: true, who: [['ayyazO', 'sit', 0, 120, 1.05]], v: 2, w: 'peace' }]],
  // 20. the close
  120: [[DHarbour, { k: 'dawn', fort: true, empty: true, planks: true, v: 0, w: 'bigger' }]],
  121: [[ISea, { k: 'morning', dhows: [-800, -100, 500], ds: 0.42, v: 1, w: 'freely' }]],
  122: [[DProp, { kind: 'scale', left: 'MORE SHIPS', w: 'numbers', v: 2 }]],
  123: [[DHarbour, { k: 'gold', fort: false, line: 0, pships: [[300, 0.55, 'moor']], fire: true, v: 3, w: 'guns' }], [DHarbour, { at: 'allies', k: 'gold', fort: false, line: 3, ls: 0.36, lx: -800, lgap: 900, v: 0 }]],
  124: [[Port, { place: 'muscat', k: 'gold', ship: 'moored', v: 1, w: 'oman', big: { text: '1650', sub: 'Muscat', w: 'muscat', y: 0.08 } }]],
  125: [[Room, { kind: 'cabin', who: [['almeida', 'grieve', 0, 120, 1.05]], v: 2, w: 'father' }], [ITitle, { at: 'body', ar: 'معركة ديو', en: 'THE BATTLE OF DIU · 1509' }]],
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
