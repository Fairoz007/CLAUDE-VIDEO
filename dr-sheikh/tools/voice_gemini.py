#!/usr/bin/env python3
"""Dr. Sheikh voices with Google Gemini: script .md -> voice.wav + timeline.json (time of every word) for the
episode AND its Shorts in one go.
  ~/.puppetcast/venv/bin/python dr-sheikh/tools/voice_gemini.py SCRIPT.md [--dry-run]
All lines of one character are one request (the narrator: two), because the free tier allows few requests a day.
Gemini gives no timings, so pocketsphinx (offline) force-aligns the known text to the audio; that also cuts the lines.
Audio is kept by its text: a re-run only asks for what changed. Key: ~/.config/story-beyond/gemini_key, never in the repo."""
import base64, hashlib, json, pathlib, re, subprocess, sys, time, urllib.request, urllib.error
import numpy as np
from pocketsphinx import Decoder
ROOT = pathlib.Path(__file__).resolve().parents[2]; HERE = pathlib.Path(__file__).parent
V = json.loads((HERE / 'voices.json').read_text()); SR = 48000
MODELS = ['gemini-3.8-flash-tts', 'gemini-2.5-flash-preview-tts', 'gemini-3.1-flash-tts-preview']
FX = {'mask': 'bass=g=3:f=140,aecho=0.9:0.5:16|29:0.24|0.14', 'sky': 'bass=g=4:f=120,aecho=0.85:0.7:90|210|380:0.4|0.28|0.16'}
GAP, SCENE_GAP, LEAD, TAIL = 0.26, 0.9, 0.15, 2.7
SAY = {'nabda': 'N AA B D AH', 'unpicks': 'AH N P IH K S', 'najmara': 'N AH JH M AA R AH', 'layan': 'L EY AA N', 'bilal': 'B IH L AA L', "bilal's": 'B IH L AA L Z', 'sheikh': 'SH EY K', "sheikh's": 'SH EY K S', 'unstrung': 'AH N S T R AH NG', 'dr': 'D AA K T ER', 'harun': 'HH AA R UW N', 'thurayya': 'TH UH R AY AH', 'faris': 'F AA R IH S'}
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); spoken = lambda w: re.sub(r"[^a-z0-9']", '', w.lower()).strip("'")

def lines(md, short=None):
    out, scene = [], 0
    for tag, body in re.findall(r'```narration(?:[ \t]+([\w-]+))?\n(.*?)```', md, re.S):
        if tag != (f'short-{short}' if short else ''): continue
        scene += 1; first = True
        for l in filter(None, map(str.strip, body.splitlines())):
            pause, who = None, 'NARRATOR'
            if m := re.match(r'\{pause ([\d.]+)\}\s*', l): pause = float(m[1]); l = l[m.end():]
            if m := re.match(r'([A-Z]{3,}):\s*', l): who = m[1]; l = l[m.end():]
            out.append({'who': who, 'text': l, 'scene': scene, 'gap': pause if pause is not None else (SCENE_GAP if first and out else GAP)}); first = False
    return out

def ask(text, v):
    key = (pathlib.Path.home() / '.config/story-beyond/gemini_key').read_text().strip()
    body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': f"Read aloud as {v['style']}. Pause clearly between lines:\n\n{text}"}]}],
        'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': v['voice']}}}}}).encode()
    for m in MODELS:
        for t in range(3):
            try:
                r = urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', body, {'x-goog-api-key': key, 'Content-Type': 'application/json'}), timeout=400)
                p = json.load(r)['candidates'][0]['content']['parts']; return base64.b64decode(''.join(x['inlineData']['data'] for x in p[:1])), m
            except urllib.error.HTTPError as e:
                msg = e.read().decode()[:260]; print(f'  {m}: HTTP {e.code} {msg if e.code != 429 else "limit"}')
                if e.code in (400, 403, 404) or 'PerDay' in msg: break
                time.sleep(25)
            except (KeyError, IndexError, TimeoutError) as e: print('  ', m, 'empty', e); time.sleep(5)
    sys.exit('no Gemini model answered (daily limit?): run again later, finished audio is kept')

