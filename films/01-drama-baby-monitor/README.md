# The Baby Monitor (01-drama-baby-monitor): long cheating drama, PuppetCast film files

Fiction, 16:9, ~11 min. Script: scripts/dramas/01-drama-baby-monitor.md (23 scenes, 146 sentences, Shorts A-C,
description, thumbnail). Files: dramakit.tsx (cast, bedroom, nursery, majlis, shop, bank, phone UI, monitor),
kit21.tsx (living room, café, street, car: copied from reel 021), shots.tsx (14 shot templates), Video.tsx
(one or two shots per sentence, timed by part and cue word, so it follows the real voice timing),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed).
Checked in the cloud on an estimated (silent) timeline: three contact-sheet passes, every shot type renders.

Finish on the PC (has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/dramas/01-drama-baby-monitor.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-drama-baby-monitor/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-drama-baby-monitor/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/dramas/01-drama-baby-monitor.md
4. cp films/01-drama-baby-monitor/{kit21,dramakit,shots,Video}.tsx output/pc/01-drama-baby-monitor/remotion/src/film/
5. touch output/pc/01-drama-baby-monitor/.film-ready && tools/make_video.sh scripts/dramas/01-drama-baby-monitor.md --render
6. Deliver the long video and Shorts to Drive "Story Beyond/Instagram cheating stories" as
   "The Baby Monitor - PuppetCast drama" (not to "Pending upload": this is a cheating drama, not a history video).
