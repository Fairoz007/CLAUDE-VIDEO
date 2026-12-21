# Bu Darya (02-1930-bu-darya-sea-call): PuppetCast film files

Omani/Gulf horror legend, 16:9, ~10.5 min. Script: scripts/2027-01-08/02-1930-bu-darya-sea-call.md (20 scenes,
124 sentences, Shorts A-C, description with sources, thumbnail). A boy from Sur hears his drowned father's voice
call from the sea on his first pearling season. Told as a legend (يُروى); the characters are fictional.
Files: bukit.tsx (cast, pearling dhow, rail, mast, fog, rings, the creature's hands and eyes, under-water diver,
oyster bed, props), darakit.tsx (copied from the Dara film: Under, Barjeel, GulfMap), shots.tsx (11 shot
templates), Video.tsx (one or two shots per sentence, timed by part and cue word, so it follows the real voice),
project.json (sound beds and effects, free, made in code), en_subtitles.txt (English line per sentence, same order:
no Gemini translation call needed), metadata.md (titles, tags, Short titles).
Checked in the cloud on an estimated (silent) timeline: two contact-sheet passes (70 stills), every shot type renders.
No voice, no full render here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-08/02-1930-bu-darya-sea-call.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-bu-darya-sea-call/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-bu-darya-sea-call/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-08/02-1930-bu-darya-sea-call.md
4. cp films/02-1930-bu-darya-sea-call/{darakit,bukit,shots,Video}.tsx output/pc/02-1930-bu-darya-sea-call/remotion/src/film/
   cp films/02-1930-bu-darya-sea-call/project.json output/pc/02-1930-bu-darya-sea-call/
5. touch output/pc/02-1930-bu-darya-sea-call/.film-ready && tools/make_video.sh scripts/2027-01-08/02-1930-bu-darya-sea-call.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
