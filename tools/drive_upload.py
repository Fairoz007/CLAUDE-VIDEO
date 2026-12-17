#!/usr/bin/env python3
"""Direct Google Drive uploads (no size limit) with the user's own OAuth desktop client.

One-time sign-in:
  python3 tools/drive_upload.py auth-url            # open the printed link, sign in, allow
  python3 tools/drive_upload.py auth-code 'URL_OR_CODE'   # paste the localhost URL you land on (it won't load; that's fine)
Use:
  python3 tools/drive_upload.py deliver <stem>      # long video, Shorts, .srt, metadata, script -> Drive "Story Beyond videos/<stem>"
  python3 tools/drive_upload.py upload FILE [--folder "Story Beyond videos/sub"]

Scope is drive.file: the app can only see files and folders it created itself, nothing else in the Drive.
Client file and token live in ~/.config/story-beyond (chmod 600), never in the project.
"""
import base64, hashlib, json, os, pathlib, secrets, sys, time, urllib.parse
import requests

CFG = pathlib.Path.home() / ".config/story-beyond"
CLIENT = CFG / "drive_client.json"
TOKEN = CFG / "drive_token.json"
PKCE = CFG / "drive_pkce.json"
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCOPE = "https://www.googleapis.com/auth/drive.file"
TOP = "Story Beyond videos"


def client():
    d = json.loads(CLIENT.read_text()); return d.get("installed") or d.get("web")


def save(p, obj):
    old = os.umask(0o077); p.write_text(json.dumps(obj)); os.umask(old); p.chmod(0o600)


def auth_url():
    c = client(); v = secrets.token_urlsafe(64)
    ch = base64.urlsafe_b64encode(hashlib.sha256(v.encode()).digest()).rstrip(b"=").decode()
    save(PKCE, {"verifier": v})
    q = {"client_id": c["client_id"], "redirect_uri": "http://localhost", "response_type": "code", "scope": SCOPE,
         "access_type": "offline", "prompt": "consent", "code_challenge": ch, "code_challenge_method": "S256"}
    print(c["auth_uri"] + "?" + urllib.parse.urlencode(q))


def auth_code(arg):
    code = urllib.parse.parse_qs(urllib.parse.urlparse(arg).query).get("code", [arg])[0]
    c = client(); v = json.loads(PKCE.read_text())["verifier"]
    r = requests.post(c["token_uri"], data={"code": code, "client_id": c["client_id"], "client_secret": c["client_secret"],
                                             "redirect_uri": "http://localhost", "grant_type": "authorization_code", "code_verifier": v}, timeout=60)
    j = r.json()
    if "refresh_token" not in j:
        sys.exit(f"sign-in failed: {j.get('error')} {j.get('error_description', '')}")
    save(TOKEN, {"refresh_token": j["refresh_token"]}); PKCE.unlink(missing_ok=True)
    print("Drive sign-in saved.")


_tok = {"t": None, "exp": 0}


def access():
    if _tok["t"] and time.time() < _tok["exp"] - 60:
        return _tok["t"]
    c = client(); rt = json.loads(TOKEN.read_text())["refresh_token"]
    j = requests.post(c["token_uri"], data={"client_id": c["client_id"], "client_secret": c["client_secret"],
                                             "refresh_token": rt, "grant_type": "refresh_token"}, timeout=60).json()
    if "access_token" not in j:
        sys.exit(f"token refresh failed: {j.get('error')} (run auth-url / auth-code again)")
    _tok.update(t=j["access_token"], exp=time.time() + j.get("expires_in", 3600))
    return _tok["t"]


def H():
    return {"Authorization": f"Bearer {access()}"}


def folder(path):
    parent = "root"
    for name in path.split("/"):
        q = f"name = '{name.replace(chr(39), chr(92) + chr(39))}' and mimeType = 'application/vnd.google-apps.folder' and '{parent}' in parents and trashed = false"
        r = requests.get("https://www.googleapis.com/drive/v3/files", headers=H(), params={"q": q, "fields": "files(id)"}, timeout=60).json()
        if r.get("files"):
            parent = r["files"][0]["id"]
        else:
            parent = requests.post("https://www.googleapis.com/drive/v3/files", headers=H(), timeout=60,
                                   json={"name": name, "mimeType": "application/vnd.google-apps.folder", "parents": [parent]}).json()["id"]
    return parent


def upload(path, folder_path):
    path = pathlib.Path(path); pid = folder(folder_path)
    mime = {".jpg": "image/jpeg", ".mp4": "video/mp4", ".srt": "text/plain", ".md": "text/plain", ".txt": "text/plain", ".json": "application/json"}.get(path.suffix, "application/octet-stream")
    size = path.stat().st_size
    q = f"name = '{path.name}' and '{pid}' in parents and trashed = false"
    if requests.get("https://www.googleapis.com/drive/v3/files", headers=H(), params={"q": q, "fields": "files(id,size)"}, timeout=60).json().get("files"):
        print(f"  already there: {path.name}"); return
    init = requests.post("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable", timeout=60,
                         headers={**H(), "X-Upload-Content-Type": mime, "X-Upload-Content-Length": str(size)},
                         json={"name": path.name, "parents": [pid]})
    init.raise_for_status(); url = init.headers["Location"]
    chunk = 32 * 1024 * 1024; sent = 0
    with path.open("rb") as f:
        while sent < size:
            data = f.read(chunk); end = sent + len(data) - 1
            for attempt in range(5):
                try:
                    r = requests.put(url, data=data, timeout=600, headers={**H(), "Content-Range": f"bytes {sent}-{end}/{size}"})
                    if r.status_code in (200, 201, 308): break
                except requests.RequestException:
                    pass
                time.sleep(5 * (attempt + 1))
            else:
                sys.exit(f"upload failed: {path.name}")
            sent = end + 1
    print(f"  uploaded {path.name} ({size / 1e6:.0f} MB)")


def deliver(stem):
    out = ROOT / "output" / stem; dest = f"{TOP}/{stem}"
    files = [out / f"{stem}.mp4", out / f"{stem}-thumbnail.jpg", *sorted((out / "shorts").glob("*.mp4")), out / f"{stem}.srt", out / f"{stem}.metadata.md",
             *ROOT.glob(f"scripts/*/{stem}.md")]
    for p in files:
        if p.exists(): upload(p, dest)
    print(f"delivered {stem} -> Drive/{dest}")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "auth-url": auth_url()
    elif cmd == "auth-code": auth_code(sys.argv[2])
    elif cmd == "deliver": deliver(sys.argv[2])
    elif cmd == "upload":
        fp = sys.argv[sys.argv.index("--folder") + 1] if "--folder" in sys.argv else TOP
        upload(sys.argv[2], fp)
    else: print(__doc__)
