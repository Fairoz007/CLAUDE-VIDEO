# Dr. Sheikh: The Last Heartbeat – full handover for a new session (2026-12-27, 10:45 UTC)

Fairoz calls the session that wrote this "a perfect session": the new one must work **exactly the same**. Nothing may be
missed, lost, deleted or overwritten. Read this whole file, then `CLAUDE.md` (repo root), `skills/storybeyond-puppetcast/SKILL.md`,
and `dr-sheikh/last-heartbeat/season-1-100-episodes.md`.

- Repo `fairoz007/claude-video`, branch **`claude/modest-rubin-2zbcti`**: develop and push only here, no pull request unless asked, `main` untouched.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and the `Claude-Session: <session link>` line.
  Before each commit check the staged diff has no keys (`git diff --cached | grep -a -c "GOCSPX-\|AQ\.Ab\|sk_[a-z0-9]\{20\}"` must be 0,
  apart from this file and `tools/run/run.sh`, which only contain that search pattern).

## 1. Where every episode stands (stopped on Fairoz's order at 10:30 UTC)

| Episodes | State |
|---|---|
| 1–38 | Finished: long 16:9 video + 12 vertical Shorts each, in Google Drive, logged in `dr-sheikh/PROGRESS.md`. 1–16 ElevenLabs voices, 17–38 Kokoro voices. |
| 39 on | Second session (from 2026-12-27). 39 delivered: long + 12 Shorts in Pending upload. **`dr-sheikh/PROGRESS.md` is the live list**: every delivered episode has a row there; resume from the first one without a row. |
| 40 "Sixty Lamps" | Voice saved in git (`ep040/voice.flac`), used again by `run.sh`. |
| 41–100 | Script and film drawn and committed; not voiced. |

All 100 scripts (`dr-sheikh/last-heartbeat/episodes/epNNN-<slug>.md`) and films (`epNNN/film/*.tsx`, `project.json`, `sounds.txt`) are in git.
Text for every episode: `dr-sheikh/last-heartbeat/publish/titles-epNNN.md`, `text-epNNN.json`, `upload-info-epNNN.txt` (1–40 made so far).

**PAUSED 2026-12-29 04:12 UTC: Fairoz asked to stop for now and restart next week. Do not start rendering until Fairoz says so.**
Delivered up to Ep 63. Next is Ep 64: voiced, film fixed and draw-tested; its render had only just begun. Ep 65: voiced, types clean, its
full draw test was not finished (preparation runs it again). Voices are in git. If the container was replaced, unfinished video pieces,
`~/drsheikh-work`, `~/.puppetcast` and the Drive sign-in are gone: do the set-up in section 5 first (Fairoz must sign in to Drive again).

**Resume:** the first episode without a row in PROGRESS.md, up to 100 (section 5, step 3).

## 2. Story, characters, look

- Story source (only one): `dr-sheikh/last-heartbeat/season-1-100-episodes.md` (100 briefs, characters, gifts, fights, rules, Episode 1 model script).
  Season 2 only after Fairoz reviews Season 1, after a 10-day break.
- **Approved designs** (`dr-sheikh/last-heartbeat/designs/APPROVED.md`): Dr. Sheikh **mask C** (pale palm leaf, blue shell chevrons) in
  `1-dr-sheikh-masks.png`; Salim, Maysa, Noura, the Echo, Simsim as in `2-cast-a.png`, `3-cast-b.png`; Layan **option C** (curly little fighter) in
  `4-layan-options.png`. Drawing code: `designs/design.js`, `layan.js`. Character sheet for thumbnails: `dr-sheikh/last-heartbeat/publish/characters-for-gemini.jpg`.
  (`dr-sheikh/characters/*.png` are older, not used.)
- Film kit (all characters, places, props, scene system): `dr-sheikh/kit/film/*.tsx`, `lhdesign.js`; sound effects made in code in `dr-sheikh/kit/sfx/`
  (`tools/sfx_extra.py` makes boom/stone/crack).
