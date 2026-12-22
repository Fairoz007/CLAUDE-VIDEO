# The Sohar voyage, 1980-1981 (01-1500-sohar-voyage-1980): PuppetCast film files

Omani and Indian Ocean history, 16:9, ~11.9 min (silent estimate at about 1.75 Arabic words a second; the real voice sets the
length). Script: scripts/2027-01-27/01-1500-sohar-voyage-1980.md (20 scenes, 103 sentences, ~1,100 words; Shorts A-C with hook
titles; description with six sources; thumbnail).
Hook (frame 0): the two-masted sewn ship in a night storm, men on deck, 4:00 AM; the main yard snapping; 0 NAILS on the stitched
hull; the stitches going in; 9,600 KM on the map Oman to China; a tale picture (the roc); 1981; SOHAR; a question card; the title.
Then: old Sohar harbour (THE HALLWAY OF CHINA, al-Muqaddasi), dates, frankincense and horses out, silk, porcelain and spices in;
Abu Ubayda (8th century) and the old road to Canton; Sindbad told as tales (storyteller, whale island, the roc, 7 VOYAGES, BORN IN
SOHAR? NOT PROVEN), the scale TALE / TRUTH; Tim Severin (plain cartoon figure), the leather boat in the Atlantic, the sketch, the
ministry letter with a royal seal (Sultan Qaboos not drawn); how sewn ships were built: the old page, the seam stitched like cloth,
NOTHING LEFT; south India: the elephant and the log, coconut fibre soaked in seawater, 640 KM of rope, 75,000 husks, the wadding
swelling; the Sur yard: Omani and Indian builders, the master builder from Minicoy (not named), the hull growing, 26 M, two masts,
cotton sails, NO ENGINE, 7 MONTHS; the crew (about 25, Omani sailors, scientists, cameramen, doctor, cook), the kamal and the Pole
Star; 21 NOV 1980 at Sur, the navy escort; heavy and slow, the sail, ropes and bailing; the north-east monsoon to Calicut; Galle
(Serendib, the rubies tale); January 1981; the doldrums (glass sea, 30 days, jars emptying, dates, rice and fish, tension, the ropes
held); sharks (fins, 15 in 15 minutes, the diver and the shark: nobody hurt); the storm at 4:00 AM, the yard snapping, the broken
yard on deck, NO PORT, the spare sail raised at dawn; Sabang; the Strait of Malacca (ship traffic, tankers, a giant bow at night,
the flashing light, A LIGHTHOUSE?); Singapore; the South China Sea (PIRATES? TYPHOONS?), the south-west monsoon, an old dhow on the
same line; Canton (Guangzhou) July 1981, 9,600 KM, the welcome with flags and drums, a minister (plain figure, not named),
FRIENDSHIP, the old mosque's plain minaret; no voyage back, lifted onto a ship in Hong Kong, the road home; the Muscat roundabout
near Al Bustan Palace with cars; the question; the Belitung wreck (1998, 9th century, SEWN WITH ROPE, 10,000s of bowls, the road
west), PROOF with the Sohar's shadow above; the Jewel of Muscat (2010, Oman to Singapore, 30 YEARS); the empty chair (Tim Severin
1940-2020, no figure), the roundabout at dusk, NOT ONE NAIL, the road, the tale book closing, the ship at dawn, the title.

Respect: no living person drawn (crew, builders and the Chinese minister are plain unnamed figures); Sultan Qaboos shown only as a
seal on a letter; Sindbad as tales ("يقال" for the Sohar birthplace saying); sharks: nobody hurt, no blood; disputed dates by month.

Files: sokit.tsx (new: cast Severin, al-Muqaddasi, Abu Ubayda, storyteller, Sindbad (tale figure), ministry official, master
builder, doctor, scientist, cameraman, cook, Chinese minister, gs0.. Sur workers in green smocks, in0.. Indian craftsmen, cn0..
Chinese welcomers, wx0.. crew; sets: SoharShip (sewn two-master: build frame, calm sails, the yard snap, spare sail, flashing light,
furled for the monument), Seam (stitching and swelling), Elephant with log, Coils, Husks, Tanker, Boxer (container ship), Patrol
(navy), Singapore and Canton skylines, Roundabout with cars, Fins, Shark, Diver, Wreck with bowls, TalePic (whale, roc, rubies),
SealLetter; map: China, Hainan, Borneo, Java, Belitung, Luzon, Taiwan patches, pins Sur, Sohar, Muscat, Galle, Sabang, Singapore,
Canton, Hong Kong, Belitung, Basra, Siraf, routes leg1-leg5, voyage, oldroad, home, jewel, wreckway), soshots.tsx (new templates:
SSea, SDeck, SYard, SForest, SPortM, SRound, SDeep, SObj, SMap, STitle), ibkit/ibshots and the older kits they use (Ibn Majid,
Ganj-i-Sawai, Al-Sultanah, Fort Jesus: IPort, IRoom, Night, Card, WorldMap, fig), Video.tsx (103 parts, 123 beats cut to 167 shots:
any shot over 6.8 s is split and its second half is the same set from another camera; timed by part and cue word, so it follows
the real voice), project.json (20 beds: rain, surf, room, wind, sea, water; 178 effects: whooshes on scene changes, hits on numbers,
pops on names, ticks on tags and stitches, stamps, creak + wood + thunder on the yard snap, thunder in storms, hammers in the yard,
splashes underwater, gulls, drums at Canton, a chime, rises on the title; all free, made in code by sfx.py), en_subtitles.txt
(English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line;
no shot under 1.5 s; one still per shot (167), a fix pass (16) and a final sheet (35). No type checker run; no voice, no full
render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-27/01-1500-sohar-voyage-1980.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-sohar-voyage-1980/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-sohar-voyage-1980/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 103.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-27/01-1500-sohar-voyage-1980.md
4. cp films/01-1500-sohar-voyage-1980/*.tsx output/pc/01-1500-sohar-voyage-1980/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-sohar-voyage-1980/project.json output/pc/01-1500-sohar-voyage-1980/
5. touch output/pc/01-1500-sohar-voyage-1980/.film-ready && tools/make_video.sh scripts/2027-01-27/01-1500-sohar-voyage-1980.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: number words in the English lines are hyphenated ("twenty-six"); the timeline joins them ("twentysix") and the cues use that
form. If translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
