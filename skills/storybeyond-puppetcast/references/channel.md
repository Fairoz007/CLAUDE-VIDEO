# Story Beyond channel rules (apply to every video)

- Channel: STORY BEYOND - ما وراء الحكاية. Audience: Oman and the GCC. Schedules are in Oman time (Asia/Muscat).
- Style: PuppetCast 2D puppets in painted sets (this skill). No other video style.
- Voice: Arabic narration, Gemini TTS through `tools/gemini_tts.py`, voices by slot 01 Algenib, 02 Charon,
  03 Gacrux. ONE shared Gemini key for all makers; never add, multiply or rotate keys; never write a key into a file,
  a commit or a message. When the daily quota is used up, wait for it to reset.
- Subtitles: ENGLISH, one word at a time, popping on its word, burned in by the film (`captionWords: 1`). The voice
  stays Arabic. The .srt for YouTube comes from `tools/subs.py`.
- Hook in the first 3 seconds of every long video and every Short.
- Shorts: 30 to 45 s, opening on the strongest line, standalone hook titles: a surprising fact, an ellipsis, a second
  hook, an emoji, then ` | Topic #shorts`. Example: `سفينة من القصب غرقت بعد نصف ساعة… وأقدم شكوى زبون في التاريخ 🚢 | Magan #shorts`.
  Do not number Shorts ("Part 3") unless they are cut parts of a series.
- Long titles: curiosity titles, Arabic then ` | ` and an English subtitle.
  Example: `مجان: الحضارة العُمانية التي أدهشت العالم القديم | Magan, Oman's Ancient Land of Copper`.
- Description: Arabic paragraph, the same in English, `⏱️ Chapters` (`0:00 المقدمة — Introduction`),
  `📚 Sources` with real links, hashtags. `tools/metadata.py` writes it; check it.
- Music and effects: free only (made in code by `music.py`/`sfx.py`, or files with a clear free licence). No paid API.
- Motion: no frozen shots; `motioncheck.py` fails a still stretch over 1.5 s.
- Thumbnails: free tools only (`tools/thumbnail.py`).
- Delivery: `tools/deliver.py` to Drive "Story Beyond/Pending upload" (Long videos, Short videos, Subtitles,
  Thumbnail folders, numbered). Samples to "Story Beyond/Samples". Fairoz uploads to YouTube; makers never do.
- Never delete a finished video or a file in Drive; never touch YouTube from a maker.
- Topics: check `reference/covered_topics.txt`, CLAIMS.md and PROGRESS.md; claim before writing; no duplicates.
