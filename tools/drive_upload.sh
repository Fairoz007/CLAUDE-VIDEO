#!/usr/bin/env bash
# Upload a file to the "Story Beyond" Drive folder (any size). Usage: tools/drive_upload.sh FILE [NAME]
# Needs a one-time `gcloud auth login --no-launch-browser --enable-gdrive-access` (token stays in ~/.config/gcloud, never in git).
FOLDER=1X4Yoxepb-DBWbYrSg9-DDber_95QL44c
F="$1"; NAME="${2:-$(basename "$F")}"; TOK=$(gcloud auth print-access-token) || exit 1
MIME=$(file -b --mime-type "$F")
LOC=$(curl -s -D - -o /dev/null -X POST "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id,name,size" \
  -H "Authorization: Bearer $TOK" -H "Content-Type: application/json; charset=UTF-8" -H "X-Upload-Content-Type: $MIME" \
  -d "{\"name\":\"$NAME\",\"parents\":[\"$FOLDER\"]}" | tr -d '\r' | awk -F': ' 'tolower($1)=="location"{print $2}')
[ -n "$LOC" ] || { echo "could not start upload" >&2; exit 1; }
curl -s --retry 3 -X PUT -H "Content-Type: $MIME" --data-binary @"$F" "$LOC"
