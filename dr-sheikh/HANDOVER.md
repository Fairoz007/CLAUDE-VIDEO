# Dr. Sheikh: The Last Heartbeat – handover for a new session (2026-12-27)

Read this first, then `CLAUDE.md` (repo root) and `skills/storybeyond-puppetcast/SKILL.md`.
Branch: **`claude/modest-rubin-2zbcti`** (develop and push only here; no pull request unless Fairoz asks; `main` untouched).

## Where everything stands

- **Season 1 = 100 episodes.** All 100 scripts and all 100 drawn films are done and committed
  (`dr-sheikh/last-heartbeat/episodes/epNNN-*.md` + `epNNN/film/`). Story source: `dr-sheikh/last-heartbeat/season-1-100-episodes.md`.
- **Finished videos: Episodes 1–38** (long 16:9 video + 12 vertical Shorts each), all in Google Drive, logged in `dr-sheikh/PROGRESS.md`.
  Episode 39: the long video is in its Drive folder; its 12 Shorts were not cut when the old session was stopped, so the new session
  renders only them (`SHORTSONLY="39"`). The next episode is always the first one without a row in `PROGRESS.md`.
- Episodes 1–16: ElevenLabs voices. **Episodes 17+: Kokoro voices** (free, offline), approved by Fairoz 2026-12-25:
  narrator `bm_george` (Narrator One), Sheikh `am_michael`, Layan `af_bella`, Salim `bm_fable`; the full cast is in `dr-sheikh/tools/kokoro_ep.py`.
  "Sheikh" is spoken with the Arabic kh (phoneme fix `ʃˈeɪk -> ʃˈeɪx` in `kokoro_voice.py`); Fairoz approved it.
- Episode length with Kokoro is about 8–10 minutes (a little under the 10–15 asked; Fairoz has not asked to change it).

## Google Drive

