// Muscat 1650: this story's cast and sets, drawn in the kit's manner (dark outline, flat fill, one darker side, one light edge).
import React from 'react';
import { clamp, mix, noise, rnd, frac } from '../engine/core';
import { Look } from '../engine/Puppet';

export const LN = '#2a1420';

export const MC: Record<string, Look> = {
  captain: { skin: '#EDBD96', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#2B3A67', trim: '#E8B84A', bottom: '#2B2438', hat: 'helmet', hatColor: '#C9CED6', mustache: true, goatee: true, eye: '#3E5A38', seed: 5 },
  albuq: { skin: '#E8B48E', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#5A2238', trim: '#E8B84A', bottom: '#2B2438', hat: 'helmet', hatColor: '#B8BEC8', beard: true, mustache: true, eye: '#2F5C74', seed: 9 },
  soldier: { skin: '#E6B48C', hair: 'short', hairColor: '#4A2A18', outfit: 'coat', top: '#9A2F2F', trim: '#F3E7CF', bottom: '#3B3350', hat: 'helmet', hatColor: '#AEB4BE', mustache: true, seed: 21 },
  sultan: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#5A3A22', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'massar', hatColor: '#8E2638', beard: true, mustache: true, eye: '#3A2414', seed: 4 },
  narottam: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#F2E6CC', vest: '#2E6B55', bottom: '#F2E6CC', hat: 'pagri', hatColor: '#E39A2B', mustache: true, eye: '#3A2414', seed: 14 },
  daughter: { skin: '#BE8560', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#C2506B', bottom: '#8F3355', hat: 'scarf', hatColor: '#E9A93A', seed: 15 },
};
const MASSAR = ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C', '#6A55A8', '#9A6B1F'];
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const omani = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: MASSAR[i % MASSAR.length], beard: rnd(i * 3.1) > 0.35, mustache: true, seed: 40 + i });
export const portu = (i: number): Look => ({ ...MC.soldier, top: ['#9A2F2F', '#2B3A67', '#7A4B2A'][i % 3], skin: ['#E6B48C', '#F2C6A0', '#D9A47E'][i % 3], seed: 60 + i });

// Hajar mountains: jagged brown ridges with one darker face
export const Rocks: React.FC<{ x?: number; y: number; w?: number; h?: number; color?: string; seed?: number; n?: number }> = ({ x = 0, y, w = 3600, h = 520, color = '#A86B45', seed = 1, n = 15 }) => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) pts.push([x - w / 2 + (w * i) / n + (rnd(seed + i) - 0.5) * (w / n) * 0.5, y - h * (0.55 + rnd(seed * 7 + i) * 0.45)]);
  const d = `M${x - w / 2},${y + 900} L${x - w / 2},${pts[0][1]} ` + pts.map(([a, b], i) => i ? `L${(a + pts[i - 1][0]) / 2 - 20},${y - h * (0.38 + rnd(seed + i * 3) * 0.2)} L${(a + pts[i - 1][0]) / 2 + 25},${y - h * (0.48 + rnd(seed + i * 5) * 0.2)} L${a},${b}` : '').join(' ') + ` L${x + w / 2},${y + 900} Z`;
  return (
    <g>
      <path d={d} fill={color} stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      {pts.map(([a, b], i) => <path key={i} d={`M${a},${b} L${a + 70 + rnd(i + seed) * 60},${y - h * 0.15} L${a + 20},${y + 30} Z`} fill={mix(color, '#24093f', 0.28)} />)}
      {pts.map(([a, b], i) => <path key={'l' + i} d={`M${a},${b} L${a - 60},${b + 110}`} stroke={mix(color, '#fff8ea', 0.35)} strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

// a Portuguese-era fort: round towers and a crenellated wall on a rock
export const Fort: React.FC<{ x: number; y: number; s?: number; color?: string; f?: number; flag?: 'pt' | 'om' | 'none'; flagUp?: number; dark?: number; name?: string }> = ({ x, y, s = 1, color = '#E0BF8C', f = 0, flag = 'pt', flagUp = 1, dark = 0 }) => {
  const c = mix(color, '#1a0f2e', dark), sd = mix(c, '#24093f', 0.3), lt = mix(c, '#fff8ea', 0.35);
  const cren = (x0: number, x1: number, yy: number) => Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => <rect key={i} x={x0 + i * 46 + 6} y={yy - 30} width={30} height={32} fill={c} stroke={LN} strokeWidth={3} />);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-520,0 C-470,-120 -360,-160 -250,-150 C-100,-190 120,-180 260,-150 C380,-160 480,-110 540,0 L560,400 L-540,400 Z" fill={mix('#9B6440', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />
      <path d="M200,-150 C380,-160 480,-110 540,0 L560,400 L300,400 Z" fill={mix('#7A4A30', '#1a0f2e', dark)} />
      {/* long wall */}
      <rect x={-300} y={-420} width={600} height={290} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={180} y={-420} width={120} height={290} fill={sd} />
      {cren(-300, 300, -420)}
      <path d="M-40,-130 L-40,-230 Q0,-280 40,-230 L40,-130 Z" fill="#4A2A30" stroke={LN} strokeWidth={4} />
      {[-200, 120].map((wx, i) => <rect key={i} x={wx} y={-330} width={26} height={44} rx={10} fill="#3A1C2A" />)}
      {/* towers */}
      {[-330, 320].map((tx, i) => (
        <g key={i} transform={`translate(${tx},0)`}>
          <rect x={-110} y={-560} width={220} height={430} fill={c} stroke={LN} strokeWidth={4} />
          <rect x={40} y={-560} width={70} height={430} fill={sd} />
          <rect x={-100} y={-560} width={18} height={430} fill={lt} opacity={0.7} />
          {cren(-110, 110, -560)}
          <rect x={-14} y={-470} width={28} height={50} rx={12} fill="#3A1C2A" />
        </g>
      ))}
      {flag !== 'none' && <Flag x={320} y={-590} h={240} f={f} kind={flag} up={flagUp} />}
    </g>
  );
};

export const Flag: React.FC<{ x: number; y: number; h?: number; f: number; kind: 'pt' | 'om'; up?: number }> = ({ x, y, h = 240, f, kind, up = 1 }) => {
  const w = 150, fh = 96, top = -h + (1 - up) * (h - fh - 10);
  const wave = (i: number) => Math.sin(f / 5 + i * 0.9) * 10;
  const d = `M0,${top} ` + [0, 1, 2, 3].map((i) => `Q${(i + 0.5) * w / 4},${top + wave(i) * 1.4} ${(i + 1) * w / 4},${top + wave(i + 1)}`).join(' ') + ` L${w},${top + fh + wave(4)} ` + [3, 2, 1, 0].map((i) => `Q${(i + 0.5) * w / 4},${top + fh + wave(i) * 1.4} ${i * w / 4},${top + fh + wave(i)}`).join(' ') + ' Z';
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-6} y={-h - 10} width={12} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <circle cx={0} cy={-h - 14} r={10} fill="#E8B84A" stroke={LN} strokeWidth={3} />
      <path d={d} fill={kind === 'pt' ? '#F4F0E6' : '#C8102E'} stroke={LN} strokeWidth={3} />
      {kind === 'pt' && <path d={`M${w * 0.42},${top + 12 + wave(2)} v${fh - 24} M${w * 0.42 - 32},${top + fh / 2 + wave(2)} h64`} stroke="#C8102E" strokeWidth={16} />}
      {kind === 'om' && <path d={`M0,${top + fh * 0.33} h${w * 0.3} M0,${top + fh * 0.66} h${w * 0.3}`} stroke="#F4F0E6" strokeWidth={0} />}
      {kind === 'om' && <rect x={0} y={top} width={w * 0.28} height={fh} fill="#C8102E" />}
    </g>
  );
};

