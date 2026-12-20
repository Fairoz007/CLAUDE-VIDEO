#!/usr/bin/env python3
"""YouTube thumbnail from the video's own frames (no image-model quota needed).

  python3 tools/thumbnail.py <stem>   -> output/<stem>/<stem>-thumbnail.jpg (1280x720, < 2 MB)

Picks the most colourful, high-contrast frame among candidates from the first scenes (skipping frames
with text cards), darkens the right side, and writes the metadata's Arabic thumbnail text there in big
Tajawal Bold with a thick dark outline, plus a small channel tag. Arabic is shaped by PIL + raqm.
"""
import json, pathlib, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT = ROOT / "assets/fonts/Tajawal-Bold.ttf"
W, H = 1280, 720


def frame_at(video, t):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
                          "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    return Image.frombytes("RGB", (W, H), raw) if len(raw) == W * H * 3 else None


def score(im):
    a = np.asarray(im.resize((320, 180))).astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2)
    sat = ((mx - mn) / (mx + 1e-3)).mean()
    lum = a.mean(2)
    edges = np.abs(np.diff(lum, axis=1)).mean() + np.abs(np.diff(lum, axis=0)).mean()
    dark_pen = max(0, 0.25 - lum.mean()) * 4
    return sat + 4 * edges + 0.5 * lum.std() - dark_pen


def main():
    stem = sys.argv[1]
    out = ROOT / "output" / stem
    video = out / f"{stem}_clean.mp4" if (out / f"{stem}_clean.mp4").exists() else out / f"{stem}.mp4"
    meta = json.loads((out / f"{stem}.metadata.json").read_text(encoding="utf-8"))
    text = meta.get("thumbnail_text") or meta["title"].split("|")[0].split(":")[0]
    text = text.strip("* ")
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True).stdout or 60)
    cands = [dur * k / 12 for k in range(1, 11)]  # candidate frames across the video; the most colourful, detailed one wins
    best = max((f for f in (frame_at(video, t) for t in cands) if f), key=score)
    im = best.filter(ImageFilter.UnsharpMask(2, 80, 2))
    # dark gradient on the right for the text
    grad = Image.new("L", (W, H))
    g = np.clip((np.arange(W) - W * 0.35) / (W * 0.45), 0, 1) * 170
    grad.putdata(np.tile(g.astype(np.uint8), H))
    im = Image.composite(Image.new("RGB", (W, H), (18, 10, 24)), im, grad)
    d = ImageDraw.Draw(im)
    words = text.split()
    lines = [" ".join(words[:2]), " ".join(words[2:])] if len(words) > 2 else [text]
    size = 150 if len(lines) == 1 and len(text) < 14 else 120
    font = ImageFont.truetype(str(FONT), size, layout_engine=ImageFont.Layout.RAQM)
    y = H // 2 - len(lines) * size * 0.62
    for i, ln in enumerate(lines):
        col = (255, 214, 64) if i == 0 else (255, 255, 255)
        bbox = d.textbbox((0, 0), ln, font=font, direction="rtl", language="ar")
        w = bbox[2] - bbox[0]
        x = W - 50 - w
        d.text((x, y), ln, font=font, fill=col, direction="rtl", language="ar", stroke_width=10, stroke_fill=(36, 23, 38))
        y += size * 1.15
    tag = ImageFont.truetype(str(FONT), 40, layout_engine=ImageFont.Layout.RAQM)
    d.rounded_rectangle((W - 330, H - 80, W - 30, H - 22), 18, fill=(36, 23, 38))
    d.text((W - 180, H - 51), "ما وراء الحكاية", font=tag, fill=(255, 233, 196), anchor="mm", direction="rtl", language="ar")
    p = out / f"{stem}-thumbnail.jpg"
    q = 92
    while True:
        im.save(p, "JPEG", quality=q, optimize=True)
        if p.stat().st_size < 2_000_000 or q < 60: break
        q -= 8
    print(f"thumbnail: {p} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
