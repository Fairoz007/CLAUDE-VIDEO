#!/usr/bin/env python3
"""Append one delivered video to PROGRESS.md:  python3 tools/fn_progress.py <stem> "<Drive name>"  (skips if already listed)."""
import pathlib, re, sys
P = pathlib.Path(__file__).resolve().parent.parent / "PROGRESS.md"
stem, name = sys.argv[1], sys.argv[2]
s = P.read_text(encoding="utf-8"); rows = re.findall(r"^\| (\d+)/100 \| (\S+) \|", s, re.M)
if any(r[1] == stem for r in rows): sys.exit(0)
n = max((int(r[0]) for r in rows), default=0) + 1
last = list(re.finditer(r"^\| \d+/100 \|.*\n", s, re.M))[-1]
s = s[:last.end()] + f"| {n}/100 | {stem} | {name} (fervent-newton, 3D v2) |\n" + s[last.end():]
P.write_text(s, encoding="utf-8"); print(f"{n}/100")
