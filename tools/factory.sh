#!/usr/bin/env bash
# Round-the-clock production. Two workers:
#  prep   : voice (Gemini, 2 requests/video) + shot plan + sound for every script not yet prepared, oldest first.
#           When the day's voice quota is used up it sleeps 1 h and tries again.
#  render : renders prepared videos one after another (long video -> QA -> subtitles -> metadata -> Shorts).
# Start:  setsid nohup tools/factory.sh > output/factory.log 2>&1 &      Stop: pkill -f factory.sh
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"; mkdir -p output
# dates owned by another machine/session, one per line in output/EXCLUDE_DATES (e.g. 2026-12-25)
# SB_DATES="2026-12-25 ..." instead limits this machine to its own date folders (one folder per worker, no video made twice).
# output/DONE.txt (delivered) and output/SKIP.txt (duplicates of channel topics) are never made again.
skiplist() { cat output/DONE.txt output/SKIP.txt 2>/dev/null; echo "@@none@@"; }
scripts() { _scripts | grep -v -F -f <(skiplist); }
_scripts() { if [ -n "${SB_DATES:-}" ]; then for d in $SB_DATES; do ls scripts/$d/0[1-9]-*.md 2>/dev/null; done | sort; else ls scripts/20*/0[1-9]-*.md 2>/dev/null | sort | grep -v -F -f <(cat output/EXCLUDE_DATES 2>/dev/null; echo "@@none@@"); fi; }
prep_worker() {
  while true; do
    did=0
    for s in $(scripts); do
      stem=$(basename "$s" .md)
      [ -f "output/$stem/.prepared" ] && continue
      if python3 tools/claimed.py script "$s"; then echo "[prep] $stem is claimed or made by another worker, skipped"; echo "$stem" >> output/SKIP.txt; continue; fi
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
    if [ -f output/PAUSE_RENDER ]; then sleep 300; continue; fi  # waiting for the new 3D style to be set up
    for s in $(scripts); do
      [ -f output/PAUSE_RENDER ] && break  # hold takes effect between videos, not only at the end of a pass
      stem=$(basename "$s" .md)
      [ -f "output/$stem/.prepared" ] || continue
      [ -f "output/$stem/$stem.mp4" ] && continue
      [ -f "output/$stem/.failed" ] && continue
      while pgrep -f "remotion render" >/dev/null; do sleep 60; done
      grep -qx "$stem" output/SKIP.txt output/DONE.txt 2>/dev/null && continue
      python3 tools/claimed.py refresh
      if python3 tools/claimed.py script "$s"; then echo "[render] $stem is claimed or made by another worker, skipped"; echo "$stem" >> output/SKIP.txt; continue; fi
      echo "[render] $(date -u +%FT%TZ) $stem"
      if tools/make_video.sh "$s" --render > "output/$stem.render.log" 2>&1; then
        echo "[render] DONE $(date -u +%FT%TZ) $stem"; echo "$stem" >> output/DONE.txt; did=1
        tools/finish.sh "$s" >> output/finish.log 2>&1 || echo "[finish] delivery pending $stem"
      else echo "[render] FAILED $stem"; tail -3 "output/$stem.render.log"; touch "output/$stem/.failed"; fi
    done
    [ $did = 0 ] && sleep 300
  done
}
prep_worker & render_worker & wait
