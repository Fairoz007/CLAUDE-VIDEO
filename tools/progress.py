#!/usr/bin/env python3
"""Shared progress tracker toward 100 unique long videos: PROGRESS.md (committed, shared by every worker session).
A video counts only if its final mp4 exists, its QA passed (0 glitch frames) and its topic title is not a duplicate.
Run after each finished video; it merges with what other sessions already listed (git pull first)."""
import json, pathlib, re, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
P = ROOT / "PROGRESS.md"


def norm(t):
    t = re.sub(r"[ً-ْـ]", "", t); t = re.sub(r"[إأآ]", "ا", t)
    return re.sub(r"[^\w]", "", t)


rows = {}
if P.exists():
    for line in P.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\| (\d+)/100 \| (.+?) \| (.+?) \| (.+?) \|", line)
        if m: rows[m.group(2)] = (m.group(3), m.group(4))
for out in sorted((ROOT / "output").glob("*/")):
    stem = out.name; mp4 = out / f"{stem}.mp4"; log = ROOT / "output" / f"{stem}.render.log"
    fin = ROOT / "output" / f"{stem}.finish.log"
    if not mp4.exists(): continue
    qa = " ".join(p.read_text(errors="ignore") for p in (log, fin) if p.exists())
    if "glitch frames: 0 []" not in qa: continue
    meta = out / f"{stem}.metadata.json"
    title = (json.loads(meta.read_text())["title"] if meta.exists() else stem).replace(" | ", " — ").replace("|", "—")
    if norm(title) in {norm(t) for s, (t, _) in rows.items() if s != stem}: continue  # duplicate topic
    rows.setdefault(stem, (title, subprocess.run(["date", "-u", "+%F"], capture_output=True, text=True).stdout.strip()))
lines = ["# STORY BEYOND – progress to 100 unique long videos", "",
         "Each worker session appends here after a video passes QA (0 glitch frames) and its title is unique.", "",
         "| # | Video (stem) | Title | Finished |", "|---|---|---|---|"]
for i, (stem, (title, d)) in enumerate(sorted(rows.items(), key=lambda x: (x[1][1], x[0])), 1):
    lines.append(f"| {i}/100 | {stem} | {title} | {d} |")
P.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"progress: {len(rows)}/100")
