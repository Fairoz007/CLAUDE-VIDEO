#!/usr/bin/env bash
# fervent-newton production loop (v2 3D style): draft -> voice/plan/sound/English text -> 3D render -> QA -> subs,
# metadata, Shorts -> Drive "Story Beyond/Pending upload" -> PROGRESS.md (committed + pushed). Runs until 100 are done.
#   setsid nohup tools/fn_factory.sh >> output/fn_factory.log 2>&1 < /dev/null &      stop: pkill -f fn_factory.sh
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"; mkdir -p output
export SB_STYLE=3d SB_NO_FALLBACK=1
BR=claude/fervent-newton-n3hiqj
log() { echo "[$1] $(date -u +%FT%TZ) ${*:2}"; }
mine() { ls scripts/2027-0[2-9]-*/0[1-3]-*.md scripts/2027-1*/0[1-3]-*.md 2>/dev/null | sort; }
total() { grep -cE '^\| [0-9]+/100 \|' PROGRESS.md; }

prep_worker() {
  while [ "$(total)" -lt 100 ]; do
    ready=0; for s in $(mine); do st=$(basename "$s" .md); [ -f "output/$st/.prepared" ] && [ ! -f "output/$st/.delivered" ] && ready=$((ready+1)); done
    todo=""; for s in $(mine); do st=$(basename "$s" .md); [ -f "output/$st/.prepared" ] || { todo=$s; break; }; done
    if [ -z "$todo" ] && [ $ready -lt 2 ]; then
      todo=$(python3 tools/fn_draft.py 2>>output/fn_draft.log | tail -1)
      [ -n "$todo" ] && log prep "drafted $todo" && { python3 tools/fn_proof.py "$todo" 2>>output/fn_draft.log | tail -1; true; } && git add "$todo" scripts/INDEX.md && git commit -qm "Script: $(basename "$todo" .md) (fervent-newton)" && git push -q origin $BR
      [ -z "$todo" ] && { log prep "no script drafted (queue empty or Gemini busy)"; sleep 1800; continue; }
    fi
    [ -z "$todo" ] && { sleep 600; continue; }
    st=$(basename "$todo" .md); log prep "$st"
    if tools/make_video.sh "$todo" --prep > "output/$st.prep.log" 2>&1; then log prep "prepared $st"
    elif grep -qiE "quota|429|RESOURCE_EXHAUSTED" "output/$st.prep.log"; then log prep "Gemini quota used up, sleeping 1 h"; sleep 3600
    else log prep "FAILED $st: $(tail -2 output/$st.prep.log | tr '\n' ' ')"; sleep 900; fi
  done
}

deliver() {  # $1 script
  local s=$1 st; st=$(basename "$s" .md)
  python3 tools/drive_auth.py token >/dev/null 2>&1 || { log deliver "no Drive sign-in yet; $st waits"; return 1; }
  name=$(python3 - "$st" <<'E'
import json,sys,re
m=json.load(open(f"output/{sys.argv[1]}/{sys.argv[1]}.metadata.json",encoding="utf-8"))
t=m.get("title_en") or m.get("english_title") or ""
if not t:
    for k in ("title","final_title"):
        v=m.get(k,"")
        for sep in ("|"," — "," - "):
            if sep in v: t=v.split(sep)[-1]; break
        if t: break
t=re.sub(r"[^\w ,'&-]","",t).strip()[:60] or sys.argv[1].split("-",2)[-1].replace("-"," ").title()
print(t)
E
)
  python3 tools/deliver.py "$s" "$name" > "output/$st.deliver.log" 2>&1 || { log deliver "FAILED $st: $(tail -2 output/$st.deliver.log | tr '\n' ' ')"; return 1; }
  touch "output/$st/.delivered"; log deliver "$st -> $(tail -1 output/$st.deliver.log)"
  python3 tools/fn_progress.py "$st" "$(tail -1 output/$st.deliver.log | sed 's/delivered as //')" && \
    git add PROGRESS.md && git commit -qm "Progress: $(total)/100 ($st, fervent-newton)" && \
    { git push -q origin $BR || { git fetch -q origin $BR && git merge -q --no-edit FETCH_HEAD && git push -q origin $BR; }; }
}

render_worker() {
  while [ "$(total)" -lt 100 ]; do
    did=0
    for s in $(mine); do
      st=$(basename "$s" .md)
      [ -f "output/$st/.prepared" ] || continue
      [ -f "output/$st/.delivered" ] && continue
      [ -f "output/$st/.failed" ] && continue
      if [ ! -f "output/$st/$st.mp4" ] || [ ! -f "output/$st/shorts/$st-short-C.mp4" ]; then
        log render "$st"
        if tools/make_video.sh "$s" --render > "output/$st.render.log" 2>&1; then log render "DONE $st"
        else log render "FAILED $st: $(tail -3 output/$st.render.log | tr '\n' ' ')"; touch "output/$st/.failed"; continue; fi
      fi
      deliver "$s" && did=1
    done
    [ $did = 0 ] && sleep 300
  done
  log render "100/100 reached"
}
prep_worker & render_worker & wait