// a Portuguese galleon: hull, three masts, square sails with the red cross
export const Galleon: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0 }) => {
  const rock = Math.sin(f / 22 + seed) * 2.5, bob = Math.sin(f / 18 + seed) * 8;
  const hull = mix('#6B3A24', '#1a0f2e', dark), sail = mix('#F6EBD2', '#1a0f2e', dark * 0.7);
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      <path d="M-330,-60 L330,-80 L360,-150 L300,-150 L280,40 Q0,110 -260,40 L-300,-150 L-380,-170 Z" fill={hull} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-290,-40 L280,-58" stroke="#E8B84A" strokeWidth={10} />
      {[-200, -120, -40, 40, 120, 200].map((px) => <rect key={px} x={px} y={-24} width={30} height={22} rx={4} fill="#2a1420" />)}
      {[-200, 20, 220].map((mx, i) => {
        const hh = [420, 560, 380][i];
        return (
          <g key={i} transform={`translate(${mx},-80)`}>
            <rect x={-7} y={-hh} width={14} height={hh} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
            {[0.22, 0.6].map((k, j) => { const sw = (j ? 150 : 120) * (i === 1 ? 1.15 : 1), sh = hh * 0.3, sy = -hh * (1 - k) - sh / 2, belly = 16 + Math.sin(f / 14 + i + j) * 5; return (
              <g key={j}>
                <path d={`M${-sw / 2},${sy} Q0,${sy - 8} ${sw / 2},${sy} Q${sw / 2 + belly},${sy + sh / 2} ${sw / 2},${sy + sh} Q0,${sy + sh + belly} ${-sw / 2},${sy + sh} Q${-sw / 2 + belly},${sy + sh / 2} ${-sw / 2},${sy} Z`} fill={sail} stroke={LN} strokeWidth={4} />
                {j === 1 && <path d={`M0,${sy + 14} v${sh - 28} M${-sw * 0.3},${sy + sh / 2} h${sw * 0.6}`} stroke="#C8102E" strokeWidth={14} />}
              </g>); })}
          </g>
        );
      })}
      <g transform="translate(20,-650)"><path d={`M0,0 L${70},${Math.sin(f / 6) * 8} L0,26 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} /></g>
    </g>
  );
};

// an Omani dhow with a lateen sail and the red flag
export const Dhow: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; crew?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, crew = 3 }) => {
  const bob = Math.sin(f / 15 + seed) * 9, rock = Math.sin(f / 19 + seed) * 3, belly = 26 + Math.sin(f / 11 + seed) * 8;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      <path d="M-260,-70 L250,-60 L320,-150 L300,-60 Q140,60 -200,40 Z" fill="#9C6B45" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-240,-52 L260,-44" stroke="#F2E6CC" strokeWidth={9} />
      {Array.from({ length: crew }, (_, i) => <g key={i} transform={`translate(${-150 + i * 90},${-70 + Math.sin(f / 9 + i) * 3})`}><circle cx={0} cy={-34} r={22} fill="#B87D55" stroke={LN} strokeWidth={3} /><path d="M-24,-44 Q0,-74 24,-44 Z" fill={MASSAR[(i + seed) % MASSAR.length]} stroke={LN} strokeWidth={3} /><path d="M-22,-12 Q0,-20 22,-12 L20,4 L-20,4 Z" fill="#F4F0E6" stroke={LN} strokeWidth={3} /></g>)}
      <rect x={-6} y={-460} width={12} height={400} fill="#5A3A2A" stroke={LN} strokeWidth={3} transform="rotate(8 0 -60)" />
      <path d={`M-250,-120 L120,-520 Q${40 + belly},-300 30,-90 Z`} fill="#F6EBD2" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-250,-120 L120,-520" stroke="#5A3A2A" strokeWidth={10} />
      <g transform="translate(250,-150)"><rect x={-4} y={-90} width={8} height={90} fill="#5A3A2A" /><path d={`M0,-90 L60,${-80 + Math.sin(f / 5) * 6} L0,-50 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} /></g>
    </g>
  );
};

