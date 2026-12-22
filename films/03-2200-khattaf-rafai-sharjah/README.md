# Khattaf Rafai (03-2200-khattaf-rafai-sharjah): PuppetCast film files

Emirati folk legend told as a legend, 16:9, ~10.9 min (silent estimate; the real voice sets it).
Script: scripts/2027-01-22/03-2200-khattaf-rafai-sharjah.md (20 scenes, 120 sentences, ~1,180 words, Shorts A-C, description with three sources, thumbnail).
Khattaf Rafai (خطّاف رفّاي) is the Emirati night sea creature like a huge white sail with long limbs that chases people onto
land and swings a rope to snatch them, above all women out at night; only Quranic verses and strong men turn it back; it is said
to have come to Sharjah with the last pearl divers in the 1940s. Original fiction set in Sharjah, summer 1949: every man of the
quarter is away on the last pearling season; on a windless night Maryam (20) must cross the beach to fetch the midwife for her
mother; a sail with no boat walks out of the sea, its rope pulls her black shawl into the dark; she hides behind a hauled-up dhow
reciting; the old blind diver Bu Salem, asleep in the hull, shouts "go back to your sea" and the sail folds into the water; her
brother Rashid is born at dawn; weeks later her father returns from the pearl banks with her shawl, which fell on his deck "on a
night without wind" — the same night. Today old Rashid keeps the shawl in a chest. Ends open (legend, guard-tale or something else).
Names are fiction; the creature has no face, no gore; the Quran is a closed book on a stand, no text; the birth is off screen
(a curtain); Dr Abdulaziz Al Musallam is named only, shown as a closed book. Sources: Al Khaleej, Atlas Obscura (Sharjah Heritage
Museum), The National.

Files: khkit.tsx (new: the creature with sail, crooked mast, limbs and whirling rope, a far pale sail, the hauled-up dhow on its
side, the black shawl with red embroidery, broken lantern, baby, limp flag, pearl scale, nose clip and stone, bundle, encyclopedia,
legend silhouettes, museum case, calendar page, phone, roof mats, corniche railing; cast Maryam, Hamda, Shamma, Obaid, Rashid,
Bu Salem, Aysha, the nakhuda, old Rashid, granddaughter), shots.tsx (11 templates: Shore, Lane, Roof, Room, SeaK, KProp, Story,
MapS, Card, Title, Modern), darakit, dukit, ghkit, tankit (copied kits that shots.tsx imports: wind towers and Gulf map, lantern,
coral walls and doors, street lamps and chest), Video.tsx (133 shots, one or two per sentence, timed by part and cue word so it
follows the real voice), project.json (20 beds: sea, surf, room, water; 123 effects: whooshes on scene changes, stamps, pops on
names and tags, hits on numbers, rises when the sail appears and the rope whistles, wood knocks on the hull, chimes, gulls, a
splash; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation call
needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue check (all Video.tsx and project.json cue words found in their
English lines), two still passes over all 133 shots with fixes between. No type checker in the kit; no voice, no full render
or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-22/03-2200-khattaf-rafai-sharjah.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/03-2200-khattaf-rafai-sharjah/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/03-2200-khattaf-rafai-sharjah/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-22/03-2200-khattaf-rafai-sharjah.md
4. cp films/03-2200-khattaf-rafai-sharjah/*.tsx output/pc/03-2200-khattaf-rafai-sharjah/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/03-2200-khattaf-rafai-sharjah/project.json output/pc/03-2200-khattaf-rafai-sharjah/
5. touch output/pc/03-2200-khattaf-rafai-sharjah/.film-ready && tools/make_video.sh scripts/2027-01-22/03-2200-khattaf-rafai-sharjah.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
