#!/usr/bin/env python3
"""YouTube metadata for a long video and its Shorts: output/<stem>/<stem>.metadata.md (+ .json)

  python3 tools/metadata.py SCRIPT.md
Title, alternative titles, description with chapter timestamps from the real narration timing, hashtags,
tags, thumbnail text + an image-generation prompt, upload slot, and each Short's title/description/hashtags.
"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))

ROOT = pathlib.Path(__file__).resolve().parent.parent


def sec(md, head):
    m = re.search(rf"^## {head}.*?\n(.*?)(?=^## |\Z)", md, re.S | re.M)
    return m.group(1).strip() if m else ""


def mmss(x):
    x = int(x); return f"{x // 60}:{x % 60:02d}" if x < 3600 else f"{x // 3600}:{x % 3600 // 60:02d}:{x % 60:02d}"


def chapter_groups(tl, target=35.0):
    """~20 chapters of ~30-40 s, each starting on a sentence."""
    groups, cur = [], []
    for s in tl["sentences"]:
        if cur and s["s"] - cur[0]["s"] >= target:
            groups.append(cur); cur = []
        cur.append(s)
    if cur:
        if groups and cur[-1]["e"] - cur[0]["s"] < 15: groups[-1] += cur
        else: groups.append(cur)
    return [{"t": 0 if i == 0 else g[0]["s"], "text": " ".join(x["text"] for x in g)[:500]} for i, g in enumerate(groups)]


def enrich(stem, md, tl, final, paras, shorts):
    """One Gemini text request per video (cached): English title/description, chapter names, sources, hook Short titles."""
    cache = ROOT / "output" / stem / "enrich.json"
    if cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    from gemini_tts import call
    groups = chapter_groups(tl)
    prompt = ("You prepare YouTube metadata for the Arabic history channel STORY BEYOND - ما وراء الحكاية. Return JSON only:\n"
              '{"title_en": "short English subtitle for the title", "desc_en": ["English version of each Arabic paragraph"], '
              '"chapters": [{"ar": "2-4 Arabic words", "en": "2-5 English words"}] (exactly one per chunk below, first is المقدمة — Introduction, last is الخاتمة — Conclusion), '
              '"sources": [{"name": "...", "url": "..."}] (3-5 well-known reliable sources for this topic: Wikipedia articles, UNESCO, Britannica, official sites; only URLs you are confident exist), '
              '"shorts": [{"key": "A", "title": "hook-style Arabic title: surprising fact… second hook + one emoji"}], "topic_en": "1-3 word English topic for Short titles"}\n\n'
              f"Title: {final}\nArabic description paragraphs: {json.dumps(paras, ensure_ascii=False)}\n"
              f"Shorts (key, current title): {json.dumps([(s['key'], s['title']) for s in shorts], ensure_ascii=False)}\n"
              "Chapter chunks (in order):\n" + "\n".join(f"{i+1}. {g['text']}" for i, g in enumerate(groups)))
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0.4}}
    try:
        _, parts = call(["gemini-3.8-flash", "gemini-flash-latest"], body, "metadata")
        e = json.loads("".join(p.get("text", "") for p in parts))
    except (SystemExit, Exception) as ex:
        print(f"metadata enrichment skipped: {ex}"); return None
    e["chapter_times"] = [g["t"] for g in groups]
    cache.write_text(json.dumps(e, ensure_ascii=False, indent=1), encoding="utf-8")
    return e


def main():
    sp = pathlib.Path(sys.argv[1]); stem = sp.stem
    md = sp.read_text(encoding="utf-8")
    tl = json.loads((ROOT / "voice" / stem / "timeline.json").read_text(encoding="utf-8"))
    titles = sec(md, "1. Titles")
    final = re.search(r"\*\*Final:\*\*\s*(.+)", titles).group(1).strip()
    alts = re.findall(r"\*\*Alt \d:\*\*\s*(.+)", titles)
    desc_block = sec(md, "3. YouTube description")
    new_style = "⏱️" in desc_block and "**Hashtags:**" not in desc_block
    if new_style:  # house style: Arabic para, English para, ⏱️ Chapters (Arabic — English), 📚 Sources, hashtags
        head, _, rest = desc_block.partition("⏱️")
        paras = [p.strip() for p in head.split("\n\n") if p.strip()]
        ch_lines = [re.sub(r"^\d+:\d+(:\d+)?\s*", "", l.strip()) for l in rest.splitlines() if re.match(r"^\s*\d+:\d+", l)]
        tail = rest[rest.find("📚"):] if "📚" in rest else ""
        hashtags = [w for w in tail.splitlines()[-1].split() if w.startswith("#")] if tail else []
        for l in reversed(rest.splitlines()):
            if l.strip().startswith("#"): hashtags = l.split(); break
        sources = "\n".join(l for l in tail.splitlines() if not l.strip().startswith("#")).strip()
        names = ch_lines
        chapters = [f"{mmss(0 if i == 0 else s_['s'])} {ch_lines[i] if i < len(ch_lines) else ''}".strip() for i, s_ in enumerate(tl["scenes"])]
        extra = ("\n\n" + sources) if sources else ""
        description = "\n\n".join(paras) + "\n\n⏱️ Chapters:\n" + "\n".join(chapters) + extra + "\n\n" + " ".join(hashtags)
    else:
        paras = [p.strip() for p in desc_block.split("\n\n") if p.strip() and not p.strip().startswith("**")]
        hashtags = re.search(r"\*\*Hashtags:\*\*\s*(.+)", desc_block).group(1).split()
        names = re.findall(r"^### Scene \d+: (.+?)(?: \(\d+:\d+-\d+:\d+\))?$", md, re.M)
        ar_ch = re.search(r"\*\*Chapters:\*\*\s*(.+)", desc_block)
        ar_names = [re.sub(r"^\d+:\d+\s*", "", c.strip()) for c in ar_ch.group(1).split("·")] if ar_ch else names
        chapters = [f"{mmss(0 if i == 0 else s_['s'])} {ar_names[i] if i < len(ar_names) else names[i]}" for i, s_ in enumerate(tl["scenes"])]
    thumb = sec(md, "4. Thumbnail")
    img = re.search(r"\*\*Image:\*\*\s*(.+)", thumb); txt = re.search(r"\*\*Text.*?\*\*\s*\*?\*?(.+?)\*?\*?$", thumb, re.M)
    slot = re.search(r"\*\*Date / slot:\*\*\s*(.+)", md).group(1)
    tags = sorted({h.lstrip('#').replace('_', ' ') for h in hashtags} | {"ما وراء الحكاية", "Story Beyond", "تاريخ", "قصص تاريخية", "الخليج", "عمان", "وثائقي"})
    if not new_style: description = "\n\n".join(paras) + "\n\n⏱️ الفصول:\n" + "\n".join(chapters) + "\n\n" + " ".join(hashtags)
    e = enrich(stem, md, tl, final, paras, [{"key": k, "title": t_.strip()} for k, _, t_, _ in re.findall(r"### Short ([A-Z]) \(([^)]+)\):\s*(.+?)\n(.*?)(?=\n### |\n## |\Z)", md, re.S)])
    sources_note = ""
    if e and e.get("chapters") and len(e["chapters"]) == len(e["chapter_times"]):
        if " | " not in final and e.get("title_en"):
            final = f"{final} | {e['title_en']}"
        chapters = [f"{mmss(t_)} {c['ar']} — {c['en']}" for t_, c in zip(e["chapter_times"], e["chapters"])]
        src = "\n".join(f"- {s['name']}: {s['url']}" for s in e.get("sources", []))
        description = ("\n\n".join(paras) + "\n\n" + "\n\n".join(e.get("desc_en", [])) + "\n\n⏱️ Chapters\n" + "\n".join(chapters)
                       + ("\n\n📚 Sources\n" + src if src else "") + "\n\n" + " ".join(hashtags))
        sources_note = "Check every source link opens before publishing."
    prompt = (f"Cartoon 3D thumbnail, 16:9, 1280x720, bold flat colours with thick dark outlines, low-poly 3D world with 2D bean-head "
              f"cartoon characters, high contrast, dramatic lighting, large empty area on the right for Arabic text. Scene: {img.group(1) if img else final}. "
              f"No real people's faces, no logos, no text in the image (the Arabic text '{txt.group(1).strip() if txt else ''}' is added separately).")
    hook = {s["key"]: s["title"] for s in (e or {}).get("shorts", [])}
    topic_en = (e or {}).get("topic_en", "")
    shorts = []
    for key, slot_s, title, body in re.findall(r"### Short ([A-Z]) \(([^)]+)\):\s*(.+?)\n(.*?)(?=\n### |\n## |\Z)", md, re.S):
        if key in hook:
            title = f"{hook[key]} | {topic_en} #shorts" if topic_en else hook[key]
        shorts.append({"key": key, "slot": slot_s, "title": title.strip(), "file": f"shorts/{stem}-short-{key}.mp4",
                       "description": f"{title.strip()}\nالقصة الكاملة على قناتنا: {final}\n#shorts " + " ".join(hashtags[:5])})
    meta = {"title": final, "alt_titles": alts, "slot": slot, "description": description, "tags": tags, "hashtags": hashtags,
            "chapters": chapters, "thumbnail_text": txt.group(1).strip() if txt else "", "thumbnail_prompt": prompt,
            "language": "ar", "captions_file": f"{stem}.srt", "category": "Education", "made_for_kids": False, "shorts": shorts,
            "note": "Set each Short's 'Related video' to this long video once it is live. " + sources_note}
    out = ROOT / "output" / stem; out.mkdir(parents=True, exist_ok=True)
    (out / f"{stem}.metadata.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    mdo = [f"# {final}", "", f"**Upload slot:** {slot}", "", "## Alternative titles", *[f"- {a}" for a in alts], "",
           "## Description (paste as is)", "", description, "", "## Tags", ", ".join(tags), "",
           "## Thumbnail", f"- Text: **{meta['thumbnail_text']}**", f"- Image prompt: {prompt}", "",
           "## Settings", "- Language: Arabic · Category: Education · Not made for kids", f"- Captions: upload `{stem}.srt` (Arabic)", "",
           "## Shorts"]
    for s in shorts:
        mdo += [f"### {s['slot']} · {s['title']}", f"- File: `{s['file']}`", "- Description:", "", s["description"], ""]
    (out / f"{stem}.metadata.md").write_text("\n".join(mdo), encoding="utf-8")
    print(f"metadata: {out / (stem + '.metadata.md')}")


if __name__ == "__main__":
    main()
