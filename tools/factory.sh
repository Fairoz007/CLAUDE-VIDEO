#!/usr/bin/env bash
# Round-the-clock production. Two workers:
#  prep   : voice (Gemini, one shared key) + English subtitle text + PuppetCast project for every script not yet
#           prepared, oldest first. When the day's voice quota is used up it sleeps 1 h and tries again.
#  render : renders videos whose film a maker session has drawn (output/pc/<stem>/.film-ready), one after another
#           (render + gates -> subtitles -> metadata -> Shorts -> Drive). Style: skills/storybeyond-puppetcast only.
# Start:  setsid nohup tools/factory.sh > output/factory.log 2>&1 &      Stop: pkill -f factory.sh
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"; mkdir -p output
# dates owned by another machine/session, one per line in output/EXCLUDE_DATES (e.g. 2026-12-25)
# SB_DATES="2026-12-25 ..." instead limits this machine to its own date folders (one folder per worker, no video made twice).
scripts() { if [ -n "${SB_DATES:-}" ]; then for d in $SB_DATES; do ls scripts/$d/0[1-9]-*.md 2>/dev/null; done | sort; else ls scripts/20*/0[1-9]-*.md 2>/dev/null | sort | grep -v -F -f <(cat output/EXCLUDE_DATES 2>/dev/null; echo "@@none@@"); fi; }
prep_worker() {
  while true; do
    did=0
    for s in $(scripts); do
      stem=$(basename "$s" .md)
      [ -f "output/$stem/.prepared" ] && continue
      grep -q "DRAFT-CHECK" scripts/INDEX.md && grep "DRAFT-CHECK" scripts/INDEX.md | grep -q "$stem" && continue
      echo "[prep] $(date -u +%FT%TZ) $stem"
      if tools/make_video.sh "$s" --prep > "output/$stem.prep.log" 2>&1; then did=1
      elif grep -q "quota used up" "output/$stem.prep.log"; then echo "[prep] voice quota used up, sleeping 1 h"; sleep 3600; continue 2
      else echo "[prep] FAILED $stem"; tail -3 "output/$stem.prep.log"; fi
    done
    [ $did = 0 ] && sleep 600
  done
}
render_worker() {
  while true; do
    did=0
    if [ -f output/PAUSE_RENDER ]; then sleep 300; continue; fi
    for s in $(scripts); do
      [ -f output/PAUSE_RENDER ] && break  # hold takes effect between videos, not only at the end of a pass
      stem=$(basename "$s" .md)
      [ -f "output/$stem/.prepared" ] || continue
      [ -f "output/pc/$stem/.film-ready" ] || continue   # the film is drawn by a maker session (skill step 5)
      [ -f "output/$stem/$stem.mp4" ] && continue
      [ -f "output/$stem/.failed" ] && continue
      while pgrep -f "render.mjs" >/dev/null; do sleep 60; done
      echo "[render] $(date -u +%FT%TZ) $stem"
      if tools/make_video.sh "$s" --render > "output/$stem.render.log" 2>&1; then
        echo "[render] DONE $(date -u +%FT%TZ) $stem"; echo "$stem" >> output/DONE.txt; did=1
      else echo "[render] FAILED $stem"; tail -3 "output/$stem.render.log"; touch "output/$stem/.failed"; fi
    done
    [ $did = 0 ] && sleep 300
  done
}
prep_worker & render_worker & wait
