#!/usr/bin/env python3
"""Is a topic already claimed or made by ANOTHER worker session (any other branch on origin)?
  tools/claimed.py refresh        fetch origin, gather other branches' CLAIMS.md + PROGRESS.md
  tools/claimed.py row N          exit 0 if content-sheet/plan row #N is taken elsewhere
  tools/claimed.py script PATH    exit 0 if the script's topic (title line) is taken elsewhere
  tools/claimed.py text "عنوان"   exit 0 if that title is taken elsewhere
Exit 1 = free. Cache: output/OTHER_CLAIMS.txt (refreshed when older than 20 min)."""
import re, subprocess, sys, time, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / "output" / "OTHER_CLAIMS.txt"


def mine():
    return subprocess.run(["git", "rev-parse", "--abbrev-ref", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()


def refresh():
    subprocess.run(["git", "fetch", "-q", "origin"], cwd=ROOT, capture_output=True, timeout=120)
    me = mine(); out = []
    for b in subprocess.run(["git", "branch", "-r", "--format=%(refname:short)"], cwd=ROOT, capture_output=True, text=True).stdout.split():
        if b.endswith("/HEAD") or b == f"origin/{me}":
            continue
        for f in ("CLAIMS.md", "PROGRESS.md"):
            t = subprocess.run(["git", "show", f"{b}:{f}"], cwd=ROOT, capture_output=True, text=True).stdout
            out += [f"{l} [{b}]" for l in t.splitlines() if l.startswith(("- ", "| "))]
        log = subprocess.run(["git", "log", "--since=4 days ago", "--format=%s", b], cwd=ROOT, capture_output=True, text=True).stdout
        out += [f"commit: {l} [{b}]" for l in log.splitlines()]
    CACHE.write_text("\n".join(out), encoding="utf-8")


def text():
    if not CACHE.exists() or time.time() - CACHE.stat().st_mtime > 1200:
        try: refresh()
        except Exception: pass
    t = CACHE.read_text(encoding="utf-8") if CACHE.exists() else ""
    # a line that only says a claim was released does not count
    # released claims, and this lineage's own claims copied into other branches, do not count
    return "\n".join(l for l in t.splitlines() if not re.search(r"released|free again|story-beyond-1|sharp-fermi", l))


OLD_DRIVE = "1FQViltlUtQ_uipQxxomdPpiE_9XVGSU7"  # "Story Beyond videos": per-video folders of the older style (2026-12-16/17)


def old_drive_stems():
    import json, urllib.parse, urllib.request
    tok = subprocess.run(["python3", str(ROOT / "tools/drive_auth.py"), "token"], capture_output=True, text=True).stdout.strip()
    q = urllib.parse.quote(f"'{OLD_DRIVE}' in parents and trashed = false")
    req = urllib.request.Request(f"https://www.googleapis.com/drive/v3/files?q={q}&fields=files(name)&pageSize=1000", headers={"Authorization": f"Bearer {tok}"})
    return {f["name"] for f in json.load(urllib.request.urlopen(req, timeout=60))["files"]}


def key(s):
    return re.sub(r"[^\w]", "", s)[:20]


def taken_title(title):
    k = key(title)
    return len(k) >= 8 and k in re.sub(r"[^\w\n]", "", text())


def main():
    cmd = sys.argv[1]
    if cmd == "refresh":
        refresh(); return 0
    if cmd == "row":
        n = sys.argv[2]
        return 0 if re.search(rf"#\s?{n}(?!\d)", "\n".join(l for l in text().splitlines() if not l.startswith("commit:") or "plan" in l)) else 1
    if cmd == "text":
        return 0 if taken_title(sys.argv[2]) else 1
    if cmd == "script":
        try:
            if pathlib.Path(sys.argv[2]).stem in old_drive_stems(): return 0
        except Exception: pass
        md = pathlib.Path(sys.argv[2]).read_text(encoding="utf-8")
        title = next((l[2:] for l in md.splitlines() if l.startswith("# ")), "")
        title = title.split("|")[0].split("—")[0].strip()
        return 0 if taken_title(title) else 1
    return 2


if __name__ == "__main__":
    sys.exit(main())
