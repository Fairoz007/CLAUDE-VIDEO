#!/usr/bin/env python3
"""Draft Story Beyond scripts from the plan sheet with a Gemini text model (free tier), in the house format.

  python3 tools/write_script.py --row 3            # one content-sheet row (#)
  python3 tools/write_script.py --all [--limit N]   # every planned long video without a script yet, in date order
  python3 tools/write_script.py --noon              # the stand-alone noon Shorts

Writes scripts/<YYYY-MM-DD>/0N-HHMM-<slug>.md and updates scripts/INDEX.md.
Checks: 10 scenes or so, 1,400-2,000 narration words, 3 Shorts of 95-135 words each with "From: Scene N".
A draft that fails the checks gets one fix-up request; if it still fails it is saved with "DRAFT-CHECK" in the
INDEX status so a human (or Claude) looks at it before production.
"""
import argparse, csv, datetime as dt, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gemini_tts import call  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = ["gemini-3.8-flash", "gemini-2.5-flash", "gemini-flash-latest"]
EXAMPLE = ROOT / "scripts" / "2026-12-24" / "01-1500-kuwait-1990.md"

RULES = """You are the head script writer of the Arabic YouTube history channel "STORY BEYOND - ما وراء الحكاية" for viewers in Oman and the GCC.
The competitor is the channel "Tiny Historian | المؤرخ الصغير" (@zi3v): 9-22 minute Gulf-dialect stories with simple drawings.
Beat it: a sharper hook in the first 10 seconds, a clearer story line (backstory -> turning point -> consequences), better pacing
(every scene ends pulling into the next), the Gulf and Omani angle, and accuracy. Never reuse its wording.

STYLE
- Clear Gulf-friendly Arabic (fusha close to Gulf speech), warm and dramatic like a storyteller in a majlis, not a textbook.
- Narration 1,500-1,900 words in about 20 scenes (each 75-95 words, 30-40 s) = 20 YouTube chapters: scene 1 titled "المقدمة", last scene "الخاتمة", the one before it usually "ما بقي". Short sentences, one idea each. Write numbers as words.
- Structure: strong hook (first 10 s) -> backstory -> turning point -> consequences -> closing line that teases the NEXT story given below.
- Accuracy first: real dates, names, places. Put [CHECK: reason] right after anything uncertain (numbers that vary by source, exact dates).
  Never invent quotes; if you report what someone said, paraphrase and say who reported it, plus [CHECK].
- Sensitive topics (wars, conflicts, ethnic or religious tensions, racism): neutral tone, facts only, present each side's stated view
  as theirs ("تقول ... / ترى ..."), no political opinions, no insults, no graphic violence, respectful to every people and faith.
- Royal families and leaders: respectful wording, no speculation presented as fact.

HOUSE STYLE (older channel videos): title "Arabic | English"; description = Arabic paragraph, the same in English, "⏱️ Chapters" lines "Arabic — English", "📚 Sources" with real links only, hashtags; Shorts titles are stand-alone surprising hooks ending " | <topic> #shorts".

FORMAT: copy the exact Markdown structure of the EXAMPLE (headings, bullet labels, ```narration blocks, ```narration short-A/B/C blocks,
Visuals/Length lines, description with Chapters and Hashtags, Thumbnail, Shorts with **From:** Scene N, Sources). Visual notes in English,
describing maps, cartoon scenes (Gulf characters, soldiers in generic uniforms, diplomats, maps with arrows), and Arabic date cards.
No real leaders' faces. The three Shorts: 95-135 words each, hook in the first 2 seconds, taken from the named scene, ending with a pointer
to the long video. First line of your answer must be: SLUG: <2-4 lowercase english words joined by hyphens>. Then the Markdown."""


def sheet():
    rows = list(csv.reader(open(ROOT / "source" / "Content_sheet.csv", encoding="utf-8")))
    head = rows[0]
    out = {}
    for r in rows[1:]:
        if r and r[0].strip():
            try:
                out[int(float(r[0]))] = dict(zip(head, r))
            except ValueError:
                pass
    return out


def plan_rows():
    rows = list(csv.reader(open(ROOT / "source" / "Upload_plan.csv", encoding="utf-8")))[1:]
    return [r for r in rows if r and r[0]]


def slot_date(r):
    return dt.datetime.strptime(r[0], "%d %b %Y").date()


def hhmm(t):
    return dt.datetime.strptime(t, "%I:%M %p").strftime("%H%M")


