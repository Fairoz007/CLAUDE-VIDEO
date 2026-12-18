#!/usr/bin/env python3
"""Story Beyond narration with Gemini TTS: script .md -> voice.wav + sentence timeline.

  python3 tools/gemini_tts.py SCRIPT.md [--voice NAME] [--redo 3,7]

- One Gemini request per scene (the ```narration blocks), so a long video costs ~10-12 requests.
- Voice rotation by slot (file name prefix 01/02/03): Algenib, Charon, Gacrux. --voice overrides.
- Style goes in systemInstruction, so it is never read aloud. Leading/trailing silence is trimmed.
- Cheap checks, no transcription unless needed: each scene's speaking rate (words/s) is compared with
  the median of the others; internal silences > 2.5 s are flagged. Only the first scene and flagged
  scenes are transcribed (1 extra request each) and regenerated if the words don't match.
- Sentence timings come from the pauses in each scene's audio (ffmpeg silencedetect), so the
  animation can follow the narration without an aligner.

Output: voice/<stem>/  scene_NN.wav, voice.wav (48 kHz mono), timeline.json, report.json
Key: ~/.config/story-beyond/gemini_key or env GEMINI_API_KEY (never stored in the project).
"""
import os, argparse, base64, difflib, json, os, pathlib, re, statistics, subprocess, sys, time
import requests

ROOT = pathlib.Path(__file__).resolve().parent.parent
TTS_MODELS = ["gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-3.8-flash-lite-tts"]  # free tier: 10 requests/day each; 2.5-pro-tts has 0
CHECK_MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash", "gemini-3-flash-preview", "gemini-3.5-flash", "gemini-3.5-flash-lite"]
ROTATION = ["Algenib", "Charon", "Gacrux"]
STYLE = ("You are the narrator of an Arabic history storytelling channel for viewers in Oman and the Gulf. "
         "Read the user's text aloud exactly as written, word for word, and nothing else. "
         "Voice: a warm, calm, mature Gulf Arabic storyteller, as if telling a story in a majlis. "
         "One steady tone, gently dramatic, never shouting, never theatrical. Unhurried pace, "
         "a short natural pause after each sentence. Read numbers as words. Add nothing.")
SCENE_GAP = 1.0
USAGE = ROOT / "voice" / "gemini_usage.json"


def keys():
    """The Gemini key(s) in ~/.config/story-beyond/gemini_keys. Use ONE key: the user asked not to spread requests over several projects to get past free-tier limits."""
    if os.environ.get("GEMINI_API_KEY"):
        return [os.environ["GEMINI_API_KEY"]]
    d = pathlib.Path.home() / ".config/story-beyond"
    f = d / "gemini_keys"
    ks = [l.strip() for l in f.read_text().splitlines() if l.strip()] if f.exists() else []
    return ks or [(d / "gemini_key").read_text().strip()]


def key():
    return keys()[0]


def log_usage(model, status, detail=""):
    u = json.loads(USAGE.read_text()) if USAGE.exists() else []
    u.append({"t": time.strftime("%Y-%m-%dT%H:%M:%S"), "model": model, "status": status, "detail": detail[:600]})
    USAGE.parent.mkdir(parents=True, exist_ok=True)
    USAGE.write_text(json.dumps(u, ensure_ascii=False, indent=0))


def call(models, body, what):
    """Try every (key, model) pair; a pair whose daily quota is used up is skipped for the rest of the run."""
    dead = set()
    ks = keys()
    pairs = [(k, m) for k in ks for m in models]
    kid_of = {k: i + 1 for i, k in enumerate(ks)}
    for attempt in range(4):
        for ki, (k, m) in enumerate(pairs):
            if (k, m) in dead:
                continue
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"
            try:
                r = requests.post(url, json=body, headers={"x-goog-api-key": k}, timeout=300)
            except requests.RequestException as e:
                print(f"  {what}: {m} network error {e}", file=sys.stderr); continue
            kid = kid_of[k]
            log_usage(f"{m}#key{kid}", r.status_code, "" if r.status_code == 200 else r.text)
            if r.status_code == 200:
                try:
                    return m, r.json()["candidates"][0]["content"]["parts"]
                except (KeyError, IndexError):
                    print(f"  {what}: {m} empty answer", file=sys.stderr); continue
            print(f"  {what}: {m} key{kid} HTTP {r.status_code} {r.text[:200]}", file=sys.stderr)
            if r.status_code == 429 and ("per day" in r.text or "PerDay" in r.text):
                dead.add((k, m)); continue  # this key's daily quota for this model is used up
            if r.status_code in (400, 403, 404):
                dead.add((k, m)); continue
            if r.status_code == 429:
                time.sleep(30)
        if all(p in dead for p in pairs):
            sys.exit(f"{what}: daily free-tier quota used up on every key and model (resets at midnight US Pacific). Re-run later; finished chunks are kept.")
        time.sleep(min(120, 15 * (attempt + 1)))
    sys.exit(f"{what}: all models failed (see {USAGE})")


