#!/usr/bin/env bash
# great-cori maker queue: renders scripts listed in output/cori_queue.txt one after another (steps are cached).
# Add a line (script path) to the queue file to schedule it. Done ones are logged in output/cori_done.txt.
cd "$(dirname "$0")/.."; export SB_STYLE=3d CHUNK=${CHUNK:-240} SB_NO_FALLBACK=1
touch output/cori_queue.txt output/cori_done.txt output/cori_failed.txt
while true; do
  while pgrep -f "make_video.sh .*--prep" >/dev/null || pgrep -f "make_video.sh scripts" -a | grep -v -- --prep | grep -q .; do sleep 60; done
  next=$(cat output/cori_done.txt output/cori_failed.txt > output/.cori_skip; grep -v -x -F -f output/.cori_skip output/cori_queue.txt | head -1)
  [ -z "$next" ] && { sleep 120; continue; }
  stem=$(basename "$next" .md)
  echo "$(date -u +%FT%TZ) start $stem"
  tools/make_video.sh "$next" > "output/$stem.log" 2>&1 < /dev/null
  if [ -s "output/$stem/$stem.mp4" ] && [ -d "output/$stem/shorts" ]; then echo "$next" >> output/cori_done.txt; echo "$(date -u +%FT%TZ) done $stem"
  else echo "$next" >> output/cori_failed.txt; echo "$(date -u +%FT%TZ) FAILED $stem (see output/$stem.log; skipped, fix by hand then remove it from output/cori_failed.txt)"; sleep 60; fi
done
