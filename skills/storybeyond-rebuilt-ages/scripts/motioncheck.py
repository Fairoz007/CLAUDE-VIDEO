#!/usr/bin/env python3
"""Freeze gate for a finished render (run before delivery; exit 1 if the picture stalls).
Checks 3 ways: ffmpeg freezedetect, mpdecimate (runs of near-identical frames) and per-frame motion
(estimated displacement in px/frame at 1080p = |frame diff| / |gradient| per region of an 8x6 grid on 320x180 gray frames,
upper-quartile region per frame, top 80% of the picture so captions popping in don't hide a frozen shot). Still = moving less than --low px/frame (default 0.5).
  python3 scripts/motioncheck.py VIDEO.mp4 [--low 0.35] [--max 0.5]
A "still run" is >= --max seconds where every frame moves less than --low. Cuts and fades are not stills."""
import argparse, re, subprocess, sys
import numpy as np

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--low", type=float, default=0.5); ap.add_argument("--max", type=float, default=0.5)
a = ap.parse_args(); vid = a.video; SW, SH = 320, 180


def ff(vf):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", vid, "-an", "-vf", vf, "-f", "null", "-"], capture_output=True, text=True).stderr


fz = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", ff(f"scale=640:-2,histeq,freezedetect=n=-50dB:d={a.max}"))]  # histeq: a dark night shot with a walking figure read as frozen; truly repeated frames stay identical and are still caught
kept = [float(x) for x in re.findall(r"pts_time:([\d.]+)", ff("mpdecimate=hi=64*12:lo=64*5:frac=0.33,showinfo"))]
dup = [(k0, k1 - k0) for k0, k1 in zip(kept, kept[1:]) if k1 - k0 >= a.max]
fps = float(eval(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", vid], text=True).strip()))
p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={SW}:{SH}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
prev, d = None, []
while True:
    b = p.stdout.read(SW * SH)
    if len(b) < SW * SH: break
    f = np.frombuffer(b, np.uint8).reshape(SH, SW)[: int(SH * 0.8)].astype(np.float32)
    if prev is not None:  # estimated displacement (px/frame at 1080p) = |diff| / |gradient| per region of an 8x6 grid; the frame
        # scores its upper-quartile region, so static text (title cards, watermark) can't mask a moving picture or vice versa
        m = (f + prev) / 2; g = np.zeros_like(m); g[:-1, :-1] = np.abs(np.diff(m, axis=1))[:-1, :] + np.abs(np.diff(m, axis=0))[:, :-1]; dd = np.abs(f - prev)
        bh, bw, vals = f.shape[0] // 6, SW // 8, []
        for by in range(6):
            for bx in range(8):
                gg = g[by * bh:(by + 1) * bh, bx * bw:(bx + 1) * bw]; w = gg > 3
                if w.sum() > 20: vals.append(dd[by * bh:(by + 1) * bh, bx * bw:(bx + 1) * bw][w].mean() / gg[w].mean())
        d.append(float(np.percentile(vals, 75)) * 1920 / SW if len(vals) >= 4 else 0.0)
    prev = f
d = np.array(d); runs, i = [], 0
while i < len(d):
    if d[i] < a.low:
        j = i
        while j < len(d) and d[j] < a.low: j += 1
        if (j - i) / fps >= a.max: runs.append((i / fps, (j - i) / fps))
        i = j
    else: i += 1
print(f"motion (px/frame at 1080p): median {np.median(d):.2f}, 10th pct {np.percentile(d, 10):.2f}")
print("freezedetect:", [round(x, 2) for x in fz] or "none")
print("mpdecimate (start, s):", [(round(x, 2), round(y, 2)) for x, y in dup] or "none")
print(f"still runs (start, s):", [(round(x, 2), round(y, 2)) for x, y in runs] or "none")
sys.exit(1 if fz or dup or runs else 0)
