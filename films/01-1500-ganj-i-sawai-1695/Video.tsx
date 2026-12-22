// Ganj-i-Sawai 1695: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. This film's templates are in gsshots.tsx (Chase, GDeck, Harbour, Room, GMap, Obj, GTitle)
// and its sets and cast in gskit.tsx; Card comes from the Al Wajbah / Al-Sultanah kit (shots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import { Chase, GDeck, GMap, GTitle, Harbour, Obj, Room } from './gsshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: the pirate is already gaining on the great ship at frame 0)
  1: [[Chase, { k: 'gold', ganj: 400, gsail: true, fancy: -1300, fs: 0.62, gs: 0.85, v: 0, cw: 2800, heads: 12 }], [GDeck, { at: 'thousand', k: 'gold', crowd: 8, guards: 2, v: 2, sails: true }]],
  2: [[Chase, { k: 'gold', ganj: 200, gsail: true, fancy: -900, fs: 0.6, v: 1, cw: 2600, big: { text: 'ARABIAN SEA', sub: 'late summer 1695', w: 'arabian', x: 0.5, y: 0.08 } }]],
  3: [[Chase, { k: 'gold', ganj: 0, gsail: true, fancy: false, gs: 1, v: 2, cw: 2300, name: { name: 'GANJ-I-SAWAI', sub: "the emperor's greatest ship", w: 'ganjisawai' } }], [Room, { at: 'aurangzeb', kind: 'mughal', who: [['aurangzeb', 'sit', 0, 60, 0.95], ['mg1', 'guard', 600], ['mg2', 'guard', -600]], v: 0 }]],
  4: [[GDeck, { hold: true, open: true, w: 'gold', who: [['mg3', 'guard', -900]], v: 1 }], [Obj, { at: 'six', kind: 'coins', v: 0, big: { count: [0, 600000], suffix: ' £', sub: "as India's rulers valued it", w: 'six', y: 0.12 } }]],
  5: [[Chase, { k: 'gold', ganj: false, fancy: -300, fs: 0.95, v: 1, cw: 2300, fcrew: 5 }], [GDeck, { pdeck: true, at: 'henry', k: 'gold', who: [['every', 'glass', 0, 120, 1.05], ['pi1', 'nod', -600], ['pi2', 'listen', 650]], v: 0, name: { name: 'HENRY EVERY', sub: 'English pirate', w: 'every' } }]],
  6: [[GMap, { focus: 'india', zoom: 1000, empire: 1, pins: ['surat', 'bombay'], left: ['surat'], below: ['bombay'], w: 'india', v: 2 }], [Room, { at: 'english', kind: 'factory', who: [['ck0', 'scared', -300], ['ck1', 'watch', 300]], v: 1 }]],
  7: [[Chase, { k: 'gold', ganj: 500, gsail: true, fancy: 100, close: true, w: 'story', fs: 0.6, gs: 0.8, v: 0, cw: 2600 }], [GTitle, { at: 'richest' }]],
  // 2. the Gate of Mecca
  8: [[Harbour, { place: 'surat', k: 'morning', ships: [['ganj', 900, 0.55, 'moor'], ['dhow', -800, 0.35]], crowd: 6, cargo: true, v: 0, w: 'surat', name: { name: 'SURAT', sub: 'western India', w: 'surat' } }]],
  9: [[Harbour, { place: 'surat', k: 'morning', ships: [['ganj', 600, 0.6, 'leave'], ['fateh', -900, 0.45, 'moor']], crowd: 7, v: 2, w: 'gate', stamp: { text: 'GATE OF MECCA', w: 'gate', y: 0.22 } }], [Harbour, { at: 'pilgrim', place: 'surat', k: 'morning', who: [['pm1', 'walk', -900], ['pw2', 'walk', -700], ['pk3', 'walk', -560], ['pm4', 'wave', 600]], ships: [['ganj', 700, 0.55, 'moor']], v: 1 }]],
  10: [[GMap, { focus: 'arabia', zoom: 1050, routes: { hajj: 'draw' }, pins: ['surat', 'mocha', 'jeddah'], left: ['surat'], below: ['mocha'], w: 'crossed', v: 1 }], [Harbour, { at: 'mocha', place: 'mocha', k: 'noon', ships: [['ganj', 800, 0.5, 'moor'], ['dhow', -700]], crowd: 5, cargo: true, v: 0, name: { name: 'MOCHA', sub: 'Yemen', w: 'mocha' } }]],
  11: [[Harbour, { place: 'mocha', k: 'gold', ships: [['ganj', 700, 0.55, 'moor']], who: [['pm5', 'carry', -1100], ['pm6', 'carry', -900], ['pw4', 'walk', -1300]], dirX: 1, maxWalk: 900, v: 2, w: 'back' }], [Obj, { at: 'gold', kind: 'goods', items: ['gold', 'silver', 'trade'], v: 1 }]],
  12: [[Harbour, { place: 'mocha', k: 'noon', cargo: true, who: [['pm7', 'talk', -300], ['ghaffar', 'count', 300], ['pm8', 'listen', -700]], v: 3, w: 'market', tags: [{ text: 'INDIAN CLOTH', x: 0.25, y: 0.3, w: 'cloth' }] }]],
  13: [[GMap, { focus: 'arabia', zoom: 1100, routes: { hajj: 1, home: 'draw' }, pins: ['surat', 'mocha', 'jeddah'], left: ['surat'], below: ['mocha'], ship: ['home', 'go'], v: 3, w: 'lifeline' }]],
  // 3. the exceeding treasure
  14: [[Chase, { k: 'morning', ganj: -200, gsail: true, fancy: false, gs: 1.05, v: 1, cw: 2400, gulls: true, w: 'biggest' }]],
  15: [[Chase, { k: 'morning', ganj: 0, gsail: true, fancy: false, gs: 1.3, cy: -560, cw: 1900, v: 0, w: 'treasure', stamp: { text: '"EXCEEDING TREASURE"', w: 'exceeds', y: 0.2, rot: -5 } }]],
  16: [[Chase, { k: 'morning', ganj: 300, gsail: true, fancy: false, gs: 0.9, v: 2, cw: 2500, w: 'ghanjah' }], [Room, { at: 'emperor', kind: 'mughal', who: [['aurangzeb', 'sit', 0, 60, 0.95], ['official', 'listen', 550]], v: 3 }]],
  17: [[Obj, { kind: 'ports', w: 'guns', v: 0, big: { count: [0, 62], sub: 'guns, in some accounts', w: 'sixtytwo', x: 0.5, y: 0.08 } }]],
  18: [[GDeck, { k: 'morning', guards: 6, gx: -1300, v: 1, w: 'guards', big: { count: [0, 400], sub: 'armed guards', w: 'four', x: 0.25, y: 0.1 } }], [GDeck, { at: 'passengers', k: 'morning', crowd: 9, v: 2, big: { text: '~600', sub: 'passengers', w: 'six', x: 0.75, y: 0.1 } }]],
  19: [[GDeck, { k: 'morning', crowd: 4, crowdX: -1500, who: [['pw5', 'talk', 300], ['pk6', 'wave', 520, 120, 0.9], ['pm9', 'nod', 800]], v: 3, w: 'pilgrims' }]],
  20: [[Card, { q: true, v: 1 }], [Chase, { at: 'attack', k: 'gold', ganj: 300, gsail: true, fancy: false, gs: 0.75, v: 3, cw: 3000 }]],
  // 4. the emperor
  21: [[Room, { kind: 'mughal', who: [['aurangzeb', 'sit', 0, 60, 0.95], ['mg1', 'guard', 650], ['mg2', 'guard', -650], ['official', 'nod', -380]], v: 0, w: 'aurangzeb', name: { name: 'AURANGZEB', sub: 'sixth Mughal emperor', w: 'aurangzeb' } }]],
  22: [[GMap, { focus: 'india', zoom: 1100, empire: 'cue', pins: ['delhi', 'agra', 'surat'], left: ['surat'], below: ['agra'], v: 1, w: 'empire', stamp: { text: 'WIDEST EXTENT', w: 'widest', y: 0.2 } }]],
  23: [[Room, { kind: 'factory', who: [['ck0', 'nod', -400], ['ck1', 'listen', 0], ['official', 'proud', 500]], v: 1, w: 'traders', stamp: { text: 'BY HIS LEAVE', w: 'leave', y: 0.22 } }]],
  24: [[GMap, { focus: 'gujarat', zoom: 600, pins: ['surat', 'bombay', 'ahmedabad'], left: ['surat'], below: ['bombay'], v: 2, w: 'english', tags: [{ text: 'EAST INDIA COMPANY', x: 0.3, y: 0.2, w: 'company' }] }], [Room, { at: 'warehouses', kind: 'factory', papers: true, who: [['ck2', 'write', -300], ['ck0', 'talk', 300]], v: 3 }]],
  25: [[Harbour, { place: 'surat', k: 'noon', cargo: true, who: [['ck1', 'count', -300], ['pm2', 'carry', -1100], ['official', 'proud', 500]], dirX: 1, maxWalk: 600, v: 0, w: 'cotton' }], [Obj, { at: 'duties', kind: 'farman', v: 2 }]],
  26: [[Room, { kind: 'mughal', who: [['aurangzeb', 'angry', 0, 60, 0.95], ['ck0', 'scared', 600, 170, 0.85]], v: 3, w: 'angry' }]],
  // 5. a sailor from Devon
  27: [[GMap, { focus: 'europe', zoom: 900, pins: ['plymouth'], v: 0, w: 'england' }], [Harbour, { at: 'born', place: 'plymouth', k: 'morning', ships: [['sloop', 700, 0.5, 'moor']], who: [['everyY', 'walk', -900]], v: 1, name: { name: 'HENRY EVERY', sub: 'born near Plymouth', w: 'henry' } }]],
  28: [[Chase, { k: 'morning', ganj: false, fancy: false, sloops: [-600, 400], sls: 0.6, v: 2, w: 'youth' }], [Room, { at: 'officer', kind: 'cabin', who: [['everyY', 'read', 0]], v: 0 }]],
  29: [[Harbour, { place: 'corunna', k: 'morning', ships: [['fancy', 500, 0.7, 'moor']], who: [['everyY', 'walk', -900]], v: 0, w: 'charles', big: { text: 'CHARLES II', sub: '1694', w: 'charles', x: 0.6, y: 0.08 } }]],
  30: [[GMap, { focus: 'spainc', zoom: 1800, routes: { spain: 1 }, pins: ['corunna'], v: 1, w: 'spain', tags: [{ text: 'KING OF SPAIN', x: 0.65, y: 0.22, w: 'king' }, { text: 'CARIBBEAN', x: 0.2, y: 0.5, w: 'caribbean' }] }]],
  31: [[Harbour, { place: 'corunna', k: 'morning', rain: true, ships: [['fancy', 300, 0.7, 'moor']], v: 2, w: 'months', name: { name: 'CORUNNA', sub: 'Spain', w: 'corunna' } }], [Obj, { at: 'wages', kind: 'purse', v: 1, stamp: { text: 'NO WAGES', w: 'wages', y: 0.22 } }]],
  32: [[Room, { kind: 'tavern', who: [['pi1', 'angry', -500], ['pi2', 'listen', -100], ['pi3', 'angry', 300], ['pi4', 'listen', 650]], v: 3, w: 'hungry' }]],
  // 6. the mutiny
  33: [[Room, { kind: 'cabin', night: true, who: [['gibson', 'drunk', 0]], v: 0, w: 'drunk', big: { text: 'MAY 1694', w: 'may', x: 0.66, y: 0.08 } }], [Room, { at: 'move', kind: 'tavern', who: [['everyY', 'whisper', -200], ['pi5', 'listen', 250], ['pi6', 'nod', 600]], v: 2 }]],
  34: [[Harbour, { place: 'corunna', k: 'night', ships: [['fancy', 300, 0.75, 'moor']], who: [['pi1', 'run', -1100], ['pi2', 'run', -1300], ['pi3', 'run', -1500], ['everyY', 'point', 800]], dirX: 1, maxWalk: 900, v: 1, w: 'hundred', big: { count: [0, 100], sub: 'sailors', w: 'hundred', x: 0.75, y: 0.1 } }]],
  35: [[Harbour, { place: 'corunna', k: 'night', ships: [['fancy', 0, 0.7, 'leave']], v: 0, w: 'harbour' }], [Room, { at: 'elected', kind: 'cabin', night: true, who: [['everyY', 'proud', 0], ['pi1', 'cheer', -500], ['pi2', 'cheer', 500], ['pi3', 'raise', -850]], v: 2 }]],
  36: [[Chase, { k: 'dawn', ganj: false, fancy: 0, fs: 0.95, v: 0, cw: 2000, w: 'fancy', name: { name: 'FANCY', sub: 'her new name', w: 'fancy' } }]],
  37: [[Chase, { k: 'morning', ganj: false, fancy: -400, fs: 0.8, fire: true, w: 'guns', v: 2, cw: 2300, big: { count: [0, 46], sub: 'guns', w: 'fortysix', x: 0.75, y: 0.08 } }]],
  38: [[GDeck, { pdeck: true, k: 'morning', who: [['every', 'proud', 0], ['pi1', 'cheer', -600], ['pi2', 'cheer', 600], ['pi4', 'raise', -950]], v: 1, w: 'pirate', stamp: { text: 'PIRATE SHIP', w: 'pirate', y: 0.22 } }]],
  // 7. the road east
  39: [[GMap, { focus: 'africa', zoom: 2700, routes: { every: 'draw' }, ship: ['every', 'go'], pins: ['corunna'], v: 0, w: 'south' }]],
  40: [[Chase, { k: 'noon', coast: 'capeverde', ganj: false, fancy: -700, sloops: [200, 700, 1200], sls: 0.45, fs: 0.65, v: 1, w: 'three', tags: [{ text: 'CAPE VERDE', x: 0.7, y: 0.25, w: 'cape' }] }]],
  41: [[Chase, { k: 'storm', storm: true, coast: 'cape', ganj: false, fancy: 0, fs: 0.75, v: 2, w: 'cape' }], [Harbour, { at: 'madagascar', place: 'reunion', k: 'gold', ships: [['fancy', 600, 0.6, 'moor'], ['sloop', -900, 0.4, 'moor']], who: [['pi1', 'walk', -900], ['pi2', 'cheer', 300]], v: 1, name: { name: 'MADAGASCAR', sub: "the pirates' refuge", w: 'madagascar' } }]],
  42: [[Harbour, { place: 'johanna', k: 'morning', post: true, postX: 300, ships: [['fancy', 1200, 0.5, 'moor']], who: [['every', 'point', -300]], v: 0, w: 'letter', name: { name: 'JOHANNA', sub: 'Comoros', w: 'comoros' } }]],
  43: [[Obj, { kind: 'letter', w: 'never', v: 1 }]],
  44: [[Obj, { kind: 'letter', w: 'lie', v: 3, stamp: { text: 'A LIE', w: 'lie', y: 0.3 } }], [GMap, { at: 'prey', focus: 'eastaf', zoom: 1300, routes: { every: 1 }, pins: ['mandeb'], ship: ['every', 1], v: 2 }]],
  // 8. the trap at Bab el-Mandeb
  45: [[GMap, { focus: 'mandeb', zoom: 800, pins: ['mandeb', 'mocha'], below: ['mandeb'], v: 0, w: 'fancy', big: { text: 'AUGUST 1695', w: 'august', x: 0.5, y: 0.08 } }]],
  46: [[Chase, { k: 'noon', coast: 'mandeb', ganj: false, fancy: -200, fs: 0.6, v: 1, cw: 2800, w: 'gate', stamp: { text: 'NARROW GATE', w: 'narrow', x: 0.6, y: 0.2 } }]],
  47: [[GMap, { focus: 'arabia', zoom: 1050, routes: { home: 'draw' }, pins: ['mocha', 'mandeb', 'surat'], left: ['surat'], below: ['mandeb'], v: 2, w: 'every' }]],
  48: [[Chase, { k: 'gold', coast: 'mandeb', ganj: false, fancy: -700, fsail: false, sloops: [-100, 400, 900, 1400], sls: 0.42, fs: 0.6, v: 0, cw: 3000, w: 'five', big: { count: [0, 5], sub: 'more pirate ships', w: 'five', x: 0.75, y: 0.1 } }]],
  49: [[Room, { kind: 'cabin', who: [['tew', 'talk', 300], ['every', 'listen', -300]], v: 1, w: 'tew', name: { name: 'THOMAS TEW', sub: 'pirate captain', w: 'tew' } }]],
  50: [[Chase, { k: 'gold', coast: 'mandeb', ganj: false, fancy: -900, fsail: false, sloops: [-300, 200, 700, 1200, 1700], sls: 0.42, fs: 0.62, v: 2, cw: 3200, w: 'six', big: { text: '6 SHIPS · 440+ MEN', w: 'four', x: 0.5, y: 0.08 } }]],
  51: [[Room, { kind: 'cabin', who: [['every', 'proud', 0], ['tew', 'nod', -500], ['pi3', 'raise', 500], ['pi4', 'raise', -850]], v: 0, w: 'chose', stamp: { text: 'ADMIRAL', w: 'lead', y: 0.22 } }]],
  52: [[GDeck, { pdeck: true, k: 'dusk', who: [['every', 'glass', 200, 120, 1.05], ['pi5', 'watch', -400], ['pi6', 'listen', 650]], v: 3, w: 'waiting' }]],
  // 9. the fleet passes at night
  53: [[Chase, { k: 'night', coast: 'mandeb', ganj: false, fancy: false, convoy: 7, sloops: [1500], sls: 0.4, fsail: false, v: 1, cw: 3000, w: 'night', big: { count: [0, 25], sub: 'ships', w: 'twentyfive', x: 0.75, y: 0.1 } }]],
  54: [[Chase, { k: 'morning', coast: 'mandeb', ganj: false, fancy: -300, fsail: false, fs: 0.65, v: 0, w: 'learned' }], [GDeck, { pdeck: true, at: 'days', k: 'morning', who: [['every', 'angry', 0], ['pi1', 'shock', -500], ['pi2', 'watch', 550]], v: 2 }]],
  55: [[Chase, { k: 'noon', ganj: false, fancy: -600, fs: 0.75, sloops: [-1300, -1700], sls: 0.45, v: 1, cw: 2600, w: 'raced' }], [GMap, { at: 'wind', focus: 'arabia', zoom: 1100, routes: { chase: 'draw' }, pins: ['mandeb', 'surat'], left: ['surat'], below: ['mandeb'], v: 0 }]],
  56: [[Chase, { k: 'noon', ganj: false, fancy: -200, fs: 0.65, burn: 900, boats: true, boatX: 400, v: 2, cw: 2800, w: 'burned' }]],
  57: [[Chase, { k: 'noon', ganj: false, fancy: 0, fs: 0.75, sloops: [-700, -1100], sls: 0.42, v: 3, w: 'front' }]],
  58: [[Chase, { k: 'gold', ganj: 1500, gsail: true, gs: 0.35, fancy: -500, fs: 0.75, sloops: [-1000], sls: 0.42, v: 0, cw: 3200, w: 'race' }]],
  // 10. the Fateh Muhammed
  59: [[Chase, { k: 'morning', ganj: false, fateh: 400, ts: 0.65, fancy: -1000, fs: 0.65, v: 1, w: 'fateh', name: { name: 'FATEH MUHAMMED', sub: "escort to the emperor's ship", w: 'fateh' } }]],
  60: [[Room, { kind: 'office', who: [['ghaffar', 'count', 0], ['pm3', 'listen', 500]], chest: 'open', chestX: -600, v: 0, w: 'ghaffar', name: { name: 'ABDUL GHAFFAR', sub: 'merchant of Surat', w: 'abdul' } }]],
  61: [[Chase, { k: 'morning', ganj: false, fateh: 500, ts: 0.6, sloops: [-200], sls: 0.55, smoke: true, v: 2, w: 'attacked', tags: [{ text: 'SOME ACCOUNTS', x: 0.25, y: 0.2, w: 'accounts' }] }], [Card, { at: 'tew', v: 2, big: { text: 'THOMAS TEW', sub: 'killed in the fight', w: 'killed', y: 0.4 } }]],
  62: [[Chase, { k: 'morning', ganj: false, fateh: 400, ts: 0.65, strike: true, fancy: -700, fs: 0.65, fsail: false, fire: true, v: 0, w: 'guns' }]],
  63: [[GDeck, { hold: true, open: true, who: [['pi1', 'pry', -500], ['pi2', 'carry', -100]], v: 1, w: 'looted' }], [Obj, { at: 'thousands', kind: 'chest', v: 2, big: { text: '£ 10,000s', sub: 'tens of thousands of pounds', w: 'thousands', y: 0.1 } }]],
  64: [[GDeck, { pdeck: true, k: 'noon', who: [['every', 'glass', 0, 120, 1.05], ['pi3', 'point', 600]], v: 3, w: 'bigger' }]],
  // 11. the chase
  65: [[Chase, { k: 'gold', ganj: -100, gs: 0.3, gsail: true, fancy: false, scope: true, cx: 0, v: 0, w: 'sails', big: { text: '7 SEPT 1695', w: 'seventh', x: 0.5, y: 0.08 } }]],
  66: [[GDeck, { k: 'gold', coast: true, crowd: 7, v: 1, w: 'nearing' }]],
  67: [[GDeck, { k: 'gold', who: [['ibrahim', 'stand', 200, 120, 1.05], ['mg1', 'guard', -400], ['mg2', 'guard', 700]], v: 0, w: 'captain', name: { name: 'MUHAMMAD IBRAHIM', sub: 'captain of the Ganj-i-Sawai', w: 'muhammad' } }]],
  68: [[GDeck, { k: 'gold', sails: true, who: [['ibrahim', 'glass', 0, 120, 1.05], ['mg3', 'watch', 600]], v: 2, w: 'closing' }], [Chase, { at: 'knew', k: 'gold', ganj: false, fancy: 0, fs: 0.6, sloops: [-700], sls: 0.4, scope: true, v: 0 }]],
  69: [[GDeck, { k: 'gold', guards: 7, gx: -1400, gun: true, gunX: 900, who: [['ibrahim', 'order', 400]], v: 1, w: 'ordered' }]],
  70: [[Chase, { k: 'gold', ganj: 500, gs: 0.95, fancy: -1100, fs: 0.6, v: 3, cw: 3000, w: 'confident', tags: [{ text: 'BIGGER', x: 0.7, y: 0.2, w: 'bigger' }, { text: 'MORE GUNS', x: 0.7, y: 0.3, w: 'guns' }, { text: 'MORE MEN', x: 0.7, y: 0.4, w: 'men' }] }]],
  // 12. the gun that burst
  71: [[Chase, { k: 'gold', ganj: 600, gs: 0.8, fancy: -600, fs: 0.7, fsail: false, fire: true, v: 0, cw: 2800, w: 'broadside' }]],
  72: [[Chase, { k: 'gold', ganj: 200, gs: 1, fancy: false, mast: 'fall', w: 'mainmast', v: 2, cw: 2300, smoke: true }]],
  73: [[GDeck, { k: 'gold', gun: true, gunX: 500, burst: true, crowd: 4, crowdX: -1500, mast: 'down', v: 1, w: 'exploded' }]],
  74: [[GDeck, { k: 'gold', smoke: true, mast: 'down', who: [['pm1', 'flee', 300], ['pw2', 'flee', 600], ['mg4', 'scared', -400], ['pk3', 'scared', -800, 120, 0.9]], v: 3, w: 'smoke' }]],
  75: [[Chase, { k: 'gold', ganj: 300, gs: 0.9, fancy: false, mast: 'down', smoke: true, v: 0, cw: 2500, w: 'cannot', stamp: { text: 'NO MAST', w: 'mainmast', y: 0.22 } }]],
  76: [[Chase, { k: 'gold', ganj: 400, gs: 0.8, mast: 'down', fancy: -1200, fs: 0.7, close: true, board: true, w: 'touched', v: 1, cw: 2600 }]],
  // 13. boarding
  77: [[GDeck, { k: 'gold', mast: 'down', fancyBy: true, board: true, boardN: 6, w: 'leapt', crowd: 3, crowdX: 600, v: 0 }]],
  78: [[GDeck, { k: 'gold', mast: 'down', melee: true, v: 2, w: 'fighting', big: { text: '2-3 HOURS', w: 'hours', x: 0.75, y: 0.08 } }]],
  79: [[Room, { kind: 'study', who: [['khafi', 'write', 0]], v: 0, w: 'khafi', name: { name: 'KHAFI KHAN', sub: 'Mughal historian', w: 'khafi' } }], [GDeck, { at: 'below', k: 'gold', mast: 'down', smoke: true, who: [['ibrahim', 'walk', 400]], dirX: 1, maxWalk: 500, v: 1 }]],
  80: [[GDeck, { k: 'dusk', mast: 'down', who: [['ibrahim', 'tell', 0, 120, 1.05], ['mg2', 'listen', -500], ['mg3', 'nod', 550]], v: 3, w: 'fought' }]],
  81: [[Card, { v: 1, big: { text: '2 ACCOUNTS', sub: 'one ending', w: 'accounts', y: 0.38 } }]],
  82: [[GDeck, { k: 'dusk', mast: 'down', flag: 'down', who: [['pi1', 'cheer', -600], ['pi2', 'raise', -900], ['mg1', 'grieve', 500]], v: 0, w: 'surrendered' }], [Chase, { at: 'fewer', k: 'dusk', ganj: 400, gs: 0.85, mast: 'down', gflag: 'low', fancy: -380, fs: 0.65, fsail: false, v: 2, cw: 2600 }]],
  // 14. days of darkness (nothing shown; only the living and what was left)
  83: [[Chase, { k: 'night', ganj: 300, gs: 0.85, mast: 'down', gflag: 'low', fancy: -480, fs: 0.65, fsail: false, red: true, v: 0, cw: 2600, w: 'cruelest' }]],
  84: [[GDeck, { hold: true, open: true, red: true, who: [['pi1', 'pry', -500], ['pi3', 'pry', 0], ['pi4', 'carry', 500]], v: 1, w: 'days' }]],
  85: [[GDeck, { k: 'night', mast: 'down', left: true, leftX: 0, lamp: true, red: true, who: [['pw1', 'grieve', -700], ['pm2', 'grieve', 600], ['pk4', 'scared', 900, 120, 0.85]], v: 0, w: 'passengers' }]],
  86: [[Obj, { kind: 'letters', items: ['khafi', 'bombay'], v: 2, w: 'khafi' }]],
  87: [[GDeck, { k: 'night', mast: 'down', left: true, leftX: 300, lamp: true, lampX: 600, who: [['pw3', 'grieve', -500], ['pm6', 'grieve', -150]], v: 3, w: 'describe' }]],
  88: [[Chase, { k: 'dawn', ganj: 0, gs: 0.85, gsail: true, mast: 'down', gflag: 'low', heads: 4, fancy: false, v: 1, cw: 2800, w: 'broken' }]],
  // 15. the treasure
  89: [[Obj, { kind: 'chest', w: 'treasure', v: 0 }]],
  90: [[Obj, { kind: 'count2', w: 'company', v: 1, tags: [{ text: 'COMPANY: £325,000', x: 0.27, y: 0.22, w: 'company' }, { text: 'MUGHAL: £600,000', x: 0.72, y: 0.22, w: 'mughal' }] }]],
  91: [[Obj, { kind: 'coins', v: 2, w: 'pieces', big: { count: [0, 500000], sub: 'gold and silver pieces', w: 'five', y: 0.1 } }], [Obj, { at: 'jewels', kind: 'jewels', v: 0 }]],
  92: [[Harbour, { place: 'reunion', k: 'gold', ships: [['fancy', 1000, 0.55, 'moor']], who: [['pi1', 'count', -700], ['pi2', 'cheer', -300], ['every', 'proud', 100], ['pi3', 'count', 500]], v: 1, w: 'reunion', name: { name: 'REUNION', sub: 'Indian Ocean', w: 'reunion' } }], [Obj, { at: 'thousand', kind: 'chest', v: 3, big: { text: '£1,000 EACH', w: 'thousand', y: 0.1 } }]],
  93: [[Obj, { kind: 'purse', items: ['ordinary', 'life'], v: 0, w: 'sailor' }]],
  94: [[Obj, { kind: 'coins', v: 3, w: 'richest', seed: 9, stamp: { text: 'RICHEST PRIZE', w: 'richest', y: 0.24 } }]],
  // 16. the anger of Surat
  95: [[Harbour, { place: 'surat', k: 'dusk', ships: [['ganj', 500, 0.6, 'tow']], crowd: 6, v: 0, w: 'surat' }]],
  96: [[Harbour, { place: 'surat', k: 'dusk', crowd: 9, ckind: 'angry', v: 2, w: 'anger' }]],
  97: [[Room, { kind: 'factory', who: [['ck0', 'scared', -300], ['ck1', 'watch', 200]], v: 1, w: 'english' }], [Harbour, { at: 'difference', place: 'surat', k: 'dusk', crowd: 7, ckind: 'angry', crowdX: -1300, v: 3 }]],
  98: [[Room, { kind: 'factory', who: [['itimad', 'order', -600], ['mg1', 'guard', -250], ['ck0', 'walk', 300], ['ck1', 'walk', 600]], dirX: 1, v: 0, w: 'governor' }], [Room, { at: 'protect', kind: 'factory', who: [['mg2', 'guard', -500], ['ck1', 'grieve', 0], ['ck2', 'listen', 400]], v: 2 }]],
  99: [[Room, { kind: 'mughal', who: [['aurangzeb', 'angry', 0, 60, 0.95], ['official', 'nod', 550]], v: 1, w: 'aurangzeb' }], [GMap, { at: 'warehouses', focus: 'gujarat', zoom: 600, dim: ['surat', 'bombay', 'ahmedabad'], left: ['surat'], below: ['bombay'], v: 2 }]],
  100: [[Obj, { kind: 'thread', w: 'thread', v: 0, tags: [{ text: 'THE COMPANY', x: 0.18, y: 0.62, w: 'company' }, { text: 'INDIA', x: 0.85, y: 0.62, w: 'india' }], stamp: { text: 'BY A THREAD', w: 'hung', x: 0.5, y: 0.3 } }]],
  // 17. the first worldwide manhunt
  101: [[Room, { kind: 'mughal', gift: true, who: [['gayer', 'talk', -400, 170, 0.95], ['official', 'nod', 400]], v: 1, w: 'compensation' }]],
  102: [[Room, { kind: 'hall', who: [['crier', 'tell', 0], ['ny1', 'listen', -600], ['ny2', 'watch', 600]], v: 0, w: 'london', tags: [{ text: 'ENEMIES OF ALL MANKIND', x: 0.5, y: 0.2, w: 'enemies' }] }]],
  103: [[Obj, { kind: 'poster', up: 'doubled', v: 2, w: 'five' }]],
  104: [[GMap, { focus: 'world', zoom: 5600, pins: ['london', 'nassau', 'bombay', 'surat'], left: ['nassau'], below: ['bombay'], v: 1, w: 'ports' }]],
  105: [[Obj, { kind: 'poster', up: 'first', v: 0, w: 'manhunt', stamp: { text: 'GLOBAL MANHUNT', w: 'worldwide', x: 0.5, y: 0.2 } }]],
  106: [[GMap, { focus: 'west', zoom: 3000, routes: { west: 'draw' }, ship: ['west', 'go'], pins: ['reunion'], v: 2, w: 'sailed' }]],
  // 18. the governor of Nassau
  107: [[Harbour, { place: 'nassau', k: 'noon', ships: [['fancy', 700, 0.6, 'arrive']], v: 0, w: 'bahamas', big: { text: 'MARCH 1696', w: 'march', x: 0.5, y: 0.08 }, name: { name: 'BAHAMAS', sub: 'Caribbean', w: 'bahamas' } }]],
  108: [[Room, { kind: 'cabin', who: [['every', 'write', 0]], papers: true, v: 1, w: 'letter' }], [Room, { at: 'nicholas', kind: 'nassau', who: [['trott', 'read', 0]], v: 0, name: { name: 'NICHOLAS TROTT', sub: 'governor of Nassau', w: 'trott' }, tags: [{ text: 'SIGNED: HENRY BRIDGEMAN', x: 0.5, y: 0.2, w: 'bridgeman' }] }]],
  109: [[Obj, { kind: 'gift', items: ['eight', 'ivory', 'gunpowder'], v: 2, w: 'gift', big: { text: '£860', w: 'eight', x: 0.5, y: 0.08 } }]],
  110: [[Room, { kind: 'nassau', gift: true, who: [['trott', 'count', -300]], v: 3, w: 'three', big: { text: '3 × HIS PAY', sub: 'for a whole year', w: 'three', y: 0.1 } }]],
  111: [[Harbour, { place: 'nassau', k: 'noon', ships: [['fancy', 900, 0.55, 'moor']], who: [['pi1', 'walk', 900], ['pi2', 'walk', 1100], ['pi3', 'walk', 1300], ['trott', 'nod', -800]], dirX: -1, maxWalk: 900, v: 1, w: 'land' }]],
  112: [[Harbour, { place: 'nassau', k: 'dusk', who: [['crier', 'read', 0]], v: 2, w: 'orders' }], [Harbour, { at: 'scattered', place: 'nassau', k: 'dusk', who: [['pi1', 'run', 200], ['pi2', 'run', -200], ['pi4', 'run', 500], ['pi5', 'run', -500]], v: 0 }]],
  // 19. the man who vanished
  113: [[Room, { kind: 'court', who: [['judge', 'order', 0, 40, 0.9], ['pi1', 'grieve', -700], ['pi2', 'grieve', 700]], v: 0, w: 'caught', big: { count: [0, 24], sub: 'caught', w: 'twentyfour', x: 0.25, y: 0.1 } }]],
  114: [[Chase, { k: 'storm', ganj: false, fancy: false, sloops: [0], sls: 0.7, v: 1, cw: 2300, w: 'ireland', name: { name: 'SEA FLOWER', sub: 'toward Ireland', w: 'ship' } }], [GMap, { at: 'ireland', focus: 'europe', zoom: 1000, routes: { irish: 1 }, pins: ['ireland'], left: ['ireland'], v: 0 }]],
  115: [[Harbour, { place: 'ireland', k: 'morning', mist: true, ships: [['sloop', 900, 0.5, 'moor']], who: [['cloak', 'walk', 200]], dirX: -1, v: 2, w: 'vanished', big: { text: '1696', w: '1696', x: 0.75, y: 0.08 } }]],
  116: [[Obj, { kind: 'chest', closed: true, v: 0, w: 'caught', stamp: { text: 'NEVER FOUND', w: 'found', y: 0.24 } }]],
  117: [[Room, { kind: 'poor', who: [['everyOld', 'grieve', -100]], v: 1, w: 'poor', stamp: { text: 'A STORY', w: 'story', y: 0.22 } }]],
  118: [[Harbour, { place: 'ireland', k: 'morning', mist: true, who: [['cloak', 'walk', 500, 150, 0.7]], dirX: 1, v: 3, w: 'nobody', stamp: { text: 'FATE UNKNOWN', w: 'nobody', y: 0.24 } }]],
  // 20. the close
  119: [[Room, { kind: 'stage', who: [['actor', 'proud', 0, 40, 0.9]], audience: true, v: 0, w: 'plays' }]],
  120: [[Harbour, { place: 'surat', k: 'dusk', crowd: 5, ships: [['ganj', 900, 0.5, 'moor']], v: 1, w: 'surat' }], [Card, { at: 'robbed', v: 3, big: { text: 'NO HERO', w: 'hero', y: 0.4 } }]],
  121: [[Chase, { k: 'gold', ganj: 0, gsail: true, gs: 0.95, fancy: false, v: 2, cw: 2800, w: 'history' }], [Chase, { at: 'fell', k: 'dusk', ganj: 400, gs: 0.8, mast: 'down', gflag: 'low', fancy: -380, fs: 0.65, fsail: false, v: 0, cw: 2600 }]],
  122: [[Chase, { k: 'gold', ganj: 400, gsail: true, fancy: -1300, close: true, fs: 0.62, gs: 0.85, v: 1, cw: 2800, w: 'never', heads: 12 }]],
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
