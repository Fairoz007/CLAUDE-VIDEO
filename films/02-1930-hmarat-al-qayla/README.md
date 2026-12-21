# Hmarat al-Qayla (02-1930-hmarat-al-qayla): PuppetCast film files

Gulf horror legend, 16:9, ~11 min (estimate). Script: scripts/2027-01-11/02-1930-hmarat-al-qayla.md (20 scenes, 120 sentences, Shorts A-C, description
with sources, thumbnail). Maryam, 9, in a coast village near Al Khor about seventy years ago, hears hooves and a woman
asking for water at the door while the grown-ups sleep at noon; the next day her brother Jassim is gone toward the old
dry well, and a stamp of a hoof is what keeps him from falling in. Told as a legend (يُروى); the characters are fictional.
Files: qaykit.tsx (cast, the veiled creature with hooves, heat haze, noon sun, the door from inside with its bar and
crack, street doors, the well and its mouth, child and hoof tracks, dogs, the villa and its doorbell camera),
duwkit.tsx (copied from Umm al-Duwais: the black figure, hoof prints; abaya tie darkened), darakit.tsx (copied: Barjeel
houses, GulfMap), shots.tsx (10 shot templates: Lane, Shore, Room, WellS, Legend, Prop, MapS, Card, Title, Modern),
Video.tsx (one or two shots per sentence, 136 shots, timed by part and cue word, so it follows the real voice),
project.json (sound beds and effects, free, made in code), en_subtitles.txt (English line per sentence, same order: no
Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: still passes over every shot plus fixes (about 180 stills).
No voice, no full render here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-11/02-1930-hmarat-al-qayla.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-hmarat-al-qayla/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-hmarat-al-qayla/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-11/02-1930-hmarat-al-qayla.md
4. cp films/02-1930-hmarat-al-qayla/{darakit,duwkit,qaykit,shots,Video}.tsx output/pc/02-1930-hmarat-al-qayla/remotion/src/film/
   cp films/02-1930-hmarat-al-qayla/project.json output/pc/02-1930-hmarat-al-qayla/
5. touch output/pc/02-1930-hmarat-al-qayla/.film-ready && tools/make_video.sh scripts/2027-01-11/02-1930-hmarat-al-qayla.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: every sound and cue word is checked against the English lines; if translate_en.py is run instead of step 2,
re-check them with the cue words in Video.tsx and project.json.
