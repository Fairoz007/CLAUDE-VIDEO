#!/usr/bin/env bash
# Instagram Reels loop (fictional cheating dramas, vertical): keep 2 Reels prepared ahead (script -> proofread -> voice/plan/sound/English),
# render prepared Reels one at a time into output/ig/ (mp4 + caption txt + cover jpg). Uploading to Drive
# "Story Beyond/Instagram cheating stories" is done from the Claude session (Drive connector).
#   setsid nohup tools/ig_factory.sh >> output/ig_factory.log 2>&1 < /dev/null &      stop: pkill -f ig_factory.sh
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"; mkdir -p output/ig
BR=claude/fervent-newton-n3hiqj
log() { echo "[$1] $(date -u +%FT%TZ) ${*:2}"; }
commit() { git add reels shots studio/public scripts/INDEX.md 2>/dev/null; git commit -qm "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0157dnCwMPffNMmw5dqpwAGt" && git push -q origin $BR; }
prep_worker() {
  while true; do
    ahead=0; todo=""
    for s in reels/[0-9]*.md; do [ -e "$s" ] || continue; st=$(basename "$s" .md)
      if [ -f "output/$st/.prepared" ]; then [ -s "output/ig/$st.mp4" ] || ahead=$((ahead+1)); elif [ -z "$todo" ]; then todo=$s; fi; done
    if [ -z "$todo" ] && [ $ahead -lt 2 ]; then
      todo=$(python3 tools/ig_write.py 2>>output/ig_write.log | tail -1)
      [ -z "$todo" ] && { log prep "no new Reel script (queue used up or Gemini busy)"; sleep 1800; continue; }
      python3 tools/fn_proof.py "$todo" >>output/ig_write.log 2>&1 || true
      log prep "drafted $todo"; commit "Reel script: $(basename "$todo" .md) (fervent-newton)"
    fi
    [ -z "$todo" ] && { sleep 300; continue; }
    st=$(basename "$todo" .md)
    if tools/ig_make.sh "$todo" --prep > "output/$st.prep.log" 2>&1; then log prep "prepared $st"; commit "Reel plan: $st"
    elif grep -qi "quota used up" "output/$st.prep.log"; then log prep "Gemini quota used up, sleeping 1 h"; sleep 3600
    else log prep "FAILED $st: $(tail -2 output/$st.prep.log | tr '\n' ' ')"; sleep 900; fi
  done
}
render_worker() {
  while true; do
    did=0
    for s in reels/[0-9]*.md; do [ -e "$s" ] || continue; st=$(basename "$s" .md)
      [ -f "output/$st/.prepared" ] || continue; [ -s "output/ig/$st.mp4" ] && continue; [ -f "output/$st/.failed" ] && continue
      log render "$st"
      if tools/ig_make.sh "$s" > "output/$st.render.log" 2>&1; then log render "DONE $st"; did=1
      else log render "FAILED $st: $(tail -3 output/$st.render.log | tr '\n' ' ')"; touch "output/$st/.failed"; fi
    done
    [ $did = 0 ] && sleep 120
  done
}
prep_worker & render_worker & wait
