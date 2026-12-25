"""Kokoro voices (free, offline) for an episode project: the first N lines get a voice, the rest stay silent with guessed times.
python kokoro_voice.py MODELDIR PROJECT N [narrator voice]   writes PROJECT/voice/voice.wav and PROJECT/remotion/src/timeline.json"""
import json, re, subprocess, sys, time, pathlib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
M, P, N = sys.argv[1], pathlib.Path(sys.argv[2]), int(sys.argv[3]); NAR = sys.argv[4] if len(sys.argv) > 4 else 'bm_george'
SR = 24000; k = Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin')
src = (pathlib.Path(__file__).parent / 'voice_gemini.py').read_text(); SAY = eval(re.search(r'^SAY = (\{.*\})$', src, re.M)[1]); FX = eval(re.search(r'^FX = (\{.*\})', src, re.M)[1])
# voice, speed, effect
CAST = {'NARRATOR': (NAR, .92), 'SHEIKH': ('am_michael', .9, 'mask'), 'SALIM': ('bm_fable', 1.06), 'LAYAN': ('af_bella', 1.06), 'WOMAN': ('bf_emma', 1.02), 'VILLAGER': ('bm_daniel', .95)}
# the names as they are said: Sheikh ends with the Arabic kh, not with k
FIX = [('ʃˈeɪk', 'ʃˈeɪx'), ('ʃeɪk', 'ʃeɪx'), ('lˈeɪən', 'ləjˈɑːn'), ('sˈalɪm', 'sɑːlˈiːm'), ('sˈælɪm', 'sɑːlˈiːm'), ('fˈadɪl', 'fˈɑːdɪl'), ('fˈædɪl', 'fˈɑːdɪl')]
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); spk = lambda w: re.sub(r"[^a-z0-9']", '', w.lower()).strip("'")
def say(v, t, sp):
    ph = k.tokenizer.phonemize(t, 'en-gb' if v[0] == 'b' else 'en-us')
    for a, b in FIX: ph = ph.replace(a, b)
    return k.create(ph, voice=v, speed=sp, is_phonemes=True)[0]
def ff(x, af, sr=SR): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-ar', str(sr), '-f', 'f32le', '-'], input=x.astype('<f4').tobytes(), capture_output=True, check=True).stdout, '<f4')
d = Decoder(lm=None, beam=1e-80, wbeam=1e-60, pbeam=1e-80, loglevel='FATAL')
def times(x, ws):
    on = np.nonzero(np.abs(x) > .01)[0]; lo, hi = on[0] / SR, on[-1] / SR
    for w in ws:
        if d.lookup_word(w) is None and w in SAY: d.add_word(w, SAY[w], True)
    if all(d.lookup_word(w) for w in ws):
        d.set_align_text(' '.join(ws)); d.start_utt(); d.process_raw((ff(x, 'anull', 16000) * 32000).astype('<i2').tobytes(), full_utt=True); d.end_utt()
        g = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in (d.seg() or []) if not s.word.startswith(('<', '[', '+'))]
        if [s[0] for s in g] == ws: return [s[1:] for s in g], 'aligned'
    c = np.cumsum([0] + [len(w) + 1.5 for w in ws]); c = lo + c / c[-1] * (hi - lo); return list(zip(c, c[1:])), 'GUESSED'
if __name__ == '__main__':
    T = P / 'remotion/src/timeline.json'; keep = P / 'timeline-draft.json'
    if not keep.exists(): keep.write_text(T.read_text())
    TL = json.loads(keep.read_text()); parts = TL['parts']; t, out, t0, bad = .15, [np.zeros(int(.15 * SR), 'f4')], time.time(), 0
    for i, p in enumerate(parts[:N]):
        c = CAST[p['who']]; x = say(c[0], ' '.join(w['t'] for w in p['words']), c[1]); on = np.nonzero(np.abs(x) > .008)[0]; x = x[max(0, on[0] - 1200):on[-1] + 4800]
        ws = [spk(w['t']) for w in p['words']]; tt, how = times(x, ws); bad += how != 'aligned'
        x = ff(x, 'loudnorm=I=-18:TP=-2' + (',' + FX[c[2]] if len(c) > 2 else ''))
        if i: g = .9 if parts[i - 1]['scene'] != p['scene'] else .26; out.append(np.zeros(int(g * SR), 'f4')); t += int(g * SR) / SR
        for w, (a, b) in zip(p['words'], tt): w['s'], w['e'] = round(t + a, 3), round(t + b, 3)
        p['start'] = p['words'][0]['s']; p['dur'] = round(p['words'][-1]['e'] - p['start'], 3); out.append(x); t += len(x) / SR
        print(p['n'], p['who'], round(p['start'], 1), how, flush=True)
    dt = t + .9 - parts[N]['start']
    for p in parts[N:]:
        p['start'] = round(p['start'] + dt, 3)
        for w in p['words']: w['s'] = round(w['s'] + dt, 3); w['e'] = round(w['e'] + dt, 3)
    TL['end'] = round(TL['end'] + dt, 3); T.write_text(json.dumps(TL, indent=1)); (P / 'voice').mkdir(exist_ok=True); sf.write(P / 'voice/voice.wav', np.concatenate(out), SR)
    print(f'{N} lines, {t:.1f} s of voice in {time.time() - t0:.0f} s, {bad} lines without word times')
