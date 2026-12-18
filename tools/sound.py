#!/usr/bin/env python3
"""Music + ambience + SFX from the plan, ducked under the voice. Output: studio/public/<stem>/mix.wav (48 kHz).

  python3 tools/sound.py SCRIPT.md

Original synthesized score (Hijaz-flavoured plucks, drone, soft frame drum), one mood per scene.
Ambience per shot from its set/fx. Mix rule: voice unchanged, music +3 dB, SFX -6 dB (relative to the base
bed levels below), then the whole mix is normalised to -14 LUFS for YouTube.
"""
import json, pathlib, subprocess, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
rng = np.random.default_rng(11)


def db(x): return 10 ** (x / 20)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def noise(n): return rng.standard_normal(n).astype(np.float32)


def env(n, a=0.01, r=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)


def pluck(freq, dur, bright=0.5):
    """Karplus-Strong string (oud-like)."""
    n = int(dur * SR); p = max(2, int(SR / freq))
    buf = lp(noise(p), 2000 + 4000 * bright)
    out = np.zeros(n, np.float32)
    b = buf.copy()
    for i in range(0, n, p):
        k = min(p, n - i); out[i:i + k] = b[:k]
        b = 0.996 * 0.5 * (b + np.roll(b, 1))
    return out * env(n, 0.002, dur * 0.45)


def drum(dur=0.6, low=True):
    n = int(dur * SR); t = np.arange(n) / SR
    f = (90 if low else 180) * np.exp(-t * 18) + (55 if low else 120)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (9 if low else 16))
    slap = hp(noise(n), 1500) * np.exp(-t * 60) * 0.3
    return (body + slap).astype(np.float32)


HIJAZ = [0, 1, 4, 5, 7, 8, 10, 12]  # D Eb F# G A Bb C D


def music_scene(dur, mood, seed):
    r = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n, np.float32)
    root = 146.83 if mood != 'dark' else 110.0  # D3 or A2
    t = np.arange(n) / SR
    # drone (root + fifth), slow swell
    dr = (np.sin(2 * np.pi * root / 2 * t) + 0.5 * np.sin(2 * np.pi * root * 0.75 * t) + 0.25 * np.sin(2 * np.pi * root * t))
    dr *= 0.12 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 11)) * np.minimum(1, t / 3) * np.minimum(1, (dur - t) / 2 + 0.01)
    out += lp(dr.astype(np.float32), 900)
    beat = 60 / (66 if mood == 'dark' else 76)
    deg = 3
    i = 0.0
    while i < dur - 1:
        if r.random() < (0.55 if mood == 'dark' else 0.7):
            deg = int(np.clip(deg + r.choice([-2, -1, -1, 1, 1, 2, 0]), 0, len(HIJAZ) - 1))
            f = root * 2 ** (HIJAZ[deg] / 12) * (2 if r.random() < 0.3 else 1)
            s = pluck(f, 1.4, 0.4 if mood == 'dark' else 0.6) * 0.33
            a = int(i * SR); k = min(len(s), n - a); out[a:a + k] += s[:k]
        i += beat * r.choice([0.5, 1, 1, 1.5])
    if mood != 'calm':
        k = 0
        for b in np.arange(0, dur - 1, beat):
            if k % 4 in (0, 2) or (mood == 'tense' and k % 4 == 3):
                d = drum(0.5, k % 4 == 0) * (0.22 if k % 4 == 0 else 0.12)
                a = int(b * SR); m = min(len(d), n - a); out[a:a + m] += d[:m]
            k += 1
    fade = np.minimum(1, np.minimum(t / 1.5, (dur - t) / 1.5 + 1e-3))
    return out * fade


def ambience(shot, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    fx = set(shot.get('fx', [])); s = shot['set']
    a = np.zeros(n, np.float32)
    if s in ('desert', 'title'):
        w = lp(noise(n), 500) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 6.5 + 1)); a += 0.08 * w
    if s == 'city':
        a += 0.05 * lp(noise(n), 300) + 0.02 * bp(noise(n), 400, 1800) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4.3))
    if s == 'sea':
        a += 0.09 * lp(noise(n), 900) * (0.4 + 0.6 * np.sin(2 * np.pi * t / 5.0) ** 2)
    if s in ('room', 'council'):
        a += 0.015 * lp(noise(n), 250)
        if s == 'council': a += 0.012 * bp(noise(n), 300, 2500) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 3.1))
    if s == 'palace':
        a += 0.03 * lp(noise(n), 400)
    if 'fires' in fx or shot.get('light') == 'smoke':
        a += 0.12 * lp(noise(n), 260) * (0.8 + 0.2 * np.sin(2 * np.pi * t * 0.7))
    if 'tanks' in fx or 'convoy' in fx:
        eng = np.sin(2 * np.pi * 38 * t + 2 * np.sin(2 * np.pi * 3 * t)) + 0.5 * lp(noise(n), 180)
        a += 0.09 * eng.astype(np.float32) * np.minimum(1, t / 2)
    if 'helis' in fx:
        chop = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 17 * t))) * lp(noise(n), 700)
        a += 0.07 * chop * np.minimum(1, t / 1.5) * np.minimum(1, (dur - t) / 1.5 + 1e-3)
    if 'jets' in fx:
        a += 0.10 * bp(noise(n), 300, 3000) * np.exp(-((t - dur * 0.5) / (dur * 0.2)) ** 2)
    if 'flags' in fx or any(c.get('act') == 'cheer' for c in shot.get('cast', [])):
        crowd = bp(noise(n), 500, 2600) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * t / 1.7)))
        a += 0.06 * crowd
    if 'flashes' in fx:
        for k in range(int(dur / 2.2)):
            d = lp(drum(1.2, True), 200) * 0.5
            p = int((0.8 + k * 2.2 + rng.random()) * SR); m = min(len(d), n - p)
            if m > 0: a[p:p + m] += d[:m]
    if 'ships' in fx:
        h = np.sin(2 * np.pi * 92 * t) * np.exp(-((t - 1.0) / 0.6) ** 2) * 0.1; a += h.astype(np.float32)
    return a


