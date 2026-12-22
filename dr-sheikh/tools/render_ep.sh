#!/bin/bash
# render_ep.sh Long|Short [workers]  (run in the render project): renders the 15 s segments in several processes side by side
# (one browser only fills about one core), then joins them. Safe to run again: finished segments are kept.
cd remotion; ID=$1; W=${2:-2}; sed -i "s/crf: scale === 1 ? 12 : 16/crf: 14/; s/x264Preset: scale === 1 ? 'slow' : undefined/x264Preset: 'veryfast'/" render.mjs; N=$(python3 -c "import json,math;print(math.ceil(json.load(open('src/timeline.json'))['end']*30))"); mkdir -p out/seg-$ID-1x
seq 0 450 $((N-1)) | xargs -P $W -I{} sh -c 'test -f out/seg-'$ID'-1x/$(printf "s%05d" {})-*.flashes || TRIES=1 ONLY={} CONC=2 node render.mjs 1 '$ID' 2>&1 | grep -v -i "memory\|docker"'
TRIES=1 RESUME=1 node render.mjs 1 $ID 2>&1 | grep -v -i "memory\|docker"
