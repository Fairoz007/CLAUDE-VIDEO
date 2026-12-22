# Ubar (02-1930-ubar-sands): PuppetCast film files

Arab and Omani legend told as a legend, with an original dark fiction story and the real search history, 16:9, ~11.7 min (silent estimate at 2 words/s; the real voice sets it).
Script: scripts/2027-01-25/02-1930-ubar-sands.md (20 scenes, 120 sentences, ~1,280 words, Shorts A-C, description with four sources, thumbnail).
Ubar / Wabar (وبار): the lost city of the southern sands in Bedouin tales, rich and proud, buried by a wind, left to the jinn; the Iram dhat
al-Imad link (Quran 89:6-8) told as a link most scholars reject. Fiction, Dhofar 1931: Salim (12), grandfather Musallam and cousin Ahmad
(16) find a carved wall uncovered by a storm north of Shisr; the sand sings at night; Ahmad hides a small stone incense burner; for three
days they ride back to the same wall and the first well is dry; Salim confesses, they bury it back, the dune falls silent, the way opens.
Real history: Bertram Thomas and "the road to Ubar" (1930), Philby at the Wabar craters (2 Feb 1932: black glass, iron, an impact under
250 years old), Nicholas Clapp, NASA images, Juris Zarins at Shisr and the fort in the sinkhole (Feb 1992), later views (Zarins 1996:
"a region and a people"; caravan stop; groundwater). Coda: old Salim at Shisr in 1992, "not this one". Booming dunes explained. Ending open.
No prophet drawn or named on screen; no gore; Thomas, Philby, Clapp and Zarins are generic figures, no portraits claimed.

Files: ubkit.tsx (new: cast Salim young and old, Musallam, Ahmad, the grandson, a teller, Thomas, Philby, Clapp, Zarins, the proud lord;
sets: the carved wall and half-buried tower that rise from and sink back into the sand, the ghost city, sound rings, the sand storm wall,
the incense burner, glowing caravan tracks, a frankincense tree, craters with black glass and iron, a meteor, a satellite, the satellite
image with tracks meeting at Shisr, the Shisr fort tilting into its sinkhole, Ptolemy's parchment map, a newspaper, grains on a dune
face, the well section), shots.tsx (templates from Wadi Abqar, changed: DesertS with ruin/ghost/rings/storm/burner/tracks/well/sink/suv/
riders, Legend kinds for the tale, Prop close-ups and diagrams, MapS with Shisr, Dhofar, Rub' al-Khali, Wabar and a caravan chain,
Modern desk/board/end, Title وبار), abkit/mughkit/bahlakit/dukit/duwkit/silkit/qkit/zzkit (copied kits), Video.tsx (126 shots, one or two
per sentence, timed by part and cue word so they follow the real voice), project.json (17 beds: wind, a storm, room, water; 105 effects:
whooshes on scene changes, hits on numbers, stamps, pops on names and tags, rises before the ghost city and the singing sand, thunder on
the storm and the meteor, chimes on the burner, wood on riding, a creak on the sinkhole; all free, made in code by sfx.py),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue check (all Video.tsx and project.json cue words found in their English
lines), shot lengths (none under 1.25 s), one still per shot (126) with a fix pass (sand edge on the wall, storm haze, face framing,
map and paper overlaps, the night ghost city), final sheet of 36 frames. No type check, no voice, no full render or motion gate here:
the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-25/02-1930-ubar-sands.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-ubar-sands/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-ubar-sands/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 120.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-25/02-1930-ubar-sands.md
4. cp films/02-1930-ubar-sands/*.tsx output/pc/02-1930-ubar-sands/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-ubar-sands/project.json output/pc/02-1930-ubar-sands/
5. touch output/pc/02-1930-ubar-sands/.film-ready && tools/make_video.sh scripts/2027-01-25/02-1930-ubar-sands.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
