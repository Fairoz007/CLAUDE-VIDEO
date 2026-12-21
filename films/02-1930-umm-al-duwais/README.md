# Umm al-Duwais (02-1930-umm-al-duwais): PuppetCast film files

Gulf/Emirati horror legend, 16:9, ~11 min (estimate). Script: scripts/2027-01-10/02-1930-umm-al-duwais.md (20 scenes,
120 sentences, Shorts A-C, description with sources, thumbnail). Rashid, 19, walks home alone through the palm groves
near Ras Al Khaimah after a wedding, smells incense where there is no house, and meets a beautiful woman in a black
abaya; his grandmother Moza's three rules (say the name of God, look at the ground, do not run) save him. Told as a
legend (يُروى); the characters are fictional.
Files: duwkit.tsx (cast, palm grove, falaj, incense smoke, the woman with hem, hooves, sickle and crone face, hoof
prints, mosque, palm huts, burner, coffee pot, drums), darakit.tsx (copied from the Dara film with a Ras Al Khaimah pin:
Barjeel, GulfMap), shots.tsx (10 shot templates: Lane, Village, Room, Wedding, Fireside, Legend, Prop, MapS, Card,
Title), Video.tsx (one or two shots per sentence, 135 shots, timed by part and cue word, so it follows the real voice),
project.json (sound beds and effects, free, made in code), en_subtitles.txt (English line per sentence, same order: no
Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: two still passes (178 stills, one per shot plus the fixes).
No voice, no full render here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-10/02-1930-umm-al-duwais.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-umm-al-duwais/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-umm-al-duwais/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-10/02-1930-umm-al-duwais.md
4. cp films/02-1930-umm-al-duwais/{darakit,duwkit,shots,Video}.tsx output/pc/02-1930-umm-al-duwais/remotion/src/film/
   cp films/02-1930-umm-al-duwais/project.json output/pc/02-1930-umm-al-duwais/
5. touch output/pc/02-1930-umm-al-duwais/.film-ready && tools/make_video.sh scripts/2027-01-10/02-1930-umm-al-duwais.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: every sound and cue word is checked against the English lines; if translate_en.py is run instead of step 2,
re-check them with the cue words in Video.tsx and project.json.
