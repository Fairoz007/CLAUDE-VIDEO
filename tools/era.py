#!/usr/bin/env python3
"""Era of a video for the 3D sets: "old" (before ~1850: no cars, street lamps, towers, suits, modern uniforms) or "modern".
Override in the script with a line '- **Era:** old' or '- **Era:** modern'. Otherwise: "modern" if years >= 1850 outnumber older years/BC/century marks
in the title and visual notes, else "old".
  python3 tools/era.py scripts/<date>/<stem>.md [plan.json]   -> prints the era; with plan.json, writes plan.era into it"""
import json, re, sys, pathlib

def era(md):
    m = re.search(r"\*\*Era:\*\*\s*(old|modern)", md)
    if m: return m.group(1)
    # only the title lines and the visual notes (not the date/slot line, not the sources)
    outside = "\n".join(l for l in md.splitlines() if l.startswith("# ") or "**Final:**" in l or "**Visuals:**" in l or l.startswith("### Scene"))
    years = [int(y) for y in re.findall(r"(?<!\d)([1-9][0-9]{2,3})(?!\d)", outside) if int(y) <= 2030]
    old = len(re.findall(r"ق\.م|\bBCE?\b|century|القرن", outside)) + sum(y < 1850 for y in years)
    new = sum(y >= 1850 for y in years)
    return "modern" if new > old and new >= 2 else "old"

if __name__ == "__main__":
    e = era(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")); print(e)
    if len(sys.argv) > 2:
        p = pathlib.Path(sys.argv[2]); j = json.loads(p.read_text(encoding="utf-8")); j["plan"]["era"] = e
        p.write_text(json.dumps(j, ensure_ascii=False), encoding="utf-8")