def whoosh(d=0.6):
    n = int(d * SR); t = np.arange(n) / SR
    return (bp(noise(n), 600, 4000) * np.sin(np.pi * t / d) ** 2 * 0.12).astype(np.float32)


def boom(d=1.8):
    n = int(d * SR); t = np.arange(n) / SR
    return (lp(noise(n), 120) * np.exp(-t * 2.5) * 0.5 + np.sin(2 * np.pi * 45 * t) * np.exp(-t * 3) * 0.3).astype(np.float32)


def main():
    sp = pathlib.Path(sys.argv[1]); stem = sp.stem
    pub = ROOT / 'studio' / 'public' / stem
    plan = json.loads((pub / 'plan.json').read_text(encoding='utf-8'))['plan']
    voice, vsr = sf.read(ROOT / 'voice' / stem / 'voice.wav', dtype='float32')
    assert vsr == SR
    N = int(plan['duration'] * SR)
    v = np.zeros(N, np.float32); v[:min(N, len(voice))] = voice[:N]
    mus = np.zeros(N, np.float32); amb = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
    # music per scene, mood from the scene's lights
    for i, sc in enumerate(plan['scenes']):
        a = sc['from']; b = plan['scenes'][i + 1]['from'] if i + 1 < len(plan['scenes']) else plan['duration']
        lights = [s.get('light', 'day') for s in plan['shots'] if a <= s['from'] < b]
        fxs = sum((s.get('fx', []) for s in plan['shots'] if a <= s['from'] < b), [])
        mood = 'dark' if lights.count('night') + lights.count('smoke') > len(lights) / 3 else 'tense' if any(x in fxs for x in ('tanks', 'helis', 'jets', 'flashes')) else 'calm' if i == 0 else 'warm'
        m = music_scene(b - a + 1.5, mood, 100 + i)
        p = int(max(0, a - 0.75) * SR); k = min(len(m), N - p); mus[p:p + k] += m[:k]
        if a > 0:
            bm = boom(); p = int((a - 0.3) * SR); k = min(len(bm), N - p); sfx[p:p + k] += bm[:k] * 0.6
    # ambience per shot (crossfaded)
    for s in plan['shots']:
        d = s['to'] - s['from'] + 0.6
        x = ambience(s, d)
        fade = np.minimum(1, np.minimum(np.arange(len(x)) / (0.3 * SR), (len(x) - np.arange(len(x))) / (0.3 * SR)))
        p = int(max(0, s['from'] - 0.3) * SR); k = min(len(x), N - p); amb[p:p + k] += (x * fade)[:k]
        if s.get('card'):
            w = whoosh(); p = int((s['from'] + 0.15) * SR); k = min(len(w), N - p)
            if k > 0: sfx[p:p + k] += w[:k]
    # ducking: music and ambience drop under the voice
    e = np.abs(v); e = lp(e, 6, 1); e = e / (e.max() + 1e-9)
    duck = (1 - 0.62 * np.clip(e * 4, 0, 1)).astype(np.float32); del e
    rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
    vr = rms(v[v != 0]) if np.any(v) else 0.05
    mus *= (vr * db(-17) / (rms(mus) + 1e-9)) * db(+3)
    amb *= (vr * db(-20) / (rms(amb) + 1e-9))
    sfx *= (vr * db(-14) / (rms(sfx[sfx != 0]) + 1e-9) if np.any(sfx) else 1) * db(-6)
    mix = v + (mus + amb) * duck + sfx
    out = pub / 'mix_raw.wav'
    sf.write(out, np.clip(mix, -1, 1), SR)
    for name, x in (('stem_voice', v), ('stem_music', mus * duck), ('stem_amb', amb * duck), ('stem_sfx', sfx)):
        sf.write(ROOT / 'voice' / stem / f'{name}.wav', np.clip(x, -1, 1), SR)  # stems stay out of public/ (bundle size)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(out), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', str(pub / 'mix.wav')], check=True)
    out.unlink()
    print(f'mix: {pub/"mix.wav"} ({N/SR/60:.1f} min)')


if __name__ == '__main__':
    main()
