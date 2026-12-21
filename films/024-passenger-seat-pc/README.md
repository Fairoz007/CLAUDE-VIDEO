# Reel 024 The Passenger Seat (024-passenger-seat-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 85-95 s.
New story (claimed in CLAIMS.md). Script, English lines and Instagram caption: scripts/reels/024-passenger-seat-pc.md
(18 sentences, hook from frame 0: the passenger seat slides all the way forward, though the wife is tall).
Files: kit24.tsx (cast Saeed, Huda, Lamya; reel 021-023 sets plus the car cabin, passenger seat on its rails, sun visor
with its mirror, pink hairpin, the two-sided note, house key, house front with driveway), shots24.tsx (26 shots),
Video.tsx (timed by sentence, so it follows the real voice), project.json (format short, room beds and effects, free and
made in code), en_subtitles.txt (one English line per sentence: no Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 97.9 s): silent 540p preview, 0 flashes, longest still 0.67 s.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/024-passenger-seat-pc.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/024-passenger-seat-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/024-passenger-seat-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/024-passenger-seat-pc.md
4. P=output/pc/024-passenger-seat-pc
   cp films/024-passenger-seat-pc/{kit24,shots24,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/024-passenger-seat-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "024 The Passenger Seat - PuppetCast reel.mp4"
   ./py flicker.py "024 The Passenger Seat - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "024 The Passenger Seat - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "024 The Passenger Seat - PuppetCast reel.mp4". Keep the old 024 files, if any. Never upload to YouTube from here.
