# Al-Mughayyab (02-1930-mughayyab-nizwa): PuppetCast film files

Omani folk legend, 16:9, ~10-11 min (the silent estimate says 10.4 min; the real voice sets it). Script: scripts/2027-01-20/02-1930-mughayyab-nizwa.md
(20 scenes, 120 sentences, ~1,150 words, Shorts A-C, description with source, thumbnail). Al-mughayyab ("the taken") is the
person a sorcerer is said to take alive while the family believes them dead and buries them. Built on the account that
Nur al-Din al-Salimi recorded in Tuhfat al-A'yan from an anonymous poem: a girl of Nizwa, 1109 AH (1697-98), in the time of
Imam Sayf bin Sultan, was buried, her grave was found empty, and years later she was found herding sheep among Bedouins and
said a sorcerer took her from the grave and left her in the desert; plus the man of Wadi Qurayat found alive in Liwa
(Ithaf al-A'yan). Dramatised as Salma (12), her father Hilal, mother Shamsa, grandmother Mouza, Umm Mubarak (Bedouin) and
Bu Said (Nizwa trader): fever, burial, dogs and a light in the graveyard, the fallen stone, the empty grave, years of waiting
with a lamp at the door, the girl with the flock singing her mother's song, the trader who knows the song, the crescent scar
on her palm, what she said, what the truth may be, the end at the falaj. Told as a legend (يُروى); the names are fictional.
No body is shown, the sorcerer is only a faceless shadow with a lamp. Source: Oman Daily, «المغيّب» في كتب التراث العمانية.

Files: mughkit.tsx (cast; sets: Nizwa fort's round tower, mud houses and the quarter, Hajar ridges, palms, graves with two
stones (set, fallen, open earth), graveyard, covered bier, the faceless shadow with a lamp, the moving light, sheep flock, the
mud room, the open hand with the crescent scar, the old book), bahlakit.tsx (copied from Bahla: Oman map and pins, stalls,
dallah, wind lines, laden camels), dukit.tsx and silkit.tsx (copied from Daw al-Du'ayd'a / Si'luwa: dunes, black tent,
campfire, camels; dog, song), duwkit.tsx (copied from Umm al-Duwais: falaj, mosque), shots.tsx (10 shot templates: Lane,
Grove, RoomS, GraveS, DesertS, Legend, Prop, MapS, Card, Title), Video.tsx (one or two shots per sentence, 133 shots, timed by
part and cue word, so it follows the real voice), project.json (17 beds of wind, falaj water and room; 85 effects: whooshes
on every scene, stamps, pops, hits, chimes on the song, rises on the light, stone knocks; all free and made in code),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check (tsc clean), cue check (105 cue words in Video.tsx and all
project.json cue words found in their English lines, own script), two still passes (133 + 133) plus a fix pass on the room
shots. No voice, no full render or motion gate here: the Gemini key and the Drive sign-in are only on the PC. The skill's
checkcues.py reads only cue() calls, so it reports 0 cues for this beats-style Video.tsx.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-20/02-1930-mughayyab-nizwa.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-mughayyab-nizwa/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-mughayyab-nizwa/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-20/02-1930-mughayyab-nizwa.md
4. cp films/02-1930-mughayyab-nizwa/*.tsx output/pc/02-1930-mughayyab-nizwa/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-mughayyab-nizwa/project.json output/pc/02-1930-mughayyab-nizwa/
5. touch output/pc/02-1930-mughayyab-nizwa/.film-ready && tools/make_video.sh scripts/2027-01-20/02-1930-mughayyab-nizwa.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
