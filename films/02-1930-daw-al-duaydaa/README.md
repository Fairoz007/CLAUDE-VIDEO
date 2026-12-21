# Daw al-Du'ayd'a (02-1930-daw-al-duaydaa): PuppetCast film files

Kuwaiti and Gulf horror legend, 16:9, ~11 min (the silent estimate says ~12.9 min at a slow reading rate; the real
voice sets it). Script: scripts/2027-01-14/02-1930-daw-al-duaydaa.md (20 scenes, 120 sentences, ~1,200 words, Shorts
A-C, description with source, thumbnail). Bader, 10, at his family's spring camp in the northern Kuwaiti desert about
seventy years ago, watches his cousin Mubarak, 17, follow a red ember that moves away as he walks, out to the edge of a
salt flat (sabkha); the grandfather's rule ("the fire that stays is people, the fire that walks is not ours"), a fire
built high, a copper pot struck all night and Bader holding a lantern on a dune bring him back. At dawn the camel
Al-Shaqha is found stuck in the sabkha and pulled out alive. Told as a legend (يُروى); the characters are fictional.

Files: dukit.tsx (cast; dunes; black goat-hair tent; camp fire on stones; the Du'ayd'a ember that breathes, with no
smoke; camels incl. the pale young camel; kerosene lantern; copper pot struck with rings; sabkha crust with cracks and
mud; footprint lines; today's 4x4, dome tent and phone), darakit.tsx (copied: GulfMap), shots.tsx (9 shot templates:
Camp, Desert, SabkhaS, Legend, Prop, MapS, Card, Title, Modern), Video.tsx (one or two shots per sentence, 134 shots,
timed by part and cue word, so it follows the real voice), project.json (wind and room beds, 67 effects incl. the
copper pot as bell hits, all free and made in code; every cue word checked against the English lines),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check, cue check, two still passes over every shot plus
fixes (about 190 stills). No voice, no full render or motion gate here: the Gemini key and the Drive sign-in are only
on the PC. Note: the skill's checkcues.py reads only cue() calls, so it reports 0 cues for this beats-style Video.tsx;
the cue words were checked with a separate script against timeline.json.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-14/02-1930-daw-al-duaydaa.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-daw-al-duaydaa/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-daw-al-duaydaa/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-14/02-1930-daw-al-duaydaa.md
4. cp films/02-1930-daw-al-duaydaa/{darakit,dukit,shots,Video}.tsx output/pc/02-1930-daw-al-duaydaa/remotion/src/film/
   cp films/02-1930-daw-al-duaydaa/project.json output/pc/02-1930-daw-al-duaydaa/
5. touch output/pc/02-1930-daw-al-duaydaa/.film-ready && tools/make_video.sh scripts/2027-01-14/02-1930-daw-al-duaydaa.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
