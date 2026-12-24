#!/bin/bash
# queue.sh LOGDIR 008 009 ... : renders the episodes one after the other; each waits for output/pc/dr-sheikh-epNNN-slug/READY (made after the checks and the mix)
L=$1; shift; R=$(cd "$(dirname "$0")/../.." && pwd); cd "$R"
for n in "$@"; do until W=$(ls -d output/pc/dr-sheikh-ep$n-*/READY 2>/dev/null); do [ -f $L/stop-queue ] && exit; sleep 5; done
  s=$(basename $(dirname $W)); bash dr-sheikh/tools/finish_ep.sh $n ${s#dr-sheikh-ep$n-} > $L/r$n.log 2>&1; touch $L/done$n; done
