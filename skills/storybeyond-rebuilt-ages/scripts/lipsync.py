"""Audio-driven lip sync: turn a voice take into a face track for faceAt() in src/human.js.

python3 tools/lipsync.py videos/<slug>/voice/malayalam/s06.wav videos/<slug>/faces/s06.json [--start 0] [--dur 10]

It needs no speech recogniser, so it works for Malayalam, Hindi and English alike. From each 1/30 s frame of
the take it measures loudness and where the energy sits in the spectrum, and maps that to the face morphs
that FACE=1 bodies carry (see AGENTS.md, "Face morphs"):

- loudness opens the jaw; silence closes the mouth;
- energy around 300-900 Hz (a high first formant) gives an open "aa"; energy around 1.8-3 kHz (a high
  second formant) gives "E" and "I"; a dark spectrum with little above 1 kHz gives rounded "O" and "U";
- hiss above 4 kHz with little voicing gives "SS";
- a short dip in loudness between two voiced stretches closes the lips ("PP"), as m, p and b do;
- the mouth moves a frame ahead of the sound, opens fast and closes a little slower, as real lips do;
- a slight inner-brow lift on stressed syllables, and blinks every 2.4 to 4.6 s (seeded, so renders repeat).

It shows that the figure is talking and roughly what shape the mouth makes. It does not know phonemes, so
close-ups of a line that matters are better acted to the webcam with src/facecapture.html.
Output: { fps, names, frames, audio, start } with weights already in 0..1; play with faceAt(track, t, 1).
"""
import argparse
import json
import subprocess
import sys

import numpy as np

FPS = 30
SR = 16000
NAMES = ["jawOpen", "mouthClose", "viseme_aa", "viseme_E", "viseme_I", "viseme_O", "viseme_U", "viseme_SS", "viseme_PP",
         "browInnerUp", "eyeBlinkLeft", "eyeBlinkRight"]


