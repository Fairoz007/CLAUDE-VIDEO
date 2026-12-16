#!/usr/bin/env python3
"""Drive sign-in for uploads of any size (own OAuth client in ~/.config/story-beyond/drive_client.json; nothing secret in git).
  python3 tools/drive_auth.py url            -> prints the Google link to open on a phone
  python3 tools/drive_auth.py code "<code or the full http://localhost/?code=... address>"
  python3 tools/drive_auth.py token          -> prints a fresh access token (used by tools/drive_upload.sh)"""
import base64, hashlib, json, os, pathlib, secrets, sys, urllib.parse, requests
D = pathlib.Path.home() / ".config" / "story-beyond"
C = json.load(open(D / "drive_client.json"))["installed"]
SC = "https://www.googleapis.com/auth/drive"
def url():
    v = secrets.token_urlsafe(48); (D / "drive_verifier").write_text(v); os.chmod(D / "drive_verifier", 0o600)
    ch = base64.urlsafe_b64encode(hashlib.sha256(v.encode()).digest()).rstrip(b"=").decode()
    q = dict(client_id=C["client_id"], redirect_uri="http://localhost", response_type="code", scope=SC, access_type="offline",
             prompt="consent", code_challenge=ch, code_challenge_method="S256", login_hint="fairozfaisal2001@gmail.com")
    print(C["auth_uri"] + "?" + urllib.parse.urlencode(q))
def tokreq(**kw):
    r = requests.post(C["token_uri"], data=dict(client_id=C["client_id"], client_secret=C["client_secret"], **kw)); return r.status_code, r.json()
def code(arg):
    if "code=" in arg: arg = urllib.parse.parse_qs(urllib.parse.urlparse(arg.strip()).query)["code"][0]
    st, j = tokreq(code=arg.strip(), code_verifier=(D / "drive_verifier").read_text(), grant_type="authorization_code", redirect_uri="http://localhost")
    if "refresh_token" not in j: sys.exit(f"sign-in failed: {st} {j.get('error')}")
    (D / "drive_token.json").write_text(json.dumps({"refresh_token": j["refresh_token"]})); os.chmod(D / "drive_token.json", 0o600); print("signed in")
def token():
    st, j = tokreq(refresh_token=json.load(open(D / "drive_token.json"))["refresh_token"], grant_type="refresh_token")
    print(j["access_token"]) if "access_token" in j else sys.exit(f"refresh failed: {j.get('error')}")
{"url": lambda: url(), "code": lambda: code(sys.argv[2]), "token": lambda: token()}[sys.argv[1]]()
