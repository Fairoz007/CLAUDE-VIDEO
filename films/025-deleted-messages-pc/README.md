# Reel 025 The Deleted Messages (025-deleted-messages-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 95-100 s.
PuppetCast rebuild of old reel 025 "The Deleted Messages" (old script on branch claude/fervent-newton-n3hiqj,
reels/025-deleted-messages.md; kept as it is). Claimed in CLAIMS.md. Script, English lines and Instagram caption:
scripts/reels/025-deleted-messages-pc.md (19 sentences, hook from frame 0: "restoring deleted chats" fills to 100%,
then the repair man says "six whole months").
Files: kit25.tsx (cast Mariam, Tariq, Yusuf the repair man; reel 021-024 sets plus the repair shop, bench, the big chat
phone with restore / gallery / chat screens, glass of water, gift box, baby, suitcase), shots25.tsx (27 shots),
Video.tsx (timed by sentence, so it follows the real voice), project.json (format short, room/water/wind beds and 40
effects anchored to English words, all free and made in code), en_subtitles.txt (one English line per sentence: no
Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 98.2 s): silent 540p preview, 0 flashes, longest still 0.43 s.
Note: the Arabic splitter makes 19 sentences (sentence 9 splits after "نامت؟"); en_subtitles.txt has 19 lines to match.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/025-deleted-messages-pc.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/025-deleted-messages-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/025-deleted-messages-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/025-deleted-messages-pc.md
4. P=output/pc/025-deleted-messages-pc
   cp films/025-deleted-messages-pc/{kit25,shots25,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/025-deleted-messages-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "025 The Deleted Messages - PuppetCast reel.mp4"
   ./py flicker.py "025 The Deleted Messages - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "025 The Deleted Messages - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "025 The Deleted Messages - PuppetCast reel.mp4". Keep the old 025 files, if any. Never upload to YouTube from here.
