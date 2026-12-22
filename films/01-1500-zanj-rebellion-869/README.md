# The Zanj Rebellion 869-883 (01-1500-zanj-rebellion-869): PuppetCast film files

Arab and Gulf history, 869-883 CE, 16:9, ~10-11 min (silent estimate 10.0 min at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-29/01-1500-zanj-rebellion-869.md (20 scenes, 109 sentences, ~1,030 words; Shorts A-C with hook titles;
description with six sources; thumbnail; a source note for every claim).
Hook (frame 0): Zanj labourers scraping the white salt flats south of Basra under a hard sun, an overseer, mounds rising; Basra
burning, 14 YEARS; 869; the map with the red line up the Tigris, 80 KM; the speaker on the salt mound, WHO WAS HE?; the title.
Then: the salt flats and the rich men's fields; workers brought by ship; scrape / carry / pile; the bowl of flour, sawiq and dates
(al-Tabari); the tired caliphate (the throne hall, four caliphs struck out, Turkish commanders, empty treasury, unpaid soldiers);
Ali ibn Muhammad (Rayy, Samarra, the claimed lineage with a ?, poet / speaker / stars); Bahrayn 863 and the tax ledger, flight,
Basra, jail; September 869 on the salt mound: the banner, FREEDOM / WEALTH / HOUSES, SLAVES → MASTERS, the oath, the hoes
dropped, the crowd, SAHIB AL-ZANJ; the marshes (sticks and hoes, the reeds parted, night raids with torches, the canal battle,
October 869); al-Ubulla 870 burning, al-Ahwaz, Basra ringed; Basra the city of learning (al-Khalil the Omani, Sibawayh,
al-Jahiz), roads cut, hunger, the eclipse; a Friday in September 871: the gates, the palace, the mosque in smoke, the defenders'
boat, the crier, A TRAP, the empty square with dropped baskets, al-Mas'udi's figure struck, 10,000+; Ibn Durayd's route to Oman,
Ibn al-Rumi's elegy, SOLD, OPPRESSED / OPPRESSORS; al-Mukhtara rising in the reeds, the canals as walls, THE CIRCLE TURNS;
armies in the mud (a horse sinking, a galley stuck), 872 fails, Ya'qub al-Saffar from the east, the marsh area spreading; Wasit
879, 80 KM, Baghdad's walls; al-Muwaffaq and Abu al-Abbas, light ships, 880, al-Mani'a and al-Mansura turn black; February 881,
al-Muwaffaqiyya rising, supply ships, food cut off, 2½ YEARS; AMNESTY, men crossing with raised hands, robes and a purse, the boat
of men in new robes before the walls, 2,000; spring 883 the west side black, August 883 ladders and smoke, house to house, the
empty hall, November 883 the river parade in Baghdad, 869-883; what remained (Basra, the plantations, the Qarmatians on the same
land, AFRICAN SLAVES? / ALL THE POOR?, LIBERATOR? / AMBITIOUS?); the salt flat today with a hoe, empty reeds, al-Tabari's book,
the workers again, the title.

Respect: no blows, no bodies, no gore. The Basra massacre is told and shown only as the crier, a stamp and the empty square;
deaths (Ali ibn Muhammad, the commanders) as an empty hall; the head paraded in 883 is neither said nor shown. Al-Tabari's claims
are given as his ("يروي الطبري"), the eclipse as "يُروى", the death toll as historians' estimates with al-Mas'udi's figure called
exaggerated. Ali ibn Abi Talib is only named on a lineage scroll, never drawn. The workers are drawn with dignity; the rebels'
own cruelty is told plainly beside their hardship. No living person drawn.

Files: znkit.tsx (new: cast: Zanj labourers and fighters, Abbasid soldiers, Basrans, men in amnesty robes, Ali ibn Muhammad,
al-Muwaffaq, Abu al-Abbas, al-Mu'tamid, Turkish commanders, the overseer, merchants, crier, herald, poet, Ibn Durayd; props: hoe,
basket, salt mound, salt crust, reeds, canal water, canoe, Abbasid galley, mud walls with palace / mosque / ladders / smoke;
templates: Salt, Marsh, Mukhtara, Port, Hall, ZMap (southern Iraq and the Gulf: pins, routes, rings, the marsh area, pins turned
black), ZProp (bowl, names, tree, stars, ledger, scale, book, masudi, robes, hoe, banner, moon, chest, poem)), shots.tsx +
qmshots.tsx + qmkit.tsx + bbkit.tsx + duwkit.tsx + rkkit.tsx + qkit.tsx + zzkit.tsx (from The Qarmatians 930; shots.tsx and
qmshots.tsx now resolve this film's cast through zlook), Video.tsx (109 parts; one or two shots per sentence, any shot over 6.5 s
split into the same set from another camera: 139 shots, shortest about 1.5 s; timed by part and cue word, so it follows the real
voice), project.json (20 beds: wind, room, water, sea; 158 effects: whooshes on scene changes, hits on numbers, stamps, pops on
names, ticks on tags, rises on fires, splashes on boats, hammers as walls rise, wood as the hoes drop, creaks on gates and
ladders, chimes on the title and the eclipse; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence,
same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line
(239 cues); one still per shot in two passes (139 each) and a final 35-still sheet. No type checker run; no voice, no full
render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-29/01-1500-zanj-rebellion-869.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-zanj-rebellion-869/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-zanj-rebellion-869/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 109.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-29/01-1500-zanj-rebellion-869.md
4. cp films/01-1500-zanj-rebellion-869/*.tsx output/pc/01-1500-zanj-rebellion-869/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-zanj-rebellion-869/project.json output/pc/01-1500-zanj-rebellion-869/
5. touch output/pc/01-1500-zanj-rebellion-869/.film-ready && tools/make_video.sh scripts/2027-01-29/01-1500-zanj-rebellion-869.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: number words in the English lines are hyphenated ("sixty-nine"); the timeline joins them ("sixtynine") and the cues use
that form. If translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
