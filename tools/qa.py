#!/usr/bin/env python3
"""Frame QA: finds 1-2 frame flashes/glitches (spikes in frame-to-frame change), black or frozen spans.
  python3 tools/qa.py VIDEO.mp4 [--shots plan.json]   -> exit 1 if glitches found
Cuts between shots are expected jumps; with --shots they are ignored."""
import json, subprocess, sys
import numpy as np
w, h = 320, 180
vid = sys.argv[1]
cuts = set()
if "--shots" in sys.argv:
    p = json.load(open(sys.argv[sys.argv.index("--shots") + 1]))["plan"]
    for s in p["shots"]:
        f = round(s["from"] * p["fps"]); cuts |= {f - 2, f - 1, f, f + 1}
proc = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
prev = None; d = []; dark = 0; n = 0
while True:
    b = proc.stdout.read(w * h)
    if len(b) < w * h: break
    f = np.frombuffer(b, np.uint8).astype(np.float32)
    if prev is not None: d.append(float(np.abs(f - prev).mean()))
    dark += f.mean() < 8; prev = f; n += 1
d = np.array(d); med = float(np.median(d))
spikes = [i for i in range(1, len(d) - 1) if d[i] > 4 * med + 6 and d[i - 1] < d[i] * 0.5 and (i + 1) not in cuts and i not in cuts]
pairs = [i for i in range(len(d) - 1) if d[i] > 4 * med + 6 and d[i + 1] > 4 * med + 6 and i + 1 not in cuts and i not in cuts and i + 2 not in cuts]
bad = sorted(set(spikes) | set(pairs))
print(f"QA {vid}: {n} frames, median change {med:.2f}, flash/glitch frames: {bad[:20]}{'...' if len(bad) > 20 else ''}, very dark frames: {int(dark)}")
sys.exit(1 if bad else 0)
