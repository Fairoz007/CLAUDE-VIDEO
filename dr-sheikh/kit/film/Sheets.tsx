// The character sheets, drawn with the same cast and rig the episodes use, so a sheet can never drift from the film.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { E, P, mix } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { EMO, G } from '../engine/acting';
import { DR, STR, najmaran } from './drcast';
import '../engine/localfonts';

type S = { id: string; name: string; role: string; look: Look; str?: string; pose: P; bg: string; faces: [string, P][]; notes: string[]; colors: [string, string][]; s?: number; alt?: Look; altName?: string; cut?: any; wood?: number };
const C = (l: Look, extra: [string, string][] = []): [string, string][] => ([['robe', l.top], ['bisht', l.bisht], ['trim', l.trim], ['sash', l.outfit === 'girl' ? l.bow : l.sash], ['wrap', l.hatColor], ['skin', l.skin]] as any).filter((x: any) => x[1]).concat(extra).slice(0, 7);
export const SHEETS: S[] = [
  { id: 'sheikh', name: 'DR. SHEIKH', role: 'Healer and ruler of Najmara', look: DR.sheikh, str: STR.gold, pose: { ...EMO.determined, ...G.raise, lhx: -62, lhy: -250 }, bg: '#5A4FA0', faces: [['commanding', { ...EMO.determined }], ['listening', { ...EMO.tender, headTilt: -7 }], ['alarmed', { ...EMO.shocked }], ['suspicious', { ...EMO.proud, lids: 0.5, eyeX: 0.9 }]], notes: ['Gold strings. The only gold strings in the world.', 'Mask: indigo palm wood, one gold cord, pearl tears.', 'No mouth on the mask: act with head, brows, hands.', 'Needles and thread spools always on the red sash.'], colors: C(DR.sheikh, [['mask', '#1F2C6E']]), alt: DR.unmasked, altName: 'Without the mask (secret)' },
  { id: 'layan', name: 'LAYAN', role: 'Twelve. The girl with no strings', look: DR.layan, pose: { ...EMO.happy, lhx: -52, lhy: -236, rhx: 100, rhy: -400 }, bg: '#2F8C98', faces: [['bold', { ...EMO.proud }], ['curious', { ...EMO.warm, browUp: 9, headTilt: 8 }], ['frightened', { ...EMO.scared }], ['stubborn', { ...EMO.determined }]], notes: ['NEVER has strings. Nobody can explain it.', 'Orange dress: the warmest thing in every shot.', 'Turquoise bows and belt. Always.', 'Moves freely: runs, jumps, turns full circle.'], colors: C(DR.layan) },
  { id: 'thurayya', name: 'THURAYYA', role: 'Captain of the Cord Guard', look: DR.thurayya, str: STR.sky, pose: { ...EMO.determined, ...G.hips }, bg: '#7E3F5C', faces: [['on watch', { ...EMO.determined }], ['dry humour', { ...EMO.proud }], ['doubting', { ...EMO.worried }], ['grieving', { ...EMO.grieving, tear: 0.4 }]], notes: ['Teal veil, saffron band with five pearls.', 'Copper scale chest plate, crimson sash.', 'Loyal to the city first, to the mask second.'], colors: C(DR.thurayya, [['plate', '#C98A3C']]) },
  { id: 'harun', name: 'HARUN', role: 'The last cord-maker. Blind', look: DR.harun, str: STR.sky, pose: { ...EMO.warm, ...G.clasp, lids: 0.45, lean: 5 }, bg: '#4E7A62', faces: [['kindly', { ...EMO.warm, lids: 0.45 }], ['listening', { ...EMO.neutral, lids: 1, headTilt: 9 }], ['warning', { ...EMO.worried, lids: 0.4 }], ['laughing', { ...EMO.happy, lids: 0.8 }]], notes: ["Layan's grandfather. Pale eyes, white beard.", 'Reads cords with his fingertips: hands always busy.', 'Knows more about the sky than he admits.'], colors: C(DR.harun) },
  { id: 'faris', name: 'FARIS ZILL', role: 'The vizier who smiles', look: DR.faris, str: STR.sky, pose: { ...EMO.proud, ...G.chest, lean: -3 }, bg: '#7F7A3A', faces: [['charming', { ...EMO.proud }], ['calculating', { ...EMO.neutral, lids: 0.45, eyeX: -0.9 }], ['caught', { ...EMO.shocked }], ['furious', { ...EMO.determined, open: 0.6 }]], notes: ['Plum robe, acid-green wrap and sash, silver trim.', 'Smiles first, answers second.', 'Wants to choose whose strings are saved.'], colors: C(DR.faris) },
  { id: 'tentmaker', name: 'THE TENTMAKER', role: 'The one at the top of the sky', look: DR.tentmaker, str: STR.tent, pose: { ...EMO.grieving, tear: 0, ...G.reach, lhx: -120, lhy: -300 }, bg: '#2A3566', faces: [['weary', { ...EMO.grieving, tear: 0 }], ['gentle', { ...EMO.tender }], ['resolved', { ...EMO.determined }], ['remembering', { ...EMO.neutral, eyeY: -0.8, browUp: 6 }]], notes: ["Dr. Sheikh's own face, a thousand years older.", 'Robe and hood sewn from patches of old sky.', 'Never cruel. He believes he is setting them free.'], colors: C(DR.tentmaker) },
  { id: 'najmarans', name: 'NAJMARANS', role: 'The people of the city', look: najmaran(2), str: STR.sky, pose: { ...EMO.warm, ...G.chest }, bg: '#A8583E', faces: [['najmaran(0)', EMO.happy], ['najmaran(1)', EMO.warm], ['najmaran(4)', EMO.worried], ['najmaran(5)', EMO.proud]], notes: ['Cream strings: head, shoulders, wrists.', 'A cut string falls; the last one turns you to wood:', '"the Unstrung". Asleep, not dead. No bodies, no gore.'], colors: C(najmaran(2)), alt: najmaran(2), altName: 'Unstrung (turned to wood)', wood: 1 },
];
const INK = '#1E0C2E', PAPER = '#FFF4DC';
export const Sheet: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame(), s = SHEETS[i], st = s.str ? { color: s.str, top: 760, w: 4, bar: true } : null, ch = s.look.child;
  const facesOf = s.id === 'najmarans' ? [0, 1, 4, 5].map(najmaran) : [s.look, s.look, s.look, s.look];
  const T: React.FC<any> = ({ x, y, size = 28, w = 700, c = PAPER, a = 'start', ff = "'Baloo 2'", children }) => <text x={x} y={y} fontSize={size} fontWeight={w} fill={c} textAnchor={a} fontFamily={ff}>{children}</text>;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs><radialGradient id="b" cx="28%" cy="45%" r="90%"><stop offset="0" stopColor={mix(s.bg, '#ffffff', 0.22)} /><stop offset="1" stopColor={mix(s.bg, '#12041f', 0.5)} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#b)" />
      <T x={1870} y={92} size={74} w={400} a="end" c="#FFD34E" ff="'Alfa Slab One'">{s.name}</T><T x={1870} y={136} size={32} w={600} a="end" ff="Fraunces">{s.role}</T>
      {/* the hero pose, on its strings */}
      <ellipse cx={330} cy={990} rx={300} ry={40} fill={INK} opacity={0.35} />
      <Puppet look={s.look} pose={s.pose} x={330} y={990} s={ch ? 1.55 : 1.42} frame={f} rim="#FFD9A0" strings={st} handR="open" />
      {/* turnaround */}
      <g>{(s.alt ? [['front', 0], ['side', 1]] : [['front', 0], ['three-quarter', 0.55], ['side', 1]]).map(([n, t]: any, k, a) => { const x = 740 + k * (a.length === 2 ? 200 : 205); return <g key={k}><Puppet look={s.look} pose={{ ...EMO.neutral, turn: t }} x={x} y={650} s={ch ? 0.92 : 0.82} frame={f + k * 9} rim="#FFD9A0" /><T x={x} y={694} size={25} a="middle">{n}</T></g>; })}
        {s.alt && <g><rect x={1052} y={178} width={204} height={534} rx={24} fill={INK} opacity={0.35} /><Puppet look={s.alt} pose={s.wood ? { ...EMO.shocked, tremble: 0, rhx: 58, rhy: -330, lhx: -58, lhy: -250, blink: 0 } : { ...EMO.tender }} x={1154} y={650} s={0.82} frame={f} rim="#FFD9A0" wood={s.wood || 0} /><T x={1154} y={696} size={s.wood ? 17 : 17} a="middle" c="#FFD34E">{s.altName}</T></g>}</g>
      {/* faces */}
      {s.faces.map(([n, p], k) => { const x = 1400 + (k % 2) * 285, y = 300 + Math.floor(k / 2) * 285; return <g key={k}><defs><clipPath id={`f${k}`}><rect x={x - 130} y={y - 128} width={260} height={226} rx={26} /></clipPath></defs><rect x={x - 130} y={y - 128} width={260} height={226} rx={26} fill={mix(s.bg, '#ffffff', 0.34)} stroke={INK} strokeWidth={5} /><g clipPath={`url(#f${k})`}><Puppet look={facesOf[k]} pose={p} x={x} y={y + (ch ? 474 : 570)} s={1.35} frame={8 + k * 3} rim="#FFE9C0" shadow={false} /></g><rect x={x - 130} y={y - 128} width={260} height={226} rx={26} fill="none" stroke={INK} strokeWidth={5} /><T x={x} y={y + 132} size={25} a="middle">{n}</T></g>; })}
      {/* rules and colours */}
      <rect x={640} y={742} width={1230} height={294} rx={26} fill={PAPER} stroke={INK} strokeWidth={5} />
      {s.notes.map((n, k) => <T key={k} x={676} y={798 + k * 42} size={29} c={INK}>{n}</T>)}
      {s.colors.map(([n, c], k) => <g key={k} transform={`translate(${s.colors.length > 6 ? 688 + k * 166 : 700 + k * 190},${978})`}><circle r={30} fill={c} stroke={INK} strokeWidth={4} /><T x={38} y={-1} size={22} c={INK}>{n}</T><T x={38} y={22} size={17} c="#7A3550">{c}</T></g>)}
      {s.str && <g><path d="M1500,800 q90,-24 180,0 t170,0" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M1500,800 q90,-24 180,0 t170,0" stroke={s.str} strokeWidth={9} fill="none" strokeLinecap="round" /><T x={1675} y={850} size={23} a="middle" c={INK}>string {s.str}</T></g>}
    </svg>
  );
};
