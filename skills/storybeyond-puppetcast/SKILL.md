---
name: storybeyond-puppetcast
description: The one way to make Story Beyond (ما وراء الحكاية) videos. Arabic narrated history stories for Oman and the GCC as 2D cartoon puppets in painted, layered sets (PuppetCast style, drawn in code with Remotion), with scripts written by the storytelling-hooks method, Gemini TTS Arabic voice (one shared key), English one-word pop subtitles, free made-in-code music and effects, a motion gate and delivery to Drive. Long videos 16:9; Shorts 9:16. Use it for every new video, script, sample or Short on the channel.
---

# Story Beyond × PuppetCast

Approved by Fairoz on 2026-12-20 after comparing samples ("PuppetCast is best"). From then on every new video is made
this way. Videos already rendered or uploaded stay as they are. The other video styles (3D rebuilt-ages, Stick3D,
2D documentary, cartoon-3D studio) are retired; their files are in git history only.

Worked example: `templates/example-muscat/` (the approved 60 s sample, "The secret letter that freed Muscat", 1650):
its script, timeline, 21 shots and sound list. Read it before drawing a new film.

```
1. Topic + titles     reference/covered_topics.txt, CLAIMS.md, PROGRESS.md        (claim the topic first)
2. Script             references/script.md + references/storytelling/              (hook in the first 3 s)
3. Voice              tools/gemini_tts.py, tools/translate_en.py                   (one shared Gemini key)
4. Project            scripts/new_video.py                                         (timeline, parts.md)
5. Film               remotion/src/film/*.tsx, Gulf kit, stills + contact sheets   (two passes)
6. Sound              project.json beds + sfx, scripts/music.py                    (free, made in code)
7. Render + gates     scripts/render.sh  (flicker + motion gate)                   (via tools/make_video.sh)
8. Subs, metadata, Shorts, thumbnail, Drive   tools/make_video.sh --render does them and tools/deliver.py
```
Paths: `SK` = this folder. `P` = `output/pc/<stem>/` (the video's PuppetCast project). Run from the repo root.

## 0. Setup (once per machine)
`bash SK/scripts/setup.sh` installs Remotion 4.0.542 + React 19 into `~/.puppetcast/kit` and a numpy venv. If it
prints `export BROWSER=...`, export that in the shell that renders. Fonts are served locally (no Google Fonts call).

## 1. Topic and titles
- Gulf and Arab history and geopolitics that GCC viewers care about: wars, rulers, cities, trade, the sea, legends.
- Check `reference/covered_topics.txt`, `CLAIMS.md` and `PROGRESS.md`; add your claim to CLAIMS.md before writing.
- Titles: see references/channel.md (curiosity long titles `Arabic | English`, hook Short titles with an emoji).

## 2. Script (the storytelling method)
Read `references/script.md` (channel rules) and `references/storytelling/storytelling-hooks/SKILL.md`; for long videos
also `references/storytelling/long-form-youtube/SKILL.md`, and `titles-and-thumbnails` for titles. Write the script in
the repo's house format (`scripts/<date>/0N-HHMM-<slug>.md`, ```narration blocks, Shorts `short-A/B/C`), Modern
Standard Arabic that a Gulf listener hears as natural, numbers written as words. `tools/write_script.py` can draft; you
then rewrite the opening and every scene turn by the levers, and resolve every `[CHECK]`. Then run
`references/storytelling/retention-audit/SKILL.md` on the draft and fix what it flags.
Every scene must give the animator something to show: a person doing something, a place changing, a number, a map.

## 3. Voice and English text
`python3 tools/gemini_tts.py SCRIPT` (voices by slot: 01 Algenib, 02 Charon, 03 Gacrux; ONE shared key in
`~/.config/story-beyond/gemini_key(s)`, never add or rotate keys, never put a key in a file or a chat), then
`python3 tools/translate_en.py SCRIPT`. `tools/make_video.sh SCRIPT --prep` runs both and step 4.

## 4. The project
`python3 SK/scripts/new_video.py SCRIPT` makes `P` with the engine, the Gulf kit, a one-shot starter film,
`voice/voice.wav`, `remotion/src/timeline.json` and `parts.md`. A part is one narrated sentence: `ps(n)` is where
sentence n starts and `cue(n, 'word')` is the English word of that sentence (spread over the Arabic sentence's time).
`parts.md` lists every n with its Arabic and English text. Re-running refreshes the timeline and keeps your film.

## 5. Film (the PuppetCast part)
Read `references/shots.md`, `references/kit.md`, `references/lessons.md` and `references/gulf-kit.md` before drawing.
- The film is `P/remotion/src/film/Video.tsx`: a list of `[Shot, start]`; a shot runs until the next starts.
- One shot per beat, a new shot every 2 to 4 seconds; inside it something new lands on its spoken word. A shot under
  1.2 s reads as a glitch. Long videos: group shots by scene in `shots1.tsx`, `shots2.tsx` ... (one file per scene).
- **Full motion, always:** every shot moves the camera (push, pull, pan); every figure walks, gestures, talks, turns or
  breathes; boats bob, flags wave, fire flickers. Nobody stands frozen. `render.sh` fails a video with a still
  stretch over 1.5 s.
- Gulf cast from `film/gulfkit.tsx`: `omani(i)` (dishdasha + massar), `MC.sultan`, `MC.captain`, `portu(i)`,
  `MC.narottam` (pagri), `MC.daughter` (scarf); hats `massar`, `helmet`, `pagri`, `scarf`. Sets: `Rocks` (Hajar
  ridges), `Fort`, `Flag` (pt/om), `Galleon`, `Dhow`, `Fire`, `Letter`, `Cannon`, `Powder`, `SeaMap`. Add new
  sets and looks in the same manner (dark outline, flat fill, one darker side, one light edge) to the video's own
  files; move ones worth keeping into `SK/templates/remotion/src/film/gulfkit.tsx`.
- Respect: no prophets or companions depicted, no mocking of faiths, peoples or rulers, no gore or bodies; deaths
  are told, shown through the living. Living people are not drawn. Legends are told as legends ("يُروى").
- On-screen words: English name cards, numbers, stamps and tags; Arabic only on a dark title card when the script
  calls for one (font `ARAB` = Cairo). Captions are automatic: English, one word at a time, popping on its word
  (`theme.json` `captionWords: 1`). Do not add Arabic captions.
- Check: `cd P && ./py stills.py first 15 --long` (the opening), then one still per shot (`./py stills.py shots
  --long`) and one every 2 s (`cd remotion && node stills.mjs Long 0.5 out/s2 $(seq 1 2 N) && cd .. && bash
  sheet.sh remotion/out/s2`). Read every sheet. Fix empty, flat, cut-off, overlapping or frozen frames. Two passes.
- When the film is done: `touch P/.film-ready`. The factory renders only films marked ready.

## 6. Sound (free only)
- `project.json` `beds` and `sfx` (see `references/sound.md`; times are seconds or `part:word`). Effects are
  synthesised by `sfx.py`. A change of scene gets a whoosh, a number a hit, a card a pop, weather a bed.
- Music: `scripts/music.py` writes an original score made in code (Hijaz oud, drone, frame drum); `render.sh` makes it
  when `music/score.wav` is missing. Music only from code or from files with a clear free licence; never a paid API.

## 7. Render, gates, delivery
`tools/make_video.sh SCRIPT --render` (or the factory) runs `SK/scripts/render.sh` (mix, 1080p render in 15 s
segments, mux, `flicker.py`, `motioncheck.py`), then subtitles (.srt), metadata (title, description with chapters,
tags), the Shorts, the thumbnail, and `tools/deliver.py` to Drive "Story Beyond/Pending upload" with the metadata
files. Samples go to Drive "Story Beyond/Samples". Never upload to YouTube from here: Fairoz uploads in YouTube Studio.
Append the finished video to PROGRESS.md.

## Files
| Path | Does |
|---|---|
| `scripts/setup.sh` | Remotion kit, venv, a working browser |
| `scripts/new_video.py` | the video's project from the voice timelines |
| `scripts/render.sh` | sound, render, mux, flash and motion gates |
| `scripts/music.py`, `sfx.py`, `mix.py` | free score; effects; the -14 LUFS mix |
| `scripts/stills.py`, `sheet.sh`, `checkcues.py`, `flicker.py`, `motioncheck.py` | checks |
| `templates/remotion/src/engine/` | rig (with Gulf hats), acting, camera, sky, sea, sets, captions, cards, local fonts |
| `templates/remotion/src/film/gulfkit.tsx` | the Story Beyond cast and sets |
| `templates/example-muscat/` | the approved sample film |
| `references/` | PuppetCast references, channel rules, script method, storytelling suite (MIT) |

Credits: PuppetCast by rkstory1 (MIT, `LICENSE-puppetcast`); storytelling skills by Muhammad Yasin (MIT,
`references/storytelling/LICENSE`). Fonts: SIL OFL.