def align(raw24, ls):
    """[[(start, end) per word] per line] by forced alignment of the whole request."""
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-ar', '16000', '-f', 's16le', '-'], input=raw24, capture_output=True, check=True).stdout, '<i2')
    d = Decoder(lm=None, beam=1e-80, wbeam=1e-60, pbeam=1e-80, loglevel='FATAL')
    ws = [[x for x in (spoken(w) for w in l.split()) if x] for l in ls]
    for w in {x for l in ws for x in l}:
        if w in SAY: d.add_word(w, SAY[w], True) if d.lookup_word(w) is None else None
        if d.lookup_word(w) is None: sys.exit(f'add a pronunciation for "{w}" to SAY')
    d.set_align_text(' '.join(x for l in ws for x in l)); d.start_utt(); d.process_raw(a.tobytes(), full_utt=True); d.end_utt()
    seg = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg() if not s.word.startswith(('<', '[', '+'))]
    flat = [x for l in ws for x in l]
    if [s[0] for s in seg] != flat: return None
    it = iter(seg); return [[next(it)[1:] for _ in l] for l in ws]

def main():
    md = pathlib.Path(sys.argv[1]); src = md.read_text(); sets = {None: lines(src)}
    for s in re.findall(r'```narration short-(\w)', src): sets[s] = lines(src, s)
    D = ROOT / 'voice' / f'dr-sheikh-{md.stem}'; cache = D / 'gemini'; cache.mkdir(parents=True, exist_ok=True)
    by = {}
    for L in sets.values():
        for x in L: by.setdefault(x['who'], []).append(x)
    req = []
    for who, xs in by.items():
        n = max(1, -(-sum(len(x['text'].split()) for x in xs) // 460)); per = -(-len(xs) // n)
        req += [(who, xs[i:i + per]) for i in range(0, len(xs), per)]
    print(len(req), 'requests:', [(w, sum(len(x['text'].split()) for x in xs)) for w, xs in req])
    if '--dry-run' in sys.argv: return
    for who, xs in req:
        v = V[who]; text = '\n\n'.join(x['text'] for x in xs); f = cache / (hashlib.sha1(json.dumps([v['voice'], v['style'], text]).encode()).hexdigest()[:14] + '.pcm')
        for t in range(2):
            if not f.exists(): b, m = ask(text, v); f.write_bytes(b); print(f'  {who}: {len(b) / 48000:.1f} s from {m}')
            raw = f.read_bytes(); T = align(raw, [x['text'] for x in xs])
            if T: break
            print(f'  {who}: audio does not match the text, asking again'); f.rename(f.with_suffix(f'.bad{t}'))
        if not T: sys.exit(f'{who}: could not align')
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-18:TP=-2,' + FX.get(v.get('fx'), 'anull'), '-ar', '48000', '-ac', '1', '-f', 's16le', '-'], input=raw, capture_output=True, check=True).stdout, '<i2').astype('f4')
        total = len(raw) / 48000
        for i, (x, tt) in enumerate(zip(xs, T)):
            lo = (T[i - 1][-1][1] + tt[0][0]) / 2 if i else 0; hi = (tt[-1][1] + T[i + 1][0][0]) / 2 if i + 1 < len(xs) else total
            a, z = max(lo, tt[0][0] - 0.07), min(hi, tt[-1][1] + 0.25); s = pcm[int(a * SR):int(z * SR)].copy(); k = int(0.015 * SR); s[:k] *= np.linspace(0, 1, k); s[-k * 2:] *= np.linspace(1, 0, k * 2)
            x['pcm'], x['t'] = s, [(p - a, q - a) for p, q in tt]
    for s, L in sets.items():
        out = D if s is None else D.with_name(D.name + f'-short-{s}'); out.mkdir(exist_ok=True); t, parts, ch = 0.0, [], []
        for i, x in enumerate(L):
            g = np.zeros(int((LEAD if i == 0 else x['gap']) * SR), 'f4'); ch += [g, x['pcm']]; t += len(g) / SR
            toks = [w for w in x['text'].split() if norm(w)]
            ws = [{'w': norm(w), 't': w, 's': round(p + t, 3), 'e': round(q + t, 3)} for w, (p, q) in zip(toks, x['t'])]
            parts.append({'n': i + 1, 'who': x['who'], 'scene': x['scene'], 'start': ws[0]['s'], 'dur': round(ws[-1]['e'] - ws[0]['s'], 3), 'words': ws}); t += len(x['pcm']) / SR
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', str(out / 'voice.wav')], input=np.concatenate(ch).clip(-32767, 32767).astype('<i2').tobytes(), check=True)
        tail = TAIL if s is None else 0.9
        (out / 'timeline.json').write_text(json.dumps({'fps': 30, 'intro': 0.0, 'end': round(t + tail, 3), 'estimated': False, 'parts': parts}, indent=1)); print(f'{out.name}: {len(parts)} lines, {t + tail:.1f} s')
main()
