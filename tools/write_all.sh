#!/usr/bin/env bash
# Keep drafting scripts until every planned long video (outside EXCLUDE_DATES) has one; retries after Gemini overloads.
cd "$(dirname "$0")/.."
for i in $(seq 1 60); do
  python3 tools/write_script.py --topics --limit 3; python3 tools/write_script.py --all --limit 3
  n=$(ls scripts/20*/0[1-9]-*.md | wc -l); echo "$(date -u +%FT%TZ) scripts on disk: $n"
  [ "$n" -ge 57 ] && break
  sleep 300
done
