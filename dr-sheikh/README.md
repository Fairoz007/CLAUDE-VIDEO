# Dr. Sheikh: The Last Heartbeat

English daily series and channel. **Only story source: `last-heartbeat/season-1-100-episodes.md`** (100 episodes, one enemy: the Echo; then a 10-day break; season 2 is written only after Fairoz reviews season 1).

- `last-heartbeat/trailer-30s.md`, `last-heartbeat/trailer/`: the character trailer (script, drawn shots, sounds). Renders 16:9 and 9:16 from the same shots.
- `kit/film/Fig.tsx` + `lhdesign.js`: the approved cast (see `last-heartbeat/designs/APPROVED.md`) as actors: `<Fig who="sheikh" pose=... />`, `EchoFig`, `SimsimFig`, `SandFig`. `kit/film/lhkit.tsx`: Nabda, glass sea, Heart-Well, salt land. `lhcast.ts` is the rejected round look: do not use.
- `tools/voice_gemini.py SCRIPT [--tempo 1.3 --gap 0.05 --tail 0.9]`: Bill (ElevenLabs) narrates, Gemini speaks the characters, checked by transcript. Voices in `tools/voices.json`.
- `tools/new_episode.py SCRIPT --from SAVED_FOLDER`: makes the film project in `output/pc/`.

Rules: people are living, never puppets: no strings, rods or wooden joints. No Marvel. Ask Fairoz before writing Shorts. The Gemini key lives in `~/.config/story-beyond/gemini_key`, never in the repo.

`archive/` and the old files (`story-bible.md`, `season-1-outline.md`, `scripts/`, `sample/`, `characters/`, `kit/film/dr*`, `Sheets.tsx`) are the first, rejected story about cords. Do not use them.
