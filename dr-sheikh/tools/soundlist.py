"""soundlist.py EPISODE_FOLDER: turns sounds.txt into project.json. Lines: 'word@part[#off] name:db name:db' for effects,
'bed name from to db', 'hits a b c', 'calm a b', 'quiet a b'. A place is part:word or seconds."""
import json, sys, pathlib
d = pathlib.Path(sys.argv[1]); p = json.load(open(d / 'project.json')); num = lambda s: float(s) if ':' not in s else s
sc = {'hits': [], 'calm': [], 'quiet': []}; beds = []; fx = []
for l in (d / 'sounds.txt').read_text().splitlines():
    w = l.split()
    if not w or w[0] == '//': continue
    if w[0] == 'bed': beds.append(dict(zip(('name', 'from', 'to', 'db'), (w[1], num(w[2]), num(w[3]), float(w[4])))))
    elif w[0] == 'hits': sc['hits'] += w[1:]
    elif w[0] in sc: sc[w[0]].append([num(w[1]), num(w[2])])
    else:
        at, _, off = w[0].partition('#')
        for s in w[1:]:
            n, db = s.split(':'); e = {'name': n, 'at': at, 'db': float(db)}
            if off: e['off'] = float(off)
            fx.append(e)
p['score'], p['beds'], p['sfx'] = sc, beds, fx
json.dump(p, open(d / 'project.json', 'w'), indent=1, ensure_ascii=False); print(len(fx), 'effects', len(beds), 'beds', len(sc['hits']), 'hits')
