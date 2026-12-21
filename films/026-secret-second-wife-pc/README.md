# Reel 026 The Secret Second Wife (026-secret-second-wife-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 90 s.
PuppetCast rebuild of old reel 026 "The Secret Second Wife" (old script on branch claude/fervent-newton-n3hiqj,
reels/026-secret-second-wife.md; kept as it is). Claimed in CLAIMS.md. Script, English lines and Instagram caption:
scripts/reels/026-secret-second-wife-pc.md (19 sentences, hook from frame 0: the red REGISTERED court letter slams in
with "FROM A COURT", then the marriage contract with "ABDULLAH" on it).
Files: kit26.tsx (cast Hessa, Abdullah, the postman; reel 021-025 sets plus the court letter and seal, marriage
contract / lease papers, transfer slips, the open suitcase that takes the papers on top, the desk drawer, the family
court, the THU calendar page), shots26.tsx (23 shots), Video.tsx (timed by sentence, so it follows the real voice),
project.json (format short, room/wind beds and 47 effects anchored to English words, all free and made in code),
en_subtitles.txt (one English line per sentence: no Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 90.2 s): silent 540p preview, 0 flashes, longest still 0.20 s.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/026-secret-second-wife-pc.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/026-secret-second-wife-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/026-secret-second-wife-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/026-secret-second-wife-pc.md
4. P=output/pc/026-secret-second-wife-pc
   cp films/026-secret-second-wife-pc/{kit26,shots26,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/026-secret-second-wife-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "026 The Secret Second Wife - PuppetCast reel.mp4"
   ./py flicker.py "026 The Secret Second Wife - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "026 The Secret Second Wife - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "026 The Secret Second Wife - PuppetCast reel.mp4". Keep the old 026 files, if any. Never upload to YouTube from here.
