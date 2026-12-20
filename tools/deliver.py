#!/usr/bin/env python3
"""Upload one finished video into Drive "Story Beyond/Pending upload", in the layout already used there:
  Long videos/NN Name - long.mp4
  Short videos/NN Name - short X.mp4  (+ "NN Name - short X - title and description.txt")
  Subtitles/NN Name.srt
  Thumbnail/Thumbnail images/NN Name.jpg
  Thumbnail/Descriptions/NN Name - description and metadata.md
  Thumbnail/Thumbnail prompts/NN Name - thumbnail prompt.txt
NN = the next free number in Long videos (checked at upload time).
  python3 tools/deliver.py scripts/<date>/<stem>.md "English Name"
"""
import json, os, pathlib, re, subprocess, sys, urllib.parse
import requests

ROOT = pathlib.Path(__file__).resolve().parent.parent
F = {"long": "11dpbKoiJrMoweWdq2cW09T6SH4Vt09B5", "short": "1qCVwgNs7aTQIx4rwoxAyoIYOQEPqdGLL",
     "subs": "12368xmV8IBdX5MENMYWfSMSLLF8kdvGN", "thumb": "1ZC9daleqD0LyShMdZ0s0rHlssBqlUMpC",
     "desc": "1_aj0Nl_s_UJObp-YrRzXUREngOO7RyVL", "prompt": "1YdxKpwDrvSPBYH2cAJrBARG5fe3-JzYY"}


def token():
    return subprocess.check_output(["python3", str(ROOT / "tools/drive_auth.py"), "token"], text=True).strip()


def next_number(tok):
    nums = []
    for folder in (F["long"], F["short"], F["subs"]):  # other makers sometimes deliver Shorts/subs before the long file
        q = urllib.parse.quote(f"'{folder}' in parents and trashed = false")
        r = requests.get(f"https://www.googleapis.com/drive/v3/files?q={q}&fields=files(name)&pageSize=1000",
                         headers={"Authorization": f"Bearer {tok}"}).json()
        nums += [int(m.group(1)) for f in r.get("files", []) if (m := re.match(r"(\d+)\s", f["name"]))]
    return max(nums, default=0) + 1


def upload(path, folder, name):
    out = subprocess.check_output([str(ROOT / "tools/drive_upload.sh"), str(path), name],
                                  env={**__import__("os").environ, "DRIVE_FOLDER": folder}, text=True)
    j = json.loads(out); print(f"  {j['name']}  {j.get('size', '')}")


def main():
    script, name = pathlib.Path(sys.argv[1]), sys.argv[2]
    stem = script.stem; o = ROOT / "output" / stem
    subprocess.run(["python3", str(ROOT / "tools/thumbnail.py"), stem], check=True, stdout=subprocess.DEVNULL)
    meta = json.loads((o / f"{stem}.metadata.json").read_text(encoding="utf-8"))
    n = int(os.environ["NUM"]) if os.environ.get("NUM") else next_number(token()); base = f"{n:02d} {name}"
    tmp = o / "_deliver"; tmp.mkdir(exist_ok=True)
    (tmp / "prompt.txt").write_text(meta.get("thumbnail_prompt", "") + "\n\nText: " + meta.get("thumbnail_text", "") + "\n", encoding="utf-8")
    if not os.environ.get("SKIP_LONG"): upload(o / f"{stem}.mp4", F["long"], f"{base} - long.mp4")
    for k in "ABC":
        mp4 = o / "shorts" / f"{stem}-short-{k}.mp4"
        if not mp4.exists(): continue
        upload(mp4, F["short"], f"{base} - short {k}.mp4")
        upload(o / "shorts" / f"{stem}-short-{k}.txt", F["short"], f"{base} - short {k} - title and description.txt")
    upload(o / f"{stem}.srt", F["subs"], f"{base}.srt")
    upload(o / f"{stem}-thumbnail.jpg", F["thumb"], f"{base}.jpg")
    upload(o / f"{stem}.metadata.md", F["desc"], f"{base} - description and metadata.md")
    upload(tmp / "prompt.txt", F["prompt"], f"{base} - thumbnail prompt.txt")
    print(f"delivered as {base}")


if __name__ == "__main__":
    main()
