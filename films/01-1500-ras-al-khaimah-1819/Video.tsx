// Ras al-Khaimah 1819: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Templates: shots.tsx (from Bani Bu Ali 1820) and rkshots.tsx (this film's own).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Beach, Camp, Card, Deck, March, O, Oasis, Room, SeaShip, Title, tw } from './shots';
import { Harbour, Haul, Hill, Inside, LMap, MapR, RProp, SeaR, Town } from './rkshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. intro (hook: the fleet is already firing at frame 0)
  1: [[Town, { k: 'morning', mode: 'bombard', w: 'three', ships: 4, v: 0, cw: 2600, big: { count: [0, 3000], sub: 'soldiers', w: 'thousand', x: 0.75, y: 0.08 } }], [SeaShip, { k: 'morning', ships: 3, fleet: true, sail: true, at: 'india', v: 1 }]],
  2: [[SeaShip, { k: 'morning', ships: 3, sail: true, v: 3, big: { text: 'DEC 1819', w: 'december', x: 0.72, y: 0.08 } }], [LMap, { pins: ['rak'], ships: 8, zoom: 2400, v: 2, at: 'off', w: 'ras' }]],
  3: [[Town, { k: 'peach', mode: 'bombard', w: 'shelling', v: 1, battery: true }], [Town, { k: 'dusk', mode: 'burn', at: 'burned', w: 'burned', v: 2, dn: 5 }]],
  4: [[Card, { v: 0, glow: '#C8102E', big: { text: 'PIRACY', w: 'piracy', y: 0.4 } }]],
  5: [[RProp, { kind: 'book1986', v: 1, w: 'book', big: { text: '1986', w: 'later', x: 0.78, y: 0.1 } }], [Card, { at: 'trick', v: 2, glow: '#E8B84A', stamp: { text: 'A PRETEXT?', w: 'trick', y: 0.3 } }]],
  6: [[Card, { q: true, v: 3, glow: '#7A2A3A', big: { text: 'WHO WAS THE PIRATE?', w: 'pirate', y: 0.12 } }], [Title, { at: 'story', ar: 'رأس الخيمة 1819', en: 'RAS AL-KHAIMAH · 1819' }]],
  // 2. the Qawasim
  7: [[MapR, { focus: 'gulf', zoom: 2600, pins: ['rak'], w: 'northern', v: 0, tags: [{ text: 'Today: UAE', x: 0.3, y: 0.75, w: 'emirates' }] }], [Town, { k: 'morning', at: 'stood', v: 1, name: { name: 'RAS AL-KHAIMAH', sub: 'early 1800s', w: 'town' } }]],
  8: [[Town, { k: 'gold', v: 2, who: [['hassan', 'proud', -200], [-1, 'stand', 150], [-3, 'stand', 400]], name: { name: 'THE QAWASIM', sub: 'a seafaring family', w: 'qawasim' } }]],
  9: [[MapR, { focus: 'gulf', zoom: 2800, pins: ['rak', 'sharjah', 'lengeh'], qawasim: true, w: 'from', v: 1 }]],
  10: [[Beach, { k: 'morning', town: true, ships: 0, v: 0, who: [[-2, 'walk', -900], [-4, 'talk', -200], ['herder', 'nod', 250]], tags: [{ text: 'Dates', x: 0.3, y: 0.3, w: 'dates' }, { text: 'Pearls', x: 0.5, y: 0.22, w: 'pearls' }] }], [SeaR, { k: 'gold', mode: 'trade', at: 'came', v: 1, tags: [{ text: 'Rice', x: 0.35, y: 0.25, w: 'rice' }, { text: 'Cloth', x: 0.6, y: 0.3, w: 'cloth' }] }]],
  11: [[Town, { k: 'noon', v: 3, dn: 6, big: { count: [0, 60], sub: 'large ships (British estimate)', w: 'sixty', x: 0.72, y: 0.08 } }]],
  12: [[SeaR, { k: 'noon', mode: 'trade', v: 2, big: { text: '80-300', sub: 'men aboard', w: 'eighty', x: 0.72, y: 0.08 } }]],
  // 3. a crowded sea
  13: [[SeaR, { k: 'peach', mode: 'trade', v: 0, gulls: true, cw: 2600 }]],
  14: [[MapR, { focus: 'wide', zoom: 4000, zones: true, w: 'inland', v: 1 }]],
  15: [[Room, { kind: 'majlis', who: [['said', 'watch', -150], [-8, 'stand', 420]], v: 0, name: { name: 'SAYYID SAID BIN SULTAN', sub: 'Ruler of Muscat', w: 'sayyid' } }]],
  16: [[Deck, { k: 'morning', bombay: true, who: [['off0', 'point', -250], [2, 'stand', 300]], v: 1, name: { name: 'EAST INDIA COMPANY', sub: 'Bombay', w: 'company' } }]],
  17: [[SeaR, { k: 'gold', mode: 'trade', v: 3, big: { text: '3 POWERS', sub: 'one sea', w: 'three', y: 0.1 } }]],
  // 4. the British records
  18: [[RProp, { kind: 'records', v: 0, w: 'records', line: 'ATTACKS AT SEA' }], [SeaShip, { k: 'noon', ships: 1, dhows: true, at: 'attacking', v: 1 }]],
  19: [[RProp, { kind: 'records', v: 2, w: 'viper', line: 'VIPER · SYLPH · MINERVA' }]],
  20: [[SeaR, { k: 'dusk', mode: 'trade', v: 1, w: 'taken' }], [Card, { at: 'killed', v: 0, glow: '#7A2A3A', stamp: { text: 'SAILORS KILLED', w: 'killed', y: 0.3 } }]],
  21: [[Room, { kind: 'majlis', noFlag: true, who: [['hassan', 'refuse', -150], ['oldman', 'nod', 300]], v: 2, w: 'denied', stamp: { text: 'DENIED', w: 'denied', y: 0.22 } }]],
  22: [[Room, { kind: 'majlis', noFlag: true, who: [['hassan', 'tell', -200], [-2, 'listen', 300]], v: 1, w: 'war', tags: [{ text: 'War', x: 0.3, y: 0.3, w: 'war' }, { text: 'Not robbery', x: 0.68, y: 0.3, w: 'robbery' }] }]],
  23: [[Card, { v: 3, glow: '#E8B84A', big: { text: 'PIRACY', sub: 'or war?', w: 'argument', y: 0.35 } }]],
  // 5. 1809
  24: [[SeaShip, { k: 'morning', ships: 3, sail: true, v: 0, big: { text: '1809', w: 'nine', x: 0.75, y: 0.1 } }]],
  25: [[SeaShip, { k: 'dusk', ships: 2, fort: 'burn', w: 'burned', v: 1 }], [Town, { k: 'dusk', mode: 'burn', at: 'withdrew', w: 'shelled', v: 2, dn: 4 }]],
  26: [[Beach, { k: 'morning', town: true, v: 3, who: [[-1, 'pull', -600], [-2, 'pull', -380], [-4, 'talk', 200]], stamp: { text: 'REBUILT', w: 'rebuilt', y: 0.22 } }]],
  27: [[Room, { kind: 'tent', who: [['hassan', 'talk', -300], ['off1', 'nod', 300]], papers: true, v: 0, big: { text: '1814', w: 'fourteen', x: 0.8, y: 0.3 }, name: { name: 'HASSAN BIN RAHMA', sub: 'Sheikh of Ras al-Khaimah', w: 'hassan' } }]],
  28: [[SeaR, { k: 'morning', mode: 'trade', v: 1, w: 'opened', tags: [{ text: 'To India', x: 0.7, y: 0.3, w: 'indias' }] }]],
  29: [[RProp, { kind: 'torn', w: 'last', v: 2, stamp: { text: 'BROKEN', w: 'year', y: 0.22 } }]],
  // 6. the charges come back
  30: [[MapR, { focus: 'oman', zoom: 3000, pins: ['muscat'], w: 'muscat', v: 0, big: { text: '1815', w: 'fifteen', x: 0.75, y: 0.1 } }]],
  31: [[MapR, { focus: 'india', zoom: 3200, pins: ['dwarka'], w: 'india', v: 1 }], [Card, { at: 'seventeen', v: 0, glow: '#7A2A3A', big: { count: [0, 17], sub: 'sailors killed', w: 'seventeen', y: 0.38 } }]],
  32: [[MapR, { focus: 'india', zoom: 3400, pins: ['surat'], w: 'surat', v: 2, big: { text: '1816', w: 'sixteen', x: 0.75, y: 0.1 }, tags: [{ text: 'Red Sea', x: 0.15, y: 0.6, w: 'red' }] }]],
  33: [[SeaShip, { k: 'noon', ships: 1, coast: true, furl: true, v: 0, w: 'bombay' }], [Room, { kind: 'majlis', noFlag: true, at: 'denied', who: [['hassan', 'refuse', -200], ['off2', 'listen', 300]], v: 3 }]],
  34: [[SeaR, { k: 'noon', mode: 'short', w: 'fired', v: 1, big: { count: [0, 350], sub: 'shots', w: 'hundred', x: 0.72, y: 0.08 } }]],
  35: [[SeaR, { k: 'noon', mode: 'short', w: 'range', v: 2, stamp: { text: 'NOT ONE HIT', w: 'hit', y: 0.25 } }]],
  // 7. peace attempts
  36: [[Room, { kind: 'majlis', noFlag: true, who: [['hassan', 'talk', -200], ['envoy', 'nod', 300]], v: 0, big: { text: '1818', w: 'eighteen', x: 0.75, y: 0.1 }, stamp: { text: 'PEACE?', w: 'peace', y: 0.22 } }]],
  37: [[MapR, { focus: 'gulf', zoom: 2600, pins: ['rak', 'bahrain'], routes: { coast: 1, bahrain: 'draw' }, w: 'bahrain', v: 1, big: { text: 'MARCH 1819', w: 'march', x: 0.45, y: 0.08 } }]],
  38: [[MapR, { focus: 'gulf', zoom: 3000, pins: ['rak', 'bushire'], routes: { bushire: 'draw' }, w: 'envoys', v: 2, big: { text: 'SEPT 1819', w: 'september', x: 0.45, y: 0.08 } }]],
  39: [[Beach, { k: 'dusk', ships: 1, v: 0, who: [['envoy', 'walk', -600], [-4, 'walk', -800], ['off2', 'refuse', 500]], stamp: { text: 'SENT BACK', w: 'back', y: 0.22 } }]],
  40: [[Room, { kind: 'council', who: [['off1', 'order', -250], ['clerk', 'nod', 300]], papers: true, v: 1, w: 'decision', stamp: { text: 'DECIDED', w: 'made', y: 0.22 } }]],
  41: [[Card, { gun: true, v: 2, glow: '#C8642E', big: { text: 'NOT SMALL', sub: 'this time', w: 'small', y: 0.4 } }]],
  // 8. the fleet
  42: [[SeaShip, { k: 'morning', ships: 3, fleet: true, sail: true, v: 0, big: { text: '3 NOV 1819', w: 'november', x: 0.72, y: 0.08 } }], [MapR, { focus: 'india', zoom: 3600, pins: ['bombay', 'rak'], routes: { rak: 'draw' }, at: 'bombay', v: 1 }]],
  43: [[Deck, { k: 'morning', who: [['grant', 'proud', 0], ['off0', 'stand', 380]], v: 1, name: { name: 'MAJ.-GEN. WILLIAM KEIR GRANT', sub: 'commanding the army', w: 'william' } }]],
  44: [[Deck, { k: 'noon', guns: true, who: [['collier', 'point', -100], [1, 'stand', 380]], v: 2, name: { name: 'CAPTAIN FRANCIS COLLIER', sub: 'HMS Liverpool', w: 'collier' } }]],
  45: [[March, { k: 'morning', sepoys: 6, v: 0, cw: 2500, big: { count: [0, 1645], sub: 'European soldiers and marines', w: 'sixteen', x: 0.72, y: 0.08 } }], [March, { k: 'morning', sepoys: 7, at: 'fourteen', v: 2, big: { count: [0, 1424], sub: 'Indian sepoys', w: 'fourteen', x: 0.72, y: 0.08 } }]],
  46: [[SeaShip, { k: 'noon', ships: 2, boats: true, sail: true, v: 3, tags: [{ text: 'Gunboats', x: 0.35, y: 0.3, w: 'gunboats' }, { text: 'Mortar boats', x: 0.65, y: 0.25, w: 'mortar' }] }]],
  47: [[SeaShip, { k: 'gold', ships: 0, dhows: true, coast: true, fort: true, v: 1, w: 'muscat', big: { count: [0, 600], sub: 'men from Muscat', w: 'hundred', x: 0.72, y: 0.08 } }]],
  // 9. arrival
  48: [[Town, { k: 'dawn', ships: 5, v: 0, cw: 2700, big: { text: 'LATE NOV', sub: '1819', w: 'november', x: 0.68, y: 0.08 } }]],
  49: [[Town, { k: 'morning', v: 1, cx: -200, tags: [{ text: 'Walls', x: 0.25, y: 0.55, w: 'walls' }, { text: 'Towers', x: 0.55, y: 0.35, w: 'towers' }, { text: 'Fort', x: 0.42, y: 0.25, w: 'fort' }] }]],
  50: [[Town, { k: 'morning', v: 2, cw: 1900, cx: 0, cy: -260, dn: 5, faces: true }]],
  51: [[Town, { k: 'gold', v: 3, cw: 2900, cy: -560, faces: true }]],
  52: [[Town, { k: 'peach', mode: 'ready', v: 0, cw: 1800, cy: -380, w: 'ready' }], [Oasis, { k: 'peach', at: 'gunpowder', v: 1, fort: true, who: [[-1, 'pull', -400], [-3, 'pull', -200], ['hassan', 'order', 300]] }]],
  // 10. the landing
  53: [[Beach, { k: 'morning', ships: 3, boats: true, v: 0, who: [[0, 'walk', -1000], [1, 'walk', -800], [2, 'walk', -600], ['off0', 'point', -300]], big: { text: '2-3 DEC', w: 'second', x: 0.75, y: 0.08 } }], [LMap, { pins: ['rak', 'land'], routes: { land: 'draw' }, at: 'south', ships: 6, v: 1 }]],
  54: [[Beach, { k: 'morning', ships: 2, v: 2, who: [[3, 'walk', -900], [4, 'walk', -700], [5, 'stand', 300]], stamp: { text: 'NO RESISTANCE', w: 'stopped', y: 0.22 } }]],
  55: [[March, { k: 'noon', sepoys: 0, guns: true, gx: -300, v: 1, who: [[1, 'load', -700], [2, 'pull', -400], [3, 'load', 400], ['off1', 'order', 700]] }]],
  56: [[SeaShip, { k: 'noon', ships: 1, boats: true, coast: true, v: 3, name: { name: 'CAPTAIN WALPOLE', sub: 'HMS Curlew, the gunboats', w: 'walpole' } }]],
  57: [[Town, { k: 'dusk', mode: 'ready', v: 2, cw: 1700, cy: -360 }]],
  // 11. the bombardment
  58: [[Town, { k: 'morning', mode: 'bombard', battery: true, w: 'shelling', v: 0, big: { text: '5 DEC', w: 'fifth', x: 0.75, y: 0.08 } }]],
  59: [[Town, { k: 'noon', mode: 'bombard', w: 'heavier', ships: 3, v: 1 }], [Town, { k: 'noon', mode: 'bombard', battery: true, at: 'mortars', w: 'mortars', v: 2, who: [['off1', 'order', 900]] }]],
  60: [[Haul, { k: 'noon', sea: true, v: 0, big: { text: '7 DEC', w: 'seventh', x: 0.75, y: 0.08 }, tags: [{ text: '24-pounders', x: 0.35, y: 0.3, w: 'huge' }] }]],
  61: [[Town, { k: 'peach', mode: 'bombard', w: 'shells', v: 3, cw: 2000 }], [Inside, { k: 'peach', at: 'smoke', shells: true, w: 'smoke', v: 1, who: [['woman', 'scared', -400], ['girl', 'scared', -230, 60, 0.7], ['oldman', 'grieve', 150], [-2, 'guard', 500]] }]],
  62: [[Town, { k: 'gold', mode: 'bombard', faces: true, w: 'defenders', v: 1, cw: 1800 }]],
  // 12. the fall of the town
  63: [[Town, { k: 'gold', mode: 'storm', w: 'stormed', v: 0 }]],
  64: [[Town, { k: 'gold', leave: true, v: 2, cw: 2000, cy: -300 }]],
  65: [[RProp, { kind: 'warden', head: 'BRITISH REPORT · 1819', v: 1, stamp: { text: 'VERY LIGHT LOSSES', w: 'light', y: 0.22 } }]],
  66: [[Card, { v: 0, glow: '#7A2A3A', big: { text: '400-1,000', sub: 'lost in Ras al-Khaimah', w: 'four', y: 0.38 } }]],
  67: [[Town, { k: 'peach', mode: 'fallen', w: 'flag', v: 3, cw: 1700, cx: -150, cy: -560 }]],
  68: [[Town, { k: 'dusk', mode: 'burn', w: 'burning', v: 0, cw: 2000, cy: -250, dn: 6 }]],
  // 13. Rams
  69: [[LMap, { pins: ['rak', 'rams'], w: 'rams', v: 0, fc: [150, -250] }]],
  70: [[SeaShip, { k: 'morning', ships: 3, coast: true, furl: true, v: 1, w: 'blockaded' }], [Oasis, { k: 'morning', still: true, at: 'empty', v: 2, stamp: { text: 'EMPTY', w: 'empty', y: 0.22 } }]],
  71: [[Hill, { k: 'dusk', mode: 'flee', w: 'fled', v: 0 }]],
  72: [[LMap, { pins: ['rams', 'dhayah'], w: 'dhayah', v: 1, fc: [400, -400], zoom: 2000 }], [Hill, { k: 'gold', at: 'hill', v: 2, name: { name: 'DHAYAH FORT', sub: 'on a rocky hill', w: 'dhayah' } }]],
  // 14. the siege of Dhayah
  73: [[March, { k: 'morning', sepoys: 6, palms: true, v: 0, big: { text: '18 DEC', w: 'eighteenth', x: 0.75, y: 0.08 } }], [LMap, { pins: ['rams', 'dhayah'], routes: { march: 'draw' }, at: 'inland', fc: [400, -400], zoom: 1900, v: 1 }]],
  74: [[Hill, { k: 'noon', ring: true, w: 'surrounded', v: 1, cw: 2600 }]],
  75: [[Inside, { k: 'noon', v: 0, big: { count: [0, 400], sub: 'people inside', w: 'four', x: 0.72, y: 0.08 } }]],
  76: [[Inside, { k: 'noon', v: 2, heat: true, shells: true, w: 'without', tags: [{ text: 'No water', x: 0.3, y: 0.25, w: 'water' }, { text: 'No shade', x: 0.65, y: 0.3, w: 'shade' }] }]],
  77: [[Haul, { k: 'noon', v: 1, big: { text: '4 MILES', w: 'four', x: 0.68, y: 0.08 } }]],
  78: [[Haul, { k: 'noon', v: 3, cw: 1900, cx: -100, big: { text: '2+ TONNES', sub: 'each gun', w: 'tonnes', x: 0.58, y: 0.08 } }]],
  // 15. the surrender
  79: [[Hill, { k: 'morning', mode: 'breach', w: 'broke', v: 0, big: { text: '22 DEC', w: 'twenty', x: 0.75, y: 0.08 } }]],
  80: [[Hill, { k: 'morning', mode: 'surrender', w: 'surrendered', v: 1, cw: 1900, cy: -620, big: { text: '10:30 AM', w: 'half', x: 0.75, y: 0.08 } }]],
  81: [[Hill, { k: 'morning', mode: 'surrender', w: 'came', v: 2, cw: 2200 }], [Card, { at: 'only', v: 0, glow: '#E8B84A', big: { count: [0, 177], sub: 'fighters', w: 'seventy', y: 0.38 } }]],
  82: [[Beach, { k: 'morning', v: 3, who: [['herder', 'grieve', -600], ['woman', 'scared', -300], ['girl', 'scared', -140, 70, 0.7], ['oldman', 'sit', 200], ['woman2', 'grieve', 500], [3, 'stand', 900]], name: { name: 'THE TUNAIJ', sub: 'herders and farmers', w: 'tunaij' } }]],
  83: [[Hill, { k: 'noon', mode: 'blown', w: 'blew', v: 0, cw: 2800 }]],
  84: [[RProp, { kind: 'warden', head: 'DHAYAH · 22 DEC 1819', v: 1, tags: [{ text: '1 officer, 3 soldiers killed', x: 0.5, y: 0.2, w: 'officer' }, { text: '16 wounded', x: 0.5, y: 0.3, w: 'wounded' }] }]],
  // 16. the whole coast
  85: [[MapR, { focus: 'coast', zoom: 2200, pins: ['rak'], v: 0, w: 'campaign' }]],
  86: [[Camp, { k: 'dusk', fire: true, v: 1, who: [[0, 'stand', -400], [1, 'stand', 300]], big: { count: [0, 800], sub: 'sepoys left behind', w: 'eight', x: 0.72, y: 0.08 } }]],
  87: [[MapR, { focus: 'coast', zoom: 2000, pins: ['uaq', 'ajman', 'sharjah', 'dubai'], routes: { coast: 'draw' }, w: 'passed', v: 1, labels: false, tags: [{ text: 'Umm al-Quwain', x: 0.72, y: 0.3, w: 'umm' }, { text: 'Ajman', x: 0.62, y: 0.42, w: 'ajman' }, { text: 'Sharjah', x: 0.52, y: 0.56, w: 'sharjah' }, { text: 'Dubai', x: 0.38, y: 0.66, w: 'dubai' }] }]],
  88: [[SeaShip, { k: 'noon', ships: 2, fort: 'burn', w: 'pulled', v: 2 }]],
  89: [[SeaR, { k: 'dusk', mode: 'burn', w: 'bahrain', v: 0, tags: [{ text: 'Bahrain: 10 ships', x: 0.3, y: 0.25, w: 'ten' }] }], [MapR, { focus: 'gulf', zoom: 3000, pins: ['bahrain', 'lengeh'], at: 'lengeh', v: 3 }]],
  // 17. the General Treaty
  90: [[Room, { kind: 'tent', who: [['grant', 'talk', -400], ['hassan', 'listen', 300]], papers: true, v: 0, big: { text: 'JAN 1820', w: 'january', x: 0.75, y: 0.08 } }]],
  91: [[RProp, { kind: 'treaty', w: 'general', v: 1, tags: [{ text: 'Abu Dhabi', x: 0.2, y: 0.2, w: 'abu' }, { text: 'Dubai', x: 0.38, y: 0.15, w: 'dubai' }, { text: 'Sharjah', x: 0.62, y: 0.15, w: 'sharjah' }, { text: 'Ajman', x: 0.8, y: 0.2, w: 'ajman' }] }]],
  92: [[Card, { v: 2, glow: '#2B3A67', big: { text: 'PIRACY =', sub: 'any attack outside a declared war', w: 'defined', y: 0.35 } }]],
  93: [[RProp, { kind: 'warden', head: 'REGISTER · PORT CLEARANCE', v: 0, w: 'registration' }], [RProp, { kind: 'flag', raise: true, at: 'flag', w: 'flag', v: 1, bg: '#1E2A3A', floor: '#2A2234' }]],
  94: [[SeaR, { k: 'morning', mode: 'trade', v: 2, stamp: { text: 'NO SLAVE CARRYING', w: 'slaves', y: 0.22 } }]],
  95: [[Room, { kind: 'majlis', noFlag: true, who: [['hassan', 'grieve', -300]], v: 1, w: 'lost' }], [Room, { kind: 'majlis', noFlag: true, at: 'sultan', who: [['saqr', 'proud', 0], [-3, 'stand', 380]], v: 2, name: { name: 'SULTAN BIN SAQR', sub: 'Ruler of Ras al-Khaimah', w: 'sultan' } }]],
  // 18. a long shadow
  96: [[RProp, { kind: 'chain', w: 'chain', v: 0 }]],
  97: [[Card, { v: 1, glow: '#E8B84A', big: { text: '1853', sub: 'Perpetual Maritime Truce', w: 'perpetual', y: 0.38 } }]],
  98: [[MapR, { focus: 'coast', zoom: 2400, trucial: true, w: 'trucial', v: 2 }]],
  99: [[Card, { v: 0, glow: '#2B3A67', big: { text: '1820-1971', sub: 'Britain in the Gulf', w: 'britain', y: 0.38 } }]],
  100: [[Harbour, { k: 'morning', v: 1, big: { text: '1971', sub: 'United Arab Emirates', w: 'united', x: 0.72, y: 0.08 } }]],
  101: [[RProp, { kind: 'flag', v: 2, w: 'flags', bg: '#1E2A3A', floor: '#2A2234' }], [Harbour, { k: 'gold', at: 'red', v: 3, cw: 1900 }]],
  // 19. pirates or traders?
  102: [[RProp, { kind: 'gazetteer', v: 0, w: 'voice', stamp: { text: 'ONE VOICE', w: 'voice', y: 0.22 } }]],
  103: [[RProp, { kind: 'gazetteer', v: 2, w: 'lorimer', name: { name: 'J. G. LORIMER', sub: 'Gazetteer of the Persian Gulf, 1915', w: 'lorimer' } }]],
  104: [[Room, { kind: 'council', who: [['warden', 'read', -200], ['clerk', 'listen', 300]], papers: true, v: 1, name: { name: 'F. WARDEN', sub: 'Chief Secretary, Bombay', w: 'warden' } }]],
  105: [[RProp, { kind: 'warden', v: 3, w: 'piracy', big: { text: 'BEFORE 1804', sub: 'only two incidents', w: 'four', x: 0.5, y: 0.1 } }]],
  106: [[RProp, { kind: 'book1986', v: 0, w: 'book', big: { text: '1986', w: 'eighty', x: 0.78, y: 0.1 } }]],
  107: [[RProp, { kind: 'archive', w: 'written', v: 1, name: { name: 'SHEIKH DR SULTAN BIN MUHAMMAD AL QASIMI', sub: 'author, from the Company letters', w: 'sultan' } }]],
  108: [[SeaR, { k: 'gold', mode: 'trade', v: 2, w: 'pretext', stamp: { text: 'A PRETEXT', w: 'pretext', y: 0.22 } }]],
  // 20. the end
  109: [[RProp, { kind: 'books', v: 0, w: 'pirates', tags: [{ text: 'Pirates?', x: 0.28, y: 0.15, w: 'pirates' }, { text: 'Rival trade?', x: 0.72, y: 0.15, w: 'rival' }] }]],
  110: [[SeaShip, { k: 'dusk', ships: 1, dhows: true, v: 1 }], [Room, { kind: 'council', at: 'bombay', who: [['off1', 'point', -250], ['clerk', 'nod', 300]], v: 2 }]],
  111: [[Town, { k: 'dusk', mode: 'burn', w: 'burned', v: 3, cw: 2200 }], [Harbour, { k: 'dawn', at: 'back', v: 0 }]],
  112: [[MapR, { focus: 'coast', zoom: 2300, trucial: true, v: 1, big: { text: '150 YEARS', w: 'hundred', x: 0.72, y: 0.1 } }]],
  113: [[Card, { v: 2, glow: '#C8642E', big: { text: 'WHO WRITES', sub: 'history?', w: 'written', y: 0.38 } }]],
  114: [[RProp, { kind: 'archive', v: 3, w: 'open' }], [Title, { at: 'letters', ar: 'رأس الخيمة 1819', en: 'PIRATES OR TRADERS?' }]],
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
