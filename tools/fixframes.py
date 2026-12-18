#!/usr/bin/env python3
"""Repair isolated glitch frames (the 3D canvas sometimes draws one frame at the wrong size, tiled).
A glitch is 1-2 frames that differ strongly from both neighbours while the neighbours match each other;
a cut or a fast camera move does not match that test. Each glitch frame is replaced by the frame before it.
  python3 tools/fixframes.py VIDEO.mp4            -> rewrites VIDEO.mp4 (audio copied), prints the frames fixed
  python3 tools/fixframes.py VIDEO.mp4 --check    -> only lists them; exit 1 if any"""
import json, os, pathlib, subprocess, sys
import numpy as np

SW, SH = 160, 90


def probe(vid):
    j = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                            "stream=width,height,r_frame_rate", "-of", "json", vid]))["streams"][0]
    return j["width"], j["height"], j["r_frame_rate"]


def find_glitches(vid):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={SW}:{SH}", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                         stdout=subprocess.PIPE)
    fr = []
    while True:
        b = p.stdout.read(SW * SH)
        if len(b) < SW * SH: break
        fr.append(np.frombuffer(b, np.uint8))
    n = len(fr)
    def d(a, b): return float(np.abs(fr[a].astype(np.int16) - fr[b].astype(np.int16)).mean())
    step = np.array([d(i, i + 1) for i in range(n - 1)])
    T = 4 * float(np.median(step)) + 6
    bad = set()
    for i in range(1, n - 1):
        if step[i - 1] > T and step[i] > T:                      # frame i jumps away and back
            ref = d(i - 1, i + 1)
            if ref < 0.35 * min(step[i - 1], step[i]): bad.add(i)
        if i + 2 < n and step[i - 1] > T and step[i + 1] > T and step[i] < T:   # 2-frame glitch i, i+1
            ref = d(i - 1, i + 2)
            if ref < 0.35 * min(step[i - 1], step[i + 1]) and d(i - 1, i) > T: bad |= {i, i + 1}
    return n, sorted(bad)


def main():
    vid = sys.argv[1]
    n, bad = find_glitches(vid)
    print(f"{vid}: {n} frames, glitch frames: {bad[:40]}{'...' if len(bad) > 40 else ''} ({len(bad)})")
    if bad and "--check" not in sys.argv:
        pathlib.Path(vid + ".glitches.txt").write_text(" ".join(map(str, bad)) + "\n")  # full list, for review
    if "--check" in sys.argv: sys.exit(1 if bad else 0)
    if not bad: return
    w, h, rate = probe(vid)
    tmp = vid + ".fix.mp4"
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", vid, "-f", "rawvideo", "-pix_fmt", "yuv420p", "-"], stdout=subprocess.PIPE)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{w}x{h}", "-r", rate, "-i", "-",
                            "-i", vid, "-map", "0:v", "-map", "1:a?", "-c:v", "libx264", "-crf", "18", "-preset", "fast",
                            "-pix_fmt", "yuv420p", "-c:a", "copy", tmp], stdin=subprocess.PIPE)
    size = w * h * 3 // 2; prev = None; badset = set(bad); i = 0
    while True:
        b = dec.stdout.read(size)
        if len(b) < size: break
        if i in badset and prev is not None: b = prev
        enc.stdin.write(b); prev = b; i += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    if enc.returncode != 0: sys.exit("encode failed")
    os.replace(tmp, vid)
    print(f"fixed {len(bad)} frames")


if __name__ == "__main__":
    main()
