"""The Dr. Sheikh score and its two own effects, made in code: free, original, nothing borrowed.
  ./py music.py music/score.wav        (render.sh calls it by itself; it is this file, copied into the project)
Sound of the series: a low bowed drone in D, a men's-hum pad, big frame drums, a plucked oud motif of four notes
(D - Eb - F# - D: "the cord"), and a slow riser before each hit. project.json may hold
  "score": {"hits": [2.0, "7:sheikh"], "calm": [[13, 15]]}   hits = drum + brass-like swell; calm = drums rest.
  "quiet": [[a, b]] = the music fades out completely there (long episodes need silence); the oud changes its tune every 45 s.
Also writes sfx/snap.wav (a string snapping) and sfx/tight.wav (a cord pulled tight, deep creak)."""
import json, os, re, sys, wave
import numpy as np
SR = 48000; TL = json.load(open('remotion/src/timeline.json')); D = TL['end'] + 0.3; n = int(D * SR); rng = np.random.default_rng(11)
cfg = json.load(open('project.json')).get('score', {}); t = np.arange(n) / SR
def when(x):
    if isinstance(x, (int, float)): return float(x)
    a, w, *k = x.split(':'); k = int(k[0]) if k else 0
    return [y['s'] for p in TL['parts'] if p['n'] == int(a) for y in p['words'] if y['w'] == re.sub('[^a-z0-9]', '', w.lower())][k]
hits = [when(h) for h in cfg.get('hits', [])]; calm = [(when(a), when(b)) for a, b in cfg.get('calm', [])]; quiet = [(when(a), when(b)) for a, b in cfg.get('quiet', [])]
out = np.zeros((n, 2)); hz = lambda st: 73.416 * 2 ** (st / 12)          # D2
def add(x, at, g=1.0, pan=0.0):
    a = int(at * SR); a0 = max(0, a); b = min(n, a + len(x))
    if b > a0: out[a0:b, 0] += x[a0 - a:b - a] * g * (1 - pan); out[a0:b, 1] += x[a0 - a:b - a] * g * (1 + pan)
def lp(x, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (f / hi) ** 4), len(x))
# drone: detuned saw-ish strings, opened slowly
def tone(f, m, parts=9, det=0.0): tt = np.arange(m) / SR; return sum(np.sin(2 * np.pi * f * (1 + det) * k * tt + k) / k ** 1.25 for k in range(1, parts))
swell = 0.6 + 0.4 * np.sin(2 * np.pi * t / 11 - 1.2)
for det, pan in ((-0.0022, -0.5), (0.0019, 0.5), (0, 0)): add((tone(hz(0), n, 8, det) + 0.6 * tone(hz(7), n, 6, det) + 0.5 * tone(hz(-12), n, 5, det)) * swell, 0, 0.055, pan)
# hummed pad: D minor -> Eb -> D -> C, four seconds each (phrygian: old, uneasy, large)
chords = [(12, 15, 19), (13, 17, 20), (12, 18, 21), (10, 15, 19)]
for i in range(int(D / 4) + 1):
    m = int(4.8 * SR); tt = np.arange(m) / SR; e = np.sin(np.pi * np.minimum(1, tt / 4.8)) ** 0.8
    for j, st in enumerate(chords[i % 4]):
        vib = 1 + 0.004 * np.sin(2 * np.pi * 4.6 * tt + j); ph = 2 * np.pi * np.cumsum(hz(st) * vib) / SR
        add(lp((np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.35 * np.sin(3 * ph)), 900) * e, i * 4 - 0.4, 0.045 * min(1, 0.4 + i * 0.12), (-0.4, 0, 0.4)[j])
def drum(big):
    m = int((1.5 if big else 0.5) * SR); tt = np.arange(m) / SR; f = (46 if big else 82) + (95 if big else 70) * np.exp(-tt * 26)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * (3.2 if big else 9)) + lp(rng.standard_normal(m), 1900) * np.exp(-tt * 34) * 0.7
