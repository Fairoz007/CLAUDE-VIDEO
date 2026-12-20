# Story Beyond (ما وراء الحكاية) – instructions for every maker session

**Video style: `skills/storybeyond-puppetcast` only.** Fairoz chose it on 2026-12-20. Read `skills/storybeyond-puppetcast/SKILL.md`
before writing a script or making a video, and follow it: scripts by the storytelling method (hook in the first 3 s),
Arabic Gemini voice with the ONE shared key, PuppetCast 2D puppet film drawn per video, English one-word pop subtitles,
free music and effects made in code, the motion gate, then delivery to Drive with `tools/deliver.py`.

The old styles (3D rebuilt-ages, Stick3D, 2D documentary, cartoon-3D `studio/`) are retired and removed from this branch;
do not bring them back or use them from other branches or account skills. Videos already made stay as they are.

- Flow: `tools/make_video.sh SCRIPT --prep` -> draw the film in `output/pc/<stem>/` (skill step 5) -> `touch output/pc/<stem>/.film-ready`
  -> `tools/make_video.sh SCRIPT --render` (or let `tools/factory.sh` render ready films).
- Claim topics in CLAIMS.md first; log finished videos in PROGRESS.md; no duplicates (`reference/covered_topics.txt`).
- Never add or rotate Gemini keys, never commit a key. Never upload to YouTube. Never delete a finished video or a Drive file.
