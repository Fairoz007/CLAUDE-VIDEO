#!/usr/bin/env bash
# After the render: QA, subtitles, metadata, burned-in subtitles, Shorts.  tools/finish.sh SCRIPT.md
set -euo pipefail
SCRIPT=$1; ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$(basename "$SCRIPT" .md); OUT="$ROOT/output/$STEM"; cd "$ROOT"
echo "== QA (flash/glitch check)"; python3 tools/qa.py "$OUT/${STEM}_clean.mp4" --shots "studio/public/$STEM/plan.json" || echo "QA: flagged frames (logged, not blocking: usually fades)"
echo "== subtitles + metadata"; python3 tools/subs.py "$SCRIPT"; python3 tools/metadata.py "$SCRIPT"
ffmpeg -y -v error -i "$OUT/${STEM}_clean.mp4" -vf "ass=$OUT/$STEM.ass:fontsdir=$ROOT/studio/public/fonts:shaping=complex" -c:v libx264 -crf 18 -preset medium -c:a copy "$OUT/$STEM.mp4"
echo "== shorts"; python3 tools/shorts.py "$SCRIPT"
echo "== drive"; { [ -f "$HOME/.config/story-beyond/drive_token.json" ] && for f in "$OUT/$STEM.mp4" "$OUT"/shorts/*.mp4 "$OUT/$STEM.metadata.md" "$OUT/$STEM.srt"; do tools/drive_upload.sh "$f" "$(basename "$f")" >/dev/null || echo "upload failed: $f"; done; } ||  python3 tools/drive_upload.py deliver "$STEM" || echo "drive upload failed (video is still in output/)"
python3 tools/progress.py || true
