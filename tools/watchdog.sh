#!/usr/bin/env bash
# Local watchdog: every 5 min, restart the factory/script writer if a process died (no Claude involved).
# A full machine restart kills this too; the scheduled check (every 30 min) starts it again via resume.sh.
cd "$(dirname "$0")/.."
while true; do
  out=$(tools/resume.sh 2>&1 | grep -E "restarted" || true)
  [ -n "$out" ] && echo "$(date -u +%FT%TZ) $out" >> output/watchdog.log
  sleep 300
done
