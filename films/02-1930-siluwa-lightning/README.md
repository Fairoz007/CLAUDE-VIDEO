# The Si'luwa (02-1930-siluwa-lightning): PuppetCast film files

Gulf and Arab folk legend, 16:9, ~11 min (the silent estimate says 10.9 min; the real voice sets it). Script: scripts/2027-01-18/02-1930-siluwa-lightning.md
(20 scenes, 120 sentences, 1,182 words, Shorts A-C, description with source, thumbnail). The si'luwa is the she-ghoul of
Arab desert lore, said to take a woman's shape and marry men; old lore tells of Amr ibn Yarbu', whose si'luwa wife left
their children when she saw lightning over her land ("أمسك بنيك عمرو إني آبق، برق على أرض السعالي آلق"). A hundred years
ago in the Gulf desert, the young herder Hamad finds Sa'da alone at the stranger's well, with no footprints around her,
and marries her. Her one condition: never let her see the lightning. Seven years and two children later, in the first
rain after a drought, little Amer opens the tent door; she sees the lightning, kisses the children, tells Amer "tell your
father to hold his children, I have seen lightning over my land", and walks into the storm. Her tracks turn from a
woman's feet into hoof marks, then nothing. Ending: Amer at ninety in a modern house hears her song from the desert on a
night of lightning; in the morning there are a woman's footprints under the window, coming and going back. Told as a
legend (يُروى); the characters are fictional. Source: Wikipedia, "Sila (mythology)".

Files: silkit.tsx (cast: Hamad, Sa'da in black with eyes that catch the fire, Umm Hamad, Bu Saif, Amer, Zaina, grown and
old versions, Amr ibn Yarbu'; sets: the stranger's well, lightning bolt and flash, rain, the song as rising strange letters,
footprints that turn into hoof marks, the tent doorway from inside with a flap that opens and closes, camp dogs, a modern
Gulf room with a window), dukit.tsx and darakit.tsx (copied from Daw al-Du'ayd'a: dunes, black tent, camp fire, camels,
lantern; GulfMap), shots.tsx (10 shot templates: Camp, Desert, Door, Legend, Prop, MapS, Card, Title, Home), Video.tsx
(one or two shots per sentence, 131 shots, timed by part and cue word, so it follows the real voice), project.json
(8 beds of wind, rain and room; 72 effects: whooshes, thunder on every strike, stamps, pops, hits, door creaks, the song as
chimes, rises; all free and made in code), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check (tsc clean), cue check (all 102 cue words found in their
English lines, own script), a still per shot (131) plus two fix passes. No voice, no full render or motion gate here: the
Gemini key and the Drive sign-in are only on the PC. The skill's checkcues.py reads only cue() calls, so it reports 0 cues
for this beats-style Video.tsx; the cue words were checked with a separate script.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-18/02-1930-siluwa-lightning.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-siluwa-lightning/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-siluwa-lightning/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-18/02-1930-siluwa-lightning.md
4. cp films/02-1930-siluwa-lightning/{silkit,dukit,darakit,shots,Video}.tsx output/pc/02-1930-siluwa-lightning/remotion/src/film/
   cp films/02-1930-siluwa-lightning/project.json output/pc/02-1930-siluwa-lightning/
5. touch output/pc/02-1930-siluwa-lightning/.film-ready && tools/make_video.sh scripts/2027-01-18/02-1930-siluwa-lightning.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
