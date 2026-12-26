"""Three more effects made in code (no samples): boom (a deep heartbeat thump), stone (a heavy stone landing),
crack (a sharp crack). Writes dr-sheikh/kit/sfx/{boom,stone,crack}.wav; sync.sh copies them into every project."""
import pathlib, wave, numpy as np
SR = 48000; R = np.random.default_rng(7); OUT = pathlib.Path(__file__).resolve().parents[1] / 'kit/sfx'
def save(n, x):
    x = x / np.max(np.abs(x)) * 0.9; w = wave.open(str(OUT / f'{n}.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
def lp(x, k):
    y = np.zeros_like(x); a = 0.0
    for i, v in enumerate(x): a += k * (v - a); y[i] = a
    return y
t = np.arange(int(SR * 1.6)) / SR
f = 46 + 40 * np.exp(-t * 9); boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.2) + 0.35 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * np.exp(-t * 6)
boom[:int(SR * .012)] *= np.linspace(0, 1, int(SR * .012)); save('boom', boom)
t = np.arange(int(SR * 0.9)) / SR
stone = lp(R.normal(size=t.size), 0.05) * np.exp(-t * 9) * 3 + np.sin(2 * np.pi * (70 + 30 * np.exp(-t * 20)) * t) * np.exp(-t * 11) + lp(R.normal(size=t.size), 0.3) * np.exp(-((t - .12) / .08) ** 2) * 0.4
save('stone', stone)
t = np.arange(int(SR * 0.5)) / SR
n = R.normal(size=t.size); crack = (n - lp(n, 0.2)) * np.exp(-t * 38) + 0.5 * (n - lp(n, 0.05)) * np.exp(-((t - .05) / .03) ** 2) * (R.random(t.size) > .6)
save('crack', crack); print('boom stone crack written')
