#!/usr/bin/env python3
"""Move the episodes and Shorts that are not on YouTube yet into "Dr. Sheikh/Pending upload/" in Drive:
   Pending upload/Long videos/   (one file per episode, the -fixed version when there is one)
   Pending upload/Shorts/        (renamed "Ep 17 - short-01-....mp4" so episodes don't clash)
Nothing is deleted: files are only moved (and Shorts renamed). Asked by Fairoz 2026-12-27.
  python3 dr-sheikh/tools/drive_pending.py plan  uploaded.json   -> prints what would move
  python3 dr-sheikh/tools/drive_pending.py move  uploaded.json   -> moves them
uploaded.json = {"long": [episode numbers on YouTube], "shorts": {"17": ["hook title", ...]}} or {"long": [...], "shorts_all": [episode numbers whose 12 Shorts are all up]}"""
import json, re, sys, requests
sys.argv, (MODE, UP) = sys.argv[:1] + ['none'], sys.argv[1:3]
import drive_push as P
up = json.load(open(UP)); API = P.API
def ls(parent):
    out, tok = [], None
    while True:
        r = requests.get(API, headers=P.H(), params={'q': f"'{parent}' in parents and trashed=false", 'fields': 'nextPageToken,files(id,name,size,mimeType)', 'pageSize': 1000, **({'pageToken': tok} if tok else {})}); r.raise_for_status(); j = r.json(); out += j['files']; tok = j.get('nextPageToken')
        if not tok: return out
def move(fid, src, dst, name=None):
    r = requests.patch(f'{API}/{fid}', headers=P.H(), params={'addParents': dst, 'removeParents': src}, json={'name': name} if name else {}); r.raise_for_status()
top = P.find('Dr. Sheikh', 'root')[0]['id']
if MODE == 'move': pend = P.folder('Pending upload', top); LV = P.folder('Long videos', pend); SH = P.folder('Shorts', pend); INFO = P.folder('Upload info (titles, descriptions, tags, thumbnail prompts)', pend); print(P.put(P.R / 'dr-sheikh/last-heartbeat/publish/characters-for-gemini.jpg', pend))
import subprocess; todo = set()
_pe = P.find('Pending upload', top); have = set()
for _sub in (_pe and ls(_pe[0]['id']) or []): have |= {x['name'] for x in ls(_sub['id'])} if _sub['name'] in ('Long videos', 'Shorts') else set()
fix = lambda name: name[:-4] + '-fixed.mp4'
done_long = set(up.get('long', [])); shorts_all = set(up.get('shorts_all', [])); done_sh = {int(k): v for k, v in up.get('shorts', {}).items()}
nL = nS = 0
for f in ls(top):
    m = re.match(r'Episode (\d+) - ', f['name'])
    if not m or f['mimeType'] != 'application/vnd.google-apps.folder': continue
    n = int(m[1]); files = ls(f['id'])
    if n not in done_long:
        vids = [x for x in files if x['name'].endswith('.mp4')]; fixed = [x for x in vids if '-fixed' in x['name']]
        for x in [v for v in (fixed or vids)[:1] if fix(v['name']) not in have]:
            print('LONG ', n, x['name']); nL += 1; todo.add(n) if MODE == 'move' else None
            if MODE == 'move': move(x['id'], f['id'], LV)
    s = next((x for x in files if x['name'] == 'Shorts'), None)
    if s and n not in shorts_all:
        sh = ls(s['id']); fx = {x['name'].replace('-fixed', '') for x in sh if '-fixed' in x['name']}
        for x in sorted(sh, key=lambda x: x['name']):
            if '-fixed' not in x['name'] and (x['name'] in fx or f"Ep {n:02d} - {fix(x['name'])}" in have): continue          # the fixed copy goes instead
            m2 = re.match(r'short-(\d+)', x['name'])
            if m2 and int(m2[1]) in done_sh.get(n, []): continue
            print('SHORT', n, x['name']); nS += 1; todo.add(n) if MODE == 'move' else None
            if MODE == 'move': move(x['id'], s['id'], SH, f"Ep {n:02d} - {x['name']}")
if MODE == 'move' and todo:
    subprocess.run([sys.executable, str(P.R / 'dr-sheikh/tools/upload_info.py'), *map(str, sorted(todo))], check=True)
    for n in sorted(todo): print(P.put(P.R / f'dr-sheikh/last-heartbeat/publish/upload-info-ep{n:03d}.txt', INFO))
print(f"{'moved' if MODE == 'move' else 'would move'} {nL} long videos and {nS} Shorts; https://drive.google.com/drive/folders/{top}")
