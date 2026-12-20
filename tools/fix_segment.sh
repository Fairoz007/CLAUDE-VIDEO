#!/usr/bin/env bash
# Re-render only part of a finished 3D video and splice it in (after a motion-gate hold or a bad shot), instead of
# re-rendering the whole thing. Edit the shots file first (e.g. "cam2"), then:
#   tools/fix_segment.sh scripts/<date>/<stem>.md <start_s> <end_s>
# Re-plans (cached shots), renders [start,end] with the current templates, overlays it on <stem>_clean.mp4 for that
# time range (audio untouched), and keeps the previous file as <stem>_clean.prev.mp4. Then re-run the motion gate.
set -euo pipefail
SCRIPT=$1; S=$2; E=$3
ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$(basename "$SCRIPT" .md); OUT="$ROOT/output/$STEM"; RA="$ROOT/output/ra"
cd "$ROOT"
[ -s "$OUT/${STEM}_clean.mp4" ] || { echo "no $OUT/${STEM}_clean.mp4"; exit 1; }
python3 tools/plan.py "$SCRIPT" >/dev/null
cp skills/storybeyond-rebuilt-ages/templates/{story.js,story.html,gulf.js} "$RA/src/"
cp "studio/public/$STEM/plan.json" "$RA/videos/$STEM/plan.json"
(cd "$RA" && PAGE="src/story.html?v=$STEM" OUT="fix_$STEM.mp4" python3 tools/render.py video "$S" "$E")
cp "$OUT/${STEM}_clean.mp4" "$OUT/${STEM}_clean.prev.mp4"
ffmpeg -y -v error -i "$OUT/${STEM}_clean.prev.mp4" -i "$RA/build/fix_$STEM.mp4" \
  -filter_complex "[1:v]setpts=PTS-STARTPTS+$S/TB[f];[0:v][f]overlay=enable='between(t,$S,$E)':eof_action=pass[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy "$OUT/${STEM}_clean.mp4"
rm -f "$RA/build/fix_$STEM.mp4"
echo "spliced $S-$E into $OUT/${STEM}_clean.mp4; now: python3 skills/storybeyond-rebuilt-ages/scripts/motioncheck.py $OUT/${STEM}_clean.mp4"
