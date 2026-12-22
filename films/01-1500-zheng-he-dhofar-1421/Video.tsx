// Zheng He's treasure fleet (1405-1433): the film. One or two shots per narrated sentence (part n); a second shot starts at its cue
// word (o.at) or half way through the sentence. Templates: zhshots.tsx (ZSea, ZHall, ZLand, ZDock, ZTown, ZObj, ZTitle) with this
// film's cast and sets in zhkit.tsx; SMap (the world map with China) from soshots.tsx; IPort and IRoom from ibshots.tsx; Card from
// shots.tsx.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import './ibkit';
import './sokit';
import './zhkit';
import { IPort, IRoom } from './ibshots';
import { SMap } from './soshots';
import { ZDock, ZHall, ZLand, ZObj, ZSea, ZTitle, ZTown } from './zhshots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const beats: Record<number, B[]> = {
  // 1. intro (hook: at frame 0 the red sails are already off the Dhofar coast, men on the beach pointing)
  1: [[ZSea, { k: 'gold', coast: 'dhofar', coastX: -1000, dir: 1, fleet: 7, fleetX: -200, fleetGap: 260, ships: [[900, 0.3, 'sail'], [250, 0.2, 'sail', 4]], beach: true, palm: true, who: [['dh2', 'point', -1250], ['dh5', 'shock', -900], ['dh8', 'watch', 1250]], v: 0, w: 'sails', big: { text: '1421', w: 'fourteen', x: 0.5, y: 0.08 }, name: { name: 'DHOFAR', sub: 'the coast of Oman', w: 'dhofar' } }]],
  2: [[ZSea, { k: 'gold', dir: 1, ships: [[200, 0.5, 'sail']], fleet: 6, v: 2, cw: 2000, w: 'masts', tags: [{ text: 'SEVERAL MASTS', x: 0.3, y: 0.16, w: 'masts' }] }], [ZSea, { at: 'dozens', k: 'gold', dir: 1, fleet: 12, fleetX: -1500, fleetGap: 250, ships: [[600, 0.28, 'sail'], [-500, 0.22, 'sail', 4], [1300, 0.18, 'sail', 3]], v: 1, tags: [{ text: 'DOZENS MORE', x: 0.6, y: 0.2, w: 'dozens' }] }]],
  3: [[SMap, { mx: 1530, my: -120, zoom: 1800, routes: { zh1: 'draw', zh6: 'draw' }, ship: ['zh1', 'go'], pins: ['nanjing', 'dhofar'], left: ['dhofar'], v: 0, w: 'chinese', tags: [{ text: 'CHINA → OMAN', x: 0.5, y: 0.14, w: 'world' }] }]],
  4: [[ZSea, { k: 'gold', dir: 1, ships: [[0, 0.6, 'moor']], cy: -650, cw: 1800, who: [['zheng', 'proud', 300, -255, 0.5]], v: 1, w: 'zheng', name: { name: 'ZHENG HE', sub: 'a Muslim admiral', w: 'zheng' } }]],
  5: [[Card, { v: 1, w: 'columbus', big: { text: '3 SHIPS', sub: 'Columbus, 1492', w: 'columbus', y: 0.3 } }], [ZObj, { at: 'small', kind: 'compare', v: 2, tags: [{ text: 'COLUMBUS', x: 0.25, y: 0.3, w: 'columbus' }, { text: 'TREASURE SHIP', x: 0.7, y: 0.12, w: 'small' }] }]],
  6: [[ZSea, { k: 'dusk', dir: 1, fleet: 8, ships: [[300, 0.3, 'sail']], fade: true, v: 3, w: 'vanish', stamp: { text: 'VANISHED', w: 'vanish', y: 0.3 } }], [ZTitle, { at: 'never' }]],
  // 2. the new China
  7: [[ZLand, { kind: 'banners', mongol: true, v: 0, w: 'ming', who: [['co1', 'cheer', -1300], ['cs3', 'cheer', 1250]], name: { name: 'THE MING', sub: 'from 1368', w: 'ming' } }]],
  8: [[ZHall, { kind: 'hall', who: [['yongle', 'proud', 0, -80, 1.05], ['co2', 'nod', -900], ['co5', 'nod', 900]], v: 1, w: 'yongle', name: { name: 'THE YONGLE EMPEROR', sub: 'took the throne in 1402', w: 'yongle' } }]],
  9: [[ZHall, { kind: 'hall', envoys: 5, who: [['yongle', 'proud', 0, -80, 1]], v: 2, w: 'envoys', tags: [{ text: 'ENVOYS FROM EVERY LAND', x: 0.5, y: 0.16, w: 'envoys' }] }]],
  10: [[ZHall, { kind: 'court', who: [['yongle', 'point', -700], ['zheng', 'walk', 900]], maxWalk: 500, v: 0, w: 'chose', tags: [{ text: 'A PALACE SERVANT', x: 0.6, y: 0.16, w: 'servants' }] }]],
  // 3. the boy from Yunnan
  11: [[ZLand, { kind: 'yunnan', v: 1, w: 'yunnan', name: { name: 'YUNNAN', sub: 'far from the sea', w: 'yunnan' }, big: { text: 'c. 1371', w: 'thirteen', x: 0.5, y: 0.08 } }], [SMap, { at: 'sea', mx: 1700, my: -60, zoom: 1300, pins: ['yunnan', 'nanjing'], left: ['yunnan'], v: 2 }]],
  12: [[ZLand, { kind: 'yunnan', who: [['hajji', 'talk', -300], ['mahe', 'listen', 0]], v: 0, cw: 1900, w: 'ma', name: { name: 'MA HE', sub: 'from a Muslim family', w: 'ma' } }]],
  13: [[SMap, { mx: 1360, my: -180, zoom: 1500, routes: { hajj: 'draw' }, pins: ['yunnan', 'mecca'], left: ['mecca'], v: 1, w: 'pilgrimage', stamp: { text: 'HAJJI', w: 'hajji', y: 0.3 } }]],
  14: [[ZLand, { kind: 'yunnan', smoke: true, riders: 5, who: [['mahe', 'scared', -700]], v: 2, w: 'swept', big: { text: 'AGE 10', w: 'ten', x: 0.5, y: 0.08 } }]],
  15: [[ZHall, { kind: 'gate', closed: true, who: [['mahe', 'walk', -900], ['co3', 'walk', -1150]], maxWalk: 600, v: 3, w: 'palace', tags: [{ text: "THE PRINCE'S PALACE", x: 0.5, y: 0.16, w: 'prince' }] }]],
  // 4. the servant rises
  16: [[ZHall, { kind: 'court', who: [['yongle', 'talk', -400], ['zhengY', 'nod', 300, 180, 1.1]], v: 1, w: 'closest', tags: [{ text: 'TALL AND STRONG', x: 0.6, y: 0.16, w: 'tall' }] }]],
  17: [[ZLand, { kind: 'war', who: [['zhengY', 'raise', -250], ['yongle', 'point', 350]], v: 1, w: 'war', big: { text: '1399 – 1402', w: 'war', x: 0.5, y: 0.08 } }]],
  18: [[ZHall, { kind: 'hall', who: [['yongle', 'talk', -300, -80], ['zheng', 'nod', 450]], v: 0, w: 'zheng', name: { name: 'ZHENG', sub: 'a new name', w: 'zheng' } }]],
  19: [[ZHall, { kind: 'hall', who: [['yongle', 'point', -300, -80], ['zheng', 'proud', 450]], v: 2, w: 'fourteenohfive', big: { text: '1405', w: 'fourteenohfive', x: 0.5, y: 0.08 }, name: { name: 'ZHENG HE', sub: 'admiral', w: 'commander' } }], [ZSea, { at: 'largest', k: 'morning', fleet: 14, fleetX: -1600, fleetGap: 230, ships: [[0, 0.3, 'moor'], [-950, 0.22, 'moor', 4], [950, 0.22, 'moor', 4]], v: 1, tags: [{ text: 'THE LARGEST FLEET', x: 0.5, y: 0.16, w: 'largest' }] }]],
  // 5. the treasure ships
  20: [[ZDock, { build: [0.1, 0.6], logs: true, who: [['cs1', 'pry', -1200], ['cs4', 'pry', -700], ['cs7', 'pull', 600], ['cs9', 'carry', 1100]], v: 0, w: 'nanjing', name: { name: 'NANJING', sub: 'the dockyards', w: 'nanjing' } }]],
  21: [[ZSea, { k: 'morning', fleet: 16, fleetX: -1700, fleetGap: 220, ships: [[-700, 0.24, 'sail', 4], [200, 0.3, 'sail'], [1000, 0.22, 'sail', 4]], v: 1, w: 'two', big: { count: [0, 250], suffix: '+ SHIPS', sub: 'about 27,000 men', w: 'two', y: 0.08 } }]],
  22: [[ZDock, { launch: true, w: 'treasure', who: [['cs2', 'cheer', -1300], ['cs6', 'cheer', 1300]], v: 2, name: { name: 'TREASURE SHIPS', sub: 'bao chuan', w: 'treasure' } }]],
  23: [[ZObj, { kind: 'compare', v: 0, w: 'hundred', big: { text: '140 M?', sub: '9 masts, said a later book', w: 'hundred', y: 0.08 } }]],
  24: [[ZObj, { kind: 'compare', v: 1, w: 'doubt', stamp: { text: 'DOUBTED', w: 'doubt', y: 0.3, x: 0.3 }, tags: [{ text: 'STILL FAR BIGGER', x: 0.65, y: 0.14, w: 'bigger' }] }]],
  25: [[ZObj, { kind: 'rudder', v: 2, w: 'rudder', big: { text: '11 M RUDDER', w: 'eleven', y: 0.08 } }]],
  // 6. why they sailed
  26: [[ZSea, { k: 'noon', fleet: 10, ships: [[100, 0.34, 'sail']], v: 3, w: 'conquer', stamp: { text: 'NOT TO CONQUER', w: 'conquer', y: 0.28, x: 0.5 } }]],
  27: [[ZObj, { kind: 'trade', left: 'silk', right: 'bowls', v: 0, w: 'porcelain', tags: [{ text: 'SILK', x: 0.3, y: 0.15, w: 'silk' }, { text: 'PORCELAIN', x: 0.7, y: 0.15, w: 'porcelain' }, { text: 'GOLD', x: 0.5, y: 0.85, w: 'gold' }] }]],
  28: [[IRoom, { kind: 'zamorin', who: [['hking', 'listen', -350], ['co2', 'read', 300], ['co6', 'nod', 650]], v: 1, w: 'recognise', tags: [{ text: 'RECOGNISE THE EMPEROR', x: 0.5, y: 0.14, w: 'recognise' }] }]],
  29: [[Card, { v: 2, w: 'trade', tags: [{ text: 'TRADE', x: 0.25, y: 0.45, w: 'trade' }, { text: 'DIPLOMACY', x: 0.5, y: 0.55, w: 'diplomacy' }, { text: 'POWER', x: 0.75, y: 0.45, w: 'power' }] }]],
  // 7. the first voyages
  30: [[SMap, { mx: 1950, my: -60, zoom: 1300, routes: { zh1: 'draw' }, ship: ['zh1', 'go'], pins: ['nanjing', 'champa', 'malacca', 'calicut'], left: ['calicut'], v: 0, w: 'three', big: { text: '3 VOYAGES', sub: '1405 – 1411', w: 'three', x: 0.5, y: 0.08 } }]],
  31: [[SMap, { mx: 1700, my: -20, zoom: 1500, routes: { zh1: 1 }, pins: ['champa', 'java', 'malacca', 'calicut'], left: ['calicut'], v: 2, w: 'vietnam' }], [ZSea, { at: 'calicut', coast: 'calicut', k: 'gold', dir: 1, ships: [[500, 0.3, 'arrive']], fleet: 6, fleetX: 200, v: 1, name: { name: 'CALICUT', sub: 'India', w: 'calicut' } }]],
  32: [[ZObj, { kind: 'stone', v: 0, w: 'stone', name: { name: 'GALLE', sub: 'Ceylon, 1409', w: 'ceylon' }, tags: [{ text: 'CHINESE', x: 0.22, y: 0.3, w: 'chinese' }, { text: 'TAMIL', x: 0.22, y: 0.45, w: 'tamil' }, { text: 'PERSIAN', x: 0.22, y: 0.6, w: 'persian' }] }]],
  33: [[ZObj, { kind: 'stone', v: 3, cw: 1500, w: 'thanks', tags: [{ text: 'EACH IN THEIR OWN TONGUE', x: 0.5, y: 0.78, w: 'tongue' }] }]],
  // 8. Hormuz
  34: [[SMap, { mx: 1300, my: -40, zoom: 1700, routes: { zh1: 1 }, pins: ['calicut', 'hormuz'], left: ['hormuz'], v: 1, w: 'further', tags: [{ text: 'FURTHER?', x: 0.4, y: 0.3, w: 'further' }] }]],
  35: [[SMap, { mx: 1250, my: -160, zoom: 1200, routes: { zh1: 1, zh4: 'draw' }, ship: ['zh4', 'go'], pins: ['calicut', 'hormuz'], left: ['hormuz'], v: 2, w: 'hormuz', big: { text: 'c. 1414', w: 'fourteen', x: 0.3, y: 0.62 } }], [ZSea, { at: 'gate', coast: 'hormuz', k: 'morning', dir: 1, ships: [[400, 0.3, 'arrive']], fleet: 5, fleetX: 300, v: 0, name: { name: 'HORMUZ', sub: 'the gate of the Gulf', w: 'gate' } }]],
  36: [[ZTown, { place: 'hormuz', stalls: [[-1200, 'silk'], [-400, 'incense'], [400, 'resin'], [1200, 'bowls']], crowd: 6, crowdX: -1300, crowdGap: 520, v: 1, w: 'richest', tags: [{ text: 'ONE OF THE RICHEST PORTS', x: 0.5, y: 0.14, w: 'richest' }] }], [SMap, { at: 'power', mx: 1140, my: -200, zoom: 700, pins: ['hormuz', 'muscat', 'qalhat'], left: ['muscat'], v: 0, tags: [{ text: 'THE POWER OF HORMUZ', x: 0.5, y: 0.14, w: 'power' }] }]],
  37: [[ZSea, { k: 'gold', dir: 1, ships: [[0, 0.6, 'moor']], cy: -650, cw: 1800, who: [['zheng', 'talk', -350, -255, 0.5], ['mahuan', 'write', 250, -255, 0.5]], v: 2, w: 'interpreter', name: { name: 'MA HUAN', sub: 'Muslim interpreter', w: 'ma' }, tags: [{ text: 'ARABIC · PERSIAN', x: 0.5, y: 0.86, w: 'arabic' }] }]],
  38: [[ZObj, { kind: 'book', v: 0, w: 'wrote', title: 'YINGYA SHENGLAN', tags: [{ text: "SURVEY OF THE OCEAN'S SHORES", x: 0.5, y: 0.8, w: 'book' }] }]],
  // 9. the giraffe
  39: [[ZObj, { kind: 'gangway', v: 0, w: 'strange', tags: [{ text: 'A STRANGE GIFT', x: 0.5, y: 0.14, w: 'strange' }] }]],
  40: [[SMap, { mx: 1500, my: 80, zoom: 1500, routes: { gir: 'draw' }, ship: ['gir', 'go'], pins: ['malindi', 'bengal', 'nanjing'], left: ['malindi'], v: 2, w: 'giraffe', tags: [{ text: 'A GIRAFFE', x: 0.5, y: 0.16, w: 'giraffe' }] }]],
  41: [[ZHall, { kind: 'gate', giraffe: true, crowd: 6, crowdX: 300, crowdGap: 230, ckind: 'co', cacts: ['shock', 'shock', 'watch', 'point'], v: 1, w: 'never' }]],
  42: [[ZObj, { kind: 'scroll', v: 2, w: 'qilin', big: { text: 'QILIN?', w: 'qilin', y: 0.08 }, tags: [{ text: 'ONLY UNDER A JUST RULER', x: 0.5, y: 0.8, w: 'just' }] }]],
  43: [[ZHall, { kind: 'gate', giraffe: true, who: [['yongle', 'proud', 600, 180, 1.05], ['co2', 'nod', 900], ['co5', 'nod', 1150]], v: 3, w: 'emperor', big: { text: '1415', w: 'fifteen', x: 0.5, y: 0.08 } }]],
  // 10. to Arabia
  44: [[SMap, { mx: 1150, my: 20, zoom: 1300, routes: { zh5: 'draw', zh5b: 'draw' }, ship: ['zh5', 'go'], pins: ['calicut', 'aden', 'mogadishu', 'malindi'], left: ['aden', 'mogadishu', 'malindi'], v: 0, w: 'fifth', big: { text: '1417 – 1419', w: 'fifth', x: 0.5, y: 0.08 } }]],
  45: [[SMap, { mx: 1050, my: 100, zoom: 1000, routes: { zh5: 1, zh5b: 1 }, pins: ['aden', 'mogadishu', 'malindi'], left: ['aden', 'mogadishu', 'malindi'], v: 2, w: 'aden' }]],
  46: [[ZObj, { kind: 'animals', v: 1, w: 'lions', tags: [{ text: 'LIONS', x: 0.22, y: 0.16, w: 'lions' }, { text: 'OSTRICHES', x: 0.5, y: 0.16, w: 'ostriches' }, { text: 'ZEBRAS', x: 0.78, y: 0.16, w: 'zebras' }] }]],
  // 11. Dhofar
  47: [[SMap, { mx: 1200, my: -60, zoom: 1100, routes: { zh6: 'draw' }, ship: ['zh6', 'go'], pins: ['calicut', 'dhofar'], left: ['dhofar'], v: 0, w: 'sixth', big: { text: '1421', w: 'fourteen', x: 0.3, y: 0.62 } }], [ZSea, { at: 'anchored', coast: 'dhofar', coastX: -700, k: 'morning', dir: 1, ships: [[300, 0.3, 'moor'], [1000, 0.22, 'moor', 4]], fleet: 6, fleetX: -200, rowers: 2, rowX: 500, v: 1, name: { name: 'DHOFAR', sub: 'the sixth voyage', w: 'dhofar' } }]],
  48: [[ZTown, { place: 'zafar', sea: true, crowd: 5, crowdX: -1500, crowdGap: 300, v: 0, w: 'zafar', name: { name: 'ZAFAR', sub: 'today al-Baleed, Salalah', w: 'zafar' } }]],
  49: [[ZTown, { place: 'zafar', king: true, crowd: 3, crowdX: 700, crowdGap: 280, v: 2, w: 'king', tags: [{ text: 'MUSLIMS', x: 0.3, y: 0.16, w: 'muslims' }, { text: 'RESPECT', x: 0.7, y: 0.16, w: 'respect' }] }]],
  50: [[ZTown, { place: 'zafar', criers: true, stalls: [[-900, 'incense'], [900, 'resin']], crowd: 3, crowdX: -300, crowdGap: 300, v: 1, w: 'call' }]],
  51: [[ZTown, { place: 'zafar', stalls: [[-1300, 'incense'], [-450, 'resin'], [400, 'incense'], [1250, 'resin']], popGoods: true, crowd: 3, crowdX: -900, crowdGap: 860, v: 3, w: 'frankincense', tags: [{ text: 'FRANKINCENSE', x: 0.2, y: 0.14, w: 'frankincense' }, { text: "DRAGON'S BLOOD", x: 0.4, y: 0.24, w: 'dragons' }, { text: 'MYRRH', x: 0.6, y: 0.14, w: 'myrrh' }, { text: 'ALOES', x: 0.8, y: 0.24, w: 'aloes' }] }]],
  52: [[ZObj, { kind: 'trade', left: 'incense', right: 'silk', v: 0, w: 'silk', tags: [{ text: 'SILK', x: 0.7, y: 0.12, w: 'silk' }, { text: 'PORCELAIN', x: 0.7, y: 0.78, w: 'porcelain' }] }]],
  53: [[ZObj, { kind: 'tree', drops: true, knife: true, v: 1, w: 'tree', tags: [{ text: 'THE MOUNTAINS OF DHOFAR', x: 0.5, y: 0.14, w: 'mountains' }] }], [ZObj, { at: 'gold', kind: 'tree', drops: true, v: 2, cw: 1300, stamp: { text: 'WORTH MORE THAN GOLD', w: 'gold', y: 0.24, x: 0.5 } }]],
  54: [[ZSea, { coast: 'dhofar', coastX: -900, k: 'gold', dir: -1, ships: [[200, 0.3, 'sail']], fleet: 5, fleetX: 300, rowers: 1, rowX: -300, v: 0, w: 'envoys', tags: [{ text: 'DHOFAR ENVOYS SAIL FOR CHINA', x: 0.5, y: 0.14, w: 'envoys' }] }]],
  55: [[ZTown, { place: 'zafar', ostrich: true, crowd: 3, crowdX: 200, crowdGap: 340, v: 2, w: 'camel', tags: [{ text: '"CAMEL BIRD"', x: 0.5, y: 0.16, w: 'camel' }], stamp: { text: 'OSTRICH', w: 'ostrich', y: 0.32 } }]],
  // 12. what the ground kept
  56: [[Card, { v: 1, w: 'books', stamp: { text: 'NOT ONLY IN BOOKS', w: 'words', y: 0.35, x: 0.5 } }]],
  57: [[ZObj, { kind: 'shards', v: 0, w: 'albaleed', name: { name: 'AL-BALEED', sub: 'Salalah', w: 'albaleed' }, tags: [{ text: 'CHINESE PORCELAIN', x: 0.5, y: 0.16, w: 'porcelain' }] }]],
  58: [[ZObj, { kind: 'coin', v: 2, w: 'coins', tags: [{ text: 'OLD CHINESE COINS', x: 0.5, y: 0.16, w: 'coins' }] }]],
  59: [[SMap, { mx: 1640, my: -80, zoom: 1700, routes: { zh1: 1, zh6: 1 }, pins: ['dhofar', 'nanjing'], left: ['dhofar'], v: 1, w: 'road', stamp: { text: 'ONE ROAD', w: 'road', y: 0.3 } }]],
  // 13. a stop, then a return
  60: [[ZHall, { kind: 'empty', v: 0, w: 'died', big: { text: '1424', w: 'twentyfour', y: 0.08 } }]],
  61: [[ZHall, { kind: 'hall', who: [['hongxi', 'order', 0, -80], ['co2', 'nod', -800], ['co6', 'nod', 800]], coins: true, v: 2, w: 'stopped', stamp: { text: 'STOP', w: 'stopped', y: 0.3, x: 0.3 } }]],
  62: [[ZHall, { kind: 'hall', who: [['xuande', 'point', 0, -80], ['co3', 'nod', -800], ['zhengOld', 'nod', 800]], v: 1, w: 'xuande', name: { name: 'THE XUANDE EMPEROR', sub: 'the grandson', w: 'xuande' } }]],
  63: [[ZSea, { k: 'morning', ships: [[300, 0.34, 'moor']], fleet: 8, beach: true, who: [['zhengOld', 'walk', -1000], ['co4', 'walk', -1250, 440, 0.95]], maxWalk: 700, v: 3, w: 'seventh', big: { text: '1431', w: 'thirtyone', x: 0.5, y: 0.08 }, tags: [{ text: 'PAST 60', x: 0.5, y: 0.86, w: 'sixty' }] }]],
  // 14. the last voyage
  64: [[SMap, { mx: 1350, my: -60, zoom: 1700, routes: { zh1: 'draw', zh4: 'draw', zh6: 'draw', zh5: 'draw' }, pins: ['hormuz', 'dhofar', 'aden'], left: ['dhofar', 'aden'], v: 2, w: 'hormuz', big: { text: '7TH VOYAGE', w: 'last', x: 0.5, y: 0.08 } }]],
  65: [[SMap, { mx: 1180, my: -110, zoom: 1300, routes: { zhmecca: 'draw' }, ship: ['zhmecca', 'go'], pins: ['calicut', 'jeddah', 'mecca'], left: ['mecca'], below: ['jeddah'], v: 0, w: 'seven', big: { text: '7 MEN', w: 'seven', x: 0.6, y: 0.62 } }]],
  66: [[ZObj, { kind: 'book', fillAll: true, title: 'MECCA', v: 2, w: 'year', big: { text: 'ABOUT 1 YEAR', w: 'year', y: 0.08 } }]],
  67: [[SMap, { mx: 1600, my: -140, zoom: 1800, routes: { zh1: 1, zhmecca: 1 }, pins: ['nanjing', 'mecca'], left: ['mecca'], v: 3, w: 'linked', stamp: { text: 'CHINA ↔ ARABIA', w: 'linked', y: 0.3 } }]],
  // 15. the admiral's death
  68: [[ZSea, { k: 'night', ships: [[0, 0.5, 'sail']], lights: true, v: 0, w: 'never' }]],
  69: [[ZObj, { kind: 'chair', v: 1, w: 'died', big: { text: '1433', w: 'thirtythree', y: 0.08 } }]],
  70: [[ZSea, { k: 'dawn', ships: [[900, 0.12, 'sail', 3]], v: 2, w: 'sea', tags: [{ text: 'BURIED AT SEA?', x: 0.5, y: 0.16, w: 'buried' }] }]],
  71: [[ZObj, { kind: 'tomb', v: 0, w: 'tomb', name: { name: 'NANJING', sub: 'a tomb with his name', w: 'nanjing' }, stamp: { text: 'EMPTY?', w: 'empty', y: 0.3 } }]],
  // 16. the ships are left to rot
  72: [[ZHall, { kind: 'empty', v: 3, w: 'died', big: { text: '1435', w: 'two', y: 0.08 }, stamp: { text: 'THE END OF THE VOYAGES', w: 'forever', y: 0.62, x: 0.5 } }]],
  73: [[ZHall, { kind: 'court', who: [['co1', 'angry', -800], ['co5', 'refuse', -300], ['co8', 'order', 300], ['liu', 'angry', 800]], coins: true, v: 1, w: 'wasted', tags: [{ text: 'WASTED MONEY', x: 0.3, y: 0.16, w: 'wasted' }] }], [ZLand, { at: 'north', kind: 'wall', v: 0, tags: [{ text: 'DANGER FROM THE NORTH', x: 0.5, y: 0.14, w: 'north' }] }]],
  74: [[ZHall, { kind: 'archive', smoke: true, who: [['liu', 'read', 300, 180]], v: 2, w: 'burned', tags: [{ text: 'A FAMOUS STORY', x: 0.5, y: 0.14, w: 'story' }] }]],
  75: [[ZHall, { kind: 'archive', who: [['liu', 'stand', 300]], v: 0, w: 'doubt', stamp: { text: 'DOUBTED', w: 'doubt', y: 0.3, x: 0.35 } }], [ZSea, { at: 'rot', k: 'dusk', ships: [[-300, 0.3, 'moor'], [700, 0.24, 'moor', 4]], rotten: true, v: 1, stamp: { text: 'LEFT TO ROT', w: 'rot', y: 0.3 } }]],
  76: [[Card, { v: 2, w: 'banning', stamp: { text: 'SEA BAN', w: 'banning', y: 0.35, x: 0.5 }, tags: [{ text: 'NO SEA TRADE WITHOUT PERMISSION', x: 0.5, y: 0.7, w: 'permission' }] }]],
  // 17. sixty-five years later
  77: [[IPort, { place: 'calicut', k: 'gold', ships: [['galleon', 300, 0.4, 'arrive'], ['galleon', 900, 0.35, 'arrive'], ['galleon', -400, 0.32, 'arrive']], crowd: 4, ckind: 'om', v: 1, w: 'calicut', name: { name: 'CALICUT', sub: '1498', w: 'calicut' }, tags: [{ text: 'VASCO DA GAMA', x: 0.5, y: 0.16, w: 'vasco' }] }]],
  78: [[ZObj, { kind: 'compare', v: 2, w: 'boats', tags: [{ text: "DA GAMA'S SHIP", x: 0.25, y: 0.3, w: 'three' }, { text: 'TREASURE SHIP', x: 0.7, y: 0.12, w: 'treasure' }] }]],
  79: [[ZSea, { k: 'noon', ships: [], portu: [600, 1300], fire: true, v: 0, w: 'cannons', tags: [{ text: 'CANNONS', x: 0.5, y: 0.16, w: 'cannons' }] }], [SMap, { at: 'stay', mx: 1100, my: 60, zoom: 1700, routes: { gama: 'draw' }, ship: ['gama', 'go'], pins: ['cape', 'malindi', 'calicut'], left: ['malindi'], v: 2 }]],
  80: [[SMap, { mx: 1500, my: -20, zoom: 1800, pins: ['calicut', 'nanjing'], v: 1, w: 'chinese', stamp: { text: 'NO CHINESE SHIPS', w: 'chinese', y: 0.3 }, tags: [{ text: '65 YEARS LATER', x: 0.5, y: 0.14, w: 'ocean' }] }]],
  // 18. what if
  81: [[Card, { q: true, v: 0, w: 'what', stamp: { text: 'WHAT IF?', w: 'what', y: 0.75, x: 0.5 } }]],
  82: [[SMap, { mx: 600, my: -200, zoom: 3400, routes: { zh5b: 1, zh5: 1, zh1: 1 }, pins: ['nanjing', 'malindi'], left: ['malindi'], v: 2, w: 'america', tags: [{ text: 'AFRICA', x: 0.4, y: 0.6, w: 'africa' }, { text: 'AMERICA?', x: 0.12, y: 0.3, w: 'america' }] }]],
  83: [[ZSea, { k: 'dusk', ships: [[0, 0.3, 'moor']], ghost: 0.5, v: 1, w: 'knows' }]],
  84: [[ZHall, { kind: 'gate', closed: true, v: 2, w: 'back', stamp: { text: 'TURNED AWAY', w: 'back', y: 0.3, x: 0.5 } }], [ZSea, { at: 'europe', k: 'gold', ships: [], caravels: [-1200, -500], v: 0, tags: [{ text: 'EUROPE SAILS', x: 0.5, y: 0.16, w: 'sail' }] }]],
  // 19. the close
  85: [[ZObj, { kind: 'tree', drops: true, k: 'gold', v: 0, w: 'frankincense', name: { name: 'SALALAH', sub: 'today', w: 'salalah' } }]],
  86: [[ZObj, { kind: 'shards', k: 'dusk', v: 1, w: 'ruins', tags: [{ text: 'AL-BALEED', x: 0.5, y: 0.16, w: 'albaleed' }] }]],
  87: [[ZSea, { coast: 'dhofar', coastX: -1000, k: 'dusk', dir: 1, ships: [[400, 0.3, 'moor'], [1100, 0.22, 'moor', 4]], fleet: 6, fleetX: -200, ghost: 0.85, v: 2, w: 'six', big: { text: '600 YEARS AGO', w: 'six', y: 0.08 } }]],
  88: [[ZSea, { coast: 'dhofar', coastX: -1000, k: 'dusk', ships: [[300, 0.3, 'sail']], fleet: 6, fleetX: 0, sailFleet: true, fade: true, v: 0, w: 'never' }]],
  89: [[ZObj, { kind: 'book', shut: true, title: 'MA HUAN', v: 1, w: 'book' }], [ZTitle, { at: 'memory', k: 'dusk' }]],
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
  if (t1 - t0 > 6.8 && Tm !== ZTitle) LIST.push([Tm({ ...o, v: (o.v ?? 0) + 1, cw: Math.round((o.cw ?? (Tm === SMap ? 0 : 2300)) * 0.82) || undefined, zoom: o.zoom ? Math.round(o.zoom * 0.8) : undefined, arrive: false, twin: true }), t0 + (t1 - t0) / 2]);
});

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#141022' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
