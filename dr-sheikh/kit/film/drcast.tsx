// DR. SHEIKH: the one cast file. Every episode imports looks from here and never re-types a colour,
// so a character is the same puppet in episode 1 and episode 25. Sheets: ../../characters/*.png
import { rnd } from '../engine/core';
import { Look } from '../engine/Puppet';

export const DR: Record<string, Look> = {
  // the ruler and healer. Indigo tent-cloth bisht, saffron trim, seven-cord agal, pearl and indigo mask. Gold strings.
  sheikh: { skin: '#B67B50', hair: 'bald', hairColor: '#4A3A34', outfit: 'robe', top: '#EFE4CC', bisht: '#1B2360', trim: '#F0BC4A', sash: '#C5562E', tools: true, hat: 'agal7', hatColor: '#F1E8D4', mask: 'sheikh', eye: '#8A5A1E', seed: 4 },
  // the same man without the mask: only the audience and, later, Layan see this face
  unmasked: { skin: '#B67B50', hair: 'bald', hairColor: '#4A3A34', outfit: 'robe', top: '#EFE4CC', bisht: '#1B2360', trim: '#F0BC4A', sash: '#C5562E', tools: true, hat: 'agal7', hatColor: '#F1E8D4', stubble: '#5A4A44', mustache: true, lines: 1, eye: '#8A5A1E', seed: 4 },
  // the girl with no strings. Never give her a `strings` prop.
  layan: { skin: '#C48B5E', hair: 'braids', hairColor: '#2A1712', outfit: 'girl', top: '#E0762E', trim: '#F6E3B4', bow: '#2FA6A0', child: true, eye: '#3B2A1A', seed: 13 },
  // captain of the Cord Guard
  thurayya: { skin: '#A56E48', hair: 'bald', hairColor: '#2A1712', outfit: 'robe', top: '#17434F', bisht: '#2A7F86', trim: '#E9D9A8', sash: '#8E2638', plate: '#C98A3C', hat: 'band', hatColor: '#E9A93A', veil: '#1E5B66', eye: '#3A2414', seed: 22 },
  // the last cord-maker, blind, Layan's grandfather
  harun: { skin: '#A8704C', hair: 'bald', hairColor: '#EFE9DD', outfit: 'robe', top: '#D9C49A', bisht: '#7A4B2A', trim: '#C98A3C', sash: '#4E6B4A', hat: 'massar', hatColor: '#6B7F5A', beard: true, mustache: true, lines: 1, eye: '#BFD0D6', seed: 31 },
  // the vizier who smiles
  faris: { skin: '#CB9468', hair: 'bald', hairColor: '#17110F', outfit: 'robe', top: '#5B1F4E', bisht: '#2B1233', trim: '#D8D2E6', sash: '#A9B63A', hat: 'massar', hatColor: '#A9B63A', goatee: true, mustache: true, eye: '#4A5A1E', seed: 27 },
  // the one at the top of the sky: the same face, a thousand years older, in robes sewn from old sky
  tentmaker: { skin: '#B67B50', hair: 'bald', hairColor: '#EDE7DC', outfit: 'robe', top: '#5E6E8C', trim: '#EADFC2', sash: '#3C4660', patches: true, hat: 'hood', hatColor: '#8C9AB4', stubble: '#EDE7DC', mustache: true, lines: 1.6, eye: '#8A5A1E', seed: 4 },
};

const SK = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
const HATS = ['#C5562E', '#2F8C86', '#7C3B7A', '#D9982E', '#3E62A8', '#A83B4E'];
const ROBES = ['#EFE4CC', '#D8C39A', '#C9D3CF', '#E3C9B0', '#CDBFD8'];
/** people of Najmara: i even = a man in robe and wrap, i odd = a woman in robe and veil */
export const najmaran = (i: number): Look => i % 2
  ? { skin: SK[i % 5], hair: 'bald', hairColor: '#2A1712', outfit: 'robe', top: ROBES[(i * 2) % 5], bisht: HATS[(i + 2) % 6], trim: '#F0D9A0', sash: HATS[(i + 4) % 6], hat: 'band', hatColor: '#E9A93A', veil: HATS[(i + 2) % 6], seed: 70 + i }
  : { skin: SK[i % 5], hair: 'bald', hairColor: rnd(i) > 0.6 ? '#8A807A' : '#1A1210', outfit: 'robe', top: ROBES[i % 5], trim: '#C98A3C', sash: HATS[(i + 1) % 6], hat: 'massar', hatColor: HATS[i % 6], beard: rnd(i * 3.1) > 0.4, mustache: true, seed: 70 + i };

/** string colours. Gold = Dr. Sheikh only. Cream = everyone tied to the sky. Layan has none. */
export const STR = { sky: '#F7EBD0', gold: '#FFC84A', tent: '#A9C4E8' };
