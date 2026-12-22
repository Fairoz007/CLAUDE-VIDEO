#!/bin/bash
# Redraw every character sheet from the cast file: bash dr-sheikh/tools/sheets.sh   (after new_episode.py made a project)
set -e; ROOT=$(cd "$(dirname "$0")/../.." && pwd); P="$ROOT/output/pc/${1:-dr-sheikh-sample-30s}/remotion"
cp -r "$ROOT"/dr-sheikh/kit/engine/. "$P/src/engine/"; cp -r "$ROOT"/dr-sheikh/kit/film/. "$P/src/film/"
cd "$P"; node "$ROOT/dr-sheikh/tools/sheets.mjs" "$ROOT/dr-sheikh/characters"
