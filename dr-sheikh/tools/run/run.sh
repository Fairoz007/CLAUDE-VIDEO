#!/bin/bash
# run.sh FROM TO : Kokoro voice -> prep -> render -> checks -> Drive -> PROGRESS -> git, one episode after another.
# Voices the next episode while the current one renders. Stop: touch $S/stop-run
# A voice already saved in episodes/epNNN/voice.flac is used again, never voiced twice. SHORTSONLY="39" : the long video of 39 is already in Drive.
# No Drive sign-in (or a failed upload): the episode stays in output/, gets no PROGRESS row, and is sent on the next run. `run.sh deliver` only sends what waits.
S=${S:-$HOME/drsheikh-work}; R=/home/user/CLAUDE-VIDEO; cd $R; E=dr-sheikh/last-heartbeat/episodes
slug(){ basename $(ls $E/ep$1-*.md) .md | sed "s/^ep$1-//"; }
# one preparation of an episode at a time: a stopped run can leave its own still working in the background
prep(){ ( flock 9; n=$1; s=$(slug $n); [ -f output/pc/dr-sheikh-ep$n-$s/READY ] && return; V=voice/dr-sheikh-ep$n-$s
  [ -s $V/voice.wav ] || { [ -s $E/ep$n/voice.flac ] && mkdir -p $V && cp $E/ep$n/timeline.json $V/ && ffmpeg -v error -y -i $E/ep$n/voice.flac -c:a pcm_s16le $V/voice.wav; }
  { [ -s $V/voice.wav ] && [ -s $V/timeline.json ]; } || (cd dr-sheikh/tools && $S/kok/v/bin/python kokoro_ep.py $S/kok ../last-heartbeat/episodes/ep$n-$s.md) || return 1
  bash dr-sheikh/tools/prep_ep.sh $n $s > $S/prep$n.log 2>&1 && grep -aq "PREP DONE" $S/prep$n.log && { ! grep -a "error TS\|DRAW ERROR" $S/prep$n.log; } && [ -s output/pc/dr-sheikh-ep$n-$s/out/mix.wav ] && touch output/pc/dr-sheikh-ep$n-$s/READY ) 9>$S/prep$1.lock; }
deliver(){ n=$1; s=$(slug $n); N=$((10#$n)); O=output/dr-sheikh/ep$n; F=$(ls $O/dr-sheikh-episode-$N-*.mp4 2>/dev/null | head -1)
  [ -s ~/.config/story-beyond/drive_token.json ] || { echo "WAITING $n rendered, Drive sign-in missing"; return; }
  python3 dr-sheikh/tools/titles.py $n; python3 dr-sheikh/tools/drive_push.py push $N > $S/push$n.log 2>&1 && ! grep -q '^FAILED' $S/push$n.log || { echo "PUSH FAILED $n, will try again"; return; }; (cd dr-sheikh/tools && python3 drive_pending.py move ../notes/youtube-uploaded-2026-12-27.json) >> $S/push$n.log 2>&1
  d=$(python3 -c "import json;print(int(json.load(open('$E/ep$n/timeline.json'))['end']))"); t=$(python3 -c "import json;print(json.load(open('dr-sheikh/last-heartbeat/publish/text-ep$n.json'))['title'])")
  k=$(ls $O/shorts/*.mp4 | wc -l); grep -q "| S1E$N |" dr-sheikh/PROGRESS.md || echo "| S1E$N | last-heartbeat/episodes/ep$n | $t ($((d/60)):$(printf %02d $((d%60)))) + $k vertical Shorts, Kokoro voices | $(date -u +%F) |" >> dr-sheikh/PROGRESS.md
  P=output/pc/dr-sheikh-ep$n-$s; rm -f $P/out/mix-pre.wav $P/music/score.wav; rm -r $P/remotion/out 2>/dev/null
  git add dr-sheikh; [ "$(git diff --cached | grep -a -c 'GOCSPX-\|AQ\.Ab\|sk_[a-z0-9]\{20\}')" = 0 ] || { echo "KEY in diff, not committed"; return; }
  git commit -qm "Dr. Sheikh: Episode $N finished (Kokoro voices)

${TRAILER:?set TRAILER to the commit lines of this session}"; for i in 1 2 3 4; do git push -q -u origin claude/modest-rubin-2zbcti && break; sleep $((i*5)); done; touch $S/sent$n; echo "DELIVERED $n $(date -u +%H:%M) $(grep -c '^sent' $S/push$n.log) files to Drive"; }
waiting(){ for w in $(ls $S/done* 2>/dev/null | sed 's/.*done//'); do [ -f $S/sent$w ] || deliver $w; done; }
[ "$1" = deliver ] && { waiting; exit; }
for x in $(seq $1 $2); do n=$(printf %03d $x); [ -f $S/stop-run ] && exit; s=$(slug $n)
  [ -f $S/done$n ] && continue
  prep $n || { echo "PREP FAILED $n"; exit 1; }
  until [ $(df --output=avail -B1G . | tail -1) -ge 6 ]; do echo "waiting for disk space $(date -u +%H:%M)" > $S/disk-low; sleep 120; [ -f $S/stop-run ] && exit; done; rm -f $S/disk-low
  [ $x -lt $2 ] && (prep $(printf %03d $((x+1))) > $S/nextprep.log 2>&1 &)
  only=$(echo " $SHORTSONLY " | grep -c " $x "); SKIPLONG=$only bash dr-sheikh/tools/finish_ep.sh $n $s >> $S/r$n.log 2>&1; { [ $only = 1 ] || ls output/dr-sheikh/ep$n/dr-sheikh-episode-*.mp4 >/dev/null 2>&1; } && [ $(ls output/dr-sheikh/ep$n/shorts/*.mp4 | wc -l) -ge 10 ] || { echo "RENDER FAILED $n"; tail -5 $S/r$n.log; exit 1; }
  touch $S/done$n; wait; waiting
done; echo ALL DONE
