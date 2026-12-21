// Bani Bu Ali 1820-1821: this story's cast and sets, drawn in the kit's manner (dark outline, flat fill, one darker side,
// one light edge). East India Company ship, sepoys and officers of 1820, the swordsmen of Ja'alan with sword and round
// shield, the oasis town (mud houses, fort, palms, falaj), tents, field guns, gun smoke and dust, the Oman map, the
// regimental colour with its battle honour, the record book, the gift sword.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN, MC, omani } from './gulfkit';

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
const INDS = ['#A8704C', '#8E5B40', '#9A6446', '#B87D55'];
const ROBE = ['#F4F0E6', '#E9DDC4', '#E2D6BC', '#D9C7A0', '#EFE6D2'];
const MAS = ['#7C2E6B', '#2E5E7E', '#9A6B1F', '#B5473C', '#2F6B55', '#5A2E4A'];
/** Bombay sepoy of 1820: red coat, white trousers, dark turban-cap */
export const sepoy = (i: number): Look => ({ skin: ['#D49A70', '#C98A62', '#E2A882', '#B87D55', '#EDBD96'][i % 5], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#1E2A4A', '#223058', '#1A2440'][i % 3], trim: '#C8102E', bottom: '#1E2A4A', shoe: '#1A1210', hat: 'fez', hatColor: '#B5172A', mustache: true, beard: i % 4 === 1, seed: 300 + i }); // Ottoman soldier of 1893: dark blue tunic, red fez
/** a British officer: red coat with gold, white trousers, black cap */
export const officer = (i: number): Look => ({ skin: ['#E2A882', '#D49A70', '#EDBD96'][i % 3], hair: 'short', hairColor: ['#1A1210', '#3A2116', '#8A8A8A'][i % 3], outfit: 'coat', top: '#16203A', trim: '#E8B84A', bottom: '#16203A', shoe: '#1A1210', hat: 'fez', hatColor: '#B5172A', mustache: true, goatee: i % 2 === 1, seed: 320 + i }); // Ottoman officer
/** a British sailor of 1896: navy jumper, white trousers, straw hat */
export const jack = (i: number): Look => ({ skin: ['#E8B48E', '#EDBD96', '#F0C6A0', '#E2A882'][i % 4], hair: 'short', hairColor: ['#3A2116', '#5A3A22', '#8A5A2A'][i % 3], outfit: 'coat', top: '#1E2A4A', trim: '#F4F0E6', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'boater', hatColor: '#1E2A4A', mustache: i % 2 === 0, seed: 440 + i });
/** a man of the Bani Bu Ali: robe, massar, beard by seed */
export const tribe = (i: number): Look => ({ skin: SKIN[(i + 1) % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ROBE[i % ROBE.length], trim: ROBE[(i + 3) % ROBE.length], bottom: ROBE[(i + 2) % ROBE.length], hat: 'ghutra', hatColor: ['#F4F0E6', '#EDE6D6', '#C84A4A', '#F4F0E6'][i % 4], beard: rnd(i * 5.3) > 0.3, mustache: true, seed: 340 + i }); // a Qatari man of 1893: thobe, ghutra and agal
const SW = ['#5E3A26', '#6E4630', '#4E2E1E', '#7A5036'];
export const swahili = (i: number): Look => ({ skin: SW[i % SW.length], hair: 'short', hairColor: '#120C0A', outfit: 'coat', top: ['#F4F0E6', '#E9DDC4', '#D9C7A0', '#C9B07A'][i % 4], trim: '#C9A24A', bottom: '#F4F0E6', hat: 'massar', hatColor: '#F4F0E6', beard: rnd(i * 2.7) > 0.4, mustache: true, seed: 380 + i });
export const woman = (i: number): Look => ({ skin: [...SW, '#C98A62'][i % 5], hair: 'long', hairColor: '#120C0A', outfit: 'dress', top: ['#2E5E7E', '#7C2E6B', '#9A6B1F', '#2F6B55'][i % 4], bottom: ['#1E2A4A', '#4A1E3A', '#5A3A12', '#1E3A2E'][i % 4], hat: 'scarf', hatColor: ['#E9A93A', '#C2506B', '#2E5E7E', '#F4F0E6'][i % 4], seed: 400 + i });
export const BC: Record<string, Look> = {
  saif: { ...MC.sultan, top: '#3A2A22', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#8A8A8A', beard: true, seed: 361 },
  sultan: { ...MC.sultan, top: '#5A3A22', hatColor: '#8E2638', seed: 362 },
  cap: { ...officer(0), seed: 363 },
  cap2: { ...officer(1), seed: 364 },
  viceroy: { ...officer(2), hat: 'none', hairColor: '#D8D2C6', top: '#3A1A2A', seed: 365 },
  cairati: { skin: '#EDBD96', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#2B2438', trim: '#E9E2D2', bottom: '#2B2438', hat: 'none', beard: true, mustache: true, seed: 366 },
  priest: { skin: '#EDBD96', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#1E1A22', trim: '#1E1A22', bottom: '#1E1A22', hat: 'none', seed: 367 },
  clerk: { skin: '#EDBD96', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#2B2438', trim: '#E9E2D2', bottom: '#2B2438', hat: 'none', glasses: true, seed: 369 },
  yusuf: { ...swahili(1), top: '#5A2238', trim: '#E8B84A', hatColor: '#E8B84A', beard: false, seed: 370 },
  daud: { ...swahili(1), top: '#E9DDC4', hatColor: '#F4F0E6', hairColor: '#D8D2C6', beard: true, seed: 371 },
  fatuma: { ...woman(0), top: '#7C2E6B', bottom: '#4A1E3A', hatColor: '#E8B84A', seed: 372 },
  trader: { ...swahili(3), top: '#D9C7A0', seed: 373 },
  sailor: { ...sepoy(5), hat: 'none', top: '#7A4B2A', seed: 374 },
  boy: { ...swahili(0), child: true, hat: 'none', beard: false, mustache: false, seed: 375 },
  girl: { ...woman(2), child: true, seed: 376 },
  visitor: { skin: '#A8704C', hair: 'short', hairColor: '#120C0A', outfit: 'vest', top: '#F2E6CC', vest: '#2E6B55', bottom: '#3B3350', hat: 'none', seed: 377 },
  visitor2: { skin: '#E8B48E', hair: 'long', hairColor: '#8A5A2A', outfit: 'dress', top: '#C2506B', bottom: '#3B3350', hat: 'none', seed: 378 },
  oman1: { ...omani(1), hatColor: '#B5473C', beard: true, seed: 379 },
  // Zanzibar 1896
  khalid: { ...MC.sultan, top: '#2B2438', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#1A1210', beard: true, seed: 501 },
  hamad: { ...MC.sultan, top: '#5A3A22', trim: '#E8B84A', hatColor: '#E8B84A', hairColor: '#4A4A4A', beard: true, seed: 502 },
  hamoud: { ...MC.sultan, top: '#3A4A2E', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#D8D2C6', beard: true, seed: 503 },
  barghash: { ...MC.sultan, top: '#3A2A22', trim: '#E8B84A', hatColor: '#7C2E6B', hairColor: '#1A1210', beard: true, seed: 504 },
  said: { ...MC.sultan, top: '#5A2238', trim: '#E8B84A', hatColor: '#B5473C', hairColor: '#8A8A8A', beard: true, seed: 505 },
  saleh: { ...omani(3), top: '#E9DDC4', hatColor: '#C8102E', beard: true, mustache: true, seed: 506 },
  cave: { skin: '#EDBD96', hair: 'short', hairColor: '#5A3A22', outfit: 'suit', top: '#2B2438', trim: '#F4F0E6', bottom: '#2B2438', hat: 'none', mustache: true, seed: 507 },
  mathews: { skin: '#E8B48E', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'bowler', hatColor: '#F4F0E6', mustache: true, seed: 508 },
  rawson: { ...officer(2), hairColor: '#D8D2C6', beard: true, mustache: true, trim: '#F2C14E', seed: 509 },
  rodd: { skin: '#F0C6A0', hair: 'short', hairColor: '#3A2116', outfit: 'suit', top: '#3A3A4A', trim: '#F4F0E6', bottom: '#3A3A4A', hat: 'none', mustache: true, seed: 510 },
  german: { skin: '#F0C6A0', hair: 'short', hairColor: '#C9A46A', outfit: 'suit', top: '#2A2A2A', trim: '#F4F0E6', bottom: '#2A2A2A', hat: 'none', mustache: true, glasses: true, seed: 511 },
  gsailor: { ...officer(0), top: '#1A1A22', bottom: '#1A1A22', hat: 'flatcap', hatColor: '#1A1A22', seed: 512 },
  oldkhalid: { ...MC.sultan, top: '#2B2438', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#E2DCD0', beard: true, seed: 513 },
  messenger: { ...swahili(2), seed: 514 },
  clerkz: { skin: '#EDBD96', hair: 'short', hairColor: '#5A3A22', outfit: 'vest', top: '#F4F0E6', vest: '#2B2438', bottom: '#2B2438', hat: 'none', mustache: true, seed: 515 },
  // Al Wajbah 1893
  jassim: { skin: '#B87D55', hair: 'short', hairColor: '#D8D2C6', outfit: 'coat', top: '#5A3A22', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 601 },
  ahmed: { skin: '#C98A62', hair: 'short', hairColor: '#4A4A4A', outfit: 'coat', top: '#2E3A2A', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 602 },
  pasha: { skin: '#E2A882', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#16203A', trim: '#E8B84A', bottom: '#16203A', shoe: '#1A1210', hat: 'fez', hatColor: '#B5172A', mustache: true, beard: true, seed: 603 },
  effendi: { ...officer(1), hairColor: '#1A1210', seed: 604 },
  envoy: { ...officer(2), top: '#2B2438', seed: 605 },
  rival: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#9A6B1F', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#E9E2D2', mustache: true, seed: 606 },
  scribe: { skin: '#D49A70', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#3A3A4A', trim: '#E9E2D2', bottom: '#3A3A4A', hat: 'fez', hatColor: '#B5172A', glasses: true, mustache: true, seed: 607 },
  diver: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9DDC4', trim: '#E9DDC4', bottom: '#E9DDC4', hat: 'none', mustache: true, seed: 608 },
  merchant: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#C84A4A', beard: true, mustache: true, seed: 609 },
};
export const look = (k: string | number): Look => (typeof k === 'number' ? (k < 0 ? tribe(-k) : sepoy(k)) : BC[k] ?? MC[k] ?? (k.startsWith('off') ? officer(+k.slice(3) || 0) : k.startsWith('sw') ? swahili(+k.slice(2) || 0) : k.startsWith('wo') ? woman(+k.slice(2) || 0) : k.startsWith('tr') ? tribe(+k.slice(2) || 0) : k.startsWith('jack') ? jack(+k.slice(4) || 0) : sepoy(+k.replace(/\D/g, '') || 0)));

// ---------- held things ----------
/** straight Omani sword (saif) held point up; the hand is at 0,0 */
export const Sword: React.FC<{ rot?: number; s?: number; glint?: number }> = ({ rot = -10, s = 1, glint = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-7,-14 L-7,-250 L0,-282 L7,-250 L7,-14 Z" fill="#DDE3EA" stroke={LN} strokeWidth={3} strokeLinejoin="round" />
    <path d="M2,-20 L2,-250" stroke="#FFFFFF" strokeWidth={3} opacity={0.6 + glint * 0.4} />
    <rect x={-34} y={-18} width={68} height={12} rx={5} fill="#C9A24A" stroke={LN} strokeWidth={3} />
    <rect x={-7} y={-6} width={14} height={34} rx={4} fill="#5A3A22" stroke={LN} strokeWidth={3} />
    {glint > 0.05 && <circle cx={0} cy={-200} r={10 + glint * 14} fill="#FFFFFF" opacity={glint * 0.8} />}
  </g>
);
/** round shield (tirs) with a boss, carried on the left hand */
export const Shield: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = '#8A5A2A' }) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={0} r={74} fill={c} stroke={LN} strokeWidth={4} />
    <circle cx={0} cy={0} r={58} fill="none" stroke={mix(c, '#fff8ea', 0.35)} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={Math.cos(i * 1.57 + 0.78) * 40} cy={Math.sin(i * 1.57 + 0.78) * 40} r={6} fill="#C9A24A" stroke={LN} strokeWidth={2} />)}
    <circle cx={0} cy={0} r={18} fill="#C9A24A" stroke={LN} strokeWidth={3} />
    <path d="M-50,-40 A64,64 0 0 1 20,-64" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} fill="none" />
  </g>
);
/** a flintlock musket with bayonet, held upright or levelled (rot), hand at 0,0 */
export const Musket: React.FC<{ rot?: number; s?: number; bayonet?: boolean }> = ({ rot = -6, s = 1, bayonet = true }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-10,90 L-14,40 L-6,-300 L4,-300 L8,40 L12,90 Z" fill="#6A4630" stroke={LN} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-4} y={-330} width={8} height={300} fill="#8A929C" stroke={LN} strokeWidth={2} />
    {bayonet && <path d="M-2,-330 L-2,-450 L1,-462 L4,-450 L4,-330 Z" fill="#DDE3EA" stroke={LN} strokeWidth={2} />}
    <rect x={-10} y={-40} width={20} height={14} fill="#3A3A42" />
  </g>
);

// ---------- ships ----------
/** an East India Company sloop of 1820: black hull with a yellow band and gunports, three masts, square sails, red ensign */
export const Sloop: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number; furl?: boolean }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0, furl }) => {
  const hull = mix('#2A2226', '#0a0612', dark), band = mix('#E8B84A', '#3a2a40', dark), sail = mix('#F6EBD2', '#5a5470', dark);
  const bobY = Math.sin(f / 16 + seed) * 8, rock = Math.sin(f / 22 + seed) * 2;
  const mast = (mx: number, h: number, k: number) => (
    <g key={mx}>
      <rect x={mx - 9} y={-h} width={18} height={h} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
      {!furl && [0, 1, 2].map((i) => { const w = (150 - i * 30) * k, top = -h + 40 + i * 120 * k; const bulge = Math.sin(f / 18 + i + seed) * 10; return <path key={i} d={`M${mx - w},${top} L${mx + w},${top} Q${mx + w + 14},${top + 50 * k} ${mx + w},${top + 100 * k} Q${mx},${top + 100 * k + bulge} ${mx - w},${top + 100 * k} Q${mx - w - 14},${top + 50 * k} ${mx - w},${top} Z`} fill={sail} stroke={LN} strokeWidth={4} />; })}
      {furl && [0, 1, 2].map((i) => <rect key={i} x={mx - 120 + i * 20} y={-h + 50 + i * 120} width={240 - i * 40} height={22} rx={10} fill={sail} stroke={LN} strokeWidth={3} />)}
      {[0, 1, 2].map((i) => <rect key={'y' + i} x={mx - (160 - i * 30) * k} y={-h + 34 + i * 120 * k} width={(320 - i * 60) * k} height={10} fill="#5A3A2A" />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y + bobY}) scale(${s * dir},${s}) rotate(${rock})`}>
      <path d="M-560,-60 L560,-60 L470,90 L-470,90 Z" fill={hull} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-540} y={-40} width={1060} height={34} fill={band} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-440 + i * 105} y={-34} width={34} height={22} fill="#1A1216" />)}
      <path d="M520,-60 L700,-120" stroke="#5A3A2A" strokeWidth={14} strokeLinecap="round" />
      {mast(-280, 760, 0.85)}{mast(40, 900, 1)}{mast(330, 680, 0.8)}
      <path d="M-280,-760 L40,-900 L330,-680 L700,-120 M-560,-60 L-280,-760" stroke="#3A2A22" strokeWidth={3} fill="none" opacity={0.8} />
      <g transform="translate(-560,-200)"><rect x={-4} y={-120} width={8} height={160} fill="#5A3A2A" /><path d={`M0,-120 L-150,${-112 + Math.sin(f / 6) * 8} L-150,${-40 + Math.sin(f / 6) * 8} L0,-48 Z`} fill={mix('#C8102E', '#2a1020', dark)} stroke={LN} strokeWidth={3} /><rect x={-60} y={-120} width={60} height={36} fill={mix('#2B3A67', '#0a0612', dark)} /><path d="M-60,-120 L0,-84 M0,-120 L-60,-84" stroke="#F4F0E6" strokeWidth={5} /><path d="M-30,-120 L-30,-84 M-60,-102 L0,-102" stroke="#C8102E" strokeWidth={6} /></g>
    </g>
  );
};
/** a ship's boat with rowers, for landings */
export const Longboat: React.FC<{ x: number; y: number; s?: number; f: number; n?: number; looks?: Look[]; seed?: number }> = ({ x, y, s = 1, f, n = 4, seed = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 10 + seed) * 6}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => <g key={i}><circle cx={-150 + i * 100} cy={-110} r={26} fill={INDS[i % 4]} stroke={LN} strokeWidth={3} /><path d={`M${-176 + i * 100},-124 Q${-150 + i * 100},-160 ${-124 + i * 100},-124 Z`} fill="#22305A" stroke={LN} strokeWidth={3} /><rect x={-170 + i * 100} y={-90} width={40} height={60} fill="#B5302B" stroke={LN} strokeWidth={3} /><path d={`M${-150 + i * 100},-60 L${-110 + i * 100 + Math.sin(f / 6 + i) * 30},40`} stroke="#8A6A3A" strokeWidth={8} /></g>)}
    <path d="M-260,-40 L260,-40 L200,30 L-200,30 Z" fill="#7A4E32" stroke={LN} strokeWidth={5} />
    <path d="M-250,-30 L250,-30" stroke="#A8724A" strokeWidth={5} />
  </g>
);

// ---------- the oasis town ----------
/** a mud house with a parapet, a door and small windows; lit 0..1 warms the windows */
export const MudHouse: React.FC<{ x: number; y: number; s?: number; seed?: number; lit?: number; dark?: number }> = ({ x, y, s = 1, seed = 1, lit = 0, dark = 0 }) => {
  const c = mix(['#C9A070', '#BE9466', '#D2AA78'][seed % 3], '#1a0f2e', dark), w = 300 + rnd(seed) * 200, h = 220 + rnd(seed + 3) * 120;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M${-w / 2},0 L${-w / 2 + 8},${-h} L${w / 2 - 8},${-h} L${w / 2},0 Z`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${w / 2 - 60},0 L${w / 2 - 52},${-h} L${w / 2 - 8},${-h} L${w / 2},0 Z`} fill={mix(c, '#24093f', 0.22)} />
      <path d={`M${-w / 2 + 8},${-h} L${w / 2 - 8},${-h}`} stroke={mix(c, '#fff8ea', 0.4)} strokeWidth={6} />
      {Array.from({ length: Math.floor(w / 40) }, (_, i) => <path key={i} d={`M${-w / 2 + 20 + i * 40},${-h} l8,-26 l8,26 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
      {Array.from({ length: 4 }, (_, i) => <rect key={'b' + i} x={-w / 2 + 30 + i * (w / 4)} y={-h + 40} width={16} height={10} fill="#6A4A2A" />)}
      <path d={`M-40,0 L-40,-130 Q0,-170 40,-130 L40,0 Z`} fill="#5A3A22" stroke={LN} strokeWidth={4} />
      {[-w / 2 + 50, w / 2 - 110].map((wx, i) => <rect key={i} x={wx} y={-h + 80} width={40} height={50} fill={mix('#3A2A1A', '#FFC46A', lit)} stroke={LN} strokeWidth={3} />)}
      {lit > 0 && <Glow x={0} y={-80} r={220} color="#FFB04A" o={0.3 * lit} />}
    </g>
  );
};
/** the town's fort: a square keep with a round tower and crenels */
export const MudFort: React.FC<{ x: number; y: number; s?: number; dark?: number; hit?: number; f?: number }> = ({ x, y, s = 1, dark = 0, hit = 0, f = 0 }) => {
  const c = mix('#C49468', '#1a0f2e', dark), sd = mix(c, '#24093f', 0.25), lt = mix(c, '#fff8ea', 0.35);
  const cren = (x0: number, x1: number, yy: number) => Array.from({ length: Math.floor((x1 - x0) / 50) }, (_, i) => <rect key={i} x={x0 + i * 50 + 8} y={yy - 32} width={30} height={34} fill={c} stroke={LN} strokeWidth={3} />);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-420} y={-420} width={700} height={420} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={200} y={-420} width={80} height={420} fill={sd} />
      {cren(-420, 280, -420)}
      <path d="M-420,-420 L280,-420" stroke={lt} strokeWidth={7} />
      <g transform="translate(-420,0)"><rect x={-130} y={-640} width={260} height={640} rx={20} fill={c} stroke={LN} strokeWidth={6} /><rect x={60} y={-640} width={70} height={640} fill={sd} />{cren(-130, 130, -640)}<rect x={-20} y={-520} width={40} height={70} fill="#3A2A1A" /></g>
      <path d="M-120,0 L-120,-200 Q-40,-270 40,-200 L40,0 Z" fill="#4A3020" stroke={LN} strokeWidth={5} />
      {[-300, 100].map((wx, i) => <rect key={i} x={wx} y={-330} width={22} height={60} fill="#3A2A1A" />)}
      {hit > 0.01 && <g opacity={clamp(1 - hit)}>{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-100 + rnd(i) * 300} cy={-300 - hit * 200 - i * 30} r={60 + hit * 120} fill="#E9DCC4" opacity={0.5} />)}</g>}
    </g>
  );
};
/** dunes: two bands of sand ridges */
export const Dunes: React.FC<{ y: number; color?: string; seed?: number; h?: number }> = ({ y, color = '#E2B878', seed = 1, h = 160 }) => {
  const pts = Array.from({ length: 13 }, (_, i) => [-3200 + i * 533, y - h * (0.4 + rnd(seed + i) * 0.6)]);
  const d = `M-3200,${y + 1400} L-3200,${pts[0][1]} ` + pts.slice(1).map(([a, b], i) => `Q${(a + pts[i][0]) / 2},${b - h * 0.5} ${a},${b}`).join(' ') + ` L3200,${y + 1400} Z`;
  return <g><path d={d} fill={color} stroke={mix(color, '#24093f', 0.3)} strokeWidth={4} />{pts.map(([a, b], i) => <path key={i} d={`M${a - 200},${b + 30} Q${a},${b - 40} ${a + 220},${b + 60}`} stroke={mix(color, '#fff8ea', 0.35)} strokeWidth={6} fill="none" />)}</g>;
};
/** a white bell tent; lit 0..1 glows from inside */
export const Tent: React.FC<{ x: number; y: number; s?: number; lit?: number; seed?: number; open?: boolean }> = ({ x, y, s = 1, lit = 0, seed = 1, open = true }) => {
  const c = mix('#EFE8D8', '#FFD98A', lit * 0.5);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-220,0 Q-150,-120 -20,-330 L20,-330 Q150,-120 220,0 Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M20,-330 Q150,-120 220,0 L120,0 Q90,-150 20,-330 Z" fill={mix(c, '#24093f', 0.18)} />
      <rect x={-6} y={-380} width={12} height={60} fill="#5A3A2A" />
      {open && <path d="M-60,0 L0,-200 L60,0 Z" fill={mix('#3A2A1A', '#FFB04A', lit)} stroke={LN} strokeWidth={4} />}
      <path d="M-220,0 L-320,40 M220,0 L320,40" stroke="#8A7A6A" strokeWidth={4} />
      {lit > 0 && <Glow x={0} y={-90} r={260} color="#FFB04A" o={0.35 * lit} />}
    </g>
  );
};
/** a small field gun on two wheels; roll turns the wheels; fire 0..1 flash and smoke */
export const FieldGun: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; roll?: number; fire?: number }> = ({ x, y, s = 1, dir = 1, roll = 0, fire = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <path d="M-200,-40 L-40,-60 L-40,-20 Z" fill="#6A4630" stroke={LN} strokeWidth={4} />
    <path d="M-60,-90 L200,-110 L210,-80 L-60,-60 Z" fill="#3A3A42" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-50,-84 L190,-102" stroke="#8A929C" strokeWidth={4} />
    <g transform={`translate(-40,-50) rotate(${roll * 57})`}><circle r={70} fill="none" stroke="#5A3A2A" strokeWidth={14} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0,0 L${Math.cos(i * 1.047) * 66},${Math.sin(i * 1.047) * 66}`} stroke="#5A3A2A" strokeWidth={8} />)}<circle r={14} fill="#3A2A1A" /></g>
    {fire > 0.01 && fire < 1 && <g transform="translate(220,-95)"><path d={`M0,0 L${60 + fire * 80},-30 L${40 + fire * 40},0 L${70 + fire * 90},30 Z`} fill="#FFD24A" opacity={1 - fire} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={60 + fire * (120 + i * 60)} cy={-20 - i * 20 * fire} r={40 + fire * 90} fill="#E9E4DA" opacity={0.7 * (1 - fire * 0.6)} />)}</g>}
  </g>
);
/** a bank of gun smoke drifting along a line; t 0..1 builds and thins it */
export const GunSmoke: React.FC<{ x0: number; x1: number; y: number; f: number; t: number; seed?: number }> = ({ x0, x1, y, f, t, seed = 2 }) => (
  <g opacity={t <= 0 ? 0 : Math.min(1, t * 4) * (1 - clamp((t - 0.6) / 0.4) * 0.6)}>
    {Array.from({ length: 16 }, (_, i) => { const xx = x0 + ((x1 - x0) * i) / 15 + Math.sin(f / 20 + i) * 30 + t * 120; return <circle key={i} cx={xx} cy={y - rnd(seed + i) * 160 - t * 120} r={90 + rnd(i * 3) * 80 + t * 90} fill={i % 2 ? '#EEE9E0' : '#D9D2C6'} opacity={0.75} stroke="#B8AEA0" strokeWidth={3} />; })}
  </g>
);
/** dust kicked up by running men */
export const Dust: React.FC<{ x0: number; x1: number; y: number; f: number; o?: number; seed?: number }> = ({ x0, x1, y, f, o = 0.6, seed = 3 }) => (
  <g opacity={o}>{Array.from({ length: 14 }, (_, i) => { const ph = ((f / 40 + rnd(seed + i)) % 1); const xx = x0 + rnd(i * 7 + seed) * (x1 - x0); return <circle key={i} cx={xx + ph * 80} cy={y - ph * 140} r={50 + ph * 110} fill="#D8B880" opacity={0.7 * (1 - ph)} />; })}</g>
);

// ---------- papers and objects ----------
/** a regimental colour with a battle honour scroll; stitch 0..1 writes the name */
export const Colour: React.FC<{ x: number; y: number; s?: number; f: number; stitch?: number; text?: string }> = ({ x, y, s = 1, f, stitch = 1, text = 'BENI BOO ALLI' }) => {
  const wv = (k: number) => Math.sin(f / 12 + k) * 14;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-470} y={-700} width={16} height={1100} fill="#7A5A32" stroke={LN} strokeWidth={4} />
      <circle cx={-462} cy={-712} r={22} fill="#E8B84A" stroke={LN} strokeWidth={4} />
      <path d={`M-454,-690 Q-100,${-700 + wv(0)} 460,${-680 + wv(1)} L460,${-120 + wv(2)} Q-100,${-140 + wv(3)} -454,-130 Z`} fill="#E6D2A0" stroke={LN} strokeWidth={6} />
      <path d={`M-454,-690 L-140,-690 L-140,-440 L-454,-440 Z`} fill="#2B3A67" />
      <path d="M-454,-690 L-140,-440 M-140,-690 L-454,-440" stroke="#F4F0E6" strokeWidth={16} /><path d="M-297,-690 L-297,-440 M-454,-565 L-140,-565" stroke="#C8102E" strokeWidth={20} />
      <g transform="translate(160,-440)">{Array.from({ length: 14 }, (_, i) => { const a = -2.6 + i * 0.4; return <ellipse key={i} cx={Math.cos(a) * 110} cy={Math.sin(a) * 99 + 20} rx={34} ry={14} fill="#2F6B55" stroke={LN} strokeWidth={3} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 110} ${Math.sin(a) * 99 + 20})`} />; })}<path d="M-56,10 L-60,-58 L-30,-26 L0,-70 L30,-26 L60,-58 L56,10 Z" fill="#E8B84A" stroke={LN} strokeWidth={5} /></g>
      <path d={`M-300,${-250 + wv(4) * 0.5} Q100,${-290 + wv(5) * 0.5} 430,${-250 + wv(6) * 0.5} L410,${-180 + wv(6) * 0.5} Q100,${-220 + wv(5) * 0.5} -280,${-180 + wv(4) * 0.5} Z`} fill="#F2D06A" stroke={LN} strokeWidth={5} />
      <text x={65} y={-208} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={62} fill="#7A1E2E" letterSpacing={4}>{text.slice(0, Math.round(text.length * clamp(stitch)))}</text>
    </g>
  );
};
/** an open record book; hi 0..1 lights the line with the town's name */
export const Ledger: React.FC<{ x: number; y: number; s?: number; hi?: number; line?: string }> = ({ x, y, s = 1, hi = 0, line = 'BENI BOO ALLI · 1821' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-620,-380 Q-300,-420 0,-370 Q300,-420 620,-380 L620,300 Q300,260 0,310 Q-300,260 -620,300 Z" fill="#F2E6C8" stroke={LN} strokeWidth={6} />
    <path d="M0,-370 L0,310" stroke="#C9B48A" strokeWidth={8} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-560,${-300 + i * 60} L-60,${-300 + i * 60}`} stroke="#9A8A70" strokeWidth={6} strokeDasharray={`${120 + rnd(i) * 200} 30 ${60 + rnd(i + 3) * 120} 20`} />)}
    {Array.from({ length: 9 }, (_, i) => i !== 4 && <path key={'r' + i} d={`M60,${-300 + i * 60} L560,${-300 + i * 60}`} stroke="#9A8A70" strokeWidth={6} strokeDasharray={`${100 + rnd(i + 9) * 200} 30 ${80 + rnd(i + 5) * 100} 20`} />)}
    <rect x={50} y={-80} width={520} height={60} fill="#FFD24A" opacity={hi * 0.6} />
    <text x={310} y={-36} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={44} fill="#5A1E2E">{line}</text>
  </g>
);
/** the gift sword in an open velvet case */
export const SwordCase: React.FC<{ x: number; y: number; s?: number; f: number; open?: number }> = ({ x, y, s = 1, f, open = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-560} y={-170} width={1120} height={300} rx={20} fill="#5A1E2E" stroke={LN} strokeWidth={6} />
    <rect x={-520} y={-130} width={1040} height={220} rx={14} fill="#8E2638" />
    <g transform={`translate(0,-20) rotate(-90)`} opacity={open}><Sword rot={0} s={1.7} glint={(Math.sin(f / 9) + 1) / 2} /></g>
    <g transform={`translate(0,-170) rotate(${-open * 100} -560 0)`}><rect x={-560} y={-40} width={1120} height={40} rx={10} fill="#4A1624" stroke={LN} strokeWidth={5} /></g>
  </g>
);
/** a sheet of paper with lines and a seal; head is a title in English */
export const Sheet: React.FC<{ x: number; y: number; s?: number; rot?: number; head?: string; seal?: boolean; seed?: number }> = ({ x, y, s = 1, rot = 0, head, seal = true, seed = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} fill="#F2E6C8" stroke={LN} strokeWidth={5} />
    {head && <text x={0} y={-310} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={34} fill="#3A2A22">{head}</text>}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-240,${-230 + i * 56} L${120 + rnd(seed + i) * 120},${-230 + i * 56}`} stroke="#8A7A60" strokeWidth={7} />)}
    {seal && <g transform="translate(170,300)"><circle r={50} fill="#A8202E" stroke={LN} strokeWidth={4} /><circle r={30} fill="none" stroke="#D84050" strokeWidth={4} /></g>}
  </g>
);

