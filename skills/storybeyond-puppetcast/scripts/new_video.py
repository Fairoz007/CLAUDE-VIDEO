#!/usr/bin/env python3
"""Make the PuppetCast project for one script, after tools/gemini_tts.py and tools/translate_en.py have run.
  python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/<date>/<stem>.md
-> output/pc/<stem>/ : remotion/ (engine, Gulf kit, starter film), voice/voice.wav, project.json, parts.md, py, tools.
Timeline: one part per narrated sentence (voice/<stem>/timeline.json), its English words (timeline_en.json) spread
over the sentence's time, so cue(n, 'word') and the one-word English captions follow the Arabic voice.
Re-running refreshes timeline.json, voice and parts.md and never overwrites the film you drew."""
import json, os, pathlib, re, shutil, sys
ROOT = pathlib.Path(__file__).resolve().parents[3]; SK = pathlib.Path(__file__).resolve().parents[1]
SHARED = pathlib.Path(os.environ.get('PUPPETCAST_SHARED', pathlib.Path.home() / '.puppetcast'))
script = pathlib.Path(sys.argv[1]); stem = script.stem
V = ROOT / 'voice' / stem; D = ROOT / 'output' / 'pc' / stem
ar = json.loads((V / 'timeline.json').read_text(encoding='utf-8'))
enp = V / 'timeline_en.json'
en = json.loads(enp.read_text(encoding='utf-8')) if enp.exists() else None
if en is None: sys.exit('run tools/translate_en.py first (English subtitles)')
new = not (D / 'remotion' / 'src' / 'film' / 'Video.tsx').exists()
for d in ('voice', 'sfx', 'music', 'out', 'remotion/public/fonts', 'remotion/src'): (D / d).mkdir(parents=True, exist_ok=True)
if new:
    T = SK / 'templates' / 'remotion'
    for f in ('package.json', 'render.mjs', 'stills.mjs', 'tsconfig.json'): shutil.copy(T / f, D / 'remotion' / f)
    for f in ('index.ts', 'Root.tsx', 'theme.json'): shutil.copy(T / 'src' / f, D / 'remotion' / 'src' / f)
    shutil.copytree(T / 'src' / 'engine', D / 'remotion' / 'src' / 'engine', dirs_exist_ok=True)
    (D / 'remotion' / 'src' / 'film').mkdir(exist_ok=True)
    for f in ('common.tsx', 'CastTest.tsx', 'gulfkit.tsx'): shutil.copy(T / 'src' / 'film' / f, D / 'remotion' / 'src' / 'film' / f)
    for f in (SK / 'templates' / 'starter' / 'film').glob('*.tsx'): shutil.copy(f, D / 'remotion' / 'src' / 'film' / f.name)
    for w in (SK / 'templates' / 'fonts').glob('*.woff2'): shutil.copy(w, D / 'remotion' / 'public' / 'fonts' / w.name)
    for f in (SK / 'scripts').iterdir():
        if f.suffix in ('.py', '.sh') and f.name not in ('new_video.py', 'setup.sh'): shutil.copy(f, D / f.name)
    nm = D / 'remotion' / 'node_modules'
    if not nm.exists(): nm.symlink_to(SHARED / 'kit' / 'node_modules')
    (D / 'py').write_text(f'#!/bin/sh\nexec "{SHARED / "venv" / "bin" / "python"}" "$@"\n'); (D / 'py').chmod(0o755)
    proj = {'slug': stem, 'format': 'long', 'script': str(script), 'music': 'music/score.wav', 'music_lufs': -23, 'beds': [], 'sfx': []}
    (D / 'project.json').write_text(json.dumps(proj, indent=1))
    import subprocess; subprocess.run([str(D / 'py'), 'grain.py'], cwd=D, check=True, stdout=subprocess.DEVNULL)
shutil.copy(V / 'voice.wav', D / 'voice' / 'voice.wav')
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
parts, md = [], [f'# {stem}: parts (n = sentence), Arabic and English\n']
for n, (a, e) in enumerate(zip(ar['sentences'], en['sentences']), 1):
    s, t = a['s'], a['e']; toks = e['text'].split() or ['…']
    wts = [len(norm(x)) + 2.5 + (1.5 if re.search(r'[.,:;?!]$', x) else 0) for x in toks]; tot = sum(wts); c = s; words = []
    for x, w in zip(toks, wts):
        d = (t - s) * w / tot; words.append({'w': norm(x), 't': x, 's': round(c, 3), 'e': round(c + d, 3)}); c += d
    parts.append({'n': n, 'start': s, 'dur': round(t - s, 3), 'words': words})
    md.append(f"- **{n}** ({s:.1f}-{t:.1f} s, scene {a.get('scene', '?')}): {a['text']}\n  - {e['text']}")
tl = {'fps': 30, 'intro': 0.0, 'end': round(ar['duration'] + 0.4, 3), 'estimated': bool(ar.get('estimate')), 'parts': parts}
(D / 'remotion' / 'src' / 'timeline.json').write_text(json.dumps(tl, indent=1))
(D / 'parts.md').write_text('\n'.join(md) + '\n', encoding='utf-8')
print(f'{D}: {len(parts)} parts, {tl["end"]:.1f} s' + (' (new project: draw the film, then touch .film-ready)' if new else ' (timeline refreshed, film kept)'))
