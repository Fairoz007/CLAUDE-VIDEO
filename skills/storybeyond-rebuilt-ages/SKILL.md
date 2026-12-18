---
name: storybeyond-rebuilt-ages
description: Make Story Beyond (ما وراء الحكاية) Arabic history videos as painted 3D scenes with friendly cartoon Gulf characters (dishdasha, ghutra, abaya, officer), rendered frame by frame from a Three.js page with free CC0 assets, Arabic Gemini TTS narration, Arabic captions and the channel watermark. Adapted from the Rebuilt Ages workflow. Sample stage: production switches only after the owner approves.
---

# Story Beyond × Rebuilt Ages style

A Story Beyond video built as a believable 3D place per scene (real textures, scanned props, rigged figures on mocap),
rendered deterministically from a Three.js page, finished with a painted night look. Arabic only: narration, captions,
titles, marks. Long videos 1920x1080 16:9; Shorts 1080x1920.

Status: **sample stage**. Fairoz reviews a 30 s sample first. Until they say go, production stays in the repo's current style.

## What changed from the Rebuilt Ages original
- Language: Arabic only (Modern Standard, Gulf-friendly). No Malayalam/English/Hindi columns.
- Voice: Gemini TTS with the channel's ONE shared key (`~/.config/story-beyond/gemini_keys`, never in git, never more keys),
  voices by slot (01 Algenib, 02 Charon, 03 Gacrux) via the repo's `tools/gemini_tts.py`. No ElevenLabs, no cloning.
- Captions: Arabic, one spoken segment at a time, Cairo ExtraBold, white with dark stroke, bottom safe zone; `.srt` as before.
- Watermark: "ما وراء الحكاية" corner badge top-left at alpha ≤ 0.78 plus a faint straight "STORY BEYOND · ما وراء الحكاية" mark
  inside the frame; illustration mark "رسم توضيحي — إعادة تمثيل" top-right.
- Themes: Gulf/Arab history and geopolitics (wars, rulers, cities, trade, deserts). Sets: Arab city street, desert, Bedouin tent,
  palace/majlis, fort, souq, harbour. Respect: no prophets depicted, no mocking of faiths, peoples or rulers, no gore.
- Delivery: Drive "Story Beyond/Pending upload" via `tools/deliver.py` (samples go to "Story Beyond/Samples").
- Kept from the original: deterministic page contract, believable environments, motivated night lighting, painted pass,
  walks at the measured clip speed (no foot slide), hands checked before every render, delivery gate.
- Dropped: the scary-score/jump-scare rule (not this channel), human-music requirement is kept as a goal but the
  sample uses voice only until a licensed music source is chosen.

## Pipeline
1. Script and voice: as in the repo (`tools/write_script.py`, `tools/gemini_tts.py`). The voice timeline gives sentence times.
2. Timeline: `videos/<slug>/timeline.json` = `{fps, duration, captions:[{s,e,text}]}` (split sentences at the Arabic comma).
3. Assets: `scripts/polyhaven.py` (HDRI, textures, models; CC0) and the three.js-repo Mixamo `Soldier.glb` for figures.
   Log every asset in `LICENSES.md` (name, author, source, licence). Hosts needed: api.polyhaven.com, dl.polyhaven.org.
4. Scenes: a page per video following `templates/gaddafi-hook.scene.js` (zones, SHOTS list with camera keys, figures with
   walk paths, overlay canvas for captions/cards/watermark). Read `references/scenes.md`.
5. Check: `scripts/render.py stills ...` → contact sheet; full-size crops of every hand and figure; fix, re-check.
6. Render: `PAGE=src/index.html OUT=video.mp4 python3 scripts/render.py video` (SwiftShader on CPU: ~3-4 s per 1080p frame).
7. Mux voice (+ mix), frame/brightness checks, motion gate `python3 scripts/motioncheck.py video.mp4` (must pass: no still frames,
   no camera holds, no character stopping mid-shot; see references/scenes.md "continuous motion"), deliver.

