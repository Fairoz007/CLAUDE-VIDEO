#!/usr/bin/env python3
"""Cut vertical Shorts (1080x1920) from a finished long video. No new voice, no new scenes.

  python3 tools/shorts.py SCRIPT.md

For each '### Short X (...): title' with '**From:** Scene N' in the script, takes the narration of
scene N from its first sentence, up to ~58 s (ending on a sentence end), and makes:
  output/<stem>/shorts/<stem>-short-X.mp4   blurred full-height background + the 16:9 picture in the middle,
                                            the Short's title on top, Arabic captions timed to each sentence.
  output/<stem>/shorts/<stem>-short-X.txt   title + start/end in the long video
"""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "studio" / "public" / "fonts"
MAXLEN = 45.0  # channel data: viewers watch 15-25% of a Short, so keep them 30-45 s with the hook first
MINLEN = 30.0


def ts(x):
    h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def chunks(text, n=6):
    w = text.split()
    return [" ".join(w[i:i + n]) for i in range(0, len(w), n)]


def hook_text(title):
    """On-screen hook: the Arabic title only (no '| English #shorts' tail), without emoji the font cannot draw."""
    t = title.split("|")[0]
    t = re.sub(r"#\S+", "", t)
    t = "".join(ch for ch in t if ord(ch) < 0x2190 or 0x0600 <= ord(ch) <= 0x06FF or 0xFB50 <= ord(ch) <= 0xFDFF or 0xFE70 <= ord(ch) <= 0xFEFC or ch in "…؟،")
    return re.sub(r"\s+", " ", t).strip()


def main():
    sp = pathlib.Path(sys.argv[1]); stem = sp.stem
    md = sp.read_text(encoding="utf-8")
    import os
    en_tl = ROOT / "voice" / stem / "timeline_en.json"
    tl = json.loads((ROOT / "voice" / stem / "timeline.json").read_text(encoding="utf-8"))
    if os.environ.get("SB_SUB_LANG", "en") == "en" and en_tl.exists():  # same timing, English caption text
        tl = json.loads(en_tl.read_text(encoding="utf-8"))
    crop = "crop=1240:860:340:0," if os.environ.get("SB_STYLE") == "3d" else ""  # 3D frames: drop the baked caption band and crop to the centre so the picture fills more of the phone screen
    video = ROOT / "output" / stem / f"{stem}_clean.mp4"  # no burned captions
    out = ROOT / "output" / stem / "shorts"; out.mkdir(parents=True, exist_ok=True)
    shorts = re.findall(r"### Short ([A-Z])(?: \([^)]*\))?:\s*(.+?)\n(?:(?!###).*\n){0,6}?- \*\*From:\*\* Scenes? (\d+)", md)
    sents = tl["sentences"]
    used = set(); nscenes = max(s["scene"] for s in sents)
    for key, title, scene in shorts:
        scene = int(scene)
        while scene in used and scene < nscenes:  # two Shorts from one scene would be the same clip
            scene += 1
        used.add(scene)
        ss = [s for s in sents if s["scene"] >= scene]
        # open on the strongest line of the scene (a question, a number, a mystery word), not just its first sentence,
        # as long as at least MINLEN seconds follow it
        def hook(x):
            t = x["text"].lower()
            return 2 * ("?" in t or "؟" in t) + bool(re.search(r"\d", t)) + bool(re.search(r"secret|myster|never|why|how|legend|fear|strange|truth|hidden|curse|vanish", t))
        cand = [i for i, x in enumerate(ss[:8]) if x["scene"] == scene and ss[-1]["e"] - x["s"] >= MINLEN]
        if cand:
            best = max(cand, key=lambda i: (hook(ss[i]), -i)); ss = ss[best:]
        start = ss[0]["s"] - 0.25
        picked = []
        for s in ss:
            if s["e"] - start > MAXLEN:
                break
            picked.append(s)
        end = picked[-1]["e"] + 0.7
        # captions
        ass = [
            "[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "",
            "[V4+ Styles]",
            "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
            "Style: Cap,Tajawal,96,&H00FFFFFF,&H00FFFFFF,&H00261724,&H64000000,-1,0,0,0,100,100,0,0,1,6,2,2,60,60,330,1",
            "Style: Title,Tajawal,64,&H00261724,&H00261724,&H00EAF8FF,&H00EAF8FF,-1,0,0,0,100,100,0,0,3,18,0,8,70,70,230,1",
            "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
            f"Dialogue: 0,{ts(0)},{ts(end - start)},Title,,0,0,0,,{{\\fscx70\\fscy70\\t(0,160,\\fscx108\\fscy108)\\t(160,300,\\fscx100\\fscy100)}}{hook_text(title)}",
        ]
        for s in picked:
            parts = chunks(s["text"]); L = sum(len(p) for p in parts); t0 = s["s"] - start
            for p in parts:
                d = (s["e"] - s["s"]) * len(p) / L
                if os.environ.get("SB_STYLE") == "3d":  # one-word pop captions
                    ws = p.split(); tw = sum(len(w) + 2 for w in ws); w0 = t0
                    for w in ws:
                        wd = d * (len(w) + 2) / tw
                        ass.append(f"Dialogue: 0,{ts(w0)},{ts(w0 + wd)},Cap,,0,0,0,,{{\\fscx60\\fscy60\\t(0,90,\\fscx118\\fscy118)\\t(90,160,\\fscx100\\fscy100)}}{w}"); w0 += wd
                else:
                    ass.append(f"Dialogue: 0,{ts(t0)},{ts(t0 + d)},Cap,,0,0,0,,{p}")
                t0 += d
        ap = out / f"{stem}-short-{key}.ass"; ap.write_text("\n".join(ass), encoding="utf-8")
        mp4 = out / f"{stem}-short-{key}.mp4"
        vf = (f"[0:v]split[a][b];[a]{crop}scale=-2:1920,crop=1080:1920,boxblur=24:2,eq=brightness=-0.12[bg];"  # blurred backdrop from the same crop (no giant blurred caption)
              f"[b]{crop}scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2,ass={ap}:fontsdir={FONTS}:shaping=complex[v]")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-i", str(video),
                        "-filter_complex", vf, "-map", "[v]", "-map", "0:a:0", "-c:v", "libx264", "-crf", "20", "-preset", "medium",
                        "-c:a", "aac", "-b:a", "160k", "-af", f"afade=t=out:st={end - start - 0.6:.2f}:d=0.6", str(mp4)], check=True)
        (out / f"{stem}-short-{key}.txt").write_text(f"{title.strip()}\nfrom long video {start:.1f}s to {end:.1f}s ({end - start:.0f} s)\n", encoding="utf-8")
        print(f"Short {key}: {end - start:.0f} s  {mp4}")


if __name__ == "__main__":
    main()
