# Umm al-Khadar wal-Leef (02-1930-umm-al-khadar-wal-leef): PuppetCast film files

Gulf folk legend told as a legend, with an original fiction story, 16:9, ~10.4 min (silent estimate at 2 Arabic words/s; the real voice sets it).
Script: scripts/2027-01-29/02-1930-umm-al-khadar-wal-leef.md (17 scenes, 104 sentences, ~1,120 words, Shorts A-C, description with three sources, thumbnail).
The legend: أم الخضر والليف, "the mother of green fronds and palm fibre", the tall woman of the palm groves whom mothers in Bahrain and the Gulf named to keep
children indoors at noon and after dark; her name read as the palm itself, palms that moan in the wind and throw moving shadows (al-Arabiya 2025); palms that
"store voices" and palms planted at the edges of the yard (Al Majalla 2026); her sister tale Hmarat al-Qayla.
Fiction, northern Bahrain, pearling summer 1948: Yousef (11) and his sister Latifa (6) live in a palm-frond hut by a grove with a spring channel; grandmother
Sharifa forbids walking past the third row. At sunset Latifa runs after her goat Zafrana; Yousef hears a voice call her name from a palm top; the grandmother
gives him a lantern ("do not follow the voice, follow the water"). Between two far palms a tall still shape with green frond hair points left; he finds Latifa two
steps from an old dry well whose palm-trunk cover has rotted: "she would not let me walk". The men cover the well; the grandmother says the tale was made to keep
children safe; science (wind in fronds, heatstroke, shadows, seeing faces). Open ending: a fresh braid of fibre and green leaf on the goat's neck that nobody tied,
still green in Yousef's box seventy years later, when his granddaughter says a tall woman by the last palm sent her in from the street.
Nobody is hurt; the creature is only a tall dark outline with frond hair, never a face; the well is a dark stone ring.

Files: grove.tsx (new: cast added to the kit table (Yousef, Latifa, Sharifa, the mother, three old men in ghutra, old Yousef, the granddaughter, a neighbour);
sets: the tall woman of the palms (Khadar: fibre gown, frond hair, dry arms that point or open), the white goat (runs, sits, rope / braid), the palm-frond hut
(arish), the old well (rotten trunks falling in / covered with stones and a mud wall), water jar, the braid and the old snapped rope, a small wooden box;
templates: Grove (rows of palms, spring channel, day/noon/dusk/night/dawn, hut, village huts, well, goat, the woman, lanterns, row tags, the voice rings from the
crowns, crying marks, moving palm shadows, modern street with one palm and cars), Pearl (pearling dhow and divers), GProp (close-ups: braid, rope, box, well
mouth, goat, jar, fronds, faces, lantern), GStory (storybook: the woman, noon/sunset, names, a mother calling children in, Hmarat al-Qayla, KHADAR + LEEF join
into a palm, wind and shadow, whispering palm, yard plan, icons, heatstroke, shadows, a face in a trunk, voice/woman/arm swaps, Latifa's flashback), GTitle),
shots.tsx (Al-Qutrub kit: Room, Card, MapS with a Bahrain pin, People and helpers; its helpers now exported), qkit.tsx, darakit.tsx (copied),
Video.tsx (141 shots, one or two per sentence, timed by part and cue word so they follow the real voice), project.json (18 beds: wind, water, sea, room;
124 effects: whooshes on scene changes, pops on names, tags and icons, hits on numbers, stamps, rises on the voice and the shape, ticks on the rows,
wood on the snapped rope and the fallen trunks, creaks on the well and the box, splashes, a gull, hammers on the stones; all free, made in code by sfx.py),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: tsc clean, cue words (all Video.tsx and project.json cue words found in their English lines),
shot lengths (none under 1.38 s), one still per shot (141) in two passes with a fix pass, and a final sheet. No voice, no full render or motion gate here:
the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-29/02-1930-umm-al-khadar-wal-leef.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-umm-al-khadar-wal-leef/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-umm-al-khadar-wal-leef/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 104.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-29/02-1930-umm-al-khadar-wal-leef.md
4. cp films/02-1930-umm-al-khadar-wal-leef/*.tsx output/pc/02-1930-umm-al-khadar-wal-leef/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-umm-al-khadar-wal-leef/project.json output/pc/02-1930-umm-al-khadar-wal-leef/
5. touch output/pc/02-1930-umm-al-khadar-wal-leef/.film-ready && tools/make_video.sh scripts/2027-01-29/02-1930-umm-al-khadar-wal-leef.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
