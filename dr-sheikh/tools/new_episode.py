#!/usr/bin/env python3
"""Make (or refresh) the film project of one Dr. Sheikh script, after voice_en.py has voiced it.
  python3 dr-sheikh/tools/new_episode.py dr-sheikh/scripts/ep01-the-first-thread.md [--from dr-sheikh/sample]
-> output/pc/dr-sheikh-<stem>/ : the Story Beyond PuppetCast engine + the Dr. Sheikh rig, cast, sets and sounds.
A folder given with --from (saved film: film/, project.json) is copied in. Without it an existing film is kept."""
import json, os, pathlib, shutil, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]; DS = ROOT / 'dr-sheikh'; SK = ROOT / 'skills/storybeyond-puppetcast'
SHARED = pathlib.Path(os.environ.get('PUPPETCAST_SHARED', pathlib.Path.home() / '.puppetcast'))
stem = 'dr-sheikh-' + pathlib.Path(sys.argv[1]).stem; V = ROOT / 'voice' / stem; D = ROOT / 'output/pc' / stem
saved = pathlib.Path(sys.argv[sys.argv.index('--from') + 1]).resolve() if '--from' in sys.argv else None
if not (V / 'timeline.json').exists(): sys.exit('run dr-sheikh/tools/voice_en.py first')
for d in ('voice', 'sfx', 'music', 'out', 'remotion/public/fonts', 'remotion/src/film'): (D / d).mkdir(parents=True, exist_ok=True)
T, F = SK / 'templates/remotion', D / 'remotion/src/film'
for f in ('package.json', 'render.mjs', 'stills.mjs', 'tsconfig.json'): shutil.copy(T / f, D / 'remotion' / f)
for f in ('index.ts', 'theme.json'): shutil.copy(T / 'src' / f, D / 'remotion/src' / f)
shutil.copytree(T / 'src/engine', D / 'remotion/src/engine', dirs_exist_ok=True)
shutil.copy(T / 'src/film/common.tsx', F / 'common.tsx')
shutil.copytree(DS / 'kit/engine', D / 'remotion/src/engine', dirs_exist_ok=True)      # the rig with strings and mask
shutil.copytree(DS / 'kit/film', F, dirs_exist_ok=True)                                # cast, sets, sheets
r = (T / 'src/Root.tsx').read_text()
r = "\n".join(l for l in r.splitlines() if 'CastTest' not in l or l.startswith('//')).replace("import TL", "import { DrSheets } from './film/DrRoot';\nimport TL").replace('</>;', '  <DrSheets />\n</>;')
(D / 'remotion/src/Root.tsx').write_text(r)
for w in (SK / 'templates/fonts').glob('*.woff2'): shutil.copy(w, D / 'remotion/public/fonts' / w.name)
for f in (SK / 'scripts').iterdir():
    if f.suffix in ('.py', '.sh') and f.name not in ('new_video.py', 'setup.sh'): shutil.copy(f, D / f.name)
shutil.copy(DS / 'tools/score.py', D / 'music.py')                                     # the series score replaces the oud score
nm = D / 'remotion/node_modules'
if not nm.exists(): nm.symlink_to(SHARED / 'kit/node_modules')
(D / 'py').write_text(f'#!/bin/sh\nexec "{SHARED / "venv/bin/python"}" "$@"\n'); (D / 'py').chmod(0o755)
if saved: shutil.copytree(saved / 'film', F, dirs_exist_ok=True); shutil.copy(saved / 'project.json', D / 'project.json')
if not (F / 'Video.tsx').exists(): shutil.copytree(DS / 'sample/film', F, dirs_exist_ok=True); print('starter film = the sample: redraw it')
if not (D / 'project.json').exists(): (D / 'project.json').write_text(json.dumps({'slug': stem, 'format': 'long', 'music': 'music/score.wav', 'music_lufs': -23, 'beds': [], 'sfx': []}, indent=1))
if not (D / 'remotion/public/grain.png').exists(): subprocess.run([str(D / 'py'), 'grain.py'], cwd=D, check=True, stdout=subprocess.DEVNULL)
shutil.copy(V / 'voice.wav', D / 'voice/voice.wav'); shutil.copy(V / 'timeline.json', D / 'remotion/src/timeline.json')
tl = json.loads((V / 'timeline.json').read_text())
(D / 'parts.md').write_text('\n'.join(f"- **{p['n']}** ({p['start']:.1f}-{p['start'] + p['dur']:.1f} s, {p['who']}): {' '.join(w['t'] for w in p['words'])}" for p in tl['parts']) + '\n')
print(f"{D}: {len(tl['parts'])} parts, {tl['end']:.1f} s")
