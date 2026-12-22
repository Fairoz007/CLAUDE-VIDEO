"""checkep.py (run in the render project): checks an episode drawn with scene(): every cue()/T() word is really said, cuts rise,
no cut is shorter than 0.9 s or longer than 6.5 s. Writes remotion/out/shots.json for the stills and the sound list."""
import json, re, os
TL = json.load(open('remotion/src/timeline.json')); P = {p['n']: p for p in TL['parts']}; norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); bad = 0; cuts = []; n = 0
def cue(p, w, k=0):
    h = [x['s'] for x in P[p]['words'] if x['w'] == norm(w)]
    if k >= len(h): raise KeyError(f'part {p} "{w}" #{k}; it says: ' + ' '.join(x['w'] for x in P[p]['words']))
    return h[k]
ps = lambda p: P[p]['start']; pe = lambda p: P[p]['start'] + P[p]['dur']; env = dict(cue=cue, ps=ps, pe=pe, a=-0.12, __builtins__={})
for f in ('partA', 'partB'):
    s = open(f'remotion/src/film/{f}.tsx').read()
    for m in re.finditer(r"\b(?:cue|T)\((\d+), '(\w+)'(?:, (\d+))?\)", s):
        n += 1
        try: cue(int(m[1]), m[2], int(m[3] or 0))
        except KeyError as e: bad += 1; print(f, e)
    for m in re.finditer(r"^scene\('(\w+)', \[(.*?)\], \(\{", s, re.M):
        for i, q in enumerate(re.finditer(r"\[((?:0|cue|ps|pe)[^\[\]]*?), (?:\[|\.\.\.)", m[2])):
            try: cuts.append((m[1] + (str(i + 1) if i else ''), eval(q[1], env)))
            except KeyError as e: bad += 1; print(m[1], e)
for (x, s), (y, t) in zip(cuts, cuts[1:] + [('end', TL['end'])]):
    if t <= s: bad += 1; print(f'ORDER {y} {t:.2f} after {x} {s:.2f}')
    elif not 0.9 <= t - s <= 6.5: print(f'length {x} {t - s:.2f} s at {s:.1f}')
os.makedirs('remotion/out', exist_ok=True); json.dump({'end': TL['end'], 'shots': cuts}, open('remotion/out/shots.json', 'w'))
print(f'{n} cues, {len(cuts)} cuts, {bad} problems, mean {TL["end"] / len(cuts):.1f} s')