export const Fire: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((i) => { const ph = frac(f / 26 + rnd(seed + i)); return <circle key={'s' + i} cx={Math.sin(ph * 6 + i) * 30 + ph * 40} cy={-150 - ph * 420} r={50 + ph * 90} fill="#3A2A3A" opacity={0.45 * (1 - ph)} />; })}
    {[0, 1, 2].map((i) => { const h = 150 + noise(f / 5, seed + i) * 40 - i * 30, w = 80 - i * 18; return <path key={i} d={`M${-w},0 C${-w},${-h * 0.5} ${-w * 0.2},${-h * 0.6} ${noise(f / 4, seed + i * 3) * 20},${-h} C${w * 0.2},${-h * 0.6} ${w},${-h * 0.5} ${w},0 Z`} fill={['#E0401E', '#FF9A2E', '#FFE07A'][i]} stroke={i ? 'none' : LN} strokeWidth={3} />; })}
  </g>
);

// a scroll with Arabic-looking lines and a red wax seal
export const Letter: React.FC<{ x: number; y: number; s?: number; rot?: number; seal?: number; ink?: number; f?: number }> = ({ x, y, s = 1, rot = 0, seal = 1, ink = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-190} y={-250} width={380} height={500} rx={10} fill="#2a0e12" opacity={0.3} transform="translate(14,16)" />
    <rect x={-190} y={-250} width={380} height={500} rx={10} fill="#F3E2BC" stroke="#7A4A32" strokeWidth={5} />
    <rect x={-205} y={-270} width={410} height={44} rx={22} fill="#E4CC98" stroke="#7A4A32" strokeWidth={5} />
    <rect x={-205} y={226} width={410} height={44} rx={22} fill="#E4CC98" stroke="#7A4A32" strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => { const k = clamp(ink * 8 - i); return <path key={i} d={`M150,${-170 + i * 46} q-30,-14 -60,0 t-60,-4 t-60,6 t-60,-2 t-50,4`} stroke="#2a1a52" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="360" strokeDashoffset={360 * (1 - k)} />; })}
    {seal > 0.01 && <g transform={`translate(0,170) scale(${seal})`}><circle r={44} fill="#B5202E" stroke="#6A0F18" strokeWidth={5} /><circle r={26} fill="none" stroke="#E86A6A" strokeWidth={4} /><path d="M-10,-8 q10,-14 20,0 q-10,22 -20,0" fill="#E86A6A" /></g>}
  </g>
);

