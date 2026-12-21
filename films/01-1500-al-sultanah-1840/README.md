# Al-Sultanah 1840 (01-1500-al-sultanah-1840): PuppetCast film files

Oman, Zanzibar and the United States, 16:9, ~10.9 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-17/01-1500-al-sultanah-1840.md (20 scenes, 120 sentences, 1181 words, Shorts A-C from scenes 5-6,
13 and 17, description with sources, thumbnail). Hook (frame 0): the New York pier on 30 April 1840, a crowd in tall hats
and bonnets, the three-masted Sultanah with the red flag of Muscat gliding in; then the envoy on deck, the 87-day route on
the world map, FIRST ARAB ENVOY, title. Then: Sayyid Said (1806, ~50 years, Muscat to Zanzibar, the fleet); cloves and the
Salem traders; Edmund Roberts and the treaty (21 Sept 1833, lowest duties); USS Peacock on the reef off Masirah (25 Sept 1835),
guns overboard, the boat to Muscat; the Sultanah's help at Ras Al Hadd and the Omani divers who raised the guns; the 1839
New York firm and the idea; Ahmad bin Na'aman Al Kaabi (c. 1784, the logbook in Muscat); cargo and gifts; 23 Dec 1839, Zanzibar,
50+ men, the English captain, no Suez; the Cape, Saint Helena (Napoleon, 1821); 87 days; Rector Street, the crowd, the Herald and
the police; the envoy's English declaration, Mooney's portrait (Peabody Essex Museum); Navy Yard, train, reception, the Navy's
repair; the market and the small profit; Van Buren's gifts and Congress, the horse auction, the pearls stolen and found, the
Smithsonian carpet; the return gifts, 7 Aug 1840, the American captain; Zanzibar 8 Dec 1840; legacy.
Files: sukit.tsx (this film's cast and sets: New Yorkers of 1840 with tall hats and bonnets, Omani crew, the envoy, Sayyid Said,
Roberts, captains, painter, governor, vice president, police, Van Buren, senators, divers; the Sultanah three-master with the
Muscat flag (also the USS Peacock with the US flag of 1840), rowboat, New York brick waterfront, masts, pier, steam train,
chandelier, mirror, Colt, sacks, tusks, carpet, pearls, logbook and ledger, easel with the portrait, museum frame, barge, reef,
sea gun, world map with the outward and homeward routes), sushots.tsx (templates: Port, Voyage, Under, WMapS, Inside, Show,
Rail, Deck2, STitle), shots.tsx + bbkit/duwkit/fjkit/zzkit/qkit.tsx (the Al Wajbah kit reused: Card, act, words, Horse,
Sword, Sheet, Letter, CloveTree, CoralHouse), Video.tsx (120 sentences, 129 shots, timed by part and cue word, so it follows the
real voice; all 233 cue words checked), project.json (62 sound beds and 130 effects, free, made in code), en_subtitles.txt
(English line per sentence, same order: no Gemini translation call needed), metadata.md.
Engine: one hat added to the skill's Puppet (`tophat`, additive) in skills/storybeyond-puppetcast/templates/remotion/src/engine/
Puppet.tsx on main, so new_video.py copies it.
Checked in the cloud on an estimated (silent) timeline: type check clean, cue check, two still passes (231 + 120 stills) plus a
fix pass (crowded labels on maps, cut-off feet in close room shots, the empty portrait, stamps over dates, small gift props).
No voice, no full render, no motion gate here: the Gemini key and the Drive sign-in are only on the PC (render.sh runs the
flash and motion gates). Stills sheets (Fairoz's project files): story-beyond/long-al-sultanah-1840/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-17/01-1500-al-sultanah-1840.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-al-sultanah-1840/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-al-sultanah-1840/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-17/01-1500-al-sultanah-1840.md
4. cp films/01-1500-al-sultanah-1840/{shots,bbkit,duwkit,fjkit,zzkit,qkit,sukit,sushots,Video}.tsx output/pc/01-1500-al-sultanah-1840/remotion/src/film/
   cp films/01-1500-al-sultanah-1840/project.json output/pc/01-1500-al-sultanah-1840/
5. touch output/pc/01-1500-al-sultanah-1840/.film-ready && tools/make_video.sh scripts/2027-01-17/01-1500-al-sultanah-1840.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
