# Sohar 1743 (01-1500-sohar-siege-1743): PuppetCast film files

Omani history, 1718-1749, 16:9, ~10-11 min (silent estimate 9.8 min at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-28/01-1500-sohar-siege-1743.md (21 scenes, 109 sentences, ~1,060 words; Shorts A-C with hook titles;
description with seven sources; thumbnail).
Hook (frame 0): Sohar fort at night under Persian guns, cannon flashes and smoke, defenders on the wall, a man with a lantern;
SOHAR 1743; Nadir Shah on his throne and the map of Persia; ONCE A WOOD SELLER?; 9 MONTHS; the fort at dawn; STILL RULING TODAY;
the title. Then: Ya'ariba Oman at its height (the flag swap at the fort, Mombasa and Zanzibar, Muscat trade, Jabrin); 1718, the
boy Saif, the scholars (NOT FOR A MINOR), the names board; the Hinawi-Ghafiri split on the map, Khalaf bin Mubarak and Muhammad
bin Nasir, 1728 near Sohar (as told); Saif bin Sultan II, the empty treasury, rivals, the Baluch soldiers (NO HELP), the letter
to Persia; Nadir (a poor family, commander, 1736, Delhi 1739, a fleet in the Gulf); April 1737 Bandar Abbas to Julfar, 5,000 men,
Latif Khan, the landing, CONQUEST NOT HELP, 1738; Ahmad bin Said (Adam, firewood, merchant of Sohar, governor of Sohar); February
1742, Sultan bin Murshid, Rustaq and Muttrah, the second letter; October 1742, 6,000 men, Taqi Khan, the march on Sohar; the two
paths, the gate shut, men on the walls, supplies; the siege (tents, trenches, guns, thick walls, January 1743 boats, STILL
STANDING); inside (low food, prices up, fair shares, the lantern walk, months 1-6); Muscat (al-Jalali, al-Mirani, the banquet as
told, the Persian flag); mid-1743 Sultan bin Murshid wounded, Saif at al-Hazm, THE END of Ya'ariba power, one man on the wall;
the agreement (9 MONTHS, the scroll, Sohar and Barka, the yearly payment, SURRENDER? / TRUCE?, NOT TAKEN BY FORCE, the gate opens
to cheers); the revolt in Fars, no men no money, the cut-off garrison, the torn bill, the tribes gather; the Barka feast as Ibn
Ruzayq tells it (guests arrive, the crier, the scene goes to black, the empty carpet at dawn), THE FEAST / THEY LEFT, WRITTEN TO
PRAISE?; Lorimer, Muscat taken back with no bloodshed, the last Persians leave, 1747 Nadir Shah killed (an empty tent), the
pledge at Rustaq, 1744? and 1749?; nearly 40 years, the fleet to Basra 1775, 1783, the family tree, 280+ YEARS; Sohar fort today
(white, gulls), HOLD / DEAL, the gate opening, the title.

Respect: deaths told, never shown (Sultan bin Murshid seated and wounded in a tent, Nadir Shah's death as an empty tent and a date,
the Barka night fades to black before anything happens); the Barka feast, the Muscat banquet, the 1728 battle, the wood seller
and "promised Sohar" are told as accounts ("يُروى", "يُقال", "تقول الروايات"); both election years given; no living person drawn.

Files: shkit.tsx (new: cast Ahmad bin Said young / governor / imam, Saif bin Sultan II and as a boy, Sultan bin Murshid, Khalaf,
Muhammad bin Nasir, Nadir Shah, Taqi Khan, Latif Khan, scholars, the mother, Baluch soldiers, the crier; sets: Sohar fort with
Omani merlons, scars and gun flash, the wall walk, firewood, scale, lamps, dishes; templates: Siege, OnWall, Souq, Feast, Things
(scale, scroll, paths, names, tree, letter, treasure, bill, book, empty chest), OMap (the Gulf map with this story's pins and
routes: exp37, march, reinf, delhi, home, and the Hinawi/Ghafiri split), STitle), shots/fjkit/duwkit/bbkit.tsx (Fort Jesus and
Bani Bu Ali kits: Room, Card, Oasis, March, Beach, Yard, Walls, EMap), bskit/bsshots.tsx (Er-Rahmani kit: Court, Quay, Road,
Obj, GulfMap), Video.tsx (109 parts, 128 beats; any shot over 6.5 s is split into the same set from another camera: 152 shots,
shortest 1.5 s; timed by part and cue word, so it follows the real voice), project.json (21 beds: wind, sea, surf, room; 147
effects: whooshes on scene changes, distant thunder as the guns, hits on numbers, pops on names, stamps, ticks on tags, wood and
creak on the gate, hammer on the trenches, gulls today, a chime at the pledge, rises on the title; all free, made in code by
sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line;
one still per shot (152), a fix pass (36) and a final sheet (36). No type checker run; no voice, no full render or motion gate
here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-28/01-1500-sohar-siege-1743.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-sohar-siege-1743/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-sohar-siege-1743/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 109.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-28/01-1500-sohar-siege-1743.md
4. cp films/01-1500-sohar-siege-1743/*.tsx output/pc/01-1500-sohar-siege-1743/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-sohar-siege-1743/project.json output/pc/01-1500-sohar-siege-1743/
5. touch output/pc/01-1500-sohar-siege-1743/.film-ready && tools/make_video.sh scripts/2027-01-28/01-1500-sohar-siege-1743.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: number words in the English lines are hyphenated ("forty-three"); the timeline joins them ("fortythree") and the cues use
that form. If translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
