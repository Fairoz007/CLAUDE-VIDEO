// The approved cast (last-heartbeat/designs/APPROVED.md) as actors. Takes the same pose numbers as the engine's Puppet
// (EMO, G, kfPose, run, talk ...), so shots are written the same way. who = 'sheikh' | 'layan' | 'salim' | 'maysa' | 'noura' | townsperson number.
import React, { useId } from 'react';
import { P, clamp, lerp, noise, rnd } from '../engine/core';
import { REST } from '../engine/Puppet';
// @ts-ignore plain drawing code
import * as D from './lhdesign';
type V = [number, number];
type Hold = 'horn' | 'staff' | 'shield' | 'orb';
export type FigProps = { who: string | number; pose?: P; x?: number; y?: number; s?: number; frame?: number; handL?: string; handR?: string; hold?: Hold; hornAng?: number; rim?: string; shadow?: boolean };
const DEG = 180 / Math.PI;
/** elbow: outward and a little down; where the side is ambiguous the arm foreshortens instead of flipping */
const elbow = (S: V, H: V, sd: number, L1: number, L2: number): V => {
  const dx = H[0] - S[0], dy = H[1] - S[1], d = Math.max(1, Math.hypot(dx, dy)), k = Math.min(d, L1 + L2 - 1), a = clamp((L1 * L1 + k * k - L2 * L2) / (2 * L1 * k), -1, 1), h = L1 * Math.sqrt(1 - a * a), n: V = [-dy / d, dx / d];
  const sg = clamp((n[0] * sd + n[1] * 0.45) * 3, -1, 1), m = L1 * a * (d / k); return [S[0] + (dx / d) * m + n[0] * h * sg, S[1] + (dy / d) * m + n[1] * h * sg];
};
const reach = (S: V, H: V, L: number): V => { const dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy); return d <= L ? H : [S[0] + (dx / d) * L, S[1] + (dy / d) * L]; };
type Arm = { S: V; L1: number; L2: number; w: V3; c: string; skin: string; hs: number; cuff?: string; bare?: V3 }; type V3 = [number, number, number];
const armSvg = (A: Arm, H0: V, sd: number, kind: string, hold = '', holdFirst = false, rot?: number) => {
  const H = reach(A.S, H0, A.L1 + A.L2 - 2), E = elbow(A.S, H, sd, A.L1, A.L2), an = Math.atan2(H[1] - E[1], H[0] - E[0]) * DEG, l = Math.hypot(H[0] - E[0], H[1] - E[1]) || 1, u: V = [(H[0] - E[0]) / l, (H[1] - E[1]) / l];
  const k = kind === 'fist' ? 'grip' : kind === 'open' || kind === 'point' ? 'open' : 'rest', ang = rot ?? (k === 'rest' ? an - 90 : an + 90), off = k === 'grip' ? 6 : 2, hd = D.T(H[0] + u[0] * off, H[1] + u[1] * off, [A.hs * (sd < 0 ? -1 : 1), A.hs], D.hand(k, A.skin), ang);
  let s = '';
  if (A.bare) { s += D.limb(A.S, E, H, ...A.bare, A.skin, 0); const q: V = [E[0] + (H[0] - E[0]) * 0.36, E[1] + (H[1] - E[1]) * 0.36]; s += D.limb(A.S, E, q, ...A.w, A.c); }
  else { const W: V = [H[0] - u[0] * 6, H[1] - u[1] * 6]; s += D.limb(A.S, E, W, ...A.w, A.c); if (A.cuff) s += D.line(`M${W[0] - u[1] * A.w[2]},${W[1] + u[0] * A.w[2]} L${W[0] + u[1] * A.w[2]},${W[1] - u[0] * A.w[2]}`, A.cuff, 4); }
  const hp = hold ? D.T(H[0], H[1], 1, hold) : ''; return holdFirst ? hp + s + hd : s + hp + hd;
};
export const TOWN = [{ y: '#d8c39a', b: '#2f8c86', sk: '#b07850', st: '#a83a2c' }, { y: '#2f7f86', b: '#6b3a58', sk: '#b57c54', hc: '#24130e' }, { y: '#c9d3cf', b: '#c5762e', sk: '#8e5b3c', st: '#3e62a8', beard: true }, { y: '#a83e4e', b: '#3a4a7a', sk: '#a06a46', hc: '#24130e' }, { y: '#e3c9b0', b: '#7c3b5a', sk: '#a06844', st: '#2f7f86' }, { y: '#5a6ab0', b: '#7a4a2c', sk: '#c08a60', hc: '#24130e' },
  // 6 rope seller, 8 worried man, 10 hatter, 12 carter, 14 the old man (white beard), 16 carpet seller; odd = women
  { y: '#8a7a4a', b: '#5a3a28', sk: '#a56c46', st: '#3a6a5a', beard: true }, { y: '#c98a4a', b: '#4a5a3a', sk: '#a87048', hc: '#24130e' }, { y: '#7a9a6a', b: '#e6dcc0', sk: '#b07a50', st: '#8a4a2a' }, { y: '#6a4a86', b: '#a87a3a', sk: '#8e5b3c', hc: '#24130e' }, { y: '#8a4a5e', b: '#2f4a86', sk: '#b88058', st: '#e0b050' }, { y: '#3a7a5a', b: '#7a2f3a', sk: '#b57c54', hc: '#24130e' },
  { y: '#b0683a', b: '#ece2cc', sk: '#8e5b3c', st: '#4a3a5a' }, { y: '#e0b0a0', b: '#3a4a5a', sk: '#a06a46', hc: '#24130e' }, { y: '#efe6d2', b: '#6a8a9a', sk: '#a87048', st: '#7a5a3a', hc: '#e4ded4', beard: true }, { y: '#4a6a7a', b: '#8a3a2a', sk: '#c08a60', hc: '#24130e' }, { y: '#6a3a5a', b: '#c9923a', sk: '#a06844', st: '#2f7f86', beard: true },
  // even 18 to 28: the palace guards in red coats
  { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#a06844', st: '#2a3a7a' }, { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#8e5b3c', st: '#2a3a7a', beard: true }, { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#b88058', st: '#2a3a7a' }, { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#a87048', st: '#2a3a7a', hc: '#24130e' }, { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#8e5b3c', st: '#2a3a7a' }, { y: '#3a6a8a', b: '#7a3a5a', sk: '#a87048', hc: '#24130e' }, { y: '#c4553a', b: '#f0dcb4', sk: '#b07850', st: '#2a3a7a', beard: true },
  // 29 Reem (blue), 30 Rami (red): the twins
  { y: '#f0b030', b: '#2f62c0', sk: '#b57c54', hc: '#24130e' }, { y: '#d8302c', b: '#f0dcb4', sk: '#b57c54', st: '#f0b030' },
  // 31 village woman, 32 Tariq the scout
  { y: '#5a9a8a', b: '#a8483a', sk: '#a06844', hc: '#24130e' }, { y: '#3f7d5c', b: '#e8c05a', sk: '#8a5a38', st: '#f0e2c0' }];

export const Fig: React.FC<FigProps> = ({ who, pose = {}, x = 0, y = 0, s = 1, frame: f = 0, handL = 'relaxed', handR = 'relaxed', hold, hornAng, shadow = true }) => {
  const id = 'q' + useId().replace(/[^a-zA-Z0-9]/g, ''), p: P = { ...REST, ...pose }, seed = typeof who === 'number' ? 70 + who : ({ sheikh: 4, layan: 13, salim: 31, maysa: 22, noura: 41, boy: 51, girl: 57, saif: 63 } as any)[who], kid = who === 'layan' || who === 'boy' || who === 'girl' || who === 'saif';
  const t = f / 30, br = Math.sin(t * 1.9 + seed), sway = noise(t * 0.45, seed) * 1.1, trem = p.tremble ? noise(f * 0.9, seed + 5) * 4 * p.tremble : 0;
  let bl = p.blink; if (bl < 0) { const per = 70 + Math.floor(rnd(seed * 3.1) * 70), h = (f + Math.floor(rnd(seed) * per)) % per; bl = h < 2 ? h / 2 : h < 3 ? 1 : h < 5 ? 1 - (h - 3) / 2 : 0; }
  const base = Math.max(0, p.lids - 0.14), lids = clamp(base + bl * (1 - base)), tk = clamp(p.talk), tf = Math.floor(f / 2) * 2;
  const mouth = clamp(Math.max(p.open, tk > 0.01 ? clamp(0.1 + 0.8 * Math.abs(Math.sin(tf * 0.44 + seed)) * (0.5 + 0.5 * Math.abs(Math.sin(tf * 0.15 + seed * 2)))) * tk : 0));
  const Q = { lids, ex: clamp(p.eyeX + p.turn * 0.4, -1, 1), ey: clamp(p.eyeY, -1, 1), open: mouth, round: tk > 0.01 ? clamp(Math.sin(tf * 0.21 + seed)) : p.round, smile: p.smile, bi: -p.browIn * 0.45, bu: p.browUp * 0.45, tear: p.tear, turn: p.turn };
  const head = p.headTilt + sway * 0.7 + tk * Math.sin(f * 0.22 + seed) * 2.4 + p.lean * 0.3, K = kid ? 1.05 : 1.57, KX = kid ? 1.12 : 1.66, sc = kid ? 0.82 : 0.637;
  const at = (hx: number, hy: number): V => [hx * KX + trem, (hy + (kid ? 44 : 0)) * K - br * 1.4], L = at(p.lhx, p.lhy), R = at(p.rhx, p.rhy);
  if (who === 'boy') D.kidCol('#c9b27a', '#a83a4a', '#a56d46', 1); else if (who === 'saif') D.kidCol('#e4edf2', '#4a86a8', '#a87850', 3); else if (who === 'girl') D.kidCol('#7a56a8', '#e0a030', '#c08a60', 2); else D.kidCol();
  D.begin(id, lids, clamp(p.eyeX + p.turn * 0.5, -1, 1), tk * mouth);
  let g = '', legs = '', lean = p.lean * 0.55 + sway * 0.35, drop = 0, kneel = 0;
  /** arms in front of the head only when the hand is up there */
  const split = (a: string, H: V, top: number) => (H[1] < top ? { front: a, back: '' } : { front: '', back: a });
  if (who === 'sheikh') {
    const mk = (sd: number): Arm => ({ S: [sd * 88, -546], L1: 122, L2: 120, w: [33, 30, 31], c: (p as any).nc ? '#a8744a' : '#25287a', skin: '#7a4e30', hs: 1.05, cuff: (p as any).nc ? '#7a4a2c' : '#5cc4de' }), up = hold === 'horn', ha = hornAng ?? 20, H = reach([88, -546], R, 240);
    const horn = up ? D.T(-Math.cos(ha / DEG) * 84, -Math.sin(ha / DEG) * 84, [1, 1], D.T(0, 0, 1.12, D.horn, ha)) : '';
    const a = split(armSvg(mk(-1), L, -1, handL), L, -620), b = split(armSvg(mk(1), H, 1, handR, horn), H, -600);
    g = D.sheikh((p as any).face ? 'F' : 'C', { nc: (p as any).nc, Q, head, sway: Math.sin(t * 1.5) * 3.2 + Math.sin(t * 2.7) * 1.4 - p.lean * 0.5, back: a.back + b.back, front: a.front + b.front }); drop = p.hipY * 0.5; kneel = clamp(p.kneel || 0);
  } else if (who === 'salim') {
    const mk = (sd: number): Arm => ({ S: [sd * 134, -524], L1: 128, L2: 126, w: [43, 36, 29], c: '#4a2a30', skin: '#a86c44', hs: 1.3 });
    g = D.salim({ bald: (p as any).bald, nosash: (p as any).nosash, head, Q, back: armSvg(mk(-1), [L[0] * 1.12, L[1]], -1, handL) + armSvg(mk(1), [R[0] * 1.12, R[1]], 1, handR, hold === 'shield' ? D.SHIELD : ''), front: '' });
  } else if (who === 'maysa') {
    const mk = (sd: number): Arm => ({ S: [sd * 66, -542], L1: 112, L2: 110, w: [28, 25, 27], c: '#d8708e', skin: '#b5794f', hs: 0.95, cuff: '#cfd8e8' }), a = split(armSvg(mk(-1), L, -1, handL), L, -640);
    g = D.maysa({ nocrown: (p as any).nocrown, head, Q, back: a.back, front: a.front + armSvg(mk(1), R, 1, handR, hold === 'staff' ? D.T(0, 152, 1, D.STAFF) : '') });
  } else if (typeof who === 'number' && who % 2 === 0) {
    const c: any = (p as any).c || TOWN[who % TOWN.length], mk = (sd: number): Arm => ({ S: [sd * 78, -544], L1: 118, L2: 116, w: [29, 26, 27], c: c.y, skin: c.sk, hs: 1 });
    g = D.townsman({ bald: (p as any).bald, c, head, Q, back: armSvg(mk(-1), L, -1, handL) + armSvg(mk(1), R, 1, handR), front: '' });
  } else if (!kid) {
    const c: any = (p as any).c || (typeof who === 'number' ? TOWN[who % TOWN.length] : null), mk = (sd: number): Arm => ({ S: [sd * 62, -532], L1: 116, L2: 114, w: [27, 25, 26], c: c ? c.b : '#7a4632', skin: c ? c.sk : '#a96f49', hs: 0.95 });
    g = D.noura({ c, head, Q, back: armSvg(mk(-1), L, -1, handL) + armSvg(mk(1), R, 1, handR), front: hold === 'orb' ? D.orb(f) : '' });
  } else {
    const mk = (sd: number): Arm => ({ S: [sd * 38, -290], L1: 72, L2: 74, w: [21, 20, 18], bare: [13, 11, 9], c: D.OR, skin: D.SK, hs: 0.84 }); drop = p.hipY * 0.8;
    const leg = (sd: number, fx: number, fy: number) => {
      const X = fx * 1.2 + (Math.abs(p.turn) < 0.6 ? sd * 14 : 0), F: V = [X, fy * 1.05 - 20], S: V = [sd * 20, -176 + drop], d = p.turn > 0.3 ? 1 : p.turn < -0.3 ? -1 : sd, E = elbow(S, F, d, 82, 80), q: V = [E[0] + (F[0] - E[0]) * 0.7, E[1] + (F[1] - E[1]) * 0.7], air = clamp(-fy / 60);
      return D.limb(S, E, F, 20, 16, 11, D.SK, 0) + D.bare(X, F[1] + 20, d * air * 16, d, p.glow > 0.05 ? '#ffd06a' : D.SK) + D.limb([S[0], S[1] - 6], E, q, 29, 28, 20, '#155e68');
    };
    legs = (p.glow > 0.05 ? `<g opacity="${p.glow}">${D.spark(20, 165)}</g>` : '') + `<ellipse cx="0" cy="3" rx="110" ry="12" fill="#000" opacity="${shadow ? 0.3 : 0}"/>` + leg(-1, p.lfx, p.lfy) + leg(1, p.rfx, p.rfy);
    const a = split(armSvg(mk(-1), L, -1, handL), L, -330), b = split(armSvg(mk(1), R, 1, handR), R, -330);
    g = D.layanC({ lean: p.lean * 0.9 + sway, head: head - 1, Q, back: a.back + b.back, front: a.front + b.front }); lean = 0;
  }
  let robeC = (p as any).nc ? '#a8744a' : '#25287a'; if (!kid && who !== 'sheikh') { kneel = clamp(p.kneel || 0); robeC = (p as any).c ? (p as any).c.b : who === 'salim' ? '#e6d8bc' : who === 'maysa' ? '#d8708e' : typeof who === 'number' ? (who % 2 === 0 ? TOWN[who % TOWN.length].y : TOWN[who % TOWN.length].b) : '#7a4632'; }
  const html = D.DEFS + legs + `<g transform="translate(0,${drop + kneel * 268 + p.headY * (kid ? 0.6 : 0.4)}) rotate(${lean}) scale(1,${1 + br * 0.0035})">${g}</g>`;
  const robe = kneel > 0.02 ? D.T(0, 0, [1, kneel], D.cloth('M-176,4 C-190,-50 -130,-190 -70,-246 L84,-252 C140,-226 156,-176 206,-150 C262,-120 268,-40 250,4 Q40,22 -176,4 Z', robeC, 'M-60,-230 Q-110,-120 -120,-10 M10,-230 Q0,-110 -10,-4 M80,-236 Q130,-150 200,-120 M110,-90 Q150,-50 160,-6', 'M-90,-200 Q-140,-110 -156,-30') + D.line('M-170,-8 Q40,12 246,-8', who === 'sheikh' && !(p as any).nc ? '#5cc4de' : '#d9a24a', 4)) : '';
  const all = kneel > 0.02 ? `<clipPath id="${id}kn"><rect x="-900" y="-1400" width="1800" height="1396"/></clipPath><g clip-path="url(#${id}kn)">${html}</g>${robe}` : html;
  return <g transform={`translate(${x},${y}) scale(${s * sc})`} dangerouslySetInnerHTML={{ __html: shadow ? all : all.replace(/fill="#000" opacity="[.\d]+"/, 'fill="none"') }} />;
};
export const EchoFig: React.FC<{ x: number; y: number; s?: number; f: number; reach?: number; rise?: number; tilt?: number }> = ({ x, y, s = 1, f, reach: r = 0, rise = 1, tilt = 0 }) => {
  D.begin('q' + useId().replace(/[^a-zA-Z0-9]/g, '')); const H: V = [lerp(196, 352, r) + Math.sin(f / 13) * 4, lerp(-420, -452, r) + Math.sin(f / 10) * 5], E: V = [lerp(176, 226, r), lerp(-500, -520, r)];
  const g = D.echo({ f, tilt: tilt + Math.sin(f / 22) * 1.4, H, E, ha: lerp(120, 98, r) }); return <g transform={`translate(${x},${y + (1 - rise) * 500}) scale(${s * 0.92},${s * 0.92 * lerp(0.5, 1, rise)})`} dangerouslySetInnerHTML={{ __html: D.DEFS + g }} />;
};
export const SimsimFig: React.FC<{ x: number; y: number; s?: number; f: number; ph?: number; gallop?: number; cross?: number; glance?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, ph = 0, gallop = 0, cross = 0.6, glance = 0, dir = 1 }) => {
  D.begin('q' + useId().replace(/[^a-zA-Z0-9]/g, '')); const g = D.simsim({ f, ph, gallop, glance, lid: f % 74 < 4 ? 1.2 : cross * 0.45, head: -4 - cross * 9 + Math.sin(f / 19) * 2 + gallop * 9 });
  return <g transform={`translate(${x},${y}) scale(${s * 0.84 * dir},${s * 0.84})`} dangerouslySetInnerHTML={{ __html: D.DEFS + g }} />;
};
/** a soldier of grey sand, no face, facing dir. arm -0.5 = fist drawn back, 1 = thrown; k 0..1 = falls apart into grains */
export const SandFig: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; arm?: number; rot?: number; k?: number; big?: number }> = ({ x, y, s = 1, f, seed = 1, dir = -1, arm = 0, rot = 0, k = 0, big = 0 }) => {
  D.begin('q' + useId().replace(/[^a-zA-Z0-9]/g, '')); const c = '#8b8496', d = '#6a6478', w = Math.sin(f / 7 + seed), st = Math.sin(f / 5 + seed) * 34 * (k > 0 || rot ? 0.3 : 1), a = lerp(2.4, 0.05, clamp((arm + 0.5) / 1.5));
  const E: V = [54 + Math.cos(a) * 66, -318 + Math.sin(a) * 60], H: V = [E[0] + Math.cos(a - 0.7 * (1 - arm)) * 74, E[1] + Math.sin(a - 0.7 * (1 - arm)) * 74], fist = (h: V, r: number, col: string) => `<circle cx="${h[0]}" cy="${h[1]}" r="${r}" fill="${col}" stroke="#1a1020" stroke-width="3"/><path d="M${h[0] - r * 0.3},${h[1] - r * 0.7} q${r * 0.9},${r * 0.2} ${r * 0.9},${r * 0.9}" stroke="#4a4458" stroke-width="3" fill="none"/>`;
  const streak = Array.from({ length: 9 }, (_, i) => `<path d="M${-52 + i * 13},-345 q${Math.sin(i + f * 0.08) * 9},80 ${Math.cos(i * 2) * 10},176" stroke="${i % 2 ? '#c2bccc' : '#4a4458'}" stroke-width="${3 + (i % 3) * 2}" stroke-dasharray="${26 + (i % 3) * 14} 12" stroke-dashoffset="${-f * (3 + (i % 3))}" fill="none" opacity=".55" stroke-linecap="round"/>`).join('');
  const g = D.limb([-46, -320], [-84, -250 + w * 8], [-62, -186 + w * 12], 25, 24, 20, d, 0) + fist([-60, -176 + w * 12], 27, d) + D.limb([-26, -180], [-34 - st * 0.4, -96], [-30 - st, -14], 32, 26, 24, d, 0) + D.limb([26, -180], [40 + st * 0.4, -96], [30 + st, -14], 32, 26, 24, c, 0)
    + D.cloth('M-40,-362 C-84,-356 -92,-318 -78,-276 C-66,-236 -56,-200 -56,-168 Q0,-146 56,-168 C56,-200 68,-236 80,-276 C94,-318 84,-356 40,-362 Q0,-376 -40,-362 Z', c, '', '', { in: streak, rim: '#f0ecff' })
    + `<g transform="translate(12,${-398 + w * 2}) rotate(${w * 3})">` + D.cloth('M-40,-6 C-46,-60 44,-62 42,-6 C44,24 26,42 2,42 C-22,42 -38,24 -40,-6 Z', c, 'M-26,-34 Q0,-50 26,-32', '', { rim: '#f0ecff' }) + `<path d="M-20,-14 q26,-16 52,2 M-22,6 q26,-12 56,4 M-14,24 q20,-8 40,0" stroke="#5a5468" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="18 9" stroke-dashoffset="${-f * 2}"/></g>`
    + D.limb([54, -318], E, H, 28, 25 + big * 12, 22 + big * 16, c, 0) + fist(H, 32 + big * 40, c);
  const dust = Array.from({ length: 60 }, (_, i) => { const q = clamp(k * 1.5 - rnd(i + seed) * 0.4), an = rnd(i + 3) * 6.28; return q > 0 ? `<circle cx="${(rnd(i) - 0.5) * 150 + Math.cos(an) * q * 330}" cy="${-430 * rnd(i + 9) + Math.sin(an) * q * 240 + q * q * 200}" r="${(6 + rnd(i + 1) * 15) * (1 - q * 0.6)}" fill="${i % 3 ? '#8b8496' : '#c2bccc'}" opacity="${1 - q}"/>` : ''; }).join('');
  return <g transform={`translate(${x},${y}) scale(${s})`}><g transform={`rotate(${rot} 0 -220) scale(${dir},1)`} opacity={clamp(1 - k * 1.7)} dangerouslySetInnerHTML={{ __html: D.DEFS + g }} /><g dangerouslySetInnerHTML={{ __html: dust }} /></g>;
};
