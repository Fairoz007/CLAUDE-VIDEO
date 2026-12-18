#!/usr/bin/env python3
"""fervent-newton: draft the next topic of reference/fn_queue.txt that nobody has claimed or made yet.

  python3 tools/fn_draft.py            # drafts one script, prints its path (or nothing if the queue is done)

Dates: scripts/2027-02-01 onward (3 slots a day), a folder range no other maker uses.
Checks every remote branch's CLAIMS.md / PROGRESS.md (git fetch) so a topic is never made twice, then
claims the topic in CLAIMS.md, commits and pushes the claim BEFORE spending the Gemini request.
"""
import datetime as dt, pathlib, re, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import write_script as ws  # noqa: E402
import fn_fiction  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
BR = "claude/fervent-newton-n3hiqj"
START = dt.date(2027, 2, 2)  # 2027-02-01 holds the two history videos made before the fiction line


def sh(*a, check=False):
    return subprocess.run(a, cwd=ROOT, capture_output=True, text=True, check=check).stdout


def key(t):
    t = re.sub(r"[ً-ْـ]", "", t); t = re.sub(r"[إأآ]", "ا", t)
    return re.sub(r"[^\w]", "", t)[:18]


def others_text():
    """CLAIMS.md + PROGRESS.md + script titles on every remote branch except ours."""
    sh("git", "fetch", "-q", "origin")
    out = []
    for b in sh("git", "branch", "-r", "--format=%(refname:short)").split():
        if b.endswith(BR) or "HEAD" in b: continue
        for f in ("CLAIMS.md", "PROGRESS.md", "scripts/INDEX.md"):
            out.append(sh("git", "show", f"{b}:{f}"))
    return re.sub(r"[ً-ْـ]", "", "\n".join(out))


def items():
    return [x.strip() for x in (ROOT / "reference/fn_queue.txt").read_text(encoding="utf-8").splitlines() if x.strip() and not x.startswith("#")]


def title_of(item, S):
    return S[int(item[6:])]["Story Beyond title"] if item.startswith("sheet:") else item


def main():
    S = ws.sheet(); q = items(); others = others_text()
    norm_others = re.sub(r"[^\w\n]", "", re.sub(r"[إأآ]", "ا", others))
    claims_p = ROOT / "CLAIMS.md"
    mine = (ROOT / "output/fn_drafted.txt"); mine.parent.mkdir(exist_ok=True)
    done = set(mine.read_text().split("\n")) if mine.exists() else set()
    for i, it in enumerate(q):
        if it in done: continue
        t = title_of(it, S); ar = t.split("|")[0].strip()
        n = it[6:] if it.startswith("sheet:") else None
        if key(ar) in norm_others or (n and re.search(rf"(plan #|\(#|sheet #|row ){n}\b", others)):
            print(f"skip (claimed/made elsewhere): {ar}", file=sys.stderr); done.add(it); continue
        claims = claims_p.read_text(encoding="utf-8")
        if key(ar) not in re.sub(r"[^\w\n]", "", re.sub(r"[إأآ]", "ا", re.sub(r"[ً-ْـ]", "", claims))):
            claims = claims.rstrip("\n") + f"\n- {ar} — claimed by fervent-newton\n"
            claims_p.write_text(claims, encoding="utf-8")
            sh("git", "add", "CLAIMS.md")
            sh("git", "commit", "-qm", f"Claim: {ar} (fervent-newton)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n"
               "Claude-Session: https://claude.ai/code/session_0157dnCwMPffNMmw5dqpwAGt")
            sh("git", "push", "-q", "origin", BR)
        day = START + dt.timedelta(days=i // 3); slot = i % 3 + 1
        nxt = None
        if i + 1 < len(q):
            parts = [x.strip() for x in title_of(q[i + 1], S).split("|")]
            nxt = parts[0] + (f" (premise: {parts[2]} — tease it without revealing the twist)" if len(parts) > 2 else "")
        prow = [day.strftime("%d %b %Y"), day.strftime("%a"), ["3:00 PM", "7:30 PM", "10:00 PM"][slot - 1]]
        if it.startswith("sheet:"):
            path, words, problems = ws.write_one(int(it[6:]), prow, nxt, slot)
        elif it.count("|") >= 2:  # Omani fiction line: Arabic | English | premise
            path, words, problems, _ = fn_fiction.write_fiction(it, day.isoformat(), slot, nxt)
        else:
            path, words, problems = ws.write_topic(it, day.isoformat(), slot, nxt)
        status = "Draft (Gemini), fervent-newton" if not problems else "Draft with notes: " + "; ".join(problems)
        ws.index_add(path, day.isoformat(), prow[2], "Long" if it.count("|") < 2 else "Long (fiction)", ar, status)
        with mine.open("a") as f: f.write(it + "\n")
        print(path.relative_to(ROOT))
        print(f"{words} words; problems: {problems or 'none'}", file=sys.stderr)
        return
    print("", end="")


if __name__ == "__main__":
    main()
