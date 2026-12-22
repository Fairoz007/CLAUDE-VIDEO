# The Battle of Diu 1509 (01-1500-diu-1509): PuppetCast film files

Arab and Indian Ocean history, 1498-1517, 16:9, ~11 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-25/01-1500-diu-1509.md (20 scenes, 125 sentences, ~1,155 words; Shorts A-C with hooks; description with five
sources; thumbnail). Hook (frame 0): Diu harbour, the Mamluk line lashed together under the fortress, Portuguese sails on the horizon,
DIU 3 February 1509; the map, INDIAN OCEAN LOST; 18 ships; the father in black, the locket, REVENGE; the title. Then: the open sea of the
merchants, the Red Sea spice road (Calicut, Aden, Jeddah, Suez, Cairo, Alexandria, Venice), Mamluk customs; 1498 and the cartaz, ships
seized, pilgrims afraid; letters to Cairo (the Zamorin, the merchants, al-Ghawri, Venice); timber across the desert, Venetian
shipwrights at Suez, Amir Husayn al-Kurdi, the fleet reaches Diu in 1507; Malik Ayyaz (said to be a slave of Russian origin, SOLD,
admiral of Gujarat, the trader's scale); Chaul March 1508, Lourenço's ship sinks at the harbour mouth (the ship only, a floating hat),
VICTORY letter; the father in Cochin, ~60, the chick and the rooster ("يُروى"), REVENGE; Albuquerque, December 1508, REFUSED, +1 YEAR;
the road north, Dabul (the living flee; never shown), the news runs ahead; Ayyaz's prisoners and letters, OPEN SEA vs HARBOUR, the
ships lashed; the two forces (18 ships, ~800 + 400 from Cochin; 100+ ships and boats, ~450 Mamluks, thousands from Gujarat, Turks,
Nubians, Ethiopians, Venetian gunners); 2 February, four groups, 11:00 AM, the skipping balls, WATERLINE; the Espírito Santo grapples
the amir's ship, a helmet rolls, the Rei Grande looms, the banner leans; the Flor de la Mar across the channel, 600+ shots, galleys
stuck, archers in the crow's nest, boats fleeing, Calicut's boats turn away, the last ship sinks at dusk; 32 vs 1,700+, empty water and
planks, Husayn's boat with 22 men at night; the prisoners' killing told on a dark card with crossed swords (never shown); Ayyaz returns
the prisoners, 300,000 gold coins, the trade agreement, the fort plan rolled up (NOT YET), 1522; Goa 1510, Malacca 1511, Hormuz 1515, the
spice road round Africa, 1517 Ottomans in Cairo; Almeida leaves, the Cape (no date, no fight shown), Jeddah 1517, ACCOUNTS DIFFER,
Ayyaz dies in peace; the close: empty harbour, free sails, the scale, Muscat 1650, the father lowers his head; the title.

Respect: no prophets or companions; no bodies, no wounds; deaths and the killing of prisoners told in calm lines and never shown;
Almeida's line told as "يُروى"; Ayyaz's origin as "يقال"; disputed numbers as "تقول المصادر"; Husayn's end as "accounts differ".

Files: dikit.tsx (new: cast Almeida in black and in armour, Lourenço, al-Ghawri, Husayn, Malik Ayyaz young / governor / old, Venetian
envoy / shipwright / gunner, Mamluk soldiers mm0.., Gujarati fighters gj0.., archers ar0.., Cochin fighters nr0.., Portuguese soldiers
ps0.., Diu townspeople dt0..; sets: the oared galley with green banner, the Diu fortress, lashing ropes, the skipping ball, a floating
hat, the locket, the chick and the rooster, the trader's scale; map pins Diu, Chaul, Dabul, Cochin, Cannanore, Suez, Alexandria, Jeddah,
Goa and routes for the Red Sea spice road, Suez to Diu, Cochin to Diu, the spice road round Africa), dishots.tsx (new templates:
DHarbour, DDeck, DProp), ibkit/ibshots (Ibn Majid), gskit/gsshots (Ganj-i-Sawai), sukit/sushots (Al-Sultanah), shots/bbkit/bskit/
duwkit/fjkit/qkit/zzkit (earlier kits, unchanged), Video.tsx (136 shots, one or two per sentence, timed by part and cue word, so it
follows the real voice), project.json (21 beds: sea, surf, water, room, wind and a battle wind; 173 effects: whooshes on scene
changes, hits on numbers, pops on names, stamps, ticks on tags, cannon thunder on broadsides, splashes on the skipping balls, wood and
creak on the grapples, blades on the boarding, chimes on gold, a bell at Diu, rises on the title; all free, made in code by sfx.py),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line; no
shot under 1.25 s; one still per shot (136) plus a fix pass and a final 36-still sheet. No type checker in the kit; no voice, no full
render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-25/01-1500-diu-1509.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-diu-1509/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-diu-1509/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 125.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-25/01-1500-diu-1509.md
4. cp films/01-1500-diu-1509/*.tsx output/pc/01-1500-diu-1509/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-diu-1509/project.json output/pc/01-1500-diu-1509/
5. touch output/pc/01-1500-diu-1509/.film-ready && tools/make_video.sh scripts/2027-01-25/01-1500-diu-1509.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
