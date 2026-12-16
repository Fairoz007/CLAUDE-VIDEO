#!/usr/bin/env bash
# Produce every long-video script that has no finished video yet, oldest date first.
# Stops cleanly when the day's Gemini voice quota is used up (re-run after the reset).
#   tools/run_queue.sh [max_videos=4]
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"
MAX=${1:-4}; n=0
for s in $(ls scripts/20*/0[1-9]-*.md 2>/dev/null | sort); do
  stem=$(basename "$s" .md)
  [ -f "output/$stem/$stem.mp4" ] && continue
  [ $n -ge $MAX ] && break
  echo "=== $(date -u +%FT%TZ) start $stem"
  if tools/make_video.sh "$s" > "output/$stem.log" 2>&1; then
    echo "=== $(date -u +%FT%TZ) done $stem"; echo "$stem" >> output/DONE.txt; n=$((n+1))
  else
    echo "=== $(date -u +%FT%TZ) FAILED $stem (see output/$stem.log)"; tail -5 "output/$stem.log"
    grep -q "quota used up" "output/$stem.log" && { echo "voice quota used up: stopping until reset"; break; }
  fi
done
echo "queue run finished: $n videos"
