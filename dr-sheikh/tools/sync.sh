#!/bin/bash
# sync.sh ep002: copies the kit and the episode's source into its render project (made by new_episode.py)
R=$(cd "$(dirname "$0")/.." && pwd); E=$R/last-heartbeat/episodes/$1; P=$(ls -d $R/../output/pc/dr-sheikh-$1-*); cp $R/kit/film/* $E/film/* $P/remotion/src/film/; [ -f $E/project.json ] && cp $E/project.json $P/; cp $R/kit/sfx/*.wav $P/sfx/; cp $R/tools/score.py $P/music.py; cp $R/tools/{checkep,cut_shorts}.py $P/
