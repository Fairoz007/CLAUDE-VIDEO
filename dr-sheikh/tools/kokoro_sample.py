"""Free voice samples with Kokoro (open model, Apache 2.0). Usage: python kokoro_sample.py MODELDIR OUTDIR"""
import sys, time, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M, OUT = sys.argv[1:3]
k = Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin')
FIX = {'lˈeɪən': 'ləjˈɑːn'}
def say(v, t, sp=1.0):
    ph = k.tokenizer.phonemize(t, 'en-gb' if v[0] == 'b' else 'en-us')
    for a, b in FIX.items(): ph = ph.replace(a, b)
    a, sr = k.create(ph, voice=v, speed=sp, is_phonemes=True); return a
def out(name, parts):
    t0 = time.time(); w = []
    for v, t, sp, gap in parts: w += [say(v, t, sp), np.zeros(int(24000 * gap), np.float32)]
    x = np.concatenate(w); sf.write('/tmp/k.wav', x, 24000)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/k.wav', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-b:a', '192k', f'{OUT}/{name}.mp3'], check=True)
    print(name, round(len(x) / 24000, 1), 's audio in', round(time.time() - t0, 1), 's')
LINE = "In the city of Nabda, there's a tower with a hundred lamps. Every night, one of them goes out. And only one man knows why. His name is Doctor Sheikh."
N = [('One', 'bm_george'), ('Two', 'am_michael'), ('Three', 'bm_fable'), ('Four', 'am_fenrir'), ('Five', 'bm_lewis')]
out('kokoro-1-five-narrators', [p for i, v in N for p in ((v, f'Narrator {i.lower()}.', 1, 0.5), (v, LINE, 0.92, 1.1))])
NA, SH, LA, SA, FA, CR = 'bm_george', 'am_michael', 'af_bella', 'bm_fable', 'am_puck', 'am_onyx'
out('kokoro-2-scene-full-cast', [
 (NA, "And Doctor Sheikh put his ear against the stone. And nobody was allowed to breathe.", .92, .5),
 (LA, "Is it alive?", 1.05, .35), (SH, "It's afraid, Layan. That's nearly the same thing.", .9, .5),
 (SA, "Afraid? It's as big as a mosque tower, my lord! I'm the one who's afraid!".replace('a mosque tower', 'a tower'), 1.08, .4),
 (LA, "You said that you're never afraid!", 1.08, .35), (SA, "I said it very loudly. That's something else.", 1, .5),
 (NA, "And Fadil pushed up his sleeves. And his hands began to glow.", .92, .4),
 (FA, "Careful, everybody. I'm warm.", .95, .6),
 (NA, "And then it got cold. And somebody was standing in the door.", .88, .7),
 (CR, "Good evening, Doctor. Kneel.", .78, .6), (SH, "No.", .85, .4)])