- Folder **Dr. Sheikh** (https://drive.google.com/drive/folders/1bHgaaz3_RphSAXZLkyf-4vbuLeMU_NKa), one folder per episode "Episode N - Title" with `Shorts/`.
- **Dr. Sheikh / Pending upload** = everything not yet on YouTube:
  `Long videos/`, `Shorts/` (named "Ep NN - short-KK-....mp4"), `Upload info (titles, descriptions, tags, thumbnail prompts)/`
  (one `upload-info-epNNN.txt` per episode), and `characters-for-gemini.jpg`.
  At handover it held: Episode 38 (long + Shorts), and the Shorts not yet uploaded for Episodes 11–17 (see the JSON below) and 18–38.
- What is on YouTube is kept in `dr-sheikh/notes/youtube-uploaded-2026-12-27.json`
  (long videos 1–37 uploaded; Shorts: all of 1–10, part of 11–17). Update it after reading the channel, then run
  `cd dr-sheikh/tools && python3 drive_unpend.py ../notes/youtube-uploaded-2026-12-27.json` (moves uploaded files back to their episode folder)
  and `python3 drive_pending.py move ../notes/youtube-uploaded-2026-12-27.json` (moves new not-uploaded files in). Nothing is ever deleted.
- Drive sign-in: `~/.config/story-beyond/drive_client.json` + `drive_token.json` (scope drive.file). **They are not in the repo**:
  a new container needs Fairoz to sign in again with `python3 dr-sheikh/tools/drive_push.py url` then `code "<address>"`.
- YouTube channel **The Masked Sheikh** is readable through the Windsor.ai connector (youtube account `274413`; fields video_title,
  privacy_status, published_at). Its daily quota can run out; it resets at midnight Pacific.

## How to resume production (Episode 40 onwards, or 39)

1. One-time set-up in the new container:
   - Kokoro: `python3 -m venv $S/kok/v && $S/kok/v/bin/pip install kokoro-onnx soundfile pocketsphinx`, then download into `$S/kok/`
     (huggingface.co is blocked; GitHub works):
     `https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx` and `.../voices-v1.0.bin`.
   - PuppetCast render kit at `~/.puppetcast/` (see the skill's set-up steps); Drive sign-in as above.
   - `export S=$HOME/drsheikh-work; mkdir -p $S`
   - Write `$S/env` with `export S=...`, `export TRAILER="<this session's Co-Authored-By and Claude-Session lines>"` and, only if a long video is
     already in Drive without its Shorts, `export SHORTSONLY="39"`; run `. $S/env` before every run.
2. Run: `bash dr-sheikh/tools/run/run.sh 40 100 >> $S/run.log 2>&1` (as a background task; it stops after 2 hours, then start it
   again from the next episode not done – finished pieces are kept). Per episode it: voices with Kokoro (`kokoro_ep.py`) → `prep_ep.sh`
   (film, timing, sound list, music, mix; READY only if `out/mix.wav` exists) → `finish_ep.sh` (render long + vertical, cut 12 Shorts,
   flash and still checks) → `titles.py` → `drive_push.py push N` → `drive_pending.py move` → PROGRESS row → commit/push.
   It voices the next episode while the current one renders. Stop with `touch $S/stop-run`.
3. After each delivered episode: `bash dr-sheikh/tools/run/chk.sh NNN long` and `... shorts`, look at `$S/chkNNN/long.jpg` and `shorts.jpg`,
   run `flicker.py` on the long video and every Short. A flash value above 12 that is a **one-frame dropout** (people or background vanish
   for one frame) is a render glitch: fix with ffmpeg `freezeframes` (two inputs, `-filter_complex`) into `...-fixed.mp4`, check, upload with
   `drive_push.py push N`, and tell Fairoz which files are "-fixed". Moustache shakes, dust and sand are not glitches.
4. Disk: under 8 GB free, run `python3 dr-sheikh/tools/drive_clean.py <episodes>` (removes local copies only when Drive, including
   Pending upload, has the same name, size and MD5; Fairoz approved this).

Since 2026-12-27 `run.sh` uses a voice already saved in `epNNN/voice.flac`, gives no PROGRESS row until Drive has the files, and keeps rendering
without a Drive sign-in (`run.sh deliver` sends what waits). `drive_push.py` refuses a sign-in that cannot see the real Dr. Sheikh folder.
Do not edit `run.sh` while it runs.

Known fixes already in: sound effects boom/stone/crack exist (`dr-sheikh/kit/sfx/`); all sound cues 30–100 point at words in their lines;
renderer retries a piece with a flash (`TRIES=3`); Episode 19 horn fixed.

## Upload help for Fairoz

- `dr-sheikh/notes/prompt-chrome-thumbnails-and-schedule.md` and the shorter prompt (last given in chat) for **Claude in Chrome**:
  finds every video whose title is still a file name, makes thumbnails in Gemini from `upload-info-epNNN.txt`, sets title/description/tags,
  and schedules: Episode N on 8 Jan 2027 + (N − 16) days, Shorts the same day, Short K at episode time + K hours.
- `dr-sheikh/notes/youtube-studio-advice-2026-12-25.md`, `prompt-improve-titles-and-tags.md`.
- Malayalam edition (separate project, other chat): `dr-sheikh/notes/malayalam-series-full-prompt.md`,
  starter zip `output/dr-sheikh/dr-sheikh-malayalam-starter-small.zip` (not in git).

## Open questions for Fairoz

- Episodes 27 and 28: please upload the "-fixed" files (the originals had one-frame glitches). Both "-fixed" long videos are uploaded already.
- Music: only Episodes 1–4 have the made-in-code score mixed in; 5 onwards have wind and effects only (`project.json` has no `music`). Kept the same; add it?
- Episode length (8–10 min with Kokoro): keep, or slow the voices for 10+ minutes?
- Episodes 7–10: the leftover Shorts were matched by number; Fairoz may want to check them.

## Never do

- Never upload to YouTube or change videos there yourself (Fairoz uploads; prompts are for Claude in Chrome). Never delete a finished video
  or any Drive file (only move). Never add/rotate keys or commit a key (check staged diffs for `GOCSPX-`, `AQ.Ab`, `sk_...`).
  Never put the user's email or personal data in outside requests.
- Never bring back retired styles; video style is `skills/storybeyond-puppetcast` only.
- Story rules: no strings/rods/puppet stage, no blood/deaths, sand soldiers have no faces, Layan never injured, no religious content,
  no Judgement Day signs; lamp count at end = 100 − episode number. Season 2 only after Fairoz reviews Season 1.
- ElevenLabs: do not switch between free accounts to get past limits. Do not use Gemini voices.
- Commits end with the Co-Authored-By and Claude-Session lines; push only to `claude/modest-rubin-2zbcti`.
