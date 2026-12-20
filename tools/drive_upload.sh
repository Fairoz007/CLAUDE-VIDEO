#!/usr/bin/env bash
# Upload a file to the "Story Beyond" Drive folder (any size). Usage: tools/drive_upload.sh FILE [NAME]
# Needs a one-time sign-in: python3 tools/drive_auth.py url / code (token stays in ~/.config/story-beyond, never in git).
FOLDER=${DRIVE_FOLDER:-1X4Yoxepb-DBWbYrSg9-DDber_95QL44c}  # DRIVE_FOLDER=<id> for a subfolder
F="$1"; NAME="${2:-$(basename "$F")}"; TOK=$(python3 "$(dirname "$0")/drive_auth.py" token) || exit 1
MIME=$(file -b --mime-type "$F")
LOC=$(curl -s -D - -o /dev/null -X POST "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id,name,size" \
  -H "Authorization: Bearer $TOK" -H "Content-Type: application/json; charset=UTF-8" -H "X-Upload-Content-Type: $MIME" \
  -d "{\"name\":\"$NAME\",\"parents\":[\"$FOLDER\"]}" | tr -d '\r' | awk -F': ' 'tolower($1)=="location"{print $2}')
[ -n "$LOC" ] || { echo "could not start upload" >&2; exit 1; }
curl -s --retry 3 -X PUT -H "Content-Type: $MIME" -T "$F" "$LOC"  # -T streams from disk (--data-binary loads the whole file into memory)
