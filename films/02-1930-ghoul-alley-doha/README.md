# Ghoul Alley (02-1930-ghoul-alley-doha): PuppetCast film files

Qatari and Gulf horror legend, 16:9, ~11 min (the silent estimate says 10.9 min; the real voice sets it). Script:
scripts/2027-01-16/02-1930-ghoul-alley-doha.md (20 scenes, 120 sentences, ~1,180 words, Shorts A-C, description with
source, thumbnail). About a hundred years ago in old Doha, in the neighbourhood of Barahat Al Jufairi, people avoided a
narrow lane after sunset: "Ghoul Alley". Saad, 12, goes in alone with a lantern to find his little brother Fahad, 7, who
went in on a dare; a voice in his grandmother's voice calls his name and he does not answer; in the abandoned house at the
end the "ghoul" is a stranger with a sack, and Saad climbs a roof, shouts "the ghoul!" and beats a copper pot until the
neighbourhood comes; the stranger escapes by boat, Fahad is safe. But the grandmother never left the house that night, so
who called him? Told as a legend (يُروى); the characters are fictional. Source: Wikipedia, "Qatari folklore" (ghoul).

Files: ghkit.tsx (cast in ghutra; coral-stone walls with rafter ends and stepped parapets; studded doors that close and
open; the long-armed shadow; the voice ripple; burlap sack; sandal; drag marks; dallah; roof parapet; old market shops;
dark rowing boat), dukit.tsx and darakit.tsx (copied: lantern, copper pot, dunes; Barjeel houses, GulfMap with Doha,
Skyline), shots.tsx (11 shot templates: Lane, Square, Shore, Room, Roof, Legend, Prop, MapS, Card, Title, Modern),
Video.tsx (one to three shots per sentence, 141 shots, timed by part and cue word, so it follows the real voice),
project.json (12 beds of wind, sea and room; 85 effects: whooshes, door creaks, stamps, the copper pot as bell hits, the
voice as chimes; all free and made in code; every cue word checked against the English lines), en_subtitles.txt
(English line per sentence, same order: no Gemini translation call needed), metadata.md.
Checked in the cloud on an estimated (silent) timeline: type check, cue check, two still passes over every shot plus
fixes (about 300 stills). No voice, no full render or motion gate here: the Gemini key and the Drive sign-in are only
on the PC. The skill's checkcues.py reads only cue() calls, so it reports 0 cues and an empty shots.json for this
beats-style Video.tsx; the cue words were checked with a separate script.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-16/02-1930-ghoul-alley-doha.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/02-1930-ghoul-alley-doha/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/02-1930-ghoul-alley-doha/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-16/02-1930-ghoul-alley-doha.md
4. cp films/02-1930-ghoul-alley-doha/{ghkit,dukit,darakit,shots,Video}.tsx output/pc/02-1930-ghoul-alley-doha/remotion/src/film/
   cp films/02-1930-ghoul-alley-doha/project.json output/pc/02-1930-ghoul-alley-doha/
5. touch output/pc/02-1930-ghoul-alley-doha/.film-ready && tools/make_video.sh scripts/2027-01-16/02-1930-ghoul-alley-doha.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
Note: if translate_en.py is run instead of step 2, re-check the cue words in Video.tsx and project.json.
