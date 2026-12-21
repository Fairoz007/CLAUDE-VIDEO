# Reel 028 The Brother Who Knew (028-brother-who-knew-pc): PuppetCast film files

Instagram cheating reel, fiction, true 9:16 vertical (drawn for 9:16, no crop or blur bars), about 96 s.
PuppetCast rebuild of old reel 028 "The Brother Who Knew" (old script on branch claude/fervent-newton-n3hiqj,
reels/028-the-brother-who-knew.md; kept as it is). Claimed in CLAIMS.md. Last reel of the 001-028 rebuild.
Script, English lines and Instagram caption: scripts/reels/028-brother-who-knew-pc.md (19 sentences, hook from frame 0:
Sultan freezes in a hotel lobby, "THE HOTEL LOBBY", his sister's husband holding another woman's hand).
Cast: Sultan (the brother), Asma (his sister), Hamad (her husband and Sultan's business partner), the other woman
(lobby only). Names changed from the old reel (Rashid, Tariq and Noura are used in reels 021, 023 and 025).
Story: the company card shows a hotel room every Thursday marked "client meeting"; Sultan gives Hamad until Friday to
tell her. Twist: on Friday Asma already holds the same statements; she knew for a month and only wanted to know whether
her brother would stay silent like everyone else.
Files: kit28.tsx (reel 021-027 sets plus the new cast, hotel lobby, company statement, laptop, key card, house door),
shots28.tsx (22 shots), Video.tsx (timed by sentence, so it follows the real voice), project.json (format short,
room/wind beds and 45 effects anchored to English words, all free and made in code), en_subtitles.txt (one English
line per sentence: no Gemini call is needed for subtitles).
Checked in the cloud on an ESTIMATED timeline (2 words/s, 96.7 s): stills of every shot, silent 540p preview (96.7 s): 0 flashes, longest still 0.47 s.

Finish on the PC (it has the Gemini key and the Drive sign-in):
1. python3 tools/gemini_tts.py scripts/reels/028-brother-who-knew-pc.md
   (if voice/028-brother-who-knew-pc holds the cloud ESTIMATE files, the tool redoes them because estimate changed)
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/028-brother-who-knew-pc/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/028-brother-who-knew-pc/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/reels/028-brother-who-knew-pc.md
4. P=output/pc/028-brother-who-knew-pc
   cp films/028-brother-who-knew-pc/{kit28,shots28,Video}.tsx $P/remotion/src/film/ && rm -f $P/remotion/src/film/shots.tsx
   cp films/028-brother-who-knew-pc/project.json $P/
5. cd $P && ./py music.py music/score.wav && ./py mix.py
   (cd remotion && node render.mjs 1 Short)        # Short only, never Long for this reel
   ffmpeg -y -i remotion/out/master-Short-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "028 The Brother Who Knew - PuppetCast reel.mp4"
   ./py flicker.py "028 The Brother Who Knew - PuppetCast reel.mp4" | head -1 && ./py motioncheck.py "028 The Brother Who Knew - PuppetCast reel.mp4" --max 1.5
6. Upload the mp4 and the Instagram caption (from the script) to Drive "Story Beyond/Instagram cheating stories" as
   "028 The Brother Who Knew - PuppetCast reel.mp4". Keep the old 028 files, if any. Never upload to YouTube from here.
