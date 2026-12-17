# Stick3D-Pack v4: what we take into the Story Beyond pipeline
Source: "Stick3D-Pack-v4 (no benchmark video).zip" in the owner's Drive (MASTER-PROMPT.md + rules/). The pack is a hand-directed, per-video
Remotion scene file (9:16, stick figures, voiceover supplied); our factory is automatic and the channel rules win where they differ
(Arabic Gemini TTS, Arabic captions, long videos 16:9, Shorts 9:16, Drive upload).

## Applied now (every new video)
- Real-physics acting: feet on a surface with a shadow, no foot sliding, no teleporting or popping props (checked on stills).
- Camera: smooth and meaningful (push-in on key facts, pull-back reveals); no positional shake except a real in-story impact decaying < 0.5 s
  (our engine has no shake). Subject in the upper 65% of the frame, captions own the lower third.
- Sound: voice leads; SFX sparse (< 8 per 20 s) and quiet: `tools/sound.py` already ducks SFX to -14 dB under the voice, ambience under.
- Variety ledger: `python3 tools/ledger_check.py studio/public/<stem>/plan.json` flags adjacent shots with the same set/cast/act/camera
  and long runs in one set; fix by editing `shots/<stem>.json`, then render.
- Checks before the render: `tools/stills.sh <stem>` contact sheet + QUALITY-CHECKLIST (feet, no clipping, 15-20 props, colour differs from previous scene).
- Honesty: the renderer is a CPU toon engine, not Blender; say what is approximate.

## Not applied (needs a decision)
- The pack's stick-figure engine and per-scene hand-written TSX with word-frame anchors. Doing that for every video by hand does not fit non-stop
  production; if the owner wants this look, a separate pilot video (one script, voice from Gemini TTS, 16:9) should be built first.
