// Al-Qutrub: the film. One or two shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in qkit.tsx (+ darakit, gulfkit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, MapS, O, Prop, Room, Story, Title, Town, Yard, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const SA = (a: string, x = -700, y?: number, sc?: number) => ['saleh', a, x, y, sc];
const KH = (a: string, x = -300, y?: number, sc?: number) => ['khalfan', a, x, y, sc];
const JU = (a: string, x = 300, y?: number, sc?: number) => ['juma', a, x, y, sc];
const J0 = (a: string, x = 300, y?: number) => ['juma0', a, x, y];
const RA = (a: string, x = 400, y?: number) => ['rashid', a, x, y];
const V = (i: number, a: string, x: number, y?: number) => ['v' + i, a, x, y];
const W = (i: number, a: string, x: number, y?: number) => ['w' + i, a, x, y];
const NY = (o: any = {}) => ({ k: 'night', ...o });
const DY = (o: any = {}) => ({ k: 'dawn', ...o });
const RR = (o: any = {}) => ({ k: 'night', lamp: { x: -100 }, shelf: 900, bed: false, cradle: false, door: { x: -1300 }, cw: 2000, cx: 0, cy: -420, ...o }); // Sheikh Rashid's room
const ST = (o: any = {}) => ({ x: [1700, 200, 'start', 120], walk: true, ...o });

// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Yard, { ...DY(), grave: { scrape: 1 }, v: 1, tags: [{ text: 'EVERY MORNING', x: 0.5, y: 0.14, w: 'morning' }] }], [Prop, { kind: 'soil', k: 'dawn', scrape: [0, 1, 'turned', 40], at: 'grave', v: 0 }]],
  2: [[Prop, { kind: 'soil', k: 'dawn', scrape: 1, v: 2 }], [Prop, { kind: 'prints', k: 'dawn', t: [0, 1, 'footprints', 50], at: 'footprints', v: 1 }]],
  3: [[Yard, { ...NY(), who: [SA('afraid', -700)], lantern: { x: -460, b: 0 }, cx: -500, cw: 1800, v: 2, tags: [{ text: 'NIGHT 3', x: 0.75, y: 0.18, w: 'third' }] }]],
  4: [[Yard, { ...NY(), stoop: { x: 1500, walk: true, o: [0, 1, 'sound', 30] }, who: [SA('listen', -800)], v: 3 }], [Prop, { kind: 'face', who: 'saleh', act: 'afraid', k: 'night', at: 'dog', v: 0 }]],
  5: [[Town, { place: 'lane', k: 'day', bench: 0, who: [V(1, 'warn', -400), V(2, 'nod', 300), SA('listen', 800)], v: 1, tags: [{ text: 'AL-QUTRUB', x: 0.5, y: 0.16, w: 'qutrub' }] }]],
  6: [[Title, {}]],
  // 2. who it is
  7: [[Story, { kind: 'graves', v: 1, tags: [{ text: 'A legend', x: 0.5, y: 0.1, w: 'tales' }], name: { name: 'AL-QUTRUB', sub: 'of Arab tales', w: 'qutrub' } }]],
  8: [[Story, { kind: 'graves', v: 3, tags: [{ text: 'JINN?', x: 0.3, y: 0.2, w: 'jinn' }, { text: 'GHOUL?', x: 0.7, y: 0.2, w: 'ghouls' }] }]],
  9: [[Story, { kind: 'graves', v: 2, stamp: { text: 'GRAVEYARDS', w: 'graveyards', x: 0.66, y: 0.24 } }]],
  10: [[Story, { kind: 'wolf', at2: 'werewolf', v: 0, tags: [{ text: 'WEREWOLF?', x: 0.5, y: 0.14, w: 'werewolf' }] }]],
  11: [[Story, { kind: 'granny', v: 1 }], [Story, { kind: 'graves', at: 'thin', v: 4 }]],
  12: [[Story, { kind: 'granny', v: 3, w: 'sleep' }]],
  // 3. the word
  13: [[Story, { kind: 'dict', v: 1, tags: [{ text: 'QUTRUB', x: 0.36, y: 0.2, w: 'word' }] }]],
  14: [[Story, { kind: 'bug', v: 0, tags: [{ text: 'NEVER RESTS', x: 0.5, y: 0.15, w: 'rests' }] }]],
  15: [[MapS, { pins: ['basra'], mcx: -200, mcy: -500, mw: 2400, v: 1 }], [Story, { kind: 'door', at: 'grammarian', v: 2, name: { name: 'QUTRUB', sub: 'grammarian of Basra', w: 'nicknamed' } }]],
  16: [[Story, { kind: 'door', v: 1, tags: [{ text: 'EVERY DAWN', x: 0.5, y: 0.14, w: 'dawn' }] }], [Story, { kind: 'door', teacher: true, at: 'told', v: 3, tags: [{ text: '"A QUTRUB OF THE NIGHT"', x: 0.5, y: 0.16, w: 'night' }] }]],
  17: [[Story, { kind: 'graves', v: 0 }]],
  18: [[Yard, { ...DY(), grave: { scrape: 1 }, cw: 3000, v: 2 }]],
  // 4. Sur, 1951
  19: [[MapS, { pins: ['muscat', 'sur'], v: 2 }], [Town, { place: 'beach', hull: 300, boat: { x: -900, afloat: false }, at: 'summer', v: 1, big: { text: 'SUR, OMAN', sub: 'summer 1951', w: 'sur' } }]],
  20: [[Town, { place: 'beach', hull: -300, who: [V(1, 'load', 700), V(3, 'carry', 1100)], v: 0 }], [Town, { place: 'beach', k: 'dawn', boat: { x: 300, afloat: true }, who: [V(2, 'row', 300)], at: 'fishermen', v: 3 }]],
  21: [[Yard, { k: 'day', grave: false, cw: 3200, v: 1, tags: [{ text: 'THE OLD GRAVEYARD', x: 0.5, y: 0.14, w: 'graveyard' }] }]],
  22: [[Yard, { k: 'day', grave: false, who: [SA('walk', -900)], shovel: { x: 400 }, cw: 2200, v: 0, name: { name: 'SALEH', sub: 'the gravedigger', w: 'saleh' }, big: { text: '40', sub: 'years', w: 'forty', x: 0.82, y: 0.12 } }]],
  23: [[Yard, { k: 'day', grave: false, who: [SA('talk', -600), KH('carry', 100)], cw: 2000, v: 3, name: { name: 'KHALFAN', sub: 'his grandson, 12', w: 'khalfan' } }]],
  24: [[Card, { lantern: true, v: 1, stamp: { text: 'FICTION', w: 'imagined', x: 0.5, y: 0.3, rot: -6 }, tags: [{ text: 'Based on a legend', x: 0.5, y: 0.7, w: 'legend' }] }]],
  // 5. the turned soil
  25: [[Yard, { k: 'day', who: [SA('walk', -1300)], grave: { scrape: 1 }, v: 1, tags: [{ text: 'AUGUST', x: 0.5, y: 0.14, w: 'august' }] }], [Prop, { kind: 'face', who: 'saleh', act: 'shock', k: 'day', at: 'first', v: 0 }]],
  26: [[Prop, { kind: 'soil', scrape: 1, v: 1, tags: [{ text: 'NOT OPENED', x: 0.3, y: 0.18, w: 'opened' }, { text: 'NOTHING TAKEN', x: 0.7, y: 0.18, w: 'taken' }] }]],
  27: [[Prop, { kind: 'soil', scrape: [0.2, 1, 'fingers', 40], v: 3 }], [Prop, { kind: 'soil', scrape: 1, hands: 'smoothing', at: 'smoothing', v: 0, handc: '#9A8A7A', sleeve: '#3A3240' }]],
  28: [[Yard, { k: 'day', grave: { scrape: 1 }, prints: { t: [0, 1, 'footprints', 50] }, cx: 800, cw: 3000, v: 1 }], [Prop, { kind: 'prints', t: 1, wipe: [0, 0.5, 'vanishing', 40], at: 'vanishing', v: 2 }]],
  29: [[Yard, { k: 'day', grave: { scrape: [1, 0, 'levelled', 50] }, who: [SA('mend', -350)], cw: 1900, v: 0 }], [Yard, { k: 'gold', grave: false, who: [SA('walkl', 0)], at: 'home', cw: 2400, v: 1 }]],
  30: [[Prop, { kind: 'soil', k: 'dawn', scrape: [0, 1, 'again', 30], v: 2, stamp: { text: 'AGAIN', w: 'again', x: 0.7, y: 0.26 } }]],
  // 6. the town talks
  31: [[Town, { place: 'lane', k: 'day', who: [W(0, 'whisper', -600), W(1, 'listen', -250), W(2, 'whisper', 300)], v: 1, big: { text: 'DAY 5', sub: 'no longer a secret', w: 'fifth' } }]],
  32: [[Town, { place: 'lane', k: 'day', who: [W(3, 'height', -200), W(4, 'shock', 300)], cw: 1800, v: 2 }], [Story, { kind: 'graves', at: 'shadow', v: 1 }]],
  33: [[Town, { place: 'lane', k: 'day', bench: -200, who: [V(1, 'tell', -400), V(2, 'listen', 200), V(3, 'shock', 600)], cw: 2000, v: 3, tags: [{ text: 'NOT A DOG', x: 0.5, y: 0.16, w: 'dog' }] }]],
  34: [[Town, { place: 'lane', k: 'dusk', who: [['granny', 'warn', -300], W(5, 'nod', 200)], cw: 1700, v: 0, tags: [{ text: 'AL-QUTRUB', x: 0.5, y: 0.16, w: 'qutrub' }] }]],
  35: [[Town, { place: 'lane', k: 'dusk', who: [V(4, 'walkl', 900), V(5, 'walkl', 1300)], v: 1 }], [Town, { place: 'lane', k: 'dusk', who: [W(1, 'walkl', 300), ['kid1', 'walkl', 500], ['kid2', 'walkl', 700]], at: 'mothers', cw: 2000, v: 4 }]],
  36: [[Yard, { k: 'dusk', grave: { scrape: 1 }, prints: { t: 1 }, who: [SA('point', -700), KH('listen', -1150)], cx: -300, cw: 2200, v: 2, stamp: { text: 'TONIGHT', w: 'tonight', x: 0.72, y: 0.24 } }]],
  // 7. night one
  37: [[Yard, { ...NY(), who: [SA('sit', -800)], lantern: { x: -560, b: 0 }, cw: 2200, cx: -300, v: 1, tags: [{ text: 'NIGHT 1', x: 0.75, y: 0.16, w: 'first' }] }]],
  38: [[Yard, { ...NY(), wind: true, grave: { scrape: 0 }, cw: 3200, v: 3 }]],
  39: [[Yard, { ...NY(), who: [SA('listen', -800)], lantern: { x: -560, b: 0 }, cx: -400, cw: 1700, v: 2, tags: [{ text: 'MIDNIGHT', x: 0.5, y: 0.15, w: 'midnight' }] }]],
  40: [[Yard, { ...NY(), stoop: { x: 2000, walk: true, o: 0.6 }, cw: 3200, v: 0, tags: [{ text: 'A HOWL?', x: 0.35, y: 0.2, w: 'howl' }, { text: 'A NAME?', x: 0.65, y: 0.2, w: 'name' }] }]],
  41: [[Yard, { ...NY(), who: [SA('stand', -700)], lantern: { x: -460, b: [0, 1, 'lit', 20] }, cx: -200, cw: 2200, v: 1 }], [Yard, { ...NY(), lantern: { x: -300, b: 1 }, at: 'silent', cw: 3000, v: 2 }]],
  42: [[Prop, { kind: 'soil', k: 'dawn', scrape: [0.1, 1, 'again', 30], v: 0, stamp: { text: 'AGAIN', w: 'again', x: 0.7, y: 0.26 } }]],
  // 8. night two
  43: [[Yard, { ...NY(), who: [SA('sit', -800)], lantern: { x: -560, b: 0 }, cx: -400, cw: 1900, v: 3, tags: [{ text: 'NIGHT 2', x: 0.75, y: 0.16, w: 'second' }] }]],
  44: [[Yard, { ...NY(), stoop: ST({ x: [2200, 900, 'thin', 160] }), who: [SA('stare', -1100)], cw: 3000, v: 1 }]],
  45: [[Yard, { ...NY(), stoop: { x: [900, 300, 'walking', 140], walk: true }, cx: 500, cw: 1700, v: 2 }], [Yard, { ...NY(), stoop: { x: 300, walk: false }, at: 'stopping', cx: 400, cw: 1500, v: 0 }]],
  46: [[Yard, { ...NY(), stoop: { x: 150, dig: 1 }, grave: { scrape: [0.2, 0.8, 'dig', 60] }, cx: 100, cw: 1500, v: 3 }], [Prop, { kind: 'soil', k: 'night', scrape: [0.3, 1, 'hands', 40], hands: 'hands', at: 'hands', handc: '#3A3048', sleeve: '#0A0814', v: 1 }]],
  47: [[Yard, { ...NY(), stoop: { x: 150, dig: 1 }, who: [SA('walk', -900)], cx: -300, cw: 2000, v: 1 }], [Prop, { kind: 'twig', k: 'night', snap: [0, 1, 'snapped', 10], at: 'twig', v: 2 }]],
  48: [[Yard, { ...NY(), stoop: { x: [150, 2600, 'leapt', 30], walk: true }, who: [SA('shock', -700)], cw: 2800, v: 0 }], [Yard, { ...NY(), who: [SA('tired', -200)], at: 'fast', cx: 0, cw: 1800, v: 2, tags: [{ text: 'TOO FAST', x: 0.5, y: 0.16, w: 'fast' }] }]],
  // 9. Khalfan
  49: [[Yard, { k: 'day', grave: { scrape: 1 }, prints: { t: 1 }, who: [SA('sit', -450), KH('carry', -1300)], cx: -300, cw: 2200, v: 1 }]],
  50: [[Yard, { k: 'day', grave: { scrape: 1 }, prints: { t: 1 }, who: [SA('down', -450), KH('ask', 400)], cw: 1900, v: 2 }], [Prop, { kind: 'prints', t: 1, at: 'feet', v: 0 }]],
  51: [[Prop, { kind: 'face', who: 'saleh', act: 'grim', k: 'day', v: 1 }]],
  52: [[Prop, { kind: 'prints', t: 1, spots: [0, 1, 'spots', 30], v: 3, tags: [{ text: 'WOUNDED FEET', x: 0.6, y: 0.18, w: 'wounded' }] }]],
  53: [[Prop, { kind: 'stone', v: 1, tags: [{ text: 'A NAME', x: 0.5, y: 0.15, w: 'name' }] }]],
  54: [[Prop, { kind: 'stone', v: 0, name: { name: 'MARIAM', sub: "Jum'a's wife", w: 'mariam' } }], [Prop, { kind: 'face', who: 'saleh', act: 'grim', k: 'day', at: 'buried', v: 2, tags: [{ text: 'ONE MONTH AGO', x: 0.5, y: 0.15, w: 'month' }] }]],
  // 10. Jum'a
  55: [[Town, { place: 'khor', k: 'gold', boat: { x: 300, afloat: true }, who: [J0('row', 300, 20)], v: 1, name: { name: "JUM'A", sub: 'the fisherman, 30', w: "jum'a" } }]],
  56: [[Town, { place: 'lane', k: 'gold', who: [J0('laugh', 200), ['mariam', 'smile', -250]], cw: 1700, v: 2, tags: [{ text: 'FISH', x: 0.3, y: 0.2, w: 'fish' }, { text: 'PATIENCE', x: 0.7, y: 0.2, w: 'patience' }] }]],
  57: [[Room, { k: 'night', lamp: { x: -900, b: 0.5 }, bed: { x: -200, knife: 0 }, door: { x: 900 }, who: [J0('grim', 500)], cw: 2000, v: 3, tags: [{ text: 'FEVER', x: 0.4, y: 0.16, w: 'fever' }] }], [Room, { k: 'night', lamp: { x: -900, b: 0.3 }, bed: false, door: { x: 900, open: 0.2 }, at: 'week', cw: 1800, v: 1 }]],
  58: [[Town, { place: 'lane', k: 'day', who: [], cx: -500, cw: 1500, v: 0, stamp: { text: 'SHUT', w: 'shut', x: 0.6, y: 0.3 } }], [Town, { place: 'khor', k: 'day', boat: { x: 0, sand: 0.3 }, at: 'boat', cw: 2000, v: 2 }]],
  59: [[Town, { place: 'lane', k: 'day', who: [V(2, 'shrug', -300), W(3, 'shrug', 300)], cw: 1800, v: 1, tags: [{ text: 'ZANZIBAR?', x: 0.3, y: 0.2, w: 'zanzibar' }, { text: 'INDIA?', x: 0.7, y: 0.2, w: 'india' }] }], [MapS, { pins: ['sur', 'zanzibar', 'india'], at: 'nobody', mw: 3200, mcy: 300, v: 0 }]],
  60: [[Prop, { kind: 'boat', sand: [0.4, 1, 'sand', 50], gull: true, v: 1 }]],
  // 11. Sheikh Rashid's book
  61: [[Room, { ...RR(), who: [SA('walk', -1100), RA('idle', 400)], v: 1, name: { name: 'SHEIKH RASHID', sub: 'the healer', w: 'rashid' } }]],
  62: [[Room, { ...RR(), who: [SA('tell', -400), RA('listen', 400)], cw: 1800, v: 2 }]],
  63: [[Room, { ...RR(), who: [SA('listen', -500), RA('carry', 700)], cx: 300, cw: 1800, v: 0 }]],
  64: [[Room, { ...RR(), who: [SA('listen', -400), RA('teach', 400)], cw: 1700, v: 3, tags: [{ text: 'ANOTHER QUTRUB', x: 0.5, y: 0.16, w: 'another' }] }]],
  65: [[Prop, { kind: 'book', v: 1, tags: [{ text: 'AFTER IBN SINA', x: 0.5, y: 0.13, w: 'sina' }] }]],
  66: [[Room, { ...RR(), who: [SA('listen', -350), RA('write', 350)], cw: 1500, cy: -400, v: 2 }], [Prop, { kind: 'lamp', at: 'lamp', v: 0, k: 'night' }]],
  // 12. the illness
  67: [[Story, { kind: 'icons', g: [], v: 1, big: { text: 'QUTRUB', sub: 'an illness of sorrow', w: 'illness' } }]],
  68: [[Story, { kind: 'icons', g: [['crowd', 'flees'], ['sun', 'hides'], ['moon', 'night']], v: 2 }]],
  69: [[Story, { kind: 'icons', g: [['crowd', 'loves'], ['sun', 'loves'], ['moon', 'loves'], ['graves', 'graveyards']], v: 3 }]],
  70: [[Story, { kind: 'icons', g: [['face', 'pale'], ['legs', 'sores']], v: 0 }]],
  71: [[Story, { kind: 'icons', g: [['feb', 'winter']], v: 1, tags: [{ text: 'IBN SINA', x: 0.5, y: 0.16, w: 'sina' }] }]],
  72: [[Room, { ...RR(), who: [SA('shock', -400), RA('warn', 400)], cw: 1700, v: 2, stamp: { text: 'A GRIEVING MAN', w: 'grieving', x: 0.5, y: 0.22, rot: -4 } }]],
  // 13. night three
  73: [[Yard, { ...NY(), who: [SA('sit', -600)], cup: -250, lantern: { x: -900, b: 0 }, cx: -300, cw: 1900, v: 1, tags: [{ text: 'NIGHT 3', x: 0.75, y: 0.16, w: 'third' }] }], [Prop, { kind: 'cup', at: 'water', v: 2 }]],
  74: [[Yard, { ...NY(), who: [SA('sit', -600), KH('afraid', -1050)], cup: -250, lantern: { x: -900, b: 0 }, cx: -500, cw: 1800, v: 0 }]],
  75: [[Yard, { ...NY(), stoop: ST({ x: [2400, 1200, 'shadow', 120] }), who: [SA('listen', -700), KH('scared', -1100)], cw: 3000, v: 3 }]],
  76: [[Yard, { ...NY(), stoop: { x: [1200, 250, 'walked', 90], walk: true, dig: [0, 0.4, 'reached', 30] }, cx: 400, cw: 2000, v: 1 }]],
  77: [[Prop, { kind: 'soil', k: 'night', scrape: [1, 0, 'smoothing', 80], hands: true, handc: '#3A3048', sleeve: '#0A0814', v: 2, tags: [{ text: 'NOT DIGGING', x: 0.5, y: 0.15, w: 'digging' }] }]],
  78: [[Prop, { kind: 'lantern', k: 'night', b: [0, 1, 'lit', 50], v: 0 }], [Yard, { ...NY(), stoop: { x: 250, light: 1, head: 0 }, who: [SA('stare', -600)], lantern: { x: -400, b: 1 }, at: 'closer', cw: 2000, v: 3 }]],
  // 14. the face
  79: [[Yard, { ...NY(), stoop: { x: 250, light: 1, head: [0, 1, 'raised', 30] }, who: [SA('stare', -600)], lantern: { x: -400, b: 1 }, cx: 0, cw: 1600, v: 2 }]],
  80: [[Prop, { kind: 'face', who: 'juma', act: 'grim', k: 'night', bg: '#3A2A22', v: 1, tags: [{ text: 'PALE', x: 0.28, y: 0.2, w: 'pale' }, { text: 'HOLLOW EYES', x: 0.72, y: 0.2, w: 'hollow' }] }]],
  81: [[Yard, { ...NY(), who: [JU('down', 200, 60, 1.05)], lantern: { x: -400, b: 1 }, cx: 100, cw: 1500, v: 0, tags: [{ text: 'BARE FEET', x: 0.5, y: 0.16, w: 'bare' }] }]],
  82: [[Yard, { ...NY(), who: [SA('give', -400), JU('down', 300)], lantern: { x: -800, b: 1 }, cw: 1700, v: 3, name: { name: "JUM'A", sub: 'the fisherman', w: "jum'a" } }]],
  83: [[Yard, { ...NY(), who: [SA('tired', -400), JU('grim', 300)], lantern: { x: -800, b: 1 }, cw: 1500, v: 1 }], [Prop, { kind: 'face', who: 'khalfan', act: 'shock', k: 'night', at: 'wept', v: 0 }]],
  84: [[Yard, { ...NY(), who: [SA('listen', -450), JU('chest', 250)], lantern: { x: -850, b: 1 }, cw: 1400, v: 2, tags: [{ text: 'NOT ALONE', x: 0.5, y: 0.16, w: 'alone' }] }]],
  // 15. what Jum'a said
  85: [[Yard, { ...NY(), who: [SA('give', -250), JU('take', 250)], cup: 800, lantern: { x: -800, b: 1 }, cw: 1500, v: 0 }]],
  86: [[Yard, { ...NY(), who: [SA('listen', -350), JU('ask', 300)], lantern: { x: -800, b: 1 }, cw: 1500, v: 1, tags: [{ text: 'NO SLEEP', x: 0.3, y: 0.18, w: 'sleep' }, { text: 'HER VOICE', x: 0.7, y: 0.18, w: 'voice' }] }]],
  87: [[Prop, { kind: 'face', who: 'juma', act: 'laugh', k: 'night', bg: '#3A2A22', v: 2 }], [Prop, { kind: 'face', who: 'juma', act: 'grim', k: 'night', bg: '#3A2A22', at: 'cried', v: 0 }]],
  88: [[Yard, { ...NY(), who: [SA('listen', -350), JU('chest', 300)], lantern: { x: -800, b: 1 }, cw: 1300, v: 3 }]],
  89: [[Yard, { ...DY(), who: [SA('give', -200), JU('grim', 250)], lantern: { x: -800, b: 0.6 }, cw: 1600, v: 2 }]],
  90: [[Yard, { ...DY(), who: [SA('give', -200), JU('grim', 250), KH('grim', -900)], lantern: { x: -600, b: 0.4 }, cx: -300, cw: 2200, v: 1 }]],
  // 16. home
  91: [[Town, { place: 'lane', k: 'dawn', who: [SA('carry', -700), JU('tired', -350), KH('walk', 100)], v: 1 }]],
  92: [[Prop, { kind: 'basin', v: 0, tags: [{ text: 'LABAN', x: 0.3, y: 0.18, w: 'laban' }, { text: 'DATES', x: 0.7, y: 0.18, w: 'dates' }] }]],
  93: [[Room, { ...RR({ k: 'day', lamp: { x: -100, b: 0.4 } }), who: [JU('sit', -200), ['sister', 'hold', 350]], cw: 1700, v: 2, tags: [{ text: 'NEVER ALONE', x: 0.5, y: 0.16, w: 'alone' }] }]],
  94: [[Room, { ...RR(), who: [SA('talk', -350), ['juma1', 'listen', 350]], cw: 1600, v: 3, tags: [{ text: 'EVERY EVENING', x: 0.5, y: 0.16, w: 'evening' }] }]],
  95: [[Town, { place: 'khor', k: 'day', boat: { x: 300, afloat: true }, who: [['juma1', 'row', 300, 20], V(1, 'cheer', -800), V(3, 'cheer', -1150)], v: 1, big: { text: '3 MONTHS', sub: 'later', w: 'three' } }]],
  96: [[Yard, { k: 'day', grave: { scrape: 0 }, who: [['juma1', 'pray', -500]], cw: 2000, v: 0, tags: [{ text: 'EVERY FRIDAY', x: 0.5, y: 0.16, w: 'friday' }] }]],
  // 17. medicine
  97: [[Card, { v: 1, big: { text: 'MEDICINE', sub: 'what doctors say today', w: 'medicine', y: 0.3 } }]],
  98: [[Story, { kind: 'grief', v: 0, tags: [{ text: 'GRIEF EASES', x: 0.6, y: 0.2, w: 'eases' }] }]],
  99: [[Story, { kind: 'grief', hold: 'stays', v: 2, tags: [{ text: 'MONTHS AND MONTHS', x: 0.6, y: 0.18, w: 'months' }] }]],
  100: [[Story, { kind: 'manual', v: 1, tags: [{ text: 'PROLONGED GRIEF DISORDER', x: 0.5, y: 0.82, w: 'prolonged' }] }]],
  101: [[Story, { kind: 'manual', v: 3, tags: [{ text: 'WHO: ICD-11', x: 0.5, y: 0.12, w: 'world' }] }]],
  102: [[Yard, { k: 'dawn', who: [SA('give', -200), JU('grim', 250)], cw: 1500, v: 1, stamp: { text: 'NOT ALONE', w: 'alone', x: 0.5, y: 0.24, rot: -4 } }]],
  // 18. the other tracks
  103: [[Card, { v: 2, tags: [{ text: 'But the story did not end', x: 0.5, y: 0.4, w: 'end' }] }]],
  104: [[Room, { ...RR(), who: [JU('doze', 0)], lamp: { x: -500, b: 0.4 }, cw: 1500, v: 1 }], [Prop, { kind: 'shovel', k: 'dusk', at: 'shovel', v: 2 }]],
  105: [[Yard, { k: 'dusk', moon: [1500, -500], grave: false, who: [KH('walk', -1200)], cw: 2800, v: 1 }]],
  106: [[Yard, { k: 'dusk', tracks: { t: [0, 1, 'tracks', 60], x: 300 }, shovel: { x: -700 }, who: [KH('stare', -1100)], cw: 2400, v: 2 }], [Prop, { kind: 'tracks', k: 'dusk', t: 0.6, at: 'not', v: 0 }]],
  107: [[Prop, { kind: 'tracks', k: 'night', t: [0.3, 1, 'circling', 50], v: 3, tags: [{ text: 'NOT TO THE SEA', x: 0.5, y: 0.14, w: 'sea' }] }]],
  108: [[Yard, { ...NY(), tracks: { t: 1 }, who: [KH('scared', -900)], stoop: { x: 2600, o: 0.4, walk: true }, cw: 3000, v: 0 }], [Yard, { ...NY(), tracks: { t: 1 }, grave: false, at: 'silent', cw: 3200, v: 4 }]],
  // 19. coda
  109: [[Town, { place: 'modern', v: 1, tags: [{ text: 'SUR TODAY', x: 0.5, y: 0.15, w: 'modern' }] }]],
  110: [[Room, { ...RR({ k: 'night', shelf: false, door: false }), who: [['oldkhalfan', 'tell', -300], ['grandkid', 'listen', 300]], cw: 1600, v: 2, big: { text: '2', sub: 'Qutrubs', w: 'two', x: 0.8, y: 0.12 } }]],
  111: [[Story, { kind: 'split', v: 0, tags: [{ text: 'A GRIEVING MAN', x: 0.28, y: 0.18, w: 'grieving' }] }]],
  112: [[Story, { kind: 'split', v: 2, tags: [{ text: 'A GRIEVING MAN', x: 0.28, y: 0.18 }, { text: 'ONLY TRACKS', x: 0.72, y: 0.18, w: 'tracks' }] }]],
  113: [[Card, { q: true, v: 1, tags: [{ text: 'JINN?', x: 0.25, y: 0.3, w: 'jinn' }, { text: 'GRIEF?', x: 0.75, y: 0.3, w: 'grief' }] }]],
  114: [[Card, { v: 0, tags: [{ text: 'Tell us in the comments', x: 0.5, y: 0.35, w: 'comments' }] }], [Yard, { ...NY(), tracks: { t: 1, r: 500 }, grave: false, at: 'circling', cw: 2200, v: 1 }]],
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
  <AbsoluteFill style={{ background: '#140E20' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
