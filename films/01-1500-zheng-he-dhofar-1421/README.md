# Zheng He's treasure fleet in Dhofar, 1421 (01-1500-zheng-he-dhofar-1421): PuppetCast film files

Omani, Gulf and Indian Ocean history, 1405-1435, 16:9, ~10-11 min (silent estimate 9.3 min at 2 words a second; the real voice sets the
length). Script: scripts/2027-01-30/01-1500-zheng-he-dhofar-1421.md (20 scenes, 89 sentences, ~1,020 words; Shorts A-C with hook titles;
description with six sources; thumbnail; a source note for every claim).
Hook (frame 0): red battened sails already off the Dhofar coast at gold hour, Zafar's walls, minaret and palms on the left, Dhofari men on the
beach pointing; 1421; DHOFAR; then the giant ship close, DOZENS MORE; the map China → Oman; ZHENG HE on deck; 3 SHIPS (Columbus) beside the
treasure ship; the fleet fading, VANISHED; the title.
Then: the Mongol banner falls and the Ming banner rises; the Yongle emperor on his throne, envoys with gifts; Yunnan, the boy Ma He and his
father (white caps), HAJJI on the map Yunnan → Mecca; soldiers and smoke, AGE 10, the palace gate; the war 1399-1402, the new name ZHENG, 1405;
the Nanjing dock (ribs grow), 250+ SHIPS, the launch, 140 M? / DOUBTED beside a caravel, the 11 M rudder; NOT TO CONQUER, silk / porcelain /
gold, a foreign king and the edict, TRADE / DIPLOMACY / POWER; 3 VOYAGES on the map, Calicut, the Galle stone in three scripts; Hormuz (c. 1414),
the market, the map Hormuz / Muscat / Qalhat, Ma Huan on deck, his book; the giraffe down the gangway, the map Malindi → Bengal → Nanjing, the
palace gate, QILIN?, the emperor and the giraffe (1415); 1417-1419 to Aden, Mogadishu, Malindi; lions, an ostrich, a zebra; Dhofar 1421 (map and
the fleet at anchor with boats rowing in), ZAFAR, the king and the edict, the criers, the stalls (frankincense, dragon's blood, myrrh, aloes),
incense ↔ silk, the frankincense tree, WORTH MORE THAN GOLD, Dhofar envoys sailing for China, the ostrich "CAMEL BIRD"; AL-BALEED shards, the
square-holed coin, ONE ROAD; 1424 the empty throne, STOP, the Xuande emperor, 1431 the old admiral; the 7th voyage map, 7 MEN to Mecca (a pin
only), ABOUT 1 YEAR, CHINA ↔ ARABIA; night at sea, the empty chair with the red robe, 1433, BURIED AT SEA?, the Nanjing tomb, EMPTY?; 1435, the
officials, DANGER FROM THE NORTH (the wall), the archive and the candle, A FAMOUS STORY / DOUBTED, LEFT TO ROT, SEA BAN; Calicut 1498 with three
Portuguese ships, the size comparison, CANNONS, the Portuguese route round Africa, NO CHINESE SHIPS; WHAT IF?, the world map, a ghost fleet,
TURNED AWAY, European sails; Salalah's frankincense today, al-Baleed shards at dusk, 600 YEARS AGO, the fleet fading, Ma Huan's book, the title.

Respect: no prophet or companion drawn; Mecca and the Kaaba appear only as a map pin and a word on a page, never drawn. No blows, no bodies:
the capture of Yunnan is smoke and marching soldiers, the war is banners and smoke, Zheng He's death is an empty chair and a far sail. The
emperors are plain, respectful figures. Ship sizes, fleet size, the records story and the burial are told with their doubts (تقول المصادر،
يُروى، يقال، يشك المؤرخون). No living person drawn.

Files: zhkit.tsx (new: cast: Zheng He young / admiral / old, the Yongle, Hongxi and Xuande emperors, Ma Huan, Ming officials, sailors in cone
hats, Hui Muslims in white caps, the boy Ma He and his father, the king of Dhofar, criers, Dhofari and Hormuz townsmen, a senior official; sets:
TreasureShip (five masts, red battened sails, painted eye, lanterns, furl, rot), Caravel, MingHall, PalaceGate, YunnanHills, DockSet, ZafarSky
(Qara hills, walls, minaret, tower, palms; a Hormuz variant), Stall (incense, resin, silk, bowls), Bowl, Shards, SqCoin, FrankTree, Giraffe,
Ostrich, LionCage, Zebra, Rudder, GalleStone, ZBook, Edict, Tomb, Banner, NorthWall; map pins and routes for the seven voyages, the Mecca party,
the giraffe and da Gama), zhshots.tsx (new templates: ZSea, ZHall, ZLand, ZDock, ZTown, ZObj, ZTitle), Video.tsx (89 parts, one or two shots per
sentence, any shot over 6.8 s split into the same set from another camera: 135 shots, shortest about 1.5 s; timed by part and cue word, so it
follows the real voice), the kits and templates reused from The Sohar voyage 1980 (soshots/sokit for SMap and the world map with China,
ibshots/ibkit for IPort and IRoom, shots, gskit, gsshots, sukit, bbkit, bskit, fjkit, duwkit, qkit, zzkit), project.json (20 beds: sea, room,
wind; 172 effects: whooshes on scene changes, hits on numbers, stamps, pops on names, ticks on tags, creaks on sailing ships, splashes, gulls on
the coasts, hammers at the dock, cannon thunder, a rise on the archive smoke, bells for the giraffe, chimes on the title; all free, made in code by
sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Engine: four new hats were added to skills/storybeyond-puppetcast/templates/remotion/src/engine/Puppet.tsx ('ming' black winged official cap,
'crown' the emperor's winged cap, 'cone' a straw sailor's hat, 'cap' a white skullcap). new_video.py copies the engine from there, so a fresh
project has them.

Checked in the cloud on the estimated (silent) timeline: type check clean (tsc); every cue word in Video.tsx and project.json found in its English
line; one still per shot in two passes (135 each) with fixes between. No voice, no full render or motion gate here: the Gemini key and the Drive
sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-30/01-1500-zheng-he-dhofar-1421.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-zheng-he-dhofar-1421/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-zheng-he-dhofar-1421/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 89.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-30/01-1500-zheng-he-dhofar-1421.md
4. cp films/01-1500-zheng-he-dhofar-1421/*.tsx output/pc/01-1500-zheng-he-dhofar-1421/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-zheng-he-dhofar-1421/project.json output/pc/01-1500-zheng-he-dhofar-1421/
   (If the project already existed before this commit, also copy the engine: cp skills/storybeyond-puppetcast/templates/remotion/src/engine/Puppet.tsx output/pc/01-1500-zheng-he-dhofar-1421/remotion/src/engine/)
5. touch output/pc/01-1500-zheng-he-dhofar-1421/.film-ready && tools/make_video.sh scripts/2027-01-30/01-1500-zheng-he-dhofar-1421.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: number words in the English lines are hyphenated ("twenty-one"); the timeline joins them ("twentyone") and the cues use that form. If
translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
