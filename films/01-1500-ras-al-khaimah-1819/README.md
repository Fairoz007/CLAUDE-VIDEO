# Ras al-Khaimah 1819 (01-1500-ras-al-khaimah-1819): PuppetCast film files

Gulf history, 16:9, ~10.5 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-23/01-1500-ras-al-khaimah-1819.md (20 scenes, 114 sentences, ~1,140 words, Shorts A-C with hooks,
description with six sources, thumbnail). In November 1819 a fleet of about 3,000 men under Maj.-Gen. William Keir Grant and
Captain Collier (HMS Liverpool) sailed from Bombay, with 600 men from Muscat, to punish the Qawasim of Ras al-Khaimah for
attacks that British records called piracy. Landing 2-3 December, bombardment from 5 December, the town fell after days of
shelling (British losses reported as very light; Qawasim losses estimated 400-1,000), ships burned; Rams found empty; the hill
fort of Dhayah held about 400 people three days without water or shade until the 24-pounders breached it on 22 December (177
fighters, the rest Tunaij herders and farmers); forts and ships destroyed along the coast, Bahrain and Lengeh; the General
Maritime Treaty of 1820 (piracy defined, registers, the red flag in a white border, no slave carrying); Hassan bin Rahma lost
the rule to Sultan bin Saqr; 1853 truce, Trucial Coast, UAE 1971. Ends on the question: Lorimer (1915) vs Warden (1819) and
Sultan Al Qasimi's The Myth of Arab Piracy in the Gulf (1986). The piracy charge is told as the British records' charge, the
counter-case as the counter-case; no verdict. Deaths are told, never shown. The living author is never drawn: his book is shown
closed and his name only on a card.

Files: rkkit.tsx (new: the walled town with round towers and its fort, beached dhows that burn, the Dhayah hill fort with breach,
white cloth and dust cloud, British flag, the 1820 treaty flag, mortar and shell arcs, the 24-pounder on a sledge, water jars,
books, archive box, the local map), rkshots.tsx (new templates: Town, Hill, Inside, LMap, MapR, RProp, SeaR, Haul, Harbour),
shots.tsx + bbkit.tsx + duwkit.tsx (from Bani Bu Ali 1820: ships, deck, beach, rooms, march, camp, cards; bbkit gets the
Qawasim in ghutra, Hassan bin Rahma, Sultan bin Saqr, Keir Grant, Collier, Walpole, Warden, families, and Gulf pins), Video.tsx
(143 shots, one or two per sentence, timed by part and cue word, so it follows the real voice), project.json (20 beds: sea,
surf, wind, room; 163 effects: whooshes on scene changes, hits on numbers, stamps, pops on names, ticks on tags, cannon thunder
on the bombardments and the breach, rises on fires, splashes for the shots that fell short, a creak for the hauled guns, chimes
on the title; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English
line; two still passes over all shots plus fix passes. No type checker in the kit; no voice, no full render or motion gate
here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-23/01-1500-ras-al-khaimah-1819.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-ras-al-khaimah-1819/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-ras-al-khaimah-1819/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-23/01-1500-ras-al-khaimah-1819.md
4. cp films/01-1500-ras-al-khaimah-1819/*.tsx output/pc/01-1500-ras-al-khaimah-1819/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-ras-al-khaimah-1819/project.json output/pc/01-1500-ras-al-khaimah-1819/
5. touch output/pc/01-1500-ras-al-khaimah-1819/.film-ready && tools/make_video.sh scripts/2027-01-23/01-1500-ras-al-khaimah-1819.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