export const Cannon: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; rot?: number }> = ({ x, y, s = 1, dir = 1, rot = -8 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <g transform={`rotate(${rot})`}><path d="M-120,-40 L170,-28 L170,28 L-120,40 Q-150,0 -120,-40 Z" fill="#3A3A48" stroke={LN} strokeWidth={5} /><rect x={150} y={-36} width={30} height={72} rx={6} fill="#4A4A5A" stroke={LN} strokeWidth={4} /><path d="M-100,-26 L150,-18" stroke="#8A8A9E" strokeWidth={8} /></g>
    <circle cx={-30} cy={40} r={50} fill="#7A4A2A" stroke={LN} strokeWidth={5} /><circle cx={-30} cy={40} r={14} fill="#3A2A1A" />
  </g>
);

export const Powder: React.FC<{ x: number; y: number; s?: number; wet?: number }> = ({ x, y, s = 1, wet = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-80,0 Q-96,-100 -80,-200 L80,-200 Q96,-100 80,0 Z" fill={mix('#8A5636', '#2E3A5A', wet * 0.6)} stroke={LN} strokeWidth={4} />
    {[-160, -40].map((yy) => <rect key={yy} x={-90} y={yy} width={180} height={16} fill="#4A4A5A" stroke={LN} strokeWidth={3} />)}
    <rect x={-40} y={-120} width={80} height={40} fill="#F3E2BC" stroke={LN} strokeWidth={3} />
    <text x={0} y={-91} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={28} fill="#2a1420">{wet > 0.5 ? 'WET' : 'POWDER'}</text>
  </g>
);

// map of the Arabian Sea: Arabia and Oman, India, the east coast of Africa down to Mombasa
export const SeaMap: React.FC<{ f: number; route?: number; pin?: number; mombasa?: number }> = ({ f, route = 0, pin = 1, mombasa = 0 }) => {
  const land = '#E6C48A', edge = '#B98A55';
  const M = [210, -360], B = [-760, 520];
  const path = `M${M[0]},${M[1]} C120,-60 -200,200 -420,260 S${B[0] + 40},${B[1] - 120} ${B[0]},${B[1]}`;
  return (
    <g>
      <rect x={-2400} y={-2000} width={4800} height={4000} fill="#2FA3B5" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1300 + (i % 4) * 700 + Math.sin(f / 30 + i) * 20},${-700 + Math.floor(i / 4) * 520} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
      {/* Arabia + Oman */}
      <path d="M-1600,-1400 L700,-1400 L620,-900 C560,-720 420,-560 300,-420 C240,-360 160,-330 120,-280 C40,-200 -120,-160 -260,-120 C-500,-60 -700,-60 -860,-140 L-1600,-140 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* Africa horn and coast */}
      <path d="M-1600,-20 L-860,-20 C-760,10 -640,40 -560,30 C-620,120 -680,240 -700,360 C-720,460 -740,560 -770,700 L-800,1300 L-1600,1300 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* India */}
      <path d="M900,-1400 L1600,-1400 L1600,600 L1300,600 C1200,300 1120,40 1040,-200 C1000,-320 940,-420 860,-520 C900,-700 900,-1000 900,-1400 Z" fill={land} stroke={edge} strokeWidth={8} />
      <path d={path} fill="none" stroke="#FFF4DC" strokeWidth={14} strokeDasharray="34 24" strokeDashoffset={-f * 2} pathLength={1000} style={{ strokeDasharray: `${route * 1000} 1000` } as any} opacity={route > 0 ? 1 : 0} />
      {pin > 0.01 && <g transform={`translate(${M[0]},${M[1]}) scale(${pin})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill="#C8102E" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /></g>}
      {mombasa > 0.01 && <g transform={`translate(${B[0]},${B[1]}) scale(${mombasa})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill="#2E6B55" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /></g>}
      <text x={-500} y={-900} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" opacity={0.75} letterSpacing={14}>ARABIA</text>
      <text x={1060} y={-700} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>INDIA</text>
      <text x={-1350} y={600} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>AFRICA</text>
      <text x={-100} y={420} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={70} fill="#EFFFF9">Arabian Sea</text>
    </g>
  );
};
