# Esmeralda 1503 (01-1500-esmeralda-1503): PuppetCast film files

History, 16:9, ~10.7 min (estimate). Script: scripts/2027-01-09/01-1500-esmeralda-1503.md (20 scenes, 119 sentences,
Shorts A-C, description with sources, thumbnail). In 1503 fishermen on Al Hallaniyah (Oman) warned Vicente Sodre,
Vasco da Gama's uncle, of a storm; he refused to move his ship and the Esmeralda sank with him. Found 1998, dug
2013-2015 with Oman's Ministry of Heritage and Culture: the oldest known ship's bell, the Indio coin, the oldest known
mariner's astrolabe. Living researchers are named, never drawn.
Files: eskit.tsx (cast, island, bell, coin, disc, stone shot, anchor, chest, throne, map, research boat, lab screen),
darakit.tsx (copied from the Dara film: Under, Diver), shots.tsx (12 shot templates), Video.tsx (one or two shots per
sentence, timed by part and cue word, so it follows the real voice), project.json (sound beds and effects, free, made in
code), en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: two still passes (74 stills). No voice, no full render here:
the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-09/01-1500-esmeralda-1503.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-esmeralda-1503/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-esmeralda-1503/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-09/01-1500-esmeralda-1503.md
4. cp films/01-1500-esmeralda-1503/{darakit,eskit,shots,Video}.tsx output/pc/01-1500-esmeralda-1503/remotion/src/film/
   cp films/01-1500-esmeralda-1503/project.json output/pc/01-1500-esmeralda-1503/
5. touch output/pc/01-1500-esmeralda-1503/.film-ready && tools/make_video.sh scripts/2027-01-09/01-1500-esmeralda-1503.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
