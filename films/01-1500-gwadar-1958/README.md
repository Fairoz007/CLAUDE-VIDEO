# Gwadar 1958 (01-1500-gwadar-1958): PuppetCast film files

Oman, Kalat and Pakistan, 1783-1958, 16:9, ~9.1 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-19/01-1500-gwadar-1958.md (17 scenes, 102 sentences = 104 voice parts, 987 words; Shorts A-C from scenes
3, 11 and 13; description with sources; thumbnail). Hook (frame 0): the Gwadar fort on the hammerhead shore, the red flag of
Muscat starting down its pole as Baloch fishermen watch; then 8 SEPT 1958, 174 YEARS, the map (Gwadar on the Makran coast,
Muscat across the sea), title. Then: 1783, Imam Ahmad bin Said's death and the failed bid of Sultan bin Ahmad and Saif; Sultan
sails east; Mir Nasir Khan of Kalat grants him Gwadar (~1784); gift or trust (both views); Gwadar as his base; 1792 ruler of
Muscat, the wali and guards, 1804, Said bin Sultan; Gwadar itself (hammerhead, mud and palm-frond houses, Baloch fishermen,
the fort); the British telegraph of the 1860s, steamers every two weeks, post office; Kalat's 1863 claim refused; 1895-1904
offers; 1914 oil and Sultan Taimur bin Faisal's reported offer; 1939; 1947 and Pakistan; the Omani island; 1954 USGS surveyor
Worth Condrick and the deep-water finding; four years of talks, Britain, Feroz Khan Noon and Viqar-un-Nisa Noon; the price
(three million dollars per the Qatar Digital Library, other figures elsewhere) and the terms; 7 Sept radio speech; 8 Sept
the red flag down and the green flag up, the last Omani wali and the new wali; 8 Dec 1958; the legacy; the close.
Files: gwkit.tsx (this film's cast and sets: Sultan bin Ahmad, Saif, the Imam, Mir Nasir Khan and a later khan, Baloch
fishermen, women and children, the walis, young Said bin Sultan, Sultan Taimur, Sultan Said bin Taimur, a British officer and
telegraph clerk, Worth Condrick, Feroz Khan Noon, Viqar-un-Nisa Noon, a British diplomat, Karachi officials, radio listeners,
a Baloch soldier of Oman; the Gwadar fort with the red flag that lowers and the Pakistani flag that rises on the same pole,
the hammerhead headland, fishing boats and net, telegraph poles, steamer, radio, microphone, surveyor's level, port cranes,
the regional map with routes, the telegraph line, Pakistan filling green and the Gwadar dot), gwshots.tsx (templates: Shore,
GMap, Sail, Court, Mount, Cliff, Deal, GTitle), sushots/sukit/shots + bbkit/duwkit/fjkit/zzkit/qkit.tsx (the Al-Sultanah kit
reused: Inside majlis, Port at Muscat, Card), Video.tsx (104 parts, 174 shots, timed by part and cue word, so it follows the
real voice; all 184 cue words checked), project.json (36 sound beds and 116 effects, free, made in code), en_subtitles.txt
(English line per voice part, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check clean, cue check, two still passes (174 + 17 stills) plus a
fix pass (the hammerhead map, map edges, late number cards, overlapping cards, the surveyor's camera, the radio studio, the
agreement sheet, the opening crowd). No voice, no full render, no motion gate here: the Gemini key and the Drive sign-in are
only on the PC (render.sh runs the flash and motion gates). Stills sheet (Fairoz's project files): story-beyond/long-gwadar-1958/.
Note: the Arabic splits two sentences at their question marks (scene 3 and scene 17), so there are 104 parts, not 102;
en_subtitles.txt already follows that.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-19/01-1500-gwadar-1958.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-gwadar-1958/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-gwadar-1958/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-19/01-1500-gwadar-1958.md
4. cp films/01-1500-gwadar-1958/{shots,bbkit,duwkit,fjkit,zzkit,qkit,sukit,sushots,gwkit,gwshots,Video}.tsx output/pc/01-1500-gwadar-1958/remotion/src/film/
   cp films/01-1500-gwadar-1958/project.json output/pc/01-1500-gwadar-1958/
5. touch output/pc/01-1500-gwadar-1958/.film-ready && tools/make_video.sh scripts/2027-01-19/01-1500-gwadar-1958.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
If the real voice splits the sentences differently (a part count other than 104), step 2 stops at its assert: then align
en_subtitles.txt to voice/<stem>/timeline.json first.
