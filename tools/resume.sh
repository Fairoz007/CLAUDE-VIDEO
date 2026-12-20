#!/usr/bin/env bash
# Restart production if the machine restarted (idempotent). Prints a short status line.
cd "$(dirname "$0")/.."; mkdir -p output
# output/STOP (local, not in git): production is stopped on purpose (e.g. waiting for a new style); nothing restarts.
[ -f output/STOP ] && { echo "stopped on purpose: $(cat output/STOP)"; exit 0; }
pgrep -f "tools/watchdog.sh" >/dev/null || { setsid nohup tools/watchdog.sh >/dev/null 2>&1 < /dev/null & echo "watchdog started"; }
# A worker that owns only some date folders keeps them in output/SB_DATES (e.g. "2026-12-25"); it writes no scripts.
[ -f output/SB_DATES ] && export SB_DATES=$(cat output/SB_DATES) SB_NO_FALLBACK=1
[ -f output/SB_STYLE ] && export SB_STYLE=$(cat output/SB_STYLE)
pgrep -f "tools/factory.sh" >/dev/null || { pkill -f "remotion render" ; rm -f output/*/video_noaudio.mp4 output/*/parts/*.tmp.mp4; setsid nohup tools/factory.sh >> output/factory.log 2>&1 < /dev/null & echo "factory restarted"; }
n=$(ls scripts/20*/0[1-9]-*.md | wc -l)
[ -z "${SB_DATES:-}" ] && [ "$n" -lt 42 ] && ! pgrep -f "write_all.sh" >/dev/null && { setsid nohup tools/write_all.sh >> output/scripts.log 2>&1 < /dev/null & echo "script writer restarted"; }
echo "scripts: $n | done: $(cat output/DONE.txt 2>/dev/null | wc -l) | $(tail -1 output/factory.log)"
