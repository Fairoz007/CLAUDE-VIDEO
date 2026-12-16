#!/usr/bin/env python3
"""Frame QA: finds 1-2 frame flashes/glitches (spikes in frame-to-frame change).
  python3 tools/qa.py VIDEO.mp4 [--shots plan.json] [--repair OUT.mp4]
Exit 1 if glitches remain. With --repair, every bad frame is replaced by the last good frame before it
(ffmpeg freezeframes), the result is written to OUT.mp4 and checked again.
Shot cuts are expected jumps; with --shots they are ignored."""
import json, subprocess, sys
import numpy as np

W, H = 320, 180


def diffs(vid):
    proc = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
    prev = None; d = []
    while True:
        b = proc.stdout.read(W * H)
        if len(b) < W * H: break
        f = np.frombuffer(b, np.uint8).astype(np.float32)
        if prev is not None: d.append(float(np.abs(f - prev).mean()))
        prev = f
    return np.array(d)


def bad_frames(d, cuts):
    med = float(np.median(d)); thr = 4 * med + 6
    hi = d > thr
    bad = set()
    # a glitch frame k makes both d[k-1] (into it) and d[k] (out of it) jump; a cut makes only one jump
    for k in range(1, len(d)):
        if hi[k - 1] and hi[k] and k not in cuts and k - 1 not in cuts and k + 1 not in cuts:
            bad.add(k)
        if k + 1 < len(d) and hi[k - 1] and hi[k + 1] and not hi[k]:  # two-frame glitch k, k+1 (similar to each other)
            if not ({k - 1, k, k + 1, k + 2} & cuts):
                bad |= {k, k + 1}
    return sorted(bad), med


def main():
    vid = sys.argv[1]
    cuts = set()
    if "--shots" in sys.argv:
        p = json.load(open(sys.argv[sys.argv.index("--shots") + 1]))["plan"]
        for s in p["shots"]:
            f = round(s["from"] * p["fps"]); cuts |= {f - 1, f, f + 1}
    d = diffs(vid)
    bad, med = bad_frames(d, cuts)
    print(f"QA {vid}: {len(d) + 1} frames, median change {med:.2f}, glitch frames: {len(bad)} {bad[:15]}{'...' if len(bad) > 15 else ''}")
    if bad and "--repair" in sys.argv:
        out = sys.argv[sys.argv.index("--repair") + 1]
        runs = []
        for f in bad:
            if runs and f == runs[-1][1] + 1: runs[-1][1] = f
            else: runs.append([f, f])
        filt = ",".join(f"freezeframes=first={a}:last={b}:replace={a - 1}" for a, b in runs)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", vid, "-filter_complex", f"[0:v]{filt}[v]", "-map", "[v]", "-map", "0:a?",
                        "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-c:a", "copy", out], check=True)
        d2 = diffs(out); bad2, _ = bad_frames(d2, cuts)
        print(f"QA after repair {out}: glitch frames: {len(bad2)} {bad2[:15]}")
        sys.exit(1 if bad2 else 0)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
