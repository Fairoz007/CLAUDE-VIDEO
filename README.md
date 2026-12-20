# STORY BEYOND – ما وراء الحكاية: video factory

Arabic history storytelling channel for Oman and the GCC. This repo turns a Markdown script into a finished
1080p long video (16:9) in the PuppetCast 2D puppet style (`skills/storybeyond-puppetcast`, the only style), with Arabic
narration, English one-word pop subtitles, free music and effects, YouTube metadata and vertical Shorts.

## Layout
- `scripts/<date>/0N-HHMM-<slug>.md` – one long video per file (narration in ```narration blocks, Shorts in ```narration short-A/B/C), `scripts/INDEX.md` lists them.
- `source/` – the content plan (Google Sheet export).
- `skills/storybeyond-puppetcast/` – the video style: script method, PuppetCast engine (Remotion), Gulf kit, render and gates.
- `tools/` – the pipeline (Python + bash): voice, English text, subtitles, metadata, Shorts, thumbnail, Drive delivery.
- `output/pc/<stem>/` (not in git) – each video's PuppetCast project; the film is drawn there by a maker session.
- `output/` (not in git) – finished videos, Shorts, .srt, metadata.

## Setup (fresh machine)
```bash
bash skills/storybeyond-puppetcast/scripts/setup.sh
pip install numpy scipy soundfile requests pillow openpyxl
mkdir -p ~/.config/story-beyond && chmod 700 ~/.config/story-beyond
# put ONE Gemini API key (Google AI Studio) in ~/.config/story-beyond/gemini_keys  (never commit it)
```
Needs ffmpeg with libass, and Chromium (`/opt/pw-browsers/chromium` in Claude cloud sessions; elsewhere setup.sh finds one or prints `export BROWSER=...`).

## Run
- One video: `tools/make_video.sh SCRIPT --prep`, draw the film (skill step 5), `touch output/pc/<stem>/.film-ready`, then `tools/make_video.sh SCRIPT --render`.
- Round the clock: `setsid nohup tools/factory.sh > output/factory.log 2>&1 &` (prep worker: voice + English text + PuppetCast project; render worker: films marked ready -> video, gates, subtitles, metadata, Shorts, Drive). Stop: `pkill -f factory.sh`.
- New scripts from the plan: `python3 tools/write_script.py --all` (Gemini text model drafts in the house format; review `[CHECK]` marks).
- Several machines: give each its own scripts (e.g. one per date folder) so two machines never render the same video.

## Steps and costs
| Step | Tool | Gemini requests |
|---|---|---|
| Voice (Algenib/Charon/Gacrux by slot) | `tools/gemini_tts.py` | 2 per long video (free tier: 10/day per TTS model) |
| English subtitle text | `tools/translate_en.py` | 1 text request |
| Film (shots drawn per video) | maker session, `skills/storybeyond-puppetcast` | 0 |
| Music + SFX + mix (-14 LUFS) | skill `music.py`, `sfx.py`, `mix.py` | 0 |
| Render 1920x1080 + flash/motion gates | skill `render.sh` (Remotion) | 0 (~4 min per minute of video on 4 cores) |
| Subtitles (.srt + burned) | `tools/subs.py` | 0 |
| Metadata (title, description + chapters, tags, thumbnail prompt) | `tools/metadata.py` | 0 |
| Shorts 1080x1920 | `tools/shorts.py` | 0 |

Use one Gemini key per the provider's terms; for more voice per day enable billing on that project.
