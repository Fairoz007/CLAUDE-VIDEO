#!/usr/bin/env python3
"""Story Beyond narration: script .md -> ElevenLabs voice + word timings.

Usage:
  python3 tools/tts.py scripts/2026-12-24/01-1500-kuwait-1990.md            # long video
  python3 tools/tts.py scripts/2026-12-24/01-1500-kuwait-1990.md --short A  # one Short from the file
  python3 tools/tts.py FILE --dry-run                                        # count characters only

It reads every ```narration ... ``` block in the file (for --short X, only the
block tagged ```narration short-X). Output goes to voice/<file stem>[-short-X]/:
  scene_NN.mp3   one file per block
  voice.wav      all scenes joined, 48 kHz mono, with a 0.6 s pause between scenes
  words.json     [{"w": word, "s": start_sec, "e": end_sec, "scene": n}, ...]

The API key is injected by the cloud proxy; no key is needed in this file.
"""
import argparse, json, os, re, subprocess, sys, pathlib, requests

VOICE_ID = "rUaPbzcZIu8df8iNL9WZ"  # "Sultan", Gulf Arabic male narrator
MODEL_ID = "eleven_multilingual_v2"
API = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}/with-timestamps"
# One steady storyteller tone: high stability, no style exaggeration.
SETTINGS = {"stability": 0.6, "similarity_boost": 0.8, "style": 0.15, "use_speaker_boost": True, "speed": 0.95}
GAP = 0.6  # seconds of silence between scenes


def blocks(md: str, short: str | None):
    tag = f"short-{short}" if short else ""
    pat = re.compile(r"```narration(?:[ \t]+([\w-]+))?\n(.*?)```", re.S)
    out = []
    for m in pat.finditer(md):
        t = (m.group(1) or "").strip()
        if t == tag:
            text = re.sub(r"\[CHECK[^\]]*\]", "", m.group(2))  # never read review marks aloud
            out.append(re.sub(r"\s+", " ", text).strip())
    return out


def words_from_alignment(al, offset, scene):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur, s = [], "", None
    for c, a, b in zip(chars, st, en):
        if c.isspace():
            if cur:
                words.append({"w": cur, "s": round(s + offset, 3), "e": round(last + offset, 3), "scene": scene})
            cur, s = "", None
            continue
        if s is None:
            s = a
        cur += c
        last = b
    if cur:
        words.append({"w": cur, "s": round(s + offset, 3), "e": round(last + offset, 3), "scene": scene})
    return words


def dur(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--short")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    md = pathlib.Path(a.script).read_text(encoding="utf-8")
    bl = blocks(md, a.short)
    if not bl:
        sys.exit("No ```narration blocks found.")
    total = sum(len(b) for b in bl)
    print(f"{len(bl)} blocks, {total} characters")
    if a.dry_run:
        return
    stem = pathlib.Path(a.script).stem + (f"-short-{a.short}" if a.short else "")
    out = pathlib.Path(__file__).resolve().parent.parent / "voice" / stem
    out.mkdir(parents=True, exist_ok=True)
    import base64
    words, offset, parts = [], 0.0, []
    for i, text in enumerate(bl, 1):
        body = {"text": text, "model_id": MODEL_ID, "voice_settings": SETTINGS, "language_code": "ar"}
        if i > 1:
            body["previous_text"] = bl[i - 2][-600:]
        if i < len(bl):
            body["next_text"] = bl[i][:600]
        r = requests.post(API, json=body, headers={"xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "proxy-injected")},
                          params={"output_format": "mp3_44100_128"}, timeout=300)
        if r.status_code != 200:
            sys.exit(f"Scene {i}: HTTP {r.status_code} {r.text[:400]}")
        j = r.json()
        mp3 = out / f"scene_{i:02d}.mp3"
        mp3.write_bytes(base64.b64decode(j["audio_base64"]))
        words += words_from_alignment(j["alignment"], offset, i)
        parts.append(mp3)
        offset += dur(str(mp3)) + GAP
        print(f"scene {i}: {len(text)} chars, ends {offset - GAP:.1f}s")
    # Join with silence gaps -> 48 kHz mono wav
    inputs, filt = [], []
    for k, p in enumerate(parts):
        inputs += ["-i", str(p)]
        filt.append(f"[{k}:a]aresample=48000,apad=pad_dur={GAP if k < len(parts) - 1 else 0}[a{k}]")
    filt.append("".join(f"[a{k}]" for k in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1[o]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", ";".join(filt),
                    "-map", "[o]", "-ac", "1", "-ar", "48000", str(out / "voice.wav")], check=True)
    (out / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Done: {out}/voice.wav ({dur(str(out / 'voice.wav')):.1f}s), {len(words)} words")


if __name__ == "__main__":
    main()
