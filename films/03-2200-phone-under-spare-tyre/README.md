# The Phone Under the Spare Tyre (03-2200-phone-under-spare-tyre): PuppetCast film files

Long cheating drama, fiction, 16:9, about 11 minutes. Script: scripts/2027-01-08/03-2200-phone-under-spare-tyre.md
(20 scenes, 135 sentences, Shorts A/B/C cut from scenes 6, 9 and 15, description and thumbnail in the script).
Files: tyrekit.tsx (cast and sets), shots.tsx (15 shot templates), Video.tsx (one to three shots per sentence),
project.json (sound beds and effects, free, made in code), en_subtitles.txt (English line per sentence, same order:
lets the PC skip the Gemini translation call).
Drawn and checked on stills in a cloud session against an ESTIMATED timeline; every shot is timed by sentence and
cue word, so it follows the real voice.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/2027-01-08/03-2200-phone-under-spare-tyre.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/03-2200-phone-under-spare-tyre/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/03-2200-phone-under-spare-tyre/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-08/03-2200-phone-under-spare-tyre.md
4. cp films/03-2200-phone-under-spare-tyre/{tyrekit,shots,Video}.tsx output/pc/03-2200-phone-under-spare-tyre/remotion/src/film/
   cp films/03-2200-phone-under-spare-tyre/project.json output/pc/03-2200-phone-under-spare-tyre/
5. cd output/pc/03-2200-phone-under-spare-tyre && ./py checkcues.py && cd ../../..
6. touch output/pc/03-2200-phone-under-spare-tyre/.film-ready && tools/make_video.sh scripts/2027-01-08/03-2200-phone-under-spare-tyre.md --render
