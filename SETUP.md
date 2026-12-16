# Story Beyond – workspace setup

## Folders
- `source/` – the Google Sheet exported (xlsx + one CSV per tab).
- `scripts/` – one Markdown file per long video, per day; `scripts/INDEX.md` lists every upload.
- `tools/tts.py` – script → ElevenLabs voice (`voice/<file>/voice.wav`, 48 kHz) + word timings (`words.json`).
- `tools/count.py` – words / characters / estimated seconds per narration block.
- `studio/` – Remotion 4 + three.js + @react-three/fiber project (1080p only: Shorts 1080x1920, long 1920x1080).

## Script format
Narration lives in fenced blocks so the tools can read it:
- ```` ```narration ```` – long-video scenes, in order.
- ```` ```narration short-A ```` / `short-B` / `short-C` / `short-S` (stand-alone noon Short).
`[CHECK: ...]` marks are stripped before the voice is generated, but resolve them first.

## Voice (ElevenLabs)
- Voice: **Sultan** `rUaPbzcZIu8df8iNL9WZ` (Gulf Arabic male, narrative), added to the account's voices.
- Model `eleven_multilingual_v2`, stability 0.6, style 0.15, speed 0.95 (one steady storyteller tone).
- The API key is stored as a network secret on the cloud environment (injected for api.elevenlabs.io); it is not in any file.
- Commands:
  - `python3 tools/tts.py scripts/2026-12-24/01-1500-kuwait-1990.md --dry-run` (character count, free)
  - `python3 tools/tts.py scripts/2026-12-24/01-1500-kuwait-1990.md` (long video)
  - `python3 tools/tts.py scripts/2026-12-24/01-1500-kuwait-1990.md --short A`
- **Blocked right now:** the account is on the free plan, and ElevenLabs refuses library voices via the API on free plans (HTTP 402 `paid_plan_required`).

## Rendering (1080p)
- Still: `cd studio && npx remotion still src/index.ts ShortTest out.png --browser-executable=/opt/pw-browsers/chromium`
- Video: `npx remotion render src/index.ts <Comp> out/<name>.mp4 --codec h264 --crf 16 --browser-executable=/opt/pw-browsers/chromium` (no `--scale`: output stays 1080p)
- Mux voice/mix: `ffmpeg -i video.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k final.mp4`
