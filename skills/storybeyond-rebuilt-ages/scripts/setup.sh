#!/usr/bin/env bash
# One-time setup of the 3D runtime at output/ra (not in git): three.js, CC0 assets, fonts, map data, page templates.
# Needs hosts api.polyhaven.com, dl.polyhaven.org (assets), raw.githubusercontent.com is not needed. Run from the repo root.
set -e
ROOT=$(pwd); SK="$ROOT/skills/storybeyond-rebuilt-ages"; RA="$ROOT/output/ra"
mkdir -p "$RA"/{src,tools,build,videos,assets/fonts,assets/geo}
cp "$SK"/templates/{story.js,story.html,gulf.js} "$RA/src/"; cp "$SK/scripts/render.py" "$RA/tools/render.py"
cp "$ROOT"/studio/public/fonts/*.ttf "$RA/assets/fonts/"; cp "$ROOT/studio/public/geo/countries.json" "$RA/assets/geo/"
cd "$RA"; [ -d node_modules/three ] || { npm init -y >/dev/null; npm install three@0.169.0 --no-audit --no-fund --loglevel=error; }
python3 -m pip install -q playwright requests 2>/dev/null || true
P="python3 $SK/scripts/polyhaven.py"
[ -f assets/hdri/dikhololo_night.hdr ] || $P hdri dikhololo_night
for t in white_stucco_02 road_damaged aerial_sand damaged_plaster; do [ -f assets/tex/${t}_Diffuse.jpg ] || $P tex $t; done
for m in Lantern_01 concrete_road_barrier Barrel_01 covered_car barrel_stove street_lamp_01 wooden_crate_01; do [ -f assets/models/$m/$m.gltf ] || $P model $m; done
echo "3D runtime ready at $RA. Production: echo 3d > output/SB_STYLE, then tools/resume.sh (or SB_STYLE=3d tools/make_video.sh <script>)."
