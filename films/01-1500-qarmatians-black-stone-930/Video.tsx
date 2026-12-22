// The Qarmatians 930: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Templates: shots.tsx (from Ras al-Khaimah 1819 / Bani Bu Ali 1820) and qmshots.tsx
// (this film's own: the Haram, Mecca's valley, the corner, walled cities, the desert road, the Kufa mosque, the map).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, Oasis, Room, Title, tw } from './shots';
import { Ahsa, Caravan, Corner, Flood, Haram, KMosque, QMapS, QProp, Sky2, Smith, Valley, Walled } from './qmshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MJ = { kind: 'majlis', noFlag: true, noShips: true };
const beats: Record<number, B[]> = {
  // 1. intro (hook: the stone vanishes from the corner at frame 0)
  1: [[Corner, { k: 'dusk', stone: 'gone', anim: true, w: 'stolen', v: 0, stamp: { text: 'STOLEN', w: 'stolen' } }], [Haram, { k: 'dusk', at: 'gone', v: 1, big: { count: [0, 22], sub: 'years away', w: 'twentytwo', x: 0.75 } }]],
  2: [[Caravan, { k: 'dusk', sack: true, camels: 4, w: 'army', v: 2, tags: [{ text: 'Eastern Arabia', x: 0.3, y: 0.25, w: 'eastern' }] }]],
  3: [[Haram, { k: 'noon', v: 0, w: 'circled' }]],
  4: [[Corner, { k: 'gold', stone: 'gone', v: 3, w: 'empty', stamp: { text: 'EMPTY', w: 'empty' } }]],
  5: [[QMapS, { pins: ['ahsa', 'mecca'], routes: { back: 'draw' }, w: 'oasis', v: 1 }], [Card, { at: 'why', q: true, v: 2, glow: '#7A2A3A' }]],
  6: [[QProp, { kind: 'sack', v: 2, w: 'sack' }], [Title, { at: 'wrapped', ar: 'القرامطة', en: 'THE QARMATIANS · 930' }]],
  // 2. Hajar
  7: [[Ahsa, { k: 'morning', v: 0, w: 'oases', big: { text: 'C. 900', sub: '3rd century AH', w: 'century', x: 0.75, y: 0.08 } }], [QMapS, { at: 'gulf', focus: 'east', pins: ['ahsa', 'qatif'], v: 1 }]],
  8: [[QMapS, { focus: 'gulf', bahrayn: true, pins: ['ahsa'], w: 'bahrayn', v: 2 }]],
  9: [[Ahsa, { k: 'gold', v: 1, who: [['said', 'proud', -150], ['q1', 'stand', 200], ['q2', 'stand', 420]], name: { name: "ABU SA'ID AL-JANNABI", sub: 'seized al-Ahsa', w: 'abu' }, big: { text: '899', w: 'eight', x: 0.78, y: 0.08 } }]],
  10: [[QMapS, { focus: 'gulf', pins: ['jannaba', 'ahsa'], routes: { jannaba: 'draw' }, w: 'jannaba', v: 3 }], [Room, { at: 'secret', kind: 'tent', who: [['said', 'tell', -150], ['q3', 'listen', 250], ['q4', 'listen', 480]], v: 0 }]],
  11: [[Ahsa, { k: 'noon', v: 2, w: 'capital', name: { name: 'AL-AHSA', sub: 'the capital', w: 'capital' } }], [Card, { at: 'defeated', glow: '#2F6B55', v: 1, stamp: { text: 'ABBASID ARMY DEFEATED', w: 'defeated' }, big: { text: '900', w: 'defeated', y: 0.15 } }]],
  12: [[Ahsa, { k: 'gold', v: 3, who: [['q0', 'raise', -500], ['q1', 'stand', -250], ['q2', 'raise', 0], ['q3', 'stand', 250], ['q4', 'raise', 500]], scale: 0.8, name: { name: 'THE QARMATIANS', sub: 'al-Qaramita', w: 'qarmatians' } }]],
  // 3. a secret mission
  13: [[QMapS, { focus: 'wide', pins: ['syria', 'ahsa'], routes: { split: 'draw' }, w: 'split', v: 0, tags: [{ text: 'Ismaili mission', x: 0.3, y: 0.2, w: 'ismaili' }] }]],
  14: [[Room, { ...MJ, who: [['fatimid', 'proud', 0]], v: 1, name: { name: 'UBAYD ALLAH AL-MAHDI', sub: 'later the first Fatimid caliph', w: 'fatimid' }, stamp: { text: 'REJECTED', w: 'rejected' } }]],
  15: [[Sky2, { star: true, w: 'mahdi', v: 1, tags: [{ text: 'The awaited Mahdi', x: 0.5, y: 0.25, w: 'mahdi' }] }]],
  16: [[QProp, { kind: 'book', w: 'traveller', v: 2, big: { text: '1051', w: 'century', x: 0.78, y: 0.1 } }], [Ahsa, { at: 'taxes', k: 'morning', v: 0, stamp: { text: 'NO TAXES', w: 'taxes' }, who: [['khusraw', 'read', -300], ['m1', 'talk', 100]] }]],
  17: [[Oasis, { k: 'noon', v: 1, who: [['m0', 'pull', -500], ['m1', 'pull', -200], ['m2', 'pull', 150]], big: { text: 'SLAVES', sub: 'by the thousands on the farms', w: 'thousands', x: 0.72, y: 0.08 } }]],
  18: [[Ahsa, { k: 'dusk', v: 2, w: 'waiting', cw: 3000 }]],
  // 4. Abu Tahir
  19: [[QProp, { kind: 'lamp', w: 'assassinated', v: 0, big: { text: 'c. 913', w: 'nine', x: 0.75, y: 0.1 } }]],
  20: [[Room, { ...MJ, v: 1, who: [['brother1', 'talk', -400], ['brother2', 'listen', -100], ['q5', 'stand', 200], ['tahir', 'listen', 450]], w: 'shared' }]],
  21: [[Room, { ...MJ, v: 2, who: [['brother1', 'listen', -450], ['brother2', 'listen', -200], ['tahir', 'proud', 250]], w: 'youngest', big: { text: '923', w: 'nine', x: 0.78, y: 0.08 } }]],
  22: [[Ahsa, { k: 'gold', v: 0, cw: 1800, cy: -380, who: [['tahir', 'proud', 0]], scale: 1, name: { name: 'ABU TAHIR AL-JANNABI', sub: 'Qarmatian leader', w: 'abu' }, big: { count: [0, 16], sub: 'years old', w: 'sixteen', x: 0.78, y: 0.08 } }]],
  23: [[QMapS, { focus: 'all', pins: ['kufa', 'baghdad', 'mecca'], iraq: true, w: 'terrify', v: 2, tags: [{ text: 'Iraq', x: 0.55, y: 0.3, w: 'iraq' }, { text: 'Hijaz', x: 0.3, y: 0.6, w: 'hijaz' }] }]],
  // 5. Basra
  24: [[Walled, { city: 'basra', k: 'dawn', riders: 'arrive', w: 'walls', v: 0, name: { name: 'BASRA', sub: 'August 923', w: 'basra' } }]],
  25: [[Walled, { city: 'basra', k: 'noon', burn: true, w: 'entered', riders: 'wait', v: 1, big: { count: [0, 17], sub: 'days', w: 'seventeen', x: 0.78, y: 0.08 } }]],
  26: [[Caravan, { mode: 'loot', k: 'gold', v: 2, w: 'money' }], [Caravan, { at: 'captives', mode: 'captives', k: 'gold', v: 3 }]],
  27: [[Room, { ...MJ, v: 0, who: [['muqtadir', 'watch', -150], ['courtier', 'talk', 350]], name: { name: 'AL-MUQTADIR', sub: 'Abbasid caliph, Baghdad', w: 'caliph' } }]],
  28: [[Caravan, { k: 'morning', camels: 5, w: 'hajj', v: 1, tags: [{ text: 'Hajj caravans', x: 0.5, y: 0.2, w: 'caravans' }] }]],
  // 6. the Hajj road
  29: [[Caravan, { mode: 'raid', k: 'morning', w: 'attacked', v: 0, big: { text: 'MARCH 924', w: 'march', x: 0.75, y: 0.08 } }]],
  30: [[Caravan, { mode: 'captives', k: 'noon', v: 3, w: 'captive' }]],
  31: [[Caravan, { mode: 'turn', guards: true, k: 'gold', v: 1, w: 'turned', big: { count: [0, 6000], sub: 'soldiers on guard', w: 'six', x: 0.75, y: 0.08 } }]],
  32: [[Walled, { city: 'kufa', k: 'peach', burn: true, riders: 'wait', w: 'plundered', v: 2, name: { name: 'KUFA', sub: '925', w: 'kufa' }, big: { count: [0, 7], sub: 'days', w: 'seven', x: 0.8, y: 0.1 } }]],
  33: [[Walled, { city: 'kufa', k: 'gold', gate: 'gone', gates: true, v: 3, w: 'gates', tags: [{ text: 'Iron gates', x: 0.55, y: 0.25, w: 'iron' }] }]],
  34: [[Card, { glow: '#7A2A3A', v: 0, stamp: { text: 'HAJJ CANCELLED', w: 'cancelled' }, big: { text: '927', w: 'year', y: 0.12 } }]],
  35: [[Valley, { k: 'morning', flee: true, v: 1, w: 'afraid' }]],
  // 7. waiting for the Mahdi
  36: [[QMapS, { focus: 'iraq', pins: ['kufa', 'baghdad'], routes: { kufa: 'draw' }, w: 'invaded', v: 0, big: { text: 'LATE 927', w: 'late', x: 0.75, y: 0.1 } }]],
  37: [[Sky2, { planets: true, w: 'saturn', v: 1, tags: [{ text: 'Saturn', x: 0.35, y: 0.2, w: 'saturn' }, { text: 'Jupiter', x: 0.65, y: 0.2, w: 'jupiter' }] }]],
  38: [[Walled, { city: 'baghdad', k: 'morning', riders: 'arrive', v: 2, w: 'baghdad', name: { name: 'BAGHDAD', sub: 'the Abbasid capital', w: 'baghdad' } }]],
  39: [[Flood, { w: 'flooded', v: 0, stamp: { text: 'MARCH STOPPED', w: 'stopped' } }]],
  40: [[Ahsa, { k: 'gold', kind: 'compound', v: 1, w: 'fortified', who: [['tahir', 'point', -500]], name: { name: 'DAR AL-HIJRA', sub: 'the House of Migration', w: 'house' } }]],
  41: [[QProp, { kind: 'verse', w: 'verse', v: 2 }]],
  // 8. the season of 317
  42: [[Caravan, { guards: true, k: 'morning', v: 0, w: 'escort', big: { text: '929', w: 'nine', x: 0.78, y: 0.08 } }]],
  43: [[Valley, { k: 'peach', v: 1, w: 'reached', who: [['p1', 'walk', -1400], ['p2', 'walk', -1200], ['p3', 'walk', -1000]], big: { text: 'DEC 929', w: 'december', x: 0.75, y: 0.1 } }]],
  44: [[Card, { glow: '#2F6B55', v: 2, big: { text: '317 AH', w: 'three', y: 0.35 } }]],
  45: [[Haram, { k: 'noon', v: 3, w: 'filled', pilgrims: 30, tags: [{ text: 'Iraq', x: 0.2, y: 0.2, w: 'iraq' }, { text: 'Syria', x: 0.4, y: 0.15, w: 'syria' }, { text: 'Egypt', x: 0.6, y: 0.15, w: 'egypt' }, { text: 'Yemen', x: 0.8, y: 0.2, w: 'yemen' }] }]],
  46: [[Valley, { k: 'dusk', riders: 'wait', v: 0, w: 'approaching', cw: 3000, cx: 300 }]],
  // 9. the day of Tarwiyah
  47: [[Card, { v: 1, glow: '#E8B84A', big: { text: '11 JAN 930', sub: '8 Dhu al-Hijja 317', w: 'eleventh', y: 0.3 } }], [Valley, { at: 'army', k: 'morning', riders: 'enter', v: 2 }]],
  48: [[Valley, { k: 'morning', garrison: true, riders: 'wait', v: 3, w: 'resisted' }]],
  49: [[Valley, { k: 'morning', v: 0, cw: 1700, cx: 600, cy: -380, who: [['tahir', 'tell', 500], ['q1', 'stand', 800]], w: 'right' }]],
  50: [[Valley, { k: 'morning', v: 1, cw: 1900, cx: 150, cy: -400, who: [['tahir', 'raise', 600], ['governor', 'listen', -250], ['guard', 'guard', -500]], stamp: { text: 'SAFETY PLEDGED', w: 'pledge' } }]],
  51: [[Valley, { k: 'noon', riders: 'enter', w: 'entered', v: 2, nr: 8 }]],
  // 10. the pledge broken
  52: [[Card, { glow: '#C8102E', v: 3, stamp: { text: 'PLEDGE BROKEN', w: 'broken' } }]],
  53: [[Haram, { k: 'noon', mode: 'attack', w: 'attacked', v: 0 }]],
  54: [[Valley, { k: 'noon', v: 1, cw: 2000, cx: -1100, cy: -420, who: [['m1', 'grieve', -1300], ['m2', 'grieve', -950]], name: { name: 'IBN MUHARIB', sub: 'Governor of Mecca, killed', w: 'governor' } }]],
  55: [[Card, { glow: '#3A3A5A', bg: '#121018', v: 0, big: { text: 'ZAMZAM', sub: 'the well', w: 'sources', y: 0.35 } }]],
  56: [[Valley, { k: 'night', camp: true, v: 2, w: 'camp', big: { text: '8-11 DAYS', w: 'eight', x: 0.75, y: 0.08 } }]],
  57: [[Haram, { k: 'dawn', mode: 'empty', v: 1, w: 'memory' }]],
  // 11. the Kaaba
  58: [[Haram, { k: 'peach', mode: 'empty', v: 2, cw: 2600, cx: 300, cy: -600, w: 'hands' }]],
  59: [[Haram, { k: 'peach', mode: 'empty', door: 'off', w: 'door', v: 3, cw: 2200, cx: 150, cy: -560, stamp: { text: 'DOOR REMOVED', w: 'removed' } }]],
  60: [[Haram, { k: 'gold', mode: 'empty', door: 0, v: 0, cw: 1500, cx: 750, cy: -1050, tags: [{ text: 'Golden waterspout', x: 0.6, y: 0.3, w: 'waterspout' }] }]],
  61: [[Valley, { k: 'night', v: 1, who: [['m1', 'walk', 600], ['m2', 'walk', 800]], name: { name: 'MAQAM IBRAHIM', sub: 'hidden and saved', w: 'station' } }]],
  62: [[Caravan, { mode: 'loot', k: 'dusk', camels: 6, v: 2, big: { count: [0, 50], sub: 'camels of plunder?', w: 'fifty', x: 0.75, y: 0.08 }, stamp: { text: 'EXAGGERATED?', w: 'exaggeration' } }]],
  // 12. the stone
  63: [[Corner, { k: 'noon', stone: 'in', v: 0, w: 'black', who: [['p1', 'listen', -950]], tags: [{ text: 'The Black Stone', x: 0.4, y: 0.25, w: 'stone' }] }]],
  64: [[Corner, { k: 'noon', stone: 'in', v: 1, who: [['p2', 'nod', -950], ['p4', 'listen', -700]], w: 'touched' }]],
  65: [[Corner, { k: 'peach', stone: 'crack', anim: true, w: 'pried', v: 2 }], [Corner, { at: 'broke', k: 'peach', stone: 'gone', anim: true, w: 'broke', v: 3, stamp: { text: 'BROKEN', w: 'broke' } }]],
  66: [[Caravan, { k: 'dusk', sack: true, camels: 3, v: 0, w: 'desert' }], [QMapS, { at: 'hajar', pins: ['mecca', 'ahsa'], routes: { back: 'draw' }, v: 1 }]],
  67: [[Corner, { k: 'dusk', stone: 'gone', v: 1, w: 'empty' }]],
  // 13. Hudhayl
  68: [[Caravan, { k: 'gold', pass: true, mode: 'loot', camels: 4, v: 2, w: 'desert' }]],
  69: [[Caravan, { k: 'gold', pass: true, mode: 'ambush', camels: 4, w: 'ambushed', v: 3, name: { name: 'BANU HUDHAYL', sub: 'a tribe near Mecca', w: 'hudhayl' } }]],
  70: [[Caravan, { k: 'gold', pass: true, camels: 0, who: [['m1', 'run', -600], ['courtier', 'run', -300], ['m3', 'run', 0], ['h1', 'cheer', 500]], v: 0, w: 'freed' }]],
  71: [[Caravan, { k: 'gold', pass: true, mode: 'loot', dir: -1, camels: 4, who: [['h2', 'walk', 900]], v: 1, w: 'took' }]],
  72: [[Caravan, { k: 'dusk', sack: true, camels: 2, v: 2, stamp: { text: 'NOT RECOVERED', w: 'not' } }]],
  // 14. shock
  73: [[QMapS, { focus: 'wide', news: true, pins: ['mecca'], w: 'news', v: 0 }]],
  74: [[Room, { ...MJ, v: 1, who: [['muqtadir', 'grieve', -150], ['courtier', 'talk', 300]], w: 'weakness', stamp: { text: 'SANCTUARY UNPROTECTED', w: 'protected' } }]],
  75: [[QProp, { kind: 'letter', ink: true, w: 'demanded', v: 2, tags: [{ text: 'From Baghdad', x: 0.3, y: 0.2, w: 'baghdad' }] }]],
  76: [[QMapS, { focus: 'wide', ifriqiya: true, pins: ['ahsa'], w: 'ifriqiya', v: 3 }], [Room, { at: 'wrote', ...MJ, who: [['fatimid', 'read', -100], ['scholar', 'listen', 300]], name: { name: 'UBAYD ALLAH AL-MAHDI', sub: 'Fatimid caliph, Ifriqiya', w: 'wrote' }, v: 0 }]],
  77: [[QProp, { kind: 'letter', v: 1, glow: '#C8102E', stamp: { text: 'REBUKE', w: 'rebuke' } }]],
  78: [[Ahsa, { k: 'dusk', v: 2, cw: 1800, cy: -380, who: [['tahir', 'refuse', 0]], scale: 1, w: 'back' }]],
  // 15. why?
  79: [[Card, { q: true, v: 3, glow: '#7A2A3A', big: { text: 'WHY?', w: 'why', y: 0.12 } }]],
  80: [[QProp, { kind: 'chest', v: 0, w: 'ransom', big: { text: 'RANSOM?', w: 'ransom', x: 0.75, y: 0.1 } }]],
  81: [[QMapS, { pins: ['mecca', 'ahsa'], routes: { back: 'draw' }, w: 'hajj', v: 1, tags: [{ text: 'A new Hajj?', x: 0.6, y: 0.3, w: 'turn' }] }]],
  82: [[Ahsa, { k: 'gold', kind: 'mosque', v: 2, w: 'mosque', tags: [{ text: 'It is said', x: 0.3, y: 0.2, w: 'said' }] }]],
  83: [[Sky2, { star: true, v: 3, w: 'era', big: { text: 'END OF AN ERA?', w: 'era', y: 0.12 } }]],
  84: [[Haram, { k: 'noon', mode: 'touch', stone: 'gone', v: 0, cw: 2600, cx: -300, cy: -520, w: 'touched' }]],
  // 16. the awaited one
  85: [[Card, { glow: '#E8B84A', v: 1, big: { text: '931', w: 'nine', y: 0.35 } }]],
  86: [[Room, { ...MJ, v: 2, who: [['tahir', 'point', -350], ['isfahani', 'proud', 150], ['q1', 'watch', 450]], w: 'persian' }]],
  87: [[Room, { ...MJ, v: 3, cw: 1400, who: [['isfahani', 'proud', 0]], name: { name: "ABU'L-FADL AL-ISFAHANI", sub: 'about 20 years old', w: 'name' } }]],
  88: [[Room, { ...MJ, v: 0, who: [['tahir', 'nod', -300], ['isfahani', 'proud', 200]], w: 'handed', tags: [{ text: 'Ruler of Bahrayn', x: 0.6, y: 0.25, w: 'rule' }] }]],
  89: [[Room, { ...MJ, v: 1, who: [['isfahani', 'order', 0], ['q2', 'scared', 350]], w: 'kill', tags: [{ text: 'Leaders', x: 0.3, y: 0.25, w: 'leaders' }] }]],
  90: [[Room, { kind: 'tent', v: 2, who: [['mother', 'tell', -150], ['tahir', 'listen', 250]], w: 'mother' }]],
  91: [[Card, { v: 3, glow: '#7A2A3A', big: { count: [0, 80], sub: 'days', w: 'eighty', y: 0.12 }, stamp: { text: 'AN ERROR', w: 'error' } }]],
  // 17. decline
  92: [[Room, { ...MJ, v: 0, cw: 1500, who: [['tahir', 'grieve', 0]], w: 'broke' }]],
  93: [[Ahsa, { k: 'dusk', leave: true, v: 1, w: 'left' }]],
  94: [[QProp, { kind: 'treaty', v: 2, w: 'peace', big: { text: '939', w: 'nine', x: 0.78, y: 0.1 } }]],
  95: [[Card, { bg: '#121018', glow: '#5A4A6A', v: 3, big: { text: '944', sub: 'Abu Tahir dies', w: 'died', y: 0.3 } }], [QProp, { at: 'still', kind: 'sack', v: 0, bg: '#1A1420', tags: [{ text: 'Still in Hajar', x: 0.5, y: 0.2, w: 'hajar' }] }]],
  96: [[QProp, { kind: 'chest', push: true, v: 1, w: 'offered', stamp: { text: 'REFUSED', w: 'back' } }]],
  // 18. the return
  97: [[Card, { glow: '#E8B84A', v: 2, big: { text: '339 AH · 951', w: 'three', y: 0.3 } }]],
  98: [[KMosque, { drop: true, w: 'thrown', v: 0, who: [['m2', 'shock', -500]], name: { name: 'GREAT MOSQUE OF KUFA', sub: '951', w: 'mosque' } }]],
  99: [[QProp, { kind: 'note', w: 'note', v: 1 }]],
  100: [[Caravan, { k: 'morning', sack: true, camels: 2, dir: -1, v: 3, w: 'carried' }], [QMapS, { at: 'mecca', pins: ['kufa', 'mecca'], routes: { ret: 'draw' }, v: 2 }]],
  101: [[Card, { v: 0, glow: '#2F6B55', big: { count: [0, 22], sub: 'years away', w: 'twentytwo', y: 0.25 }, tags: [{ text: 'Some sources: 23', x: 0.5, y: 0.7, w: 'longer' }] }]],
  102: [[QProp, { kind: 'pieces', w: 'broken', v: 1, big: { count: [0, 7], sub: 'pieces', w: 'seven', x: 0.8, y: 0.1 } }]],
  103: [[Smith, { w: 'goldsmiths', v: 2, name: { name: 'TWO GOLDSMITHS OF MECCA', sub: 'a silver frame', w: 'silver' } }]],
  104: [[Corner, { k: 'gold', stone: 'frame', anim: true, w: 'put', v: 3 }]],
  // 19. what remained
  105: [[QProp, { kind: 'book', title: 'CHRONICLES', sub: 'stories of those days', v: 0, w: 'stories' }]],
  106: [[QProp, { kind: 'bowl', w: 'floated', v: 1, tags: [{ text: 'A chronicler says', x: 0.3, y: 0.2, w: 'chronicler' }] }]],
  107: [[Caravan, { k: 'gold', camels: 4, sack: true, v: 2, w: 'died', tags: [{ text: 'Legend', x: 0.3, y: 0.2, w: 'said' }] }], [Caravan, { at: 'single', k: 'peach', lone: true, sack: true, dir: -1, v: 3 }]],
  108: [[Corner, { k: 'noon', stone: 'frame', v: 0, w: 'frame' }]],
  109: [[Ahsa, { k: 'dusk', kind: 'fade', w: 'weakened', v: 1 }]],
  110: [[QMapS, { pins: ['ahsa'], bahrayn: true, focus: 'east', v: 2, w: 'ended', tags: [{ text: 'Uyunids', x: 0.6, y: 0.3, w: 'uyunid' }], big: { text: '11TH CENTURY', w: 'eleventh', x: 0.72, y: 0.1 } }]],
  // 20. the end
  111: [[Ahsa, { k: 'dusk', v: 3, w: 'shook' }], [QMapS, { at: 'mecca', pins: ['mecca', 'baghdad', 'ahsa'], v: 0 }]],
  112: [[Sky2, { star: true, riders: true, v: 1, w: 'era' }]],
  113: [[Valley, { k: 'morning', v: 2, w: 'kept', who: [['p1', 'walk', -1500], ['p2', 'walk', -1300], ['p3', 'walk', -1100], ['p4', 'walk', -900]] }]],
  114: [[Corner, { k: 'gold', stone: 'frame', v: 3, w: 'returned', tags: [{ text: 'Seven pieces', x: 0.6, y: 0.25, w: 'seven' }] }]],
  115: [[Haram, { k: 'night', lit: true, v: 0, w: 'pilgrims' }]],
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
