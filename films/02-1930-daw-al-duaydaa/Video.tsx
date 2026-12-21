// Daw al-Du'ayd'a: the film. One or two shots per narrated sentence (part n); a second shot starts at its cue word
// or half way through the sentence. Shot templates are in shots.tsx, the cast and sets in dukit.tsx (+ darakit for the map).
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, PARTS, Shot } from '../engine/time';
import { Captions } from '../engine/text';
import { Camp, Card, Desert, Legend, MapS, Modern, O, Prop, SabkhaS, Title, tw } from './shots';

type T = (o: O) => Shot;
type B = [T, Omit<O, 'n'>];
const BA = (a: string, x = 200, y?: number) => ['bader', a, x, y];
const MU = (a: string, x = -200, y?: number) => ['mubarak', a, x, y];
const GP = (a: string, x = -350, y?: number) => ['grandpa', a, x, y];
const FIRE = [GP('talk', -420), BA('listen', 220), MU('idle', 420), ['k3', 'listen', 40], ['k4', 'listen', 600]];
const RULE = (k: number) => [{ text: "Lost? Don't walk", x: 0.28, y: 0.14 }, { text: 'Does it stay or move?', x: 0.28, y: 0.24 }, { text: 'The fire that walks is not ours', x: 0.3, y: 0.34 }].slice(0, k);
const FAR = { x: 700, y: -120, s: 0.5 };
// beats[n] = the shots of sentence n. A second shot may carry `at: 'word'` (else it starts half way).
const beats: Record<number, B[]> = {
  // 1. hook
  1: [[Desert, { ember: { x: 500, y: -100, s: 0.7 }, v: 0 }], [Prop, { kind: 'eyes', at: 'nobody', v: 2 }]],
  2: [[Prop, { kind: 'ember', v: 0, stamp: { text: 'BREATHING', w: 'blowing', y: 0.22, x: 0.7 } }]],
  3: [[Desert, { who: [MU('walk', -700)], ember: { x: 300, y: -80, s: 0.7, slide: 'away', dx: 250 }, cw: 2200, v: 1, tags: [{ text: '1 step', x: 0.7, y: 0.2, w: 'step' }] }]],
  4: [[Desert, { who: [MU('walk', -400)], ember: { x: 550, y: -80, s: 0.7, slide: 'away', dx: 500 }, cw: 2200, v: 3, tags: [{ text: '2 steps', x: 0.7, y: 0.2, w: 'two' }] }]],
  5: [[Camp, { who: [GP('warn', -300), BA('listen', 150)], v: 0, stamp: { text: "DON'T FOLLOW IT", w: 'follow', y: 0.2, x: 0.66 } }]],
  6: [[Title, {}], [Desert, { who: [MU('walk', -300)], ember: { x: 600, y: -80, s: 0.6, drift: 2 }, at: 'night', v: 2 }]],
  // 2. what is the Du'ayd'a
  7: [[MapS, { pins: ['kuwait'], tags: [{ text: 'Kuwait', x: 0.35, y: 0.25, w: 'kuwait' }, { text: 'Bedouin lands of the Gulf', x: 0.6, y: 0.55, w: 'gulf' }] }]],
  8: [[Legend, { kind: 'ember', v: 0, w: 'embers' }]],
  9: [[Prop, { kind: 'nosmoke', v: 1, big: { text: "DAW AL-DU'AYD'A", sub: 'the fire of the Du\'ayd\'a', w: 'daw', y: 0.62 } }]],
  10: [[Legend, { kind: 'ember', v: 2, w: 'near', tags: [{ text: 'You come near: it moves away', x: 0.5, y: 0.18, w: 'away' }, { text: 'You stop: it stops', x: 0.5, y: 0.28, w: 'stop' }] }]],
  11: [[Legend, { kind: 'mother', v: 3 }]],
  12: [[Legend, { kind: 'whisper', v: 1 }]],
  // 3. the desert in spring
  13: [[Camp, { k: 'day', camels: 3, camx: 300, tent: -900, fire: false, v: 0, big: { text: '70 YEARS', sub: 'ago', w: 'seventy' }, tags: [{ text: 'Spring in the desert', x: 0.62, y: 0.3, w: 'spring' }] }]],
  14: [[Camp, { k: 'day', tent: -200, fire: false, camels: 2, camx: 900, who: [['m1', 'pull', -900], ['m2', 'pull', 500]], v: 1, tags: [{ text: 'The black goat-hair tent', x: 0.4, y: 0.25, w: 'tent' }] }]],
  15: [[Camp, { k: 'day', camels: 4, camx: 0, tent: -1100, fire: false, v: 2 }], [Prop, { kind: 'coffee', at: 'coffee', v: 0 }]],
  16: [[Camp, { who: [GP('pour', -300)], v: 3, name: { name: 'ABU NASSER', sub: 'the grandfather', w: 'grandfather' } }], [Prop, { kind: 'stars', at: 'stars', v: 1 }]],
  17: [[Camp, { k: 'day', fire: false, tent: -1100, camels: 2, camx: 900, who: [MU('walk', -300), BA('walk', -600)], v: 0, name: { name: 'BADER', sub: 'ten years old', w: 'ten' } }]],
  18: [[Camp, { k: 'day', fire: false, tent: -1100, camels: 2, camx: 900, who: [MU('laugh', 0), BA('stare', -350)], cx: -100, cw: 1600, v: 1, name: { name: 'MUBARAK', sub: 'seventeen, afraid of nothing', w: 'seventeen' } }]],
  // 4. the grandfather's rule
  19: [[Camp, { who: FIRE, v: 0 }], [Prop, { kind: 'coffee', at: 'poured', v: 2 }]],
  20: [[Camp, { who: [GP('warn', -400), BA('listen', 220), MU('idle', 430)], cx: -150, cw: 1700, v: 1 }]],
  21: [[Camp, { who: [GP('warn', -400), BA('listen', 220), MU('idle', 430)], cx: -150, cw: 1700, v: 2, tags: RULE(1).map((t, i) => ({ ...t, w: i === 0 ? 'lost' : undefined })) }]],
  22: [[Camp, { who: [GP('warn', -400), BA('listen', 220), MU('idle', 430)], cx: -150, cw: 1700, v: 3, ember: FAR, tags: [RULE(2)[0], { ...RULE(2)[1], w: 'stay' }] }]],
  23: [[Camp, { who: [GP('warn', -400), BA('scared', 220), MU('idle', 430)], cx: -150, cw: 1700, v: 0, tags: [RULE(3)[0], RULE(3)[1], { ...RULE(3)[2], w: 'walks' }] }]],
  24: [[Camp, { who: [GP('stare', -400), BA('listen', 220), MU('laugh', 430)], cx: 0, cw: 1500, v: 1 }]],
  // 5. Mubarak doesn't believe
  25: [[Camp, { who: [MU('mock', 100), BA('laugh', -250)], cx: 0, cw: 1500, v: 2, stamp: { text: 'A LIE?', w: 'lie', y: 0.22 } }]],
  26: [[Camp, { who: [MU('mock', 100), BA('laugh', -250)], cx: 0, cw: 1400, v: 3, ember: FAR }]],
  27: [[Camp, { who: [BA('laugh', 100), MU('laugh', 350)], v: 0 }], [Camp, { who: [GP('lie', -350, 30), BA('awake', -150, 30)], fire: { x: 500 }, at: 'night', cx: -250, cw: 1500, v: 1 }]],
  28: [[Camp, { who: [GP('stare', -400), MU('laugh', 300)], cx: -100, cw: 1500, v: 2 }]],
  29: [[Camp, { who: [GP('pray', -100)], ember: { ...FAR, o: 0.3 }, cx: 200, cw: 1700, v: 3 }]],
  30: [[Camp, { who: [GP('lie', -300, 30), BA('awake', -100, 30)], fire: false, lamp: -500, lampOff: 'put', lit: 0.2, cx: -300, cw: 1500, v: 0 }]],
  // 6. the missing camel
  31: [[Camp, { camels: 4, camx: 0, missing: 1450, who: [['m1', 'look', -300], GP('talk', -600)], cx: 400, v: 1, tags: [{ text: 'One missing', x: 0.75, y: 0.25, w: 'missing' }] }]],
  32: [[Camp, { k: 'day', fire: false, tent: -1100, shaqha: 300, who: [MU('tender', 0)], cx: 150, cw: 1300, v: 2, name: { name: 'AL-SHAQHA', sub: 'a young camel', w: 'alshaqha' } }]],
  33: [[Camp, { who: [GP('warn', -400), MU('listen', 250)], cx: -100, cw: 1600, v: 3, stamp: { text: 'AT DAWN', w: 'dawn', y: 0.22 } }]],
  34: [[Camp, { who: [MU('awake', -200, 30)], camels: 1, camx: 600, cx: 100, cw: 1600, v: 0 }]],
  35: [[Camp, { who: [MU('creep', -500)], lit: 0.2, cx: -300, cw: 1600, v: 1, big: { text: 'MIDNIGHT', w: 'midnight', y: 0.1 } }]],
  36: [[Prop, { kind: 'eyes', v: 1 }]],
  // 7. Bader follows him
  37: [[Camp, { who: [MU('talk', 200), BA('scared', -100)], lit: 0.2, cx: 0, cw: 1300, v: 2 }]],
  38: [[Desert, { who: [MU('walk', 0), BA('creep', -500)], campfar: -900, v: 1 }]],
  39: [[Desert, { who: [MU('walk', 200, 30), BA('walk', -200, 30)], campfar: -1100, ps: 0.6, cw: 2800, v: 0, prints: { x0: -1400, y: 120, n: 8, t: 1 } }]],
  40: [[Desert, { campfar: 0, cw: 2400, cy: -300, v: 3 }]],
  41: [[Desert, { crest: { x: 0, y: -160 }, who: [MU('look', 0, -160), BA('idle', -400, -60)], campfar: -1200, v: 2 }]],
  42: [[Desert, { crest: { x: 0, y: -160 }, who: [MU('point', 0, -160), BA('scared', -400, -60)], ember: { x: 900, y: -80, s: 0.6, appear: 'fire' }, v: 0 }]],
  // 8. the fire
  43: [[Desert, { ember: { x: 200, y: -80, s: 1 }, cw: 1800, cy: -350, v: 1 }]],
  44: [[Desert, { crest: { x: 0, y: -160 }, who: [MU('talk', 0, -160), BA('stare', -400, -60)], ember: { x: 1000, y: -80, s: 0.6 }, v: 2 }]],
  45: [[Prop, { kind: 'nosmoke', v: 0, tags: [{ text: 'No smoke', x: 0.5, y: 0.2, w: 'smoke' }] }]],
  46: [[Prop, { kind: 'nosmoke', v: 3, tags: [{ text: 'No man', x: 0.3, y: 0.2, w: 'man' }, { text: 'No tent', x: 0.5, y: 0.3, w: 'tent' }, { text: 'No sound', x: 0.7, y: 0.2, w: 'sound' }] }]],
  47: [[Prop, { kind: 'ember', v: 1, stamp: { text: 'BREATHING', w: 'breathing', y: 0.22, x: 0.7 } }]],
  48: [[Desert, { crest: { x: 0, y: -160 }, who: [MU('walk', 300, -100), BA('scared', -400, -60)], ember: { x: 1000, y: -80, s: 0.6 }, v: 3 }]],
  // 9. it moves away
  49: [[Desert, { who: [MU('walk', -600)], ember: { x: 500, y: -80, s: 0.8 }, cw: 2200, v: 0 }]],
  50: [[Prop, { kind: 'steps', v: 1, count: 100, csub: 'steps', cwd: 'hundred' }], [Desert, { who: [MU('walk', -200)], ember: { x: 700, y: -80, s: 0.8, drift: 3 }, at: 'still', cw: 2200, v: 2 }]],
  51: [[Desert, { who: [MU('run', -500)], ember: { x: 400, y: -80, s: 0.8, slide: 'slide', dx: 700, sd: 50 }, cw: 2400, v: 1 }]],
  52: [[Desert, { who: [MU('stare', -300)], ember: { x: 600, y: -80, s: 0.8 }, cw: 2000, v: 3, tags: [{ text: 'He stops', x: 0.3, y: 0.2, w: 'stopped' }, { text: 'It stops', x: 0.7, y: 0.2, w: 'fire' }] }]],
  53: [[Desert, { same: true, who: [MU('look', 0)], cw: 2400, v: 0 }]],
  54: [[Desert, { who: [MU('stare', -400)], ember: { x: 800, y: -80, s: 0.8, back: 'closer', dx2: 350 }, cw: 2000, v: 2 }]],
  // 10. Bader goes back
  55: [[Desert, { crest: { x: -600, y: -160 }, who: [BA('shiver', -600, -160)], ember: { x: 900, y: -100, s: 0.4, drift: 1 }, cx: -200, v: 1 }]],
  56: [[Desert, { who: [MU('walk', 200, 0)], ps: 0.45, ember: { x: 1000, y: -100, s: 0.45, drift: 1.5 }, cw: 2800, v: 0 }]],
  57: [[Desert, { crest: { x: 0, y: -160 }, who: [BA('call', 0, -160)], v: 2, stamp: { text: 'MUBARAK!', w: 'called', y: 0.22 } }]],
  58: [[Desert, { crest: { x: 0, y: -160 }, who: [BA('scared', 0, -160)], cw: 1500, cy: -500, v: 3, tags: [{ text: 'The fire that walks is not ours', x: 0.5, y: 0.18, w: 'walks' }] }]],
  59: [[Desert, { who: [BA('runl', 600)], campfar: -800, v: 1 }]],
  60: [[Desert, { who: [BA('fall', 300)], campfar: -800, v: 0 }], [Camp, { who: [BA('shout', 200), GP('awake', -450, 30)], lit: 0.4, at: 'arrived', cx: -100, cw: 1600, v: 2 }]],
  // 11. the grandfather
  61: [[Camp, { who: [GP('stare', -300), BA('scared', 150)], cx: -100, cw: 1500, v: 1 }]],
  62: [[Camp, { who: [GP('warn', -400), ['m1', 'listen', 0], ['m2', 'listen', 300], BA('scared', 600)], v: 2, stamp: { text: 'NOBODY SPLITS UP', w: 'splits', y: 0.2 } }]],
  63: [[Camp, { fire: { x: -100, big: 'throw' }, who: [['m1', 'pour', -500], ['m2', 'pour', 300]], v: 0 }]],
  64: [[Prop, { kind: 'pot', v: 1, stamp: { text: 'DONG', w: 'strike', y: 0.2 } }], [Camp, { fire: { x: -100, big: 1 }, who: [GP('strike', -600)], at: 'blow', v: 3 }]],
  65: [[Camp, { fire: { x: -100, big: 1 }, who: [GP('warn', -500), BA('listen', 300)], cx: -100, cw: 1600, v: 2 }]],
  66: [[Desert, { crest: { x: 0, y: -160 }, who: [BA('hold', 0, -160)], campfar: -500, bigcamp: true, cw: 1800, v: 0 }], [Prop, { kind: 'lamp', at: 'shaking', v: 1 }]],
  // 12. Mubarak alone
  67: [[Desert, { who: [MU('walk', -300)], ember: { x: 600, y: -80, s: 0.8, drift: 2 }, cw: 2200, v: 1, big: { text: '1 HOUR', w: 'hour', y: 0.1 } }]],
  68: [[SabkhaS, { who: [MU('walk', -900)], cx: -500, v: 0 }]],
  69: [[SabkhaS, { who: [MU('look', -500)], ember: { x: 600, y: -60, s: 0.6 }, cw: 2600, v: 2, tags: [{ text: 'Salt', x: 0.3, y: 0.25, w: 'salt' }] }]],
  70: [[SabkhaS, { who: [MU('stare', -300)], ember: { x: 600, y: -60, s: 0.6 }, cw: 2000, v: 3, tags: [{ text: 'Silence', x: 0.5, y: 0.2, w: 'nothing' }] }]],
  71: [[Prop, { kind: 'mud', v: 0 }]],
  72: [[SabkhaS, { who: [MU('scared', -300)], ember: { x: 700, y: -60, s: 0.6 }, v: 1, big: { text: 'THE SABKHA', sub: 'a salt flat', w: 'sabkha', y: 0.1 } }]],
  // 13. the sabkha
  73: [[SabkhaS, { k: 'dawn', cw: 2800, v: 2, tags: [{ text: 'Dry white crust', x: 0.5, y: 0.25, w: 'white' }] }]],
  74: [[SabkhaS, { k: 'dawn', cut: 'soft', cw: 2400, v: 0, tags: [{ text: 'Soft mud', x: 0.7, y: 0.75, w: 'mud' }] }]],
  75: [[Camp, { who: [GP('warn', -300), ['m1', 'listen', 100]], camels: 2, camx: 600, v: 1 }]],
  76: [[SabkhaS, { who: [MU('stare', -600)], ember: { x: 300, y: -60, s: 0.8 }, cx: -150, cw: 2000, v: 3 }]],
  77: [[Prop, { kind: 'ember', v: 2, stamp: { text: 'JUST ONE STEP', w: 'step', y: 0.22, x: 0.62 } }]],
  78: [[Prop, { kind: 'crust', w: 'cracked', v: 0 }]],
  // 14. the sound
  79: [[SabkhaS, { who: [MU('stare', -300)], ember: { x: 500, y: -60, s: 0.8 }, cx: -100, cw: 1700, v: 1 }]],
  80: [[Prop, { kind: 'pot', v: 0, stamp: { text: 'DONG DONG DONG', w: 'dong', y: 0.2 } }]],
  81: [[SabkhaS, { who: [MU('look', 200)], campfar: -900, cx: -400, cw: 2400, v: 2, tags: [{ text: 'A steady light', x: 0.25, y: 0.3, w: 'steady' }] }]],
  82: [[SabkhaS, { who: [MU('stare', 0)], ember: { x: 800, y: -60, s: 0.8 }, campfar: -1000, cw: 2800, v: 0, tags: [{ text: 'It waits', x: 0.78, y: 0.3, w: 'waiting' }, { text: 'It stays', x: 0.22, y: 0.3, w: 'far' }] }]],
  83: [[SabkhaS, { who: [MU('listen', 0)], ember: { x: 800, y: -60, s: 0.8 }, campfar: -1000, cw: 2000, v: 3, tags: [{ text: 'The fire that stays is people', x: 0.5, y: 0.18, w: 'stays' }] }]],
  84: [[SabkhaS, { who: [MU('walkl', 300)], ember: { x: 800, y: -60, s: 0.8 }, campfar: -1000, cw: 2400, v: 1 }]],
  // 15. the way back
  85: [[Desert, { who: [MU('walkl', 300)], ember: { x: 1100, y: -100, s: 0.6 }, campfar: -900, v: 0 }]],
  86: [[Desert, { who: [MU('scared', 0)], ember: { x: 900, y: -100, s: 0.7, back: 'come', dx2: 200 }, cw: 1700, v: 2, stamp: { text: 'MUBARAK, COME', w: 'come', y: 0.22, x: 0.7 } }]],
  87: [[Desert, { who: [MU('walkl', 400)], campfar: -700, cw: 2000, v: 3 }]],
  88: [[Desert, { campfar: -300, bigcamp: true, lampfar: true, cw: 1500, cy: -350, v: 0 }]],
  89: [[Prop, { kind: 'pot', v: 2, stamp: { text: 'DONG DONG DONG', w: 'dong', y: 0.2 } }], [Camp, { fire: { x: -100, big: 1 }, who: [GP('strike', -600)], at: 'heart', v: 1 }]],
  90: [[Desert, { k: 'dawn', crest: { x: 0, y: -160 }, who: [BA('hold', 300, -150), MU('tired', -500, 0)], v: 2 }]],
  // 16. dawn
  91: [[Desert, { k: 'dawn', crest: { x: 0, y: -160 }, who: [MU('hug', -60, -160), BA('hug', 160, -160)], cw: 1500, cy: -500, v: 0 }]],
  92: [[Camp, { k: 'dawn', fire: { x: 600 }, who: [GP('pray', -200), MU('tired', 100)], cx: -50, cw: 1400, v: 1 }]],
  93: [[Desert, { k: 'dawn', who: [['m1', 'walk', -700], ['m2', 'walk', -400], GP('walk', -1000)], v: 3 }]],
  94: [[Prop, { kind: 'prints', v: 0 }]],
  95: [[Prop, { kind: 'noash', v: 1, tags: [{ text: 'No ashes', x: 0.3, y: 0.2, w: 'ashes' }, { text: 'No firewood', x: 0.7, y: 0.2, w: 'firewood' }] }]],
  96: [[SabkhaS, { k: 'dawn', camel: true, camelx: 300, who: [['m1', 'shock', -500], GP('stare', -800)], v: 2, stamp: { text: 'ALIVE', w: 'alive', y: 0.22 } }]],
  // 17. Al-Shaqha
  97: [[SabkhaS, { k: 'dawn', camel: true, camelx: -200, out: 'pulled', ropes: true, who: [['m1', 'pull', 750], ['m2', 'pull', 950], MU('pull', 1150)], cx: 400, cw: 2400, v: 0 }]],
  98: [[SabkhaS, { k: 'dawn', who: [GP('warn', -200), MU('listen', 200)], cx: 0, cw: 1500, v: 1 }]],
  99: [[SabkhaS, { k: 'dawn', who: [['m1', 'shrug', -100], GP('stare', 300)], cx: 100, cw: 1500, v: 2 }]],
  100: [[SabkhaS, { k: 'dawn', who: [GP('stare', -500)], cx: 0, cw: 2400, v: 3 }]],
  101: [[Camp, { k: 'day', fire: false, tent: -900, shaqha: 600, who: [MU('stare', 100)], cx: 200, cw: 1600, v: 0 }]],
  102: [[Camp, { who: [MU('tell', -420), BA('listen', 200), ['k3', 'scared', 0], ['k4', 'listen', 450]], v: 1, tags: [{ text: 'The fire that walks is not ours', x: 0.5, y: 0.18, w: 'rule' }] }]],
  // 18. why it is told
  103: [[Prop, { kind: 'books', v: 0, w: 'researchers' }]],
  104: [[Legend, { kind: 'lost', v: 1 }]],
  105: [[Legend, { kind: 'near', v: 2, tags: [{ text: 'Looks near', x: 0.55, y: 0.2, w: 'nearer' }] }]],
  106: [[Legend, { kind: 'embers', v: 0, tags: [{ text: 'Old embers', x: 0.5, y: 0.2, w: 'embers' }] }], [Legend, { kind: 'star', at: 'star', v: 1, tags: [{ text: 'A low star', x: 0.5, y: 0.2, w: 'star' }] }]],
  107: [[Camp, { who: [GP('talk', -300), MU('listen', 100), BA('listen', 350)], ember: FAR, v: 3 }]],
  108: [[Card, { q: true, ember: { x: 600, y: 100 }, v: 1, tags: [{ text: 'Does it stay, or does it walk?', x: 0.5, y: 0.14, w: 'stay' }] }]],
  // 19. seventy years later
  109: [[Modern, { who: [['oldbader', 'idle', -300], ['grandson', 'laugh', 300], ['granddaughter', 'laugh', 520]], v: 0, name: { name: 'BADER', sub: 'seventy years later', w: 'seventy' } }]],
  110: [[Prop, { kind: 'phone', dead: true, w: 'dead', v: 1 }]],
  111: [[Desert, { crest: { x: 0, y: -160 }, who: [['grandson', 'point', 0, -160]], ember: { x: 900, y: -80, s: 0.6 }, cw: 1600, cy: -480, v: 2 }]],
  112: [[Modern, { who: [['oldbader', 'stare', -200]], ember: { x: 700, y: -110, s: 0.6 }, cx: 100, cw: 1800, v: 3 }], [Prop, { kind: 'ember', at: 'dimming', v: 0 }]],
  113: [[Modern, { who: [['oldbader', 'tender', -200], ['grandson', 'listen', 150]], cx: 0, cw: 1400, v: 1, stamp: { text: 'NOT TONIGHT', w: 'walking', y: 0.22 } }]],
  114: [[Modern, { fire: { big: 'lit' }, who: [['oldbader', 'sit', -400], ['grandson', 'sit', 300], ['granddaughter', 'sit', 520]], v: 2 }]],
  // 20. the end
  115: [[Modern, { k: 'dawn', fire: false, cw: 2600, v: 0 }]],
  116: [[Modern, { k: 'dawn', fire: false, who: [['grandson', 'talk', 150], ['oldbader', 'listen', -200]], cx: 0, cw: 1400, v: 1 }]],
  117: [[Modern, { k: 'dawn', fire: false, who: [['oldbader', 'talk', -200], ['grandson', 'listen', 150]], cx: 0, cw: 1400, v: 2 }]],
  118: [[Modern, { k: 'dawn', fire: false, who: [['oldbader', 'tell', -200], ['grandson', 'listen', 150], ['granddaughter', 'listen', 400]], cx: 0, cw: 1600, v: 3, tags: [{ text: 'The fire that stays is people', x: 0.5, y: 0.14, w: 'stays' }, { text: 'The fire that walks is not ours', x: 0.5, y: 0.24, w: 'walks' }] }]],
  119: [[Card, { q: true, ember: { x: 650, y: 100 }, v: 1 }]],
  120: [[Desert, { ember: { x: 700, y: -100, s: 0.5, drift: 2 }, cw: 2600, v: 3 }], [Card, { bg: '#08060C', at: 'follow', v: 0 }]],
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
  <AbsoluteFill style={{ background: '#140E1C' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={`shot${i}`}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
