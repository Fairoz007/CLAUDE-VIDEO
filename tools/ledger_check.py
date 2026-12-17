#!/usr/bin/env python3
"""Stick3D-pack rule "adjacent scenes must not share layout/camera/action" applied to a shot plan.
  python3 tools/ledger_check.py studio/public/<stem>/plan.json   (prints a ledger and warnings; exit 0)"""
import json, sys
shots = json.load(open(sys.argv[1]))["plan"]["shots"]
key = lambda s: (s["set"], s.get("light"), tuple((c["role"], c["act"]) for c in s.get("cast", [])), s.get("cam"))
warn = 0; run = 1
for i in range(1, len(shots)):
    a, b = shots[i - 1], shots[i]
    if key(a) == key(b): print(f"shot {i}-{i+1}: identical set/cast/act/camera ({a['set']})"); warn += 1
    run = run + 1 if a["set"] == b["set"] else 1
    if run == 6: print(f"shot {i+1}: 6 shots in a row in '{b['set']}'"); warn += 1
print(f"ledger: {len(shots)} shots, {warn} warnings")
