#!/usr/bin/env python3
"""English subtitles: translate the narration timeline once (one Gemini text request, the shared key).
  python3 tools/translate_en.py scripts/<date>/<stem>.md  -> voice/<stem>/timeline_en.json (same timing, English text)"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gemini_tts import call  # noqa: E402
ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash", "gemini-3-flash-preview", "gemini-3.5-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]
stem = pathlib.Path(sys.argv[1]).stem
src = ROOT / "voice" / stem / "timeline.json"; dst = ROOT / "voice" / stem / "timeline_en.json"
tl = json.loads(src.read_text(encoding="utf-8")); sents = [s["text"] for s in tl["sentences"]]
if dst.exists():  # keep the English text, take the (possibly re-recorded) voice timing
    old = json.loads(dst.read_text(encoding="utf-8"))
    if len(old["sentences"]) == len(sents):
        out = dict(tl); out["sentences"] = [{**s, "text": o["text"]} for s, o in zip(tl["sentences"], old["sentences"])]
        dst.write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8"); print("re-timed", dst); sys.exit(0)
def tr(batch):
    prompt = ("Translate each Arabic narration line of a documentary/story into natural, concise English subtitles. "
              "Keep names, dates and numbers accurate (write numbers as digits). One English line per input line, same order, "
              f"EXACTLY {len(batch)} lines. Answer with a JSON array of strings only.\n\n" + json.dumps(batch, ensure_ascii=False))
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.2, "responseMimeType": "application/json"}}
    for _ in range(3):
        _, parts = call(MODELS, body, "translate")
        txt = "".join(p.get("text", "") for p in parts)
        try: en = json.loads(re.sub(r"^```(json)?|```$", "", txt.strip()))
        except ValueError: continue
        if len(en) == len(batch): return [str(e) for e in en]
    if len(batch) > 1:  # split and try the halves
        h = len(batch) // 2; return tr(batch[:h]) + tr(batch[h:])
    sys.exit(f"translate: could not translate line {batch[0][:40]}")


en = []
for i in range(0, len(sents), 64): en += tr(sents[i:i + 64])
out = dict(tl); out["sentences"] = [{**s, "text": e.strip()} for s, e in zip(tl["sentences"], en)]
dst.write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8"); print("English timeline:", dst, len(en), "lines")
