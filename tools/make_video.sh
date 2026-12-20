#!/usr/bin/env bash
# One long video, the Story Beyond PuppetCast way (skills/storybeyond-puppetcast/SKILL.md; the only video style).
#   tools/make_video.sh scripts/<date>/<stem>.md [--prep|--render] [--no-shorts]
# --prep   : Arabic voice (Gemini, one shared key) -> English subtitle text -> the PuppetCast project output/pc/<stem>/
#            (timeline + parts.md). Then a maker session draws the film (skill step 5) and runs: touch output/pc/<stem>/.film-ready
# --render : needs .film-ready. Sound + 1080p render + flash/motion gates -> .srt, metadata, Shorts, thumbnail -> Drive.
# No flag  : prep, then render if the film is ready.
set -euo pipefail
SCRIPT=$1; shift || true
SHORTS=1; MODE=all
for a in "$@"; do case $a in --no-shorts) SHORTS=0;; --prep) MODE=prep;; --render) MODE=render;; --estimate) echo "--estimate is not used by the PuppetCast pipeline";; esac; done
ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$(basename "$SCRIPT" .md); SK="$ROOT/skills/storybeyond-puppetcast"
OUT="$ROOT/output/$STEM"; PC="$ROOT/output/pc/$STEM"; mkdir -p "$OUT"
cd "$ROOT"
if [ $MODE != render ]; then
  echo "== 1/4 voice";   python3 tools/gemini_tts.py "$SCRIPT"
  echo "== 2/4 English subtitle text"; python3 tools/translate_en.py "$SCRIPT"
  echo "== 3/4 PuppetCast project"; python3 "$SK/scripts/new_video.py" "$SCRIPT"
  touch "$OUT/.prepared"
fi
[ $MODE = prep ] && { echo "prepared $STEM: draw the film in $PC (skill step 5), then touch $PC/.film-ready"; exit 0; }
if [ ! -s "$OUT/${STEM}_clean.mp4" ]; then
  [ -f "$PC/.film-ready" ] || { echo "!! film not drawn yet: follow skills/storybeyond-puppetcast step 5, then touch $PC/.film-ready"; exit 3; }
  echo "== 4/4 render + sound + gates"
  bash "$SK/scripts/render.sh" "$PC" "$OUT/${STEM}_clean.mp4" || { echo "!! render or gate failed: not delivered"; exit 1; }
fi
echo "== subtitles (.srt) + metadata"
python3 tools/subs.py "$SCRIPT"; python3 tools/metadata.py "$SCRIPT"
cp "$OUT/${STEM}_clean.mp4" "$OUT/$STEM.mp4"   # English one-word captions are already drawn by the film
echo "== shorts"
[ $SHORTS = 1 ] && python3 tools/shorts.py "$SCRIPT" || true
python3 tools/thumbnail.py "$STEM" || true
echo "== deliver to Drive (Story Beyond/Pending upload)"
EN=$(python3 -c "import json;t=json.load(open('$OUT/$STEM.metadata.json'))['title'];print(t.split('|',1)[1].strip() if '|' in t else '$STEM')" 2>/dev/null || echo "$STEM")
python3 tools/deliver.py "$SCRIPT" "$EN" || echo "drive upload failed (files stay in output/)"
python3 tools/progress.py || true
echo "Done: $OUT"; ls -la "$OUT"
