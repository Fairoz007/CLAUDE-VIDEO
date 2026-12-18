#!/usr/bin/env bash
# Restart production if the machine restarted (idempotent). Prints a short status line.
cd "$(dirname "$0")/.."; mkdir -p output
[ -f output/SB_STYLE ] && export SB_STYLE=$(cat output/SB_STYLE)
pgrep -f "tools/watchdog.sh" >/dev/null || { setsid nohup tools/watchdog.sh >/dev/null 2>&1 < /dev/null & echo "watchdog started"; }
pgrep -f "tools/factory.sh" >/dev/null || { pkill -f "remotion render" ; rm -f output/*/video_noaudio.mp4; setsid nohup tools/factory.sh >> output/factory.log 2>&1 < /dev/null & echo "factory restarted"; }
[ -s output/MY_DATES ] || { echo "idle: no date assigned (output/MY_DATES empty), nothing rendering"; exit 0; }
n=$(ls scripts/20*/0[1-9]-*.md | wc -l)
[ "$n" -lt 0 ] && ! pgrep -f "write_all.sh" >/dev/null && { setsid nohup tools/write_all.sh >> output/scripts.log 2>&1 < /dev/null & echo "script writer restarted"; }
echo "scripts: $n | done: $(cat output/DONE.txt 2>/dev/null | wc -l) | $(tail -1 output/factory.log)"
