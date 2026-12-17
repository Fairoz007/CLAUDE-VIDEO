#!/usr/bin/env bash
# Put a finished video's files into the Drive folder "Pending upload" (Long videos / Short videos / Subtitles / Thumbnail subfolders;
# metadata + script in the folder itself): tools/deliver_pending.sh <stem>
ROOT=$(cd "$(dirname "$0")/.." && pwd); STEM=$1; OUT="$ROOT/output/$STEM"; S=$(ls "$ROOT"/scripts/20*/$STEM.md | head -1)
TOP=1wKZWCOcAyOSCzEQdprnkfXpFABhilXco; LONG=11dpbKoiJrMoweWdq2cW09T6SH4Vt09B5; SHORT=1qCVwgNs7aTQIx4rwoxAyoIYOQEPqdGLL; SUB=12368xmV8IBdX5MENMYWfSMSLLF8kdvGN; THUMB=1Wo3SkwnHsCR58vKnkiXFkdohMXsTHtbZ
up() { [ -f "$2" ] && { DRIVE_FOLDER=$1 "$ROOT/tools/drive_upload.sh" "$2" "$(basename "$2")" >/dev/null || echo "upload failed: $2"; }; }
up $LONG "$OUT/$STEM.mp4"; for f in "$OUT"/shorts/*.mp4; do up $SHORT "$f"; done
up $SUB "$OUT/$STEM.srt"; up $THUMB "$OUT/$STEM-thumbnail.jpg"
up $TOP "$OUT/$STEM.metadata.md"; up $TOP "$OUT/$STEM.metadata.json"; up $TOP "$S"
