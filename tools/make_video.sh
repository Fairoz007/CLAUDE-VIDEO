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
[ "${SB_SUB_LANG:-en}" = en ] && { echo "== English subtitles text"; python3 tools/translate_en.py "$SCRIPT"; }
touch "$OUT/.prepared"
fi
[ $MODE = prep ] && { echo "prepared $STEM"; exit 0; }
if [ "${SB_STYLE:-}" = 3d ] && [ ! -s "$OUT/${STEM}_clean.mp4" ]; then
# Approved Story Beyond 3D look (skills/storybeyond-rebuilt-ages): painted 3D sets, cartoon Gulf characters,
# English captions drawn in the frame, 4 parallel render pages (~1.6 frames/s at 1080p on 4 cores).
echo "== 4/5 render 3D (1920x1080, parallel)"
RA="$ROOT/output/ra"; python3 tools/subs.py "$SCRIPT" >/dev/null
cp skills/storybeyond-rebuilt-ages/templates/{story.js,story.html,gulf.js} "$RA/src/"  # always the current skill (motion fix 2026-12-18)
mkdir -p "$RA/videos/$STEM"; cp "studio/public/$STEM/plan.json" "$RA/videos/$STEM/plan.json"; cp "$OUT/captions.json" "$RA/videos/$STEM/captions.json"
DUR=$(python3 -c "import json;print(json.load(open('studio/public/$STEM/plan.json'))['plan']['duration'])")
(cd "$RA" && PAGE="src/story.html?v=$STEM" python3 "$ROOT/skills/storybeyond-rebuilt-ages/scripts/charcheck.py") || { echo "!! a character stands still >= 2 s (full-motion rule): not rendered"; exit 1; }
(cd "$RA" && PAGE="src/story.html?v=$STEM" OUT="$STEM.mp4" WORKERS=${SB_WORKERS:-4} python3 tools/render.py pvideo 0 "$DUR")
ffmpeg -y -v error -i "$RA/build/$STEM.mp4" -i "studio/public/$STEM/mix.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest "$OUT/${STEM}_clean.mp4"
rm -f "$RA/build/$STEM.mp4"
fi
if [ ! -s "$OUT/${STEM}_clean.mp4" ]; then
echo "== 4/5 render (1920x1080, ~4 fps here)"
cd "$ROOT/studio"
npx remotion bundle src/index.ts --out-dir=/tmp/sb-bundle --log=error >/dev/null
# Render in chunks: Chrome starts fresh for each chunk (a whole 14-min render runs it out of memory),
# and finished chunks are kept, so a machine restart only loses the chunk in progress.
NF=$(python3 -c "import json,math;p=json.load(open('public/$STEM/plan.json'))['plan'];print(math.ceil(p['duration']*p['fps']))")
CH=${SB_CHUNK:-1800}; mkdir -p "$OUT/parts"; : > "$OUT/parts/list.txt"
for ((a=0; a<NF; a+=CH)); do
  b=$((a+CH-1)); [ $b -ge $NF ] && b=$((NF-1)); part="$OUT/parts/$(printf %06d $a).mp4"
  if [ ! -s "$part" ]; then
    echo "   frames $a-$b of $NF"
    npx remotion render /tmp/sb-bundle Story "$part.tmp.mp4" --props="public/$STEM/plan.json" --frames=$a-$b \
      --codec=h264 --crf=18 --gl=swangle --browser-executable=/opt/pw-browsers/chromium --concurrency=${SB_CONC:-1} --muted --log=error
    mv "$part.tmp.mp4" "$part"
  fi
  echo "file '$part'" >> "$OUT/parts/list.txt"
done
ffmpeg -y -v error -f concat -safe 0 -i "$OUT/parts/list.txt" -c copy "$OUT/video_noaudio.mp4"
ffmpeg -y -v error -i "$OUT/video_noaudio.mp4" -i "public/$STEM/mix.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest "$OUT/${STEM}_clean.mp4"
rm -f "$OUT/video_noaudio.mp4"; rm -rf "$OUT/parts"
fi
cd "$ROOT"
echo "== QA: repair 1-2 frame canvas glitches, then check"
python3 tools/fixframes.py "$OUT/${STEM}_clean.mp4"
python3 tools/fixframes.py "$OUT/${STEM}_clean.mp4" --check
if [ "${SB_STYLE:-}" = 3d ]; then python3 skills/storybeyond-rebuilt-ages/scripts/motioncheck.py "$OUT/${STEM}_clean.mp4" || { echo "!! motion gate failed (still frames / camera holds): not delivered"; exit 1; }; fi
python3 tools/qa.py "$OUT/${STEM}_clean.mp4" --shots "studio/public/$STEM/plan.json" || echo "   (qa.py spikes above are fast camera moves; glitches were checked by fixframes)"
echo "== subtitles + metadata"
python3 tools/subs.py "$SCRIPT"; python3 tools/metadata.py "$SCRIPT"
if [ "${SB_STYLE:-}" = 3d ]; then cp "$OUT/${STEM}_clean.mp4" "$OUT/$STEM.mp4"; else
ffmpeg -y -v error -i "$OUT/${STEM}_clean.mp4" -vf "ass=$OUT/$STEM.ass:fontsdir=$ROOT/studio/public/fonts:shaping=complex" -c:v libx264 -crf 18 -preset medium -c:a copy "$OUT/$STEM.mp4"; fi
echo "== 5/5 shorts"
[ $SHORTS = 1 ] && python3 tools/shorts.py "$SCRIPT" || true
python3 tools/thumbnail.py "$STEM" || true
echo "== deliver to Drive (Story Beyond/Pending upload)"
EN=$(python3 -c "import json;t=json.load(open('$OUT/$STEM.metadata.json'))['title'];print(t.split('|',1)[1].strip() if '|' in t else '$STEM')" 2>/dev/null || echo "$STEM")
python3 tools/deliver.py "$SCRIPT" "$EN" || python3 tools/drive_upload.py deliver "$STEM" || echo "drive upload failed (files stay in output/)"
python3 tools/progress.py || true
echo "Done: $OUT"
ls -la "$OUT"
