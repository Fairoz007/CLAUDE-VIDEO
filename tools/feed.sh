#!/usr/bin/env bash
# Keep at least 4 unmade scripts ahead of the factory. Plan rows in output/ROWS first (one content-sheet # per line), then reference/next_topics.txt.
cd "$(dirname "$0")/.."
while true; do
  n=$(ls scripts/20*/0[1-9]-*.md | xargs -n1 basename | sed 's/\.md$//' | grep -v -x -F -f <(cat output/DONE.txt output/SKIP.txt; echo @@) | while read s; do [ -f output/$s/$s.mp4 ] || echo $s; done | wc -l)
  if [ "$n" -lt 4 ]; then
    r=$(head -1 output/ROWS 2>/dev/null)
    if [ -n "$r" ]; then echo "$(date -u +%FT%TZ) row $r"; python3 tools/write_script.py --row "$r" && sed -i 1d output/ROWS
    else echo "$(date -u +%FT%TZ) topic"; python3 tools/write_script.py --topics --limit 1; fi
    sleep 60
  else sleep 900; fi
done
