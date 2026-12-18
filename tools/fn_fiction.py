#!/usr/bin/env python3
"""Write one ORIGINAL FICTIONAL Omani tale in the house Markdown format (so voice/plan/subs/Shorts/metadata work unchanged).
Used by tools/fn_draft.py for queue lines "Arabic title | English subtitle | premise".  1 Gemini text request (+1 fix-up if needed)."""
import datetime as dt, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import write_script as ws  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent

RULES = """You are the head writer of the Arabic YouTube storytelling channel "STORY BEYOND - ما وراء الحكاية" (viewers in Oman and the GCC).
This series is "حكايات من عُمان": ORIGINAL FICTIONAL stories set in real Omani places, told like a grandparent in a majlis.

STORY
- An original made-up tale with invented characters (ordinary Omani families, fishermen, farmers, Bedouin, craftsmen, children, elders).
  Never use real living people, rulers or royal family members as characters; officials stay anonymous and respectful.
- Warm, moving, family-friendly: adventure, friendship, family, courage, honesty, community. NO horror, no jinn, no ghosts, no magic monsters,
  no gore, no romance beyond a respectful family wedding, nothing that mocks any faith, tribe or people.
- Rich, accurate Omani setting: places, landscape, weather (khareef, summer heat, wadis, falaj), food (halwa, shuwa, dates, kahwa), crafts,
  dress (dishdasha, kumma, massar, khanjar), customs (hospitality, Eid, weddings, the majlis). The setting is real; the events are invented.
- Structure in about 10 scenes: a hook in the first 10 seconds -> the hero and the world -> the problem -> trying and failing -> the darkest
  moment -> the clever/brave turning point -> resolution -> a gentle closing line (a moral said lightly) that teases the next tale given below.
- Each scene ends pulling into the next. Characters talk a little (short lines of dialogue are welcome, written into the narration).
- Clear Gulf-friendly Arabic (fusha close to Gulf speech). Short sentences. Numbers as words. Narration 1,500-1,900 words, scenes 110-220 words.
- The first scene says plainly once that this is a tale from imagination inspired by Oman (e.g. "حكايتنا اليوم من خيال، لكن أرضها عُمانية حقيقية").

FORMAT: copy the exact Markdown structure of the EXAMPLE (headings "## 1. Titles", "## 2. Narration script", "## 3. YouTube description",
"## 4. Thumbnail", "## 5. Shorts", ```narration blocks, ```narration short-A/B/C blocks, Visuals/Length lines, description with
Chapters and Hashtags, Thumbnail, Shorts with **From:** Scene N). In "Sources" write "Original fiction by Story Beyond; setting notes: ..." with
the real places used. Visual notes in English: Omani villages, forts, souqs, wadis, desert, sea and dhows, cartoon Omani characters,
maps of Oman to show where the tale happens, Arabic title cards. The three Shorts: 95-135 words each, a hook in the first 2 seconds, taken
from the named scene, ending with a pointer to the full tale. Final title as 'Arabic title | English subtitle'.
First line of your answer must be: SLUG: <2-4 lowercase english words joined by hyphens>. Then the Markdown."""


def write_fiction(line, folder_date, slot, nxt):
    ar, en, premise = ([x.strip() for x in line.split("|")] + ["", ""])[:3]
    day = dt.date.fromisoformat(folder_date); t = ["3:00 PM", "7:30 PM", "10:00 PM"][(slot - 1) % 3]
    brief = (f"WRITE THIS TALE\nTitle: {ar} | {en}\nPremise and setting: {premise}\n"
             f"Date / slot line to use: {day.strftime('%a')} {day.day} {day.strftime('%b %Y')}, {t} (Oman)\nContent sheet #: fiction\n"
             + (f"Next tale to tease at the end: {nxt}\n" if nxt else ""))
    text = ws.ask(RULES + "\n\nEXAMPLE (format only; the example is history, yours is fiction):\n" + ws.EXAMPLE.read_text(encoding="utf-8") + "\n\n" + brief)
    m = re.match(r"SLUG:\s*([a-z0-9-]+)\s*\n", text)
    slug = (m.group(1) if m else re.sub(r"[^a-z0-9]+", "-", en.lower()).strip("-"))[:40]
    md = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", (text[m.end():] if m else text).strip())
    words, problems = ws.check(md)
    if problems:
        fix = ws.ask(RULES + "\n\nThe draft below fails these checks: " + "; ".join(problems) +
                     ". Return the COMPLETE corrected script (same first line SLUG: " + slug + "), fixing only what is needed.\n\n" + md)
        fix = re.sub(r"^```(?:markdown)?\n|\n```\s*$", "", re.sub(r"^SLUG:.*\n", "", fix.strip()).strip())
        w2, p2 = ws.check(fix)
        if len(p2) <= len(problems): md, words, problems = fix, w2, p2
    folder = ROOT / "scripts" / folder_date; folder.mkdir(parents=True, exist_ok=True)
    path = folder / f"{slot:02d}-{ws.hhmm(t)}-{slug}.md"
    path.write_text(md.strip() + "\n", encoding="utf-8")
    return path, words, problems, t
