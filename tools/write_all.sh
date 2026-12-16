#!/usr/bin/env bash
# Keep drafting scripts until every planned long video (outside EXCLUDE_DATES) has one; retries after Gemini overloads.
cd "$(dirname "$0")/.."
for i in $(seq 1 60); do
  python3 tools/write_script.py --all --limit 3 && left=$(python3 tools/write_script.py --all --limit 0 2>/dev/null | wc -l)
  n=$(ls scripts/20*/0[1-9]-*.md | wc -l); echo "$(date -u +%FT%TZ) scripts on disk: $n"
  [ "$n" -ge 42 ] && break
  sleep 300
done
