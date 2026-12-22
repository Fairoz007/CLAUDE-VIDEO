# The Nasnas (02-1930-nasnas-shihr-thicket): PuppetCast film files

Arab folk legend told as a legend, 16:9, ~10.3 min (silent estimate; the real voice sets it).
Script: scripts/2027-01-23/02-1930-nasnas-shihr-thicket.md (20 scenes, 120 sentences, ~1,110 words, Shorts A-C, description with three sources, thumbnail).
The nasnas (النسناس) is the half-man of the old Arab books of wonders: half a head, one eye, one arm, one leg, hopping with
great speed (Lane); said to live in groups in the thickets of Hadramawt and al-Shihr, hunted with dogs, and to recite poetry as
it flees; al-Jahiz said the word was only an insult for common folk. Original fiction, 1936: Salim (14) goes on his first
frankincense caravan from Dhofar to al-Shihr with his uncle Ali and the old guide Bu Khamis, who warns: if you hear poetry in the
thicket at night, do not finish the verse. On watch, Salim hears the first half of his mother's own song from the trees and
whispers the second half; hopping, one eye in the firelight, and at dawn a ring of right-foot-only tracks. Bu Khamis answered it
too, fifty years ago. In al-Shihr hunters with dogs plan to hunt it that night; Salim leads the dogs away by singing the song and
the hunt catches nothing; from the thicket a voice says both halves. At dawn a piece of white frankincense lies on his stone.
Ending: old Salim keeps it unburned; in 1990 his grandson says half the verse at the valley and finds white frankincense and one
footprint by the car. Names and the verse are fiction; the creature is only a half shadow with one eye; no gore, nobody hurt.
Sources: Al Majalla, Wikipedia "Nasnas", Ithraeyat.

Files: nnkit.tsx (new: the thicket that sways and shakes, the nasnas as a dark half figure with a dashed ghost of its missing side,
one eye in the leaves, one-footed tracks in a line or a ring, sand puffs, pole torches, frankincense trees, sacks, the white
frankincense piece, camel loads, the white town of al-Shihr with fort and minaret, market stalls, Iram pillars, a wooden box,
a frankincense shop wall, a map of south Arabia with the caravan route; cast Salim, his mother, uncle Ali, Bu Khamis old and
young, two hunters, al-Jahiz, a sorcerer, a lame shepherd, a rich man, old Salim, the grandson, two grandchildren),
shots.tsx (10 templates: Camp, Road, Town, Room, Legend, Prop, MapS, Card, Title, Modern), dukit.tsx and silkit.tsx (copied from
The Si'luwa: dunes, black tent, camp fire, camels, dogs, the verse as rising letters, SUV), Video.tsx (130 shots, one or two per
sentence, timed by part and cue word so it follows the real voice), project.json (11 beds: wind, sea, surf, room; 115 effects:
whooshes on scene changes, stamps, pops on names and tags, hits on numbers, chimes when the verse is sung or heard, rises before
the big moments, wood knocks on the hops, creaks, gulls at al-Shihr; all free, made in code by sfx.py), en_subtitles.txt (English
line per sentence, same order: no Gemini translation call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: type check (tsc clean), cue check (all 131 Video.tsx cue words and all
project.json cue words found in their English lines, own script), two still passes (120 + 130 frames) with fixes between, final
sheet of 36 frames. No voice, no full render or motion gate here: the Gemini key and the Drive sign-in are only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-23/02-1930-nasnas-shihr-thicket.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-nasnas-shihr-thicket/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-nasnas-shihr-thicket/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the voice splits a sentence differently and the assert fails, check the sentence count in the script first: 120.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-23/02-1930-nasnas-shihr-thicket.md
4. cp films/02-1930-nasnas-shihr-thicket/*.tsx output/pc/02-1930-nasnas-shihr-thicket/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-nasnas-shihr-thicket/project.json output/pc/02-1930-nasnas-shihr-thicket/
5. touch output/pc/02-1930-nasnas-shihr-thicket/.film-ready && tools/make_video.sh scripts/2027-01-23/02-1930-nasnas-shihr-thicket.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
