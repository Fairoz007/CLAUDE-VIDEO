#!/usr/bin/env python3
"""Full-motion gate: fails when the picture stands still too long (a frozen shot).
  python3 motioncheck.py video.mp4 [--max 1.5]     exit 1 and lists the still stretches longer than --max seconds"""
import subprocess, sys
import numpy as np
v = sys.argv[1]; mx = float(sys.argv[sys.argv.index('--max') + 1]) if '--max' in sys.argv else 1.5
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'scale=192:108,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
d = np.frombuffer(raw, np.uint8).reshape(-1, 108, 192).astype(np.float32)
diff = np.abs(np.diff(d, axis=0)).mean(axis=(1, 2)); still = diff < 0.15
bad, run = [], 0
for i, s in enumerate(still):
    run = run + 1 if s else 0
    if run == int(mx * 30) + 1: bad.append(i / 30)
longest = max((len(x) for x in ''.join('1' if s else '0' for s in still).split('0')), default=0)
print(f'motion: {len(d)} frames, longest still {longest / 30:.2f} s, median change {float(np.median(diff)):.2f}')
if bad: print('FROZEN near (s):', ', '.join(f'{t:.1f}' for t in bad)); sys.exit(1)
