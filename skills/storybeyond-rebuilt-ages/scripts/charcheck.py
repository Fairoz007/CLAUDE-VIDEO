#!/usr/bin/env python3
"""Character full-motion gate (owner: "characters need to be in full motion"): no on-screen character may stay in one place.
Loads the page with window.PROBE (no drawing, fast), samples every 1/6 s, and flags any character that is on screen for a
window of --win seconds (default 2) while its feet move less than --min metres (default 0.3) in that window.
  cd output/ra && PAGE="src/story.html?v=<stem>" python3 <skill>/scripts/charcheck.py [start end]     exit 1 if any"""
import json, os, sys
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.join(os.getcwd(), "tools")); import render as R  # output/ra/tools/render.py (server + page)
WIN, MIN, HZ = float(os.environ.get("WIN", 2)), float(os.environ.get("MIN", 0.3)), 6
port = R.serve()
with sync_playwright() as p:
    b, pg = R.open_page(p, port); pg.evaluate("window.PROBE=true")
    dur = pg.evaluate("window.TIMELINE.duration"); t0 = float(sys.argv[1]) if len(sys.argv) > 1 else 0; t1 = float(sys.argv[2]) if len(sys.argv) > 2 else dur
    samples = [(i / HZ, json.loads(pg.evaluate("t=>window.renderAt(t)", i / HZ))) for i in range(int(t0 * HZ), int(t1 * HZ))]
    b.close()
runs, n = {}, int(WIN * HZ)  # character -> merged [start, end] stretches where it stayed within MIN metres for WIN seconds
for i in range(len(samples) - n):
    ta, A = samples[i]; tb, B = samples[i + n]
    if A["shot"] != B["shot"]: continue
    pb = {f["k"]: f for f in B["figs"]}
    for f in A["figs"]:
        g = pb.get(f["k"])
        if g and ((f["x"] - g["x"]) ** 2 + (f["z"] - g["z"]) ** 2) ** 0.5 < MIN:
            r = runs.setdefault(f["k"], [])
            if r and ta - r[-1][1] <= 0.5: r[-1][1] = tb
            else: r.append([ta, tb])
bad = sorted((a, b, k) for k, r in runs.items() for a, b in r)
print(f"characters checked over {len(samples)} samples; still for >= {WIN:g} s:", [f"{a:.1f}-{b:.1f}s {k}" for a, b, k in bad] or "none")
sys.exit(1 if bad else 0)
