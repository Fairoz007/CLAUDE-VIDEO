"""cut_shorts.py OUTDIR (run in the render project): cuts the finished vertical film (remotion/out/master-Short-1x.mp4) and out/mix.wav
into the Shorts of film/shorts.json, between two lines of the script, with short sound fades; every Short is set to -14 LUFS."""
import json, re, subprocess, sys, pathlib
from concurrent.futures import ThreadPoolExecutor
O = pathlib.Path(sys.argv[1]); O.mkdir(parents=True, exist_ok=True); S = json.load(open('remotion/src/film/shorts.json')); P = {p['n']: p for p in json.load(open('remotion/src/timeline.json'))['parts']}
F = lambda s: round(s * 30) / 30
def lufs(a, d): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(a), '-t', str(d), '-i', 'out/mix.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
def cut(i):
    q = S[i]; a = F(P[q['a']]['start'] - 0.2) + 0.1 if i else 0; b = F(P[S[i + 1]['a']]['start'] - 0.2) if i + 1 < len(S) else F(P[q['b']]['start'] + P[q['b']]['dur'] + 1.2); d = b - a - (2 / 30 if i + 1 < len(S) else 0); g = -14 - lufs(a, d)
    f = O / f"short-{q['n']:02d}-{re.sub('[^a-z0-9]+', '-', q['hook'].lower()).strip('-')}.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.4f}', '-t', f'{d:.4f}', '-i', 'remotion/out/master-Short-1x.mp4', '-ss', f'{a:.4f}', '-t', f'{d:.4f}', '-i', 'out/mix.wav', '-map', '0:v', '-map', '1:a', '-af', f'volume={g:.2f}dB,alimiter=limit=0.8:level=false,afade=t=in:d=0.04,afade=t=out:st={d - 0.25:.3f}:d=0.25', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-threads', '2', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', str(f)], check=True)
    return f'{f.name}: {d:.1f} s'
with ThreadPoolExecutor(2) as ex: print(*ex.map(cut, range(len(S))), sep='\n')
