# Salama and Her Daughters (02-1930-salama-and-daughters): PuppetCast film files

Omani and Gulf sea legend told as a legend, with an original fiction story, 16:9, ~11.5 min (silent estimate at 2 words/s; the real voice sets it).
Script: scripts/2027-01-26/02-1930-salama-and-daughters.md (20 scenes, 120 sentences, ~1,255 words, Shorts A-C, description with three sources, thumbnail).
The legend: the islands سلامة وبناتها (As Salamah wa Banatiha, the Quoin Islands) off Musandam in the Strait of Hormuz were a wife and her daughters thrown into
the sea by a cruel fisherman; Salama rose as a mountain, her daughters as rocks, and she pulls ships into whirlpools (ghabba, dardour) unless the crew throws her
dates. Fiction, spring 1913: Hilal (14), a ship's boy from Sur, carries his grandmother's small palm-frond bag of dates "for Salama"; nakhuda Saif (35, compass and
printed chart) buries the pilot Bu Nasser's date sacks under the rice; at dusk off Musandam the wind dies, the current pulls the loaded boom al-Mubaraka toward the
islands and it spins in a whirlpool; Saif refuses ("row"); Hilal throws his handful, the spin slows, Saif carries up the sacks himself, the lightened ship passes;
at dawn the mountain looks like a seated woman; Saif writes one line in his log ("We gave Salama what she asked. She let us go."). Real parts: the islands and
their Kumzari names (Mumar, Didmar, Banco), strong currents at the strait mouth, the lightening explanation (Al Majalla), the Didamar lighthouse (1914, said to
be Oman's oldest), tankers today (about a fifth of the world's oil). Coda: old Hilal (76) and grandson Salim under the lighthouse in 1975. Ending open.
The cruelty is told, never shown (a raised voice, a shielding mother); nobody is drawn hurt or drowning (a splash ring only). Writers and researchers named in
the script are not drawn. No holy text shown.

Files: slkit.tsx (new: cast Hilal, grandmother, Saif, Bu Nasser, old Hilal, Salim, the fisherman, Salama, girls, sailors, Calicut porters, townsmen; sets: the
boom with a lateen sail that can hang limp, the island Salama with three rocks and a seated-woman outline that can show, the whirlpool, the khiris date bag,
thrown dates, a brass compass, a printed chart, the ship's log with an English line, the lighthouse, a tanker, a motor boat, a palm-frond hut, rice sacks, teak,
a storybook paper frame, current arrows), shots.tsx (new templates: SeaS wide sea with ship spin and whirlpool, Deck on board with a sweeping horizon when the
ship turns, Port for Sur, Calicut, Basra and Kumzar, Room, Story storybook legend, Prop close-ups, MapS with Sur, Calicut, Musandam, Basra and the route,
Strait diagram with currents, Card, Title سلامة وبناتها, Modern tankers/lighthouse/1914 build/steamship), darakit/dukit (copied: Gulf map, small boat, lantern),
Video.tsx (154 shots, one or two per sentence, timed by part and cue word so they follow the real voice), project.json (22 beds: sea, surf, room, water, wind;
118 effects: whooshes on scene changes, hits on numbers, stamps, pops on names and tags, rises on the spinning water, creaks on the turning deck, splashes on
thrown dates, gulls by day, chimes on the lighthouse, hammers on its building; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence,
same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue check (all Video.tsx and project.json cue words found in their English lines), shot lengths (none
under 1.5 s), one still per shot with a fix pass, and a final sheet. No type check, no voice, no full render or motion gate here: the Gemini key and the
Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-26/02-1930-salama-and-daughters.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-salama-and-daughters/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-salama-and-daughters/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 120.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-26/02-1930-salama-and-daughters.md
4. cp films/02-1930-salama-and-daughters/*.tsx output/pc/02-1930-salama-and-daughters/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-salama-and-daughters/project.json output/pc/02-1930-salama-and-daughters/
5. touch output/pc/02-1930-salama-and-daughters/.film-ready && tools/make_video.sh scripts/2027-01-26/02-1930-salama-and-daughters.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
