# STORY BEYOND – house style of the older channel videos (apply to every NEW video)
Source: the channel owner's description of the existing uploads. Videos already rendered or in render are not redone.

## Long video (10-13 min)
- Title: `Arabic title | English title`.
- About 20 chapters of 30-40 s each (one script scene = one chapter, ~75-95 words). First chapter "المقدمة", last "الخاتمة",
  and usually "ما بقي" (what remains today) just before the end.
- Description, in this order: Arabic paragraph; the same paragraph in English; `⏱️ Chapters` with `0:00 Arabic — English` lines;
  `📚 Sources` with real, checkable links (Wikipedia, encyclopedias, museum/university pages, official sources: no invented URLs);
  hashtags.
- Metadata file per long video stays (title, description, tags, thumbnail prompt).

## Shorts
- Series Shorts: `Title | الجزء N من 9 #shorts`.
- Stand-alone hook Shorts (they got the most views, 1,455 and 978): one surprising fact as the title, then ` | <topic> #shorts`,
  e.g. `سفينة من القصب غرقت بعد نصف ساعة… وأقدم شكوى زبون في التاريخ 🚢 | Magan #shorts`. Prefer this form for the 3 Shorts cut from each long video.

## Topics already on the channel: do NOT repeat (check `TOPICS_ON_CHANNEL.txt` before writing any script)
Magan, Ubar, Nabhani dynasty, Muscat freed from the Portuguese, Omani maritime empire, Zanzibar (full video exists), Ibn Battuta in Nizwa,
Oman before 1970, Sultan Qaboos episodes 1-8. `tools/write_script.py` skips planned rows that match this list and feeds the
list and these rules into the prompt.
