#!/bin/bash
# Render a drawn PuppetCast project to the long video with sound, then the gates.
#   bash render.sh output/pc/<stem> output/<stem>/<stem>_clean.mp4
# Sound: sfx.py + mix.py (beds and effects from project.json), music made by music.py when there is none.
# Gates: flicker.py (one-frame flashes) and motioncheck.py (no still stretch over 1.5 s). Fails = not delivered.
set -euo pipefail
PC=$(cd "$1" && pwd); OUTF=$2; cd "$PC"
[ -s music/score.wav ] || ./py music.py music/score.wav
./py mix.py
(cd remotion && CONC=${SB_CONC:-3} RESUME=1 node render.mjs 1 Long)
ffmpeg -y -v error -i remotion/out/master-Long-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest "$OUTF"
./py flicker.py "$OUTF" | head -1
./py motioncheck.py "$OUTF" --max "${SB_MAX_STILL:-1.5}"
