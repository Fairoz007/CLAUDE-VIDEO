# MV Dara 1961 (01-1500-dara-ship-1961): PuppetCast film files

Script: scripts/2027-01-07/01-1500-dara-ship-1961.md (19 scenes, 118 sentences).
Files: darakit.tsx (cast and sets), shots.tsx (shot templates), Video.tsx (one or two shots per sentence),
en_subtitles.txt (English line per sentence, same order: lets the PC skip the Gemini translation call).

Finish on a machine with the Gemini key and the Drive sign-in:
1. python3 tools/gemini_tts.py scripts/2027-01-07/01-1500-dara-ship-1961.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-dara-ship-1961/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-dara-ship-1961/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-07/01-1500-dara-ship-1961.md
4. cp films/01-1500-dara-ship-1961/{darakit,shots,Video}.tsx output/pc/01-1500-dara-ship-1961/remotion/src/film/
5. touch output/pc/01-1500-dara-ship-1961/.film-ready && tools/make_video.sh scripts/2027-01-07/01-1500-dara-ship-1961.md --render
