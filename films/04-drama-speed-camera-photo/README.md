# The Speed Camera Photo (04-drama-speed-camera-photo): PuppetCast film files

Long cheating drama, fiction, 16:9, about 11 minutes. Script: scripts/dramas/04-drama-speed-camera-photo.md
(19 scenes, 135 sentences, Shorts A/B/C cut from scenes 6, 7 and 13, description and thumbnail in the script).
Files: camkit.tsx (cast, white car, speed camera, the grey fine photo, the green-and-gold shawl), shots.tsx (shot
templates, grown from the Spare Tyre film's), Video.tsx (one to three shots per sentence), project.json (sound beds and
effects, free, made in code), en_subtitles.txt (English line per sentence, same order: lets the PC skip the Gemini
translation call), metadata.md (titles, description, tags, Short titles ready to paste).
Drawn and checked on stills in a cloud session against an ESTIMATED timeline (2 words/s, 11.4 min); every shot is timed
by sentence and cue word, so it follows the real voice. Not rendered in full and no motion gate yet: render.sh runs it.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/dramas/04-drama-speed-camera-photo.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/04-drama-speed-camera-photo/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/04-drama-speed-camera-photo/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/dramas/04-drama-speed-camera-photo.md
4. cp films/04-drama-speed-camera-photo/{camkit,shots,Video}.tsx output/pc/04-drama-speed-camera-photo/remotion/src/film/
   cp films/04-drama-speed-camera-photo/project.json output/pc/04-drama-speed-camera-photo/
5. touch output/pc/04-drama-speed-camera-photo/.film-ready && tools/make_video.sh scripts/dramas/04-drama-speed-camera-photo.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Like the other long cheating dramas, it can also go to Drive "Story Beyond/Instagram cheating stories" as a
   PuppetCast version. Then add it to PROGRESS.md. Never upload to YouTube from here.
