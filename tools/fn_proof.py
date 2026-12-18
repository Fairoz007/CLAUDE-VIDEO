#!/usr/bin/env python3
"""Proofread a drafted script before the voice is made (1 Gemini text request):
fix Arabic spelling/grammar slips in every narration block, resolve every [CHECK: ...] mark (keep the fact if it is
well established, otherwise soften it: "نحو", "تقول بعض المصادر"), never add quotes, keep length and structure.
  python3 tools/fn_proof.py scripts/<date>/<stem>.md      (writes the file in place, keeps <stem>.md.orig in output/)
"""
import pathlib, re, shutil, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gemini_tts import call  # noqa: E402
from write_script import MODELS, check  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
PROMPT = """You are the senior Arabic copy editor and fact checker of a history channel. Below are the narration blocks of one video,
each between <<<N and N>>>. For EVERY block return the corrected Arabic text between the same markers, nothing else.
- Fix spelling mistakes, typos, wrong or invented words, broken grammar, and awkward phrases (Modern Standard Arabic, Gulf-friendly, warm storyteller tone).
- Resolve every [CHECK: ...] mark and remove the mark: if the fact is well established keep it; if it is uncertain or disputed,
  soften it ("نحو", "في حدود", "تقول بعض المصادر", "يُروى") or drop the detail. Never leave a [CHECK].
- Never put words in a real person's mouth as a direct quote; paraphrase and name who reported it.
- Keep each block about the same length (within 10%), same sentences order, numbers written as words. No headings, no notes."""


def main():
    p = pathlib.Path(sys.argv[1]); md = p.read_text(encoding="utf-8")
    blocks = list(re.finditer(r"```narration( short-[A-C])?\n(.*?)```", md, re.S))
    body = "\n\n".join(f"<<<{i}\n{b.group(2).strip()}\n{i}>>>" for i, b in enumerate(blocks))
    _, parts = call(MODELS, {"contents": [{"parts": [{"text": PROMPT + "\n\n" + body}]}],
                             "generationConfig": {"temperature": 0.2, "maxOutputTokens": 32000}}, "proof")
    ans = "".join(x.get("text", "") for x in parts)
    fixed = {int(m.group(1)): m.group(2).strip() for m in re.finditer(r"<<<(\d+)\n(.*?)\n\1>>>", ans, re.S)}
    out, pos, n = [], 0, 0
    for i, b in enumerate(blocks):
        new = fixed.get(i)
        old = b.group(2).strip()
        if not new or "[CHECK" in new or not 0.8 < len(new) / max(1, len(old)) < 1.2:
            new = re.sub(r"\s*\[CHECK[^\]]*\]", "", old)  # fall back: keep the draft, drop the marks
        else:
            n += 1
        out.append(md[pos:b.start(2)] + new + "\n"); pos = b.end(2)
    out.append(md[pos:]); res = "".join(out)
    keep = ROOT / "output" / p.stem; keep.mkdir(parents=True, exist_ok=True); shutil.copy(p, keep / (p.name + ".orig"))
    p.write_text(res, encoding="utf-8")
    words, problems = check(res)
    print(f"proofread {n}/{len(blocks)} blocks; {words} words; {problems or 'ok'}")


if __name__ == "__main__":
    main()
