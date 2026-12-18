#!/usr/bin/env bash
# Upload finished Reels from output/ig/ to Drive "Story Beyond/Instagram cheating stories" (owner's OAuth sign-in), each once:
#   NNN <English title> - reel.mp4 / - caption.txt / - cover.jpg     (marker output/ig/<stem>.delivered)
# With --loop it checks every 5 minutes (run beside tools/ig_factory.sh).
cd "$(dirname "$0")/.."; exec 9>/tmp/ig_deliver.lock; flock -n 9 || { echo "another ig_deliver is running"; exit 0; }; export DRIVE_FOLDER=1zXVh0b3ZAUv7MYyok260-koVb1dy9tLn
once() {
  for mp4 in output/ig/[0-9]*.mp4; do [ -e "$mp4" ] || continue; st=$(basename "$mp4" .mp4)
    [ -f "output/ig/$st.delivered" ] && continue
    n=${st%%-*}; en=$(grep -m1 '^# ' "reels/$st.md" | sed 's/.*| *//; s/[^A-Za-z0-9 ,'"'"'-]//g' | cut -c1-60)
    base="$n ${en:-$st}"
    tools/drive_upload.sh "$mp4" "$base - reel.mp4" >/dev/null && \
    tools/drive_upload.sh "output/ig/$st.txt" "$base - caption.txt" >/dev/null && \
    tools/drive_upload.sh "output/ig/$st.jpg" "$base - cover.jpg" >/dev/null && \
    { touch "output/ig/$st.delivered"; echo "[deliver] $(date -u +%FT%TZ) $base"; } || echo "[deliver] FAILED $st"
  done
}
if [ "${1:-}" = --loop ]; then while true; do once; sleep 300; done; else once; fi
