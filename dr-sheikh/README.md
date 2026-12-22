# Dr. Sheikh: The Last Heartbeat

English daily series and channel. **Only story source: `last-heartbeat/season-1-100-episodes.md`** (100 episodes, one enemy: the Echo; then a 10-day break; season 2 is written only after Fairoz reviews season 1).

- `last-heartbeat/trailer-30s.md`, `last-heartbeat/trailer/`: the character trailer (script, drawn shots, sounds). Renders 16:9 and 9:16 from the same shots.
- `kit/film/Fig.tsx` + `lhdesign.js`: the approved cast (see `last-heartbeat/designs/APPROVED.md`) as actors: `<Fig who="sheikh" pose=... />`, `EchoFig`, `SimsimFig`, `SandFig`. `kit/film/lhkit.tsx`: Nabda, glass sea, Heart-Well, salt land. `lhcast.ts` is the rejected round look: do not use.
- `tools/voice_gemini.py SCRIPT [--tempo 1.3 --gap 0.05 --tail 0.9]`: Bill (ElevenLabs) narrates, Gemini speaks the characters, checked by transcript. Voices in `tools/voices.json`.
- `tools/new_episode.py SCRIPT --from SAVED_FOLDER`: makes the film project in `output/pc/`.
- Episode flow (Episode 1 is the model, `last-heartbeat/episodes/ep001/`): voice -> `new_episode.py` -> draw `film/partA.tsx`, `partB.tsx` with `scene()` from `kit/film/epkit.tsx` -> `project.json` (sounds) -> `sync.sh` -> `tools/checkep.py` -> stills -> `tools/render_ep.sh Long 2`, then `Short 2` (about 45 min each on 4 cores) -> `film/shorts.json` + `tools/cut_shorts.py` (12 Shorts) -> flicker and motion checks. The finished voice (`voice.flac`) and word times (`timeline.json`) are kept with the episode, because the narrator costs characters.

Rules: people are living, never puppets: no strings, rods or wooden joints. No Marvel. Every episode also gets 10-12 vertical Shorts cut from it. The Gemini key lives in `~/.config/story-beyond/gemini_key`, never in the repo.

`archive/` and the old files (`story-bible.md`, `season-1-outline.md`, `scripts/`, `sample/`, `characters/`, `kit/film/dr*`, `Sheets.tsx`) are the first, rejected story about cords. Do not use them.
