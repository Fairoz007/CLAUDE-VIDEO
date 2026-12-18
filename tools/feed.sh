#!/usr/bin/env bash
# Keep at least 4 unmade scripts ahead of the factory. Plan rows in output/ROWS first (one content-sheet # per line), then reference/next_topics.txt.
# Rows and topics that another worker session has claimed or made (tools/claimed.py) are skipped; ours are claimed in CLAIMS.md and pushed.
cd "$(dirname "$0")/.."
BR=claude/sharp-fermi-6tuiiv
push() { git add CLAIMS.md scripts/INDEX.md scripts/20*/ 2>/dev/null; git commit -qm "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0157dnCummKbAY6cz97vnD92" && for i in 1 2 3 4; do git push -q origin $BR && break; sleep $((i*5)); done; }
while true; do
  n=$(ls scripts/20*/0[1-9]-*.md | xargs -n1 basename | sed 's/\.md$//' | grep -v -x -F -f <(cat output/DONE.txt output/SKIP.txt; echo @@) | while read s; do [ -f output/$s/$s.mp4 ] || echo $s; done | wc -l)
  if [ "$n" -lt 4 ]; then
    python3 tools/claimed.py refresh
    r=$(head -1 output/ROWS 2>/dev/null)
    if [ -n "$r" ] && python3 tools/claimed.py row "$r"; then echo "$(date -u +%FT%TZ) row $r taken by another worker, skipped"; sed -i 1d output/ROWS; continue; fi
    if [ -n "$r" ]; then echo "$(date -u +%FT%TZ) row $r"
      printf -- '- plan #%s — claimed by sharp-fermi (%s)\n' "$r" "$(date -u +%F)" >> CLAIMS.md; push "Claim: plan #$r (sharp-fermi)"
      python3 tools/write_script.py --row "$r" && sed -i 1d output/ROWS && push "Script: plan #$r (sharp-fermi)"
    else echo "$(date -u +%FT%TZ) topic"; python3 tools/write_script.py --topics --limit 1 && push "Script from topic list (sharp-fermi)"; fi
    sleep 60
  else sleep 900; fi
done