def pluck(f, d=2.0):
    N = int(SR / f); buf = lp(rng.uniform(-1, 1, max(N, 64)), 6000)[:N]; m = int(d * SR); y = np.zeros(m); y[:N] = buf
    for a in range(N, m, N):                                              # Karplus-Strong, one period at a time
        p = y[a - N:a]; q = 0.5 * (p + np.roll(p, 1)) * 0.994; e = min(N, m - a); y[a:a + e] = q[:e]
    return y * np.exp(-np.arange(m) / SR * 0.9)
rest = lambda x: any(a <= x < b for a, b in calm)
beat = 60 / 84
for b in range(int(D / beat)):
    x = b * beat
    if rest(x) or x > D - 3: continue
    grow = 0.55 + 0.45 * min(1, x / 16)
    if b % 4 == 0: add(drum(True), x, 0.42 * grow)
    if b % 4 in (2, 3) or (b % 8 == 5): add(drum(False), x, 0.2 * grow, 0.25 if b % 2 else -0.25)
    if b % 4 == 3: add(drum(False), x + beat / 2, 0.15 * grow, -0.3)
motifs = [[(0, 24), (1, 25), (2, 28), (3.5, 24), (6, 22), (7, 24)], [(0, 31), (1.5, 30), (2, 28), (4, 25), (5, 28), (6, 24)], [(0, 24), (2, 19), (3, 22), (4, 24), (6, 25), (6.5, 24)], [(0, 28), (1, 30), (2, 31), (3, 33), (4, 31), (6, 28), (7, 25)]]
for k in range(int(D / (8 * beat)) + 1):
    if k % 8 == 7: continue                                               # the oud takes a breath
    for off, st in motifs[(k // 8) % 4 if D > 90 else 0]:
        x = (k * 8 + off) * beat + beat
        if x < D - 3: add(pluck(hz(st)), x, 0.2, 0.2); add(pluck(hz(st - 12)), x + 0.02, 0.13, -0.25)
for h in hits:                                                            # riser, then the big drum and a low brass chord
    m = int(1.6 * SR); u = np.linspace(0, 1, m); add(lp(rng.standard_normal(m), 2600) * u ** 3, h - 1.6, 0.16); add(drum(True), h, 0.85)
    m = int(2.6 * SR); tt = np.arange(m) / SR; e = np.minimum(1, tt / 0.05) * np.exp(-tt * 1.1)
    for st in (-12, 0, 7, 12): add(np.tanh(tone(hz(st), m, 10) * 1.3) * e, h, 0.13)
fade = np.ones(n); fade[:SR // 4] = np.linspace(0, 1, SR // 4); fade[-2 * SR:] = np.linspace(1, 0, 2 * SR); out *= fade[:, None]
for a, b in quiet: out *= (1 - np.clip(np.minimum((t - a) / 0.5, (b - t) / 1.2), 0, 1))[:, None]
wet = np.zeros_like(out)                                                  # a large stone room
for d, g in ((0.061, .3), (0.113, .24), (0.187, .2), (0.291, .15), (0.433, .1), (0.61, .07)): k = int(d * SR); wet[k:] += out[:-k, ::-1] * g
def save(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; os.makedirs(os.path.dirname(p) or '.', exist_ok=True)
    with wave.open(p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
save(sys.argv[1], out + wet)
m = int(1.1 * SR); tt = np.arange(m) / SR                                 # snap: whip crack, then the loose string singing down
ph = 2 * np.pi * np.cumsum(260 + 900 * np.exp(-tt * 9)) / SR
s = rng.standard_normal(m) * np.exp(-tt * 160) * 1.3 + (np.sin(ph) + 0.5 * np.sin(2.01 * ph) + 0.3 * np.sin(3.02 * ph)) * np.exp(-tt * 6) * 0.6
save('sfx/snap.wav', np.stack([s, np.roll(s, 200)], 1))
m = int(2.4 * SR); tt = np.arange(m) / SR; f = 38 + 14 * tt + 3 * np.sin(2 * np.pi * 7 * tt)
s = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * tt / 2.4) ** 1.5; s = lp(s, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * tt))
save('sfx/tight.wav', np.stack([s, np.roll(s, 400)], 1)); print(f'score {D:.1f} s, {len(hits)} hits')
