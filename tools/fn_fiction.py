#!/usr/bin/env python3
"""Write one ORIGINAL FICTIONAL Omani tale in the house Markdown format (so voice/plan/subs/Shorts/metadata work unchanged).
Used by tools/fn_draft.py for queue lines "Arabic title | English subtitle | premise".  1 Gemini text request (+1 fix-up if needed)."""
import datetime as dt, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import write_script as ws  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent

RULES = """You are the head writer of the Arabic YouTube storytelling channel "STORY BEYOND - ما وراء الحكاية" (viewers in Oman and the GCC).
This series is "قصص من الخيال": FICTIONAL family dramas about marital infidelity (a husband who cheats on his wife, or a wife who
cheats on her husband), told by a calm narrator like a story in a majlis. Every story and character is invented.

STORY
- Invented characters only (ordinary Gulf families: a couple, their children, parents, siblings, friends, colleagues). Never real people,
  never celebrities, rulers or real families; no real company, tribe or family names.
- Emotional drama: love, trust, small signs, growing suspicion, searching for the truth, confrontation, consequences
  (divorce, regret, broken trust, children caught in the middle, families stepping in, rebuilding a life). Sometimes the suspicion is
  wrong and the twist reveals why; sometimes the betrayal is real and its consequences are shown. Never glorify cheating.
- YouTube-safe and family-acceptable: NO explicit or sexual scenes or descriptions, no intimacy beyond "they met secretly", no nudity,
  no violence, no insults to any faith, tribe or nationality, no religious rulings. Dignity for the betrayed spouse.
- The first scene says plainly that the story is fictional (e.g. "هذه القصة من نسج الخيال، وأي تشابه مع أشخاص حقيقيين هو محض صدفة"),
  and the last scene repeats it in one short line.
- Modern Gulf setting (a city like Muscat or another Gulf city, apartments, villas, offices, cafés, malls, the family majlis, phones and
  messages). Daily details make it real: kahwa, dates, family lunch on Friday, school runs, weddings.
- Structure in about 10 scenes: a hook in the first 10 seconds (a striking moment from later in the story) -> the couple and their life ->
  the first sign -> more signs and suspicion -> searching for proof -> the discovery -> the confrontation -> consequences -> what happened
  after -> a gentle closing reflection (a lesson about trust, honesty or dignity, said lightly) that teases the next story given below.
- Each scene ends pulling into the next. Short lines of dialogue woven into the narration are welcome.
- Clear Gulf-friendly Arabic (fusha close to Gulf speech). Short sentences. Numbers as words. Narration 1,500-1,900 words, scenes 110-220 words.

FORMAT: copy the exact Markdown structure of the EXAMPLE (headings "## 1. Titles", "## 2. Narration script", "## 3. YouTube description",
"## 4. Thumbnail", "## 5. Shorts", ```narration blocks, ```narration short-A/B/C blocks, Visuals/Length lines, description with
Chapters and Hashtags, Thumbnail, Shorts with **From:** Scene N). The YouTube description starts with "قصة خيالية من نسج الخيال." In
"Sources" write "Original fiction by Story Beyond." Visual notes in English: modern Gulf homes, rooms, offices, cafés, city streets at
night, phones glowing, cartoon Gulf characters with clear emotions (worried, sad, stern, surprised), Arabic title cards. No maps unless a
city is named. The three Shorts: 95-135 words each, a hook in the first 2 seconds, taken from the named scene, saying it is a fictional
story and pointing to the full video. Final title as 'Arabic title | English subtitle'.
First line of your answer must be: SLUG: <2-4 lowercase english words joined by hyphens>. Then the Markdown."""


def write_fiction(line, folder_date, slot, nxt):
    ar, en, premise = ([x.strip() for x in line.split("|")] + ["", ""])[:3]
    day = dt.date.fromisoformat(folder_date); t = ["3:00 PM", "7:30 PM", "10:00 PM"][(slot - 1) % 3]
    brief = (f"WRITE THIS STORY\nTitle: {ar} | {en}\nPremise and setting: {premise}\n"
             f"Date / slot line to use: {day.strftime('%a')} {day.day} {day.strftime('%b %Y')}, {t} (Oman)\nContent sheet #: fiction\n"
             + (f"Next tale to tease at the end: {nxt}\n" if nxt else ""))
    text = ws.ask(RULES + "\n\nEXAMPLE (format only; the example is history, yours is a fictional drama):\n" + ws.EXAMPLE.read_text(encoding="utf-8") + "\n\n" + brief)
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
