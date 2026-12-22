# The Qarmatians 930 (01-1500-qarmatians-black-stone-930): PuppetCast film files

Gulf and Islamic history, 16:9, ~10 min (silent estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-24/01-1500-qarmatians-black-stone-930.md (20 scenes, 115 sentences, ~1,090 words, Shorts A-C with hooks,
description with five sources, thumbnail). The Qarmatian state of Hajar / al-Ahsa (Abu Sa'id al-Jannabi, 899), Abu Tahir (aged 16
in 923), Basra 923, the Hajj caravans 924-927, Kufa and its iron gates, the Mahdi expected in 928, then 11 January 930 (day of
Tarwiyah, 317 AH): the pledge of safety broken in Mecca, the door removed, the Maqam saved, the Black Stone taken to Hajar; Banu
Hudhayl's ambush; the Abbasid and Fatimid demands; the motives as historians' views; the false Mahdi of 931; peace in 939; Abu
Tahir dies 944; 339 AH / 951 the sack in the Kufa mosque with its note, seven pieces, the silver frame; the Uyunids.

Respect: the Kaaba is shown only from outside and at a distance; no prophets or companions; the killings are told in calm lines and
never shown (the living flee, the courtyard is shown empty, dropped sandals); no bodies; motives given as historians' views;
legends (the floating test, the camels) told as legends.

Files: qmkit.tsx (new: the Kaaba from outside with door / waterspout / corner stone in-crack-gone-frame, Hijr, Maqam, colonnade,
Mecca's hills, Hijazi houses, walled city with gate and smoke, iron gates, the Kufa mosque arcade, the sack, the seven pieces and
silver frame, bowl, planets, sandals, broken bridge, the Arabia map with pins and routes; cast: Abu Tahir, Abu Sa'id, fighters,
pilgrims in ihram, Meccans, Hudhayl, al-Muqtadir, the Fatimid caliph, the young Persian, the mother, goldsmiths), qmshots.tsx (new
templates: Haram, Valley, Corner, Walled, Caravan, KMosque, QMapS, Sky2, Smith, QProp, Ahsa, Flood), shots.tsx + bbkit.tsx +
duwkit.tsx + rkkit.tsx (from Ras al-Khaimah 1819; shots.tsx now resolves this film's cast), qkit.tsx + zzkit.tsx (camels, horses,
riders, chest; from Al Wajbah 1893), Video.tsx (129 shots, one or two per sentence, timed by part and cue word, so it follows the
real voice), project.json (20 beds: room, wind, water; 127 effects: whooshes on scene changes, hits on numbers, stamps, pops on
names, ticks on tags, rises on raids and fires, a creak for the door, a thud for the sack, hammers for the goldsmiths, a splash,
chimes; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation call
needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: every cue word in Video.tsx and project.json found in its English line;
no shot under 1.25 s; two still passes over all shots plus fix passes. No type checker in the kit; no voice, no full render or
motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-24/01-1500-qarmatians-black-stone-930.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-qarmatians-black-stone-930/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-qarmatians-black-stone-930/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-24/01-1500-qarmatians-black-stone-930.md
4. cp films/01-1500-qarmatians-black-stone-930/*.tsx output/pc/01-1500-qarmatians-black-stone-930/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/01-1500-qarmatians-black-stone-930/project.json output/pc/01-1500-qarmatians-black-stone-930/
5. touch output/pc/01-1500-qarmatians-black-stone-930/.film-ready && tools/make_video.sh scripts/2027-01-24/01-1500-qarmatians-black-stone-930.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
