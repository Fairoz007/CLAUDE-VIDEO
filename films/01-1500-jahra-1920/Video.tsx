// The Battle of Jahra 1920: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// (`at`) or half way through the sentence. This film's templates are in jshots.tsx (JFort, JIn, JTown, JFight, JCamp, JBay,
// JMap, JProp, JTitle) and its cast and sets in jkit.tsx; reused: Room and Card (shots.tsx), Desert (qshots.tsx, Al Wajbah).
// Cast keys: salim, mubarak, jaber, ahmadj, duwaish, duaij, dhari, dri, envoy, scholar, secretary, brit, diver, merchant, boy,
// sailor, visitor; kw0.. Kuwaiti men, ik0.. Ikhwan fighters. Abdulaziz Al Saud is never drawn (name card and sealed letter only).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, Room, tw } from './shots';
import { Desert } from './qshots';
import './jkit';
import { JBay, JCamp, JFight, JFort, JIn, JMap, JProp, JTitle, JTown } from './jshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MAJ = { kind: 'majlis', flag: 'none' } as const;
const TENT = { kind: 'tent' } as const;
// map views (QMap units)
const KW = { mx: -880, my: -1250, zoom: 1500 };       // Kuwait and Jahra
const KWS = { mx: -900, my: -1050, zoom: 2400 };      // Kuwait and the south
const ARAB = { mx: -900, my: -500, zoom: 4200 };      // Arabia: Najd to Kuwait

// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 rifle flashes on the dunes around Jahra at dawn)
  1: [[JFight, { mode: 'dawn', v: 0, w: 'rifles', big: { text: 'JAHRA', sub: '10 October 1920', w: 'dawn', y: 0.08 } }], [JFort, { at: 'village', k: 'dawn', dunefire: true, v: 2, cw: 3000 }]],
  2: [[JProp, { kind: 'clock', from: [6, 0], to: [9, 0], bg: '#2A1A20', v: 1, w: 'three', big: { text: '3 HOURS', w: 'hours', y: 0.08 } }], [JFort, { at: 'fort', k: 'morning', enter: 6, v: 0, w: 'fort', stamp: { text: 'ONE FORT LEFT', w: 'mud', y: 0.24 } }]],
  3: [[JFort, { k: 'noon', men: 8, shut: 'cue', open: true, v: 3, w: 'six', big: { count: [0, 600], sub: 'men inside', w: 'hundred', y: 0.08 } }], [JIn, { at: 'well', k: 'noon', ration: true, drop: true, v: 1, w: 'small', who: [['kw3', 'pull', -500], ['kw6', 'watch', 600]] }]],
  4: [[JFort, { k: 'morning', ring: 6, men: 6, v: 1, w: 'thousands', cw: 3200, stamp: { text: 'THOUSANDS', w: 'thousands', y: 0.22 } }]],
  5: [[JMap, { ...KW, pins: ['jahra', 'kuwait'], routes: { out: 'draw' }, v: 2, w: 'thirty', big: { text: '30 KM', w: 'kilometres', y: 0.1 } }], [JTown, { at: 'wall', view: 'gate', k: 'gold', gate: true, v: 0, who: [['kw2', 'stand', -600], ['boy', 'watch', 500]] }]],
  6: [[JFort, { k: 'dusk', ring: 5, men: 6, v: 0, cw: 2800 }], [JTitle, { at: 'wall' }]],
  // 2. a town on the water
  7: [[JTown, { view: 'bay', k: 'morning', sail: true, v: 1, w: 'sea', name: { name: 'KUWAIT TOWN', sub: 'before 1920', w: 'kuwait' } }]],
  8: [[JBay, { k: 'morning', boats: true, town: true, v: 0, w: 'diving', tags: [{ text: 'PEARLS', w: 'pearls', x: 0.3, y: 0.2 }] }], [JBay, { at: 'trading', k: 'gold', boats: true, v: 2, tags: [{ text: 'INDIA', w: 'india', x: 0.55, y: 0.22 }, { text: 'AFRICA', w: 'africa', x: 0.75, y: 0.3 }] }]],
  9: [[JTown, { view: 'wall', wall: false, k: 'noon', camels: true, v: 3, w: 'markets', who: [['merchant', 'talk', -300], ['kw4', 'nod', 200], ['kw11', 'talk', 600]] }]],
  10: [[JMap, { ...KW, pins: ['kuwait', 'jahra'], v: 0, w: 'west' }], [Desert, { at: 'green', fort: false, palms: true, wells: true, k: 'morning', v: 1, camels: 2, name: { name: 'JAHRA', sub: 'an oasis west of Kuwait town', w: 'oasis' } }]],
  11: [[JFort, { k: 'morning', build: 'grow', today: false, houses: true, v: 2, w: 'fort', who: [['kw5', 'dig', -1100], ['kw8', 'carry', -1500]] }], [JFort, { at: 'known', k: 'gold', v: 0, name: { name: 'THE RED FORT', sub: 'al-Qasr al-Ahmar · Jahra, 1890s', w: 'red' } }]],
  // 3. after Mubarak
  12: [[Room, { ...MAJ, v: 0, w: 'mubarak', who: [['mubarak', 'tell', 0, 60, 1.05], ['kw1', 'listen', -650], ['kw9', 'nod', 650]], name: { name: 'MUBARAK AL-SABAH', sub: 'ruler of Kuwait 1896-1915', w: 'alsabah' } }]],
  13: [[Room, { ...MAJ, v: 2, w: 'died', who: [['kw1', 'grieve', -500], ['kw9', 'grieve', 500]], big: { text: '1915', w: 'fifteen', y: 0.08 } }]],
  14: [[Room, { ...MAJ, v: 1, w: 'jaber', who: [['jaber', 'talk', 0, 60, 1.05], ['kw2', 'listen', -650]], name: { name: 'JABER AL-MUBARAK', sub: 'ruler 1915-1917', w: 'jaber' } }], [Room, { at: 'salim', ...MAJ, v: 3, who: [['salim', 'listen', 0, 60, 1.05], ['kw4', 'nod', 650]], big: { text: '1917', w: 'seventeen', y: 0.08 } }]],
  15: [[Room, { ...MAJ, v: 0, w: 'stern', who: [['salim', 'read', 0, 60, 1.05]], name: { name: 'SALIM AL-MUBARAK', sub: 'ruler of Kuwait 1917-1921', w: 'salim' }, tags: [{ text: 'STERN', w: 'stern', x: 0.2, y: 0.25 }, { text: 'DEVOUT', w: 'devout', x: 0.2, y: 0.35 }] }]],
  16: [[JMap, { ...KWS, pins: ['kuwait'], a1913: 0.5, v: 1, w: 'borders', stamp: { text: 'NO AGREED BORDER', w: 'agreed', y: 0.24 } }]],
  // 4. the neighbour in Najd
  17: [[JMap, { ...ARAB, najd: 'on', pins: ['riyadh', 'kuwait'], v: 0, w: 'south' }], [JProp, { at: 'abdulaziz', kind: 'letter', head: 'NAJD', v: 2, name: { name: 'ABDULAZIZ AL SAUD', sub: 'emir of Najd', w: 'abdulaziz' } }]],
  18: [[JCamp, { k: 'morning', hijra: 'grow', riders: 0, v: 1, w: 'settled', who: [['ik2', 'dig', -600], ['ik4', 'carry', -1300]], tags: [{ text: 'HIJAR', w: 'hijar', x: 0.5, y: 0.18 }] }]],
  19: [[JCamp, { k: 'dusk', pray: true, riders: 0, tents: true, v: 0, w: 'ikhwan', stamp: { text: 'THE IKHWAN', w: 'ikhwan', y: 0.2 } }], [JCamp, { at: 'hard', k: 'morning', riders: 4, v: 2 }]],
  20: [[JCamp, { k: 'gold', riders: 3, v: 3, w: 'faisal', who: [['duwaish', 'proud', 200, 280, 1.05]], name: { name: 'FAISAL AL-DUWAISH', sub: 'sheikh of Mutayr', w: 'alduwaish' } }]],
  21: [[Desert, { k: 'gold', fort: false, camels: 4, v: 1, w: 'desert', who: [['ik3', 'walk', -1300]] }], [JMap, { at: 'grazing', ...KWS, najd: 1, pins: ['kuwait'], v: 0 }]],
  // 5. lines on paper
  22: [[Room, { kind: 'council', v: 0, w: 'britain', who: [['brit2', 'read', -350], ['brit', 'talk', 350]], big: { text: '1913', w: 'thirteen', y: 0.08 }, tags: [{ text: 'ANGLO-OTTOMAN CONVENTION', w: 'ottoman', x: 0.5, y: 0.32 }] }]],
  23: [[JMap, { ...KWS, pins: ['kuwait'], a1913: 'on', v: 2, w: 'south', big: { text: '200 KM', w: 'hundred', y: 0.1 } }]],
  24: [[JProp, { kind: 'letter', head: 'NAJD', v: 1, w: 'recognise', stamp: { text: 'NOT RECOGNISED', w: 'recognise', y: 0.3 } }]],
  25: [[JTown, { view: 'bay', k: 'gold', sail: true, v: 0, w: 'salim', who: [['salim', 'point', -300, 300]], big: { text: '1919', w: 'nineteen', y: 0.08 } }], [JMap, { at: 'khor', ...KWS, pins: ['kuwait', 'balbul'], v: 1 }]],
  26: [[JProp, { kind: 'plan', v: 2, w: 'stopped', stamp: { text: 'STOPPED', w: 'stopped', y: 0.3 } }]],
  // 6. the wells
  27: [[JCamp, { k: 'morning', wells: true, riders: 3, v: 1, w: 'wells', big: { text: 'SPRING 1920', w: 'spring', y: 0.08 } }], [JMap, { at: 'qaryat', ...KWS, zoom: 3000, pins: ['kuwait', 'qaryat'], v: 0 }]],
  28: [[JCamp, { k: 'noon', wells: true, hijra: 'grow', riders: 0, v: 2, w: 'building', who: [['ik1', 'dig', -500], ['ik5', 'carry', -1300]] }]],
  29: [[JCamp, { k: 'noon', wells: true, hijra: true, v: 3, w: 'word', who: [['kw2', 'talk', -450], ['ik7', 'listen', 350]] }]],
  30: [[JCamp, { k: 'gold', wells: true, hijra: true, v: 0, w: 'leader', who: [['ik7', 'refuse', 100], ['kw2', 'listen', -500]], stamp: { text: "ONLY ON IBN SAUD'S ORDER", w: 'order', y: 0.24, rot: -6 } }]],
  31: [[Room, { ...MAJ, v: 1, w: 'words', who: [['salim', 'worried', 0, 60, 1.05], ['kw2', 'tell', 600]] }]],
  // 7. Hamd
  32: [[Desert, { k: 'morning', fort: false, riders: 4, rx: -1300, rdx: 420, v: 0, w: 'force', who: [['duaij', 'proud', -600, 260]], name: { name: 'DUAIJ BIN SALMAN AL-SABAH', sub: 'to Hamd', w: 'duaij' } }]],
  33: [[Desert, { k: 'noon', fort: false, riders: 3, men: 4, v: 2, w: 'hundred', big: { text: '100 + 200', sub: 'riders and men on foot', w: 'riders', y: 0.08 } }]],
  34: [[Desert, { k: 'noon', fort: false, riders: 6, ridge: true, rx: -1500, rdx: 500, v: 1, w: 'came', dust: true, big: { count: [0, 2000], sub: 'with al-Duwaish', w: 'thousand', y: 0.08 } }]],
  35: [[JFight, { mode: 'fire', k: 'noon', v: 3, w: 'fighting', big: { text: 'HAMD', sub: 'May 1920', w: 'days', y: 0.08 } }]],
  36: [[Desert, { k: 'dusk', fort: false, riders: 3, rx: 1300, rdx: -380, rdir: -1, v: 0, w: 'returned' }], [JTown, { at: 'news', view: 'gate', k: 'dusk', wall: 'old', who: [['kw4', 'run', 900], ['kw1', 'shock', -500]], stamp: { text: 'DUWAISH IS COMING', w: 'coming', y: 0.24 } }]],
  // 8. a town without a wall
  37: [[JTown, { view: 'bay', k: 'morning', wall: 'old', cw: 3600, v: 0, w: 'grown', tags: [{ text: 'A GROWING TOWN', w: 'grown', x: 0.5, y: 0.18 }] }]],
  38: [[JTown, { view: 'bay', k: 'noon', wall: 'old', cw: 2600, v: 1, w: 'inside', stamp: { text: 'OLD WALL INSIDE', w: 'inside', y: 0.24 } }]],
  39: [[Desert, { k: 'noon', fort: false, v: 2, w: 'open', who: [['boy2', 'watch', -300], ['kw6', 'watch', 200]], tags: [{ text: 'OPEN TO THE DESERT', w: 'open', x: 0.5, y: 0.2 }] }]],
  40: [[JTown, { view: 'wall', wall: false, k: 'gold', crowd: 8, v: 0, w: 'gathered', who: [['salim', 'tell', 0, 250, 1.05]] }], [JTown, { at: 'wall', view: 'wall', wall: false, k: 'gold', crowd: 8, v: 2, stamp: { text: 'A NEW WALL', w: 'wall', y: 0.22 } }]],
  41: [[JTown, { view: 'bay', k: 'dusk', wall: false, lantern: true, hot: true, v: 3, w: 'ramadan', big: { text: 'RAMADAN', sub: 'summer 1920', w: 'ramadan', y: 0.08 } }]],
  // 9. a wall in Ramadan
  42: [[JProp, { kind: 'spade', v: 0, w: 'work', big: { text: '22 MAY 1920', w: 'may', y: 0.08 } }]],
  43: [[JTown, { view: 'wall', wall: 0.15, k: 'morning', work: true, v: 1, w: 'divers', tags: [{ text: 'DIVERS', w: 'divers', x: 0.2, y: 0.2 }, { text: 'MERCHANTS', w: 'merchants', x: 0.4, y: 0.16 }, { text: 'SAILORS', w: 'sailors', x: 0.6, y: 0.2 }, { text: 'BOYS', w: 'boys', x: 0.8, y: 0.16 }] }]],
  44: [[JTown, { view: 'wall', wall: 0.3, k: 'noon', work: true, hot: true, v: 2, w: 'dug', tags: [{ text: 'DIG', w: 'dug', x: 0.3, y: 0.2 }, { text: 'MUD', w: 'mud', x: 0.5, y: 0.16 }, { text: 'STONE', w: 'stones', x: 0.7, y: 0.2 }] }]],
  45: [[JTown, { view: 'wall', wall: 0.45, k: 'night', work: true, lantern: true, v: 0, w: 'night' }], [JTown, { at: 'dawn', view: 'wall', wall: 0.55, k: 'dawn', work: true, v: 3 }]],
  46: [[JProp, { kind: 'coins', v: 1, w: 'money' }], [JTown, { at: 'merchants', view: 'wall', wall: 0.65, k: 'morning', camels: true, v: 2, who: [['merchant', 'talk', -400], ['kw10', 'carry', -1300]] }]],
  47: [[JTown, { view: 'wall', wall: 'grow', k: 'gold', work: true, v: 0, w: 'months', big: { text: '~2 MONTHS', w: 'months', y: 0.08 } }]],
  // 10. the third wall
  48: [[JTown, { view: 'gate', wall: 1, gate: true, gx: 900, k: 'morning', cw: 4200, cy: -350, v: 1, w: 'sea', big: { text: '~6 KM', w: 'kilometres', y: 0.08 } }]],
  49: [[JTown, { view: 'gate', wall: 1, gate: true, gx: 1300, k: 'noon', v: 0, w: 'watchtowers', big: { count: [0, 26], sub: 'towers, as is said', w: 'twenty', y: 0.08 } }]],
  50: [[JTown, { view: 'gate', wall: 1, k: 'dusk', shut: 'cue', lit: true, v: 2, w: 'shut', who: [['kw3', 'guard', -500]], name: { name: 'JAHRA GATE', sub: 'and the Shamiya Gate', w: 'jahra' } }]],
  51: [[Card, { v: 1, glow: '#C8642E', big: { text: '3RD WALL', sub: 'the third wall of Kuwait town, 1920', w: 'third', y: 0.4 } }]],
  52: [[JMap, { ...KW, pins: ['kuwait', 'jahra'], v: 3, w: 'wall', stamp: { text: 'IF JAHRA FALLS', w: 'fell', y: 0.24 } }]],
  // 11. the road to Jahra
  53: [[JTown, { view: 'gate', wall: 1, k: 'morning', v: 0, w: 'news', who: [['kw7', 'run', 1100], ['kw2', 'shock', -400]] }], [JMap, { at: 'north', ...KWS, routes: { north: 'draw' }, pins: ['kuwait'], v: 1 }]],
  54: [[JMap, { ...KWS, zoom: 1900, routes: { north: 1 }, pins: ['wafra', 'subaihiya', 'jahra', 'kuwait'], v: 2, w: 'seventh', tags: [{ text: '7 OCT', w: 'wafra', x: 0.6, y: 0.62 }, { text: '8 OCT', w: 'subaihiya', x: 0.62, y: 0.5 }] }]],
  55: [[JCamp, { k: 'night', riders: 4, v: 1, w: 'four', big: { count: [0, 4000], sub: 'fighters, 500 of them riders', w: 'thousand', y: 0.08 } }]],
  56: [[Room, { ...MAJ, v: 0, w: 'wait', who: [['salim', 'order', 0, 60, 1.05], ['dhari', 'nod', -650], ['kw4', 'listen', 650]] }]],
  57: [[JTown, { view: 'gate', wall: 1, k: 'gold', v: 2, w: 'rode', who: [['salim', 'walk', -900], ['kw1', 'walk', -1150], ['kw5', 'walk', -1400], ['kw8', 'walk', -1650]] }], [JMap, { at: 'meet', ...KW, routes: { out: 'draw' }, pins: ['kuwait', 'jahra'], v: 0 }]],
  // 12. the two forces
  58: [[JFight, { mode: 'dawn', k: 'morning', v: 1, w: 'town', big: { count: [0, 500], sub: 'men from the town', w: 'hundred', y: 0.08 } }]],
  59: [[Desert, { k: 'gold', fort: false, riders: 4, arrive: true, v: 0, w: 'dhari', who: [['dhari', 'proud', -500, 260]], name: { name: 'DHARI BIN TAWALAH', sub: 'Shammar', w: 'dhari' } }], [Desert, { at: 'mubarak', k: 'gold', fort: false, riders: 3, v: 2, who: [['dri', 'proud', 400, 260]], name: { name: "MUBARAK BIN DRI'E", sub: 'Awazim', w: 'mubarak' } }]],
  60: [[Card, { v: 0, glow: '#2E5E7E', big: { text: '1,500 - 3,000', sub: 'vs about 4,000', w: 'fifteen', y: 0.38 }, stamp: { text: 'SOURCES DIFFER', w: 'differ', y: 0.72, rot: -4 } }]],
  61: [[JFort, { k: 'gold', men: 4, houses: true, v: 1, w: 'camped', who: [['kw2', 'sit', -1200, 330], ['kw6', 'talk', -900, 330], ['kw9', 'stand', 1000, 330]] }]],
  62: [[JFight, { mode: 'fires', v: 2, w: 'fires', big: { text: '9 OCTOBER', sub: 'night', w: 'ninth', y: 0.08 } }]],
  // 13. six o'clock
  63: [[JProp, { kind: 'clock', from: [5, 55], to: [6, 0], bg: '#2A1A20', v: 0, w: 'six', big: { text: '6:00 AM', w: 'morning', y: 0.08 } }], [JFight, { at: 'attack', mode: 'advance', k: 'dawn', v: 1 }]],
  64: [[JFight, { mode: 'advance', men: 7, k: 'dawn', v: 0, w: 'side', tags: [{ text: 'MORE THAN ONE SIDE', w: 'side', x: 0.5, y: 0.2 }] }], [Desert, { at: 'riders', k: 'morning', fort: false, riders: 5, arrive: true, dust: true, v: 3, tags: [{ text: 'THE FLANKS', w: 'flanks', x: 0.5, y: 0.2 }] }]],
  65: [[JFight, { mode: 'fallback', k: 'morning', v: 2, w: 'surprise', tags: [{ text: 'SOUTHEAST', w: 'southeast', x: 0.7, y: 0.2 }] }]],
  66: [[JFight, { mode: 'houses', k: 'morning', v: 0, w: 'house' }], [JFight, { at: 'farm', mode: 'fallback', men: 4, k: 'noon', v: 1 }]],
  67: [[JProp, { kind: 'clock', from: [8, 50], to: [9, 0], bg: '#2A1A20', v: 2, w: 'nine', stamp: { text: 'JAHRA FALLS', w: 'fallen', y: 0.3 } }]],
  68: [[JFort, { k: 'noon', enter: 8, open: true, v: 1, w: 'fort', who: [['salim', 'run', -800, 300]] }], [JFort, { at: 'shut', k: 'noon', shut: 'cue', open: true, men: 6, v: 0, big: { count: [0, 600], sub: 'men', w: 'hundred', y: 0.08 } }]],
  // 14. inside the fort
  69: [[JFort, { k: 'noon', men: 5, fs: 1.1, cw: 2000, cy: -520, v: 2, w: 'mud', big: { text: '4.5 M', w: 'metres', y: 0.08 } }]],
  70: [[JIn, { k: 'noon', ration: true, full: 0.6, v: 0, w: 'rooms', tags: [{ text: 'ONE WELL', w: 'well', x: 0.5, y: 0.2 }] }]],
  71: [[JIn, { k: 'noon', ration: true, drop: true, cups: true, v: 1, w: 'little', who: [['kw10', 'wounded', 700], ['kw3', 'pull', -500]] }]],
  72: [[JIn, { k: 'gold', wall: 6, v: 3, w: 'spread', who: [['salim', 'order', 0, 260, 1.05]], tags: [{ text: 'SAVE BULLETS', w: 'bullets', x: 0.25, y: 0.22 }, { text: 'SAVE WATER', w: 'water', x: 0.75, y: 0.22 }] }]],
  73: [[JFort, { k: 'gold', ring: 7, men: 8, cw: 3200, v: 0, w: 'slits' }]],
  // 15. the terms
  74: [[JFort, { k: 'dusk', men: 6, ring: 4, v: 1, w: 'messenger', who: [['envoy', 'walk', -1400, 280]], name: { name: 'MANDIL BIN GHANAYMAN', sub: 'the envoy', w: 'messenger' } }]],
  75: [[JProp, { kind: 'scroll', bg: '#2A1A20', v: 2, w: 'terms', tags: [{ text: 'FAITH AND CUSTOMS', w: 'faith', x: 0.5, y: 0.14 }, { text: 'NO SMOKING', w: 'smoking', x: 0.3, y: 0.84 }, { text: 'THE TURKS', w: 'turks', x: 0.7, y: 0.84 }] }]],
  76: [[JFort, { k: 'dusk', ring: 6, men: 6, v: 3, w: 'refused', stamp: { text: 'OR WE ATTACK', w: 'attacked', y: 0.24 } }]],
  77: [[JIn, { k: 'dusk', wall: 4, v: 0, w: 'replied', who: [['salim', 'refuse', 0, 260, 1.05], ['envoy', 'listen', 650, 260]], stamp: { text: 'WE ARE MUSLIMS', w: 'muslims', y: 0.22 } }]],
  78: [[JIn, { k: 'dusk', wall: 4, v: 2, w: 'proven', who: [['salim', 'tell', -150, 260, 1.05], ['envoy', 'listen', 550, 260]] }]],
  // 16. the night attack
  79: [[JFort, { k: 'night', men: 6, attack: true, v: 0, w: 'attacked', big: { text: 'AFTER SUNSET', w: 'sunset', y: 0.08 } }]],
  80: [[JFort, { k: 'night', attack: true, cw: 2200, v: 2, w: 'crept' }]],
  81: [[JFort, { k: 'night', men: 8, flash: true, v: 1, w: 'fired' }], [JIn, { at: 'towers', k: 'night', wall: 6, v: 3 }]],
  82: [[JFort, { k: 'night', men: 6, flash: true, attack: true, v: 0, w: 'failed', big: { text: '2 - 3 ATTEMPTS', w: 'twice', y: 0.08 } }]],
  83: [[JFort, { k: 'dawn', men: 5, v: 2, w: 'stood' }], [JProp, { at: 'water', kind: 'bucket', drop: true, bg: '#2A1A20', v: 1, stamp: { text: 'WATER RUNNING OUT', w: 'run', y: 0.24 } }]],
  // 17. sails on the bay
  84: [[Room, { ...MAJ, v: 0, w: 'ahmad', who: [['ahmadj', 'listen', 0, 60, 1.05], ['kw7', 'tell', 650]], name: { name: 'AHMAD AL-JABER', sub: 'deputy in Kuwait town', w: 'ahmad' } }]],
  85: [[JBay, { k: 'morning', load: true, town: false, v: 1, w: 'boats' }], [JBay, { at: 'bay', k: 'morning', boats: true, v: 2 }]],
  86: [[Desert, { k: 'morning', fort: false, riders: 5, arrive: true, v: 0, w: 'land', who: [['dhari', 'proud', 500, 260]] }], [JMap, { at: 'dhari', ...KW, routes: { bay: 'draw', out: 'draw' }, pins: ['kuwait', 'jahra'], v: 1 }]],
  87: [[JFort, { k: 'morning', men: 6, sails: true, v: 3, w: 'sails', cw: 3000, big: { text: 'DAY 2', w: 'second', y: 0.08 } }]],
  88: [[JIn, { k: 'morning', wall: 6, v: 1, w: 'spirits', who: [['kw2', 'cheer', -500, 260], ['kw5', 'cheer', 0, 260], ['kw9', 'cheer', 500, 260]] }]],
  // 18. the ruse
  89: [[JFort, { k: 'noon', men: 5, ring: 4, v: 0, w: 'scholars', who: [['scholar', 'walk', -1300, 280]], name: { name: 'UTHMAN BIN SULAYMAN', sub: 'a scholar of the Ikhwan', w: 'uthman' } }]],
  90: [[JIn, { k: 'noon', v: 2, w: 'accepted', who: [['salim', 'nod', -200, 260, 1.05], ['scholar', 'talk', 500, 260]] }], [JIn, { at: 'lifted', k: 'noon', v: 0, who: [['salim', 'watch', 0, 260, 1.05]] }]],
  91: [[Room, { kind: 'tent', v: 1, w: 'secretary', who: [['secretary', 'read', -200], ['salim', 'point', 400]] }], [JProp, { at: 'condition', kind: 'letter', head: '', v: 3, stamp: { text: 'ON ONE CONDITION', w: 'condition', y: 0.3 } }]],
  92: [[JFort, { k: 'gold', men: 6, ring: 5, leave: true, v: 2, w: 'withdrew', big: { text: '12 OCTOBER', w: 'twelfth', y: 0.08 } }], [JMap, { at: 'subaihiya', ...KWS, zoom: 1900, routes: { south: 0 }, pins: ['jahra', 'subaihiya'], v: 0 }]],
  93: [[JFort, { k: 'dusk', men: 4, v: 1, w: 'over' }], [Card, { at: 'hundreds', v: 2, glow: '#7A2A2A', big: { text: 'HUNDREDS', sub: 'lost on both sides · sources differ', w: 'hundreds', y: 0.4 } }]],
  // 19. planes and the treaty
  94: [[JCamp, { k: 'morning', riders: 3, v: 0, w: 'close', who: [['envoy', 'walk', -1200]] }]],
  95: [[Room, { ...MAJ, v: 1, w: 'britain', who: [['salim', 'tell', -200, 60, 1.05], ['brit', 'listen', 500]] }], [JBay, { at: 'warships', k: 'morning', warships: 2, town: true, v: 0, big: { text: '21 OCTOBER', w: 'twenty', y: 0.08 } }]],
  96: [[JCamp, { k: 'noon', riders: 3, plane: true, v: 2, w: 'dropped', tags: [{ text: 'WARNING', w: 'warning', x: 0.5, y: 0.2 }] }]],
  97: [[JCamp, { k: 'gold', riders: 4, leave: true, v: 1, w: 'withdrew' }], [JMap, { at: 'najd', ...KWS, zoom: 3200, routes: { south: 'draw' }, pins: ['subaihiya', 'riyadh'], v: 0 }]],
  98: [[Room, { ...MAJ, v: 3, w: 'died', who: [['kw1', 'grieve', -500], ['kw9', 'grieve', 500]], big: { text: 'FEBRUARY 1921', w: 'february', y: 0.08 } }], [Room, { at: 'ahmad', ...MAJ, v: 0, who: [['ahmadj', 'talk', 0, 60, 1.05], ['kw4', 'nod', 650]] }]],
  99: [[Room, { ...TENT, v: 1, w: 'uqair', who: [['brit', 'point', -300], ['kw2', 'listen', 500]], big: { text: 'UQAIR 1922', w: 'uqair', y: 0.08 }, stamp: { text: "KUWAIT'S RULER ABSENT", w: 'ruler', y: 0.3, rot: -5 } }]],
  100: [[JMap, { ...KWS, a1913: 1, a1922: 'on', cut: 'lost', pins: ['kuwait'], v: 2, w: 'lost', big: { text: '-2/3', sub: 'of the 1913 area', w: 'thirds', y: 0.1 } }]],
  // 20. the close
  101: [[JTown, { view: 'bay', wall: 1, k: 'noon', cw: 3400, v: 0, w: 'grew', big: { text: 'OIL', w: 'oil', y: 0.08 } }]],
  102: [[JTown, { view: 'gate', wall: 0.35, gate: false, k: 'noon', v: 2, w: 'pulled', big: { text: '1957', w: 'fifty', y: 0.08 } }], [JTown, { at: 'gates', view: 'gate', wall: 1, gate: true, k: 'clear', v: 1, tags: [{ text: 'THE GATES STILL STAND', w: 'gates', x: 0.5, y: 0.2 }] }]],
  103: [[JFort, { k: 'noon', today: true, houses: false, v: 3, w: 'stands', who: [['visitor', 'walk', -1500, 300]], name: { name: 'THE RED FORT', sub: 'Jahra, today', w: 'red' } }]],
  104: [[JTown, { view: 'wall', wall: 0.9, k: 'gold', work: true, crowd: 6, v: 0, w: 'remember' }]],
  105: [[JTown, { view: 'gate', wall: 1, gate: true, k: 'gold', v: 1, w: 'wall', big: { text: '2 MONTHS', w: 'months', y: 0.08 } }], [JFort, { at: 'fort', k: 'dusk', men: 6, v: 2, big: { text: '3 DAYS', w: 'days', y: 0.08 } }]],
  106: [[JFort, { k: 'dusk', men: 6, ring: 5, v: 0, w: 'mud', cw: 2800 }], [JTitle, { at: 'people' }]],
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
