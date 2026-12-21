// Er-Rahmani 1775: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. This film's templates are in bsshots.tsx (River, City, Street, Quay, Court, GMap, Obj,
// BTitle, ODeck, Road) and its sets in bskit.tsx; Room, Card and Battle come from the Fort Jesus kit (shots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Battle, Card, O, Room, tw } from './shots';
import { BTitle, City, Court, GMap, ODeck, Obj, Quay, River, Road, Street } from './bsshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: the big ship is already driving at the chain at frame 0)
  1: [[River, { k: 'night', chain: 'break', rahmani: 'charge', w: 'charges', fleet: 3, batteries: true, camp: true, v: 0, cw: 2300 }], [River, { at: 'sail', k: 'night', chain: 'broken', rahmani: 'sail', rx: 500, fleet: 4, batteries: true, v: 2, cw: 2000 }]],
  2: [[River, { k: 'night', chain: 'broken', rahmani: 'sail', rx: 200, fleet: 4, camp: true, v: 1, big: { text: 'AUTUMN 1775', w: '1775', x: 0.72, y: 0.08 }, name: { name: 'SHATT AL-ARAB', sub: 'where Iraq meets the Gulf', w: 'shatt' } }], [River, { at: 'autumn', k: 'night', chain: 'broken', fleet: 5, fx: -800, walls: true, v: 3, cw: 2800 }]],
  3: [[City, { k: 'dusk', camp: true, siege: 5, smoke: true, wallCrowd: 5, v: 0, w: 'besieged' }], [Street, { k: 'dusk', at: 'hunger', queue: 4, market: true, loaves: 2, v: 2, name: { name: 'BASRA', sub: 'under siege', w: 'basra' } }]],
  4: [[GMap, { focus: 'all', zoom: 5200, pins: ['muscat', 'basra'], routes: { fleet: 'draw' }, fleetIcon: true, v: 1, w: 'muscat', big: { text: '1000+ KM', w: 'thousand', x: 0.75, y: 0.1 } }], [Quay, { at: 'thousand', k: 'night', place: 'muscat', far: 6, v: 0 }]],
  5: [[River, { k: 'night', rahmani: 'sail', rx: -700, rs: 0.62, fleet: 2, v: 2, cw: 2000, name: { name: 'ER-RAHMANI', sub: 'the ship in front', w: 'errahmani' } }]],
  6: [[River, { k: 'night', chain: 'break', rahmani: 'charge', w: 'errahmani', fleet: 2, v: 3, cw: 2100 }], [BTitle, { at: 'fleet', ar: 'الرحماني', en: 'ER-RAHMANI · BASRA 1775', broken: true }]],
  // 2. the city of palms
  7: [[Quay, { k: 'gold', place: 'basra', dhows: 3, v: 0, crowd: 3, big: { text: 'BASRA', w: 'basra', x: 0.5, y: 0.08 } }]],
  8: [[GMap, { focus: 'north', zoom: 2600, routes: { rivers: 'draw' }, pins: ['baghdad', 'basra'], v: 0, w: 'tigris', tags: [{ text: 'TIGRIS', x: 0.3, y: 0.25, w: 'tigris' }, { text: 'EUPHRATES', x: 0.2, y: 0.55, w: 'euphrates' }] }], [River, { at: 'great', k: 'morning', fleet: 3, fx: -1200, v: 2, cw: 2800 }]],
  9: [[River, { k: 'morning', fleet: 2, fx: -1600, v: 1, cw: 2600, who: [['ba1', 'walk', -1200], ['bw0', 'walk', -1000]] }], [Street, { at: 'canals', k: 'morning', crowd: 3, sit: false, v: 0 }]],
  10: [[Quay, { k: 'morning', place: 'basra', dhows: 4, loading: true, sacks: 5, v: 2, w: 'india', tags: [{ text: 'INDIA', x: 0.2, y: 0.25, w: 'india' }, { text: 'YEMEN', x: 0.45, y: 0.2, w: 'yemen' }, { text: 'MUSCAT', x: 0.7, y: 0.25, w: 'muscat' }] }], [Quay, { at: 'yemen', k: 'gold', place: 'basra', dhows: 3, ghanja: true, gx: 1100, v: 1, crowd: 3 }]],
  11: [[City, { k: 'gold', flag: 'ot', v: 1, wallCrowd: 3, river: true, stamp: { text: 'OTTOMAN', w: 'ottoman', y: 0.24 } }]],
  12: [[City, { k: 'gold', flag: 'ot', v: 3, cw: 1700, cy: -560, who: [['sulaiman', 'proud', -100, -40, 0.8], ['ot1', 'guard', 250, -40, 0.75], ['ot2', 'guard', -450, -40, 0.75]] }], [Court, { kind: 'baghdad', at: 'sulaiman', flag: 'ot', who: [['sulaiman', 'talk', -150], ['ot0', 'listen', 380]], v: 0, name: { name: 'SULAIMAN AGHA', sub: 'governor of Basra', w: 'sulaiman' } }]],
  // 3. two hard years
  13: [[Street, { k: 'dusk', shut: true, v: 0, who: [['ba2', 'walk', -900]] }]],
  14: [[Street, { k: 'dusk', shut: true, lit: true, v: 1, w: 'plague', big: { text: '1773', sub: 'plague', w: 'plague', x: 0.5, y: 0.1 } }], [Obj, { at: 'lost', kind: 'sacks', empty: true, v: 3, bg: '#22202A' }]],
  15: [[Quay, { k: 'dusk', place: 'basra', dhows: 2, v: 3, who: [['ba7', 'sit', 300]], w: 'fewer' }]],
  16: [[Street, { k: 'morning', crowd: 3, sit: false, v: 2 }], [River, { k: 'storm', at: 'danger', v: 1, cw: 2800, cx: 600 }]],
  // 4. the Vakil in Shiraz
  17: [[GMap, { focus: 'persia', zoom: 3400, pins: ['shiraz'], persia: 0.6, v: 0, w: 'persia' }], [Court, { kind: 'shiraz', at: 'karim', flag: 'pe', pool: true, who: [['karim', 'sit', 0], ['pe1', 'guard', 520], ['pe2', 'guard', -520]], v: 1, name: { name: 'KARIM KHAN ZAND', sub: 'ruler of Persia', w: 'karim' } }]],
  18: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['karim', 'talk', -100], ['pe3', 'listen', 400]], v: 2, stamp: { text: 'VAKIL, NOT SHAH', w: 'vakil', y: 0.24 } }], [GMap, { at: 'vakil', focus: 'persia', zoom: 3000, pins: ['shiraz', 'bushehr'], persia: 0.5, v: 2 }]],
  19: [[Court, { kind: 'baghdad', flag: 'ot', who: [['pasha', 'refuse', -250], ['pe4', 'angry', 300]], v: 3, w: 'quarrels' }]],
  20: [[Quay, { k: 'gold', place: 'basra', dhows: 4, sacks: 6, loading: true, v: 0, w: 'trade' }]],
  21: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['karim', 'order', 0]], v: 1, w: 'take' }]],
  22: [[Road, { k: 'gold', guards: true, gx: -400, who: [['sadiq', 'walk', -900]], v: 1, name: { name: 'SADIQ KHAN', sub: "Karim Khan's brother", w: 'sadiq' } }], [Card, { at: 'thirty', v: 2, glow: '#2E7D4F', big: { count: [0, 30000], sub: 'men, as reported', w: 'thirty', y: 0.4 } }]],
  // 5. the siege begins
  23: [[River, { k: 'dawn', ferry: true, camp: true, v: 0, big: { text: 'SPRING 1775', w: '1775', x: 0.72, y: 0.08 } }], [River, { at: 'crossed', k: 'morning', ferry: true, camp: true, v: 3, cw: 2000, who: [['pe1', 'walk', -1100], ['pe2', 'walk', -900], ['sadiq', 'point', 400]] }]],
  24: [[River, { k: 'night', gallivats: 4, sneak: true, w: 'slipped', camp: true, v: 1, tags: [{ text: "BANI KA'B", x: 0.6, y: 0.3, w: 'kab' }] }], [River, { at: 'join', k: 'night', camp: true, pboats: 3, v: 2, cx: -800, cw: 2000 }]],
  25: [[River, { k: 'morning', pboats: 4, batteries: true, camp: true, v: 2, w: 'river' }]],
  26: [[City, { k: 'gold', flag: 'ot', v: 0, cw: 1800, cy: -560, who: [['sulaiman', 'point', -200, -40, 0.75], ['ot3', 'guard', 150, -40, 0.7], ['ot4', 'guard', 450, -40, 0.7], ['ot5', 'guard', -550, -40, 0.7]], big: { count: [0, 1500], sub: 'regular soldiers', w: 'fifteen', x: 0.5, y: 0.1 } }], [Street, { at: 'regular', k: 'gold', v: 1, who: [['ot1', 'walk', -900], ['ot2', 'walk', -700], ['ot3', 'walk', -500]] }]],
  27: [[City, { k: 'gold', flag: 'ot', v: 2, cw: 1600, cy: -560, who: [['sulaiman', 'proud', 0, -40, 0.8]], w: 'stay', stamp: { text: 'HE STAYED', w: 'stay', y: 0.24 } }], [Road, { at: 'stay', k: 'gold', v: 3, who: [['sulaiman', 'refuse', 0]] }]],
  28: [[City, { k: 'dusk', flag: 'ot', camp: true, siege: 6, gate: 'shut', w: 'shut', v: 1, big: { text: 'APRIL 1775', w: 'april', x: 0.5, y: 0.1 } }], [GMap, { at: 'every', focus: 'north', zoom: 1800, pins: ['basra'], persia: 'grow', v: 1 }]],
  // 6. the ships that left
  29: [[Quay, { k: 'morning', place: 'basra', factory: true, sloops: 2, v: 0, who: [['moore', 'talk', -700], ['agent2', 'listen', -350]], w: 'english', tags: [{ text: 'ENGLISH FACTORY', x: 0.25, y: 0.2, w: 'factory' }] }], [River, { at: 'armed', k: 'morning', sloops: 2, slx: 0, v: 2, walls: true }]],
  30: [[River, { k: 'morning', sloops: 2, slx: 300, fight: true, pboats: 3, w: 'fought', v: 1 }]],
  31: [[Court, { kind: 'factory', who: [['moore', 'refuse', -200], ['agent2', 'talk', 250]], v: 2, w: 'danger' }]],
  32: [[Quay, { k: 'noon', place: 'basra', factory: true, sloops: 1, loading: true, v: 3, w: 'money' }], [River, { k: 'noon', at: 'sailed', sloops: 2, leave: true, slx: 400, v: 1, walls: true }]],
  33: [[City, { k: 'dusk', flag: 'ot', camp: true, v: 2, cw: 3000, w: 'alone', stamp: { text: 'ALONE', w: 'alone', y: 0.24 } }]],
  // 7. months of hunger
  34: [[City, { k: 'noon', flag: 'ot', camp: true, siege: 4, v: 0, wallCrowd: 4, w: 'food' }], [Obj, { kind: 'sacks', empty: true, at: 'running', v: 2 }]],
  35: [[River, { k: 'noon', pboats: 5, batteries: true, camp: true, v: 1, w: 'closed', stamp: { text: 'CLOSED', w: 'closed', y: 0.24 } }], [Obj, { at: 'closed', kind: 'sacks', empty: true, v: 1 }]],
  36: [[Street, { k: 'noon', market: true, loaves: 4, fewer: true, price: '×10', w: 'prices', queue: 5, v: 2 }]],
  37: [[Battle, { k: 'noon', mode: 'break', sepoys: 0, tribe: 0, v: 1, who: [['ot1', 'flee', 400], ['ot2', 'flee', 600], ['ot3', 'flee', 800]], w: 'driven', name: { name: 'RELIEF FROM BAGHDAD', sub: 'driven back', w: 'baghdad' } }], [Road, { at: 'relief', k: 'noon', guards: false, v: 0, who: [['ot1', 'walk', -1100], ['ot2', 'walk', -900], ['ot3', 'walk', -700]] }]],
  38: [[City, { k: 'dawn', flag: 'ot', v: 3, cw: 1800, cy: -560, wallCrowd: 6, w: 'south' }], [River, { at: 'south', k: 'dawn', pboats: 3, camp: true, v: 2, cw: 2800 }]],
  // 8. the letter to Muscat
  39: [[Court, { kind: 'istanbul', flag: 'ot', who: [['hamid', 'sit', -150], ['pasha', 'talk', 350]], v: 0, w: 'istanbul' }], [GMap, { at: 'power', focus: 'route', zoom: 5000, pins: ['istanbul', 'basra', 'muscat'], v: 2 }]],
  40: [[Quay, { k: 'morning', place: 'muscat', dhows: 3, ghanja: true, v: 1, w: 'muscat' }], [Room, { at: 'imam', kind: 'majlis', flag: 'om', who: [['imam', 'proud', 0], ['tr2', 'stand', 520], ['tr3', 'stand', -520]], v: 0, name: { name: 'IMAM AHMAD BIN SAID', sub: 'founder of the Al Bu Said state', w: 'imam' } }]],
  41: [[GMap, { focus: 'south', zoom: 2600, pins: ['sohar', 'muscat'], v: 1, w: 'sohar', big: { text: '1740s', w: 'thirty', x: 0.75, y: 0.1 } }], [River, { at: 'thirty', k: 'gold', fleet: 5, fx: -1400, v: 0, cw: 2600 }]],
  42: [[Room, { kind: 'majlis', flag: 'om', papers: true, who: [['imam', 'read', 0], ['messenger', 'nod', -500]], v: 2, w: 'letter', stamp: { text: 'HELP', w: 'help', y: 0.24 } }]],
  43: [[Obj, { kind: 'chest', w: 'money', v: 1, tags: [{ text: 'PROMISED', x: 0.5, y: 0.2, w: 'promised' }] }]],
  // 9. the Imam's choice
  44: [[Card, { v: 0, glow: '#C8102E', q: true, w: 'why' }]],
  45: [[Room, { kind: 'majlis', flag: 'om', who: [['imam', 'talk', -200], ['tr4', 'listen', 300], ['tr5', 'nod', 600]], v: 1, w: 'enemy' }], [City, { at: 'armies', k: 'gold', flag: 'pe', camp: true, siege: 5, v: 3 }]],
  46: [[GMap, { focus: 'north', zoom: 3400, pins: ['basra', 'kuwait', 'bushehr'], persia: 'grow', w: 'fell', v: 0 }], [City, { at: 'gulf', k: 'dusk', flag: 'ot', camp: true, siege: 3, v: 2, cw: 3000 }]],
  47: [[Quay, { k: 'gold', place: 'muscat', dhows: 4, loading: true, sacks: 4, v: 2, w: 'trade' }]],
  48: [[Room, { kind: 'majlis', flag: 'om', who: [['imam', 'raise', 0], ['tr2', 'nod', 450], ['tr3', 'nod', -450]], v: 3, w: 'send' }]],
  49: [[Room, { kind: 'majlis', flag: 'om', who: [['imam', 'point', -250], ['hilal', 'proud', 300]], v: 0, name: { name: 'HILAL', sub: "the Imam's son (as told)", w: 'hilal' } }]],
  // 10. the fleet sails
  50: [[Quay, { k: 'dawn', place: 'muscat', dhows: 4, ghanja: true, gx: 900, loading: true, sacks: 5, v: 1, w: 'sailors' }]],
  51: [[Quay, { k: 'morning', place: 'bushehr', far: 8, farGhanja: true, v: 0, who: [['pe5', 'point', -400], ['ba6', 'watch', 0]], w: 'bushehr', big: { text: '11 SEPT 1775', w: 'eleventh', x: 0.5, y: 0.08 } }], [River, { at: 'coast', k: 'morning', fleet: 7, fx: -2200, rahmani: 'sail', rx: -500, v: 2, cw: 2900 }]],
  52: [[River, { k: 'morning', fleet: 8, fx: -2000, v: 1, cw: 2700, w: 'ten', big: { text: '10 + 70', sub: 'large ships + small craft', w: 'ten', x: 0.5, y: 0.08 }, tags: [{ text: 'JALIBUT', x: 0.25, y: 0.5, w: 'jalibut' }, { text: 'BATIL', x: 0.6, y: 0.55, w: 'batil' }] }], [Quay, { at: 'batil', k: 'morning', place: 'muscat', far: 10, farGhanja: true, v: 3 }]],
  53: [[River, { k: 'gold', rahmani: 'sail', rx: -800, rs: 0.6, fleet: 3, v: 2, cw: 2100, name: { name: 'ER-RAHMANI', sub: 'the flagship', w: 'errahmani' } }]],
  54: [[GMap, { focus: 'route', zoom: 4400, pins: ['muscat', 'hormuz', 'bushehr', 'basra'], routes: { fleet: 'draw' }, fleetIcon: true, v: 1, w: 'north' }]],
  // 11. the chain
  55: [[River, { k: 'dusk', batteries: true, camp: true, v: 0, who: [['pe1', 'watch', -500], ['pe2', 'guard', -200]], w: 'waiting' }]],
  56: [[River, { k: 'dusk', chain: 'mend', batteries: true, v: 1, w: 'chains', tags: [{ text: 'IRON CHAINS', x: 0.6, y: 0.25, w: 'chains' }] }], [Obj, { kind: 'chainlinks', at: 'bank', v: 2 }]],
  57: [[River, { k: 'dusk', chain: true, batteries: 'fire', w: 'cannons', pboats: 2, v: 2, cx: -300 }]],
  58: [[River, { k: 'morning', chain: 'drift', w: 'broke', v: 3, big: { text: '2-3 TIMES', w: 'three', x: 0.72, y: 0.1 } }], [River, { at: 'trunks', k: 'morning', logs: true, chain: true, v: 1, cw: 2200 }]],
  59: [[River, { k: 'dusk', chain: 'mend', batteries: true, v: 0, w: 'again' }]],
  // 12. the charge
  60: [[River, { k: 'night', chain: true, rahmani: 'sail', rx: -1300, fleet: 4, batteries: true, lanterns: true, v: 1, w: 'reached' }]],
  61: [[Obj, { kind: 'book', w: 'ruzayq', v: 0, name: { name: 'IBN RUZAYQ', sub: 'Omani historian', w: 'ruzayq' } }], [Room, { at: 'happened', kind: 'majlis', flag: 'om', papers: true, who: [['ruzayq', 'read', 0]], v: 1 }]],
  62: [[ODeck, { k: 'night', chainAhead: true, lanterns: true, lean: true, who: [['so1', 'pull', -500], ['so2', 'pull', -200], ['hilal', 'point', 300]], v: 0, w: 'drove' }]],
  63: [[River, { k: 'night', chain: 'break', rahmani: 'charge', w: 'struck', fleet: 3, batteries: true, v: 0, cw: 1900, cx: 200 }]],
  64: [[River, { k: 'night', chain: 'broken', rahmani: 'sail', rx: 300, fleet: 6, batteries: true, v: 2, cw: 2600, w: 'opened' }]],
  // 13. between the banks
  65: [[River, { k: 'night', chain: 'broken', rahmani: 'sail', rx: 0, fleet: 3, batteries: 'fire', smoke: true, v: 1, w: 'cannons' }]],
  66: [[River, { k: 'night', gallivats: 4, rahmani: 'sail', rx: -600, fleet: 2, smoke: true, v: 3, w: 'boats' }]],
  67: [[ODeck, { k: 'night', banksFire: true, lanterns: true, who: [['hilal', 'order', 0], ['so3', 'guard', -400], ['so4', 'guard', 400]], v: 1, w: 'climbing' }]],
  68: [[River, { k: 'dawn', rahmani: 'sail', rx: -1200, fleet: 3, walls: true, v: 2, cw: 2600, cx: 600, w: 'walls' }]],
  // 14. inside the walls
  69: [[City, { k: 'dawn', flag: 'ot', river: true, sails: true, wallCrowd: 7, cheer: true, w: 'sails', v: 0 }], [City, { at: 'flag', k: 'dawn', flag: 'ot', wallCrowd: 8, cheer: true, v: 3, cw: 1800, cy: -560 }]],
  70: [[Quay, { k: 'morning', place: 'basra', ghanja: true, gx: 700, dhows: 2, loading: true, sacks: 6, v: 1, who: [['kid', 'cheer', -300]], w: 'food' }], [Street, { at: 'months', k: 'morning', market: true, loaves: 6, crowd: 3, sit: false, v: 2 }]],
  71: [[Obj, { kind: 'book', w: 'ten', v: 2, big: { text: '10,000 MEN?', sub: 'Ibn Ruzayq', w: 'thousand', x: 0.5, y: 0.08 } }], [Battle, { at: 'campaign', k: 'morning', mode: 'wait', sepoys: 0, tribe: 0, who: [['so1', 'raise', -500], ['so2', 'guard', -200], ['so3', 'guard', 100], ['so4', 'raise', 400]], v: 2 }]],
  72: [[Card, { v: 1, glow: '#E8B84A', stamp: { text: 'NOT IN OTHER SOURCES', w: 'sources', y: 0.4, x: 0.5 } }]],
  73: [[Quay, { k: 'gold', place: 'basra', ghanja: true, gx: 900, v: 3, who: [['sulaiman', 'talk', -300], ['hilal', 'nod', 200]], w: 'breath' }], [City, { at: 'breath', k: 'gold', flag: 'ot', wallCrowd: 6, cheer: true, river: true, v: 1 }]],
  // 15. two accounts
  74: [[Card, { v: 0, glow: '#C8102E', q: true }]],
  75: [[Card, { v: 2, glow: '#7A2A3A', big: { text: 'TWO ACCOUNTS', w: 'accounts', y: 0.4 } }]],
  76: [[Battle, { k: 'morning', mode: 'charge', sepoys: 4, tribe: 6, w: 'charged', v: 0 }], [Battle, { k: 'morning', mode: 'break', at: 'drove', sepoys: 5, tribe: 0, v: 1 }]],
  77: [[Street, { k: 'morning', crowd: 4, sit: false, v: 1, who: [['ba1', 'walk', -900], ['bw1', 'walk', -1100]] }], [River, { k: 'gold', at: 'sailed', fleet: 6, fx: 0, v: 2, cw: 2800 }]],
  78: [[Obj, { kind: 'book', hi: false, v: 3, bg: '#1E2A3A', w: 'english', stamp: { text: 'DELAYED THE FALL', w: 'delayed', y: 0.24 } }], [City, { at: 'stop', k: 'dusk', flag: 'ot', camp: true, siege: 6, v: 0 }]],
  79: [[River, { k: 'gold', fleet: 6, fx: 200, v: 0, cw: 2800, w: 'certain' }], [City, { k: 'dusk', at: 'siege', flag: 'ot', camp: true, siege: 5, v: 2 }]],
  // 16. the fall of Basra
  80: [[Street, { k: 'storm', rain: true, shut: true, v: 0, w: 'hunger' }]],
  81: [[City, { k: 'storm', rain: true, flag: 'ot', camp: true, siege: 4, v: 1, w: 'year', big: { text: '13 MONTHS', w: 'year', x: 0.5, y: 0.1 } }]],
  82: [[City, { k: 'gold', flag: 'ot', gate: 'open', w: 'surrendered', v: 2, cw: 1900, cy: -480, who: [['sulaiman', 'grieve', -150, 40, 0.9], ['sadiq', 'proud', 350, 40, 0.9]], big: { text: '16 APRIL 1776', w: 'sixteenth', x: 0.5, y: 0.08 } }], [Obj, { at: 'surrendered', kind: 'key', v: 1 }]],
  83: [[City, { k: 'gold', flag: 'ot>pe', gate: 1, march: 'in', w: 'flag', v: 0 }]],
  84: [[Road, { k: 'dusk', guards: true, gx: -200, who: [['sulaiman', 'walk', -1100]], v: 1, w: 'shiraz', tags: [{ text: 'TO SHIRAZ', x: 0.7, y: 0.25, w: 'shiraz' }] }]],
  // 17. the Sultan's gift
  85: [[Court, { kind: 'istanbul', flag: 'ot', who: [['hamid', 'listen', -100], ['messenger', 'talk', 400]], v: 0, w: 'istanbul' }]],
  86: [[Court, { kind: 'istanbul', flag: 'ot', who: [['hamid', 'nod', 0]], v: 1, name: { name: 'SULTAN ABDUL HAMID I', sub: 'Ottoman Sultan', w: 'hamid' } }]],
  87: [[Obj, { kind: 'kaftan', w: 'kaftan', v: 0, big: { text: '1779', w: '1779', x: 0.75, y: 0.1 } }], [Room, { at: 'sent', kind: 'majlis', flag: 'om', who: [['imam', 'proud', 0], ['messenger', 'nod', 500]], v: 2 }]],
  88: [[Court, { kind: 'baghdad', flag: 'ot', chest: true, w: 'sum', who: [['pasha', 'order', -300]], v: 3, stamp: { text: 'EVERY YEAR', w: 'year', y: 0.24 } }], [Obj, { at: 'sum', kind: 'chest', v: 2 }]],
  89: [[Room, { kind: 'majlis', flag: 'om', who: [['osultan', 'proud', -250], ['tr3', 'stand', 400]], v: 1, name: { name: 'SULTAN BIN AHMAD', sub: 'his son', w: 'sultan' } }], [Room, { at: 'said', kind: 'majlis', flag: 'om', who: [['said', 'proud', 0]], v: 0, name: { name: 'SAID BIN SULTAN', sub: 'his grandson', w: 'said' } }]],
  // 18. Sulaiman returns
  90: [[Court, { kind: 'shiraz', flag: 'pe', who: [['pe1', 'grieve', -300], ['pe2', 'grieve', 300]], v: 0, w: 'died', big: { text: '1779', w: '1779', x: 0.75, y: 0.1 } }], [City, { at: 'shiraz', k: 'dusk', flag: 'pe', camp: false, v: 2 }]],
  91: [[City, { k: 'morning', flag: 'pe>ot', w: 'ottomans', march: 'out', gate: 1, v: 1 }]],
  92: [[Road, { k: 'morning', who: [['sulaimanOld', 'walk', 1100]], dirX: -1, v: 2, w: 'exile' }], [City, { at: 'starving', k: 'morning', flag: 'ot', gate: 1, v: 3, cw: 1800, cy: -500, who: [['sulaimanOld', 'walk', -900, 40, 0.9]] }]],
  93: [[Court, { kind: 'baghdad', flag: 'ot', who: [['sulaimanOld', 'proud', 0], ['ot1', 'guard', 520], ['ot2', 'guard', -520]], v: 1, w: 'governor', big: { text: '1780-1802', w: 'twenty', x: 0.75, y: 0.1 } }], [GMap, { at: 'baghdad', focus: 'north', zoom: 2600, pins: ['baghdad', 'basra'], v: 0 }]],
  94: [[Court, { kind: 'baghdad', flag: 'ot', who: [['sulaimanOld', 'talk', -150], ['ot3', 'listen', 350]], v: 3, name: { name: 'SULAIMAN THE GREAT', sub: 'governor of Baghdad', w: 'great' } }]],
  // 19. what remained
  95: [[City, { k: 'gold', flag: 'ot', river: true, v: 0, cw: 3000, w: 'war' }], [GMap, { at: 'war', focus: 'all', zoom: 5000, pins: ['basra', 'muscat'], routes: { trade: 'draw' }, v: 3 }]],
  96: [[River, { k: 'gold', fleet: 8, fx: -2200, rahmani: 'sail', rx: -600, v: 1, cw: 3000, w: 'strongest' }], [Quay, { at: 'power', k: 'gold', place: 'muscat', dhows: 4, ghanja: true, v: 0 }]],
  97: [[River, { k: 'noon', sloops: 2, leave: true, slx: 300, v: 2, w: 'english' }], [River, { k: 'gold', at: 'omani', rahmani: 'sail', rx: -900, fleet: 4, walls: true, v: 0 }]],
  98: [[Obj, { kind: 'book', w: 'errahmani', v: 1 }], [River, { at: 'witness', k: 'night', chain: 'broken', rahmani: 'sail', rx: 0, fleet: 2, v: 3, cw: 2200 }]],
  // 20. the close
  99: [[City, { k: 'dawn', flag: 'ot', camp: true, siege: 4, river: true, v: 2, cw: 2800 }]],
  100: [[River, { k: 'dawn', fleet: 6, fx: -2400, rahmani: 'sail', rx: -1500, walls: true, v: 1, cw: 2800, w: 'help' }], [City, { at: 'forced', k: 'dawn', flag: 'ot', river: true, sails: true, wallCrowd: 6, cheer: true, v: 1 }]],
  101: [[City, { k: 'night', flag: 'ot', camp: true, v: 0, w: 'forever' }]],
  102: [[River, { k: 'night', chain: 'break', rahmani: 'charge', w: 'chain', fleet: 3, batteries: true, v: 2, cw: 2000 }]],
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
