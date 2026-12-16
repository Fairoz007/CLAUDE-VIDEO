# STORY BEYOND – ما وراء الحكاية: video factory

Arabic history storytelling channel for Oman and the GCC. This repo turns a Markdown script into a finished
1080p cartoon-3D long video (16:9) with narration, music, Arabic subtitles, YouTube metadata and 3 vertical Shorts.

## Layout
- `scripts/<date>/0N-HHMM-<slug>.md` – one long video per file (narration in ```narration blocks, Shorts in ```narration short-A/B/C), `scripts/INDEX.md` lists them.
- `source/` – the content plan (Google Sheet export).
- `tools/` – the pipeline (Python + bash). `studio/` – Remotion + three.js renderer (`src/engine/*`).
- `shots/<stem>.json` – cached shot plans (edit by hand if a shot is wrong).
- `output/` (not in git) – finished videos, Shorts, .srt, metadata.

## Setup (fresh machine)
```bash
cd studio && npm install && cd ..
pip install numpy scipy soundfile requests pillow openpyxl
mkdir -p ~/.config/story-beyond && chmod 700 ~/.config/story-beyond
# put ONE Gemini API key (Google AI Studio) in ~/.config/story-beyond/gemini_keys  (never commit it)
```
Needs ffmpeg with libass, and Chromium (`/opt/pw-browsers/chromium` in Claude cloud sessions; change `--browser-executable` in tools/make_video.sh elsewhere).

## Run
- One video: `tools/make_video.sh scripts/2026-12-24/01-1500-kuwait-1990.md`
- Round the clock: `setsid nohup tools/factory.sh > output/factory.log 2>&1 &` (prep worker: voice + plan + sound; render worker: video, QA, subtitles, metadata, Shorts). Stop: `pkill -f factory.sh`.
- New scripts from the plan: `python3 tools/write_script.py --all` (Gemini text model drafts in the house format; review `[CHECK]` marks).
- Several machines: give each its own scripts (e.g. one per date folder) so two machines never render the same video.

## Steps and costs
| Step | Tool | Gemini requests |
|---|---|---|
| Voice (Algenib/Charon/Gacrux by slot) | `tools/gemini_tts.py` | 2 per long video (free tier: 10/day per TTS model) |
| Shot plan | `tools/plan.py` | 1 text request, cached |
| Music + SFX + mix (-14 LUFS) | `tools/sound.py` | 0 |
| Render 1920x1080 | Remotion (`studio/`) | 0 (~1.7 h per 13 min on 4 cores) |
| Glitch QA | `tools/qa.py` | 0 |
| Subtitles (.srt + burned) | `tools/subs.py` | 0 |
| Metadata (title, description + chapters, tags, thumbnail prompt) | `tools/metadata.py` | 0 |
| Shorts 1080x1920 | `tools/shorts.py` | 0 |

Use one Gemini key per the provider's terms; for more voice per day enable billing on that project.
