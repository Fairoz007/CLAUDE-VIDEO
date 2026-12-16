# Uploading to Google Drive ("Story Beyond" folder, any file size)
`tools/drive_upload.sh FILE [NAME]` uploads into the Story Beyond folder; `tools/finish.sh` calls it after every video (non-fatal).
Each machine signs in once with the owner's own Google OAuth client (the client JSON is never in git):
1. Put the owner's `client_secret_*.json` at `~/.config/story-beyond/drive_client.json` (chmod 600).
2. `python3 tools/drive_auth.py url` -> the owner opens the link on a phone, signs in as the Drive owner, allows Drive access.
3. The browser then fails on `http://localhost/?...code=...`: the owner pastes that full address; run `python3 tools/drive_auth.py code "<address>"`.
The refresh token lands in `~/.config/story-beyond/drive_token.json` (chmod 600, not in git). Test: `python3 tools/drive_auth.py token`.
