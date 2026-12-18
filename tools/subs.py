#!/usr/bin/env python3
"""Subtitles from the narration timeline: output/<stem>/<stem>.srt (upload to YouTube) and .ass (burned in).

  python3 tools/subs.py SCRIPT.md
Lines are the narration itself (Arabic), max ~7 words per caption, timed by sentence and split by length.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def pieces(text, n=7):
    if re.search(r"[A-Za-z]", text): n = 10  # English lines carry more, shorter words
    w = text.split()
    k = max(1, round(len(w) / n + 0.49))
    size = -(-len(w) // k)
    return [" ".join(w[i:i + size]) for i in range(0, len(w), size)]


def cues(tl):
    out = []
    for s in tl["sentences"]:
        parts = pieces(s["text"]); L = sum(len(p) for p in parts); t = s["s"]
        for p in parts:
            d = (s["e"] - s["s"]) * len(p) / L
            out.append((t, t + d, p)); t += d
    return out


def srt_t(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def ass_t(x):
    return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"


def write(stem, tl, offset=0.0, end=None, w=1920, h=1080, size=60, margin=70, out_dir=None):
    out_dir = out_dir or ROOT / "output" / stem
    out_dir.mkdir(parents=True, exist_ok=True)
    cs = [(a - offset, b - offset, t) for a, b, t in cues(tl) if (end is None or a < end) and b > offset]
    srt = "\n".join(f"{i}\n{srt_t(max(0, a))} --> {srt_t(b)}\n{t}\n" for i, (a, b, t) in enumerate(cs, 1))
    ass = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {w}", f"PlayResY: {h}", "", "[V4+ Styles]",
           "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
           f"Style: Cap,Tajawal,{size},&H00FFFFFF,&H00FFFFFF,&H00261724,&H78000000,-1,0,0,0,100,100,0,0,1,{max(3, size // 11)},2,2,80,80,{margin},1",
           "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    ass += [f"Dialogue: 0,{ass_t(max(0, a))},{ass_t(b)},Cap,,0,0,0,,{t}" for a, b, t in cs]
    return srt, "\n".join(ass)


def main():
    sp = pathlib.Path(sys.argv[1]); stem = sp.stem
    import os
    en = os.environ.get("SB_SUB_LANG", "en") == "en" and (ROOT / "voice" / stem / "timeline_en.json").exists()
    tl = json.loads((ROOT / "voice" / stem / ("timeline_en.json" if en else "timeline.json")).read_text(encoding="utf-8"))
    srt, ass = write(stem, tl)
    out = ROOT / "output" / stem
    (out / "captions.json").write_text(json.dumps([{"s": round(a, 3), "e": round(b, 3), "text": t} for a, b, t in cues(tl)], ensure_ascii=False), encoding="utf-8")
    (out / f"{stem}.srt").write_text(srt, encoding="utf-8")
    (out / f"{stem}.ass").write_text(ass, encoding="utf-8")
    print(f"subtitles: {out / (stem + '.srt')} ({srt.count('-->')} cues)")


if __name__ == "__main__":
    main()
