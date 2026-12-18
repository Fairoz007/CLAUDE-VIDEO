#!/usr/bin/env python3
"""Instagram Reels (owner's request 2026-12-18): one COMPLETE fictional cheating-drama mini-story per Reel, 70-90 s, vertical.
Takes the next unused premise from reference/fn_queue.txt (or reference/ig_queue.txt if present) and writes reels/NN-<slug>.md
in a format the voice/plan/sound/subtitle tools read (```narration blocks with Visuals notes).   1 Gemini text request.
  python3 tools/ig_write.py      -> prints the new file's path (nothing when the queue is used up)"""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import write_script as ws  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "reels"

RULES = """You write Instagram Reels in Arabic for the storytelling account "STORY BEYOND - ما وراء الحكاية" (viewers in the Gulf).
Series: "قصص خيانة من الخيال" - FICTIONAL marital-infidelity dramas (a husband or a wife who cheats; suspicion, discovery, consequences;
sometimes the suspicion is wrong and a twist explains it). Every character and event is invented.

ONE REEL = ONE COMPLETE MINI-STORY, about 80 seconds of narration, 140-170 Arabic words in total, in exactly 3 scenes:
 Scene 1 (35-45 words): the hook in the FIRST sentence (a striking moment or question, max 12 words) then who they are. Then one short
   line: "قصة من نسج الخيال".
 Scene 2 (60-70 words): the signs, the suspicion, the search, the discovery - fast, concrete details (a message, a perfume, a receipt, a lie).
 Scene 3 (40-50 words): the confrontation and the consequence or the twist, ending on one strong closing line (a lesson about trust or
   dignity, said lightly), then "تابعونا لقصة الغد".
- Clear Gulf-friendly Arabic, short sentences, a little dialogue, numbers as words, emotional but calm.
- YouTube/Instagram-safe: NO explicit or sexual content, no intimacy beyond "they met secretly", no violence, no self-harm, no insults to any
  faith, tribe or nationality, no religious rulings, no real people, places only as generic Gulf cities. Never glorify cheating.

FORMAT (exactly):
SLUG: <2-4 lowercase english words joined by hyphens>
# <Arabic title> | <English title>
- **Content sheet #:** fiction · Instagram Reel
## 2. Narration script
### Scene 1: Hook
```narration
...
```
- **Visuals:** <English: modern Gulf home/office/cafe/street at night, cartoon characters, emotions, a phone glowing...>
### Scene 2: Discovery
```narration
...
```
- **Visuals:** ...
### Scene 3: Consequence
```narration
...
```
- **Visuals:** ...
## Instagram caption
<2-4 short Arabic lines that hook without spoiling the end, then "قصة خيالية من نسج الخيال", then a question to the audience,
then 12-18 hashtags mixing Arabic and English (never "قصص واقعية": it is fiction), e.g. #قصة #قصص_خيالية #خيانة #دراما
#الخليج #عمان #السعودية #الكويت #الامارات #reels #storytime #arabic #drama>"""


def queue():
    q = ROOT / "reference" / ("ig_queue.txt" if (ROOT / "reference/ig_queue.txt").exists() else "fn_queue.txt")
    return [l.strip() for l in q.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#") and l.count("|") >= 2]


def main():
    OUT.mkdir(exist_ok=True)
    used = {re.sub(r"\W", "", l.split("|")[0]) for l in (OUT / "USED.txt").read_text(encoding="utf-8").splitlines()} if (OUT / "USED.txt").exists() else set()
    for line in queue():
        ar, en, premise = [x.strip() for x in line.split("|")[:3]]
        if re.sub(r"\W", "", ar) in used: continue
        text = ws.ask(RULES + f"\n\nWRITE THIS REEL\nTitle: {ar} | {en}\nPremise: {premise}\n")
        m = re.match(r"\s*SLUG:\s*([a-z0-9-]+)\s*\n", text)
        slug = (m.group(1) if m else re.sub(r"[^a-z0-9]+", "-", en.lower()).strip("-"))[:40]
        md = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", (text[m.end():] if m else text).strip())
        first = re.search(r"```narration\n(.*?)```", md, re.S)  # scene 1 must say plainly that the story is fiction
        if first and "قصة من نسج الخيال" not in first.group(1).replace("هذه القصة", "قصة"):
            md = md[:first.end(1)].rstrip("\n") + "\nهذه قصة من نسج الخيال.\n" + md[first.end(1):]
        n = len(list(OUT.glob("[0-9][0-9][0-9]-*.md"))) + 1
        path = OUT / f"{n:03d}-{slug}.md"; path.write_text(md.strip() + "\n", encoding="utf-8")
        with (OUT / "USED.txt").open("a", encoding="utf-8") as f: f.write(line + "\n")
        words = sum(len(re.sub(r"\[CHECK[^\]]*\]", "", b).split()) for b in re.findall(r"```narration\n(.*?)```", md, re.S))
        print(path.relative_to(ROOT)); print(f"{words} words", file=sys.stderr)
        return


if __name__ == "__main__":
    main()
