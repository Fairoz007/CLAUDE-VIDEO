# Ganj-i-Sawai 1695 (01-1500-ganj-i-sawai-1695): PuppetCast film files

Indian Ocean and Arabian Sea history, 1694-1696, 16:9, ~11.3 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-21/01-1500-ganj-i-sawai-1695.md (20 scenes, 122 sentences, 1,235 words; Shorts A-C from scenes 11-12, 18,
and 17 + 19; description with sources; thumbnail). Hook (frame 0): gold-hour Arabian Sea, the great Mughal ghanjah running right with
pilgrims at the rail, a dark three-master with a red flag already gaining from the left; ARABIAN SEA, late summer 1695; name card
GANJ-I-SAWAI; Aurangzeb; the hold and the 600,000 £ count; HENRY EVERY at his spyglass; the empire map; the title.
Then: Surat, the Gate of Mecca; the Hajj route to Mocha and Jeddah; the ship (Exceeding Treasure, 62 guns in some accounts, 400
guards, ~600 passengers); Aurangzeb and the Company factories; Every near Plymouth, the Charles II at Corunna, no wages; the mutiny
of May 1694, the Fancy (46 guns); around Africa, Cape Verde, Madagascar, the Johanna letter; Bab el-Mandeb, five pirate ships,
Thomas Tew, 440+ men; the fleet of ~25 slips past at night; the chase; the Fateh Muhammed and Abdul Ghaffar; 7 Sept 1695, captain
Muhammad Ibrahim; the broadside, the mainmast falls, a gun bursts on deck; boarding, 2-3 hours; Khafi Khan's account and the
captain's (two accounts); days of cruelty said once, never shown (only the living and a dropped cap and scarf); the treasure
(£325,000 Company vs £600,000 Mughal, 500,000 pieces, Reunion, £1,000 a man); Surat's anger, the Company men locked up, factories
closed; reparations, "enemies of mankind", the £500 then £1,000 poster, the first global manhunt; Nassau, Governor Trott, the
"Henry Bridgeman" letter, £860 + ivory and powder; 24 caught; the Sea Flower to Ireland, gone; the Devon story told as a story;
the London stage vs Surat; the close, which answers the hook.
Files: gskit.tsx (this film's cast and sets: pilgrims, Mughal guards, captain Muhammad Ibrahim, Aurangzeb, Khafi Khan, Abdul
Ghaffar, the governor of Surat, Company clerks, Sir John Gayer, pirates, Henry Every young / captain / old, Thomas Tew, Governor
Trott, judge, crier, actor; the Mughal green flag, the Company stripes, the plain red flag; the great ghanjah with a falling
mainmast, a bursting gun and a flag that comes down; the Fancy with broadsides; gun smoke, flashes ramped; grapples; Surat, Mocha,
Corunna, Nassau, Irish hills and mist; coins, heaps, jewels, the WANTED poster, the Johanna letter on its post, a sealed farman,
the dropped cap and scarf, the snapping thread, bales, the spyglass ring; extra world-map pins and routes, Ireland and the Mughal
empire glow), gsshots.tsx (templates: Chase, GDeck (also the pirate deck with pdeck, and the hold), Harbour, Room, GMap, Obj,
GTitle), shots/bbkit/bskit/duwkit/fjkit/qkit/sukit/sushots/zzkit.tsx (the Al-Sultanah and Er-Rahmani kits reused: Card, act,
words, the Sultanah hull, the world map, Sloop, Musket, Sword, CoinChest, Book, Tusks), Video.tsx (122 parts, 159 shots, timed by
part and cue word, so it follows the real voice; all 242 cue words checked), project.json (23 sound beds and 137 effects, free,
made in code), en_subtitles.txt (English line per voice part, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: cue check, two still passes (159 + 159 stills) plus fix passes (map zooms
and pin sizes, softer gun smoke, the spyglass ring, cut-off titles and stamps shortened, a square-rigged pirate deck, grieving
passengers in the night shots). No voice, no full render, no motion gate here: the Gemini key and the Drive sign-in are only on the
PC (render.sh runs the flash and motion gates). Stills sheets (Fairoz's project files): story-beyond/long-ganj-i-sawai-1695/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-21/01-1500-ganj-i-sawai-1695.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-ganj-i-sawai-1695/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-ganj-i-sawai-1695/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-21/01-1500-ganj-i-sawai-1695.md
4. cp films/01-1500-ganj-i-sawai-1695/*.tsx output/pc/01-1500-ganj-i-sawai-1695/remotion/src/film/
   cp films/01-1500-ganj-i-sawai-1695/project.json output/pc/01-1500-ganj-i-sawai-1695/
5. touch output/pc/01-1500-ganj-i-sawai-1695/.film-ready && tools/make_video.sh scripts/2027-01-21/01-1500-ganj-i-sawai-1695.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, tools/deliver.py to Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
If the real voice splits the sentences differently (a part count other than 122), step 2 stops at its assert: then align
en_subtitles.txt to voice/<stem>/timeline.json first. checkcues.py expects a LIST in Video.tsx; this film uses beats (like
Er-Rahmani and Al-Sultanah), so its cue check was done by reading the beats.
