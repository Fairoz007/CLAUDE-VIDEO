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
    """d1[k] = |f[k+1]-f[k]|, d2[k] = |f[k+2]-f[k]|, d3[k] = |f[k+3]-f[k]| (mean abs, gray 320x180)."""
    proc = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
    hist = []; d1 = []; d2 = []; d3 = []
    while True:
        b = proc.stdout.read(W * H)
        if len(b) < W * H: break
        f = np.frombuffer(b, np.uint8).astype(np.float32)
        hist.append(f); hist = hist[-4:]
        if len(hist) >= 2: d1.append(float(np.abs(hist[-1] - hist[-2]).mean()))
        if len(hist) >= 3: d2.append(float(np.abs(hist[-1] - hist[-3]).mean()))
        if len(hist) >= 4: d3.append(float(np.abs(hist[-1] - hist[-4]).mean()))
    return np.array(d1), np.array(d2), np.array(d3)


def bad_frames(d, cuts):
    """A glitch frame k jumps away from BOTH neighbours while the neighbours match each other
    (frame k-1 ~ frame k+1). Real motion, fades and cuts don't have that signature."""
    d1, d2, d3 = d
    med = float(np.median(d1)); thr = 4 * med + 6
    bad = set()
    for k in range(1, len(d1)):
        if k in cuts:
            continue
        a, b = d1[k - 1], d1[k]  # f[k]-f[k-1], f[k+1]-f[k]
        if a > thr and b > thr and k - 1 < len(d2) and d2[k - 1] < 0.35 * min(a, b):
            bad.add(k)  # one-frame glitch
        if k + 1 < len(d1) and k - 1 < len(d3) and a > thr and d1[k + 1] > thr and d3[k - 1] < 0.35 * min(a, d1[k + 1]):
            bad |= {k, k + 1}  # two-frame glitch (k-1 ~ k+2)
    return sorted(bad), med


def main():
    vid = sys.argv[1]
    cuts = set()
    if "--shots" in sys.argv:
        p = json.load(open(sys.argv[sys.argv.index("--shots") + 1]))["plan"]
        for s in p["shots"]:
            f = round(s["from"] * p["fps"]); cuts |= {f - 1, f, f + 1}
        fps = p["fps"]
        for sc in p.get("scenes", []):  # dip-to-dark between scenes: expected brightness change
            c = round(sc["from"] * fps); cuts |= set(range(c - int(0.5 * fps), c + int(0.5 * fps) + 1))
        n = round(p["duration"] * fps)
        cuts |= set(range(0, int(0.8 * fps))) | set(range(n - int(1.4 * fps), n + 2))
    d = diffs(vid)
    bad, med = bad_frames(d, cuts)
    print(f"QA {vid}: {len(d[0]) + 1} frames, median change {med:.2f}, glitch frames: {len(bad)} {bad[:15]}{'...' if len(bad) > 15 else ''}")
    if bad and "--repair" in sys.argv:
        out = sys.argv[sys.argv.index("--repair") + 1]
        runs = []
        for f in bad:
            if runs and f == runs[-1][1] + 1: runs[-1][1] = f
            else: runs.append([f, f])
        # freezeframes takes the source stream twice: [main][replacement source]
        chain, cur = [], "[0:v]"
        for i, (a, b) in enumerate(runs):
            chain.append(f"{cur}split[m{i}][r{i}];[m{i}][r{i}]freezeframes=first={a}:last={b}:replace={a - 1}[f{i}]")
            cur = f"[f{i}]"
        filt = ";".join(chain)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", vid, "-filter_complex", filt, "-map", cur, "-map", "0:a?",
                        "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-c:a", "copy", out], check=True)
        dd = diffs(out); bad2, _ = bad_frames(dd, cuts)
        print(f"QA after repair {out}: glitch frames: {len(bad2)} {bad2[:15]}")
        sys.exit(1 if bad2 else 0)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
