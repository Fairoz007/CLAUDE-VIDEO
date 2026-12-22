# Al-Jathoom (02-1930-jathoom-samail): PuppetCast film files

Gulf and Arab folk belief told as a legend, 16:9, ~10-11 min (the silent estimate says 10.2 min; the real voice sets it).
Script: scripts/2027-01-22/02-1930-jathoom-samail.md (20 scenes, 120 sentences, ~1,090 words, Shorts A-C, description with sources, thumbnail).
Al-jathoom (الجاثوم) is the night sitter said to sit on a sleeper's chest so he wakes and cannot move or speak. Original
fiction set in Samail, Oman, 1958: Khalfan (19) moves into his late grandfather Suleiman's upstairs room; on a Thursday
night he wakes frozen, a shadow comes from the door and sits on his chest until the dawn call; grandmother Mouza says it
visited Suleiman in the same room and teaches the old advice (right side, recite, lamp, iron under the pillow, move one
finger); the second night the lamp goes out and he breaks free by moving his little toe; uncle Saeed, back from an oil
company hospital in Bahrain, explains sleep paralysis (REM, locked muscles, the waking mind, 3 in 4 see or hear something,
about 8 in 100 people, seconds to minutes, triggers); the visits stop; forty years later grandson Hamad sees "an old man
smiling at my feet" in the same room. Ends open ("والله أعلم"): science and the grandmothers side by side.
Names are fiction; the sitter is a dark shape with two pale eyes (never a face, no gore); the Quran is a closed book on a
stand, no text; no faith or jinn is mocked. Sources: Al Jazeera (2021) on al-jathoom and sleep paralysis (citing Sleep
Foundation and MedlinePlus).

Files: jathkit.tsx (new sets: the upper room with doorway, grandfather's cane on its nail, wooden chest, fan for 1998; the
sitter; sack of dates; padlocks; rough world map; our own picture frame (not the 1781 painting); iron key; closed book on a
stand; oil company hospital; 100 people icons; timer; foot with the little toe; half-dream head; sand drawing),
jshots.tsx (BedS room shots, JProp close-ups and diagrams, SandS uncle's sand drawing, WorldS, HouseS, DawnS, JTitle),
shots.tsx + mughkit.tsx (copied from Al-Mughayyab: lanes, grove, storybook, map, cards; cast Khalfan, old Khalfan,
Suleiman, Saeed, Hamad added to MC), bahlakit, dukit, duwkit, silkit (copied kits the templates import),
Video.tsx (130 shots, one or two per sentence, timed by part and cue word so it follows the real voice), project.json
(32 beds: wind, room on the bed scenes, water by the falaj; 114 effects: whooshes on scene changes, stamps, pops on tags
and names, hits on numbers, rises when the sitter comes, creaks at the door, cane knocks, ticks, chimes at the title and
dawn; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue check (all Video.tsx and project.json cue words found in
their English lines, own script), two still passes (130 + 130). No type checker in the kit; no voice, no full render or
motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-22/02-1930-jathoom-samail.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-jathoom-samail/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-jathoom-samail/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-22/02-1930-jathoom-samail.md
4. cp films/02-1930-jathoom-samail/*.tsx output/pc/02-1930-jathoom-samail/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-jathoom-samail/project.json output/pc/02-1930-jathoom-samail/
5. touch output/pc/02-1930-jathoom-samail/.film-ready && tools/make_video.sh scripts/2027-01-22/02-1930-jathoom-samail.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
