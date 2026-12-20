# The Gulf kit (templates/remotion/src/film/gulfkit.tsx)

Drawn for the approved Muscat sample; reuse and extend it. Import from `./gulfkit` in a video's shot files.

## Cast
| Look | What |
|---|---|
| `omani(i)` | Omani man: white dishdasha (`coat` outfit, white top and bottom), massar turban in one of six colours, beard by seed |
| `MC.sultan` | a ruler/imam: brown bisht with gold trim, red massar, beard |
| `MC.captain`, `MC.albuq`, `portu(i)` | Portuguese captain, commander (white beard), soldiers: coats and morion `helmet` |
| `MC.narottam` | Indian merchant: saffron `pagri`, green vest |
| `MC.daughter` | young woman with a `scarf` (headscarf) |
New hats in `engine/Puppet.tsx`: `massar` (Omani turban), `helmet` (morion), `pagri` (Indian turban), `scarf`.
For other peoples add looks in the video's own file: ghutra and agal, abaya, Ottoman fez, British pith helmet, etc.
Women are drawn modestly dressed; no romance between adults and minors, ever.

## Sets
`Rocks` (jagged Hajar ridges, one darker face), `Fort` (two round towers, crenellated wall on a rock, `flag` pt/om,
`flagUp` 0..1 to raise a flag, `dark` for dusk), `Flag`, `Galleon` (Portuguese ship, bobs and rocks),
`Dhow` (lateen sail, crew in massars, Omani red flag), `Fire` (flames and smoke), `Letter` (scroll, `ink` writes the
lines, `seal` pops the wax seal), `Cannon`, `Powder` (barrel, `wet` turns it dark), `SeaMap` (Arabia, Africa, India,
the Arabian Sea; `pin` on Muscat, `route` draws a dashed path, `mombasa` pin). Interiors: the engine's `Wall`,
`Window`, `Barrel`, `Crate`, `Desk`, `OilLamp`, `Lantern`.

## Patterns from the sample
- Opening: 3 shots in the first sentence (wide of the empire, the two forts, the insert of the letter with a stamp).
- Dialogue: one two-shot whose camera swings to whoever speaks (`Talk`), mouths moving with `talk: 1`.
- Dark card: `Strange` (an Arabic line in Cairo on black with a breathing glow) for "here the strange story begins".
- Numbers: `Big` with `count` for years, `Stamp` for the word that lands ("SECRET", "SILENT", "ONE LETTER").
