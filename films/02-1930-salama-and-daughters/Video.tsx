// Salama and her Daughters: the film. One or two shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in slkit.tsx (+ darakit, dukit, gulfkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Deck, MapS, Modern, O, Port, Prop, Room, SeaS, Story, Strait, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const HL = (a: string, x = 0, y?: number, sc?: number) => ['hilal', a, x, y, sc];
const GR = (a: string, x = -400, y?: number) => ['granny', a, x, y];
const SF = (a: string, x = 0, y?: number) => ['saif', a, x, y];
const BN = (a: string, x = 0, y?: number) => ['bunasser', a, x, y];
const S = (i: number, a: string, x: number, y?: number) => ['s' + i, a, x, y];
// the ship at night in the strait, the island ahead
const NIGHTSEA = { k: 'night', isle: { x: 1300, s: 0.55, foam: 0.7 }, ridges: -200 };
const SHIP = (o: any = {}) => ({ x: -500, s: 0.5, sail: 0, low: 0.6, ...o });
// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[SeaS, { ...NIGHTSEA, ship: SHIP({ x: -200, spin: 'spin', rate: 0.05 }), whirl: { x: -200, y: 170, r: 1000, at: 'spin' }, cw: 2800, v: 2, tags: [{ text: 'The gate of the Gulf', x: 0.5, y: 0.12, w: 'gate' }] }]],
  2: [[SeaS, { ...NIGHTSEA, ship: SHIP({ x: -200, spin: true, rate: 0.06 }), whirl: { x: -200, y: 170, r: 1100 }, cw: 2400, v: 1, stamp: { text: 'NO WIND', w: 'waves', x: 0.25, y: 0.3 } }], [Prop, { kind: 'dates', whirl: 1, at: 'whirlpool', v: 0 }]],
  3: [[Deck, { k: 'night', who: [BN('shout', -300), S(2, 'cling', 300), S(3, 'scared', 650)], lamp: 50, sail: 0, spin: true, whirl: true, v: 0, cw: 2100 }]],
  4: [[Deck, { k: 'night', who: [SF('no', 0), BN('warn', -600)], lamp: 400, sail: 0, v: 2, cw: 2000, stamp: { text: 'NO', w: 'refused', x: 0.75, y: 0.3 } }]],
  5: [[SeaS, { k: 'night', isle: { x: 300, s: 0.85, foam: 0.9 }, ridges: -200, cw: 2400, cy: -500, v: 4 }]],
  6: [[Title, { at: 'story' }]],
  // 2. where the islands are
  7: [[MapS, { pins: ['musandam'], oman: 1, mcx: 500, mcy: -300, mw: 2200, tags: [{ text: 'Northern Oman', x: 0.3, y: 0.15, w: 'oman' }] }]],
  8: [[Strait, { v: 1, at2: 'islands', tags: [{ text: 'Strait of Hormuz', x: 0.5, y: 0.12, w: 'hormuz' }] }]],
  9: [[SeaS, { k: 'day', isle: { x: 0, s: 0.8 }, cw: 2600, cy: -500, v: 1, name: { name: 'SALAMA AND HER DAUGHTERS', sub: 'the Quoin Islands', w: 'salama' } }]],
  10: [[SeaS, { k: 'gold', isle: { x: -200, s: 0.75 }, cw: 2600, cy: -480, v: 3, tags: [{ text: 'MUMAR', x: 0.36, y: 0.32, w: 'mumar' }, { text: 'DIDMAR', x: 0.62, y: 0.5, w: 'didmar' }, { text: 'BANCO', x: 0.78, y: 0.56, w: 'banco' }] }]],
  11: [[MapS, { pins: ['isles', 'basra', 'india'], route: true, mcx: 500, mcy: 100, mw: 3400, v: 1 }]],
  12: [[SeaS, { k: 'day', isle: { x: 1100, s: 0.55 }, ship: { x: -200, s: 0.5, sail: 1, dx: 0.6 }, thr: { x0: 100, y0: -100, x1: 400, y1: 180, at: 'dates' }, v: 2 }], [Prop, { kind: 'dates', k: 'day', bg: '#1E5A7A', at: 'threw', v: 1 }]],
  // 3. the cruel fisherman (legend, storybook)
  13: [[Story, { kind: 'home', v: 2, tags: [{ text: 'A legend', x: 0.5, y: 0.1, w: 'told' }] }], [Story, { kind: 'home', at: 'daughters', v: 0, cw: 2400 }]],
  14: [[Story, { kind: 'home', w: 'anger', v: 1 }]],
  15: [[Story, { kind: 'home', w: 'hiding', v: 3 }]],
  16: [[Story, { kind: 'stand', w: 'tell', v: 0 }], [Story, { kind: 'stand', at: 'people', v: 3 }]],
  17: [[Story, { kind: 'plan', v: 2 }]],
  18: [[Story, { kind: 'boat', v: 1 }], [Story, { kind: 'boat', at: 'trip', v: 3 }]],
  // 4. the mountain and the rocks
  19: [[Story, { kind: 'far', w: 'threw', v: 2 }]],
  20: [[Story, { kind: 'rise', w: 'rose', v: 4 }]],
  21: [[Story, { kind: 'rocks', w: 'rocks', v: 0 }]],
  22: [[Story, { kind: 'gate', v: 1, tags: [{ text: 'Revenge', x: 0.7, y: 0.2, w: 'revenge' }] }]],
  23: [[Story, { kind: 'ring', v: 2, tags: [{ text: 'GHABBA', x: 0.3, y: 0.2, w: 'ghabba' }, { text: 'DARDOUR', x: 0.7, y: 0.2, w: 'dardour' }] }]],
  24: [[Story, { kind: 'dates', w: 'food', v: 0 }], [Prop, { kind: 'bag', open: 'dates', at: 'dates', v: 2 }]],
  // 5. Hilal
  25: [[Port, { place: 'sur', boom: { x: 900, s: 0.42 }, who: [HL('walk+K', -700)], v: 1, big: { text: 'SUR, 1913', w: 'sur' } }], [Port, { place: 'sur', boom: { x: 200, s: 0.55 }, who: [HL('look', -600)], at: 'voyage', cw: 2000, v: 2 }]],
  26: [[Port, { place: 'sur', boom: { x: 300, s: 0.5 }, who: [HL('look', -900)], cw: 2600, v: 3, name: { name: 'AL-MUBARAKA', sub: 'a trading boom', w: 'boom' } }]],
  27: [[Room, { who: [GR('give', -250), HL('take', 300)], v: 0 }], [Prop, { kind: 'give', at: 'bag', v: 1 }]],
  28: [[Room, { who: [GR('warn', -250), HL('listen', 300)], v: 2, cw: 1700, cx: 0 }]],
  29: [[Room, { who: [GR('grim', -300), HL('laugh', 300)], v: 1 }]],
  30: [[Room, { who: [GR('tell', -250)], cw: 1500, cx: -250, v: 0, tags: [{ text: 'The sea does not ask', x: 0.6, y: 0.2, w: 'ask' }] }], [Room, { who: [GR('grim', -250), HL('stare', 300)], at: 'nothing', v: 2 }]],
  // 6. the captain and the pilot
  31: [[Deck, { k: 'day', who: [SF('proud', 100)], chart: 650, sail: 1, v: 1, cw: 2000, name: { name: 'NAKHUDA SAIF', sub: 'the captain', w: 'saif' } }], [Prop, { kind: 'chart', at: 'english', v: 1 }]],
  32: [[Prop, { kind: 'compass', v: 0, at2: true }], [Prop, { kind: 'chart', at: 'chart', v: 2 }]],
  33: [[Deck, { k: 'day', who: [BN('sky', -200)], sail: 1, v: 4, cw: 2000, name: { name: 'BU NASSER', sub: 'the pilot', w: 'pilot' }, big: { text: '40+', sub: 'crossings', w: 'forty', x: 0.78, y: 0.2 } }], [SeaS, { k: 'day', isle: { x: 900, s: 0.5 }, ship: { x: -300, s: 0.5, sail: 1, dx: 0.5 }, at: 'strait', v: 2 }]],
  34: [[Deck, { k: 'day', who: [BN('load', -300)], bags: { x: 0, n: 4 }, sail: 1, v: 2, cw: 2000 }]],
  35: [[Card, { v: 1, tags: [{ text: 'Hilal', x: 0.25, y: 0.25, w: 'hilal' }, { text: 'Saif', x: 0.75, y: 0.25, w: 'saif' }, { text: 'Bu Nasser', x: 0.5, y: 0.75, w: 'bu' }], stamp: { text: 'FICTIONAL CHARACTERS', w: 'imagined', x: 0.5, y: 0.45, rot: -4 } }]],
  36: [[SeaS, { k: 'gold', isle: { x: 600, s: 0.6 }, sails: [{ x: -1200, y: -150, s: 0.4, dir: 1, dx: 0.5 }, { x: -400, y: -120, s: 0.45, dir: 1, dx: 0.4 }], v: 1, stamp: { text: 'REAL', w: 'real', x: 0.25, y: 0.3 } }]],
  // 7. the cargo
  37: [[MapS, { pins: ['sur', 'calicut'], route: 'india', mcx: 1100, mcy: 700, mw: 2800, v: 1 }]],
  38: [[Port, { place: 'calicut', who: [['p0', 'walk+D', -800], ['p1', 'carry', 0], ['p2', 'load', 700]], teak: { x: -1500 }, sacks: { x: 1100 }, boom: { x: 300, s: 0.4, cargo: true, low: 1 }, v: 1, tags: [{ text: 'Teak', x: 0.2, y: 0.25, w: 'teak' }, { text: 'Rice', x: 0.75, y: 0.25, w: 'rice' }, { text: 'Basra', x: 0.5, y: 0.12, w: 'basra' }] }]],
  39: [[Deck, { k: 'day', who: [SF('no', -200), BN('ask', 400)], bags: { x: 700, n: 4 }, sacks: { x: -1200 }, sail: 0.4, v: 0, cw: 2100 }], [Prop, { kind: 'face', who: 'saif', act: 'no', k: 'day', bg: '#6A4A3A', at: 'room', v: 2 }]],
  40: [[Prop, { kind: 'sacks', hide: 'rice', v: 2 }], [Deck, { k: 'day', who: [SF('angry', 0)], sacks: { x: -1200 }, sail: 0.4, at: 'cargo', cw: 1700, v: 1 }]],
  41: [[Deck, { k: 'day', who: [BN('grim', -300), HL('look', 400)], sacks: { x: -1400 }, sail: 0.4, v: 3, cw: 2000 }]],
  42: [[Prop, { kind: 'face', who: 'hilal', act: 'chest', k: 'day', bg: '#6A4A3A', v: 0 }], [Prop, { kind: 'bag', at: 'little', v: 1 }]],
  // 8. the cape of Musandam
  43: [[SeaS, { k: 'day', ridges: -200, ship: { x: -300, s: 0.5, sail: 1, low: 0.6, cargo: true }, v: 1, tags: [{ text: 'Musandam', x: 0.5, y: 0.14, w: 'musandam' }] }]],
  44: [[SeaS, { k: 'dusk', ridges: -200, ship: { x: 0, s: 0.6, sail: [1, 0, 'fell', 40], low: 0.6 }, cw: 2400, v: 2 }]],
  45: [[SeaS, { k: 'dusk', ridges: -200, ship: { x: -200, s: 0.5, sail: 0, low: 0.6, dx: 0.5 }, calm: true, current: true, v: 1 }]],
  46: [[Deck, { k: 'dusk', who: [BN('warn', -200), HL('listen', 400)], sail: 0, ridges: true, cw: 2000, v: 0, stamp: { text: 'CURRENT', w: 'current', x: 0.72, y: 0.3 } }]],
  47: [[SeaS, { k: 'dusk', isle: { x: 600, s: 0.6, foam: 0.6 }, ridges: -200, cw: 2600, v: 2, big: { text: '2 MILES', w: 'miles' } }]],
  48: [[Deck, { k: 'dusk', who: [S(1, 'whisper', -600), S(2, 'afraid', -100), HL('afraid', 450)], isle: { x: 0, s: 0.35 }, sail: 0, cw: 2100, v: 1 }]],
  // 9. the current
  49: [[SeaS, { k: 'dusk', isle: { x: 900, s: 0.6 }, ship: SHIP({ x: -900, dx: 1.1, low: 0.6 }), current: true, calm: true, v: 1 }]],
  50: [[Deck, { k: 'dusk', who: [SF('tiller', 0)], sail: 0, cw: 1800, v: 2 }]],
  51: [[Prop, { kind: 'hands', bg: '#2A2E44', v: 1 }], [SeaS, { k: 'dusk', isle: { x: 700, s: 0.6 }, current: true, calm: true, at: 'weeping', cw: 2000, cy: -300, v: 0 }]],
  52: [[Deck, { k: 'dusk', who: [BN('warn', -300), SF('stare', 350)], sail: 0, cw: 1900, v: 3 }]],
  53: [[Deck, { k: 'dusk', who: [SF('no', 0), BN('grim', -550)], sail: 0, cw: 1900, v: 1 }]],
  54: [[Deck, { k: 'dusk', who: [S(1, 'row', -700), S(2, 'row', -250), S(3, 'row', 200), S(4, 'row', 650)], isle: { x: 900, s: 0.5 }, sail: 0, v: 2 }]],
  // 10. the whirlpool
  55: [[SeaS, { k: 'night', isle: { x: 1300, s: 0.55, foam: 0.8 }, ship: SHIP({ x: -200, spin: 'turn', rate: 0.05 }), whirl: { x: -200, y: 170, r: 1000, at: 'swing' }, v: 0 }]],
  56: [[SeaS, { k: 'night', ship: SHIP({ x: 0, spin: true, rate: 0.08 }), whirl: { x: 0, y: 170, r: 1200 }, cw: 2600, cy: -300, v: 2 }]],
  57: [[Deck, { k: 'night', who: [S(1, 'cling', -600), S(2, 'cling', 0), S(3, 'scared', 500)], lamp: -250, sail: 0, spin: true, whirl: true, v: 1 }]],
  58: [[Deck, { k: 'night', who: [S(4, 'point', -300)], isle: { x: 300, s: 0.6, foam: 1 }, sail: 0, spin: true, whirl: true, foam: 'foam', v: 4 }]],
  59: [[Deck, { k: 'night', who: [S(5, 'pray', -500), S(6, 'pray', -100), S(7, 'shout', 350)], lamp: 650, sail: 0, spin: true, v: 2 }]],
  60: [[Deck, { k: 'night', who: [HL('chest', 0)], lamp: 300, sail: 0, mast: -180, spin: true, cw: 1500, v: 0 }]],
  // 11. the captain refuses
  61: [[Deck, { k: 'night', who: [BN('shout', -300), SF('stare', 350)], lamp: 50, sail: 0, spin: true, cw: 1900, v: 1 }]],
  62: [[Deck, { k: 'night', who: [SF('no', 100)], lamp: -400, sail: 0, spin: true, cw: 1600, v: 2, stamp: { text: 'ROW', w: 'row', x: 0.75, y: 0.3 } }]],
  63: [[Prop, { kind: 'hands', v: 0 }], [SeaS, { k: 'night', ship: SHIP({ x: 0, spin: true, rate: 0.07 }), whirl: { x: 0, y: 170, r: 1100 }, at: 'whirlpool', v: 1 }]],
  64: [[SeaS, { k: 'night', isle: { x: 200, s: 1.1, foam: 1 }, cw: 2000, cy: -350, v: 3, shake: true }]],
  65: [[Prop, { kind: 'face', who: 'saif', act: 'afraid', v: 2 }]],
  66: [[Prop, { kind: 'face', who: 'granny', act: 'tell', bg: '#4A3434', k: 'day', v: 0 }], [Prop, { kind: 'face', who: 'hilal', act: 'chest', at: 'sea', v: 1 }]],
  // 12. Hilal's handful
  67: [[Prop, { kind: 'bag', open: 'opened', v: 0 }]],
  68: [[Deck, { k: 'night', who: [HL('throw', 100)], lamp: -500, sail: 0, mast: -700, thr: { x0: 300, y0: -380, x1: 850, y1: -290, at: 'threw' }, cw: 1900, v: 1 }]],
  69: [[Prop, { kind: 'face', who: 'hilal', act: 'whisper', v: 2 }]],
  70: [[Prop, { kind: 'dates', at2: true, v: 1 }], [Prop, { kind: 'empty', at: 'empty', v: 0 }]],
  71: [[Deck, { k: 'night', who: [S(1, 'stare', -700), S(2, 'stare', -250), SF('stare', 250), BN('stare', 700)], lamp: 0, sail: 0, v: 2 }]],
  72: [[SeaS, { k: 'night', isle: { x: 1300, s: 0.55, foam: 0.6 }, ship: SHIP({ x: -200, spin: true, rate: 0.03 }), whirl: { x: -200, y: 170, r: 1000 }, cw: 3000, v: 2 }]],
  // 13. the turn
  73: [[SeaS, { k: 'night', isle: { x: 1300, s: 0.55, foam: 0.6 }, ship: SHIP({ x: -200 }), whirl: { x: -200, y: 170, r: 1000, spin: [1, 0.2, 'slowed', 60] }, v: 0 }]],
  74: [[Deck, { k: 'night', who: [BN('shout', -200), HL('look', 450)], lamp: 300, sail: 0, sacks: { x: -1400 }, cw: 2000, v: 1 }]],
  75: [[Deck, { k: 'night', who: [SF('carry+D', -200), S(2, 'stare', 400)], lamp: 600, sail: 0, sacks: { x: -1400 }, cw: 2000, v: 3 }]],
  76: [[SeaS, { k: 'night', isle: { x: 1300, s: 0.55 }, ship: SHIP({ x: -200 }), thr: { x0: -100, y0: -60, x1: 300, y1: 220, at: 'fell', n: 6 }, v: 2 }], [Prop, { kind: 'balance', tip: 'rice', v: 0 }]],
  77: [[SeaS, { k: 'night', isle: { x: 1300, s: 0.55 }, ship: SHIP({ x: -200, low: 0, sail: [0, 1, 'breeze', 50] }), v: 1, tags: [{ text: 'A breeze from the north', x: 0.5, y: 0.14, w: 'breeze' }] }]],
  78: [[SeaS, { k: 'night', isle: { x: 900, s: 0.75, foam: 0.6 }, ship: { x: -1300, s: 0.45, sail: 1, dx: 2.2 }, cw: 3000, v: 2 }], [Deck, { k: 'night', who: [S(1, 'cheer', -500), HL('smile', 0), BN('pray', 500)], sail: 1, lamp: 200, isle: { x: -600, s: 0.4 }, at: 'gate', v: 1 }]],
  // 14. dawn
  79: [[SeaS, { k: 'dawn', isle: { x: -1100, s: 0.35, face: 0.2 }, ship: { x: 600, s: 0.45, sail: 1, dir: 1 }, v: 1 }]],
  80: [[Deck, { k: 'dawn', who: [HL('stare', -500)], isle: { x: 400, s: 0.45, face: [0, 1, 'seemed', 50] }, sail: 1, mast: 1100, cw: 2200, v: 0 }]],
  81: [[SeaS, { k: 'dawn', floating: [0, 1, 'gone', 40], cw: 2200, cy: -250, v: 1 }]],
  82: [[Deck, { k: 'dawn', who: [SF('grim', 0)], sail: 1, cw: 1700, v: 2 }]],
  83: [[Prop, { kind: 'log', write: 'wrote', v: 0 }]],
  84: [[Deck, { k: 'day', who: [S(1, 'shrug', -500), S(2, 'ask', 0), BN('nod', 500)], sail: 1, v: 1 }]],
  // 15. Basra
  85: [[Port, { place: 'basra', boom: { x: 400, s: 0.45 }, who: [SF('count', -600), ['t1', 'talk', -150]], v: 1, tags: [{ text: 'Basra', x: 0.5, y: 0.12, w: 'basra' }, { text: 'At a loss', x: 0.72, y: 0.3, w: 'loss' }] }]],
  86: [[Deck, { k: 'day', who: [S(1, 'load+D', -400)], sacks: { x: 300, n: 5 }, bags: { x: 0, n: 4 }, sail: 0.4, v: 2 }], [SeaS, { k: 'day', isle: { x: 1000, s: 0.5 }, ship: { x: -300, s: 0.5, sail: 1, bags: 4, dx: 0.6 }, at: 'salama', v: 1 }]],
  87: [[Port, { place: 'sur', who: [HL('ask', -300), BN('mend', 300)], cw: 2000, v: 0 }]],
  88: [[Port, { place: 'sur', who: [BN('talk', 0)], cw: 1600, cx: 0, v: 2, tags: [{ text: 'Both in the same sea', x: 0.5, y: 0.2, w: 'same' }] }]],
  89: [[Card, { v: 0, stamp: { text: 'YEARS LATER', w: 'years', x: 0.5, y: 0.42, rot: -4 } }], [Prop, { kind: 'oldlog', at: 'line', v: 1 }]],
  90: [[Prop, { kind: 'oldlog', line: 'We gave Salama what she asked.|She let us go.', v: 2 }]],
  // 16. what the sea says
  91: [[Card, { q: true, isle: true, v: 1 }]],
  92: [[Strait, { v: 0, at2: 'currents', tags: [{ text: 'Indian Ocean', x: 0.75, y: 0.75, w: 'ocean' }] }], [MapS, { pins: ['isles'], currents: 'gulf', mcx: 500, mcy: -150, mw: 1800, at: 'gulf', v: 2 }]],
  93: [[Strait, { v: 2, nowind: 'wind', tags: [{ text: 'No wind, strong current', x: 0.5, y: 0.12, w: 'strong' }] }]],
  94: [[Strait, { v: 1, ship: true }]],
  95: [[Prop, { kind: 'balance', tip: 'lightened', v: 2 }]],
  96: [[Deck, { k: 'dusk', who: [BN('tell', 0)], isle: { x: 900, s: 0.4, face: 0.4 }, sail: 0, cw: 1800, v: 0 }], [Story, { kind: 'dates', at: 'remembers', v: 2 }]],
  // 17. the lighthouse
  97: [[Modern, { kind: 'build', v: 1, big: { text: 'DIDAMAR, 1914', w: 'fourteen' } }], [Modern, { kind: 'build', cw: 2000, at: 'lighthouse', v: 3 }]],
  98: [[Modern, { kind: 'light', v: 2, stamp: { text: 'OLDEST IN OMAN', w: 'oldest', x: 0.72, y: 0.28 } }]],
  99: [[Modern, { kind: 'steam', v: 1 }], [SeaS, { k: 'day', motor: { x: -1200, dx: 4, s: 0.6, crew: [['s1', 'drive', -150, 0]] }, current: true, at: 'engines', v: 0 }]],
  100: [[SeaS, { k: 'gold', isle: { x: 300, s: 0.7 }, motor: { x: -1500, dx: 5, s: 0.5, crew: [['s2', 'drive', -150, 0]] }, v: 2 }]],
  101: [[Port, { place: 'kumzar', fire: 200, who: [GR('tell', -200), ['g0', 'listen', 350], ['g1', 'scared', 600], ['salim', 'listen', 850]], v: 1, tags: [{ text: 'Kumzar', x: 0.3, y: 0.14, w: 'kumzar' }, { text: 'Khasab', x: 0.7, y: 0.14, w: 'khasab' }] }]],
  102: [[SeaS, { k: 'gold', isle: { x: 800, s: 0.6 }, small: { x: -200, y: 130, s: 1.4, n: 2 }, thr: { x0: -150, y0: 0, x1: 200, y1: 200, at: 'throw', n: 6 }, v: 1 }]],
  // 18. the meaning
  103: [[Card, { v: 2, isle: true, glow: '#FFC86A', tags: [{ text: 'More than whirlpools', x: 0.5, y: 0.4, w: 'whirlpools' }] }]],
  104: [[Story, { kind: 'stand', w: 'spoke', v: 2 }]],
  105: [[SeaS, { k: 'gold', isle: { x: 0, s: 0.9, face: 0.5 }, cw: 2600, cy: -500, v: 4 }]],
  106: [[SeaS, { k: 'gold', isle: { x: 900, s: 0.55 }, ship: { x: -400, s: 0.45, sail: 1 }, thr: { x0: -300, y0: -100, x1: 0, y1: 200, at: 'dates' }, v: 1 }]],
  107: [[MapS, { pins: ['khasab', 'kumzar', 'isles'], strait: true, mcx: 500, mcy: -320, mw: 1600, v: 2 }], [Port, { place: 'kumzar', fire: 0, who: [GR('tell', -300), ['g2', 'listen', 300]], at: 'maps', cw: 1900, v: 2 }]],
  108: [[SeaS, { k: 'gold', isle: { x: 0, s: 0.85, face: 0.6 }, cw: 2400, cy: -480, v: 1 }]],
  // 19. today
  109: [[Modern, { kind: 'tankers', v: 1, big: { text: '~1/5', sub: "of the world's oil", w: 'fifth' } }]],
  110: [[Modern, { kind: 'tankers', cw: 2200, v: 2 }]],
  111: [[SeaS, { k: 'gold', isle: { x: 1200, s: 0.55, light: true }, motor: { x: -800, dx: 1.5, s: 0.7, crew: [['oldhilal', 'drive', -150, 0], ['salim', 'look', 200, 0]] }, v: 1, big: { text: '1975', w: 'seventy' } }], [SeaS, { k: 'gold', motor: { x: -200, s: 1.1, crew: [['oldhilal', 'drive', -150, 0], ['salim', 'look', 200, 0]] }, at: 'boat', cw: 2000, v: 2 }]],
  112: [[Port, { place: 'sur', k: 'gold', who: [['oldhilal', 'smile', -300], ['salim', 'talk', 300]], cw: 2000, v: 0, name: { name: 'HILAL', sub: 'seventy six', w: 'hilal' } }]],
  113: [[SeaS, { k: 'gold', isle: { x: 600, s: 0.7, light: true }, motor: { x: -300, s: 0.8, crew: [['oldhilal', 'throw', -150, 0], ['salim', 'laugh', 200, 0]] }, thr: { x0: -250, y0: -150, x1: 100, y1: 160, at: 'threw', n: 7 }, v: 2 }], [Prop, { kind: 'dates', k: 'day', bg: '#1E5A7A', at: 'water', v: 0 }]],
  114: [[Port, { place: 'sur', k: 'gold', who: [['salim', 'laugh', 200], ['oldhilal', 'smile', -350]], cw: 1800, v: 1 }]],
  // 20. the end
  115: [[Port, { place: 'sur', k: 'gold', who: [['oldhilal', 'talk', -200], ['salim', 'listen', 350]], cw: 1700, v: 2, tags: [{ text: 'The sea does not ask', x: 0.5, y: 0.2, w: 'ask' }] }], [Prop, { kind: 'face', who: 'oldhilal', act: 'smile', k: 'day', bg: '#6A4A3A', at: 'sea', v: 1 }]],
  116: [[Card, { q: true, v: 2, tags: [{ text: 'Salama?', x: 0.2, y: 0.22, w: 'salama' }, { text: 'A current?', x: 0.5, y: 0.7, w: 'current' }, { text: 'A lesson?', x: 0.8, y: 0.22, w: 'tale' }] }], [SeaS, { k: 'night', isle: { x: 700, s: 0.6, foam: 0.6 }, current: true, at: 'current', v: 1 }]],
  117: [[Card, { v: 1, stamp: { text: 'COMMENT BELOW', w: 'comments', x: 0.5, y: 0.4, rot: -5 } }], [Deck, { k: 'night', who: [HL('throw', 0)], lamp: -500, sail: 0, mast: -700, thr: { x0: 200, y0: -380, x1: 750, y1: -290, at: 'dates' }, at: 'dates', cw: 1900, v: 2 }]],
  118: [[SeaS, { k: 'dusk', ridges: -200, isle: { x: 800, s: 0.45 }, sails: [{ x: -1500, y: -150, s: 0.3, dir: 1, dx: 1 }], v: 1 }]],
  119: [[SeaS, { k: 'dusk', isle: { x: 0, s: 0.9, face: [0, 1, 'seated', 50], light: true, flash: 0.6 }, cw: 2600, cy: -480, v: 0 }]],
  120: [[SeaS, { k: 'dusk', isle: { x: 0, s: 0.9, face: 0.8, light: true, flash: 0.6 }, cw: 2600, cy: -480, v: 2 }], [Prop, { kind: 'dates', at2: 'handful', at: 'handful', v: 0 }]],
};

const LIST: [Shot, number][] = [];
for (const p of PARTS) {
  const bs = beats[p.n] ?? [[Card, { v: p.n % 4 }]];
  let last = -1;
  bs.forEach(([Tm, o], i) => {
    if (i > 0 && p.dur < 3.2) return; // too short for two shots
    const t0 = i === 0 ? (p.n === 1 ? 0 : p.start - 0.12) : Math.min(p.start + p.dur - 1.3, Math.max(p.start + 1.3, o.at ? tw(p.n, o.at, 0.5) - 0.1 : p.start + p.dur * (i / bs.length)));
    if (i > 0 && t0 - last < 1.3) return; // keep every shot at least 1.3 s
    last = t0;
    LIST.push([Tm({ ...o, n: p.n } as O), t0]);
  });
}
LIST.sort((a, b) => a[1] - b[1]);

const F = (s: number) => Math.round(s * 30);
export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#0E1424' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