def check(md):
    main = re.findall(r"```narration\n(.*?)```", md, re.S)
    words = sum(len(re.sub(r"\[CHECK[^\]]*\]", "", b).split()) for b in main)
    shorts = {k: len(re.sub(r"\[CHECK[^\]]*\]", "", b).split()) for k, b in re.findall(r"```narration short-([A-C])\n(.*?)```", md, re.S)}
    froms = re.findall(r"\*\*From:\*\* Scenes? (\d+)", md)
    problems = []
    if not 1350 <= words <= 2200: problems.append(f"narration has {words} words (need 1,500-1,900)")
    if not 14 <= len(main) <= 24: problems.append(f"{len(main)} scenes (need about 20, each 30-40 s)")
    if sorted(shorts) != ["A", "B", "C"]: problems.append(f"Shorts blocks found: {sorted(shorts)} (need short-A, short-B, short-C)")
    for k, n in shorts.items():
        if not 85 <= n <= 150: problems.append(f"Short {k} has {n} words (need 95-135)")
    if len(froms) < 3: problems.append("each Short needs a '- **From:** Scene N' line")
    for h in ("## 1. Titles", "## 2. Narration script", "## 3. YouTube description", "## 4. Thumbnail", "## 5. Shorts"):
        if h not in md: problems.append(f"missing heading '{h}'")
    return words, problems


def on_channel(text):
    kws = [l.strip().lower() for l in (ROOT / "TOPICS_ON_CHANNEL.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
    return any(k in text.lower() for k in kws)


def ask(prompt):
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.75, "maxOutputTokens": 32000}}
    _, parts = call(MODELS, body, "script")
    return "".join(p.get("text", "") for p in parts).strip()


def write_one(num, prow, nxt, slot_idx):
    S = sheet(); row = S[num]
    date = slot_date(prow); t = prow[2]
    teaser = f"Next story to tease at the end: {nxt}" if nxt else "Tease the channel's next story in general terms."
    brief = (f"WRITE THE SCRIPT FOR THIS VIDEO\nTitle: {row['Story Beyond title']}\nHook idea: {row['Hook (first 3 sec)']}\n"
             f"Outline: {row['Outline']}\nShorts to cut (titles): {row['Shorts to cut (A | B | C)']}\n"
             f"Why it must beat the original: {row['Why it beats the original']}\nRisk: {row['Risk']} - {row['Risk note']}\n"
             f"Date / slot line to use: {prow[1]} {date.day} {date.strftime('%b %Y')}, {t} (Oman)\nContent sheet #: {num}\n{teaser}\n"
             f"Shorts slots: take them from the upload plan; if unsure write the Short letter only.")
    ex = EXAMPLE.read_text(encoding="utf-8")
    style = (ROOT / "reference" / "CHANNEL_STYLE.md").read_text(encoding="utf-8") if (ROOT / "reference" / "CHANNEL_STYLE.md").exists() else ""
    covered = (ROOT / "reference" / "covered_topics.txt").read_text(encoding="utf-8") if (ROOT / "reference" / "covered_topics.txt").exists() else ""
    brief += ("\n\nCHANNEL HOUSE STYLE (follow it):\n" + style + "\nTopics the channel ALREADY covered - do not retell them; "
              "if this video touches one, focus on a clearly different angle:\n" + covered +
              "\nAlso: write the Final title as 'Arabic title | English subtitle'. Write Short titles in the hook pattern "
              "(surprising fact… second hook + emoji | Topic #shorts).")
    text = ask(RULES + "\n\nEXAMPLE (format and quality bar):\n" + ex + "\n\n" + brief)
    m = re.match(r"SLUG:\s*([a-z0-9-]+)\s*\n", text)
    slug = (m.group(1) if m else f"video-{num}")[:40]
    md = text[m.end():] if m else text
    md = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", md.strip())
    words, problems = check(md)
    if problems:
        fix = ask(RULES + "\n\nThe draft below fails these checks: " + "; ".join(problems) +
                  ". Return the COMPLETE corrected script (same first line SLUG: " + slug + "), fixing only what is needed.\n\n" + md)
        fix = re.sub(r"^SLUG:.*\n", "", fix.strip()); fix = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", fix.strip())
        w2, p2 = check(fix)
        if len(p2) <= len(problems):
            md, words, problems = fix, w2, p2
    folder = ROOT / "scripts" / date.isoformat(); folder.mkdir(parents=True, exist_ok=True)
    path = folder / f"{slot_idx:02d}-{hhmm(t)}-{slug}.md"
    path.write_text(md.strip() + "\n", encoding="utf-8")
    return path, words, problems


