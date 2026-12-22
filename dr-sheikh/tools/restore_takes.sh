#!/bin/bash
# puts the saved voice takes of an episode back (new machine): restore_takes.sh ep002-locked-in
cd "$(dirname "$0")/../.."; D=voice/dr-sheikh-$1/gemini; mkdir -p $D
for f in dr-sheikh/last-heartbeat/episodes/${1:0:5}/voice-takes/*.flac; do b=$(basename $f .flac); [ -f $D/$b.pcm ] || ffmpeg -v error -i $f -f s16le -ar 24000 -ac 1 $D/$b.pcm; touch $D/$b.ok; done; ls $D | wc -l