// ---------- the map ----------
const PINS: Record<string, [number, number]> = {
  bombay: [1250, 650], muscat: [760, 80], sur: [845, 175], jinz: [872, 214], bba: [770, 330], qishm: [520, -395], rak: [445, -215],
  wadi: [800, 120], falaj: [790, 290],
};
export const pinXY = (k: string) => PINS[k];
const ROUTES: Record<string, string> = {
  bombay: 'M1250,650 C1150,420 1000,260 845,175',
  qishm: 'M520,-395 C640,-260 760,-60 845,175',
  march: 'M845,175 C830,240 800,270 790,290 L770,330',
  back: 'M790,290 C840,220 820,160 800,120 C790,100 770,90 760,80',
  rak: 'M1250,650 C1000,300 700,-80 445,-215',
};
/** the Gulf and Oman from Ras al-Khaimah to Bombay. routes: {key: 0..1} draws a route; pins: names to show; jaalan: shade */
export const OmanMap: React.FC<{ f: number; routes?: Record<string, number>; pins?: Record<string, number>; jaalan?: number; labels?: boolean }> = ({ f, routes = {}, pins = {}, jaalan = 0, labels = true }) => {
  const land = '#E6C48A', edge = '#B98A55';
  const NAME: Record<string, string> = { bombay: 'Bombay', muscat: 'Muscat', sur: 'Sur', jinz: 'Ras al-Jinz', bba: 'Bilad Bani Bu Ali', qishm: 'Qishm', rak: 'Ras al-Khaimah', wadi: 'Wadi al-Aqq', falaj: 'Falaj al-Mashaikh' };
  return (
    <g>
      <rect x={-4600} y={-3000} width={9200} height={6000} fill="#2FA3B5" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-1500 + (i % 5) * 700 + Math.sin(f / 30 + i) * 20},${-900 + Math.floor(i / 5) * 620} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
      <path d="M-4600,-3000 L4600,-3000 L4600,-260 L1800,-260 C1500,-240 1200,-250 900,-200 C700,-260 560,-420 420,-470 C200,-520 0,-560 -200,-640 C-380,-720 -480,-840 -560,-900 L-4600,-900 Z" fill={land} stroke={edge} strokeWidth={8} />
      <ellipse cx={520} cy={-430} rx={90} ry={22} fill={land} stroke={edge} strokeWidth={5} transform="rotate(-12 520 -430)" />
      <path d="M-4600,-760 L-560,-760 C-500,-640 -400,-500 -300,-380 C-220,-300 -140,-300 -90,-320 C-70,-260 -40,-180 -20,-120 C60,-100 200,-80 300,-90 C360,-140 420,-190 470,-260 C520,-160 560,-60 640,20 C720,80 800,120 860,200 C820,380 700,560 560,700 L-4600,3000 Z" fill={land} stroke={edge} strokeWidth={8} />
      {jaalan > 0.01 && <ellipse cx={790} cy={300} rx={140} ry={90} fill="#B85A3A" opacity={0.45 * jaalan} />}
      <path d="M1100,-3000 L4600,-3000 L4600,3000 L1500,3000 C1400,1300 1320,900 1250,650 C1180,420 1120,240 1060,-80 C1040,-140 1000,-200 900,-200 C1000,-400 1100,-800 1100,-2000 Z" fill={land} stroke={edge} strokeWidth={8} />
      {Object.entries(routes).map(([k, v]) => v > 0.01 && ROUTES[k] ? <path key={k} d={ROUTES[k]} fill="none" stroke={k === 'march' || k === 'back' ? '#C8102E' : '#FFF4DC'} strokeWidth={k === 'march' || k === 'back' ? 8 : 14} strokeLinecap="round" pathLength={1000} style={{ strokeDasharray: `${v * 1000} 1000` } as any} /> : null)}
      {Object.entries(pins).map(([k, v]) => v > 0.01 && PINS[k] ? <g key={k} transform={`translate(${PINS[k][0]},${PINS[k][1]}) scale(${v * (k === 'bba' || k === 'sur' || k === 'jinz' || k === 'falaj' || k === 'wadi' ? 0.45 : 1)})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={k === 'bba' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" />{labels && <text x={60} y={-60} fontFamily="Fraunces" fontWeight={900} fontSize={70} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{NAME[k]}</text>}</g> : null)}
      <text x={-1500} y={-100} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" opacity={0.75} letterSpacing={14}>ARABIA</text>
      <text x={1500} y={-500} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>INDIA</text>
      <text x={-300} y={-1100} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>PERSIA</text>
      <text x={380} y={480} fontFamily="Fraunces" fontWeight={900} fontSize={80} fill="#9A6A40" opacity={0.75} letterSpacing={8}>OMAN</text>
      <text x={-260} y={-470} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={64} fill="#EFFFF9">The Gulf</text>
      <text x={1000} y={900} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={70} fill="#EFFFF9">Arabian Sea</text>
    </g>
  );
};
