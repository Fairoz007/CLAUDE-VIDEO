// Gwadar 1958: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word (`at`) or
// half way through the sentence. Templates: gwshots.tsx (Shore, GMap, Sail, Court, Mount, Cliff, Deal, GTitle), sushots.tsx
// (Inside majlis, Port at Muscat) and shots.tsx (Card). Cast in gwkit.tsx (sultanb, saifb, imam, nasir, khan2, kguard, wali,
// wali58, newwali, saidy, taimur, saidt, brit, clerk, worker, condrick, helper, noon, viqar, dipl, pk1, pk2, pkman, pkwoman,
// pkkid, omsol; bl0.. Baloch men, bw0.. women, bk0.. children, pm0.. townsmen) and sukit.tsx (cr0.. Omani men).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, O, tw } from './shots';
import { Inside, Port } from './sushots';
import { Cliff, Court, Deal, GMap, GTitle, Mount, Sail, Shore } from './gwshots';
import './gwkit';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const MJ = { kind: 'majlis' } as const;
const MU = { place: 'muscat' } as const;
const DEAL = ['OMANI CITIZENSHIP', 'JOIN THE SULTAN\'S FORCES', 'A SHARE OF OIL'];
const beats: Record<number, B[]> = {
  // 1. intro (hook: the red flag coming down over the fort, frame 0)
  1: [[Shore, { k: 'morning', om: 'lower', lowerW: 'pole', fort: { x: 300, s: 0.75 }, cx: 250, cy: -520, cw: 1900, boats: 2, bx: -1100, folk: 5, folkX: -780, folkGap: 150, fmode: 'watch', huts: false, v: 0, w: 'fishermen' }]],
  2: [[Shore, { k: 'morning', om: 0.45, fort: { x: 300, s: 0.75 }, cx: 600, cy: -640, cw: 1300, huts: false, boats: 0, v: 1, w: 'september', big: { text: '8 SEPT 1958', w: 'september', x: 0.3, y: 0.1 } }]],
  3: [[Card, { v: 2, glow: '#C8102E', big: { text: '174', sub: 'years under this flag', w: 'seventyfour', y: 0.36 } }]],
  4: [[GMap, { focus: 'gulf', zoom: 3600, pins: ['gwadar', 'karachi'], pk: 1, v: 0, w: 'gwadar', name: { name: 'GWADAR', sub: 'Makran coast, Pakistan today', w: 'gwadar' } }]],
  5: [[GMap, { focus: 'gulf', zoom: 3900, pins: ['muscat', 'gwadar'], routes: { flee: 'draw' }, red: 'on', v: 1, w: 'omani' }]],
  6: [[GTitle, { ar: 'جوادر', en: 'GWADAR · 1784-1958', w: 'story' }]],
  // 2. the brothers
  7: [[Port, { ...MU, k: 'dusk', ship: 'none', dhows: true, v: 2, w: 'begins', big: { text: '1783', w: '1783', x: 0.8, y: 0.08 } }]],
  8: [[Inside, { ...MJ, who: [['imam', 'sit', 0], ['cr1', 'guard', 520], ['cr2', 'guard', -520]], v: 0, w: 'imam', name: { name: 'IMAM AHMAD BIN SAID', sub: 'founder of the Al Busaid state', w: 'imam' } }], [Inside, { at: 'sons', ...MJ, who: [['sultanb', 'angry', -350], ['saifb', 'talk', -650], ['cr3', 'refuse', 400]], v: 1 }]],
  9: [[Inside, { ...MJ, who: [['sultanb', 'proud', -100]], cw: 1400, v: 2, w: 'sultan', name: { name: 'SULTAN BIN AHMAD', sub: 'an Omani prince', w: 'sultan' } }]],
  10: [[Inside, { ...MJ, who: [['sultanb', 'order', -400], ['saifb', 'raise', -700], ['cr4', 'guard', 450], ['cr1', 'guard', 700]], v: 3, w: 'brother', stamp: { text: 'FAILED', w: 'failed', x: 0.7, y: 0.3 } }]],
  11: [[Port, { ...MU, k: 'dusk', ship: 'none', who: [['sultanb', 'watch', -300]], cw: 1700, v: 0, w: 'leave' }]],
  12: [[Sail, { k: 'dusk', dhows: 2, boss: 'sultanb', coast: 'muscat', v: 1, w: 'sea' }], [GMap, { at: 'east', focus: 'gulf', zoom: 3400, pins: ['muscat', 'gwadar'], routes: { flee: 'draw' }, boat: ['flee', 'go'], v: 2 }]],
  // 3. the Khan of Kalat
  13: [[GMap, { focus: 'kalat', zoom: 3000, pins: ['gwadar', 'kalat'], routes: { kalat: 'draw' }, kalatLand: 'fill', v: 3, w: 'baloch', tags: [{ text: 'BALOCH LANDS', w: 'baloch', x: 0.62, y: 0.28 }] }]],
  14: [[Court, { kind: 'kalat', who: [['nasir', 'proud', 0], ['kguard', 'guard', 560], ['kguard2', 'guard', -560]], v: 0, w: 'nasir', name: { name: 'MIR NASIR KHAN', sub: 'Khan of Kalat', w: 'nasir' } }]],
  15: [[Mount, { k: 'gold', riders: [['sultanb', -700], ['cr1', -1150]], v: 1, w: 'prince' }], [Court, { at: 'refugee', kind: 'kalat', who: [['sultanb', 'walk', -1100], ['nasir', 'listen', 450], ['kguard', 'guard', 900]], maxWalk: 500, v: 2 }]],
  16: [[Court, { kind: 'kalat', who: [['nasir', 'tell', 300], ['sultanb', 'nod', -300]], v: 3, w: 'gave', tags: [{ text: 'GWADAR', w: 'gwadar', x: 0.55, y: 0.25 }] }]],
  17: [[Card, { v: 0, glow: '#C9A24A', big: { text: '~1784', w: '1784', y: 0.38 } }]],
  18: [[Card, { v: 1, q: true, glow: '#C8102E', w: 'terms' }]],
  19: [[Court, { kind: 'kalat', scroll: true, head: 'GWADAR', v: 2, w: 'question' }]],
  // 4. gift or trust
  20: [[Court, { kind: 'kalat', who: [['khan2', 'tell', 200], ['kguard', 'listen', -350]], v: 0, w: 'time', tags: [{ text: 'FOR A TIME?', w: 'time', x: 0.6, y: 0.22 }] }]],
  21: [[Shore, { k: 'morning', fort: { x: 400, s: 0.7 }, who: [['wali', 'proud', -200], ['cr2', 'guard', 150]], boats: 1, v: 1, w: 'gift', tags: [{ text: 'A GIFT?', w: 'gift', x: 0.35, y: 0.2 }] }]],
  22: [[Court, { kind: 'kalat', scroll: true, head: 'GWADAR', v: 3, w: 'settle' }]],
  23: [[Shore, { k: 'noon', fort: { x: 650, s: 0.6 }, who: [['sultanb', 'walk', -900], ['cr1', 'walk', -1200]], maxWalk: 700, boats: 3, v: 2, w: 'wait' }]],
  24: [[Shore, { k: 'dawn', fort: { x: 650, s: 0.6 }, dhows: true, boats: 1, who: [['sultanb', 'point', -400], ['cr3', 'listen', -700]], v: 0, w: 'base' }], [GMap, { at: 'arabian', focus: 'gulf', zoom: 3600, pins: ['gwadar', 'sohar'], routes: { raid: 'draw' }, v: 3 }]],
  25: [[Shore, { k: 'dusk', fort: { x: 650, s: 0.6 }, who: [['sultanb', 'watch', 0]], cx: 100, cw: 1600, boats: 1, bx: -900, v: 1, w: 'moment' }]],
  // 5. back to Muscat
  26: [[Card, { v: 2, glow: '#C9A24A', big: { text: '1792', w: '1792', y: 0.38 } }]],
  27: [[Port, { ...MU, k: 'morning', ship: 'arrive', sx: 500, ss: 0.6, dhows: true, who: [['sultanb', 'proud', -700], ['cr2', 'cheer', -1000], ['cr4', 'cheer', -400]], v: 3, w: 'ruler', name: { name: 'SULTAN BIN AHMAD', sub: 'ruler of Muscat', w: 'ruler' } }]],
  28: [[Inside, { ...MJ, who: [['sultanb', 'refuse', -100], ['cr1', 'guard', 520]], v: 0, w: 'kept', tags: [{ text: 'STAYS OMANI', w: 'kept', x: 0.6, y: 0.22 }] }]],
  29: [[Inside, { ...MJ, who: [['sultanb', 'order', -300], ['wali', 'nod', 250]], v: 1, w: 'governor' }], [Shore, { at: 'soldiers', k: 'morning', fort: { x: 700, s: 0.62 }, who: [['wali', 'walk', -900], ['cr1', 'walk', -1150], ['cr2', 'walk', -1400]], maxWalk: 600, v: 2 }]],
  30: [[Card, { v: 3, glow: '#8E2638', big: { text: '1792 - 1804', sub: 'twelve years of rule', w: 'twelve', y: 0.36 } }], [Sail, { at: 'expedition', k: 'dusk', dhows: 3, v: 0 }]],
  31: [[Inside, { ...MJ, who: [['saidy', 'proud', -50], ['cr2', 'guard', 450], ['cr3', 'guard', -500]], cw: 1600, v: 1, w: 'said', name: { name: 'SAID BIN SULTAN', sub: 'his son and heir', w: 'said' } }]],
  // 6. Gwadar itself
  32: [[Shore, { k: 'morning', cw: 2700, cy: -460, folk: 3, folkX: -800, boats: 3, v: 2, w: 'town' }]],
  33: [[GMap, { focus: 'gwadarx', zoom: 420, hammer: true, pins: [], labels: false, v: 0, w: 'hammer', tags: [{ text: 'HAMMERHEAD', w: 'hammer', x: 0.5, y: 0.2 }] }]],
  34: [[Shore, { k: 'noon', fort: false, cx: -1100, cw: 2000, boats: 3, bx: -1500, folk: 2, folkX: -400, v: 1, w: 'houses' }]],
  35: [[Shore, { k: 'morning', fort: false, net: true, boats: 2, bx: -1500, afloat: 2, cx: 0, cw: 1900, v: 3, w: 'fishing', tags: [{ text: 'BALOCH FISHERMEN', w: 'baloch', x: 0.3, y: 0.2 }] }]],
  36: [[Shore, { k: 'noon', fort: { x: 300, s: 0.75 }, cx: 300, cy: -500, cw: 1800, huts: false, who: [['wali', 'proud', -300], ['cr4', 'guard', 50]], boats: 0, v: 0, w: 'fort', name: { name: 'THE OMANI WALI', sub: 'governor of Gwadar', w: 'governor' } }]],
  37: [[Shore, { k: 'gold', steamer: 'far', stx: 1600, folk: 4, folkX: -900, fmode: 'watch', boats: 2, v: 1, w: 'british' }]],
  // 7. the telegraph
  38: [[GMap, { focus: 'coast', zoom: 4400, pins: ['bombay', 'karachi', 'gwadar', 'jask'], routes: { tele: 'draw' }, v: 2, w: 'telegraph', big: { text: '1860s', w: '1860s', x: 0.8, y: 0.08 } }]],
  39: [[Shore, { k: 'morning', fort: { x: 1100, s: 0.55 }, poles: 'raise', who: [['worker', 'pull', -400], ['bl2', 'hammer', -800], ['brit', 'point', 200]], boats: 0, huts: false, v: 3, w: 'line' }]],
  40: [[Court, { kind: 'tele', who: [['clerk', 'write', -500]], v: 0, w: 'station', tags: [{ text: 'MINUTES, NOT WEEKS', w: 'minutes', x: 0.6, y: 0.2 }] }]],
  41: [[Shore, { k: 'noon', fort: { x: 1100, s: 0.55 }, steamer: 'anchor', stx: 400, poles: 'stand', who: [['bl4', 'carry', -1300], ['clerk', 'read', -500]], dirX: 1, maxWalk: 600, boats: 1, bx: -1700, v: 1, w: 'steamers', tags: [{ text: 'EVERY 2 WEEKS', w: 'two', x: 0.3, y: 0.2 }, { text: 'POST OFFICE', w: 'post', x: 0.7, y: 0.3 }] }]],
  42: [[GMap, { focus: 'coast', zoom: 4800, pins: ['bombay', 'karachi', 'gwadar'], routes: { tele: 1 }, red: 'on', v: 2, w: 'dot' }]],
  43: [[Card, { v: 3, q: true, glow: '#C8102E', w: 'whose', big: { text: 'WHOSE?', w: 'whose', y: 0.1 } }]],
  // 8. Kalat's claim
  44: [[Court, { kind: 'kalat', who: [['khan2', 'tell', 150], ['kguard', 'write', -350]], v: 0, w: 'khan', big: { text: '1863', w: '1863', x: 0.8, y: 0.08 } }]],
  45: [[Court, { kind: 'kalat', who: [['khan2', 'order', 0], ['kguard2', 'listen', 500]], cw: 1500, v: 1, w: 'trust', tags: [{ text: 'HELD IN TRUST', w: 'trust', x: 0.6, y: 0.22 }] }]],
  46: [[Court, { kind: 'brit', who: [['brit', 'refuse', 0], ['clerk', 'listen', 450]], v: 2, w: 'refused', stamp: { text: 'REFUSED', w: 'refused', x: 0.7, y: 0.32 } }]],
  47: [[Shore, { k: 'noon', fort: { x: 300, s: 0.75 }, cx: 450, cy: -600, cw: 1400, huts: false, boats: 0, v: 3, w: 'omani' }]],
  48: [[Card, { v: 0, glow: '#C9A24A', big: { text: '1895 - 1904', sub: 'offers to buy Gwadar', w: 'century', y: 0.36 } }]],
  49: [[Court, { kind: 'brit', letters: true, who: [['brit', 'read', 300]], v: 1, w: 'letters', stamp: { text: 'NO DECISION', w: 'decision', x: 0.66, y: 0.3 } }]],
  // 9. oil and offers
  50: [[Card, { v: 2, q: true, glow: '#2A2A2A', w: 'oil', big: { text: 'OIL?', w: 'oil', y: 0.1 } }]],
  51: [[Shore, { k: 'noon', fort: { x: 1300, s: 0.5 }, huts: false, who: [['brit', 'point', -300], ['worker', 'hammer', 100], ['bl1', 'watch', -800]], boats: 0, v: 3, w: 'oil', big: { text: '1914', w: '1914', x: 0.8, y: 0.08 } }]],
  52: [[Inside, { ...MJ, who: [['taimur', 'talk', -150], ['brit', 'listen', 400]], v: 0, w: 'taimur', name: { name: 'SULTAN TAIMUR BIN FAISAL', sub: 'ruler of Muscat, 1913-1932', w: 'taimur' } }]],
  53: [[Inside, { ...MJ, who: [['saidt', 'listen', -150], ['brit', 'talk', 350]], v: 1, w: 'said', name: { name: 'SULTAN SAID BIN TAIMUR', sub: 'ruler of Muscat, 1932-1970', w: 'said' }, big: { text: '1939', w: '1939', x: 0.86, y: 0.3 } }]],
  54: [[Court, { kind: 'brit', letters: true, who: [['brit', 'listen', 200]], v: 2, w: 'nothing', stamp: { text: 'NOTHING', w: 'nothing', x: 0.7, y: 0.32 } }]],
  55: [[GMap, { focus: 'all', zoom: 4600, pins: ['muscat', 'gwadar', 'karachi'], dim: 0.4, v: 3, w: 'change' }]],
  // 10. Pakistan
  56: [[Card, { v: 0, glow: '#2E8A4A', big: { text: '1947', w: '1947', y: 0.38 } }]],
  57: [[GMap, { focus: 'pak', zoom: 4200, pins: ['karachi'], pk: 'fill', v: 1, w: 'new' }]],
  58: [[GMap, { focus: 'pak', zoom: 4200, pins: ['kalat', 'karachi'], pk: 1, v: 2, w: 'baloch', tags: [{ text: 'KALAT', w: 'kalat', x: 0.6, y: 0.3 }, { text: 'MAKRAN', w: 'makran', x: 0.4, y: 0.6 }] }]],
  59: [[GMap, { focus: 'coast', zoom: 3200, pins: ['gwadar', 'karachi'], pk: 1, red: 'on', v: 3, w: 'except' }]],
  60: [[GMap, { focus: 'gwadar', zoom: 1500, pins: ['gwadar'], pk: 1, red: 1, v: 0, w: 'island', tags: [{ text: 'OMANI ISLAND', w: 'island', x: 0.5, y: 0.2 }] }], [Shore, { at: 'land', k: 'noon', fort: { x: 300, s: 0.75 }, cx: 400, cy: -560, cw: 1600, huts: false, boats: 0, v: 1 }]],
  61: [[Court, { kind: 'karachi', who: [['pk1', 'talk', -300], ['pk2', 'point', 300]], v: 2, w: 'karachi', name: { name: 'KARACHI', sub: 'capital of Pakistan', w: 'karachi' } }]],
  // 11. the American surveyor
  62: [[Court, { kind: 'karachi', who: [['pk2', 'write', -200], ['pk1', 'listen', 300]], v: 3, w: 'survey', big: { text: '1954', w: '1954', x: 0.8, y: 0.08 }, tags: [{ text: 'U.S. GEOLOGICAL SURVEY', w: 'geological', x: 0.3, y: 0.35 }] }]],
  63: [[Cliff, { k: 'morning', v: 0, w: 'condrick', name: { name: 'WORTH CONDRICK', sub: 'American surveyor', w: 'condrick' } }]],
  64: [[Cliff, { k: 'noon', depth: true, v: 1, w: 'depth', tags: [{ text: 'DEEP WATER', w: 'depth', x: 0.66, y: 0.6 }] }]],
  65: [[Cliff, { k: 'noon', write: true, ships: true, v: 2, w: 'port', stamp: { text: 'DEEP-SEA PORT', w: 'ships', x: 0.68, y: 0.3 } }]],
  66: [[Shore, { k: 'gold', fort: { x: 900, s: 0.55 }, steamer: 'anchor', stx: 300, boats: 2, folk: 3, folkX: -1400, fmode: 'watch', v: 3, w: 'future', tags: [{ text: 'PORT OF THE FUTURE', w: 'future', x: 0.4, y: 0.2 }] }]],
  67: [[Court, { kind: 'karachi', who: [['pk1', 'sign', -100], ['pk2', 'nod', 400]], v: 0, w: 'formally' }], [Port, { at: 'gwadar', ...MU, k: 'noon', ship: 'none', who: [['pm1', 'walk', -900], ['saidt', 'read', 200]], maxWalk: 600, v: 1 }]],
  // 12. the negotiations
  68: [[Inside, { ...MJ, who: [['saidt', 'refuse', 0], ['cr1', 'guard', 540]], cw: 1600, v: 2, w: 'careful', name: { name: 'SULTAN SAID BIN TAIMUR', sub: 'careful, slow to give up land', w: 'said' } }]],
  69: [[Card, { v: 3, glow: '#C9A24A', big: { text: '4 YEARS', sub: 'of talks', w: 'four', y: 0.38 } }]],
  70: [[Inside, { ...MJ, who: [['dipl', 'refuse', 300], ['saidt', 'listen', -300]], v: 0, w: 'britain' }], [Inside, { at: 'joined', ...MJ, who: [['dipl', 'talk', 0], ['saidt', 'nod', -450], ['pk1', 'nod', 450]], v: 1 }]],
  71: [[Court, { kind: 'karachi', who: [['noon', 'proud', -100], ['pk2', 'listen', 450]], v: 2, w: 'noon', name: { name: 'FEROZ KHAN NOON', sub: 'Prime Minister of Pakistan', w: 'noon' } }]],
  72: [[Court, { kind: 'karachi', who: [['noon', 'talk', 250], ['viqar', 'tell', -250]], v: 3, w: 'viqarunnisa', name: { name: 'VIQAR-UN-NISA NOON', sub: 'his wife', w: 'viqarunnisa' } }]],
  73: [[Inside, { ...MJ, who: [['saidt', 'nod', -200], ['noon', 'nod', 250]], v: 0, w: 'agreed', stamp: { text: 'AGREED · 1958', w: 'agreed', x: 0.66, y: 0.3 } }]],
  // 13. the price
  74: [[Card, { v: 1, q: true, glow: '#C9A24A', w: 'price', big: { text: 'THE PRICE?', w: 'price', y: 0.1 } }]],
  75: [[Card, { v: 2, glow: '#2E8A4A', big: { text: '$3,000,000', sub: 'per the Qatar Digital Library', w: 'library', y: 0.36 } }]],
  76: [[Card, { v: 3, glow: '#8E2638', big: { text: 'OTHER FIGURES', sub: 'historians do not agree', w: 'different', y: 0.36 } }]],
  77: [[Deal, { clauses: DEAL.slice(0, 1), items: ['citizenship'], v: 0, w: 'agreement' }]],
  78: [[Deal, { clauses: DEAL.slice(0, 2), items: ['and', 'forces'], v: 1, w: 'forces' }]],
  79: [[Deal, { clauses: DEAL, items: ['and', 'sultan', 'oil'], seal: true, v: 2, w: 'share' }]],
  // 14. the announcement
  80: [[Court, { kind: 'radio', who: [['noon', 'talk', -300]], mx: -200, v: 3, w: 'radio', big: { text: '7 SEPT 1958', w: 'seventh', x: 0.75, y: 0.1 } }]],
  81: [[Court, { kind: 'radio', who: [['noon', 'tell', -300]], mx: -200, cw: 1500, cx: -200, v: 0, w: 'sovereign', tags: [{ text: 'FULL SOVEREIGN RIGHTS', w: 'sovereign', x: 0.6, y: 0.22 }] }]],
  82: [[Court, { kind: 'radio', who: [['noon', 'nod', -300]], mx: -200, v: 1, w: 'thanked' }]],
  83: [[Court, { kind: 'home', radio: true, rx: 0, who: [['pkman', 'listen', -500], ['pkwoman', 'listen', 450], ['pkkid', 'watch', 750]], v: 2, w: 'homes' }], [Court, { at: 'radios', kind: 'cafe', radio: true, rx: 300, who: [['pm2', 'listen', -350], ['pm4', 'nod', 700], ['pm5', 'listen', -700]], v: 3 }]],
  84: [[Court, { kind: 'wali', who: [['wali58', 'grieve', -100]], cw: 1500, v: 0, w: 'governor' }]],
  85: [[Shore, { k: 'dawn', fort: { x: 300, s: 0.75 }, cx: 300, cy: -500, cw: 1900, huts: false, boats: 1, bx: -900, v: 1, w: 'morning' }]],
  // 15. the flag comes down
  86: [[Shore, { k: 'morning', om: 'lower', lowerW: 'came', fort: { x: 300, s: 0.75 }, cx: 200, cy: -480, cw: 2000, folk: 6, folkX: -850, folkGap: 150, fmode: 'watch', boats: 0, huts: false, who: [['wali58', 'grieve', 900]], v: 2, w: 'flag' }]],
  87: [[Shore, { k: 'morning', om: 0, pk: 'raise', raiseW: 'rose', fort: { x: 300, s: 0.75 }, cx: 450, cy: -620, cw: 1500, huts: false, boats: 0, v: 3, w: 'rose' }]],
  88: [[Shore, { k: 'morning', om: 'down', pk: 'up', fort: { x: 900, s: 0.6 }, huts: false, boats: 0, who: [['wali58', 'talk', -350], ['newwali', 'nod', 50], ['bl2', 'watch', -900]], v: 0, w: 'new', tags: [{ text: 'LAST OMANI WALI', w: 'last', x: 0.3, y: 0.24 }, { text: 'NEW WALI', w: 'new', x: 0.55, y: 0.18 }] }]],
  89: [[GMap, { focus: 'coast', zoom: 3200, pins: ['gwadar', 'karachi'], pk: 1, red: 0, v: 1, w: 'december', big: { text: '8 DEC 1958', w: 'december', x: 0.75, y: 0.1 } }]],
  90: [[Card, { v: 2, glow: '#C8102E', big: { text: '1784 - 1958', sub: 'ended in a single day', w: 'one', y: 0.36 } }]],
  91: [[Shore, { k: 'dusk', om: 'down', pk: 'up', fort: { x: 900, s: 0.6 }, folk: 4, folkX: -1300, boats: 2, v: 3, w: 'never' }]],
  // 16. the legacy
  92: [[Shore, { k: 'gold', om: 'down', pk: 'up', fort: { x: 500, s: 0.65 }, boats: 1, bx: 1400, who: [['bl0', 'talk', -700], ['bw1', 'listen', -450], ['bk2', 'cheer', -150], ['bk4', 'cheer', 50]], v: 0, w: 'families', tags: [{ text: 'OMANI ROOTS', w: 'roots', x: 0.3, y: 0.2 }] }]],
  93: [[Shore, { k: 'noon', om: 'none', fort: { x: 0, s: 0.95 }, cy: -620, cw: 1700, huts: false, boats: 0, v: 1, w: 'buildings', tags: [{ text: 'OMANI ERA', w: 'era', x: 0.65, y: 0.2 }] }]],
  94: [[Port, { ...MU, k: 'morning', ship: 'none', who: [['omsol', 'guard', -500], ['omsol', 'guard', -200], ['cr2', 'nod', 300]], v: 2, w: 'forces', tags: [{ text: 'BALOCH IN OMAN\'S FORCES', w: 'baloch', x: 0.5, y: 0.2 }] }]],
  95: [[Cliff, { k: 'gold', write: true, v: 3, w: 'right' }]],
  96: [[Shore, { k: 'noon', om: 'none', fort: false, huts: false, cranes: true, crx: 400, boats: 1, bx: -1600, v: 0, w: 'port', tags: [{ text: 'DEEP-WATER PORT', w: 'deepwater', x: 0.5, y: 0.2 }] }]],
  97: [[GMap, { focus: 'all', zoom: 4400, pins: ['gwadar', 'muscat', 'karachi'], pk: 1, red: 0, v: 1, w: 'refugee' }]],
  // 17. the close
  98: [[Court, { kind: 'kalat', who: [['nasir', 'tell', 250], ['sultanb', 'nod', -300]], v: 2, w: 'gift' }]],
  99: [[Shore, { k: 'gold', fort: { x: 900, s: 0.55 }, poles: 'stand', steamer: 'anchor', stx: 300, boats: 1, v: 3, w: 'century' }]],
  100: [[Deal, { clauses: ['GWADAR', 'SOLD', '1958'], items: ['sale', 'speech', 'radio'], seal: true, v: 0, w: 'sale' }], [Shore, { at: 'flag', k: 'morning', om: 'lower', lowerW: 'coming', fort: { x: 300, s: 0.75 }, cx: 450, cy: -620, cw: 1400, huts: false, boats: 0, v: 1 }]],
  101: [[Court, { kind: 'kalat', scroll: true, head: 'GIFT OR TRUST?', v: 2, w: 'gift' }]],
  102: [[Card, { v: 3, q: true, glow: '#C9A24A', w: 'stands' }]],
  103: [[Sail, { k: 'gold', dhows: 1, coast: 'makran', sx: -500, v: 0, w: 'remembers' }]],
  104: [[GTitle, { ar: 'جوادر', en: 'GWADAR · 1784-1958', om: 0, pk: 1, w: 'story' }]],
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
