#!/usr/bin/env bash
# Restart the great-cori queue runner if a container restart killed it.
cd "$(dirname "$0")/.."
pgrep -f cori_queue.sh >/dev/null || { rm -f output/ra/build/_*.tmp.mp4; setsid nohup tools/cori_queue.sh >> output/cori_queue.log 2>&1 < /dev/null & disown; echo restarted; }
