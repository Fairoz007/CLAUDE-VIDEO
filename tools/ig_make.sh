#!/usr/bin/env bash
# One Instagram Reel (vertical 1080x1920) from reels/NNN-<slug>.md, in the approved v2 3D look:
# Arabic Gemini voice (1 request) -> shot plan -> synthesized music+SFX mix -> English one-word pop captions -> native vertical 3D render
# -> glitch repair -> output/ig/<stem>.mp4 + <stem>.txt (Instagram caption) + <stem>.jpg (cover).
#   tools/ig_make.sh reels/001-midnight-message.md
set -euo pipefail
SCRIPT=$1; ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$(basename "$SCRIPT" .md); cd "$ROOT"
export SB_STYLE=3d SB_NO_FALLBACK=1
OUT="$ROOT/output/$STEM"; IG="$ROOT/output/ig"; RA="$ROOT/output/ra"; mkdir -p "$OUT" "$IG"
[ -s "$IG/$STEM.mp4" ] && { echo "exists $IG/$STEM.mp4"; exit 0; }
if [ ! -f "$OUT/.prepared" ]; then
  echo "== voice";  python3 tools/gemini_tts.py "$SCRIPT"
  echo "== plan";   python3 tools/plan.py "$SCRIPT"
  echo "== sound";  python3 tools/sound.py "$SCRIPT"
  echo "== English";python3 tools/translate_en.py "$SCRIPT"
  touch "$OUT/.prepared"
fi
[ "${2:-}" = --prep ] && exit 0
echo "== render 3D vertical"
python3 tools/subs.py "$SCRIPT" >/dev/null
mkdir -p "$RA/videos/$STEM"; cp "studio/public/$STEM/plan.json" "$RA/videos/$STEM/plan.json"; cp "$OUT/captions.json" "$RA/videos/$STEM/captions.json"
python3 tools/fn_era.py "$SCRIPT" "$RA/videos/$STEM/plan.json"; cp skills/storybeyond-rebuilt-ages/templates/story.js skills/storybeyond-rebuilt-ages/templates/gulf.js "$RA/src/"
DUR=$(python3 -c "import json;print(json.load(open('studio/public/$STEM/plan.json'))['plan']['duration'])")
CH=$(python3 -c "import math;print(math.ceil($DUR*30/${SB_WORKERS:-4})+1)")
(cd "$RA" && SIZE=1080x1920 CHUNK=${SB_CHUNK:-$CH} PAGE="src/story.html?v=$STEM&size=1080x1920" OUT="ig_$STEM.mp4" WORKERS=${SB_WORKERS:-4} \
  python3 tools/render.py pvideo 0 "$DUR")
ffmpeg -y -v error -i "$RA/build/ig_$STEM.mp4" -i "studio/public/$STEM/mix.wav" -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 23 -preset medium \
  -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT/${STEM}_ig.mp4"
rm -f "$RA/build/ig_$STEM.mp4"
python3 tools/fixframes.py "$OUT/${STEM}_ig.mp4" || true
python3 tools/fixframes.py "$OUT/${STEM}_ig.mp4" --check
cp "$OUT/${STEM}_ig.mp4" "$IG/$STEM.mp4"
python3 - "$SCRIPT" "$IG/$STEM.txt" <<'E'
import re, sys
md = open(sys.argv[1], encoding="utf-8").read()
cap = md.split("## Instagram caption", 1)[-1].strip() if "## Instagram caption" in md else ""
title = re.search(r"^# (.+)$", md, re.M).group(1).split("|")[0].strip()
open(sys.argv[2], "w", encoding="utf-8").write(title + "\n\n" + cap + "\n")
E
ffmpeg -y -v error -ss 1.5 -i "$IG/$STEM.mp4" -frames:v 1 -q:v 2 "$IG/$STEM.jpg"
echo "Done: $IG/$STEM.mp4"; ls -la "$IG/$STEM".*