def index_add(path, date, t, kind, title, status):
    idx = ROOT / "scripts" / "INDEX.md"
    lines = idx.read_text(encoding="utf-8").rstrip("\n").split("\n")
    rel = path.relative_to(ROOT / "scripts").as_posix()
    lines = [l for l in lines if f"]({rel}" not in l or "Short (" in l]
    lines.append(f"| {date} | {t} | **{kind}** | [{path.name}]({rel}) | {title} | {status} |")
    idx.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--new", help="free topic (not in the plan): 'Arabic title | one-line angle'"); ap.add_argument("--date"); ap.add_argument("--slot", type=int, default=1)
    ap.add_argument("--row", type=int); ap.add_argument("--all", action="store_true"); ap.add_argument("--limit", type=int, default=99)
    a = ap.parse_args()
    if a.new:
        title, _, angle = a.new.partition("|"); title, angle = title.strip(), angle.strip()
        if on_channel(title + " " + angle): sys.exit("topic already on the channel (TOPICS_ON_CHANNEL.txt)")
        date = dt.date.fromisoformat(a.date); t = {1: "3:00 PM", 2: "7:30 PM", 3: "10:00 PM"}[a.slot]
        brief = (f"WRITE THE SCRIPT FOR THIS VIDEO\nTitle idea: {title}\nAngle: {angle}\nDate / slot line to use: {date.strftime('%a')} {date.day} {date.strftime('%b %Y')}, {t} (Oman)\n"
                 "Content sheet #: new (trending topic) · Risk: check sensitive-topic rules\nTease the channel's next story in general terms.\nShorts slots: Short letter only.")
        text = ask(RULES + "\n\nEXAMPLE (format and quality bar):\n" + EXAMPLE.read_text(encoding="utf-8") + "\n\n" + brief)
        m = re.match(r"SLUG:\s*([a-z0-9-]+)\s*\n", text); slug = (m.group(1) if m else "new-topic")[:40]
        md = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", (text[m.end():] if m else text).strip())
        words, problems = check(md)
        if problems:
            fix = ask(RULES + "\n\nThe draft fails: " + "; ".join(problems) + ". Return the COMPLETE corrected script (first line SLUG: " + slug + ").\n\n" + md)
            fix = re.sub(r"^SLUG:.*\n", "", fix.strip()); fix = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", fix.strip())
            w2, p2 = check(fix)
            if len(p2) <= len(problems): md, words, problems = fix, w2, p2
        folder = ROOT / "scripts" / date.isoformat(); folder.mkdir(parents=True, exist_ok=True)
        path = folder / f"{a.slot:02d}-{hhmm(t)}-{slug}.md"; path.write_text(md.strip() + "\n", encoding="utf-8")
        index_add(path, date.isoformat(), t, "Long (new)", title, "Draft (Gemini), awaiting review" if not problems else "DRAFT-CHECK: " + "; ".join(problems))
        print(f"{path.relative_to(ROOT)}: {words} words {'OK' if not problems else problems}"); return
    P = [r for r in plan_rows() if r[3].startswith("Long")]
    S = sheet()
    done = 0
    for i, r in enumerate(P):
        num = int(float(r[5]))
        if a.row and num != a.row:
            continue
        date = slot_date(r)
        day = [x for x in P if x[0] == r[0]]
        slot_idx = day.index(r) + 1
        folder = ROOT / "scripts" / date.isoformat()
        ex = ROOT / "output" / "EXCLUDE_DATES"
        if ex.exists() and date.isoformat() in ex.read_text().split():
            continue  # another session owns this date
        if not a.row and folder.exists() and list(folder.glob(f"{slot_idx:02d}-{hhmm(r[2])}-*.md")):
            continue
        if on_channel(r[4]):
            continue  # topic already on the channel
        nxt = P[i + 1][4] if i + 1 < len(P) else None
        path, words, problems = write_one(num, r, nxt, slot_idx)
        status = "Draft (Gemini), awaiting review" if not problems else "DRAFT-CHECK: " + "; ".join(problems)
        index_add(path, date.isoformat(), r[2], f"Long (#{num})", S[num]["Story Beyond title"], status)
        print(f"{path.relative_to(ROOT)}: {words} words {'OK' if not problems else problems}", flush=True)
        done += 1
        if done >= a.limit:
            break


if __name__ == "__main__":
    main()
