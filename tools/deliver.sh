#!/usr/bin/env bash
# Upload one finished video to Drive: a subfolder of "Story Beyond" holding the script, .srt, metadata,
# Shorts titles, thumbnail (from the video's frames), long video and Shorts.   tools/deliver.sh scripts/<date>/<stem>.md "<folder name>"
set -euo pipefail
cd "$(dirname "$0")/.."; S=$1; STEM=$(basename "$S" .md); O=output/$STEM; NAME=${2:-$STEM}
TOK=$(python3 tools/drive_auth.py token)
PARENT=$(curl -s -X POST "https://www.googleapis.com/drive/v3/files?fields=id" -H "Authorization: Bearer $TOK" \
  -H "Content-Type: application/json; charset=UTF-8" \
  -d "$(python3 -c 'import json,sys;print(json.dumps({"name":sys.argv[1],"mimeType":"application/vnd.google-apps.folder","parents":["1X4Yoxepb-DBWbYrSg9-DDber_95QL44c"]}))' "$NAME")" \
  | python3 -c 'import json,sys;print(json.load(sys.stdin)["id"])')
python3 tools/thumbnail.py "$STEM" >/dev/null
for k in A B C; do echo "Short $k: $(cat $O/shorts/$STEM-short-$k.txt)"; echo; done > $O/$STEM.shorts.txt
for f in "$S" $O/$STEM.srt $O/$STEM.metadata.md $O/$STEM.shorts.txt $O/$STEM-thumbnail.jpg $O/$STEM.mp4 $O/shorts/*.mp4; do
  DRIVE_FOLDER=$PARENT tools/drive_upload.sh "$f" | python3 -c 'import json,sys;j=json.load(sys.stdin);print(" ", j["name"], j.get("size",""))'
done
echo "https://drive.google.com/drive/folders/$PARENT"
