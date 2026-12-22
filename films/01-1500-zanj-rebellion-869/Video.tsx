// The Zanj Rebellion 869-883: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// (o.at) or half way through the sentence, so it follows the real voice; any shot still longer than 6.5 s is split into the same
// set from another camera. This film's templates are in znkit.tsx (Salt, Marsh, Mukhtara, Port, Hall, ZMap, ZProp); Room, Card
// and Title come from shots.tsx; Walled and QProp from the Qarmatians kit (qmshots.tsx).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, Room, Title, tw } from './shots';
import { Walled } from './qmshots';
import { Hall, Marsh, Mukhtara, Port, Salt, ZMap, ZProp } from './znkit';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MJ = { kind: 'majlis', noFlag: true, noShips: true };
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the workers are already scraping the salt under a hard sun)
  1: [[Salt, { k: 'noon', mode: 'work', nw: 8, over: true, mound: 'grow', v: 0, cw: 3000, w: 'salt' }], [Walled, { at: 'terrify', k: 'dusk', city: 'basra', burn: true, w: 'terrify', v: 2, big: { text: '14 YEARS', w: 'fourteen', x: 0.5, y: 0.08 } }]],
  2: [[Salt, { k: 'gold', mode: 'work', nw: 6, mound: 0.9, v: 1, cw: 2400, cy: -460, w: 'eleven', big: { text: '869', sub: 'more than 1,150 years ago', w: 'eleven', x: 0.75, y: 0.08 } }]],
  3: [[Walled, { k: 'dusk', city: 'basra', burn: true, w: 'burned', v: 3, name: { name: 'BASRA', sub: 'the richest port of the Gulf', w: 'basra' } }]],
  4: [[ZMap, { focus: 'iraq', pins: ['basra', 'baghdad'], routes: { tigris: 'draw' }, v: 0, w: 'came', big: { text: '80 KM', w: 'eighty', x: 0.7, y: 0.1 } }]],
  5: [[Salt, { k: 'dusk', mode: 'stop', nw: 7, speaker: true, spX: 200, cw: 1900, cy: -560, v: 2, w: 'stranger', stamp: { text: 'WHO WAS HE?', w: 'argue', y: 0.26 } }]],
  6: [[Title, { ar: 'ثورة الزنج', en: 'THE ZANJ REBELLION · 869-883', v: 0 }]],
  // 2. the land of salt
  7: [[Salt, { k: 'noon', mode: 'empty', palms: true, mound: 0.25, cw: 3200, v: 1, w: 'crust', tags: [{ text: 'SALT FLATS (SIBAKH)', x: 0.5, y: 0.16, w: 'salty' }] }]],
  8: [[Salt, { k: 'morning', mode: 'empty', mound: 0.3, field: true, cw: 2600, v: 3, w: 'fields', who: [['merchant', 'point', -700], ['merchant2', 'nod', -380]] }]],
  9: [[Port, { k: 'gold', place: 'basra', dhows: 3, mosque: false, v: 0, w: 'thousands', who: [['z0', 'walk', -1400], ['z1', 'walk', -1200], ['z2', 'walk', -1000], ['over', 'point', 700]] }], [Salt, { at: 'east', k: 'gold', mode: 'work', nw: 7, mound: 0.7, v: 2, cw: 2600, name: { name: 'THE ZANJ', sub: 'many from East Africa', w: 'zanj' } }]],
  10: [[Salt, { k: 'noon', mode: 'work', nw: 9, mound: 'grow', v: 1, cw: 2200, cy: -440, w: 'scraped', tags: [{ text: 'SCRAPE', x: 0.25, y: 0.18, w: 'scraped' }, { text: 'CARRY', x: 0.5, y: 0.18, w: 'carried' }, { text: 'PILE', x: 0.75, y: 0.18, w: 'piled' }] }]],
  11: [[Salt, { k: 'gold', mode: 'work', nw: 6, mound: 1, field: true, w: 'land', v: 0, cw: 2800, who: [['merchant', 'proud', 1300]] }]],
  12: [[ZProp, { kind: 'bowl', v: 1, w: 'handfuls', tags: [{ text: 'FLOUR', x: 0.3, y: 0.2, w: 'flour' }, { text: 'SAWIQ', x: 0.5, y: 0.14, w: 'sawiq' }, { text: 'DATES', x: 0.72, y: 0.2, w: 'dates' }], name: { name: 'AL-TABARI', sub: 'historian, died 923', w: 'altabari' } }]],
  13: [[Hall, { throne: 'mutamid', talk: true, v: 2, w: 'palaces', who: [['turk1', 'nod', -600], ['courtier', 'listen', 560]] }]],
  // 3. a tired caliphate
  14: [[Hall, { throne: 'empty', dim: true, v: 0, w: 'weakest', who: [['turk2', 'stand', -500], ['turk3', 'stand', 500]], name: { name: 'THE ABBASID CALIPHATE', sub: 'Samarra and Baghdad', w: 'abbasid' } }]],
  15: [[ZProp, { kind: 'names', names: ['AL-MUTAWAKKIL · 861', "AL-MUSTA'IN · 866", "AL-MU'TAZZ · 869", 'AL-MUHTADI · 870'], v: 1, w: 'four' }]],
  16: [[Hall, { throne: 'mutamid', v: 3, w: 'raised', who: [['turk1', 'order', -520], ['turk2', 'point', 560], ['turk3', 'proud', 900]], tags: [{ text: 'TURKISH COMMANDERS', x: 0.5, y: 0.16, w: 'turkish' }] }]],
  17: [[ZProp, { kind: 'chest', v: 0, w: 'empty', glow: '#8A929C', tags: [{ text: 'EMPTY TREASURY', x: 0.5, y: 0.16, w: 'treasury' }] }], [Walled, { at: 'soldiers', k: 'gold', city: 'baghdad', gate: 'shut', v: 1, who: [['a0', 'angry', -700], ['a1', 'raise', -450], ['a2', 'angry', -200], ['a3', 'point', 100]], tags: [{ text: 'NO PAY', x: 0.5, y: 0.16, w: 'pay' }] }]],
  18: [[Card, { v: 2, glow: '#C8642E', big: { text: 'CHANCE', sub: 'a rare one', w: 'rare', y: 0.38 } }]],
  // 4. the mysterious man
  19: [[Room, { ...MJ, who: [['ali', 'proud', 0]], cw: 1500, v: 1, w: 'ali', name: { name: 'ALI IBN MUHAMMAD', sub: 'appears in the 860s', w: 'ali' } }]],
  20: [[ZMap, { focus: 'wide', pins: ['rayy', 'samarra', 'basra'], ring: ['rayy'], v: 0, w: 'rayy', tags: [{ text: 'ARAB FATHER', x: 0.5, y: 0.16, w: 'arab' }] }]],
  21: [[Hall, { throne: 'empty', v: 2, w: 'samarra', who: [['ali', 'talk', -400], ['servant', 'listen', -100], ['turk3', 'nod', 400]], name: { name: 'SAMARRA', sub: "the caliphs' palace city", w: 'samarra' } }]],
  22: [[ZProp, { kind: 'tree', v: 1, w: 'doubted', stamp: { text: 'CLAIMED', w: 'claimed', y: 0.3, x: 0.72 } }]],
  23: [[ZProp, { kind: 'stars', v: 2, w: 'stars', tags: [{ text: 'POET', x: 0.25, y: 0.2, w: 'poet' }, { text: 'SPEAKER', x: 0.5, y: 0.14, w: 'speaker' }, { text: 'STARS', x: 0.75, y: 0.2, w: 'stars' }] }]],
  24: [[Room, { ...MJ, cw: 2000, v: 3, w: 'angry', who: [['ali', 'tell', 0], ['b1', 'listen', -550], ['b3', 'angry', 500], ['b5', 'nod', 800]] }]],
  // 5. first try in Bahrayn
  25: [[ZMap, { focus: 'gulf', pins: ['basra', 'bahrayn'], routes: { bahR: 'draw' }, v: 1, w: 'bahrayn', big: { text: '863', w: 'eight', x: 0.5, y: 0.08 } }]],
  26: [[Room, { kind: 'tent', cw: 2000, v: 0, w: 'gathered', who: [['ali', 'talk', -300], ['q1', 'listen', 200], ['q2', 'nod', 480], ['q3', 'nod', 760]] }], [ZProp, { at: 'taxes', kind: 'ledger', v: 2 }]],
  27: [[Walled, { k: 'night', city: 'kufa', gate: 'shut', v: 3, w: 'turned', who: [['ali', 'flee', 300], ['q4', 'angry', -400], ['q5', 'point', -700]], fleeDir: 1 }]],
  28: [[Port, { k: 'dusk', place: 'basra', dhows: 2, crowd: 4, v: 1, w: 'basra', who: [['ali', 'talk', -600], ['guard', 'order', 900]], stamp: { text: 'FAILED', w: 'failed', y: 0.24 } }], [Walled, { at: 'jailed', k: 'night', city: 'basra', gate: 'shut', v: 0, who: [['guard', 'guard', -200], ['ali', 'grieve', 200]], tags: [{ text: 'JAILED', x: 0.3, y: 0.18, w: 'jailed' }, { text: 'RELEASED', x: 0.7, y: 0.24, w: 'released' }] }]],
  29: [[Salt, { k: 'dusk', mode: 'work', nw: 7, mound: 0.8, v: 2, cw: 2800, who: [['ali', 'watch', -1700, 300, 1]], w: 'nothing', stamp: { text: 'NOTHING TO LOSE', w: 'lose', y: 0.24 } }]],
  // 6. the promise
  30: [[Salt, { k: 'gold', mode: 'work', nw: 8, mound: 0.9, v: 0, cw: 3000, who: [['ali', 'walk', -1900, 300, 1]], w: 'salt', big: { text: '869', sub: 'September', w: 'september', x: 0.75, y: 0.07 } }]],
  31: [[Salt, { k: 'gold', mode: 'stop', nw: 8, speaker: true, spX: 0, banner: 'raise', v: 1, cw: 2600, w: 'banner' }]],
  32: [[Salt, { k: 'gold', mode: 'stop', nw: 7, speaker: true, spX: 0, banner: true, v: 2, cw: 2000, cy: -600, w: 'promised', tags: [{ text: 'FREEDOM', x: 0.25, y: 0.18, w: 'freedom' }, { text: 'WEALTH', x: 0.5, y: 0.12, w: 'wealth' }, { text: 'HOUSES', x: 0.75, y: 0.18, w: 'houses' }] }], [Salt, { at: 'masters', k: 'gold', mode: 'stop', nw: 8, speaker: true, spX: 0, banner: true, v: 0, cw: 3000, stamp: { text: 'SLAVES → MASTERS', w: 'masters', y: 0.26 } }]],
  33: [[Salt, { k: 'gold', mode: 'stop', nw: 6, speaker: true, spX: 0, banner: true, oath: true, v: 3, cw: 1600, cy: -640, w: 'swore' }]],
  34: [[Salt, { k: 'gold', mode: 'drop', nw: 9, speaker: true, spX: 0, banner: true, v: 1, cw: 3200, w: 'dropped', big: { text: '1,000s', w: 'thousands', x: 0.75, y: 0.07 } }]],
  35: [[Salt, { k: 'dusk', mode: 'join', nw: 10, speaker: true, spX: 0, banner: true, v: 0, cw: 3000, w: 'master', name: { name: 'SAHIB AL-ZANJ', sub: 'the Master of the Zanj', w: 'master' } }]],
  // 7. first victories
  36: [[Marsh, { k: 'morning', v: 1, cw: 2600, w: 'sticks', who: [['zf0', 'raise', -700], ['z1', 'cheer', -400], ['zf2', 'raise', -100], ['z3', 'cheer', 250], ['zf4', 'raise', 600]], tags: [{ text: 'STICKS', x: 0.25, y: 0.18, w: 'sticks' }, { text: 'HOES', x: 0.5, y: 0.12, w: 'hoes' }, { text: 'FEW SWORDS', x: 0.75, y: 0.18, w: 'swords' }] }]],
  37: [[Marsh, { k: 'gold', part: true, w: 'reeds', v: 2, cw: 2400 }]],
  38: [[Marsh, { k: 'night', torches: true, raiders: 5, v: 0, w: 'night' }], [Marsh, { at: 'vanished', k: 'morning', v: 3, empty: true }]],
  39: [[Marsh, { k: 'gold', boats: 3, zf: true, boatDir: 1, v: 1, w: 'beat', tags: [{ text: 'OCTOBER 869', x: 0.5, y: 0.14, w: 'month' }] }], [Marsh, { at: 'battle', k: 'gold', retreat: true, boats: 2, v: 0, w: 'boats', stamp: { text: 'BASRA FORCE BEATEN', w: 'boats', y: 0.26 } }]],
  40: [[Hall, { throne: 'mutamid', v: 2, w: 'notice', who: [['herald', 'tell', -500], ['turk1', 'shock', 500]] }]],
  // 8. al-Ubulla and al-Ahwaz
  41: [[ZMap, { focus: 'south', pins: ['basra', 'ubulla', 'qurna'], v: 0, w: 'alubulla', big: { text: '870', sub: 'June', w: 'june', x: 0.25, y: 0.08 } }], [Port, { at: 'port', k: 'dusk', place: 'ubulla', dhows: 3, v: 1, name: { name: 'AL-UBULLA', sub: 'the old port of Basra', w: 'port' } }]],
  42: [[Port, { k: 'dusk', place: 'ubulla', dhows: 3, burn: true, v: 2, w: 'burned' }]],
  43: [[ZMap, { focus: 'south', pins: ['basra', 'ahwaz'], routes: { ahwaz: 'draw' }, v: 3, w: 'alahwaz', big: { text: '871', w: 'next', x: 0.7, y: 0.1 } }]],
  44: [[ZMap, { focus: 'south', pins: ['basra', 'ubulla', 'ahwaz'], ring: ['basra'], v: 0, w: 'surrounded', stamp: { text: 'ALONE', w: 'alone', y: 0.26 } }]],
  // 9. the blockade of Basra
  45: [[Port, { k: 'morning', place: 'basra', dhows: 4, crowd: 6, scholars: true, v: 1, w: 'learning', name: { name: 'BASRA', sub: 'city of learning and trade', w: 'basra' }, tags: [{ text: 'INDIA', x: 0.3, y: 0.18, w: 'india' }, { text: 'CHINA', x: 0.7, y: 0.18, w: 'china' }] }]],
  46: [[Room, { ...MJ, cw: 2000, v: 2, w: 'alkhalil', who: [['scholar', 'read', -500], ['durayd', 'listen', 0], ['poet', 'nod', 500]], tags: [{ text: 'AL-KHALIL (OMANI)', x: 0.3, y: 0.16, w: 'alkhalil' }, { text: 'SIBAWAYH', x: 0.55, y: 0.24, w: 'sibawayh' }, { text: 'AL-JAHIZ', x: 0.78, y: 0.16, w: 'aljahiz' }] }]],
  47: [[Marsh, { k: 'dusk', fire: true, boats: 2, zf: true, v: 0, w: 'cut', tags: [{ text: 'ROADS CUT', x: 0.3, y: 0.18, w: 'roads' }, { text: 'VILLAGES BURNED', x: 0.7, y: 0.24, w: 'villages' }] }]],
  48: [[Port, { k: 'dusk', place: 'basra', dhows: 1, crowd: 6, thin: true, v: 3, w: 'hungry', tags: [{ text: 'HUNGER', x: 0.25, y: 0.18, w: 'hungry' }, { text: 'DISEASE', x: 0.5, y: 0.12, w: 'disease' }, { text: 'FIGHTING', x: 0.75, y: 0.18, w: 'fought' }] }]],
  49: [[Room, { kind: 'tent', cw: 2000, v: 1, w: 'set', who: [['ali', 'order', -200], ['zcmd', 'listen', 300], ['zf1', 'nod', 600]], big: { text: '871', sub: 'late summer', w: 'summer', x: 0.75, y: 0.07 } }]],
  50: [[ZProp, { kind: 'moon', v: 0, w: 'eclipse', tags: [{ text: 'IT IS SAID', x: 0.5, y: 0.82, w: 'said' }] }]],
  // 10. the black days of Basra
  51: [[Walled, { k: 'dawn', city: 'basra', gate: 'open', v: 1, w: 'entered', who: [['zf0', 'charge', -1500], ['zf1', 'charge', -1300], ['zf2', 'charge', -1100], ['zf3', 'charge', 1500], ['zf4', 'charge', 1300]], big: { text: '871', sub: 'a Friday in September', w: 'friday', x: 0.75, y: 0.07 } }]],
  52: [[Walled, { k: 'gold', city: 'basra', burn: true, v: 2, w: 'palace' }], [Port, { at: 'fire', k: 'dusk', place: 'basra', dhows: 0, mosqueSmoke: true, v: 0, w: 'mosque', tags: [{ text: 'THE GREAT MOSQUE', x: 0.5, y: 0.16, w: 'mosque' }] }]],
  53: [[Port, { k: 'dusk', place: 'basra', dhows: 0, leave: true, mosque: true, v: 3, w: 'fled', big: { text: '3 DAYS', w: 'three', x: 0.5, y: 0.08 } }]],
  54: [[Port, { k: 'gold', place: 'basra', dhows: 0, crier: true, crowd: 8, v: 1, w: 'crier', tags: [{ text: 'SAFETY!', x: 0.5, y: 0.16, w: 'safety' }] }]],
  55: [[Port, { k: 'dusk', place: 'basra', dhows: 0, crier: true, crowd: 8, v: 2, w: 'trick', stamp: { text: 'A TRAP', w: 'trick', y: 0.26 } }], [Port, { at: 'most', k: 'dusk', place: 'basra', dhows: 0, empty: true, v: 0 }]],
  56: [[Card, { v: 3, glow: '#5A4A8A', big: { text: 'HOW MANY?', w: 'exact', y: 0.38 } }], [ZProp, { at: 'almasudis', kind: 'masudi', v: 1, stamp: { text: 'EXAGGERATED', w: 'exaggeration', y: 0.72, x: 0.6 } }]],
  57: [[Card, { v: 0, glow: '#8E2638', big: { text: '10,000+', sub: 'a modern estimate', w: 'but', y: 0.38 } }]],
  // 11. what Basra lost
  58: [[ZProp, { kind: 'book', title: 'BASRA', sub: 'its scholars and writers', v: 1, w: 'scholars' }]],
  59: [[ZMap, { focus: 'gulf', pins: ['basra', 'oman'], routes: { oman: 'draw' }, v: 2, w: 'oman', name: { name: 'IBN DURAYD', sub: 'scholar of language', w: 'durayd' } }]],
  60: [[ZProp, { kind: 'poem', v: 3, w: 'poem', name: { name: 'IBN AL-RUMI', sub: 'poet', w: 'alrumi' } }]],
  61: [[Port, { k: 'dusk', place: 'basra', dhows: 0, crowd: 7, cw: 3800, cy: -420, v: 0, w: 'sold', who: [['zcmd', 'point', 900]], stamp: { text: 'SOLD', w: 'sold', y: 0.26 } }]],
  62: [[ZProp, { kind: 'scale', l: 'OPPRESSED', r: 'OPPRESSORS', tilt: 'r', v: 1, w: 'unjust' }]],
  // 12. al-Mukhtara
  63: [[ZMap, { focus: 'basra', pins: ['basra', 'mukhtara'], ring: ['mukhtara'], v: 2, w: 'capital', tags: [{ text: 'ABU AL-KHASIB CANAL', x: 0.5, y: 0.16, w: 'canal' }] }]],
  64: [[Mukhtara, { k: 'gold', rise: 'cue', v: 0, w: 'called', name: { name: 'AL-MUKHTARA', sub: 'the chosen city', w: 'almukhtara' } }]],
  65: [[Mukhtara, { k: 'gold', v: 1, cw: 2600, cx: 600, w: 'walls', tags: [{ text: 'WALLS', x: 0.25, y: 0.18, w: 'walls' }, { text: 'PALACES', x: 0.45, y: 0.12, w: 'palaces' }, { text: 'MOSQUE', x: 0.65, y: 0.18, w: 'mosque' }, { text: 'CANALS', x: 0.85, y: 0.12, w: 'canals' }] }]],
  66: [[Marsh, { k: 'gold', boats: 2, zf: true, v: 3, w: 'walls', tags: [{ text: 'THE REAL WALLS', x: 0.5, y: 0.16, w: 'real' }] }]],
  67: [[Room, { ...MJ, cw: 2000, v: 2, w: 'palaces', who: [['zcmd', 'proud', -200], ['servant', 'listen', 300], ['b4', 'listen', 600]] }], [Salt, { at: 'own', k: 'dusk', mode: 'work', nw: 6, mound: 0.8, v: 1, cw: 2600, who: [['zcmd', 'point', 1300]], stamp: { text: 'THE CIRCLE TURNS', w: 'own', y: 0.26 } }]],
  // 13. armies sink in the mud
  68: [[Marsh, { k: 'noon', soldiers: 6, v: 0, w: 'army', tags: [{ text: 'ARMY AFTER ARMY', x: 0.5, y: 0.16, w: 'army' }] }]],
  69: [[Marsh, { k: 'noon', horse: true, v: 1, w: 'horses' }], [Marsh, { at: 'ships', k: 'noon', big: true, boats: 2, zf: true, v: 2 }]],
  70: [[Card, { v: 3, glow: '#2E5E7E', big: { text: '872', sub: "Abu Ahmad's campaign fails", w: 'eight', y: 0.38 } }]],
  71: [[ZMap, { focus: 'iraq', zoom: 4200, mx: 600, pins: ['baghdad', 'basra', 'ahwaz'], routes: { saffar: 'draw' }, v: 0, w: 'east', name: { name: "YA'QUB IBN AL-LAYTH", sub: 'the Saffarid', w: 'yaqub' } }]],
  72: [[ZMap, { focus: 'iraq', pins: ['basra', 'wasit', 'mukhtara'], marsh: 'grow', v: 1, w: 'spread' }]],
  // 14. near Baghdad
  73: [[ZMap, { focus: 'iraq', pins: ['basra', 'wasit'], ring: ['wasit'], v: 2, w: 'wasit', big: { text: '879', w: 'eight', x: 0.7, y: 0.1 } }]],
  74: [[ZMap, { focus: 'north', pins: ['wasit', 'baghdad'], routes: { tigris: 'draw' }, v: 3, w: 'tigris', big: { text: '80 KM', w: 'eighty', x: 0.7, y: 0.1 } }]],
  75: [[Walled, { k: 'dusk', city: 'baghdad', gate: 'shut', v: 0, w: 'feared', who: [['b0', 'scared', -600], ['w1', 'scared', -300], ['b2', 'watch', 300], ['a1', 'guard', 650]] }]],
  76: [[Card, { v: 1, glow: '#C8642E', big: { text: '10 YEARS', w: 'ten', y: 0.38 } }]],
  77: [[Room, { kind: 'council', cw: 1900, v: 2, w: 'change', papers: true, who: [['muwaffaq', 'point', -200], ['turk2', 'listen', 400]] }]],
  // 15. al-Muwaffaq
  78: [[Hall, { throne: 'mutamid', v: 0, w: 'ruler', who: [['muwaffaq', 'proud', -560], ['turk1', 'stand', 600]], name: { name: 'ABU AHMAD AL-MUWAFFAQ', sub: "regent, brother of al-Mu'tamid", w: 'almuwaffaq' } }]],
  79: [[Room, { kind: 'council', cw: 1700, v: 1, w: 'patient', papers: true, who: [['muwaffaq', 'read', 0]], tags: [{ text: 'LEARNED FROM 872', x: 0.5, y: 0.16, w: 'learned' }] }]],
  80: [[Room, { kind: 'tent', cw: 1900, v: 2, w: 'son', who: [['muwaffaq', 'talk', -300], ['abbas', 'nod', 300]], name: { name: 'ABU AL-ABBAS', sub: "later the caliph al-Mu'tadid", w: 'alabbas' } }]],
  81: [[Marsh, { k: 'morning', galleys: 3, v: 3, w: 'ships', tags: [{ text: 'LIGHT SHIPS', x: 0.5, y: 0.16, w: 'light' }] }]],
  82: [[ZMap, { focus: 'iraq', pins: ['baghdad', 'wasit', 'mukhtara'], routes: { abbas: 'draw' }, v: 0, w: 'joined', big: { text: '880', w: 'eight', x: 0.7, y: 0.1 } }]],
  83: [[ZMap, { focus: 'iraq', zoom: 2400, mx: -200, my: -500, pins: ['mania', 'mansura', 'wasit'], black: ['mania', 'mansura'], v: 1, w: 'almania' }]],
  // 16. a city facing a city
  84: [[Mukhtara, { k: 'morning', siege: true, v: 2, w: 'reached', big: { text: '881', sub: 'February', w: 'february', x: 0.75, y: 0.07 } }]],
  85: [[Mukhtara, { k: 'gold', town2: 'rise', cx: -200, v: 0, w: 'built', name: { name: 'AL-MUWAFFAQIYYA', sub: 'a city built for the siege', w: 'almuwaffaqiyya' } }]],
  86: [[Mukhtara, { k: 'gold', town2: true, ships: 4, cx: -300, cw: 3400, v: 1, w: 'ships', tags: [{ text: 'MARKETS', x: 0.25, y: 0.18, w: 'markets' }, { text: 'STOREHOUSES', x: 0.5, y: 0.12, w: 'storehouses' }, { text: 'FOOD', x: 0.75, y: 0.18, w: 'food' }] }]],
  87: [[Mukhtara, { k: 'dusk', town2: true, galleys: 3, siege: true, v: 3, w: 'cut', tags: [{ text: 'FOOD CUT OFF', x: 0.6, y: 0.16, w: 'food' }] }]],
  88: [[Mukhtara, { k: 'dusk', town2: true, siege: true, v: 0, w: 'siege', big: { text: '2½ YEARS', w: 'two', y: 0.07 } }]],
  // 17. the weapon of amnesty
  89: [[Room, { kind: 'tent', cw: 1900, v: 1, w: 'amnesty', who: [['muwaffaq', 'tell', 0], ['herald', 'listen', 400]], stamp: { text: 'AMNESTY', w: 'amnesty', y: 0.26 } }]],
  90: [[Mukhtara, { k: 'gold', town2: true, crossing: true, v: 2, w: 'pardoned', who: [['herald', 'talk', -900], ['r0', 'cheer', -600]] }], [ZProp, { at: 'clothes', kind: 'robes', v: 0 }]],
  91: [[Mukhtara, { k: 'gold', amnesty: true, watchers: true, cw: 3000, v: 1, w: 'shown' }]],
  92: [[Mukhtara, { k: 'gold', crossing: true, town2: true, v: 3, w: 'two', big: { count: [0, 2000], sub: 'took the amnesty in 881', w: 'two', y: 0.07 } }]],
  93: [[Room, { kind: 'tent', cw: 1900, v: 0, w: 'freedom', who: [['r1', 'cheer', -350], ['muwaffaq', 'nod', 250], ['r2', 'cheer', 600]] }]],
  // 18. the fall
  94: [[ZMap, { focus: 'basra', pins: ['mukhtara', 'basra'], black: ['mukhtara'], v: 1, w: 'western', big: { text: '883', sub: 'spring', w: 'spring', x: 0.25, y: 0.08 }, tags: [{ text: 'WEST SIDE FALLS', x: 0.6, y: 0.75, w: 'fell' }] }]],
  95: [[Mukhtara, { k: 'dusk', ladders: true, smoke: true, galleys: 3, east: true, v: 2, w: 'entered', big: { text: '883', sub: 'August', w: 'august', x: 0.75, y: 0.07 } }]],
  96: [[Mukhtara, { k: 'dusk', smoke: true, cw: 2400, cx: 700, v: 0, w: 'house', who: [['zf0', 'raise', -500], ['a0', 'raise', 0], ['zf1', 'raise', 450]] }]],
  97: [[Hall, { throne: 'empty', dim: true, v: 3, w: 'killed', who: [['a2', 'guard', -600], ['abbas', 'watch', 550]], stamp: { text: '883', w: 'killed', y: 0.24 } }]],
  98: [[Port, { k: 'morning', place: 'baghdad', parade: true, dhows: 0, mosque: true, v: 1, w: 'parade', big: { text: '883', sub: 'November', w: 'november', x: 0.75, y: 0.07 }, name: { name: 'BAGHDAD', sub: 'the victory parade', w: 'baghdad' } }]],
  99: [[Card, { v: 2, glow: '#2F6B55', big: { text: '869-883', sub: '14 years', w: 'fourteen', y: 0.38 } }]],
  // 19. what remained
  100: [[Port, { k: 'peach', place: 'basra', dhows: 1, crowd: 2, v: 0, w: 'wounded', tags: [{ text: 'NEVER FULLY RECOVERED?', x: 0.5, y: 0.16, w: 'recovered' }] }]],
  101: [[Salt, { k: 'peach', mode: 'empty', mound: 0.4, palms: true, v: 3, cw: 3000, w: 'plantations', stamp: { text: 'NO MORE GREAT PLANTATIONS?', w: 'plantations', y: 0.26, x: 0.6 } }]],
  102: [[ZMap, { focus: 'gulf', pins: ['basra', 'bahrayn'], ring: ['bahrayn'], v: 1, w: 'qarmatians', name: { name: 'THE QARMATIANS', sub: 'Bahrayn, a few years later', w: 'qarmatians' } }], [ZMap, { at: 'same', focus: 'gulf', pins: ['basra', 'bahrayn'], routes: { bahR: 1 }, v: 2, tags: [{ text: 'THE SAME LAND', x: 0.5, y: 0.16, w: 'same' }] }]],
  103: [[ZProp, { kind: 'scale', l: 'AFRICAN SLAVES?', r: 'ALL THE POOR?', tilt: 'swing', v: 2, w: 'argue' }]],
  104: [[Salt, { k: 'dusk', mode: 'stop', nw: 5, speaker: true, spX: 0, banner: true, cw: 1800, cy: -600, v: 0, w: 'liberator', tags: [{ text: 'LIBERATOR?', x: 0.28, y: 0.18, w: 'liberator' }, { text: 'AMBITIOUS?', x: 0.72, y: 0.24, w: 'ambitious' }] }]],
  // 20. the close
  105: [[Salt, { k: 'noon', mode: 'empty', mound: 0.15, palms: false, wind: true, hoe: true, v: 1, cw: 3400, w: 'salt' }]],
  106: [[Marsh, { k: 'peach', v: 2, cw: 2800, w: 'walls', tags: [{ text: 'NO TRACE', x: 0.5, y: 0.16, w: 'trace' }] }]],
  107: [[ZProp, { kind: 'book', v: 3, w: 'altabari' }], [ZProp, { at: 'story', kind: 'hoe', v: 0 }]],
  108: [[Salt, { k: 'gold', mode: 'work', nw: 8, mound: 0.8, v: 1, cw: 3000, w: 'freedom', tags: [{ text: 'FREEDOM', x: 0.3, y: 0.18, w: 'freedom' }, { text: 'A NEW INJUSTICE', x: 0.7, y: 0.24, w: 'injustice' }] }]],
  109: [[Salt, { k: 'gold', mode: 'stop', nw: 8, mound: 0.8, speaker: true, spX: 0, banner: true, cw: 3200, v: 0, w: 'stranger' }], [Title, { at: 'salt', ar: 'ثورة الزنج', en: 'THE ZANJ REBELLION · 869-883', v: 0 }]],
};

const LIST: [Shot, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[Card, { v: p.n % 4 }]];
  const ts: number[] = [];
  bs.forEach(([Tm, o], i) => {
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3, o.at ? tw(p.n, o.at, 0.5) - 0.1 : p.start + p.dur * 0.5));
    if (i > 0 && p.dur < 3.2) return; // too short for two shots
    ts.push(t0); LIST.push([Tm({ ...o, n: p.n } as O), t0]);
  });
  // split a shot that would run over 6.5 s: same set, another camera
  const pend = p.start + p.dur, lt = ts[ts.length - 1], last = bs[ts.length - 1];
  if (last && pend - lt > 6.5) { const [Tm, o] = last; LIST.push([Tm({ ...o, n: p.n, v: ((o.v ?? 0) + 2) % 4, cw: o.cw ? o.cw * 0.8 : undefined } as O), lt + (pend - lt) / 2]); }
}
LIST.sort((a, b) => a[1] - b[1]);

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#1A1220' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
