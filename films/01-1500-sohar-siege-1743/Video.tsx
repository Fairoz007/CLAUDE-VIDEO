// Sohar 1743: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word (o.at) or half
// way through the sentence, so it follows the real voice. This film's templates are in shkit.tsx (Siege, OnWall, Souq, Feast,
// Things, OMap, STitle); Room, Card, Oasis, March, Beach, Yard, Walls and EMap come from the Fort Jesus kit (shots.tsx); Court,
// Quay, Road and Obj from the Er-Rahmani kit (bsshots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Beach, Card, EMap, March, O, Oasis, Room, Walls, Yard, tw } from './shots';
import { Court, Obj, Quay, Road } from './bsshots';
import { Feast, OMap, OnWall, Siege, Souq, STitle, Things } from './shkit';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the Persian guns are already firing on Sohar at night)
  1: [[Siege, { k: 'night', guns: 3, camp: true, trench: true, hit: true, defenders: 4, v: 2, cw: 2600, w: 'cannons' }], [Siege, { at: 'night', k: 'night', guns: 2, camp: true, hit: true, defenders: 3, lamp: true, cw: 1500, cy: -560, v: 0 }]],
  2: [[Siege, { k: 'night', guns: 2, camp: true, hit: true, defenders: 3, v: 1, w: 'sohar', name: { name: 'SOHAR', sub: 'the coast of Oman', w: 'sohar' }, big: { text: '1743', w: 'seventeen', x: 0.78, y: 0.08 } }]],
  3: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['nadir', 'sit', 0], ['pe1', 'guard', 520], ['pe2', 'guard', -520]], v: 1, w: 'nadir', name: { name: 'NADIR SHAH', sub: 'ruler of Persia', w: 'nadir' } }], [OMap, { at: 'feared', focus: 'persia2', zoom: 3400, pins: ['isfahan', 'shiraz'], v: 2 }]],
  4: [[OnWall, { k: 'night', lamp: true, lx: -800, guns: true, v: 1, w: 'firewood', tags: [{ text: 'ONCE A WOOD SELLER?', x: 0.5, y: 0.16, w: 'firewood' }] }]],
  5: [[Siege, { k: 'dawn', guns: 1, camp: true, hit: true, defenders: 3, v: 3, w: 'nine', big: { text: '9 MONTHS', w: 'nine', x: 0.5, y: 0.08 } }]],
  6: [[Siege, { k: 'gold', camp: false, defenders: 4, hit: true, v: 0, w: 'ended', cw: 2200 }], [OMap, { at: 'state', focus: 'oman', zoom: 2200, pins: ['sohar', 'muscat'], ring: ['muscat'], v: 1, stamp: { text: 'STILL RULING TODAY', w: 'today', y: 0.24, x: 0.55 } }]],
  7: [[STitle, { v: 0 }]],
  // 2. a strong Oman
  8: [[Card, { v: 0, glow: '#C8642E', big: { text: '1690s', sub: 'fifty years earlier', w: 'fifty', y: 0.38 } }]],
  9: [[EMap, { focus: 'all', zoom: 4400, pins: ['muscat', 'mombasa', 'zanzibar'], routes: { muscat: 'draw' }, v: 1, w: 'strongest', tags: [{ text: 'INDIAN OCEAN POWER', x: 0.5, y: 0.14, w: 'strongest' }] }]],
  10: [[Walls, { k: 'morning', flag: 'swap', w: 'portuguese', defenders: 3, v: 2, name: { name: "YA'ARIBA IMAMS", sub: 'Oman, 1624-1743', w: 'yaariba' } }], [EMap, { at: 'chased', focus: 'coast', zoom: 3200, pins: ['muscat', 'mombasa'], routes: { muscat: 'draw' }, om: ['mombasa'], v: 0 }]],
  11: [[EMap, { focus: 'coast', zoom: 2600, pins: ['mombasa', 'zanzibar', 'pemba'], om: ['mombasa', 'zanzibar'], v: 3, w: 'mombasa' }], [Quay, { at: 'trade', k: 'gold', place: 'muscat', dhows: 4, loading: true, sacks: 5, v: 1 }]],
  12: [[Oasis, { k: 'gold', fort: true, fx: 300, falaj: true, v: 1, w: 'jabrin', who: [['tr1', 'walk', -1200], ['tr4', 'walk', -1000, 130, 0.9]], name: { name: 'JABRIN FORT', sub: 'built by the Ya\'ariba', w: 'jabrin' }, tags: [{ text: 'FALAJ', x: 0.3, y: 0.78, w: 'falaj' }] }]],
  // 3. the imam who died early
  13: [[Card, { v: 1, glow: '#5A4A8A', big: { text: '1718', w: 'seventeen', y: 0.38 } }]],
  14: [[Room, { kind: 'majlis', who: [['sch0', 'grieve', -550], ['mother', 'grieve', 0], ['saifBoy', 'watch', 280, 40, 0.8]], v: 2, w: 'died', name: { name: 'SAIF', sub: 'the young son', w: 'saif' } }]],
  15: [[Room, { kind: 'council', who: [['tr2', 'talk', -600], ['sch0', 'refuse', 100], ['sch1', 'nod', 500]], v: 0, w: 'scholars', stamp: { text: 'NOT FOR A MINOR', w: 'minor', y: 0.24 } }]],
  16: [[Things, { kind: 'names', names: ['SAIF, A BOY', 'A SECOND MAN', 'A THIRD MAN'], v: 1, w: 'another' }]],
  17: [[OMap, { focus: 'oman', zoom: 2400, split: 'cue', pins: ['sohar', 'rustaq', 'muscat'], v: 2, w: 'war' }]],
  // 4. Hinawi and Ghafiri
  18: [[OMap, { focus: 'oman', zoom: 2600, split: 1, v: 1, w: 'two', tags: [{ text: 'GHAFIRI', x: 0.32, y: 0.62, w: 'ghafiri' }, { text: 'HINAWI', x: 0.7, y: 0.7, w: 'hinawi' }] }]],
  19: [[Room, { kind: 'tent', who: [['khalaf', 'proud', -250], ['tr3', 'guard', 400]], v: 0, w: 'khalaf', name: { name: 'KHALAF BIN MUBARAK', sub: 'Hinawi leader', w: 'khalaf' } }], [Room, { at: 'second', kind: 'tent', who: [['mnasir', 'proud', 250], ['tr6', 'guard', -400]], v: 2, name: { name: 'MUHAMMAD BIN NASIR', sub: 'Ghafiri leader', w: 'muhammad' } }]],
  20: [[Oasis, { k: 'dusk', fort: true, fx: 500, shell: true, v: 3, w: 'forts', who: [['tr1', 'charge', -1400], ['tr2', 'charge', -1250, 140, 0.9], ['tr5', 'charge', -1100]] }]],
  21: [[Card, { v: 2, swords: true, glow: '#8E2638', big: { text: '1728', sub: 'near Sohar, as told', w: 'seventeen', y: 0.4 } }]],
  22: [[OMap, { focus: 'oman', zoom: 2200, split: 1, v: 3, w: 'war', stamp: { text: 'THE WAR WENT ON', w: 'end', y: 0.26, x: 0.6 } }]],
  // 5. the young imam
  23: [[Room, { kind: 'majlis', who: [['saif2', 'proud', -100], ['tr2', 'nod', 450]], v: 1, w: 'imam', name: { name: 'SAIF BIN SULTAN II', sub: "Ya'ariba imam", w: 'saif' } }]],
  24: [[Things, { kind: 'chest', v: 0, w: 'empty', tags: [{ text: 'EMPTY TREASURY', x: 0.5, y: 0.16, w: 'treasury' }] }]],
  25: [[Room, { kind: 'council', who: [['tr3', 'talk', -500], ['tr5', 'listen', -150], ['tr7', 'angry', 450]], v: 2, w: 'rivals', tags: [{ text: 'RIVALS IN THE FAMILY', x: 0.5, y: 0.16, w: 'family' }] }]],
  26: [[Road, { k: 'gold', who: [['baluch0', 'walk', -1100], ['baluch1', 'walk', -900], ['tr8', 'walk', -700]], v: 1, w: 'baluch', tags: [{ text: 'HIRED BALUCH SOLDIERS', x: 0.5, y: 0.16, w: 'baluch' }] }], [Oasis, { at: 'help', k: 'noon', fort: false, who: [['baluch0', 'flee', 400], ['baluch1', 'flee', 700]], v: 0, stamp: { text: 'NO HELP', w: 'help', y: 0.26 } }]],
  27: [[Room, { kind: 'majlis', who: [['saif2', 'order', -200], ['messenger', 'listen', 350]], v: 3, w: 'decision' }], [Things, { at: 'asked', kind: 'letter', head: 'TO PERSIA', v: 1, tags: [{ text: 'A LETTER TO PERSIA', x: 0.5, y: 0.16, w: 'persia' }] }]],
  // 6. Nadir Shah
  28: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['nadir', 'sit', 0], ['pe3', 'guard', 520], ['pe4', 'guard', -520]], v: 0, w: 'nadir', name: { name: 'NADIR', sub: 'Persia, 1730s', w: 'nadir' } }]],
  29: [[Oasis, { k: 'morning', fort: false, falaj: false, who: [['herder', 'walk', -1100, 130, 0.9]], v: 1, w: 'poor', tags: [{ text: 'A POOR FAMILY', x: 0.5, y: 0.16, w: 'poor' }] }], [March, { at: 'commander', k: 'gold', sepoys: 6, v: 2, who: [['nadir', 'point', 900, 150]], tags: [{ text: 'THE STRONGEST COMMANDER', x: 0.5, y: 0.14, w: 'strongest' }] }]],
  30: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['nadir', 'proud', 0], ['pe1', 'nod', 480], ['pe2', 'nod', -480]], v: 2, w: 'throne', big: { text: '1736', w: 'seventeen', x: 0.78, y: 0.08 }, stamp: { text: 'NADIR SHAH', w: 'nadir', y: 0.28 } }]],
  31: [[OMap, { focus: 'wide', zoom: 5200, routes: { delhi: 'draw' }, pins: ['isfahan', 'delhi'], v: 0, w: 'entered' }], [Things, { at: 'carried', kind: 'treasure', v: 1, big: { text: 'DELHI 1739', w: 'treasures', y: 0.06 } }]],
  32: [[Court, { kind: 'shiraz', flag: 'pe', pool: true, who: [['nadir', 'point', -150], ['latif', 'listen', 400]], v: 3, w: 'dreamed' }], [Quay, { at: 'fleet', k: 'gold', place: 'bushehr', dhows: 3, v: 0, tags: [{ text: 'A FLEET IN THE GULF', x: 0.5, y: 0.16, w: 'fleet' }] }]],
  // 7. guests who wanted to stay
  33: [[OMap, { focus: 'gulf2', zoom: 3000, routes: { exp37: 'draw' }, ship: ['exp37', 'go'], pins: ['bandar', 'rak'], v: 1, w: 'sailed', big: { text: 'APRIL 1737', w: 'april', x: 0.5, y: 0.07 } }]],
  34: [[March, { k: 'noon', sepoys: 6, v: 0, w: 'five', big: { count: [0, 5000], sub: 'men', w: 'five', y: 0.07 } }], [Room, { at: 'commander', kind: 'tent', who: [['latif', 'order', -100], ['pe5', 'listen', 420]], v: 2, name: { name: 'LATIF KHAN', sub: 'Persian commander', w: 'latif' } }]],
  35: [[Beach, { k: 'morning', boats: true, ships: true, who: [['pe1', 'walk', -900], ['pe2', 'walk', -700]], v: 1, w: 'landed', tags: [{ text: 'THE NORTHERN COAST', x: 0.5, y: 0.16, w: 'northern' }] }], [Oasis, { at: 'marched', k: 'noon', fort: true, fx: 600, who: [['pe3', 'walk', -1300], ['pe4', 'walk', -1100], ['pe5', 'walk', -900]], v: 3 }]],
  36: [[Oasis, { k: 'noon', fort: true, fx: 600, who: [['tr2', 'watch', 900], ['bw1', 'scared', 1150], ['pe6', 'guard', -300], ['pe7', 'point', -650]], v: 2, w: 'take', stamp: { text: 'CONQUEST, NOT HELP', w: 'help', y: 0.26 } }]],
  37: [[OMap, { focus: 'gulf2', zoom: 3200, routes: { exp37: 1 }, pins: ['bandar', 'rak'], v: 3, w: 'withdrew', big: { text: '1738', sub: 'they withdraw', w: 'year', x: 0.5, y: 0.07 } }]],
  // 8. the wood seller
  38: [[Souq, { k: 'morning', ships: true, goods: true, who: [['ahmadY', 'walk', -1200], ['tr4', 'talk', 700]], v: 1, w: 'star' }]],
  39: [[Oasis, { k: 'morning', fort: false, who: [['ahmadY', 'nod', 0]], v: 0, w: 'ahmad', name: { name: 'AHMAD BIN SAID', sub: 'born in Adam, about 1694', w: 'ahmad' }, tags: [{ text: 'AL BU SAID', x: 0.5, y: 0.16, w: 'bu' }] }]],
  40: [[Souq, { k: 'morning', wood: true, who: [['ahmadY', 'walk', -600]], v: 2, w: 'firewood', tags: [{ text: 'FIREWOOD', x: 0.3, y: 0.2, w: 'firewood' }] }], [Souq, { at: 'merchant', k: 'gold', goods: true, weigh: true, ships: true, who: [['ahmad', 'talk', -250], ['tr5', 'listen', 400]], v: 0, tags: [{ text: 'MERCHANT OF SOHAR', x: 0.5, y: 0.16, w: 'merchant' }] }]],
  41: [[Quay, { k: 'gold', place: 'basra', dhows: 3, loading: true, sacks: 4, who: [['ahmad', 'talk', 900], ['tr6', 'nod', 1150]], v: 1, w: 'sea' }]],
  42: [[Room, { kind: 'majlis', who: [['saif2', 'talk', -250], ['ahmad', 'nod', 300]], v: 2, w: 'imam' }], [Things, { at: 'governor', kind: 'letter', head: 'SOHAR', v: 0, stamp: { text: 'GOVERNOR OF SOHAR', w: 'governor', y: 0.3 } }]],
  43: [[Siege, { k: 'morning', camp: false, gate: 1, v: 1, w: 'sohar', name: { name: 'SOHAR', sub: "Oman's gateway in the north", w: 'sohar' }, who: [['tr1', 'walk', -900], ['bw2', 'walk', -700]] }], [OMap, { at: 'gateway', focus: 'oman', zoom: 2200, pins: ['sohar', 'muscat'], ring: ['sohar'], v: 2 }]],
  // 9. two imams
  44: [[Card, { v: 3, glow: '#2E5E7E', big: { text: 'FEBRUARY 1742', w: 'february', y: 0.38 } }], [Things, { at: 'split', kind: 'names', names: ['SAIF BIN SULTAN II', 'SULTAN BIN MURSHID'], v: 1 }]],
  45: [[Room, { kind: 'majlis', who: [['murshid', 'proud', -100], ['tr2', 'nod', -600], ['tr3', 'nod', 450]], v: 0, w: 'sultan', name: { name: 'SULTAN BIN MURSHID', sub: 'a rival imam', w: 'murshid' } }]],
  46: [[OMap, { focus: 'oman', zoom: 1700, pins: ['rustaq', 'muttrah'], ring: ['rustaq', 'muttrah'], v: 1, w: 'rustaq', tags: [{ text: 'PORT INCOME CUT', x: 0.5, y: 0.16, w: 'income' }] }]],
  47: [[Room, { kind: 'majlis', who: [['saif2', 'grieve', -100]], v: 3, w: 'saif' }], [Things, { at: 'second', kind: 'letter', head: 'TO PERSIA', v: 2, big: { text: 'AGAIN', w: 'second', y: 0.06 } }]],
  48: [[OMap, { focus: 'oman', zoom: 2000, pins: ['sohar'], ring: ['sohar'], v: 0, w: 'sohar', tags: [{ text: 'PROMISED TO PERSIA?', x: 0.5, y: 0.16, w: 'promised' }] }]],
  // 10. the army advances
  49: [[OMap, { focus: 'gulf2', zoom: 3000, pins: ['rak'], ring: ['rak'], routes: { reinf: 0 }, v: 1, w: 'october', big: { text: 'OCTOBER 1742', w: 'october', x: 0.5, y: 0.07 } }], [March, { at: 'six', k: 'gold', sepoys: 6, v: 2, big: { count: [0, 6000], sub: 'men', w: 'six', y: 0.07 } }]],
  50: [[Road, { k: 'gold', guards: true, gx: -400, who: [['taqi', 'walk', -900]], v: 1, w: 'taqi', name: { name: 'TAQI KHAN', sub: 'governor of Fars', w: 'taqi' } }]],
  51: [[March, { k: 'noon', sepoys: 6, guns: true, v: 0, w: 'south', tags: [{ text: 'SOUTH ALONG THE COAST', x: 0.5, y: 0.14, w: 'south' }] }]],
  52: [[OMap, { focus: 'oman', zoom: 2600, routes: { march: 'draw' }, pins: ['rak', 'sohar'], ring: ['sohar'], v: 2, w: 'first' }]],
  // 11. Ahmad shuts the gates
  53: [[Things, { kind: 'paths', l: 'OPEN THE GATES', r: 'FIGHT', lw: 'ahmad', rw: 'two', v: 1, w: 'choices' }]],
  54: [[Siege, { k: 'gold', camp: false, gate: 'open', v: 0, w: 'open', tags: [{ text: 'OPEN THE GATES?', x: 0.5, y: 0.16, w: 'open' }] }]],
  55: [[Siege, { k: 'gold', camp: false, gate: 'shut', cw: 1600, cy: -340, v: 2, w: 'shut', tags: [{ text: 'OR FIGHT?', x: 0.5, y: 0.16, w: 'fight' }] }]],
  56: [[Siege, { k: 'gold', camp: false, gate: 0, defenders: 6, v: 1, w: 'shut' }], [OnWall, { at: 'gathered', k: 'gold', camp: false, who: [['so1', 'load', -900], ['ahmad', 'order', 0], ['so3', 'aim', 900]], v: 3 }]],
  57: [[Yard, { k: 'gold', barrels: true, well: true, crowd: 4, who: [['so2', 'pull', 600], ['so4', 'pull', 900]], v: 0, w: 'supplies', tags: [{ text: 'SUPPLIES IN', x: 0.5, y: 0.16, w: 'supplies' }] }], [Room, { at: 'told', kind: 'majlis', who: [['ahmad', 'tell', -200], ['tr2', 'listen', 300], ['bw1', 'listen', 650]], v: 2, stamp: { text: 'A LONG SIEGE', w: 'long', y: 0.24 } }]],
  // 12. the siege
  58: [[Siege, { k: 'gold', camp: true, siege: 6, v: 1, w: 'surrounded', defenders: 4 }]],
  59: [[Siege, { k: 'gold', camp: true, trench: true, diggers: 3, v: 0, w: 'trenches' }], [Siege, { at: 'cannons', k: 'gold', camp: true, trench: true, guns: 3, gunsFrom: 'cue', w: 'bombardment', hit: true, smoke: true, defenders: 4, v: 2 }]],
  60: [[Siege, { k: 'gold', camp: true, guns: 2, hit: true, cw: 1400, cy: -560, v: 1, w: 'thick', tags: [{ text: 'THICK WALLS', x: 0.3, y: 0.2, w: 'thick' }, { text: 'HIGH TOWERS', x: 0.72, y: 0.2, w: 'high' }] }]],
  61: [[Siege, { k: 'gold', camp: true, ships: true, siege: 4, v: 3, w: 'fresh', big: { text: 'JANUARY 1743', w: 'january', x: 0.5, y: 0.07 } }]],
  62: [[Siege, { k: 'dusk', camp: true, guns: 3, hit: true, defenders: 5, v: 0, w: 'fall', stamp: { text: 'STILL STANDING', w: 'fall', y: 0.24 } }]],
  // 13. inside the walls
  63: [[OnWall, { k: 'night', sleepers: 2, v: 1, w: 'days' }]],
  64: [[Souq, { k: 'dusk', thin: true, queue: 4, v: 0, w: 'food', tags: [{ text: 'FOOD RUNS LOW', x: 0.3, y: 0.18, w: 'food' }, { text: 'PRICES UP', x: 0.72, y: 0.26, w: 'prices' }] }], [OnWall, { at: 'tired', k: 'night', sleepers: 3, v: 2 }]],
  65: [[Souq, { k: 'dusk', thin: true, weigh: true, who: [['ahmad', 'talk', -150], ['tr2', 'nod', 380], ['bw1', 'nod', 640]], v: 1, w: 'counted', tags: [{ text: 'FAIR SHARES', x: 0.5, y: 0.16, w: 'fairly' }] }]],
  66: [[OnWall, { k: 'night', lamp: true, lx: -900, v: 3, w: 'walls' }]],
  67: [[OnWall, { k: 'night', guns: true, sleepers: 1, months: [1, 6], v: 0, w: 'month' }]],
  // 14. Muscat falls
  68: [[Quay, { k: 'dusk', place: 'muscat', dhows: 2, v: 1, w: 'muscat', name: { name: 'MUSCAT', sub: 'meanwhile', w: 'muscat' } }]],
  69: [[Quay, { k: 'dusk', place: 'muscat', dhows: 1, cw: 2800, v: 2, w: 'forts', tags: [{ text: 'AL-JALALI', x: 0.28, y: 0.2, w: 'aljalali' }, { text: 'AL-MIRANI', x: 0.72, y: 0.2, w: 'almirani' }] }]],
  70: [[Feast, { k: 'night', guests: 6, v: 1, w: 'tricked', tags: [{ text: 'AS THE ACCOUNTS SAY', x: 0.5, y: 0.16, w: 'accounts' }] }]],
  71: [[Siege, { k: 'dusk', camp: false, flag: 'om>pe', fs: 0.6, v: 0, w: 'grip', name: { name: 'MUSCAT', sub: 'in Persian hands', w: 'muscat' } }]],
  // 15. the end of the Ya'ariba
  72: [[Siege, { k: 'dusk', camp: true, guns: 2, hit: true, v: 2, w: 'mid', big: { text: 'MID-1743', w: 'mid', x: 0.5, y: 0.07 } }], [Room, { at: 'wounded', kind: 'tent', who: [['murshid', 'wounded', -150], ['tr3', 'grieve', 350]], v: 1, name: { name: 'SULTAN BIN MURSHID', sub: 'died of his wounds', w: 'sultan' } }]],
  73: [[Room, { kind: 'majlis', who: [['saif2', 'grieve', 0]], v: 3, w: 'saif' }]],
  74: [[Oasis, { k: 'dusk', fort: true, fx: 0, falaj: false, v: 0, w: 'alhazm', name: { name: 'AL HAZM FORT', w: 'alhazm' } }], [Room, { at: 'lost', kind: 'majlis', v: 2 }]],
  75: [[Card, { v: 1, glow: '#5A4A8A', big: { text: 'THE END', sub: "of Ya'ariba power", w: 'deaths', y: 0.4 } }]],
  76: [[OnWall, { k: 'night', lamp: true, lx: -500, guns: true, v: 2, w: 'remained' }]],
  // 16. the agreement
  77: [[Room, { kind: 'tent', who: [['ahmad', 'talk', -380], ['taqi', 'listen', 380]], v: 0, w: 'negotiated', big: { text: '9 MONTHS', w: 'nine', y: 0.06 } }]],
  78: [[Things, { kind: 'scroll', v: 1, w: 'did', tags: [{ text: 'AN AGREEMENT', x: 0.5, y: 0.86, w: 'agreement' }] }]],
  79: [[OMap, { focus: 'oman', zoom: 2000, pins: ['sohar', 'barka'], ring: ['sohar', 'barka'], v: 2, w: 'governor' }], [Obj, { at: 'paid', kind: 'chest', v: 0, tags: [{ text: 'PAID EVERY YEAR', x: 0.5, y: 0.16, w: 'year' }] }]],
  80: [[Things, { kind: 'scale', l: 'SURRENDER?', r: 'TRUCE?', lw: 'call', rw: 'others', tilt: 'swing', v: 3, w: 'historians' }]],
  81: [[Siege, { k: 'gold', camp: false, defenders: 3, hit: true, v: 1, w: 'force', stamp: { text: 'NOT TAKEN BY FORCE', w: 'force', y: 0.26 } }]],
  82: [[Siege, { k: 'gold', camp: false, gate: 'open', cheer: true, v: 0, w: 'came', who: [['ahmad', 'walk', -150, 250, 1]], tags: [{ text: 'THE STRONGEST MAN IN OMAN', x: 0.5, y: 0.14, w: 'strongest' }] }]],
  // 17. Persia cracks
  83: [[Quay, { k: 'morning', place: 'muscat', far: 3, who: [['messenger', 'walk', -1000]], v: 1, w: 'news' }]],
  84: [[OMap, { focus: 'persia2', zoom: 3600, pins: ['shiraz', 'isfahan'], ring: ['shiraz'], v: 0, w: 'taqi', big: { text: 'LATE 1743', w: 'late', x: 0.5, y: 0.07 } }], [Court, { at: 'rebelled', kind: 'shiraz', flag: 'pe', who: [['taqi', 'angry', -150], ['pe2', 'raise', 350]], v: 2, stamp: { text: 'REVOLT IN FARS', w: 'fars', y: 0.26 } }]],
  85: [[Quay, { k: 'dusk', place: 'bushehr', dhows: 0, v: 3, w: 'stopped', tags: [{ text: 'NO MEN', x: 0.3, y: 0.18, w: 'men' }, { text: 'NO MONEY', x: 0.7, y: 0.24, w: 'money' }] }]],
  86: [[Siege, { k: 'dusk', camp: false, flag: 'pe', fs: 0.6, siege: 3, v: 1, w: 'garrisons', name: { name: 'MUSCAT', sub: 'the Persian garrison', w: 'muscat' }, tags: [{ text: 'NO PAY', x: 0.3, y: 0.2, w: 'pay' }, { text: 'NO REINFORCEMENTS', x: 0.68, y: 0.26, w: 'reinforcements' }] }]],
  87: [[Things, { kind: 'bill', v: 0, w: 'stopped', stamp: { text: 'NO MORE PAYMENT', w: 'paying', y: 0.3 } }], [Road, { at: 'gathering', k: 'gold', who: [['tr1', 'walk', -1300], ['tr2', 'walk', -1100], ['tr3', 'walk', -900], ['ahmad', 'point', 800]], v: 2 }]],
  // 18. the Barka feast
  88: [[Things, { kind: 'book', v: 1, w: 'famous', name: { name: 'IBN RUZAYQ', sub: 'Omani historian, 19th century', w: 'ruzayq' } }]],
  89: [[Feast, { k: 'dusk', arrive: true, guests: 6, v: 0, w: 'feast', name: { name: 'BARKA', sub: 'as Ibn Ruzayq tells it', w: 'barka' } }]],
  90: [[Feast, { k: 'night', guests: 6, crier: true, v: 2, w: 'crier', cw: 1800 }]],
  91: [[Feast, { k: 'night', guests: 6, fade: true, v: 1, w: 'night' }], [Feast, { at: 'presence', k: 'dawn', empty: true, v: 3 }]],
  92: [[Things, { kind: 'scale', l: 'THE FEAST', r: 'THEY LEFT', lw: 'but', rw: 'say', tilt: 'swing', v: 0, w: 'doubt' }]],
  93: [[Things, { kind: 'book', v: 2, w: 'written', stamp: { text: 'WRITTEN TO PRAISE?', w: 'glorify', y: 0.28 } }]],
  // 19. the imam
  94: [[Things, { kind: 'book', v: 3, w: 'lorimer', name: { name: 'LORIMER', sub: 'British gazetteer, 1915', w: 'lorimer' } }], [Siege, { at: 'trick', k: 'night', camp: false, flag: 'pe>om', fs: 0.6, gate: 'open', v: 1, tags: [{ text: 'NO BLOODSHED', x: 0.5, y: 0.16, w: 'bloodshed' }] }]],
  95: [[Quay, { k: 'dawn', place: 'muscat', far: 4, v: 2, w: 'left', tags: [{ text: 'THE LAST PERSIANS LEAVE', x: 0.5, y: 0.16, w: 'last' }] }]],
  96: [[Room, { kind: 'tent', v: 0, w: 'killed', big: { text: '1747', sub: 'Nadir Shah is killed', w: 'seventeen', y: 0.38 } }], [Court, { at: 'own', kind: 'shiraz', flag: 'pe', pool: true, who: [['pe2', 'grieve', -300], ['pe5', 'scared', 300]], v: 2 }]],
  97: [[Oasis, { k: 'gold', fort: true, fx: 700, who: [['ahmadOld', 'proud', 0], ['tr1', 'cheer', -700], ['tr2', 'cheer', -400], ['tr4', 'cheer', 400], ['tr6', 'cheer', 700]], v: 1, w: 'imam', name: { name: 'IMAM AHMAD BIN SAID', sub: 'pledged at Rustaq', w: 'imam' } }]],
  98: [[Things, { kind: 'book', v: 0, w: 'lorimer', big: { text: '1744?', w: 'lorimer', y: 0.06 } }]],
  99: [[Card, { v: 2, glow: '#2E7D4F', big: { text: '1749?', sub: 'after his last rival fell', w: 'others', y: 0.38 } }]],
  // 20. the state that stayed
  100: [[Room, { kind: 'majlis', who: [['ahmadOld', 'talk', -150], ['sch0', 'listen', 400]], v: 1, w: 'forty', big: { text: 'NEARLY 40 YEARS', w: 'forty', y: 0.06 } }]],
  101: [[OMap, { focus: 'all', zoom: 5000, routes: { fleet: 'draw' }, pins: ['muscat', 'basra'], v: 0, w: 'fleet', big: { text: 'BASRA 1775', w: 'basra', x: 0.5, y: 0.07 } }]],
  102: [[Oasis, { k: 'dusk', fort: true, fx: 300, v: 3, w: 'rustaq', big: { text: '1783', w: 'seventeen', x: 0.5, y: 0.08 }, tags: [{ text: 'RUSTAQ', x: 0.5, y: 0.8, w: 'rustaq' }] }]],
  103: [[Things, { kind: 'tree', root: 'AHMAD BIN SAID', a: 'OMAN', b: 'ZANZIBAR', c: 'SULTANS', v: 1, w: 'line' }]],
  104: [[OMap, { focus: 'oman', zoom: 2800, pins: ['muscat', 'sohar'], v: 2, w: 'rules', big: { text: '280+ YEARS', w: 'family', x: 0.5, y: 0.07 } }]],
  // 21. the close
  105: [[Siege, { k: 'morning', white: true, camp: false, gate: 0.3, v: 1, w: 'today', name: { name: 'SOHAR FORT', sub: 'today', w: 'sohar' } }]],
  106: [[Siege, { k: 'noon', white: true, camp: false, gate: 0.3, cw: 1500, cy: -560, v: 0, w: 'nothing' }]],
  107: [[Things, { kind: 'scale', l: 'HOLD', r: 'DEAL', lw: 'did', rw: 'or', tilt: 'swing', v: 2, w: 'build' }]],
  108: [[Things, { kind: 'scale', l: 'HOLD', r: 'DEAL', tilt: 'level', v: 0, w: 'both' }]],
  109: [[Siege, { k: 'gold', white: true, camp: false, gate: 'open', cw: 1500, cy: -400, v: 2, w: 'door' }], [STitle, { at: 'state' }]],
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
// any shot over 6.5 s is split: its second half is the same set from another camera (closer, another move)
const LIST: [Shot, number][] = [];
RAW.forEach(([Tm, o, a], i) => {
  const b = i + 1 < RAW.length ? RAW[i + 1][2] : END;
  LIST.push([Tm(o), a]);
  if (b - a > 6.5 && Tm !== STitle) {
    const n = Math.ceil((b - a) / 5.2);
    for (let j = 1; j < n; j++) LIST.push([Tm({ ...o, v: ((o.v ?? 0) + j * 3) % 4, cw: (o.cw ?? 2300) * (j % 2 ? 0.8 : 1.1), cx: (o.cx ?? 0) + (j % 2 ? 180 : -180), big: Tm === Card ? o.big : undefined, name: undefined, stamp: undefined, tags: undefined, split: o.split === 'cue' ? 1 : o.split, gate: typeof o.gate === 'string' ? (o.gate === 'open' ? 1 : 0) : o.gate, flag: typeof o.flag === 'string' && o.flag.includes('>') ? o.flag.split('>')[1] : o.flag, gunsFrom: undefined, fade: undefined, empty: o.fade ? true : o.empty, arrive: undefined, routes: o.routes ? Object.fromEntries(Object.keys(o.routes).map((k) => [k, 1])) : undefined, ship: o.ship ? [o.ship[0], 'end'] : undefined } as O), a + ((b - a) * j) / n]);
  }
});

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#141022' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