- Style: `skills/storybeyond-puppetcast` only (Remotion + React SVG, 30 fps, 2D living people with weight, new shot every 2–4 s, one-word pop subtitles,
  free music/effects made in code, flash and still gates). Long 16:9 and 12 Shorts 9:16 from the same film. Retired styles must not come back.
- Story rules: never strings/rods/hands from above/puppet stage/wooden joints/toy jokes; no Marvel or other film material; Dr. Sheikh: no metal
  armour, metal mask, green cloak, spells, scarred face; no Judgement Day, prophets, angels, jinn, prayer, scripture, mosques, boiling seas,
  falling stars, moving mountains, split moon, sun rising in the west; enemies are sand, sand soldiers have no faces; no blood, gore or deaths;
  Layan (12) never injured; the Echo never harms a child and never lies; lamp count at the end = 100 − episode number.

## 3. Voices

- **Kokoro** (free, offline) for Episode 17 onwards, approved by Fairoz 2026-12-25 ("This is perfect, use this"). Model `kokoro-v1.0.onnx` +
  `voices-v1.0.bin` from `https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/` (huggingface.co is blocked).
  Python venv with `kokoro-onnx==0.6.1 onnxruntime soundfile pocketsphinx`.
- Cast (`dr-sheikh/tools/kokoro_ep.py`, `OWN`): NARRATOR `bm_george` 0.92 (= "Narrator One", Fairoz's pick), SHEIKH `am_michael` 0.9 (mask echo effect),
  DOCTOR `am_michael` 1.0, LAYAN `af_bella` 1.06, SALIM `bm_fable` 1.06, ECHO `af_sky` 0.86 (sky effect), TAX `am_echo` 0.9, CROWN `bm_daniel` 0.8,
  BOY `af_jessica` 1.08, SAIF `af_nicole` 0.92; everyone else mapped from their ElevenLabs voice in `voices.json` via `MAP`.
- Pronunciation fixes (`kokoro_voice.py`, `FIX`): **Sheikh with the Arabic kh** (`ʃˈeɪk → ʃˈeɪx`; Fairoz insisted "Dr. Sheikh, properly"),
  Layan `ləjˈɑːn`, Salim `sɑːlˈiːm`, Fadil `fˈɑːdɪl`. Word timings by pocketsphinx alignment.
- ElevenLabs (Episodes 1–16; Bill narrator, Brian Sheikh, Lulu Layan, Harry Salim): credits used up. Never switch between free accounts to get
  past limits. Do not use Gemini voices ("I need like 11 labs only", then Kokoro).

## 4. Google Drive (only moves, never delete)

- Folder **Dr. Sheikh**: https://drive.google.com/drive/folders/1bHgaaz3_RphSAXZLkyf-4vbuLeMU_NKa
  - `Episode N - <Title>/` with the long video `dr-sheikh-episode-N-<slug>.mp4` (or `…-fixed.mp4`), `titles-epNNN.md`, and `Shorts/short-KK-<slug>.mp4`.
  - **`Pending upload/`** = everything not yet on YouTube: `Long videos/`, `Shorts/` (renamed `Ep NN - short-KK-<slug>.mp4`),
    `Upload info (titles, descriptions, tags, thumbnail prompts)/upload-info-epNNN.txt`, and `characters-for-gemini.jpg`.
- On YouTube (from the channel, recorded in `dr-sheikh/notes/youtube-uploaded-2026-12-27.json`): long videos 1–37; all Shorts of 1–10;
  part of 11–17 (numbers in the JSON). Pending upload at handover: Episode 38 (long + Shorts), the other Shorts of 11–17, all Shorts of 18–37.
  Episode 39's long video is in its episode folder, **not yet moved** into Pending upload (run `drive_pending.py move` once Drive sign-in works).
- Tools (`dr-sheikh/tools/`): `drive_push.py push N` (upload an episode; skips files already there), `drive_pending.py plan|move <json>`
  (move not-uploaded files into Pending upload; skips originals whose -fixed copy is there), `drive_unpend.py <json>` (move uploaded files back),
  `drive_clean.py <episodes>` (remove local copies only when Drive has same name, size and MD5; Fairoz approved). Sign-in files
  `~/.config/story-beyond/drive_client.json` + `drive_token.json` are **not in git**: a new machine needs Fairoz to sign in again
  (`python3 dr-sheikh/tools/drive_push.py url`, he opens the link and pastes the localhost address back, then `… code "<address>"`). Never ask for secrets in chat.
- YouTube channel **The Masked Sheikh** is readable via the Windsor.ai connector (youtube account `274413`; fields `video_title`,
  `privacy_status`, `published_at`; daily quota resets at midnight Pacific). Fairoz also pastes his YouTube Studio list sometimes.

## 5. How to resume production

1. Set-up on the new machine: PuppetCast kit (`bash skills/storybeyond-puppetcast/scripts/setup.sh`), Kokoro venv + model in `$S/kok/`,
   Drive sign-in. `export S=$HOME/drsheikh-work; mkdir -p $S`.
2. **Episode 39 Shorts**: `cd output/pc/dr-sheikh-ep039-the-folded-palms` must exist; if not, recreate it: voice with
   `$S/kok/v/bin/python dr-sheikh/tools/kokoro_ep.py $S/kok dr-sheikh/last-heartbeat/episodes/ep039-the-folded-palms.md` (from `dr-sheikh/tools`),
   then `bash dr-sheikh/tools/prep_ep.sh 039 the-folded-palms`. Then `bash dr-sheikh/tools/finish_ep.sh 039 the-folded-palms`
   (it skips the long video if `output/dr-sheikh/ep039/…mp4` exists; otherwise it renders it again, which is fine), check, `titles.py 039`,
   `drive_push.py push 39`, `drive_pending.py move …json`, PROGRESS row, commit.
3. Then the loop: `bash dr-sheikh/tools/run/run.sh 40 100 >> $S/run.log 2>&1` as a background task (2-hour limit: restart from the next
   episode not done; finished pieces are kept; before restarting remove READY of an episode whose `out/mix.wav` is missing). Per episode:
   Kokoro voice → `prep_ep.sh` (film, timing, sound list, music, mix) → `finish_ep.sh` (render long + vertical, 12 Shorts, flash/still checks)
   → `titles.py` → `drive_push.py` → `drive_pending.py move` → PROGRESS row → commit/push. It voices the next episode while rendering.
   Stop: `touch $S/stop-run`. Machine: 4 cores, max 2 render workers.
   **`run.sh` since 2026-12-27 (second session):** write `$S/env` with `export S=…`, `export TRAILER="<this session's Co-Authored-By and Claude-Session
   lines>"` and `export SHORTSONLY="39"` (episodes whose long video is already in Drive), and run `. $S/env` before every run; then
   `run.sh 39 100` does step 2 by itself. A voice saved in `epNNN/voice.flac` is used again. A PROGRESS row is written only when Drive has the files;
   without a Drive sign-in it keeps rendering and `run.sh deliver` sends what waits. `drive_push.py` refuses a sign-in that cannot see the real
   Dr. Sheikh folder. Do not edit `run.sh` while it runs.
4. After every delivered episode: `bash dr-sheikh/tools/run/chk.sh NNN long` and `… shorts`, look at the contact sheets, run `flicker.py`
   on the long video and every Short. Flash value above 12 that is a **one-frame dropout** (people/background vanish for one frame) =
   render glitch → ffmpeg `freezeframes` (two inputs, `-filter_complex`) into `…-fixed.mp4`, check, `drive_push.py push N`, tell Fairoz
   which files are "-fixed". Moustache shakes, dust, sand, fire are not glitches. Renderer already retries flashing pieces (`TRIES=3`).
5. Disk under 8 GB free → `drive_clean.py` on delivered episodes.
6. Report to Fairoz in short, plain lines after each episode (length, checks, Drive). Check in every ~45 minutes while a run is going.

## 6. Upload text and schedule

- `upload-info-epNNN.txt` (made by `tools/upload_info.py N`): hook-first title (`<first hook sentence> | Dr. Sheikh Ep N`), old-style title,
  description with timeline + "New episode every day" + `#DrSheikh #TheLastHeartbeat #animation`, tags (10 base + main characters + episode
  name), pinned comment question, Gemini thumbnail prompt (scene, 3 main characters with looks, 2–4 word title text, "EP N"),
  and the 12 Shorts titles with description/tags/pinned comment.
- Schedule rule used by Fairoz: one episode per day, Episode N on **8 Jan 2027 + (N − 16) days** (Episode 16 = 8 Jan, 17 = 9 Jan …),
  same time of day as Episode 16; its Shorts the same day, Short K at episode time + K hours.
- Claude in Chrome prompts Fairoz uses: `dr-sheikh/notes/prompt-chrome-schedule-short.md` (the one he wanted: every upload whose title
  is still a file name → Gemini thumbnail, title, description, tags, schedule) and the long version `prompt-chrome-thumbnails-and-schedule.md`.
- YouTube advice he saved: `notes/youtube-studio-advice-2026-12-25.md`; title/tag prompt: `notes/prompt-improve-titles-and-tags.md`.
- Malayalam edition (separate project): `notes/malayalam-series-full-prompt.md`; starter zip was built from these files.

## 7. Fairoz's rules and preferences

- Work non-stop until the 100 episodes are done or he says stop; tell him when finished. Short, simple wording; when silent for long, say in a
  few words what you're doing. He often writes by voice (typos, misheard words): read for meaning.
- Never upload to YouTube yourself; give him Chrome prompts instead. Never delete a finished video or any Drive file; move only.
- Never add/rotate keys, never commit a key, never ask for secrets in chat (use the secure credential form); his email/personal data never
  goes to outside services. Check staged diffs for keys before every commit.
- Each episode: long video + 10–12 Shorts (he gets 12) + titles/description/timeline/tags/thumbnail prompt file.
- **Hooks (Fairoz, 2026-12-27):** every upcoming video opens on a negative or shock hook in its first line, so viewers stay. Episodes 41–100 were
  checked; 57, 64, 69, 82, 84, 87, 89, 90 and 92 got a new first sentence (script + `hook` in `text-epNNN.json`, which also makes the title). If you
  change a first line, keep the words its shots point at (`cue(1, 'word')`) and the first sentence under 58 letters, not starting with "Dr.".
- Approval questions go in their own final paragraph, naming action and target.

## 8. Open questions for Fairoz

- Episodes 27 and 28: the "-fixed" files are the right ones (originals had one-frame glitches); the -fixed long videos are already uploaded.
- Episode length with Kokoro is 8–10 min (he asked 10–15): keep, or slow the voices?
- Episodes 7–10 leftover Shorts were matched by number; he may want to check them.
- (Answered 2026-12-27: no music from Episode 41 on; keep wind and effects only, as in Episodes 5–40.)

## Drawing checks before a render (added 2026-12-29)
- `prep_ep.sh` type-checks the film and then draws a small picture every half second (`tools/tryfilm.mjs`, about 10 minutes). `error TS` or
  `DRAW ERROR <second>` in `prepNNN.log` means the film must be fixed first; `run.sh` stops there instead of rendering.
- Usual cause: a townsperson with `c: {...}` colours that leaves out `y`, `b` or `sk`. Give all three, or `{ ...TOWN[n], sk: ... }`.
- `kit/film/votekit.tsx` belongs to Ep 82; Ep 62's drawings are in `ballotkit.tsx`. Never reuse a kit file name for new drawings.
- After changing an episode's film: `tools/sync.sh epNNN`, then `node ../../../../dr-sheikh/tools/tryfilm.mjs` in its `remotion` folder.
