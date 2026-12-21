# The Tantal (02-1930-tantal-jahra-road): PuppetCast film files

Kuwaiti and Gulf horror legend, 16:9, ~10.7 min (silent estimate; the real voice sets it). Script: scripts/2027-01-21/02-1930-tantal-jahra-road.md (20 scenes,
120 sentences, 1,155 words, Shorts A-C, description with two sources, thumbnail). About a hundred years ago, Mubarak, 19,
walks his old donkey with a sack of dates from Jahra to the Kuwait town gate by night. His grandmother Hessa ties a long
needle into his headcloth: if a man on the road grows each time you look, don't lift your head, raise the needle. By three
lonely palms a man stands; each look he is taller, past the donkey, past the palms. The knot is empty. Eyes down, the tall
thing walks beside him and bends to his neck: "don't you want to see my face?" Pushing the stuck donkey he pricks his finger
on Hessa's sack needle, left in the last stitch; he raises it and the shadow shrinks to nothing. At dawn the gate guard
Bu Nasser asks only "did you look at its face?". Two days later Badr confesses he stole the needle and went to the three
palms with fronds, a basket and a black robe to play the Tantal, but he saw someone far taller walking beside Mubarak and
ran. Today old Mubarak still keeps the needle in his car's sun visor. Told as a legend (يُروى); the characters are fictional.
Sources: Kuwait Times (Kuwaiti mythical creatures) and Al Jazeera (Iraq's shape-shifting Tantals).

Files: tankit.tsx (new: the Tantal that grows, bends and walks, its long ground shadow, the old donkey with bell and
stitched sack, the sack needle, the Kuwait mud wall with the Jahra Gate, well, mud houses, three palms, salt flat and
track, wolf, marsh reeds, canoe, buried chest, the prank costume, highway lamps, car), dukit.tsx, darakit.tsx (copied;
Jahra pin added to GulfMap) and ghkit.tsx (copied: the voice ripple), shots.tsx (10 shot templates: Road, Oasis, Room,
Gate, Legend, Prop, MapS, Card, Title, Modern), Video.tsx (one to three shots per sentence, 138 shots, timed by part and
cue word, so it follows the real voice), project.json (20 beds of wind and room; 120 effects: whooshes, stamps, pops,
the donkey's bell, rises as the Tantal grows, chimes on the needle, the gate creak; all free and made in code; every cue
word checked against the English lines), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check, cue check (own script: 0 missing), three still
passes over every shot plus fixes. No voice, no full render or motion gate here: the Gemini key and the Drive sign-in
are only on the PC. The skill's checkcues.py reads only cue() calls, so it reports 0 cues and an empty shots.json for
this beats-style Video.tsx; the cue words were checked with a separate script.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-21/02-1930-tantal-jahra-road.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-tantal-jahra-road/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-tantal-jahra-road/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-21/02-1930-tantal-jahra-road.md
4. cp films/02-1930-tantal-jahra-road/{tankit,dukit,darakit,ghkit,shots,Video}.tsx output/pc/02-1930-tantal-jahra-road/remotion/src/film/
   cp films/02-1930-tantal-jahra-road/project.json output/pc/02-1930-tantal-jahra-road/
5. touch output/pc/02-1930-tantal-jahra-road/.film-ready && tools/make_video.sh scripts/2027-01-21/02-1930-tantal-jahra-road.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
