# Story Beyond – reference from the channel's older videos

Adds to the current pipeline (README.md); it does not replace it. Source: the channel's YouTube data as relayed on
2026-12-16 (older long videos and Shorts of "STORY BEYOND - ما وراء الحكاية"). Apply to scripts and metadata written
from now on; videos already rendered stay as they are.

## Long videos
- **Title:** Arabic, then " | ", then an English subtitle.
  e.g. `مجان: الحضارة العُمانية التي أدهشت العالم القديم | Magan, Oman's Ancient Land of Copper`
- **Length:** 10–13 minutes.
- **Chapters:** about 20 short chapters of 30–40 s each (not ~10 chapters of 80 s). The first one is "المقدمة", and
  the last one is "الخاتمة". A "ما بقي" chapter (what remains today) often comes before the ending.
- **Description, in this order:**
  1. an Arabic paragraph;
  2. the same paragraph in English;
  3. `⏱️ Chapters`, one line per chapter: `0:00 المقدمة — Introduction`;
  4. `📚 Sources`, with real links (UNESCO, Wikipedia, books);
  5. hashtags.

## Shorts
- **Two kinds:**
  - cut parts titled `Title | الجزء N من 9 #shorts`;
  - stand-alone hook Shorts, for example
    `سفينة من القصب غرقت بعد نصف ساعة… وأقدم شكوى زبون في التاريخ 🚢 | Magan #shorts`.
- **The hook Shorts got the most views** (Magan 1,455, Muscat 978), so prefer them. Open on one surprising concrete
  fact, use an emoji, and put the topic name after `|`.

## Topics already on the channel (check before each new topic)
- Magan; Ubar; the Nabhani dynasty; Muscat freed from the Portuguese; the Omani maritime empire; Zanzibar.
- Ibn Battuta in Nizwa; Oman before 1970.
- Sultan Qaboos, episodes 1–8 (episode 4 covers the Dhofar crisis up to 1970).
- Note: `2026-12-25/01-1500-dhofar-war-oman` (1965–1975) partly overlaps Qaboos episode 4, and
  `2026-12-26/01-1500-ibn-battuta-oman-gulf` overlaps "Ibn Battuta in Nizwa". Check these overlaps before upload.

## Where the current pipeline differs (to change in tools/write_script.py and tools/metadata.py)
| Item | Older videos | Current output |
|---|---|---|
| Title | Arabic + `| English` | Arabic only |
| Chapters | ~20 chapters of 30–40 s, المقدمة … ما بقي … الخاتمة | one chapter per scene (~10 chapters of ~80 s) |
| Description | Arabic + English, then chapters with English names, then Sources with links | Arabic only, no sources |
| Shorts | Part N of 9, or a hook Short with an emoji and `| Topic #shorts` | A/B/C cut from scenes, Arabic title only |

The visual style (2D bean-head cartoon characters in a painted 3D world, ink outlines, gliding cameras) matches the
earlier cartoon-3D videos. The `cartoon-3d-short` skill describes how those were made.
