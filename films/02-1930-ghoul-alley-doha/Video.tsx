// Ghoul Alley: the film. One to three shots per narrated sentence (part n); a later shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in ghkit.tsx (+ dukit, darakit).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Card, Lane, Legend, MapS, Modern, O, Prop, Room, Roof, Shore, Square, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const SA = (a: string, x = 0, y?: number) => ['saad', a, x, y];
const FA = (a: string, x = 200, y?: number) => ['fahad', a, x, y];
const GR = (a: string, x = -400, y?: number) => ['granny', a, x, y];
const BK = (a: string, x = -400, y?: number) => ['khalid', a, x, y];
const ST = (a: string, x = -200, y?: number) => ['stranger', a, x, y];
const OS = (a: string, x = -450, y?: number) => ['oldsaad', a, x, y];
const GS = (a: string, x = -150, y?: number) => ['grandson', a, x, y];
const CALL = (at: string, x = -700, y = -330, text = 'SAAD...') => ({ x, y, at, text });
const SH = (grow: any, x = 300, s = 1, reach?: string) => ({ x, grow, s, reach });
const RUIN = { kind: 'ruin', lampx: 800 };
// beats[n] = the shots of sentence n. A later shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Lane, { k: 'dusk', shut: 'there', lampsOut: 'out', lamps: [-500, 800], shadow: { x: -150, grow: 'lane', o: 0.45 }, v: 0 }]],
  2: [[Lane, { k: 'night', v: 1, stamp: { text: 'EMPTY', w: 'nobody', x: 0.7, y: 0.25 } }]],
  3: [[Lane, { k: 'night', shadow: SH('ghoul', 200, 1.1), v: 2, stamp: { text: 'GHOUL', w: 'ghoul', x: 0.28, y: 0.22, rot: 8 } }]],
  4: [[Lane, { who: [SA('walkh', -500)], narrow: true, v: 1 }], [Prop, { kind: 'lamp', at: 'lantern', v: 0 }]],
  5: [[Lane, { who: [SA('hold', 0)], ripple: CALL('voice'), narrow: true, v: 3 }], [Prop, { kind: 'eyes', at: 'name', w: 'name', v: 2 }]],
  6: [[Title, { tags: [{ text: 'Barahat Al Jufairi, old Doha', x: 0.5, y: 0.68, w: 'barahat' }] }]],
  // 2. what is the ghoul
  7: [[Legend, { kind: 'desert', v: 0, w: 'ghoul' }]],
  8: [[Legend, { kind: 'desert', v: 2, w: 'empty', tags: [{ text: 'It changes its shape', x: 0.5, y: 0.16, w: 'shape' }] }]],
  9: [[Legend, { kind: 'call', v: 1, w: 'call' }]],
  10: [[Legend, { kind: 'slip', v: 3, w: 'desert' }]],
  11: [[Lane, { narrow: true, shadow: SH('lanes', 300), v: 3, tags: [{ text: 'Where the moonlight never reaches', x: 0.5, y: 0.15, w: 'moonlight' }] }]],
  12: [[Legend, { kind: 'granny', v: 0, w: 'answer', stamp: { text: "DON'T ANSWER", w: 'answer', x: 0.68, y: 0.24 } }]],
  // 3. old Doha
  13: [[MapS, { pins: ['doha'], w: 'doha', big: { text: '100 YEARS', sub: 'ago', w: 'hundred', y: 0.1 } }], [Shore, { dhows: 3, at: 'sea', v: 1 }]],
  14: [[Lane, { k: 'day', cw: 1700, cy: -520, v: 0, tags: [{ text: 'Sea stone and mud', x: 0.3, y: 0.18, w: 'stone' }, { text: 'Mangrove-pole roofs', x: 0.7, y: 0.26, w: 'mangrove' }] }]],
  15: [[Lane, { k: 'day', narrow: true, who: [['m1', 'walk', -400], ['m2', 'walkl', 400]], v: 1, tags: [{ text: 'SIKKA: a narrow lane', x: 0.5, y: 0.14, w: 'sikkas' }] }]],
  16: [[Square, { k: 'day', ball: true, who: [[2, 'cheer', -500], [4, 'cheer', 0], [6, 'cheer', 500]], v: 0, name: { name: 'BARAHAT AL JUFAIRI', sub: 'a neighbourhood of old Doha', w: 'barahat' } }]],
  17: [[Shore, { dhows: 4, leave: 'sea', v: 2, tags: [{ text: 'The pearl diving season', x: 0.5, y: 0.14, w: 'diving' }] }]],
  18: [[Square, { k: 'day', who: [['mother', 'idle', -800], [3, 'idle', -450], ['m3', 'idle', 0], ['khalid', 'idle', 500]], v: 1 }]],
  // 4. Saad and Fahad
  19: [[Lane, { k: 'day', who: [SA('proud', 0)], cw: 1800, v: 0, name: { name: 'SAAD', sub: 'twelve years old', w: 'twelve' } }]],
  20: [[Lane, { k: 'day', who: [SA('idle', -150), FA('cling', 120)], cw: 1600, v: 2, name: { name: 'FAHAD', sub: 'seven, never far from his brother', w: 'seven' } }]],
  21: [[Shore, { dhows: 1, cx: 300, v: 3, tags: [{ text: 'Back at the end of summer', x: 0.5, y: 0.14, w: 'summer' }] }]],
  22: [[Room, { kind: 'door', who: [GR('lock', -200)], v: 0, name: { name: 'UMM RASHID', sub: 'their grandmother', w: 'grandmother' } }], [Prop, { kind: 'key', at: 'locked', w: 'locked', v: 1 }]],
  23: [[Lane, { k: 'day', who: [SA('walk', -400)], v: 1, tags: [{ text: 'The man of the house', x: 0.62, y: 0.2, w: 'man' }] }]],
  24: [[Lane, { k: 'day', who: [SA('walk', -150), FA('walk', -450)], v: 3 }]],
  // 5. the grandmother's warning
  25: [[Room, { who: [GR('talk', -500), SA('sit', 100), FA('sit', 400)], v: 0 }]],
  26: [[Room, { who: [GR('warn', -500), SA('listen', 100), FA('scared', 400)], v: 2 }], [Lane, { narrow: true, at: 'lane', v: 1 }]],
  27: [[Lane, { shadow: SH('walls', 0, 1.25), v: 0, tags: [{ text: 'Taller than the houses', x: 0.7, y: 0.18, w: 'taller' }] }]],
  28: [[Legend, { kind: 'call', v: 2, w: 'voice' }]],
  29: [[Room, { who: [GR('warn', -400), SA('listen', 150), FA('shiver', 420)], v: 1, tags: [{ text: "Don't turn around", x: 0.3, y: 0.16, w: 'turn' }, { text: "Don't answer", x: 0.3, y: 0.26, w: 'answer' }] }]],
  30: [[Room, { who: [GR('idle', -500), SA('laugh', 100), FA('cling', 380)], cw: 1700, v: 3 }]],
  // 6. the dare
  31: [[Square, { ball: true, who: [[2, 'cheer', -600], SA('cheer', -200), [4, 'cheer', 250], ['eldest', 'cheer', 650]], v: 0, tags: [{ text: 'The barha: the open square', x: 0.5, y: 0.14, w: 'barha' }] }]],
  32: [[Square, { lane: 900, who: [['eldest', 'dare', -300], [2, 'listen', 150], [4, 'listen', 420]], v: 1 }], [Lane, { k: 'dusk', at: 'touch', doors: [-700, 600], v: 0, stamp: { text: 'THE LAST DOOR', w: 'last', x: 0.66, y: 0.24 } }]],
  33: [[Square, { who: [[2, 'down', -400], [4, 'down', -50], [6, 'down', 300]], cw: 1900, v: 2 }]],
  34: [[Square, { who: [[2, 'down', -500], SA('proud', -50), [4, 'down', 400]], cw: 1900, v: 3, stamp: { text: 'NO GHOUL', w: 'ghoul', x: 0.7, y: 0.22 } }]],
  35: [[Square, { who: [['eldest', 'mock', -400], [2, 'laugh', 0], SA('stare', 420)], cw: 2000, v: 1 }]],
  36: [[Square, { who: [FA('listen', -900), [2, 'talk', 100], [4, 'talk', 400]], cx: -500, cw: 1700, v: 0 }]],
  // 7. sunset
  37: [[Lane, { k: 'dusk', shut: 'closed', doors: [-900, -200, 500, 1200], v: 1 }]],
  38: [[Lane, { who: [BK('walkh', -400)], v: 2, name: { name: 'BU KHALID', sub: 'the night watchman', w: 'khalid' } }]],
  39: [[Room, { who: [GR('idle', -300), SA('sit', 200)], cw: 1800, v: 0 }]],
  40: [[Room, { who: [GR('shock', -300), SA('shock', 200)], w: 'where', cw: 1700, v: 2, stamp: { text: 'WHERE IS FAHAD?', w: 'fahad', x: 0.5, y: 0.2, rot: -5 } }]],
  41: [[Room, { who: [SA('look', 0)], v: 1, tags: [{ text: 'Not at home', x: 0.3, y: 0.18, w: 'house' }] }], [Lane, { k: 'dusk', who: [SA('runl', 300)], at: 'neighbours', v: 2 }]],
  42: [[Lane, { who: [SA('run', -400)], v: 0 }]],
  // 8. the sandal
  43: [[Lane, { narrow: true, who: [SA('hold', -200)], v: 3 }], [Prop, { kind: 'heart', at: 'heart', v: 0 }]],
  44: [[Lane, { narrow: true, sandal: 150, who: [SA('hold', -450)], v: 1 }]],
  45: [[Prop, { kind: 'sandal', v: 2, tags: [{ text: 'One sandal', x: 0.3, y: 0.2, w: 'one' }] }]],
  46: [[Lane, { k: 'dusk', who: [FA('creep', -300)], v: 2, tags: [{ text: 'To prove he was brave', x: 0.62, y: 0.18, w: 'brave' }] }]],
  47: [[Lane, { narrow: true, gap: 800, who: [SA('stare', -500)], moon: false, v: 0 }]],
  48: [[Lane, { narrow: true, who: [SA('lift', -300)], v: 1 }], [Lane, { narrow: true, at: 'went', who: [SA('walkh', -400)], v: 3 }]],
  // 9. inside the lane
  49: [[Lane, { narrow: true, gap: 560, cw: 1500, who: [SA('walkh', -200)], v: 0 }]],
  50: [[Prop, { kind: 'lamp', v: 1 }]],
  51: [[Lane, { narrow: true, who: [SA('stare', 300)], drag: { x0: -1500, t: 'dragged' }, v: 2 }], [Prop, { kind: 'drag', at: 'sand', v: 0 }]],
  52: [[Lane, { narrow: true, cw: 1600, who: [SA('stare', 0)], v: 1, tags: [{ text: 'Stop.', x: 0.7, y: 0.2, w: 'stopped' }] }]],
  53: [[Lane, { narrow: true, who: [SA('walkh', -300)], drag: { x0: -1700, t: 'walked', len: 1200 }, v: 3 }]],
  54: [[Lane, { who: [SA('shock', -600)], w: 'shadow', shadow: SH('shadow', 300, 1, 'arms'), v: 2 }]],
  // 10. the voice
  55: [[Lane, { narrow: true, who: [SA('hold', 0)], ripple: CALL('voice'), v: 0 }]],
  56: [[Legend, { kind: 'granny', v: 2, w: 'voice' }]],
  57: [[Prop, { kind: 'ripple', text: 'COME BACK...', v: 0 }]],
  58: [[Lane, { narrow: true, who: [SA('half', 0)], w: 'turned', ripple: { x: -800, y: -330 }, v: 1 }]],
  59: [[Legend, { kind: 'granny', v: 3, w: 'remembered', tags: [{ text: "Don't turn", x: 0.3, y: 0.16, w: 'turn' }, { text: "Don't answer", x: 0.3, y: 0.26, w: 'answer' }] }]],
  60: [[Prop, { kind: 'lip', v: 2 }], [Lane, { narrow: true, at: 'walking', who: [SA('walkh', -400)], v: 0 }]],
  // 11. the abandoned house
  61: [[Lane, { ruin: 400, who: [SA('walkh', -600)], v: 0, tags: [{ text: 'An abandoned house', x: 0.66, y: 0.16, w: 'abandoned' }] }]],
  62: [[Lane, { ruin: 200, who: [SA('listen', -300)], cw: 1600, v: 1 }]],
  63: [[Lane, { ruin: 300, who: [SA('peek', 80)], cw: 1500, v: 2 }], [Prop, { kind: 'crack', at: 'crack', v: 0 }]],
  64: [[Room, { ...RUIN, who: [ST('mutter', -200)], crack: true, shadow: { x: 300, man: true, s: 1.1 }, v: 0 }]],
  65: [[Room, { ...RUIN, who: [ST('tie', -150)], sack: { x: 250 }, crack: true, v: 1, tags: [{ text: 'It was moving', x: 0.68, y: 0.2, w: 'moving' }] }]],
  66: [[Room, { ...RUIN, who: [ST('tie', -200)], sack: { x: 220 }, shadow: { x: 150, man: true, s: 1.35, grow: 'shadow' }, v: 2 }]],
  // 12. the real ghoul
  67: [[Prop, { kind: 'eyes', w: 'shadow', v: 1, stamp: { text: 'NO GHOUL', w: 'ghoul', x: 0.5, y: 0.75 } }]],
  68: [[Legend, { kind: 'boat', v: 0, w: 'boats' }]],
  69: [[Room, { ...RUIN, who: [ST('tie', -150)], sack: { x: 250 }, shadow: { x: 100, man: true, s: 1.2 }, v: 3, tags: [{ text: 'A boat at the shore', x: 0.3, y: 0.16, w: 'shore' }] }]],
  70: [[Lane, { ruin: 650, who: [SA('scared', -200)], cw: 1600, v: 1 }]],
  71: [[Lane, { doors: [-1000, -350, 300, 950], v: 2, tags: [{ text: 'Nobody dared', x: 0.5, y: 0.16, w: 'dared' }] }]],
  72: [[Lane, { who: [SA('bite', -100)], cw: 1300, cy: -330, v: 0 }]],
  // 13. fire and shouting
  73: [[Roof, { who: [SA('walkh', -300)], v: 0 }]],
  74: [[Roof, { who: [SA('lift', 0)], v: 1, stamp: { text: 'GHOUL!', w: 'ghoul', x: 0.7, y: 0.22 } }]],
  75: [[Roof, { who: [SA('strike', -200)], v: 2 }], [Prop, { kind: 'pot', at: 'beat', v: 0 }]],
  76: [[Roof, { who: [SA('shout', -100)], doors: 'wake', v: 3 }]],
  77: [[Lane, { open: 'doors', doors: [-900, -200, 500, 1200], who: [['m1', 'run', -900], ['m2', 'run', -600], ['m3', 'run', -300]], v: 0 }]],
  78: [[Lane, { who: [BK('run', -500), ['m2', 'run', -900]], v: 1 }]],
  // 14. the escape
  79: [[Room, { ...RUIN, who: [ST('runl', 100)], sack: { x: 400 }, v: 0 }]],
  80: [[Shore, { k: 'night', who: [ST('run', -800)], v: 1 }]],
  81: [[Shore, { k: 'night', who: [BK('run', -1000), ['m2', 'run', -700]], boat: { x: 400 }, v: 2 }]],
  82: [[Shore, { k: 'night', town: false, boat: { x: 200, away: 'pulled' }, who: [BK('point', -800)], v: 0 }]],
  83: [[Room, { ...RUIN, who: [SA('tie', -150)], sack: { x: 200, open: 'opened' }, v: 1 }]],
  84: [[Prop, { kind: 'sack', w: 'inside', v: 0 }], [Room, { ...RUIN, at: 'safe', who: [SA('hug', -120), FA('cling', 110)], cw: 1500, v: 2 }]],
  // 15. morning
  85: [[Room, { kind: 'majlis', day: true, who: [['m1', 'sit', -900], ['m2', 'pour', -300], ['m3', 'sit', 450], BK('sit', 950)], cw: 2600, v: 0 }]],
  86: [[Room, { kind: 'majlis', day: true, who: [BK('tell', -200), ['m1', 'listen', 400]], cw: 1800, v: 1, stamp: { text: 'THE FACE OF A MAN', w: 'face', x: 0.66, y: 0.22 } }]],
  87: [[Room, { kind: 'majlis', day: true, who: [BK('nod', -400), ['m3', 'talk', 200]], cw: 1800, v: 2 }], [Legend, { kind: 'mother', at: 'mothers', v: 0 }]],
  88: [[Legend, { kind: 'ring', v: 1, w: 'guarded' }]],
  89: [[Lane, { k: 'dusk', hung: 0, doors: [-900, 1100], v: 3, tags: [{ text: 'A lantern, every night', x: 0.66, y: 0.18, w: 'lantern' }] }]],
  90: [[Square, { k: 'morning', who: [[2, 'cheer', -500], SA('proud', -100), [4, 'cheer', 300], ['eldest', 'cheer', 650]], v: 0, stamp: { text: 'MASTER OF THE LANE', w: 'master', x: 0.5, y: 0.2, rot: -5 } }]],
  // 16. the question
  91: [[Room, { who: [GR('talk', -200), SA('sit', 200)], cw: 1600, v: 0 }]],
  92: [[Room, { who: [GR('warn', -200), SA('listen', 200)], cw: 1400, v: 2 }]],
  93: [[Room, { who: [GR('listen', -200), SA('talk', 200)], cw: 1500, v: 1 }]],
  94: [[Room, { who: [GR('warn', -200), SA('shock', 200)], w: 'never', cw: 1500, v: 3, stamp: { text: 'SHE NEVER LEFT', w: 'left', x: 0.68, y: 0.22 } }]],
  95: [[Legend, { kind: 'diagram', v: 0, w: 'behind', tags: [{ text: 'Ahead of him', x: 0.66, y: 0.14, w: 'ahead' }, { text: 'Behind him?', x: 0.25, y: 0.14, w: 'behind' }] }]],
  96: [[Room, { who: [SA('stare', 0)], cw: 1200, cy: -320, v: 2 }]],
  // 17. what history says
  97: [[Card, { big: { text: 'FICTION', sub: 'but the lane is in Qatari lore', w: 'fiction' }, v: 0 }], [MapS, { pins: ['doha'], at: 'qatar', w: 'qatar', v: 1 }]],
  98: [[MapS, { pins: ['doha'], w: 'folklore', mw: 1500, mcx: -60, mcy: -260, v: 2, tags: [{ text: 'Barahat Al Jufairi', x: 0.62, y: 0.3, w: 'barahat' }], big: { text: 'EARLY 1900s', w: 'twentieth', y: 0.74 } }], [Lane, { k: 'dusk', at: 'alley', v: 0, tags: [{ text: 'Ghoul Alley', x: 0.5, y: 0.15, w: 'alley' }] }]],
  99: [[Lane, { k: 'dusk', who: [['m1', 'walkl', 300], ['m2', 'walkl', 650]], v: 1, tags: [{ text: 'Avoided after sunset', x: 0.4, y: 0.16, w: 'avoided' }] }]],
  100: [[Lane, { shadow: SH('ghoul', 0, 1.2), v: 3 }]],
  101: [[Legend, { kind: 'boat', v: 2, w: 'danger', tags: [{ text: 'A symbol', x: 0.3, y: 0.16, w: 'symbol' }, { text: 'Real danger: kidnapping', x: 0.5, y: 0.26, w: 'kidnapping' }] }]],
  102: [[Card, { shadow: true, v: 1, stamp: { text: 'A WARNING', w: 'warning', x: 0.35, y: 0.3 } }]],
  // 18. tales that guard the little ones
  103: [[MapS, { pins: ['kuwait', 'doha', 'dubai', 'muscat'], w: 'gulf', v: 0 }]],
  104: [[Legend, { kind: 'noon', v: 0, tags: [{ text: 'Hmarat al-Qayla', x: 0.5, y: 0.14, w: 'hmarat' }] }], [Legend, { kind: 'palms', at: 'alduwais', v: 1, tags: [{ text: 'Umm al-Duwais', x: 0.5, y: 0.14, w: 'alduwais' }] }], [Legend, { kind: 'sea', at: 'darya', v: 2, tags: [{ text: 'Bu Darya', x: 0.5, y: 0.14, w: 'darya' }] }]],
  105: [[Card, { v: 2, tags: [{ text: 'A dangerous place', x: 0.5, y: 0.35, w: 'place' }, { text: 'Or a dangerous hour', x: 0.5, y: 0.5, w: 'hour' }] }]],
  106: [[Shore, { k: 'night', town: false, dhows: 2, v: 1 }], [Legend, { kind: 'noon', at: 'noon', v: 2 }], [Lane, { narrow: true, at: 'lane', v: 3 }]],
  107: [[Legend, { kind: 'granny', v: 1, w: 'fear' }]],
  108: [[Legend, { kind: 'ring', v: 2, w: 'wall' }]],
  // 19. today
  109: [[Modern, { kind: 'skyline', v: 0, big: { text: 'YEARS LATER', w: 'years' } }]],
  110: [[Modern, { kind: 'skyline', cx: 400, v: 2, tags: [{ text: 'Towers rose', x: 0.5, y: 0.14, w: 'towers' }] }]],
  111: [[Modern, { who: [OS('walk', -800), GS('walk', -550)], v: 1, name: { name: 'SAAD', sub: 'an old man now', w: 'old' } }]],
  112: [[Modern, { who: [OS('idle', -450), GS('peek', -120)], cw: 1800, v: 0 }]],
  113: [[Modern, { who: [OS('stare', -450), GS('peek', -120)], ripple: { at: 'voice', text: 'SAAD...' }, cw: 1800, v: 2 }]],
  114: [[Modern, { who: [OS('walk', -500), GS('walk', -260)], v: 3, tags: [{ text: "He didn't turn", x: 0.66, y: 0.18, w: 'turn' }] }]],
  // 20. ending
  115: [[Modern, { who: [GS('talk', 500), OS('listen', 800)], cx: 650, cw: 1500, v: 0 }]],
  116: [[Modern, { who: [GS('listen', 500), OS('shrug', 800)], cx: 650, cw: 1500, v: 1 }]],
  117: [[Room, { ...RUIN, who: [ST('tie', -150)], shadow: { x: 150, man: true, s: 1.2 }, v: 0 }], [Prop, { kind: 'ripple', at: 'voice', v: 1 }]],
  118: [[Card, { q: true, v: 0, tags: [{ text: 'A tale?', x: 0.2, y: 0.25, w: 'tale' }, { text: 'A man?', x: 0.8, y: 0.25, w: 'man' }, { text: 'Something else?', x: 0.5, y: 0.8, w: 'something' }] }]],
  119: [[Card, { ripple: true, v: 1, big: { text: 'WOULD YOU TURN?', sub: 'tell us in the comments', w: 'comments' } }]],
  120: [[Lane, { narrow: true, ripple: CALL('calls', 0, -330, '...'), v: 2, stamp: { text: "DON'T ANSWER", w: 'answer', x: 0.5, y: 0.22, rot: -4 } }]],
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
  <AbsoluteFill style={{ background: '#140E1C' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