def read_audio(path, start, dur):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)] + (["-t", str(dur)] if dur else []) + \
          ["-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)


def features(x):
    hop, win = SR // FPS, int(SR * 0.04)
    n = max(1, int(np.ceil(len(x) / hop)))
    x = np.pad(x, (win // 2, win))
    freqs = np.fft.rfftfreq(win, 1 / SR)
    band = lambda lo, hi: (freqs >= lo) & (freqs < hi)
    b_f1, b_f2, b_dark, b_hiss, b_all = band(300, 900), band(1800, 3000), band(80, 1000), band(4000, 8000), band(80, 8000)
    w = np.hanning(win)
    rows = []
    for i in range(n):
        seg = x[i * hop: i * hop + win] * w
        p = np.abs(np.fft.rfft(seg)) ** 2
        tot = p[b_all].sum() + 1e-12
        rows.append((10 * np.log10(np.mean(seg ** 2) + 1e-10), p[b_f1].sum() / tot, p[b_f2].sum() / tot,
                     p[b_dark].sum() / tot, p[b_hiss].sum() / tot))
    return np.array(rows)


def track(x, seed=7):
    f = features(x)
    db, f1, f2, dark, hiss = f.T
    loud = np.percentile(db, 95)
    floor = max(np.percentile(db, 20), loud - 38)
    # 0 at the noise floor, 1 at the take's loud syllables.
    lev = np.clip((db - floor) / (loud - floor), 0, 1)
    speech = lev > 0.12
    # Syllables: how far each frame stands above the level of the last and next 0.2 s. Speech is loud for
    # whole phrases, so loudness alone held the jaw open; this makes it open and close on each syllable.
    k = np.ones(13) / 13
    near = np.convolve(db, k, mode="same")
    syl = np.clip((db - near + 5) / 10, 0, 1)
    n = len(db)
    out = np.zeros((n, len(NAMES)), np.float32)
    col = {k: i for i, k in enumerate(NAMES)}
    voiced = speech & (hiss < 0.35)
    fric = speech & ~voiced
    open_ = np.where(voiced, lev ** 1.3 * (0.35 + 0.65 * syl), 0)
    # Share the open mouth between vowel shapes by where the energy sits.
    s_aa, s_e, s_o = f1 * 1.6, f2 * 3.0, np.clip(dark - 0.75, 0, None) * 4
    tot = s_aa + s_e + s_o + 1e-6
    out[:, col["jawOpen"]] = 0.26 * open_
    out[:, col["viseme_aa"]] = 0.5 * open_ * s_aa / tot
    out[:, col["viseme_E"]] = 0.45 * open_ * s_e / tot
    out[:, col["viseme_I"]] = 0.25 * open_ * s_e / tot
    out[:, col["viseme_O"]] = 0.45 * open_ * s_o / tot
    out[:, col["viseme_U"]] = 0.25 * open_ * s_o / tot
    out[:, col["viseme_SS"]] = np.where(fric, 0.55 * np.clip(lev * 2, 0, 1), 0)
    # Lip closures: a dip of 2 to 4 frames between voiced stretches.
    for i in range(2, n - 2):
        if speech[i - 2] and speech[i + 2] and db[i] < min(db[i - 2], db[i + 2]) - 6:
            out[i, col["viseme_PP"]] = 0.8
            out[i, [col["jawOpen"], col["viseme_aa"], col["viseme_E"], col["viseme_O"]]] *= 0.2
    out[~speech, col["mouthClose"]] = 0.05
    # Stress: a slight inner-brow lift on syllables well above the running level.
    w = min(30, n)  # mode="same" returns the longer of the two, so a line under a second needs a shorter window
    run = np.convolve(lev, np.ones(w) / w, mode="same")
    out[:, col["browInnerUp"]] = np.clip((lev - run - 0.25) * 0.6, 0, 0.15)
    # Lips open fast (attack 0.75) and close slower (release 0.45), then lead the sound by one frame.
    for c in range(col["browInnerUp"]):
        y = out[:, c].copy()
        for i in range(1, n):
            k = 0.75 if y[i] > y[i - 1] else 0.45
            y[i] = y[i - 1] + (out[i, c] - y[i - 1]) * k
        out[:, c] = np.concatenate([y[1:], y[-1:]])
    # Blinks: 5 frames, every 2.4 to 4.6 s.
    rng = np.random.default_rng(seed)
    t = rng.uniform(0.8, 2.0)
    shape = np.array([0.4, 0.95, 1.0, 0.7, 0.25])
    while t * FPS < n - 5:
        i = int(t * FPS)
        out[i:i + 5, col["eyeBlinkLeft"]] = shape
        out[i:i + 5, col["eyeBlinkRight"]] = shape
        t += rng.uniform(2.4, 4.6)
    return np.clip(out, 0, 1), speech


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("out")
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--dur", type=float, default=0)
    ap.add_argument("--seed", type=int, default=7)
    a = ap.parse_args()
    x = read_audio(a.audio, a.start, a.dur)
    frames, speech = track(x, a.seed)
    # Self-check: silent frames keep the mouth shut, and talking frames open it.
    jaw = frames[:, NAMES.index("jawOpen")]
    assert speech.any(), "no speech found in " + a.audio
    # Pauses of 3+ frames: the slower lip release may still be closing in the first two.
    hush = ~speech & ~np.roll(speech, 1) & ~np.roll(speech, 2) & ~np.roll(speech, -1)
    assert jaw[hush].max(initial=0) < 0.1, f"mouth open in silence ({jaw[hush].max():.2f})"
    assert jaw[speech].mean() > 0.03, "mouth barely moves while talking"
    # Syllable rhythm: the jaw must open and close while talking, not hold one level.
    assert jaw[speech].std() > 0.03, "jaw holds one level while talking"
    json.dump({"fps": FPS, "names": NAMES, "frames": np.round(frames, 3).tolist(), "audio": a.audio, "start": a.start},
              open(a.out, "w"))
    print(f"{a.out}: {len(frames)} frames, {speech.mean() * 100:.0f}% speech, jaw while talking mean {jaw[speech].mean():.2f} sd {jaw[speech].std():.2f} max {jaw.max():.2f}")


if __name__ == "__main__":
    sys.exit(main())
