// The Speed Camera Photo: this story's cast and sets (grown from the Spare Tyre kit), in the kit's manner
// (dark outline, flat fill, one darker side, one light edge). Everything moves with f.
import React from 'react';
import { E, clamp, mix, noise, rnd } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { EMO } from '../engine/acting';

export const LN = '#2a1420';
const W = 5; // outline width

// ---------- cast ----------
export const TC: Record<string, Look> = {
  mariam: { skin: '#C08060', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#3E6FB0', bottom: '#1F2A48', hat: 'scarf', hatColor: '#8E2638', eye: '#3A2414', seed: 41 },
  khalid: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#7C2E6B', mustache: true, beard: true, eye: '#3A2414', seed: 42 },
  hamad: { skin: '#C08060', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', child: true, eye: '#3A2414', seed: 43 },
  lulwa: { skin: '#C08060', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#F2C14E', bow: '#E0607E', child: true, seed: 44 },
  huda: { skin: '#D49A70', hair: 'long', hairColor: '#2A1A14', outfit: 'dress', top: '#F2E6CC', bottom: '#3B466E', hat: 'scarf', hatColor: '#D98FA6', eye: '#4A2E1A', seed: 45 },
  hudashawl: { skin: '#D49A70', hair: 'long', hairColor: '#2A1A14', outfit: 'dress', top: '#F2E6CC', bottom: '#3B466E', hat: 'scarf', hatColor: '#2F7A4E', eye: '#4A2E1A', seed: 45 },
  umm: { skin: '#A8704C', hair: 'long', hairColor: '#8A8680', outfit: 'dress', top: '#6A3A22', bottom: '#3A2418', hat: 'scarf', hatColor: '#1F1A2A', seed: 46 },
  ummshawl: { skin: '#A8704C', hair: 'long', hairColor: '#8A8680', outfit: 'dress', top: '#6A3A22', bottom: '#3A2418', hat: 'scarf', hatColor: '#2F7A4E', seed: 46 },
  father: { skin: '#9A6646', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E5E7E', beard: true, mustache: true, seed: 47 },
  saif: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2F6B55', beard: true, mustache: true, glasses: true, seed: 48 },
  officer: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3B466E', trim: '#E8B84A', bottom: '#2B3149', mustache: true, seed: 38 },
};
const UNC = ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C', '#6A55A8', '#9A6B1F'];
export const relative = (i: number): Look => i % 3 === 2
  ? { skin: ['#B87D55', '#C98A62', '#A8704C'][i % 3], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#B8473E', '#3E6FB0', '#D9892F'][i % 3], bottom: '#2B2438', hat: 'scarf', hatColor: ['#2A2438', '#5A3A22', '#3B466E'][i % 3], seed: 50 + i }
  : { skin: ['#C98A62', '#A8704C', '#8E5B40', '#D49A70'][i % 4], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: UNC[i % UNC.length], beard: rnd(i * 3.1) > 0.4, mustache: true, seed: 50 + i };

// ---------- the 4x4 (side view, faces right) ----------
export const Car: React.FC<{ x: number; y: number; s?: number; f: number; color?: string; tilt?: number; hazard?: boolean; boot?: number; kids?: boolean; lights?: boolean; spin?: number; dir?: 1 | -1; small?: boolean; dark?: number }> = ({ x, y, s = 1, f, color = '#ECE8DE', tilt = 0, hazard, boot = 0, kids, lights, spin = 0, dir = 1, small, dark = 0 }) => {
  const c = mix(color, '#1a0f2e', dark), cd = mix(c, '#1a0f2e', 0.35), cl = mix(c, '#fff8ea', 0.25);
  const blink = hazard && Math.floor(f / 12) % 2 === 0;
  const len = small ? 640 : 860, hgt = small ? 250 : 330, rw = small ? 58 : 74;
  const bob = Math.sin(f / 9) * (spin ? 2 : 0.6);
  const wheel = (wx: number, flat = false) => (
    <g transform={`translate(${wx},${-rw}) rotate(${(f * spin * 9) % 360})`}>
      <ellipse cx={0} cy={flat ? 14 : 0} rx={rw + (flat ? 8 : 0)} ry={flat ? rw - 14 : rw} fill="#1E1A22" stroke={LN} strokeWidth={W} />
      <circle r={rw * 0.52} fill="#8E8A96" stroke={LN} strokeWidth={4} />
      {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-4} y={-rw * 0.5} width={8} height={rw * 0.4} fill="#5A5664" transform={`rotate(${a})`} />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      <ellipse cx={0} cy={4} rx={len * 0.56} ry={22} fill="#000" opacity={0.28} />
      <g transform={`rotate(${tilt * 3.5} ${-len * 0.3} 0) translate(0,${bob})`}>
        {/* body */}
        <path d={`M${-len / 2},${-rw - 10} L${-len / 2},${-hgt + 40} Q${-len / 2},${-hgt} ${-len / 2 + 40},${-hgt} L${len * 0.18},${-hgt} L${len * 0.32},${-hgt * 0.62} L${len / 2 - 20},${-hgt * 0.58} Q${len / 2},${-hgt * 0.56} ${len / 2},${-hgt * 0.4} L${len / 2},${-rw - 10} Z`} fill={c} stroke={LN} strokeWidth={W} />
        <path d={`M${-len / 2},${-rw - 10} L${len / 2},${-rw - 10} L${len / 2},${-hgt * 0.3} L${-len / 2},${-hgt * 0.3} Z`} fill={cd} opacity={0.6} />
        <path d={`M${-len / 2 + 40},${-hgt + 6} L${len * 0.16},${-hgt + 6}`} stroke={cl} strokeWidth={8} strokeLinecap="round" />
        {/* windows */}
        <path d={`M${-len * 0.44},${-hgt + 30} L${-len * 0.12},${-hgt + 30} L${-len * 0.12},${-hgt * 0.64} L${-len * 0.44},${-hgt * 0.64} Z`} fill={lights ? '#3A4A6A' : '#9FC3D9'} stroke={LN} strokeWidth={4} />
        <path d={`M${-len * 0.08},${-hgt + 30} L${len * 0.16},${-hgt + 30} L${len * 0.27},${-hgt * 0.64} L${-len * 0.08},${-hgt * 0.64} Z`} fill={lights ? '#3A4A6A' : '#9FC3D9'} stroke={LN} strokeWidth={4} />
        {kids && <g opacity={0.85}><circle cx={-len * 0.34} cy={-hgt * 0.74} r={26} fill="#1E1A2A" /><circle cx={-len * 0.22} cy={-hgt * 0.72 + Math.sin(f / 30) * 2} r={22} fill="#1E1A2A" /></g>}
        {/* doors, roof rack, spare on back */}
        <path d={`M${-len * 0.1},${-hgt * 0.62} L${-len * 0.1},${-rw - 14}`} stroke={LN} strokeWidth={3} />
        <rect x={-len * 0.42} y={-hgt - 22} width={len * 0.56} height={14} rx={6} fill="#3A3440" stroke={LN} strokeWidth={3} />
        {/* boot lid (rear, left side) */}
        <g transform={`rotate(${-boot * 70} ${-len / 2} ${-hgt + 10})`}><rect x={-len / 2 - 14} y={-hgt + 10} width={18} height={hgt - rw - 30} fill={cd} stroke={LN} strokeWidth={4} /></g>
        {/* lights */}
        <rect x={len / 2 - 22} y={-hgt * 0.5} width={20} height={34} rx={6} fill={lights ? '#FFF2B0' : '#F3E7CF'} stroke={LN} strokeWidth={3} />
        <rect x={-len / 2 - 4} y={-hgt * 0.62} width={16} height={42} rx={5} fill={blink ? '#FFB020' : '#B5473C'} stroke={LN} strokeWidth={3} />
        {blink && <circle cx={-len / 2} cy={-hgt * 0.58} r={70} fill="#FFB020" opacity={0.25} />}
        {lights && <path d={`M${len / 2},${-hgt * 0.47} L${len / 2 + 900},${-hgt * 0.75} L${len / 2 + 900},${-hgt * 0.05} Z`} fill="#FFF2B0" opacity={0.18} />}
        {wheel(-len * 0.3, tilt > 0.5)}
        {wheel(len * 0.3)}
      </g>
    </g>
  );
};

// ---------- the open boot, seen from behind (insert) ----------
export const BootIn: React.FC<{ f: number; lift?: number; bag?: number; buzz?: number; flatOn?: number; envelope?: number; color?: string }> = ({ f, lift = 0, bag = 1, buzz = 0, flatOn = 0, envelope = 0, color = '#7A2E3B' }) => {
  const jx = buzz ? noise(f * 2.2, 3) * 7 * buzz : 0, jy = buzz ? noise(f * 2.2, 8) * 4 * buzz : 0;
  return (
    <g>
      <rect x={-760} y={-760} width={1520} height={820} rx={40} fill={color} stroke={LN} strokeWidth={8} />
      <rect x={-640} y={-660} width={1280} height={640} rx={24} fill="#1E1822" stroke={LN} strokeWidth={6} />
      <rect x={-640} y={-160} width={1280} height={140} fill="#2E2632" />
      {/* the well */}
      <ellipse cx={0} cy={-260} rx={380} ry={150} fill="#0C0910" stroke="#3A3040" strokeWidth={6} />
      {bag > 0 && <g transform={`translate(${60 + jx},${-270 + jy})`} opacity={bag}>
        <path d="M-150,-40 Q-160,-90 -60,-95 L120,-90 Q170,-80 160,-20 L150,50 Q60,80 -120,60 Z" fill="#141016" stroke="#3E3646" strokeWidth={5} />
        <path d="M-150,-10 L160,0 M-20,-95 L-10,70" stroke="#6A6670" strokeWidth={14} opacity={0.8} />
        {buzz > 0 && <g opacity={0.5 + 0.5 * Math.sin(f / 2)}><path d="M-200,-60 l-30,-20 M-210,10 l-40,0 M200,-60 l30,-20 M210,10 l40,0" stroke="#9FD3FF" strokeWidth={6} strokeLinecap="round" /></g>}
      </g>}
      {envelope > 0 && <g transform={`translate(-180,-250) rotate(-8)`} opacity={envelope}><rect x={-120} y={-70} width={240} height={140} fill="#E9DCC0" stroke={LN} strokeWidth={4} /><path d="M-120,-70 L0,10 L120,-70" fill="none" stroke={LN} strokeWidth={4} /></g>}
      {/* the spare wheel, lifts toward the camera */}
      <g transform={`translate(${lift * 120},${-260 - lift * 380}) scale(${1 + lift * 0.35})`} opacity={1 - clamp(lift - 0.85) * 4}>
        <ellipse cx={0} cy={0} rx={360} ry={140} fill="#2A2430" stroke={LN} strokeWidth={8} />
        <ellipse cx={0} cy={-8} rx={190} ry={74} fill="#8E8A96" stroke={LN} strokeWidth={6} />
        <ellipse cx={0} cy={-10} rx={70} ry={28} fill="#5A5664" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${Math.cos(i / 14 * 6.28) * 290},${Math.sin(i / 14 * 6.28) * 112} l${Math.cos(i / 14 * 6.28) * 50},${Math.sin(i / 14 * 6.28) * 20}`} stroke="#141016" strokeWidth={10} />)}
      </g>
      {flatOn > 0 && <g transform={`translate(0,${-260 - (1 - flatOn) * 400})`}><ellipse cx={0} cy={0} rx={360} ry={140} fill="#221C26" stroke={LN} strokeWidth={8} /><ellipse cx={0} cy={-8} rx={190} ry={74} fill="#6A6670" stroke={LN} strokeWidth={6} /><path d="M250,60 l30,-20 l10,25" stroke="#9A9AA6" strokeWidth={6} fill="none" /></g>}
      {/* lid edge at top */}
      <rect x={-780} y={-900} width={1560} height={140} rx={30} fill={mix(color, '#1a0f2e', 0.3)} stroke={LN} strokeWidth={8} />
      <rect x={-200} y={-800} width={400} height={30} rx={10} fill="#C9CED6" stroke={LN} strokeWidth={4} />
    </g>
  );
};

// ---------- phone ----------
export type PhoneMode = 'call' | 'lock' | 'bank' | 'chat' | 'photo' | 'search' | 'nosignal' | 'off' | 'app' | 'shot';
/** the grey speed-camera photo: the white car head-on, Khalid laughing at the wheel, a woman in the green shawl beside him.
 *  zoom 0..1 pushes in on the shawl; grey 0..1 how washed out it is; stamp shows the time and speed line */
export const FinePhoto: React.FC<{ f: number; w: number; h: number; zoom?: number; grey?: number; stamp?: boolean; who?: string }> = ({ f, w, h, zoom = 0, grey = 0.42, stamp = true, who = 'hudashawl' }) => {
  const z = 1 + zoom * 1.6, zx = zoom * w * 0.22, zy = zoom * h * 0.12;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#1A1C22" />
      <g transform={`translate(${-zx},${zy}) scale(${z})`}>
        <rect x={-w / 2} y={h * 0.22} width={w} height={h * 0.3} fill="#2E3036" />
        {[0, 1, 2].map((i) => <rect key={i} x={-w * 0.04} y={h * 0.3 + i * h * 0.07} width={w * 0.08} height={h * 0.03} fill="#9A9890" />)}
        <path d={`M${-w * 0.42},${h * 0.3} L${-w * 0.4},${-h * 0.1} Q${-w * 0.36},${-h * 0.3} ${-w * 0.2},${-h * 0.32} L${w * 0.2},${-h * 0.32} Q${w * 0.36},${-h * 0.3} ${w * 0.4},${-h * 0.1} L${w * 0.42},${h * 0.3} Z`} fill="#ECE8DE" stroke={LN} strokeWidth={6} />
        <clipPath id={'ws' + Math.round(w)}><path d={`M${-w * 0.33},${-h * 0.04} L${-w * 0.24},${-h * 0.27} L${w * 0.24},${-h * 0.27} L${w * 0.33},${-h * 0.04} Z`} /></clipPath>
        <path d={`M${-w * 0.33},${-h * 0.04} L${-w * 0.24},${-h * 0.27} L${w * 0.24},${-h * 0.27} L${w * 0.33},${-h * 0.04} Z`} fill="#3A4050" />
        <g clipPath={`url(#ws${Math.round(w)})`}>
          <g transform={`translate(${-w * 0.13},${h * 0.56}) scale(${h / 600})`}><Puppet look={TC.khalid} pose={{ ...EMO.happy, smile: 1, headTilt: -14 + Math.sin(f / 9) * 3, talk: 1 }} frame={f} shadow={false} /></g>
          <g transform={`translate(${w * 0.13},${h * 0.56}) scale(${h / 600})`}><Puppet look={TC[who]} pose={{ ...EMO.warm, smile: 0.7, headTilt: 8 + Math.sin(f / 23) * 2 }} frame={f} shadow={false} light={-1} /></g>
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={w * (0.05 + i * 0.03)} cy={-h * (0.045 - (i % 2) * 0.01)} r={w * 0.007} fill="#F2C14E" opacity={who.includes('shawl') ? 0.9 : 0} />)}
          <path d={`M${-w * 0.3},${-h * 0.25} L${-w * 0.05},${-h * 0.05}`} stroke="#FFF" strokeWidth={8} opacity={0.12} />
        </g>
        <rect x={-w * 0.36} y={-h * 0.02} width={w * 0.72} height={h * 0.08} fill="#D8D4CA" stroke={LN} strokeWidth={4} />
        <circle cx={-w * 0.3} cy={h * 0.13} r={w * 0.05} fill="#FFF8D8" stroke={LN} strokeWidth={4} /><circle cx={w * 0.3} cy={h * 0.13} r={w * 0.05} fill="#FFF8D8" stroke={LN} strokeWidth={4} />
        <rect x={-w * 0.1} y={h * 0.16} width={w * 0.2} height={h * 0.06} fill="#F4F0E6" stroke={LN} strokeWidth={3} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#8C8C8C" opacity={grey} style={{ mixBlendMode: 'saturation' }} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#000" opacity={0.08 + noise(f * 0.7, 3) * 0.04} />
      {stamp && <g><rect x={-w / 2} y={h / 2 - h * 0.1} width={w} height={h * 0.1} fill="#000" opacity={0.7} />
        <text x={-w / 2 + w * 0.03} y={h / 2 - h * 0.035} fontFamily="monospace" fontWeight={700} fontSize={h * 0.045} fill="#F4F0E6">02:14 AM  132 km/h  LIMIT 120</text></g>}
      <rect x={-w * 0.1} y={-h * 0.36} width={w * 0.46} height={h * 0.4} fill="none" stroke="#FFC93C" strokeWidth={4} strokeDasharray="14 10" opacity={zoom > 0 ? 0.9 : 0.35} />
    </g>
  );
};
/** the green shawl, folded, gold embroidery; ring on top when ring; open spreads it as cloth */
export const Shawl: React.FC<{ x: number; y: number; s?: number; f: number; ring?: number; open?: number }> = ({ x, y, s = 1, f, ring = 0, open = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {open > 0 ? <path d={`M-260,-40 Q0,${-90 + Math.sin(f / 12) * 10} 260,-40 L240,120 Q0,${150 + Math.sin(f / 10) * 12} -240,120 Z`} fill="#2F7A4E" stroke={LN} strokeWidth={6} />
      : <><rect x={-170} y={-40} width={340} height={90} rx={14} fill="#2F7A4E" stroke={LN} strokeWidth={6} /><rect x={-170} y={-40} width={340} height={26} rx={10} fill="#3C9160" /></>}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-140 + i * 35},10 l10,-14 l10,14 l-10,14 Z`} fill="#F2C14E" opacity={0.85 + Math.sin(f / 8 + i) * 0.15} />)}
    {open > 0 && Array.from({ length: 6 }, (_, i) => <line key={i} x1={-230 + i * 92} y1={120} x2={-236 + i * 92} y2={150} stroke="#F2C14E" strokeWidth={5} />)}
    {ring > 0 && <g transform={`translate(40,-58) scale(${ring})`}><ellipse cx={0} cy={0} rx={34} ry={14} fill="none" stroke="#F2C14E" strokeWidth={8} /><circle cx={0} cy={-16} r={10} fill="#DFF3FF" stroke={LN} strokeWidth={3} /></g>}
  </g>
);
/** a roadside speed camera on a pole; flash 0..1 */
export const SpeedCam: React.FC<{ x: number; y: number; s?: number; flash?: number }> = ({ x, y, s = 1, flash = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={-620} width={28} height={620} fill="#6E6A66" stroke={LN} strokeWidth={5} />
    <rect x={-80} y={-760} width={160} height={150} rx={12} fill="#E9A93A" stroke={LN} strokeWidth={6} />
    <rect x={-60} y={-720} width={70} height={70} rx={8} fill="#14121A" /><circle cx={-25} cy={-685} r={22} fill={flash > 0 ? '#FFF' : '#3A4A8A'} />
    <rect x={30} y={-730} width={36} height={50} rx={6} fill={flash > 0 ? '#FFFDE8' : '#B8B2A6'} />
  </g>
);
const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children: React.ReactNode }> = ({ x, y, s, c = '#FFF', a = 'middle', w = 700, o = 1, children }) =>
  <text x={x} y={y} fontFamily="'Baloo 2'" fontWeight={w} fontSize={s} fill={c} textAnchor={a} opacity={o}>{children}</text>;
/** A phone with a live screen. t: 0..1 progress for counters/reveals; items: lines that appear one by one (k = how many shown) */
export const Phone: React.FC<{ x?: number; y?: number; s?: number; f: number; mode: PhoneMode; t?: number; k?: number; items?: string[]; from?: number; to?: number; rot?: number; buzz?: number; title?: string }> = ({ x = 0, y = 0, s = 1, f, mode, t = 1, k = 9, items = [], from = 0, to = 0, rot = 0, buzz = 0, title }) => {
  const w = 420, h = 860, jx = buzz ? noise(f * 2.3, 5) * 6 : 0;
  const glowO = 0.25 + Math.sin(f / 10) * 0.05;
  const scr = (() => {
    switch (mode) {
      case 'call': {
        const ring = (f % 30) / 30;
        return <g>
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#1C2440" />
          <Txt x={0} y={-h / 2 + 110} s={30} c="#9FB0D9" w={500}>incoming call</Txt>
          <circle cx={0} cy={-90} r={90 + ring * 60} fill="none" stroke="#FF6B8A" strokeWidth={6} opacity={1 - ring} />
          <circle cx={0} cy={-90} r={90} fill="#3A2F5A" stroke="#FFF" strokeWidth={5} />
          <circle cx={0} cy={-110} r={34} fill="#C9A27A" /><path d="M-60,-20 Q0,-90 60,-20 Z" fill="#1F1A2A" /><path d="M-40,-110 Q0,-170 40,-110 L36,-60 Q0,-100 -36,-60 Z" fill="#1F1A2A" />
          <Txt x={0} y={80} s={56} w={800}>{title ?? 'Umm Khalid'}</Txt>
          
          <circle cx={-110} cy={300} r={52} fill="#E2264D" /><circle cx={110} cy={300} r={52} fill="#2FB36B" transform={`translate(0,${Math.sin(f / 4) * 4})`} />
        </g>;
      }
      case 'lock':
        return <g>
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#24264A" />
          <Txt x={0} y={-h / 2 + 170} s={110} w={600}>{title ?? '11:58'}</Txt>
          {items.slice(0, k).map((m, i) => <g key={i} transform={`translate(0,${-100 + i * 150}) scale(${E.back(clamp(i < k - 1 ? 1 : t * 3))})`}>
            <rect x={-175} y={-55} width={350} height={120} rx={26} fill="#F4F0E6" opacity={0.94} />
            <Txt x={-150} y={-18} s={24} c="#B5473C" a="start" w={800}>TRAFFIC FINE</Txt>
            <Txt x={-150} y={18} s={22} c="#2a1420" a="start" w={600}>{m.slice(0, 28)}</Txt>
            <Txt x={-150} y={46} s={22} c="#2a1420" a="start" w={600}>{m.slice(28, 56)}</Txt>
          </g>)}
        </g>;
      case 'bank': {
        const v = Math.round(from + (to - from) * E.inOut(clamp(t)));
        return <g>
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#F4F0E6" />
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={150} rx={36} fill="#2F6B55" />
          <Txt x={0} y={-h / 2 + 110} s={34} w={700}>{title ?? 'HOUSE ACCOUNT'}</Txt>
          <Txt x={0} y={-180} s={78} c={to < from ? '#B5473C' : '#2F6B55'} w={800}>{v.toLocaleString('en-US')}</Txt>
          <Txt x={0} y={-130} s={26} c="#6E6A66" w={500}>{title === 'TRAFFIC FINES' ? 'fines' : 'riyals'}</Txt>
          {items.slice(0, k).map((m, i) => <g key={i} transform={`translate(0,${-60 + i * 70})`} opacity={clamp((t * items.length - i) * 2)}>
            <rect x={-170} y={-28} width={340} height={56} rx={12} fill="#FFF" stroke="#E0D6C4" strokeWidth={3} />
            <Txt x={-150} y={10} s={24} c="#2a1420" a="start" w={600}>{m}</Txt>
            <Txt x={150} y={10} s={24} c="#B5473C" a="end" w={800}>{title === 'TRAFFIC FINES' ? 'PAID' : '-750'}</Txt>
          </g>)}
        </g>;
      }
      case 'chat':
        return <g>
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#EAE4D8" />
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={130} rx={36} fill="#2E5E7E" />
          <g transform={`translate(${-w / 2 + 90},${-h / 2 + 82})`}><clipPath id="av"><circle r={42} /></clipPath><circle r={42} fill="#E9A93A" /></g>
          <Txt x={-w / 2 + 150} y={-h / 2 + 95} s={36} a="start" w={800}>{title ?? 'Huda'}</Txt>
          {items.slice(0, k).map((m, i) => { const me = m.startsWith('>'); return <g key={i} transform={`translate(${me ? 40 : -40},${-180 + i * 120})`} opacity={clamp((t * items.length - i) * 2)}>
            <rect x={-140} y={-40} width={280} height={86} rx={20} fill={me ? '#CDEBC4' : '#FFF'} />
            <Txt x={-120} y={-6} s={21} c="#2a1420" a="start" w={600}>{m.replace('>', '').slice(0, 24)}</Txt>
            <Txt x={-120} y={24} s={21} c="#2a1420" a="start" w={600}>{m.replace('>', '').slice(24, 48)}</Txt>
          </g>; })}
        </g>;
      case 'photo':
        return <g><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#111" /><clipPath id="ph"><rect x={-w / 2 + 16} y={-h / 2 + 120} width={w - 32} height={560} /></clipPath><g clipPath="url(#ph)" transform="translate(0,-20)"><FinePhoto f={f} w={w - 32} h={560} zoom={title === 'zoom' ? t : 0} /></g><Txt x={0} y={h / 2 - 80} s={30} w={800}>FINE PHOTO</Txt></g>;
      case 'search':
        return <g>
          <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#FFF" />
          <rect x={-170} y={-h / 2 + 50} width={340} height={56} rx={28} fill="#EEE" stroke="#CCC" strokeWidth={3} /><circle cx={-140} cy={-h / 2 + 78} r={12} fill="none" stroke="#888" strokeWidth={4} />
          {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-90 + (i % 2) * 180},${-200 + Math.floor(i / 2) * 210}) scale(${E.back(clamp(t * 6 - i))})`}><clipPath id={'sg' + i}><rect x={-80} y={-90} width={160} height={180} /></clipPath><g clipPath={`url(#sg${i})`}><FinePhoto f={f} w={160} h={180} stamp={false} /></g><rect x={-80} y={-90} width={160} height={180} fill="none" stroke="#CCC" strokeWidth={3} /></g>)}
        </g>;
      case 'nosignal':
        return <g><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#1C2440" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-90 + i * 50} y={-40 - i * 40} width={34} height={60 + i * 40} rx={6} fill={i === 0 ? '#FFF' : '#4A5480'} />)}<path d="M-120,-200 L120,60" stroke="#E2264D" strokeWidth={16} strokeLinecap="round" opacity={0.6 + Math.sin(f / 6) * 0.4} /><Txt x={0} y={180} s={40} c="#9FB0D9">no signal</Txt></g>;
      case 'app':
        return <g><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#3A2F5A" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-150 + (i % 3) * 110} y={-300 + Math.floor(i / 3) * 140} width={80} height={80} rx={20} fill={['#E2264D', '#2FB36B', '#3E6FB0', '#E9A93A', '#6A55A8', '#2C8C99'][i % 6]} opacity={i === 4 ? 1 : 0.55} transform={i === 4 ? `translate(${-40 + 150 - 110},${0}) ` : ''} />)}<circle cx={0} cy={-160} r={60 + Math.sin(f / 8) * 6} fill="none" stroke="#FFF" strokeWidth={6} opacity={0.7} /></g>;
      case 'shot':
        return <g><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#0C0A12" /><rect x={-140} y={-260} width={280} height={420} rx={20} fill="#24264A" stroke="#FFF" strokeWidth={6} /><circle cx={0} cy={330} r={56} fill="#FFF" stroke="#999" strokeWidth={8} />{f % 25 < 4 && <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#FFF" opacity={0.25} />}</g>;
      default:
        return <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={36} fill="#0C0A12" />;
    }
  })();
  return (
    <g transform={`translate(${x + jx},${y}) rotate(${rot}) scale(${s})`}>
      {mode !== 'off' && <ellipse cx={0} cy={0} rx={w * 0.9} ry={h * 0.7} fill="#9FD3FF" opacity={glowO} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={52} fill="#14121A" stroke={LN} strokeWidth={8} />
      {scr}
      <rect x={-50} y={-h / 2 + 26} width={100} height={20} rx={10} fill="#14121A" />
    </g>
  );
};

