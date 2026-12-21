# Zanzibar 1896 (01-1500-zanzibar-war-1896): PuppetCast film files

Omani and East African history, 16:9, ~10.3 min (estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-14/01-1500-zanzibar-war-1896.md (20 scenes, 119 sentences, Shorts A-C from scenes 13, 15, 17,
description with sources, thumbnail). Hook: "a whole war began at nine and was over before ten" over warships already
firing, then a clock running 9:30 to 9:38. Then: Zanzibar and its cloves, Sayyid Said's capital, the 1856 split into two
Busaidi sultanates, Britain (1873) and Germany, the 1890 protectorate and its rule on sultans, Hamad bin Thuwaini (1893),
Khalid bin Barghash's first try, Hamad's sudden death (25 Aug 1896; the poison rumour told as never proven), Khalid in the
palace, Cave and Mathews, Captain Saleh and about 2,800 men, the Kaiser's field guns, the ships and Admiral Rawson, the
royal salute, the 9:00 ultimatum, 8:55 "prepare for action", 9:02 fire, the yacht Glasgow sunk, the fire, the flag
shot down at about 9:40 (38, 40 or 45 minutes), about 500 Zanzibari dead and wounded (told, never shown: people flee
through smoke), Khalid in the German consulate and out by its garden gate, exile and death in Mombasa 1927, the 300,000
rupee bill, slavery abolished, the House of Wonders and the clock tower, 67 years of protectorate.
Files: zzkit.tsx (this film's sets: the seafront palace with wooden balconies, harem wing, lighthouse and House of
Wonders, burn/hit/flag-fall/demolish/clock/lit; 1890s steel warships that fire; the wooden yacht Glasgow that fires,
sinks with masts showing and raises a British flag; clock face; Zanzibar, British, ensign and German flags; clove trees;
the German consulate with its gate), zzshots.tsx (templates: Shore, Square, Steel, Clock, Cloves, Gate, ZTitle),
shots.tsx + fjkit.tsx + bbkit.tsx + duwkit.tsx (Fort Jesus kit, reused: Room, EMap, Card, Prop, Town; the map has new
pins and routes, bbkit has the 1896 cast: Khalid, Hamad, Hamoud, Barghash, Sayyid Said, Saleh, Cave, Mathews, Rawson,
Rodd, the German consul, British sailors `jack`, askaris), Video.tsx (119 sentences, about 150 shots, timed by part and
cue word, so it follows the real voice), project.json (20 sound beds and 78 effects, free, made in code),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: two still passes (300 stills) plus fixes (ship size, yacht
framing, gun flash, card timing, flag and number placement). No voice, no full render here: the Gemini key and the
Drive sign-in are only on the PC. Stills sheet (Fairoz's project files): story-beyond/long-zanzibar-war-1896/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-14/01-1500-zanzibar-war-1896.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-zanzibar-war-1896/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-zanzibar-war-1896/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-14/01-1500-zanzibar-war-1896.md
4. cp films/01-1500-zanzibar-war-1896/{bbkit,duwkit,fjkit,shots,zzkit,zzshots,Video}.tsx output/pc/01-1500-zanzibar-war-1896/remotion/src/film/
   cp films/01-1500-zanzibar-war-1896/project.json output/pc/01-1500-zanzibar-war-1896/
5. touch output/pc/01-1500-zanzibar-war-1896/.film-ready && tools/make_video.sh scripts/2027-01-14/01-1500-zanzibar-war-1896.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
