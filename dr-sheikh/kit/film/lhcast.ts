// THE LAST HEARTBEAT: the one cast file. Looks follow "CHARACTERS EXPLAINED" in last-heartbeat/season-1-100-episodes.md.
// Living people: never pass a `strings` prop. Sheet: dr-sheikh/characters/last-heartbeat.png
import { Look } from '../engine/Puppet';
export const LH: Record<string, Look> = {
  sheikh: { living: true, skin: '#A86F48', hair: 'bald', hairColor: '#3A2C28', outfit: 'robe', top: '#2E2F86', bisht: '#1C1B5A', trim: '#3E8FB8', sash: '#14123E', bag: true, hat: 'cloth', hatColor: '#DDBF8C', mask: 'palm', wide: 0.94, seed: 4 },
  layan: { living: true, skin: '#C48B5E', hair: 'braid1', hairColor: '#2A1712', outfit: 'girl', top: '#F07A24', trim: '#FFD98A', bow: '#2FA6A0', child: true, barefoot: true, shell: true, eye: '#3B2A1A', seed: 13 },
  salim: { living: true, skin: '#B87D55', hair: 'bald', hairColor: '#F6F2EA', outfit: 'robe', top: '#E9DCC0', trim: '#C98A3C', sash: '#C2262E', belly: true, wide: 1.36, hat: 'massar', hatColor: '#A83B3E', mustache: true, bigStache: true, lines: 0.8, eye: '#3A2414', seed: 31 },
  maysa: { living: true, skin: '#C58F68', hair: 'bald', hairColor: '#2A1712', outfit: 'robe', top: '#FBF4F4', bisht: '#EE9DB6', trim: '#C9D3E4', sash: '#B9C6DC', hat: 'circlet', hatColor: '#FFFFFF', wide: 0.9, eye: '#4A3A5A', seed: 22 },
  noura: { living: true, skin: '#B67B50', hair: 'side', hairColor: '#4A3530', outfit: 'robe', top: '#8E5A3C', bisht: '#F6BE34', trim: '#FFE7A0', sash: '#C5562E', hat: 'shawl', hatColor: '#F6BE34', grey: '#DAD7DE', wide: 0.9, lines: 0.5, eye: '#6B4420', seed: 41 },
};
const SK = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'], HATS = ['#2F8C86', '#C5562E', '#D9982E', '#3E62A8', '#7C3B7A'], ROBES = ['#EFE4CC', '#D8C39A', '#C9D3CF', '#E3C9B0'];
/** people of Nabda: even = a man, odd = a woman */
export const nabdan = (i: number): Look => i % 2
  ? { living: true, skin: SK[i % 5], hair: 'bald', hairColor: '#2A1712', outfit: 'robe', top: HATS[(i * 2) % 5], bisht: HATS[(i + 2) % 5], trim: '#F0D9A0', sash: '#E9A93A', hat: 'shawl', grey: '#2A1712', hatColor: HATS[(i + 2) % 5], wide: 0.92, seed: 70 + i }
  : { living: true, skin: SK[i % 5], hair: 'bald', hairColor: '#1A1210', outfit: 'robe', top: ROBES[(i / 2) % 4], trim: '#C98A3C', sash: HATS[(i + 1) % 5], hat: 'massar', hatColor: HATS[i % 5], beard: i % 4 === 0, mustache: true, seed: 70 + i };