// ---------- small props ----------
export const BlackBag: React.FC<{ x: number; y: number; s?: number; f: number; buzz?: number }> = ({ x, y, s = 1, f, buzz = 0 }) => (
  <g transform={`translate(${x + (buzz ? noise(f * 2.2, 2) * 5 : 0)},${y}) scale(${s})`}><path d="M-80,-20 Q-85,-50 -30,-52 L60,-50 Q90,-44 85,-10 L80,26 Q30,42 -64,32 Z" fill="#141016" stroke="#3E3646" strokeWidth={4} /><path d="M-80,-4 L85,2" stroke="#6A6670" strokeWidth={9} /></g>
);
export const Receipts: React.FC<{ x: number; y: number; s?: number; n?: number; f: number }> = ({ x, y, s = 1, n = 4, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 34 - n * 17},${-i * 6}) rotate(${(rnd(i + 3) - 0.5) * 16 + Math.sin(f / 40 + i) * 1})`}><rect x={-50} y={-70} width={100} height={140} fill="#F4F0E6" stroke={LN} strokeWidth={3} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={-36} y={-50 + j * 22} width={j === 4 ? 40 : 72} height={7} fill="#9A9AA6" />)}</g>)}</g>
);
export const Cup: React.FC<{ x: number; y: number; s?: number; f: number; steam?: boolean }> = ({ x, y, s = 1, f, steam = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-34,-50 L34,-50 L28,0 L-28,0 Z" fill="#F4F0E6" stroke={LN} strokeWidth={4} /><path d="M34,-38 q22,4 18,22 q-4,14 -22,10" fill="none" stroke={LN} strokeWidth={5} />
    {steam && [0, 1].map((i) => <path key={i} d={`M${-10 + i * 18},-60 q-12,-20 0,-40 q12,-20 0,-40`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.35 + Math.sin(f / 10 + i) * 0.2} transform={`translate(0,${-((f + i * 20) % 40) * 0.3})`} />)}</g>
);
export const Dallah: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-50,0 Q-70,-60 -30,-90 L-24,-130 Q0,-160 24,-130 L30,-90 Q70,-60 50,0 Z" fill="#E9B84A" stroke={LN} strokeWidth={5} /><path d="M40,-80 Q110,-110 120,-150" stroke="#E9B84A" strokeWidth={14} fill="none" /><path d="M40,-80 Q110,-110 120,-150" stroke={LN} strokeWidth={4} fill="none" opacity={0.6} /><circle cx={0} cy={-162} r={12} fill="#E9B84A" stroke={LN} strokeWidth={4} /><path d="M-30,-40 Q0,-30 30,-40" stroke="#FFF1C0" strokeWidth={6} fill="none" />{[0, 1].map((i) => <path key={i} d={`M${120 + i * 10},-160 q-10,-20 0,-36`} stroke="#FFF" strokeWidth={4} fill="none" opacity={0.3 + Math.sin(f / 9 + i) * 0.2} />)}</g>
);
export const Plate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={70} ry={20} fill="#F4F0E6" stroke={LN} strokeWidth={4} />{[-30, -10, 10, 30].map((d, i) => <ellipse key={i} cx={d} cy={-10} rx={14} ry={9} fill="#6E3A1E" stroke={LN} strokeWidth={2} />)}</g>
);
/** a dream house drawn like a sketch; bricks 0..1 (missing bricks fall away as it drops below 1) */
export const DreamHouse: React.FC<{ x: number; y: number; s?: number; f: number; bricks?: number; glow?: number }> = ({ x, y, s = 1, f, bricks = 1, glow = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-200} r={420} fill="#FFE3A6" opacity={0.18 * glow} />}
    <rect x={-320} y={-20} width={640} height={40} rx={20} fill="#6DBE5A" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 24 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; const gone = rnd(i * 7.3) > bricks; const fall = gone ? clamp(1 - bricks - rnd(i) * 0.3) : 0; return <rect key={i} x={-240 + c * 80 + (r % 2) * 20} y={-80 - r * 60 + fall * 300} width={76} height={56} fill={['#E39A6B', '#D98A5B', '#E9AA7B'][i % 3]} stroke={LN} strokeWidth={4} opacity={gone ? 1 - fall : 1} transform={gone ? `rotate(${fall * 40} ${-200 + c * 80} ${-50 - r * 60})` : ''} />; })}
    <path d={`M-290,-300 L0,${-500} L290,-300 Z`} fill="#B5473C" stroke={LN} strokeWidth={6} opacity={clamp(bricks * 1.4)} />
    <rect x={-40} y={-140} width={80} height={120} fill="#6E3F32" stroke={LN} strokeWidth={4} opacity={clamp(bricks * 1.6)} />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 390},-10)`}><rect x={-10} y={-120} width={20} height={120} fill="#7A4B2A" /><circle cx={0} cy={-150} r={60 + Math.sin(f / 20 + d) * 4} fill="#4E8C57" stroke={LN} strokeWidth={4} /></g>)}
  </g>
);
/** Departures board; n rows flipped to CANCELLED by c (0..3) */
export const Board: React.FC<{ x: number; y: number; s?: number; f: number; c?: number; why?: string[] }> = ({ x, y, s = 1, f, c = 0, why = [] }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-620} y={-380} width={1240} height={700} rx={20} fill="#14121A" stroke={LN} strokeWidth={8} />
    <text x={-560} y={-300} fontFamily="'Baloo 2'" fontWeight={800} fontSize={52} fill="#FFC93C">DEPARTURES ✈ GULF</text>
    {[0, 1, 2].map((i) => { const k = clamp(c - i); return <g key={i} transform={`translate(0,${-170 + i * 170})`}>
      <rect x={-580} y={-60} width={1160} height={120} rx={10} fill="#22202A" />
      <text x={-550} y={16} fontFamily="'Baloo 2'" fontWeight={800} fontSize={50} fill="#F4F0E6">{['FLIGHT 1', 'FLIGHT 2', 'FLIGHT 3'][i]}</text>
      <g transform={`scale(1,${k > 0 && k < 1 ? Math.abs(Math.cos(k * Math.PI)) : 1})`}><text x={120} y={16} fontFamily="'Baloo 2'" fontWeight={800} fontSize={50} fill={k >= 0.5 ? '#E2264D' : '#2FB36B'}>{k >= 0.5 ? 'CANCELLED' : 'ON TIME'}</text></g>
      {k >= 1 && why[i] && <text x={560} y={16} textAnchor="end" fontFamily="'Baloo 2'" fontWeight={600} fontSize={34} fill="#9FB0D9">{why[i]}</text>}
    </g>; })}
    <circle cx={560} cy={-300} r={10} fill="#E2264D" opacity={0.5 + Math.sin(f / 5) * 0.5} />
  </g>
);
/** the handwritten list on the back of a receipt; k lines shown */
export const Note: React.FC<{ x: number; y: number; s?: number; f: number; k?: number; lines?: string[] }> = ({ x, y, s = 1, f, k = 3, lines = ['Ticket ........ 1,200', 'Her mother ..... 2,500', 'Visa ........... 900'] }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${-3 + Math.sin(f / 50)})`}>
    <rect x={-420} y={-300} width={840} height={600} fill="#F4F0E6" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-380,${-200 + i * 64} L380,${-200 + i * 64}`} stroke="#C9D6E6" strokeWidth={3} />)}
    {lines.slice(0, Math.ceil(k)).map((l, i) => <text key={i} x={-360} y={-140 + i * 110} fontFamily="'Baloo 2'" fontWeight={600} fontSize={64} fill="#2B3A67" opacity={clamp(k - i)}>{l}</text>)}
  </g>
);
export const Laptop: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-130} y={-200} width={260} height={180} rx={10} fill="#14121A" stroke={LN} strokeWidth={4} />
    <clipPath id={'lp' + seed}><rect x={-118} y={-188} width={236} height={156} /></clipPath>
    <g clipPath={`url(#lp${seed})`}><g transform="translate(-50,-110)"><FinePhoto f={f + seed * 7} w={120} h={156} stamp={false} /></g>
      {[0, 1, 2].map((i) => <rect key={i} x={20} y={-170 + i * 44} width={86} height={30} rx={8} fill="#FFF" opacity={clamp(((f + seed * 13) % 90) / 20 - i)} />)}</g>
    <path d="M-160,-20 L160,-20 L180,0 L-180,0 Z" fill="#5A5664" stroke={LN} strokeWidth={4} />
    <ellipse cx={0} cy={-110} rx={200} ry={140} fill="#9FD3FF" opacity={0.12} />
  </g>
);
export const Hose: React.FC<{ x: number; y: number; f: number; dir?: number }> = ({ x, y, f, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${dir},1)`}>{Array.from({ length: 10 }, (_, i) => { const u = ((f * 2 + i * 9) % 40) / 40; return <circle key={i} cx={u * 260} cy={u * u * 120 - u * 40} r={8 - u * 5} fill="#BFE6F2" opacity={1 - u} />; })}</g>
);
export const Dunes: React.FC<{ y: number; color?: string; seed?: number; k?: number }> = ({ y, color = '#C98A4E', seed = 1, k = 0 }) => {
  const c = mix(color, '#1a0f2e', k);
  return <g>{[0, 1, 2].map((r) => <path key={r} d={`M-4000,${y + r * 60} ${Array.from({ length: 12 }, (_, i) => `Q${-3600 + i * 700},${y + r * 60 - 90 - rnd(seed + i + r * 9) * 120} ${-3250 + i * 700},${y + r * 60}`).join(' ')} L4000,${y + 3000} L-4000,${y + 3000} Z`} fill={mix(c, '#1a0f2e', 0.15 * (2 - r))} stroke={LN} strokeWidth={4} />)}</g>;
};
export const Road: React.FC<{ y: number; f: number; speed?: number; k?: number }> = ({ y, f, speed = 0, k = 0 }) => (
  <g><rect x={-4000} y={y} width={8000} height={200} fill={mix('#3A3440', '#0C0910', k)} stroke={LN} strokeWidth={4} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-4000 + ((i * 280 - f * speed * 18) % 8400 + 8400) % 8400} y={y + 92} width={140} height={14} fill="#E9D9A6" opacity={0.75} />)}</g>
);
export const Silhouette: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle cx={0} cy={-260 + Math.sin(f / 20 + seed) * 3} r={52} fill="#2E2A48" stroke="#5A6AA8" strokeWidth={5} /><path d="M-90,-190 Q0,-230 90,-190 L110,0 L-110,0 Z" fill="#2E2A48" stroke="#5A6AA8" strokeWidth={5} /><path d={`M70,-150 l${60 + Math.sin(f / 4 + seed) * 8},20`} stroke="#2E2A48" strokeWidth={26} strokeLinecap="round" /></g>
);
