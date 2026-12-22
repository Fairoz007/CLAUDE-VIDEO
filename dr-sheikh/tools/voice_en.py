#!/usr/bin/env python3
"""Dr. Sheikh voices: script .md -> voice.wav + timeline.json with the REAL time of every English word.
  python3 dr-sheikh/tools/voice_en.py dr-sheikh/scripts/ep01-the-first-thread.md [--short A] [--dry-run]
Each line of a ```narration block is one part of the film. "SHEIKH: ..." is spoken by that character (voices.json);
a line without a name is the narrator. {pause 1.2} at the start of a line = seconds of silence before it.
Lines are kept in voice/ by their text, so a re-run only pays for lines that changed.
The ElevenLabs key is added by the cloud proxy; no key is ever written here."""
import base64, hashlib, json, pathlib, re, subprocess, sys
import requests
ROOT = pathlib.Path(__file__).resolve().parents[2]; HERE = pathlib.Path(__file__).parent
V = json.loads((HERE / 'voices.json').read_text())
FX = {'mask': 'bass=g=3:f=140,aecho=0.9:0.5:16|29:0.28|0.16', 'sky': 'bass=g=4:f=120,aecho=0.85:0.7:90|210|380:0.4|0.28|0.16'}
GAP, SCENE_GAP, LEAD, TAIL = 0.32, 0.9, 0.15, 2.7

def lines(md, short=None):
    out, scene = [], 0
    for tag, body in re.findall(r'```narration(?:[ \t]+([\w-]+))?\n(.*?)```', md, re.S):
        if tag != (f'short-{short}' if short else ''): continue
        scene += 1; first = True
        for l in filter(None, map(str.strip, body.splitlines())):
            pause = None
            if m := re.match(r'\{pause ([\d.]+)\}\s*', l): pause = float(m[1]); l = l[m.end():]
            who = 'NARRATOR'
            if m := re.match(r'([A-Z]{3,}):\s*', l): who = m[1]; l = l[m.end():]
            if who not in V: sys.exit(f'no voice for {who} in voices.json')
            out.append({'who': who, 'text': l, 'scene': scene, 'gap': pause if pause is not None else (SCENE_GAP if first and out else GAP)}); first = False
    return out

def speak(who, text, d):
    v = V[who]; key = hashlib.sha1(json.dumps([v, text]).encode()).hexdigest()[:14]
    wav, al = d / f'{key}.wav', d / f'{key}.json'
    if not (wav.exists() and al.exists()):
        r = requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{v['id']}/with-timestamps", headers={'xi-api-key': 'proxy'}, timeout=120,
            json={'text': text, 'model_id': 'eleven_multilingual_v2', 'voice_settings': {'stability': v['stability'], 'similarity_boost': 0.8, 'style': v['style'], 'use_speaker_boost': True, 'speed': v['speed']}})
        if r.status_code != 200: sys.exit(f'ElevenLabs HTTP {r.status_code}: {r.text[:300]}')
        j = r.json(); mp3 = d / f'{key}.mp3'; mp3.write_bytes(base64.b64decode(j['audio_base64']))
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(mp3), '-af', FX.get(v.get('fx'), 'anull'), '-ar', '48000', '-ac', '1', str(wav)], check=True)
        al.write_text(json.dumps(j['alignment'])); print('  voiced', who, len(text), 'characters')
    return wav, json.loads(al.read_text())

def words(al):
    out, cur = [], None
    for c, a, b in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if c.isspace(): cur = None; continue
        if cur is None: cur = {'t': '', 's': a}; out.append(cur)
        cur['t'] += c; cur['e'] = b
    return out

def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; md = pathlib.Path(a[0])
    short = sys.argv[sys.argv.index('--short') + 1] if '--short' in sys.argv else None
    L = lines(md.read_text(), short); n = sum(len(x['text']) for x in L)
    print(f'{len(L)} lines, {n} characters, {sum(len(x["text"].split()) for x in L)} words')
    if '--dry-run' in sys.argv: return
    d = ROOT / 'voice' / ('dr-sheikh-' + md.stem + (f'-short-{short}' if short else '')); d.mkdir(parents=True, exist_ok=True)
    import numpy as np
    SR, t, parts, chunks = 48000, 0.0, [], []
    norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
    for i, x in enumerate(L):
        wav, al = speak(x['who'], x['text'], d); W = words(al)
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(wav), '-f', 's16le', '-'], capture_output=True, check=True).stdout, '<i2')
        a0 = max(0, W[0]['s'] - 0.04); z = min(len(pcm) / SR, W[-1]['e'] + 0.22)   # trim silence around the line
        seg = pcm[int(a0 * SR):int(z * SR)].astype('f4'); k = int(0.02 * SR); seg[-k:] *= np.linspace(1, 0, k)
        g = LEAD if i == 0 else x['gap']; chunks += [np.zeros(int(g * SR), 'f4'), seg]; t += int(g * SR) / SR; off = t - a0
        ws = [{'w': norm(w['t']), 't': w['t'], 's': round(w['s'] + off, 3), 'e': round(w['e'] + off, 3)} for w in W]
        parts.append({'n': i + 1, 'who': x['who'], 'scene': x['scene'], 'start': ws[0]['s'], 'dur': round(ws[-1]['e'] - ws[0]['s'], 3), 'words': ws}); t += len(seg) / SR
    raw = np.concatenate(chunks).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', str(d / 'voice.wav')], input=raw, check=True)
    (d / 'timeline.json').write_text(json.dumps({'fps': 30, 'intro': 0.0, 'end': round(t + TAIL, 3), 'estimated': False, 'parts': parts}, indent=1))
    for p in parts: print(f"{p['n']:3} {p['start']:6.2f} {p['start'] + p['dur']:6.2f} {p['who']:9} {' '.join(w['t'] for w in p['words'])}")
    print(f'end {t + TAIL:.2f} s -> {d}')
main()
