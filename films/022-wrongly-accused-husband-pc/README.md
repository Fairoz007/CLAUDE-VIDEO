# Reel 022 The Wrongly Accused Husband (022-wrongly-accused-husband-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 75-90 s.
Rebuild of the old reel 022; the old file stays as it is. Script, English lines and Instagram caption:
scripts/reels/022-wrongly-accused-husband-pc.md (19 sentences, hook in the first 2 s: the midnight text
"See you tomorrow. Same place." pops on screen).
Files: kit22.tsx (cast Ahmed, Fatima, Majid; the reel 021 sets plus bedroom, bed, big phone, ringing jacket, office,
desk, tree), shots22.tsx (24 shots), Video.tsx (timed by sentence, so it follows the real voice), project.json
(format short, room beds and effects, free and made in code), en_subtitles.txt (one English line per sentence:
no Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 91 s): silent 540p preview, 0 flashes, longest still 0.3 s.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/022-wrongly-accused-husband-pc.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/022-wrongly-accused-husband-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/022-wrongly-accused-husband-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/022-wrongly-accused-husband-pc.md
4. P=output/pc/022-wrongly-accused-husband-pc
   cp films/022-wrongly-accused-husband-pc/{kit22,shots22,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/022-wrongly-accused-husband-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "022 The Wrongly Accused Husband - PuppetCast reel.mp4"
   ./py flicker.py "022 The Wrongly Accused Husband - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "022 The Wrongly Accused Husband - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "022 The Wrongly Accused Husband - PuppetCast reel.mp4". Keep the old 022 files. Never upload to YouTube from here.
