# Al-Qutrub (02-1930-qutrub-sur): PuppetCast film files

Arab folk legend told as a legend, with an original fiction story, 16:9, ~11.2 min (silent estimate at 2 words/s; the real voice sets it).
Script: scripts/2027-01-28/02-1930-qutrub-sur.md (19 scenes, 114 sentences, ~1,240 words, Shorts A-C, description with six sources, thumbnail).
The legend: القطرب (al-Qutrub), a jinn or ghoul-like being said to haunt graveyards, hide by day, come out at night and dig new graves; Western writers
likened it to a werewolf. The word: the old dictionaries' restless little creature, and the Basra grammarian Qutrub ("a qutrub of the night", Sibawayh).
The illness: in old Arabic medicine (Ibn Sina and after) qutrub is a melancholy whose sufferer flees people, wanders graves at night, pale, hollow-eyed, sores on the legs.
Fiction, Sur, Oman, summer 1951: the gravedigger Saleh (60) finds Mariam's grave scraped every morning, bare footprints to the sea; three night watches with his
grandson Khalfan (12); Sheikh Rashid the healer reads the old chapter ("look for a grieving man, not a jinn"); on night three the shape is Jum'a the fisherman,
who comes so his wife "is not alone in the dark"; he is cared for and goes back to sea. Medicine today: prolonged grief disorder (DSM-5-TR 2022, ICD-11).
Open ending: the night after, Khalfan finds small close-set tracks circling the graves and hears the sound again.
No grave is opened, no body or bone shown, no readable writing on stones; Mariam's death is told; the creature is only a hunched dark outline and tracks.

Files: qkit.tsx (cast: Saleh, Khalfan, Jum'a (thin and pale / healthy / recovering), Mariam, Sheikh Rashid, Jum'a's sister, old Khalfan, a granddaughter, a student and
teacher in Basra, a grandmother and children, women, villagers; sets: plain headstones, sand-mound graves with finger-scrape lines, the hunched night shape (Stoop),
a hurricane lantern, bare footprints with spots, small circling tracks, a shovel, Jum'a's boat filling with sand, a dhow hull on props, a dry twig, the restless bug,
an old book, cup and bread, basin, bandages, laban and dates; kept from the Umm al-Subyan kit: mud room, door, mud houses, storybook paper),
shots.tsx (templates: Yard (graveyard on the sand hill above the sea, dawn/day/dusk/night, the shape walking/digging/lifting its head, lantern, prints, tracks),
Town (beach and dhow yard, market lane, the creek, modern Sur), Room (Sheikh Rashid's room with a book shelf), Story (storybook: graves, wolf, granny, dictionary,
bug, Basra door, symptom icons, grief lines, the two manuals, split), Prop (close-ups: soil and hands, prints to the water, lantern, twig, stone, boat, cup, basin,
tracks, faces, lamp, book, shovel), MapS (Sur, Muscat, Basra, Zanzibar, India), Card, Title), darakit.tsx (copied: Gulf map), Video.tsx (146 shots, one or two
per sentence, timed by part and cue word so they follow the real voice), project.json (17 beds: wind, sea, room; 68 effects: whooshes on scene changes, pops on
names, cards and icons, hits on numbers, stamps, rises on the shape and the sound, a snapping twig, creaks, a gull, a splash; all free, made in code by sfx.py),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue words (all Video.tsx and project.json cue words found in their English lines), shot lengths (none under
1.5 s), one still per shot with a fix pass, and a final sheet. No type check, no voice, no full render or motion gate here: the Gemini key and the Drive sign-in are
only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-28/02-1930-qutrub-sur.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-qutrub-sur/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-qutrub-sur/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 114.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-28/02-1930-qutrub-sur.md
4. cp films/02-1930-qutrub-sur/*.tsx output/pc/02-1930-qutrub-sur/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-qutrub-sur/project.json output/pc/02-1930-qutrub-sur/
5. touch output/pc/02-1930-qutrub-sur/.film-ready && tools/make_video.sh scripts/2027-01-28/02-1930-qutrub-sur.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
