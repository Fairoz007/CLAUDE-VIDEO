#!/usr/bin/env python3
"""Thumbnail 1280x720 JPG (<2 MB) from the metadata prompt: Gemini image model (the one key) + Arabic text on the right.
  python3 tools/thumbnail.py output/<stem>/<stem>.metadata.json   -> output/<stem>/<stem>-thumbnail.jpg"""
import base64, io, json, pathlib, sys, requests
from PIL import Image, ImageDraw, ImageFont
ROOT = pathlib.Path(__file__).resolve().parent.parent
key = (pathlib.Path.home() / ".config/story-beyond/gemini_keys").read_text().split()[0]
mp = pathlib.Path(sys.argv[1]); m = json.load(open(mp)); stem = mp.name.replace(".metadata.json", "")
prompt = m["thumbnail_prompt"] + " Leave the right 40% of the frame as calm, darker background for added text. Do not draw any text."
img = None
for model in ["gemini-3.1-flash-image", "gemini-2.5-flash-image", "gemini-3-pro-image"]:
    r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", params={"key": key},
                      json={"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"responseModalities": ["IMAGE"]}}, timeout=300)
    if r.status_code != 200: print(model, r.status_code, r.text[:300]); continue
    for p in r.json()["candidates"][0]["content"]["parts"]:
        d = p.get("inlineData") or p.get("inline_data")
        if d: img = Image.open(io.BytesIO(base64.b64decode(d["data"]))).convert("RGB"); break
    if img: print("image from", model); break
if not img: sys.exit("no image model worked")
W, H = 1280, 720; s = max(W / img.width, H / img.height); img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
x0, y0 = (img.width - W) // 2, (img.height - H) // 2; img = img.crop((x0, y0, x0 + W, y0 + H))
dr = ImageDraw.Draw(img); font_p = ROOT / "studio/public/fonts/Tajawal-Bold.ttf"
words = m["thumbnail_text"].split(); lines = []; cur = ""
for w in words:
    t = (cur + " " + w).strip()
    if len(t) > 12 and cur: lines.append(cur); cur = w
    else: cur = t
lines.append(cur)
size = 150
while size > 60:
    f = ImageFont.truetype(str(font_p), size, layout_engine=ImageFont.Layout.RAQM)
    if max(dr.textlength(l, font=f, direction="rtl", language="ar") for l in lines) <= 500 and size * 1.2 * len(lines) <= 600: break
    size -= 6
y = (H - size * 1.2 * len(lines)) / 2
for i, l in enumerate(lines):
    tw = dr.textlength(l, font=f, direction="rtl", language="ar")
    dr.text((W - 40 - tw, y + i * size * 1.2), l, font=f, fill=("#FFD43B" if i == 0 else "white"), stroke_width=max(6, size // 14), stroke_fill="black", direction="rtl", language="ar")
out = ROOT / "output" / stem / f"{stem}-thumbnail.jpg"; q = 92
while True:
    img.save(out, "JPEG", quality=q); 
    if out.stat().st_size < 1_900_000 or q < 60: break
    q -= 8
print(out, out.stat().st_size)
