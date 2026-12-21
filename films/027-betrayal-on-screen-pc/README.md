# Reel 027 Betrayal on Screen (027-betrayal-on-screen-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 93 s.
PuppetCast rebuild of old reel 027 "Betrayal on Screen" (old script on branch claude/fervent-newton-n3hiqj,
reels/027-screen-betrayal.md; kept as it is). Claimed in CLAIMS.md. Script, English lines and Instagram caption:
scripts/reels/027-betrayal-on-screen-pc.md (18 sentences, hook from frame 0: a phone lights up on a dark table,
"3:00 AM", then "I miss your voice. Tomorrow, same cafe, same table.").
Cast: Shamma (wife), Badr (husband), the stranger (only at the cafe). Twist: one of the stranger's lines is a line
Badr wrote to her before they married; the next day the stranger waits at the cafe and she never comes.
Files: kit27.tsx (reel 021-026 sets plus the new cast), shots27.tsx (23 shots), Video.tsx (timed by sentence, so it
follows the real voice), project.json (format short, room/wind beds and 50 effects anchored to English words, all
free and made in code), en_subtitles.txt (one English line per sentence: no Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 92.8 s): stills of every shot, silent 540p preview (92.9 s): 0 flashes, longest still 0.37 s.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/027-betrayal-on-screen-pc.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/027-betrayal-on-screen-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/027-betrayal-on-screen-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/027-betrayal-on-screen-pc.md
4. P=output/pc/027-betrayal-on-screen-pc
   cp films/027-betrayal-on-screen-pc/{kit27,shots27,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/027-betrayal-on-screen-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "027 Betrayal on Screen - PuppetCast reel.mp4"
   ./py flicker.py "027 Betrayal on Screen - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "027 Betrayal on Screen - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "027 Betrayal on Screen - PuppetCast reel.mp4". Keep the old 027 files, if any. Never upload to YouTube from here.
