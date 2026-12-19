#!/usr/bin/env python3
"""Add long videos that other sessions delivered to Drive "Pending upload/Long videos" to PROGRESS.md,
then renumber the counted rows 1..N in order. A row's Drive number is the leading "NN " of its third column.
Usage: python3 tools/reconcile.py   (prints what it added)"""
import json, pathlib, re, subprocess, urllib.parse, urllib.request
ROOT = pathlib.Path(__file__).resolve().parent.parent
LONG = "11dpbKoiJrMoweWdq2cW09T6SH4Vt09B5"
ROW = re.compile(r"^\| (\d+)/100 \| ([^|]+) \| (.*)$")

tok = subprocess.run(["python3", str(ROOT / "tools/drive_auth.py"), "token"], capture_output=True, text=True, check=True).stdout.strip()
q = urllib.parse.quote(f"'{LONG}' in parents and trashed = false")
req = urllib.request.Request(f"https://www.googleapis.com/drive/v3/files?q={q}&fields=files(name)&pageSize=1000", headers={"Authorization": f"Bearer {tok}"})
drive = {}
for f in json.load(urllib.request.urlopen(req, timeout=60))["files"]:
    m = re.match(r"(\d+) (.+?)(?: - long)?\.mp4$", f["name"])
    if m: drive[int(m.group(1))] = m.group(2)

p = ROOT / "PROGRESS.md"; L = p.read_text(encoding="utf-8").split("\n")
rows = [i for i, l in enumerate(L) if ROW.match(l)]
have = set()
for i in rows:
    m = re.match(r"(\d+) ", ROW.match(L[i]).group(3).strip())
    if m: have.add(int(m.group(1)))
start = max(have, default=0) - 15  # only recent numbers: older Drive files are counted under their topic rows
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
text = norm("\n".join(L))
new = [n for n in sorted(drive) if n not in have and n > start and norm(drive[n])[:30] not in text]
last = rows[-1]
for n in new:
    slug = re.sub(r"[^a-z0-9]+", "-", drive[n].lower()).strip("-")[:40]
    # keep Drive order: insert before the first row whose Drive number is higher
    pos = next((i for i in rows if (m := re.match(r"(\d+) ", ROW.match(L[i]).group(3).strip())) and int(m.group(1)) > n and int(m.group(1)) > start), None)
    line = f"| 0/100 | {slug} | {n} {drive[n]} (made by another session) |"
    if pos is None: last += 1; L.insert(last, line)
    else: L.insert(pos, line); last += 1
    rows = [i for i, l in enumerate(L) if ROW.match(l)]
    print(f"added Drive {n} {drive[n]}")
k = 0
for i, l in enumerate(L):
    m = ROW.match(l)
    if m: k += 1; L[i] = f"| {k}/100 | {m.group(2)} | {m.group(3)}"
p.write_text("\n".join(L), encoding="utf-8")
print(f"{k}/100")
