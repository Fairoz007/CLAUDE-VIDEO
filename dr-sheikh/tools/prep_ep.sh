#!/bin/bash
# prep_ep.sh 008 the-slug : after the voice: film + real word times, sound ends, checks, music, mix; saves the voice in episodes/. Then: finish_ep.sh
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); cd "$R/dr-sheikh"; E=last-heartbeat/episodes/ep$1; V=$R/voice/dr-sheikh-ep$1-$2; W=$R/output/pc/dr-sheikh-ep$1-$2
# never build on the silent draft: the track must be newer than every take, and must have sound
[ -z "$(find $V/gemini -name '*.pcm' -newer $V/voice.wav)" ] && ! ffmpeg -hide_banner -nostats -t 60 -i $V/voice.wav -af volumedetect -f null - 2>&1 | grep -q "mean_volume: -9" || { echo "STOP: $V/voice.wav is an old draft; run voice_gemini.py to the end first"; exit 1; }
python3 tools/new_episode.py $E-$2.md --from $E | tail -3; python3 tools/fit_end.py $1; python3 tools/splitlong.py $1; tools/sync.sh ep$1 | tail -2
mkdir -p $E/voice-takes; cp $V/timeline.json $E/; ffmpeg -v error -y -i $V/voice.wav $E/voice.flac
for k in $(ls $V/gemini/*.ok 2>/dev/null); do b=$(basename $k .ok); [ -f $E/voice-takes/$b.flac ] || ffmpeg -v error -y -f s16le -ar 24000 -ac 1 -i ${k%.ok}.pcm $E/voice-takes/$b.flac; done
rm -f $W/out/mix.wav $W/out/mix-pre.wav; cd $W; python3 checkep.py || true; (cd remotion && npx tsc --noEmit -p . && echo "tsc clean") || true
(cd remotion && nice -n 10 node "$R/dr-sheikh/tools/tryfilm.mjs" 15 2>&1 | grep -a "DRAW ERROR\|pictures") || true  # finds scenes that crash, before the real render
[ "$3" = check ] && exit 0
python3 music.py music/score.wav | tail -1; ./py mix.py | tail -4; echo "PREP DONE $1"
