#!/usr/bin/env python3
"""Remove local copies of finished episodes that are safely in Drive (asked by Fairoz 2026-12-25).
A file is removed only when Drive holds a file with the same name, the same size and the same MD5 in that episode's
folder. Nothing in Drive is touched.   python3 dr-sheikh/tools/drive_clean.py 1 2 3 ...  (add --dry to only check)"""
import hashlib, pathlib, sys
sys.argv, ARGS = sys.argv[:1] + ['none'], sys.argv[1:]
import drive_push as P
dry = '--dry' in ARGS; eps = [int(a) for a in ARGS if a.isdigit()]
md5 = lambda p: (lambda h: [h.update(c) for c in iter(lambda f=p.open('rb'): f.read(1 << 22), b'')] and h.hexdigest())(hashlib.md5())
def md5f(p):
    h = hashlib.md5()
    with p.open('rb') as f:
        for c in iter(lambda: f.read(1 << 22), b''): h.update(c)
    return h.hexdigest()
top = P.find('Dr. Sheikh', 'root')[0]['id']; freed = kept = 0
_pe = P.find('Pending upload', top); LV = _pe and P.find('Long videos', _pe[0]['id']); SH = _pe and P.find('Shorts', _pe[0]['id']); LV = LV and LV[0]['id']; SH = SH and SH[0]['id']
for n in eps:
    d = P.R / f'output/dr-sheikh/ep{n:03d}'; md = next((P.R / 'dr-sheikh/last-heartbeat/episodes').glob(f'ep{n:03d}-*.md'))
    title = md.read_text().split('\n')[0].split(': ')[-1]; e = P.find(f'Episode {n} - {title}', top); e = e and e[0]['id']; s = e and P.find('Shorts', e); s = s and s[0]['id']
    for p, par in [(p, e) for p in d.glob('*.mp4')] + [(p, s) for p in sorted((d / 'shorts').glob('*.mp4'))]:
        cand = (P.find(p.name, par) if par else []) + ((P.find(p.name, LV) if LV else []) if p.parent == d else ((P.find(f"Ep {n:02d} - {p.name}", SH) if SH else [])))
        ok = bool(cand) and any(int(x.get('size', -1)) == p.stat().st_size and x.get('md5Checksum') == md5f(p) for x in cand)
        if ok:
            freed += p.stat().st_size
            if not dry: p.unlink()
        else: kept += 1; print('NOT in Drive, kept:', p.relative_to(P.R))
    print(f'episode {n}: done')
print(f"{'would free' if dry else 'freed'} {freed / 1e9:.1f} GB; {kept} files kept because Drive does not have them")
