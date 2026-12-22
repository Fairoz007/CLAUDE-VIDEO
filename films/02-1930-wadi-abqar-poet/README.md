# Wadi Abqar (02-1930-wadi-abqar-poet): PuppetCast film files

Arab folk legend told as a legend, with an original dark fiction story, 16:9, ~11.1 min (silent estimate at 2 words/s; the real voice sets it).
Script: scripts/2027-01-24/02-1930-wadi-abqar-poet.md (20 scenes, 120 sentences, ~1,205 words, Shorts A-C, description with three sources, thumbnail).
Wadi Abqar (وادي عبقر): the valley of old Arab lore where the poets' jinn live; the old books (Jamharat Ash'ar al-Arab) name each great
poet's companion (Lafiz bin Lahiz for Imru' al-Qais, Hadhir bin Mahir for al-Nabigha, Mis'hal for al-A'sha) and the word عبقري (genius)
is tied to it; the tale of al-A'sha lost on the road to Hadramawt and the host who said he was Mis'hal. Fiction, Ibri 1947: Hamad (19),
a "half poet", goes into the dunes; a voice behind the dune (Samir) gives him twelve perfect verses and he wins the contest, but each
verse costs a memory (his grandmother's lullaby, a friend's name, the way to his father's palm grove). He refuses more, finishes one
plain verse of his own, which the voice cannot take; the voice is never heard again. Coda 2005: the grandson finds the notebook.
The voice is only a dark shape against the stars; no gore; ending open ("God knows best").
Sources: Al-Marefa, Al-Ahram Gate, HuffPost.

Files: abkit.tsx (new: cast Hamad young and old, grandmother Maryam, Sultan, the sheikh, the grandson, al-A'sha, his host, three old
poets, a scholar, two boys; the ghaf tree of the majlis, the Voice behind the dune, the self-writing Verse line (gold from the valley,
grey and wobbly for Hamad's own, half for a broken verse), the notebook list with fading and struck lines, chest, palm mat, cradle,
lyre, blackboard, drifting memory shapes), shots.tsx (12 templates: Lane, Grove, RoomS, DesertS with ridge + voice + rider, Majlis,
Legend, Prop, MapS, Card, Title, Modern), mughkit/bahlakit/dukit/duwkit/silkit (copied from Al-Mughayyab), qkit/zzkit (riders, copied
from Gwadar), Video.tsx (127 shots, one or two per sentence, timed by part and cue word so it follows the real voice; sentence 47
"And waited." keeps the shot before it), project.json (23 beds: wind, room, water; 90 effects: whooshes on scene changes, stamps,
pops on names, hits on numbers and cheers, chimes when a verse is written, rises before the voice, wood on riding, creaks on the chest;
all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation call needed),
metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue check (all Video.tsx and project.json cue words found in their English
lines, own script), one still per shot (127) with fixes, a spot pass on the fixed shots, final sheet of 36 frames. No type check, no
voice, no full render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-24/02-1930-wadi-abqar-poet.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-wadi-abqar-poet/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-wadi-abqar-poet/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 120.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-24/02-1930-wadi-abqar-poet.md
4. cp films/02-1930-wadi-abqar-poet/*.tsx output/pc/02-1930-wadi-abqar-poet/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-wadi-abqar-poet/project.json output/pc/02-1930-wadi-abqar-poet/
5. touch output/pc/02-1930-wadi-abqar-poet/.film-ready && tools/make_video.sh scripts/2027-01-24/02-1930-wadi-abqar-poet.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
