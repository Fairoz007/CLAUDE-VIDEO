# Umm al-Subyan (02-1930-umm-al-subyan): PuppetCast film files

Arab and Gulf folk legend told as a legend, with an original fiction story, 16:9, ~11.5 min (silent estimate at 2 words/s; the real voice sets it).
Script: scripts/2027-01-27/02-1930-umm-al-subyan.md (20 scenes, 120 sentences, ~1,150 words, Shorts A-C, description with five sources, thumbnail).
The legend: أم الصبيان (Umm al-Subyan, "mother of boys", also al-Qarina, al-Tabi'a), a jinniya said to come at night or before dawn for newborns and their mothers
in the forty days after birth; the old guards (an iron blade by the mother's head, a lamp kept lit, the mother never left alone; the seventh night feared most).
Fiction, Sharqiya, Oman, spring 1954: Maryam (19) lost her first baby on his seventh day; the midwife Shamsa learned from a nurse in Mutrah to boil her blade;
Umm Hamad keeps the knife under the pillow; on the sixth night the lamp dies and Maryam sees a tall woman at the door, who leaves when the baby cries and the lamp
is lit again; day seven passes; on day forty the baby is named Salim. Real part: newborn tetanus (onset day 4-14, often around day 7; unclean cord care;
about 515,000 deaths in 1993; prevented by vaccinating mothers and clean blades, thread and hands). Coda 1975 health centre (Salim, 21) and today. Ending open.
The shape at the door is only a dark outline, never a face; the first baby's death is told, never shown (an empty cradle); no baby is shown ill; no holy text shown.

Files: umkit.tsx (new: cast Maryam (also pregnant, day-40 dress, old), Umm Hamad, Shamsa (also old), Hamad, the 1954 nurse, the 1975 nurse, Salim, a granddaughter,
a modern grandmother and mother, women, young midwives, villagers; sets: the wrapped baby (cry/sleep), a hanging cradle with blue beads, the iron knife, the bed and
pillow with the knife, an oil jar, a clay pot boiling on a fire with blade and thread, charcoal tally lines, the tall shape, the arched door with curtain and moonlight,
mud houses, a falaj, the white clinic/hospital, a vaccine cool box, a vial and syringe, an old charm page (abstract marks only), a day strip 1-14, soil specks,
a storybook paper frame, hum notes, beads), shots.tsx (templates: Room (night/day/dawn/modern, lamp that dims and dies, door with the shape, cradle, bed, tally, pot),
Village (village/Mutrah/centre/ruins, wind), Story (legend storybook: walk, hooves, window, map, book, medbook, guards, count), Prop (close-ups: hand under the pillow,
knife, rag, pot, wrap, baby, lamp, flint, tally, beads, jar, vial, face, days, germs, world, split, balance, cradle, curtain, hum), MapS (Sharqiya, Mutrah), Card, Title),
darakit.tsx (copied: Gulf map), Video.tsx (161 shots, one or two per sentence, timed by part and cue word so they follow the real voice), project.json (21 beds:
room, wind, water, sea; 128 effects: whooshes on scene changes, hits on numbers, stamps, pops on names and tags, rises on the lamp going out and the shape, creaks on
the cradle, ticks on the tally lines and the flint; all free, made in code by sfx.py), en_subtitles.txt (English line per sentence, same order: no Gemini translation
call needed), metadata.md.

Checked in the cloud on the estimated (silent) timeline: cue words (all Video.tsx and project.json cue words found in their English lines), shot lengths (none under
1.4 s), one still per shot with a fix pass, and a final sheet. No type check, no voice, no full render or motion gate here: the Gemini key and the Drive sign-in are
only on the PC.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-27/02-1930-umm-al-subyan.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-umm-al-subyan/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-umm-al-subyan/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
   (If the assert fails, the voice split a sentence differently: the script has 120.)
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-27/02-1930-umm-al-subyan.md
4. cp films/02-1930-umm-al-subyan/*.tsx output/pc/02-1930-umm-al-subyan/remotion/src/film/   (replaces the starter shots.tsx and Video.tsx)
   cp films/02-1930-umm-al-subyan/project.json output/pc/02-1930-umm-al-subyan/
5. touch output/pc/02-1930-umm-al-subyan/.film-ready && tools/make_video.sh scripts/2027-01-27/02-1930-umm-al-subyan.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload" via tools/deliver.py)
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
