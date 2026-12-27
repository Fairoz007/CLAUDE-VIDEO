#!/usr/bin/env python3
"""Take files that are now on YouTube out of "Dr. Sheikh/Pending upload" and put them back in their episode folder
(Shorts get their original file name back). Nothing is deleted.  python3 drive_unpend.py uploaded.json [--dry]"""
import json, re, sys, requests
UP, dry = sys.argv[1], '--dry' in sys.argv; sys.argv = sys.argv[:1] + ['none']
import drive_push as P
API = P.API; up = json.load(open(UP)); L = set(up['long']); SA = set(up.get('shorts_all', [])); SN = {int(k): set(v) for k, v in up.get('shorts', {}).items()}
def ls(p): r = requests.get(API, headers=P.H(), params={'q': f"'{p}' in parents and trashed=false", 'fields': 'files(id,name)', 'pageSize': 1000}); r.raise_for_status(); return r.json()['files']
def mv(f, src, dst, name=None):
    print('back', f['name'], '->', name or f['name'])
    if not dry: requests.patch(f"{API}/{f['id']}", headers=P.H(), params={'addParents': dst, 'removeParents': src}, json={'name': name} if name else {}).raise_for_status()
top = P.find('Dr. Sheikh', 'root')[0]['id']; pend = P.find('Pending upload', top)[0]['id']; sub = {f['name']: f['id'] for f in ls(pend)}
eps = {int(re.match(r'Episode (\d+) - ', f['name'])[1]): f['id'] for f in ls(top) if re.match(r'Episode \d+ - ', f['name'])}
for f in ls(sub['Long videos']):
    n = int(re.search(r'episode-(\d+)', f['name'])[1])
    if n in L: mv(f, sub['Long videos'], eps[n])
for f in ls(sub['Shorts']):
    m = re.match(r'Ep (\d+) - (short-(\d+)-.*)', f['name']); n, k = int(m[1]), int(m[3])
    if n in SA or k in SN.get(n, ()): mv(f, sub['Shorts'], P.folder('Shorts', eps[n]), m[2])
info = next(v for k, v in sub.items() if k.startswith('Upload info'))
for f in ls(info):
    n = int(re.search(r'ep(\d+)', f['name'])[1])
    if n in L and (n in SA or len(SN.get(n, ())) == 12): mv(f, info, eps[n])
