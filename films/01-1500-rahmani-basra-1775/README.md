# Er-Rahmani 1775 (01-1500-rahmani-basra-1775): PuppetCast film files

Gulf and Omani history, 1773-1780, 16:9, ~9 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-20/01-1500-rahmani-basra-1775.md (20 scenes, 102 parts, 963 words; Shorts A-C from scenes 11-12, 6+8 and 16+18;
description with sources; thumbnail). Hook (frame 0): night on the Shatt al-Arab, the big Omani ship er-Rahmani already
driving at the iron chain across the river, sparks as the bow meets it; then AUTUMN 1775, besieged Basra, the sea route from
Muscat (1000+ KM), the ship's name card, title. Then: Basra (Tigris and Euphrates, palms, the quay, Ottoman, Sulaiman Agha);
the 1773 plague; Karim Khan Zand in Shiraz (Vakil, not shah) and his brother Sadiq Khan (30,000 men, as reported); spring 1775
the crossing, the Bani Ka'b boats at night, 1,500 soldiers, Sulaiman stays, April 1775 the city shut; the English factory's
two ships fight, then leave; months of hunger, bread prices, the Baghdad relief driven back; the Ottomans turn to Imam Ahmad
bin Said in Muscat (Sohar, 1740s; the promised subsidy); why the Imam helps; his son Hilal (as told); the fleet passes
Bushehr on 11 Sept 1775 (10 large + ~70 small); the Persian chains and bank batteries, logs that broke them 2-3 times; Ibn
Ruzayq's account: er-Rahmani breaks the chain; the run between the banks; the sails reach Basra; "10,000 men?" (Ibn Ruzayq,
not in other sources); two accounts (Ibn Ruzayq's victory vs the English records' "delayed the fall"); 16 April 1776 the
surrender, the Persian flag, Sulaiman to exile in Shiraz; Sultan Abdul Hamid I, the kaftan (1779 letter), the yearly sum to
Sultan bin Ahmad and Said bin Sultan; 1779 Karim Khan dies, the Persians leave, Sulaiman returns and governs Baghdad and
Basra 1780-1802 (Sulaiman the Great); what remained; the close, which answers the hook.
Files: bskit.tsx (this film's sets: flags om/ot/pe/en, the ghanja er-Rahmani, Ka'b gallivats, the iron chain on floats that
parts on cue, sparks, bank batteries, logs, Basra's wall with towers, gate, minaret and palms, the Gulf map with pins,
routes and the Persian spread, Ibn Ruzayq's book, the kaftan, a coin chest, the gate key, sacks), bsshots.tsx (templates:
River, City, Street, Quay, Court, GMap, Obj, BTitle, ODeck, Road), bbkit.tsx (cast: Persian and Ottoman soldiers, Basra
townspeople, Omani sailors, Karim Khan, Sadiq Khan, Sulaiman Agha young and old, Imam Ahmad bin Said, Hilal, Ibn Ruzayq,
Sultan Abdul Hamid I, a pasha, the English agents, Sultan bin Ahmad, Said bin Sultan), shots/fjkit/duwkit.tsx (the Fort
Jesus kit reused: Room majlis, Card, Battle), Video.tsx (102 parts, 157 shots, timed by part and cue word, so it follows the
real voice; all cue words checked), project.json (20 sound beds and 110 effects, free, made in code), en_subtitles.txt
(English line per voice part, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: cue check, two still passes (119 + 157 stills) plus a fix pass (the
chain made thicker and light at night, bigger ship, fewer foreground palms, lighter smoke, rocks on the road, map labels sized
to the zoom). No voice, no full render, no motion gate here: the Gemini key and the Drive sign-in are only on the PC
(render.sh runs the flash and motion gates). Stills sheets (Fairoz's project files): story-beyond/long-rahmani-basra-1775/.
Note: the Arabic splits one sentence at its question mark (scene 15), so there are 102 parts; en_subtitles.txt follows that.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-20/01-1500-rahmani-basra-1775.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-rahmani-basra-1775/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-rahmani-basra-1775/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-20/01-1500-rahmani-basra-1775.md
4. cp films/01-1500-rahmani-basra-1775/{shots,bbkit,duwkit,fjkit,bskit,bsshots,Video}.tsx output/pc/01-1500-rahmani-basra-1775/remotion/src/film/
   cp films/01-1500-rahmani-basra-1775/project.json output/pc/01-1500-rahmani-basra-1775/
5. touch output/pc/01-1500-rahmani-basra-1775/.film-ready && tools/make_video.sh scripts/2027-01-20/01-1500-rahmani-basra-1775.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
If the real voice splits the sentences differently (a part count other than 102), step 2 stops at its assert: then align
en_subtitles.txt to voice/<stem>/timeline.json first. checkcues.py expects a LIST in Video.tsx; this film uses beats (like
Fort Jesus and Gwadar), so its own cue check was done by reading the beats.
