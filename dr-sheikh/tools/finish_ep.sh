#!/bin/bash
# finish_ep.sh 003 the-slug : full render of one episode (Long, Short), sound, checks, 12 Shorts; clears its own render pieces as it goes
# (one episode needs about 5 GB while it runs). Safe to run again: finished steps are kept.
B=$(cd "$(dirname "$0")" && pwd); R=$(cd "$B/../.." && pwd); cd "$R/output/pc/dr-sheikh-ep$1-$2" || exit 1
O=$R/output/dr-sheikh/ep$1; mkdir -p $O/shorts; F=$O/dr-sheikh-episode-$((10#$1))-$2.mp4; M=remotion/out
secs(){ ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" 2>/dev/null | cut -d. -f1; }; END=$(python3 -c "import json;print(int(json.load(open('remotion/src/timeline.json'))['end']))")
good(){ local d=$(secs "$1"); [ -n "$d" ] && [ $((d - END)) -ge -1 ]; }
# Remotion leaves about 100 MB in /tmp per piece; clear it when no render is running
clean(){ pgrep -f "render.mjs" >/dev/null || rm -rf /tmp/remotion-webpack-bundle-* /tmp/react-motion-render* /tmp/remotion-v4*-assets*; }
film(){ clean; good $M/master-$1-1x.mp4 || { rm -f $M/master-$1-1x.mp4; bash $B/render_ep.sh $1 2 > r-$1.log 2>&1; }; good $M/master-$1-1x.mp4 || { echo "$1 render not complete"; tail -5 r-$1.log; df -h . | tail -1; exit 1; }; rm -rf $M/seg-$1-1x; clean; }
if [ "$SKIPLONG" != 1 ] && ! good $F; then
  film Long; ffmpeg -v error -y -i $M/master-Long-1x.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset fast -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $F || exit 1
  python3 flicker.py $F; python3 motioncheck.py $F; ffmpeg -hide_banner -vn -i $F -af ebur128 -f null - 2>&1 | grep "I:" | tail -1; ls -la $F; rm -f $M/master-Long-1x.mp4
fi
film Short; python3 cut_shorts.py $O/shorts && python3 flicker.py $M/master-Short-1x.mp4
[ $(ls $O/shorts/*.mp4 | wc -l) -ge 10 ] && rm -f $M/master-Short-1x.mp4
