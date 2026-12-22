# The Battle of Jahra 1920 (01-1500-jahra-1920): PuppetCast film files

Kuwaiti and Gulf history, 1913-1922, 16:9, ~11 min (silent estimate at about 1.9 words a second; the real voice sets the length).
Script: scripts/2027-01-26/01-1500-jahra-1920.md (20 scenes, 106 sentences, ~1,110 words; Shorts A-C with hooks; description with six
sources; thumbnail). Hook (frame 0): rifle flashes on the dunes around Jahra at dawn, JAHRA 10 October 1920; the clock 6:00 to 9:00,
3 HOURS; Kuwaitis running into the Red Fort, ONE FORT LEFT; 600 men inside, the well bucket coming up low; the ring of Ikhwan and
banners, THOUSANDS; the map Jahra to Kuwait town, 30 KM; the new town wall and its gate; the title. Then: Kuwait town on the bay
(pearls, trade to India and Africa, the market), Jahra oasis, the Red Fort rising (1890s); Mubarak, 1915 (an empty seat), Jaber,
Salim (stern, devout); Najd and Abdulaziz Al Saud (a sealed letter and a name card, never drawn), the hijar, the Ikhwan, Faisal
al-Duwaish; 1913 convention (200 KM), NOT RECOGNISED, Khor Balbul 1919, STOPPED; Qaryat al-Ulya wells, the refusal; Duaij's force to
Hamd (100 + 200), al-Duwaish's 2,000, HAMD May 1920 (no bodies), DUWAISH IS COMING; the town grown past its old wall, Salim's call,
RAMADAN; 22 MAY 1920, divers, merchants, sailors and boys digging, treading mud, carrying stones, night work by lanterns, coins and
camels, the wall rising (~2 MONTHS); ~6 KM, 26 towers (as is said), the Jahra Gate shutting at dusk, 3RD WALL, IF JAHRA FALLS; the
march north (Wafra 7 Oct, Subaihiya 8 Oct), 4,000; Salim rides out; 500 from the town, Dhari bin Tawalah (Shammar), Mubarak bin Dri'e
(Awazim), 1,500-3,000 vs ~4,000 SOURCES DIFFER; night fires; 6:00 AM, the advance and the flanks, the fall back, house to house, 9:00
JAHRA FALLS, the gate shuts on 600; inside: 4.5 M walls, one well, rationed water, SAVE BULLETS / SAVE WATER; the envoy Mandil bin
Ghanayman, the terms (faith and customs, no smoking, the Turks), OR WE ATTACK, Salim's answer WE ARE MUSLIMS; the night attack with
torches, flashes from the slits, 2-3 ATTEMPTS, WATER RUNNING OUT; Ahmad Al-Jaber sends boats across Kuwait Bay and Dhari by land,
DAY 2 sails off Jahra, cheering on the wall; the scholar Uthman bin Sulayman, Salim's reply ON ONE CONDITION, 12 OCTOBER the ring
withdraws, HUNDREDS lost on both sides (sources differ); the second envoy, two British warships 21 OCTOBER, a biplane drops leaflets
(WARNING), the camp packs up for Najd; FEBRUARY 1921, Ahmad Al-Jaber; UQAIR 1922, KUWAIT'S RULER ABSENT, -2/3 of the 1913 area; OIL,
1957 the wall comes down, THE GATES STILL STAND; the Red Fort today; the people on the wall; 2 MONTHS, 3 DAYS; the title.

Respect: no prophets or companions; no bodies, no wounds; deaths told only in numbers on dark cards; the Ikhwan and Najd shown plainly,
not mocked; banners plain green with no writing; Abdulaziz Al Saud not drawn; prayer shown small, from behind; disputed numbers as
"تقول المصادر"; the 26 towers as "يقال".

Files: jkit.tsx (new: cast Mubarak, Jaber, Salim, Ahmad Al-Jaber, Faisal al-Duwaish, Duaij, Dhari, Mubarak bin Dri'e, the envoy, the
scholar, the secretary, two British officers, divers, merchants, boys, sailors; kw0.. Kuwaiti men, ik0.. Ikhwan fighters in white
turbans; sets: the Red Fort (builds, gate shuts, slits fire, men on the parapet), the third town wall (rises, towers, gate, lamps),
plain green banner, biplane, leaflets, clock face, basket, spade, bucket, Kuwait-Najd map overlay with pins, routes and the 1913/1922
areas), jshots.tsx (new templates: JFort, JIn, JTown, JFight, JCamp, JBay, JMap, JProp, JTitle), qshots/qkit (Al Wajbah: Desert,
riders, camels, well, skins, Gulf map), shots/bbkit/fjkit/duwkit/zzkit (earlier kits: Room, Card, houses, tents, warships),
Video.tsx (145 shots, one or two per sentence, timed by part and cue word, so it follows the real voice), project.json (20 beds: wind,
sea, surf, room; 145 effects: whooshes on scene changes, hits on numbers, pops on names, stamps, ticks on tags and clocks, gun
thunder on the attacks, wood and creak on the gates, hammers on the building, water and splashes on the well and the boats, gulls,
rises on the title; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line; no
shot under 1.25 s; one still per shot (145) plus a fix pass over the 42 changed shots. No type checker in the kit; no voice, no full
render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-26/01-1500-jahra-1920.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-jahra-1920/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-jahra-1920/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 106.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-26/01-1500-jahra-1920.md
4. cp films/01-1500-jahra-1920/*.tsx output/pc/01-1500-jahra-1920/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-jahra-1920/project.json output/pc/01-1500-jahra-1920/
5. touch output/pc/01-1500-jahra-1920/.film-ready && tools/make_video.sh scripts/2027-01-26/01-1500-jahra-1920.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
