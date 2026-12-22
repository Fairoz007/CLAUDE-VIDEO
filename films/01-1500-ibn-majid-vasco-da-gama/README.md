# Ahmad ibn Majid (01-1500-ibn-majid-vasco-da-gama): PuppetCast film files

Gulf and Indian Ocean history, c. 1421-1500 and the later debate, 16:9, ~10.9 min (silent estimate at 2 words a second; the real
voice sets the length). Script: scripts/2027-01-22/01-1500-ibn-majid-vasco-da-gama.md (20 scenes, 109 sentences, ~1,190 words;
Shorts A-C from scene 5, scenes 14-15 and scenes 10-11; description with sources; thumbnail).
Hook (frame 0): Malindi at dawn, three Portuguese ships with red-cross sails, a rowing boat already carrying the pilot out to the
flagship; MALINDI, April 1498; 23 days at sea; the Indian mountains rising; cannon smoke; the old navigator at night with his
board raised to the Pole Star, name card AHMAD IBN MAJID; LION OF THE SEA; BETRAYAL?; the title.
Then: Julfar on the map and its harbour; birth (1421-1432, sources differ); father and grandfather, MU'ALLIM; al-Hijaziyya 1,000+
verses; the boy on deck, age 17; owner vs the man who knows the way; the Indian Ocean routes (Julfar, Hormuz, Calicut, Aden,
Muscat, Malindi, Kilwa, Sofala, Malacca) and the monsoon arrows; MAWSIM to MONSOON; night: the 32-point star ring, the kamal close
up (POLE STAR, ISBA'), the star climbing with an inset map; the study, ~40 works, KITAB AL-FAWAID c. 1490, pages; verses on deck,
sailors praying at dawn; Lion of the Sea; old age; Portugal, the spice road through Cairo and Venice, Dias 1488 in a storm at the
Cape, fog; July 1497, four ships, Vasco da Gama; the route round Africa; Mombasa hostile; Malindi, the Sultan (respectful), gifts,
flags; the pilot sent; WHO WAS HE?; MALEMO CANA = MU'ALLIM, Gujarat, thought Christian, the instruments, his own board; 24 April
crossing with the monsoon, 23 days, May 1498; Calicut, the Zamorin, pepper, the gifts that impressed no one; the road home, ROUTE
FOUND; the guns after 1500, a merchant dhow under smoke (crew rowing away, nobody hurt on screen), the CARTAZ pass, Albuquerque
1507 at Muscat and Hormuz, a Portuguese fort; WHO OPENED THE DOOR?; al-Nahrawali (a plain scholar at a desk, 70+ years later),
AL-BARQ AL-YAMANI, his account (the captain and the old sailor talking: no drinking shown), ONE ACCOUNT; 1922 Gabriel Ferrand,
MALEMO CANA / IBN MAJID: SAME MAN?, papers and a school chart, TRAITOR?; the defence: 1 his age, 2 a Gujarati, his name never
appears, 3 his own poem al-Sufaliyya, the Memorandum book (book only, no person), VERY UNLIKELY; knowledge passing port to port,
the chain of sailors; the manuscripts in Paris, three volumes 1921-1928, Shumovsky 1957; Julfar's ruins, A STORY, a street sign
and school, a fictional starship (no logo); the close answers the hook: the boat at dawn, NAME UNKNOWN, the old man with his
book, a young sailor raising the board, the title.
Files: ibkit.tsx (this film's cast and sets: Ibn Majid as a boy, young man, master and old man; father; grandfather; ship owner;
Julfar crews; Swahili townsmen; Vasco da Gama; Dias; Albuquerque; a Lisbon official; Portuguese crews; the Sultan of Malindi; the
Gujarati pilot; the Zamorin; al-Nahrawali; Ferrand; Shumovsky; a historian; Julfar, Calicut and Lisbon skylines; Julfar's ruins;
the kamal; the 32-point star ring; manuscripts; book covers; the verse scroll; the cartaz; a street sign; a starship; world map
pins and routes, a South-East Asia patch and monsoon arrows), ibshots.tsx (templates: IPort, ISea, Night, IRoom, IMap, IObj,
ITitle), gskit/gsshots/shots/sukit/bbkit/bskit/duwkit/fjkit/qkit/sushots/zzkit.tsx (the Ganj-i-Sawai, Al-Sultanah, Fort Jesus and
other kits reused: fig, GanjShip, Puff, the world map, CoralHouse, Card), Video.tsx (109 parts, 142 shots, timed by part and cue
word, so it follows the real voice; all cue words checked against the estimated timeline), project.json (21 sound beds and 121
effects, free, made in code), en_subtitles.txt (English line per voice part, same order: no Gemini translation call needed),
metadata.md.
Checked in the cloud on an estimated (silent) timeline: cue check, two still passes (40 + 104) plus a fix pass and a final pass
(the rowing boat made bigger and put on the water, lower Indian mountains, a bigger kamal, text overlaps moved, the spice route
timing, the school chart, the two name plates). No voice, no full render, no motion gate here: the Gemini key and the Drive
sign-in are only on the PC (render.sh runs the flash and motion gates). Stills sheets (Fairoz's project files):
story-beyond/long-ibn-majid-vasco-da-gama/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-22/01-1500-ibn-majid-vasco-da-gama.md
   (if voice/01-1500-ibn-majid-vasco-da-gama/ holds the cloud's silent estimate, it is replaced because the report says estimate)
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-ibn-majid-vasco-da-gama/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-ibn-majid-vasco-da-gama/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-22/01-1500-ibn-majid-vasco-da-gama.md
4. cp films/01-1500-ibn-majid-vasco-da-gama/*.tsx output/pc/01-1500-ibn-majid-vasco-da-gama/remotion/src/film/
   cp films/01-1500-ibn-majid-vasco-da-gama/project.json output/pc/01-1500-ibn-majid-vasco-da-gama/
5. touch output/pc/01-1500-ibn-majid-vasco-da-gama/.film-ready && tools/make_video.sh scripts/2027-01-22/01-1500-ibn-majid-vasco-da-gama.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, tools/deliver.py to Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
If the real voice splits the sentences differently (a part count other than 109), step 2 stops at its assert: then align
en_subtitles.txt to voice/<stem>/timeline.json first. checkcues.py expects a LIST in Video.tsx; this film uses beats (like
Ganj-i-Sawai and Er-Rahmani), so its cue check was done by reading the beats. Note: number words in the English lines are
hyphenated ("twenty-three"), which the timeline joins as one word ("twentythree"); the cues use that form.
