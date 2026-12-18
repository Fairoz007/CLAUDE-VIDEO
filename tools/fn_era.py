#!/usr/bin/env python3
"""Mark a 3D plan as pre-modern ("era": "old") when every year written in the script is before 1900,
so the 3D page dresses people in robes (no overalls/suits).   python3 tools/fn_era.py SCRIPT.md PLAN.json"""
import json, re, sys
md = open(sys.argv[1], encoding="utf-8").read()
years = [int(y) for y in re.findall(r"(?<!\d)(1[0-9]{3}|20[0-9]{2})(?!\d)", md.split("## 2.", 1)[-1].split("## 3.")[0])]
p = json.load(open(sys.argv[2], encoding="utf-8"))
fiction = "Content sheet #:** fiction" in md or "Original fiction" in md
p["plan"]["genre"] = "fiction" if fiction else "history"
p["plan"]["era"] = "old" if (years and max(years) < 1900) or (fiction and not any(y >= 1900 for y in years)) else "modern"
json.dump(p, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False)
print("era:", p["plan"]["era"], "genre:", p["plan"]["genre"], "max year:", max(years) if years else None)
