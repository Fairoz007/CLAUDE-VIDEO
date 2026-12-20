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
MODELS = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]
EXAMPLE = ROOT / "scripts" / "2026-12-24" / "01-1500-kuwait-1990.md"

RULES = """You are the head script writer of the Arabic YouTube history channel "STORY BEYOND - ما وراء الحكاية" for viewers in Oman and the GCC.
The competitor is the channel "Tiny Historian | المؤرخ الصغير" (@zi3v): 9-22 minute Gulf-dialect stories with simple drawings.
Beat it: a sharper hook in the first 3 seconds, a clearer story line (backstory -> turning point -> consequences), better pacing
(every scene ends pulling into the next), the Gulf and Omani angle, and accuracy. Never reuse its wording.

STYLE
- Clear Gulf-friendly Arabic (fusha close to Gulf speech), warm and dramatic like a storyteller in a majlis, not a textbook.
- Narration 1,500-1,900 words in about 10 scenes (each 110-220 words). Short sentences, one idea each. Write numbers as words.
- Structure: hook in the FIRST 3 SECONDS (the very first sentence is the most surprising fact, number or question of the whole story, never a greeting or background) -> backstory -> turning point -> consequences -> closing line that teases the NEXT story given below.
- Accuracy first: real dates, names, places. Put [CHECK: reason] right after anything uncertain (numbers that vary by source, exact dates).
  Never invent quotes; if you report what someone said, paraphrase and say who reported it, plus [CHECK].
- Sensitive topics (wars, conflicts, ethnic or religious tensions, racism): neutral tone, facts only, present each side's stated view
  as theirs ("تقول ... / ترى ..."), no political opinions, no insults, no graphic violence, respectful to every people and faith.
- Royal families and leaders: respectful wording, no speculation presented as fact.

FORMAT: copy the exact Markdown structure of the EXAMPLE (headings, bullet labels, ```narration blocks, ```narration short-A/B/C blocks,
Visuals/Length lines, description with Chapters and Hashtags, Thumbnail, Shorts with **From:** Scene N, Sources). Visual notes in English,
describing 2D puppet cartoon scenes in painted sets (Gulf characters, soldiers in generic uniforms, ships, forts, maps with arrows), one thing to show per sentence.
STORYTELLING (skills/storybeyond-puppetcast/references/script.md): the first sentence is the hook, under 15 words, spoken by second 3,
stacking a concrete strange fact, a stake and an open loop; no greeting; re-open a question every 60-90 s; the last line answers the first.
No real leaders' faces. The three Shorts: 70-110 words each (30-45 s), hook in the first 2 seconds, taken from the named scene, ending with a pointer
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
    if not 8 <= len(main) <= 13: problems.append(f"{len(main)} scenes (need about 10)")
    if sorted(shorts) != ["A", "B", "C"]: problems.append(f"Shorts blocks found: {sorted(shorts)} (need short-A, short-B, short-C)")
    for k, n in shorts.items():
        if not 85 <= n <= 150: problems.append(f"Short {k} has {n} words (need 95-135)")
    if len(froms) < 3: problems.append("each Short needs a '- **From:** Scene N' line")
    for h in ("## 1. Titles", "## 2. Narration script", "## 3. YouTube description", "## 4. Thumbnail", "## 5. Shorts"):
        if h not in md: problems.append(f"missing heading '{h}'")
    return words, problems


def ask(prompt):
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.75, "maxOutputTokens": 32000}}
    _, parts = call(MODELS, body, "script")
    return "".join(p.get("text", "") for p in parts).strip()


def write_topic(title_line, folder_date, slot_idx, nxt):
    """Free topic (not in the plan sheet), Genius History format: rise / fall / why it still exists."""
    parts = [x.strip() for x in title_line.split("|")]
    ar, en = parts[0], (parts[1] if len(parts) > 1 else "")
    extra = parts[2] if len(parts) > 2 else ""
    row = {"Story Beyond title": f"{ar} | {en}", "Hook (first 3 sec)": "(write a strong hook)",
           "Outline": extra or "Tell the story of this empire/country/city: origins, why it rose, its golden age, the turning point, why it fell (or why it still exists), what remains today. Gulf/Arab angle where it fits.",
           "Shorts to cut (A | B | C)": "three hook-style Shorts from the strongest scenes",
           "Why it beats the original": "Arabic, Gulf-friendly, original, accurate, sharper hook and pacing", "Risk": "Low",
           "Risk note": "Neutral and respectful to every people and faith."}
    hours = ["1500", "1930", "2200"]
    prow = [dt.date.fromisoformat(folder_date).strftime("%d %b %Y"), dt.date.fromisoformat(folder_date).strftime("%a"),
            ["3:00 PM", "7:30 PM", "10:00 PM"][(slot_idx - 1) % 3]]
    return write_one(None, prow, nxt, slot_idx, row=row)


def write_one(num, prow, nxt, slot_idx, row=None):
    S = sheet(); row = row or S[num]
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
              "(surprising fact… second hook + emoji | Topic #shorts), never with part numbers. Make the Final title "
              "curiosity-driven (a surprising contrast or open question, under 60 Arabic characters before the |, no clickbait lies) and the "
              "thumbnail text 2-4 bold Arabic words that make people ask why.")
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
    ap.add_argument("--row", type=int); ap.add_argument("--all", action="store_true"); ap.add_argument("--limit", type=int, default=99)
    ap.add_argument("--topics", action="store_true", help="draft reference/next_topics.txt first (dated 2026-12-19..23 so they render before the plan)")
    a = ap.parse_args()
    if a.topics:
        lines = [l.strip() for l in (ROOT / "reference/next_topics.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
        claims_p = ROOT / "CLAIMS.md"
        claims = claims_p.read_text(encoding="utf-8") if claims_p.exists() else "# Claimed topics (in progress)\n\nAdd a line before drafting a topic; every worker checks this and PROGRESS.md first.\n\n"
        done = 0
        for k, line in enumerate(lines):
            ar = line.split("|")[0].strip()
            key = re.sub(r"[^\w]", "", ar)[:20]
            idx = (ROOT / "scripts" / "INDEX.md").read_text(encoding="utf-8")
            if ar in idx:
                continue  # already drafted
            others = "\n".join(l for l in claims.split("\n") if "story-beyond-1" not in l)
            if key in re.sub(r"[^\w\n]", "", others):
                continue  # claimed by another worker
            day = dt.date(2026, 12, 19) + dt.timedelta(days=k // 3)
            slot = k % 3 + 1
            nxt = lines[k + 1] if k + 1 < len(lines) else None
            if ar not in claims:
                claims += f"- {ar} — claimed by session story-beyond-1 ({day})\n"
            claims_p.write_text(claims, encoding="utf-8")
            try:
                path, words, problems = write_topic(line, day.isoformat(), slot, nxt)
            except BaseException:
                claims_p.write_text(claims.replace(f"- {ar} — claimed by session story-beyond-1 ({day})\n", ""), encoding="utf-8")
                raise  # e.g. quota used up: release the claim and retry later
            status = "Draft (Gemini, topic list), awaiting review" if not problems else "DRAFT-CHECK: " + "; ".join(problems)
            index_add(path, day.isoformat(), ["3:00 PM", "7:30 PM", "10:00 PM"][slot - 1], "Long (topic list)", line, status)
            print(f"{path.relative_to(ROOT)}: {words} words {'OK' if not problems else problems}", flush=True)
            done += 1
            if done >= a.limit:
                return
        return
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