## Rules that never bend
- Free CC0 / CC BY / CC BY-SA (and Mixamo) only; log every licence. No copyrighted characters, footage or music; no real faces.
- Every frame computed from `t` and seeded noise; no clock, no Math.random.
- Narration clearly over everything else; captions readable at phone size.
- Check every on-screen hand as stills and motion before rendering; if a hand pose can't be verified, don't show it.
- Name the three weakest things after each render and fix the worst before delivery.
- Full motion: every character keeps travelling the whole shot (nobody stands in one place >= 2 s: scripts/charcheck.py before
  rendering), cameras never ease to a stop, no still picture >= 0.5 s (scripts/motioncheck.py after). make_video.sh runs both.

## Speed (measured 2026-12-17, 4-core cloud box, SwiftShader, full 1920x1080, no quality change)
- One headless page uses about one CPU core: 0.47 frames/s.
- `WORKERS=4 OUT=video.mp4 python3 scripts/render.py pvideo <start> <end>` renders 4 contiguous frame ranges in parallel pages and joins them losslessly: **1.60 frames/s** (3.4x). A 13-minute long video ≈ 4.1 h. Pixels are identical to the single-page render (deterministic page).
- Canvas antialias is off (the composer's 4x MSAA target does it); no visible change.

## Using this skill from another maker session
```
git fetch origin claude/happy-noether-elcda2
git checkout origin/claude/happy-noether-elcda2 -- skills/storybeyond-rebuilt-ages
```
Then follow this file. Assets are downloaded per machine with `scripts/polyhaven.py` (see LICENSES.md for the list); fonts come from `studio/public/fonts`.

## Subtitles
Burned-in captions and the `.srt` are in ENGLISH (owner's decision 2026-12-17); the narration stays Arabic.

## Production (approved by Fairoz 2026-12-17)
1. `bash skills/storybeyond-rebuilt-ages/scripts/setup.sh` once per machine (needs api.polyhaven.com and dl.polyhaven.org allowed).
2. `echo 3d > output/SB_STYLE` (the factory and `tools/resume.sh` pick it up), or run `SB_STYLE=3d tools/make_video.sh scripts/<date>/<stem>.md`.
3. Pipeline: Gemini voice → `tools/plan.py` shot plan → sound → `tools/translate_en.py` (English text, one Gemini request) →
   `tools/subs.py` (English .srt + captions.json) → 3D render of the shot plan by `templates/story.js` (all sets: city, desert+tent,
   council/room/palace interiors, sea with dhows, 3D map with Arabic labels, pins and arrows; cast roles → cartoon Gulf characters)
   in 900-frame chunks, 4 pages at a time (a restart resumes) → mux → QA → metadata → 3 Shorts (English captions) → `tools/deliver.py`.
4. Measured: 1.6 frames/s at full 1920x1080 → about 4 h per 13-minute video, plus minutes for Shorts and upload.

## Sound (every new-style video and its Shorts)
The Arabic narration is kept as recorded. `tools/sound.py` (run in the prep step) adds the same synthesized music bed and
sound effects as the old cartoon videos (no paid API, nothing downloaded) and mixes to -14 LUFS: `studio/public/<stem>/mix.wav`.
The 3D render is muxed with that mix, and the Shorts are cut from the mixed video, so they carry music and effects too.

## Captions in the picture: one-word pop (owner's request 2026-12-17)
English captions are drawn ONE WORD AT A TIME, centred low (y ≈ 86%), 84 px Cairo Black, white with a thick dark stroke
(every third word gold), each word popping in (scale 0.6 → 1.15 → 1.0 over 0.16 s). Word timing = the cue's time split by
word length. Shorts use the same pop style through ASS transforms (`tools/shorts.py` with SB_STYLE=3d).
The uploaded `.srt` stays normal (phrases of up to ~10 words). Reference look: SAMPLE-gaddafi-3d-english-music-10s.mp4
(approved) plus these pop captions.
