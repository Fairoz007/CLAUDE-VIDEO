#!/usr/bin/env python3
"""Send finished Dr. Sheikh episodes to Drive: "Dr. Sheikh/Episode N - Title/" (long video, titles) + "Shorts/".
  python3 dr-sheikh/tools/drive_push.py url | code "<address>" | push 1 2 3 4
Signs in with ~/.config/story-beyond/drive_client.json and may only touch files it made (drive.file). Safe to run again:
files already there with the same size are skipped; nothing in Drive is ever deleted or replaced."""
import json, os, pathlib, re, subprocess, sys, time, requests
from concurrent.futures import ThreadPoolExecutor
R = pathlib.Path(__file__).resolve().parents[2]; A = R / 'tools/drive_auth.py'; API = 'https://www.googleapis.com/drive/v3/files'; tok = [None, 0]
TOP = '1bHgaaz3_RphSAXZLkyf-4vbuLeMU_NKa'          # the one Dr. Sheikh folder; never make a second one
def auth(*a):
    src = A.read_text().replace('auth/drive"', 'auth/drive.file"'); src = re.sub(r', login_hint="[^"]*"', '', src)
    return subprocess.run([sys.executable, '-c', src, *a], text=True, capture_output=True)
def H():
    if time.time() - tok[1] > 1800:
        r = auth('token'); r.returncode and sys.exit(r.stderr); tok[:] = [r.stdout.strip(), time.time()]
    return {'Authorization': 'Bearer ' + tok[0]}
def find(name, parent):
    n = name.replace("'", "\\'"); r = requests.get(API, headers=H(), params={'q': f"name='{n}' and '{parent}' in parents and trashed=false", 'fields': 'files(id,size,md5Checksum)'}); r.raise_for_status(); return r.json()['files']
def folder(name, parent='root'):
    f = find(name, parent)
    if f: return f[0]['id']
    r = requests.post(API, headers=H(), json={'name': name, 'parents': [parent], 'mimeType': 'application/vnd.google-apps.folder'}); r.raise_for_status(); return r.json()['id']
def put(p, parent):
    size = p.stat().st_size
    if any(int(x.get('size', -1)) == size for x in find(p.name, parent)): return f'already there  {p.name}'
    for t in range(4):
        r = requests.post('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,size', headers=H(), json={'name': p.name, 'parents': [parent]})
        if r.ok:
            c = subprocess.run(['curl', '-s', '-X', 'PUT', '-T', str(p), r.headers['Location']], capture_output=True, text=True)
            try:
                if int(json.loads(c.stdout)['size']) == size: return f'sent  {p.name}'
            except Exception: pass
        time.sleep(2 ** t * 3)
        if any(int(x.get('size', -1)) == size for x in find(p.name, parent)): return f'sent  {p.name}'
    return f'FAILED  {p.name}  {r.status_code}'
def push(eps):
    top = next((x['id'] for x in find('Dr. Sheikh', 'root') if x['id'] == TOP), None); jobs = []
    if not top: sys.exit('FAILED: this Drive sign-in cannot see the real "Dr. Sheikh" folder (wrong account or wrong app file); nothing sent')
    for n in eps:
        d = R / f'output/dr-sheikh/ep{n:03d}'; md = next((R / 'dr-sheikh/last-heartbeat/episodes').glob(f'ep{n:03d}-*.md'))
        title = md.read_text().split('\n')[0].split(': ')[-1]; e = folder(f'Episode {n} - {title}', top); s = folder('Shorts', e)
        P = R / 'dr-sheikh/last-heartbeat/publish'
        jobs += [(p, e) for p in [*d.glob('*.mp4'), *P.glob(f'*ep{n:03d}.md'), *([P / 'characters-for-gemini.jpg'] if n == 1 else [])]] + [(p, s) for p in sorted((d / 'shorts').glob('*.mp4'))]
    with ThreadPoolExecutor(3) as x:
        for m in x.map(lambda j: put(*j), jobs): print(m, flush=True)
    print(len(jobs), 'files; https://drive.google.com/drive/folders/' + top)
if __name__ != '__main__': pass
elif sys.argv[1] == 'push': push([int(x) for x in sys.argv[2:]])
else: r = auth(*sys.argv[1:]); print(r.stdout, r.stderr[-300:])
