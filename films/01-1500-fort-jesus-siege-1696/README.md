# Fort Jesus 1696-1698 (01-1500-fort-jesus-siege-1696): PuppetCast film files

Omani and East African history, 16:9, ~10.7 min (estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-13/01-1500-fort-jesus-siege-1696.md (20 scenes, 122 sentences, Shorts A-C, description with
sources, thumbnail). Hook: the Portuguese relief fleet reaches Mombasa in December 1698 and sees Oman's red flag on the
fort; the siege had ended seven days earlier. Then: the Swahili coast and the Portuguese (1498), Fort Jesus built
1593-1596 by Cairati, Yusuf ibn al-Hasan takes it in 1631, Oman frees Muscat (1650) and raids Mombasa (1660), Imam Saif
bin Sultan's siege from 13 March 1696 (50-70 Portuguese soldiers, Sheikh Daud of Faza, Queen Fatuma's three supply
ships burned, hunger and disease, relief Sept and Dec 1697), by Dec 1698 the captain, nine men and a priest, the fort
taken 13 Dec 1698, the relief fleet seven days late, the 1699 and 1701 fleets lost to disease and storm, the Omani coast,
the museum and UNESCO today. Deaths are told, never shown; the sick are shown seated under blankets.
Files: fjkit.tsx (this film's sets: Fort Jesus front view with corner bastions, building scaffold, gate, flag swap; the
rampart walk; Swahili coral houses; the Indian Ocean map with Muscat, the Swahili coast and Goa; the fort plan from
above; ladder, blanket, grain, tally, carvings), bbkit.tsx (cast: Portuguese soldiers and captains, Omani soldiers,
Imams Sultan bin Saif and Saif bin Sultan, Yusuf, Sheikh Daud, Queen Fatuma, Swahili men, women and children, Cairati,
the priest, the viceroy, visitors today), duwkit.tsx (kept for imports), shots.tsx (shot templates: Harbour, Walls,
Rampart, Yard, EMap, Town, Glass, SeaShip, Deck, Room, Prop, Card, Title, Close), Video.tsx (171 shots, one or two per
sentence, timed by part and cue word, so it follows the real voice), project.json (20 sound beds and 83 effects, free,
made in code), en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: two still passes (about 230 stills) plus fixes. No voice, no
full render here: the Gemini key and the Drive sign-in are only on the PC. Stills sheet (Fairoz's project files):
story-beyond/long-fort-jesus-1696/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-13/01-1500-fort-jesus-siege-1696.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-fort-jesus-siege-1696/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-fort-jesus-siege-1696/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-13/01-1500-fort-jesus-siege-1696.md
4. cp films/01-1500-fort-jesus-siege-1696/{bbkit,duwkit,fjkit,shots,Video}.tsx output/pc/01-1500-fort-jesus-siege-1696/remotion/src/film/
   cp films/01-1500-fort-jesus-siege-1696/project.json output/pc/01-1500-fort-jesus-siege-1696/
5. touch output/pc/01-1500-fort-jesus-siege-1696/.film-ready && tools/make_video.sh scripts/2027-01-13/01-1500-fort-jesus-siege-1696.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
