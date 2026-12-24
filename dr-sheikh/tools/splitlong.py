#!/usr/bin/env python3
"""splitlong.py 008 [6.5]: shots longer than 6.5 s get one more cut, at the start of a phrase near their middle: a wide view goes closer, a close view goes wider.
Works on episodes/epNNN/film/part*.tsx with the real word times in output/pc. Then sync.sh, checkep.py, and look at stills of the new shots (their times are printed)."""
import glob, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parents[2]; e = sys.argv[1]; mx = float(sys.argv[2]) if len(sys.argv) > 2 else 6.5
TL = json.load(open(glob.glob(str(R / f'output/pc/dr-sheikh-ep{e}-*/remotion/src/timeline.json'))[0])); P = {p['n']: p for p in TL['parts']}; N = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
cue = lambda p, w, k=0: [x['s'] for x in P[p]['words'] if x['w'] == N(w)][k]
env = dict(cue=cue, ps=lambda p: P[p]['start'], pe=lambda p: P[p]['start'] + P[p]['dur'], a=-0.12, __builtins__={})
W = []
for p in TL['parts']:
    seen = {}; last = p['start'] - 0.5
    for x in p['words']: k = seen.get(x['w'], 0); seen[x['w']] = k + 1; W.append((x['s'], p['n'], x['w'], k, x['s'] - last)); last = x['e']
F = {f: open(f).read() for f in sorted(glob.glob(str(R / f'dr-sheikh/last-heartbeat/episodes/ep{e}/film/part[AB].tsx')))}
cuts = []
for f, s in F.items():
    for m in re.finditer(r"^scene\('(\w+)', \[(.*?)\], \(\{", s, re.M):
        body, off = m[2], m.start(2); d = 0; st = None
        for i, c in enumerate(body):                                      # the entries of the list, by their brackets
            if c == '[':
                if d == 0: st = i
                d += 1
            elif c == ']':
                d -= 1
                if d == 0: t = body[st:i + 1]; q = re.match(r"\[(.*?), (\[.*|\.\.\..*)\]$", t); cuts.append([eval(q[1], env), f, off + i + 1, q[2], m[1]])
new = []
for x, y in zip(cuts, cuts[1:] + [[TL['end']]]):
    if y[0] - x[0] <= mx: continue
    mid = (x[0] + y[0]) / 2; c = [w for w in W if x[0] + 2 < w[0] < y[0] - 1.8 and w[2].isalpha()]
    if not c: print('no word to cut at:', x[4], round(x[0], 1)); continue
    s, p, w, k, g = min(c, key=lambda w: abs(w[0] - mid) - min(1.6, 5 * w[4])); b = x[3]
    z = lambda n, big: str(round(float(n) * (1.45 if big else 0.68)))
    if b.startswith('...'): m = re.search(r"\((-?[\d.]+), (-?[\d.]+)\)$", b); big = float(m[2]) <= 700; b = b[:m.start()] + f'({z(m[2], big)}, {z(float(m[2]) * 0.92, big)})'
    else: q = [t.strip() for t in b.rstrip(']').split('[')[-1].split(', ')]; big = float(q[2]) <= 700; b = f'[{q[0]}, {q[1]}, {z(q[2], big)}], [{q[0]}, {q[1]}, {z(float(q[2]) * 0.92, big)}]'
    new.append((x[1], x[2], f", [cue({p}, '{w}'{f', {k}' if k else ''}) + a, {b}]")); print(x[4], f'{x[0]:.1f}-{y[0]:.1f} s: cut at {s:.1f} on "{w}", {"wider" if big else "closer"}')
for f, at, t in sorted(new, key=lambda x: (x[0], -x[1])): F[f] = F[f][:at] + t + F[f][at:]
for f, s in F.items(): open(f, 'w').write(s)
print(len(new), 'cuts added; look at:', ' '.join(f"{eval(re.search(r'cue.*?[)]', t)[0], env) + 0.3:.1f}" for _, _, t in new))