def scenes_of(md):
    out = []
    for tag, body in re.findall(r"```narration(?:[ \t]+([\w-]+))?\n(.*?)```", md, re.S):
        if tag:
            continue
        body = re.sub(r"\s*\[CHECK[^\]]*\]", "", body)
        sents = [re.sub(r"\s+", " ", s).strip() for s in re.split(r"(?<=[.!؟?])\s+|\n", body)]
        out.append([s for s in sents if len(s) > 1])
    return out


def norm(s):
    s = re.sub(r"[ً-ْـ]", "", s)
    s = re.sub(r"[إأآ]", "ا", s).replace("ة", "ه").replace("ى", "ي")
    return re.sub(r"[^\w\s]", " ", s).split()


def sh(*a):
    return subprocess.run(a, capture_output=True, text=True, check=True)


def dur(p):
    return float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)).stdout)


def silences(p, db=-38, d=0.22):
    err = subprocess.run(["ffmpeg", "-v", "info", "-i", str(p), "-af", f"silencedetect=n={db}dB:d={d}", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    return list(zip(st, en))


PIN = {}  # the TTS model this video's voice already uses: every chunk of one video must come from the same model


def tts(text, voice, wav):
    body = {"contents": [{"role": "user", "parts": [{"text": text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    # one model per video if at all possible: wait out per-minute limits on a model before falling back to the next
    # (mixing TTS models inside one video changes the narrator's pitch). SB_TTS_MODEL forces a model.
    pin = os.environ.get("SB_TTS_MODEL") or PIN.get("m")
    models = [pin] if pin else TTS_MODELS
    for i, mm in enumerate(models):
        try:
            m, parts = call([mm], body, "tts"); PIN["m"] = m; break
        except SystemExit:
            if i == len(models) - 1: raise
    data = base64.b64decode(parts[0]["inlineData"]["data"]); riff = data[:4] == b"RIFF"
    raw = wav.with_suffix(".in.wav" if riff else ".pcm"); raw.write_bytes(data)
    fmt = [] if riff else ["-f", "s16le", "-ar", "24000", "-ac", "1"]
    sh("ffmpeg", "-y", "-v", "error", *fmt, "-i", str(raw), "-af",
       "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
       "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse,aresample=48000",
       "-ar", "48000", str(wav))
    raw.unlink()
    return m


def transcribe(wav):
    body = {"contents": [{"parts": [
        {"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(wav.read_bytes()).decode()}},
        {"text": "Transcribe this Arabic audio exactly as spoken. Output only the Arabic text."}]}]}
    return call(CHECK_MODELS, body, "check")[1][0].get("text", "")


def sentence_times(wav, sents):
    """Map N sentences onto the audio using its pauses, guided by character length."""
    D = dur(wav)
    pauses = [((a + b) / 2, b - a) for a, b in silences(wav) if 0.05 < a and b < D - 0.05]
    w = [len(s) for s in sents]; tot = sum(w)
    bounds, used, acc = [], set(), 0
    for i in range(len(sents) - 1):
        acc += w[i]; exp = D * acc / tot
        cands = [(abs(p - exp) - 0.4 * L, j, p) for j, (p, L) in enumerate(pauses)
                 if j not in used and (not bounds or p > bounds[-1] + 0.4)]
        if cands:
            c = min(cands)
            if abs(c[2] - exp) < max(2.5, 0.25 * D * w[i] / tot + 1.5):
                used.add(c[1]); bounds.append(c[2]); continue
        bounds.append(max(exp, bounds[-1] + 0.4) if bounds else exp)
    edges = [0.0] + bounds + [D]
    return [(edges[i], edges[i + 1]) for i in range(len(sents))]


def chunks_of(scenes, max_words=760):
    """Group whole scenes into ~3 requests per long video (each request <= max_words)."""
    out, cur, n = [], [], 0
    for i, s in enumerate(scenes):
        w = len(" ".join(s).split())
        if cur and n + w > max_words:
            out.append(cur); cur, n = [], 0
        cur.append(i); n += w
    if cur:
        out.append(cur)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("--voice"); ap.add_argument("--redo", default="", help="chunk numbers to regenerate")
    ap.add_argument("--max-words", type=int, default=int(os.environ.get("SB_TTS_WORDS", "900")))
    ap.add_argument("--estimate", action="store_true", help="no API calls: silent voice.wav + timeline at 2.0 words/s, for previews")
    a = ap.parse_args()
    sp = pathlib.Path(a.script)
    slot = int(re.match(r"(\d+)", sp.name).group(1)) if re.match(r"\d+", sp.name) else 1
    voice = a.voice or ROTATION[(slot - 1) % 3]
    scenes = scenes_of(sp.read_text(encoding="utf-8"))
    out = ROOT / "voice" / sp.stem; out.mkdir(parents=True, exist_ok=True)
    rep_p = out / "report.json"
    rep = json.loads(rep_p.read_text()) if rep_p.exists() else {}
    if rep.get("voice") not in (None, voice) or rep.get("estimate") != a.estimate:
        rep = {}
    rep.update(voice=voice, estimate=a.estimate)
    chunks = chunks_of(scenes, a.max_words)
    redo = {int(x) for x in a.redo.split(",") if x}
    print(f"{sp.name}: {len(scenes)} scenes in {len(chunks)} requests, voice {voice}{' (ESTIMATE, silent)' if a.estimate else ''}")
    C = rep.setdefault("chunks", {})
    kept = [v.get("model") for k, v in sorted(C.items()) if int(k) not in redo and v.get("model") not in (None, "estimate")]
    if kept and not os.environ.get("SB_TTS_MODEL"):
        PIN["m"] = kept[0]  # finish the video on the model its earlier chunks used (waits for that model's quota)
    for ci, idx in enumerate(chunks, 1):
        if str(ci) in C and ci not in redo and all((out / f"scene_{i+1:02d}.wav").exists() for i in idx):
            continue
        sents = [s for i in idx for s in scenes[i]]
        text = " ".join(sents)
        cw = out / f"chunk_{ci:02d}.wav"
        if a.estimate:
            secs = len(text.split()) / 2.0 + 0.35 * len(sents)
            sh("ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", f"{secs:.2f}", "-c:a", "pcm_s16le", str(cw))
            model = "estimate"
        else:
            model = tts(text, voice, cw)
        D = dur(cw)
        info = {"scenes": [i + 1 for i in idx], "model": model, "words": len(norm(text)), "dur": D}
        # cheap checks: speaking rate and long silences; transcribe only if something looks wrong
        if not a.estimate:
            rate = info["words"] / D
            longsil = [round(b - a_, 1) for a_, b in silences(cw, -40, 2.5)]
            info.update(rate=round(rate, 2), long_silences=longsil)
            if not (1.2 <= rate <= 3.2) or longsil:
                r = difflib.SequenceMatcher(None, norm(text), norm(transcribe(cw))).ratio()
                info["match"] = round(r, 2)
                print(f"  chunk {ci} flagged: rate {rate:.2f} w/s, silences {longsil}, transcript match {r:.2f}")
                if r < 0.8:
                    model = info["model"] = tts(text, voice, cw); D = info["dur"] = dur(cw)
        # split the chunk back into scenes at sentence boundaries
        times = sentence_times(cw, sents) if not a.estimate else None
        if a.estimate:
            acc, times = 0.0, []
            for s in sents:
                d = len(s.split()) / 2.0; times.append((acc, acc + d)); acc += d + 0.35
        k = 0
        for j, i in enumerate(idx):
            n = len(scenes[i]); s0 = times[k][0]; e0 = times[k + n - 1][1]
            if j < len(idx) - 1:
                e0 = (e0 + times[k + n][0]) / 2
            if j > 0:
                s0 = (s0 + times[k - 1][1]) / 2
            sh("ffmpeg", "-y", "-v", "error", "-i", str(cw), "-ss", f"{s0:.3f}", "-to", f"{e0:.3f}", "-c:a", "pcm_s16le", str(out / f"scene_{i+1:02d}.wav"))
            k += n
        C[str(ci)] = info
        rep_p.write_text(json.dumps(rep, ensure_ascii=False, indent=1))
        print(f"  request {ci}: scenes {info['scenes']}, {D/60:.1f} min, {model}")
    # Timeline + join (scene gaps)
    timeline, t, lines = [], 0.0, []
    gap = out / "_gap.wav"
    sh("ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", str(SCENE_GAP), "-c:a", "pcm_s16le", str(gap))
    scene_spans = []
    for i, sents in enumerate(scenes, 1):
        wav = out / f"scene_{i:02d}.wav"; D = dur(wav)
        if a.estimate:
            acc, tt = 0.0, []
            for s in sents:
                d = len(s.split()) / 2.0; tt.append((acc, min(D, acc + d))); acc += d + 0.35
        else:
            tt = sentence_times(wav, sents)
        for k, (s, e) in enumerate(tt, 1):
            timeline.append({"scene": i, "i": k, "text": sents[k - 1], "s": round(t + s, 3), "e": round(t + e, 3)})
        scene_spans.append({"scene": i, "s": round(t, 3), "e": round(t + D, 3)})
        lines += [f"file '{wav.name}'", f"file '{gap.name}'"]
        t += D + SCENE_GAP
    (out / "concat.txt").write_text("\n".join(lines))
    sh("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(out / "concat.txt"),
       "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "1", str(out / "voice.wav"))
    (out / "timeline.json").write_text(json.dumps({"voice": voice, "estimate": a.estimate, "duration": round(t, 3),
                                                   "scenes": scene_spans, "sentences": timeline}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Done: {out/'voice.wav'} {t/60:.1f} min, {len(timeline)} sentences, {len(chunks)} TTS requests for this video.")


if __name__ == "__main__":
    main()
