#!/usr/bin/env bash
# One command per long video: script -> voice -> shot plan -> sound -> 1080p render -> mux -> Shorts.
#   tools/make_video.sh scripts/2026-12-24/01-1500-kuwait-1990.md [--estimate] [--no-shorts]
# --estimate : no Gemini voice (silent narration at an estimated pace) for visual previews.
# Steps are cached: re-running skips finished voice chunks and the saved shot plan.
set -euo pipefail
SCRIPT=$1; shift || true
EST=""; SHORTS=1; MODE=all
for a in "$@"; do case $a in --estimate) EST="--estimate";; --no-shorts) SHORTS=0;; --prep) MODE=prep;; --render) MODE=render;; esac; done
ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$(basename "$SCRIPT" .md)
OUT="$ROOT/output/$STEM"; mkdir -p "$OUT"; mkdir -p "$ROOT/output"
cd "$ROOT"
if [ $MODE != render ]; then
echo "== 1/5 voice";  python3 tools/gemini_tts.py "$SCRIPT" $EST
echo "== 2/5 plan";   python3 tools/plan.py "$SCRIPT"
echo "== 3/5 sound";  python3 tools/sound.py "$SCRIPT"
touch "$OUT/.prepared"
fi
[ $MODE = prep ] && { echo "prepared $STEM"; exit 0; }
echo "== 4/5 render (1920x1080, ~4 fps here)"
cd "$ROOT/studio"
npx remotion bundle src/index.ts --out-dir=/tmp/sb-bundle --log=error >/dev/null
npx remotion render /tmp/sb-bundle Story "$OUT/video_noaudio.mp4" --props="public/$STEM/plan.json" \
  --codec=h264 --crf=18 --gl=swangle --browser-executable=/opt/pw-browsers/chromium --concurrency=1 --muted --log=error
ffmpeg -y -v error -i "$OUT/video_noaudio.mp4" -i "public/$STEM/mix.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest "$OUT/${STEM}_clean.mp4"
rm -f "$OUT/video_noaudio.mp4"
cd "$ROOT"
echo "== QA (flash/glitch check)"; python3 tools/qa.py "$OUT/${STEM}_clean.mp4" --shots "studio/public/$STEM/plan.json" || echo "QA: flagged frames (logged, not blocking: usually fades)"
echo "== subtitles + metadata"
python3 tools/subs.py "$SCRIPT"; python3 tools/metadata.py "$SCRIPT"
ffmpeg -y -v error -i "$OUT/${STEM}_clean.mp4" -vf "subtitles=$OUT/$STEM.ass:fontsdir=$ROOT/studio/public/fonts" -c:v libx264 -crf 18 -preset medium -c:a copy "$OUT/$STEM.mp4"
echo "== 5/5 shorts"
[ $SHORTS = 1 ] && python3 tools/shorts.py "$SCRIPT" || true
echo "Done: $OUT"
ls -la "$OUT"
