"""Voice a whole Dr. Sheikh episode with Kokoro (free, offline): script .md -> voice/<stem>/voice.wav + timeline.json,
the same files voice_gemini.py makes, so prep_ep.sh and finish_ep.sh work unchanged. Chosen by Fairoz 2026-12-25: narrator bm_george.
  KOKORO_VENV/bin/python dr-sheikh/tools/kokoro_ep.py MODELDIR SCRIPT.md"""
import json, pathlib, re, subprocess, sys, time, numpy as np
M, MD = sys.argv[1:3]; sys.argv = sys.argv[:1] + [M, '/tmp', '0']
import kokoro_voice as K                                              # say(), times(), ff(), FX, SAY
ROOT = pathlib.Path(__file__).resolve().parents[2]
# ElevenLabs voice of each character (voices.json) -> the nearest Kokoro voice
MAP = {'Bill': 'bm_george', 'Brian': 'am_michael', 'Lulu': 'af_bella', 'Harry': 'bm_fable', 'Lily': 'bf_lily', 'Sarah': 'af_sarah', 'River': 'af_sky',
       'Chris': 'am_eric', 'Will': 'am_puck', 'Eric': 'am_adam', 'Alice': 'bf_alice', 'Callum': 'bm_lewis', 'Liam': 'am_liam', 'Roger': 'am_echo',
       'Jessica': 'af_jessica', 'Bella': 'af_heart', 'Laura': 'af_nova', 'Charlie': 'am_fenrir', 'Adam': 'am_onyx', 'Emmaline': 'bf_isabella',
       'Matilda': 'bf_emma', 'Daniel': 'bm_daniel', 'George': 'am_santa', 'Lily2': 'bf_lily'}
OWN = {'NARRATOR': ('bm_george', .92), 'SHEIKH': ('am_michael', .9), 'DOCTOR': ('am_michael', 1.0), 'TAX': ('am_echo', .9), 'CROWN': ('bm_daniel', .8),
       'LAYAN': ('af_bella', 1.06), 'SALIM': ('bm_fable', 1.06), 'ECHO': ('af_sky', .86), 'BOY': ('af_jessica', 1.08), 'SAIF': ('af_nicole', .92)}
V = json.loads((ROOT / 'dr-sheikh/tools/voices.json').read_text())
def cast(who):
    v = V.get(who, {}); kv, sp = OWN.get(who) or (MAP.get(v.get('voice'), 'am_adam'), v.get('settings', {}).get('speed', 1.0))
    return kv, sp, v.get('fx')
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); spoken = lambda w: re.sub(r"[^a-z0-9']", '', w.lower()).strip("'")
def lines(md):
    out, scene = [], 0
    for tag, body in re.findall(r'```narration(?:[ \t]+([\w-]+))?\n(.*?)```', md, re.S):
        if tag: continue
        scene += 1; first = True
        for l in filter(None, map(str.strip, body.splitlines())):
            pause, who = None, 'NARRATOR'
            if m := re.match(r'\{pause ([\d.]+)\}\s*', l): pause = float(m[1]); l = l[m.end():]
            if m := re.match(r'([A-Z]{3,}):\s*', l): who = m[1]; l = l[m.end():]
            out.append({'who': who, 'text': l, 'scene': scene, 'gap': pause if pause is not None else (.9 if first and out else .26)}); first = False
    return out
md = pathlib.Path(MD); L = lines(md.read_text()); D = ROOT / 'voice' / f'dr-sheikh-{md.stem}'; D.mkdir(parents=True, exist_ok=True)
SR = 48000; t, ch, parts, t0, bad = .15, [np.zeros(int(.15 * SR), 'f4')], [], time.time(), 0
for i, x in enumerate(L):
    kv, sp, fx = cast(x['who']); a = K.say(kv, x['text'], sp); on = np.nonzero(np.abs(a) > .008)[0]; a = a[max(0, on[0] - 1200):on[-1] + 4800]
    toks = [w for w in x['text'].split() if norm(w)]; tt, how = K.times(a, [spoken(w) for w in toks]); bad += how != 'aligned'
    a = K.ff(a, 'loudnorm=I=-18:TP=-2' + (',' + K.FX[fx] if fx else ''), SR)
    if i: g = np.zeros(int(x['gap'] * SR), 'f4'); ch.append(g); t += len(g) / SR
    ws = [{'w': norm(w), 't': w, 's': round(p + t, 3), 'e': round(q + t, 3)} for w, (p, q) in zip(toks, tt)]
    parts.append({'n': i + 1, 'who': x['who'], 'scene': x['scene'], 'start': ws[0]['s'], 'dur': round(ws[-1]['e'] - ws[0]['s'], 3), 'words': ws}); ch.append(a); t += len(a) / SR
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', str(D / 'voice.wav')], input=np.concatenate(ch).astype('<f4').tobytes(), check=True)
(D / 'timeline.json').write_text(json.dumps({'fps': 30, 'intro': 0.0, 'end': round(t + 2.7, 3), 'estimated': False, 'parts': parts, 'voice': 'kokoro'}, indent=1))
print(f'{D.name}: {len(parts)} lines, {t + 2.7:.1f} s, voiced in {time.time() - t0:.0f} s, {bad} lines with guessed word times')
