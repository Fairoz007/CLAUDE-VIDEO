# Bani Bu Ali 1820 (01-1500-bani-bu-ali-1820): PuppetCast film files

Omani history, 16:9, ~10 min (estimate at 2 words a second; the real voice sets the length). Script: scripts/2027-01-12/01-1500-bani-bu-ali-1820.md
(20 scenes, 128 sentences, Shorts A-C, description with sources, thumbnail). In November 1820 a small East India
Company force under Captain T. P. Thompson marched inland from Sur with Sayyid Said bin Sultan's army to punish the Bani
Bu Ali of Ja'alan; the tribe's swordsmen charged out of the palms and routed it (about 270 sepoys and most officers
killed, all guns lost; Sayyid Said wounded in the hand saving a British gunner). Thompson was condemned and removed.
In March 1821 Major-General Lionel Smith came back with thousands of men; the battle took about a quarter of an hour;
236 prisoners including the chief Muhammad bin Ali; battle honour "Beni Boo Alli" (1831). Deaths are told, never shown.
Files: bbkit.tsx (cast: sepoys, officers, Thompson, Smith, Sayyid Said, the chief and his brother, swordsmen with sword
and round shield; sets: East India Company sloop, longboat, mud houses, the fort, dunes, bell tents, field gun, gun smoke,
dust, the regimental colour with its battle honour, the record book, the gift sword in its case, papers, the Oman map
with routes), duwkit.tsx (copied from Umm al-Duwais: Grove, Falaj), shots.tsx (13 shot templates: SeaShip, Deck, Beach,
MapS, Room, Oasis, March, Battle, Close, Camp, Prop, Card, Title), Video.tsx (one or two shots per sentence, timed by
part and cue word, so it follows the real voice), project.json (sound beds and effects, free, made in code),
en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: two still passes (about 270 stills) plus fixes. No voice, no
full render here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-12/01-1500-bani-bu-ali-1820.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-bani-bu-ali-1820/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-bani-bu-ali-1820/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-12/01-1500-bani-bu-ali-1820.md
4. cp films/01-1500-bani-bu-ali-1820/{bbkit,duwkit,shots,Video}.tsx output/pc/01-1500-bani-bu-ali-1820/remotion/src/film/
   cp films/01-1500-bani-bu-ali-1820/project.json output/pc/01-1500-bani-bu-ali-1820/
5. touch output/pc/01-1500-bani-bu-ali-1820/.film-ready && tools/make_video.sh scripts/2027-01-12/01-1500-bani-bu-ali-1820.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
