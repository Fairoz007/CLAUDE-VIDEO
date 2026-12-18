# Scenes for Story Beyond (lessons kept from Rebuilt Ages, plus what this sample taught)

## Page contract
- `window.TIMELINE = {fps, duration}`, `window.READY = true` after every model/texture/font loads, `window.renderAt(t)` returns a base64 JPEG of the composited frame (3D canvas + 2D overlay).
- Zones in one page (street, desert, ruin…); each shot lists `from, to, zone, fog, cam:[[t,pos,look,fov],…]`, optional `aim` (figure name) so the camera frames the real figure.

## Places
- Every shot is a complete place: textured road, kerbs, flat-roofed plaster buildings with recessed windows (some lit), sills, balconies with rails, AC units, doors; street lamps (Poly Haven), parked cars, barrels, crates. Never an empty floor.
- Texture repeat from the surface size in metres.
- Bedouin tent: woven goat-hair cloth (procedural stripes), roof peaks resting on poles (peaks and poles at the same x), raised front awning, low back wall, rugs, cushions, lanterns with warm lights, a dallah.
- Desert: sand texture on a displaced plane that stays flat near the set; a gradient night sky with stars and a moon (HDRI with trees looked wrong for Libya; use the HDRI only for reflections).

## Light and look
- Moon key (cool) + motivated warm sources (lamps, fires, lanterns) + a soft warm fill from the camera side so faces are not black.
- AgX tone mapping, exposure 1.5; exponential fog per zone; light bloom.
- Paint pass last (Kuwahara radius 3, step 1.8 px, 45% sharp on edges, ink on edges, cool shadows/warm lights, grain, vignette, near-black kept). Text drawn after it on the 2D canvas.
- Fire: crossed planes with a scrolling fbm shader on a barrel stove, flickering point light with soft shadows.

## Figures
- Mixamo `Soldier.glb` (three.js examples) for now: Idle/Walk/Run. Measure walk speed from the planted foot at load (sample sample: 1.70 m/s) and move walkers at that speed; blend to idle over 0.5 s on arrival.
- One model for everyone reads as twins at close range: keep extras at distance or in silhouette until varied Gulf-dress rigged figures are sourced (wanted: dishdasha/ghutra, bisht, abaya, officer uniform; CC0/CC BY or Mixamo).
- Hand poses by bone rotation were not verifiable in the sample, so phones were dropped; build arm IK (reach + aim + finger curl) before any held prop.

## Camera and continuous motion (fixed 2026-12-18 after the freezes in videos 25 and 26)
- Nothing on screen may stall: no still frame, no camera that slows to a stop, no character that stops mid-shot.
- FULL MOTION for characters (owner: "characters need to be in full motion"; nobody may stand in one place ~2 s or more):
  every cast member travels for the whole shot. The cast moves as a group (formation kept) at the group pace: run 2.3 m/s if
  anyone runs, walk 1.15 m/s if anyone walks, otherwise a 0.7 m/s stroll while they talk/point/look worried (walk-and-talk).
  City/desert: along the road toward (70%) or away from the camera, which travels with them; rooms/sea: sideways across,
  slowed to fit (never below 0.45 m/s). Poses keep moving too (talk gestures, sweeping point, rocking worried, hopping cheer),
  heads look around. Every extra walks (with the cast down the road, or across the background). "sit" is not drawn seated.
  The old rule (a fixed 4.4 m path, then idle; standing/talking cast never moved) froze every walk shot after ~3.8 s.
- Camera moves use `glide()` (85% linear + 15% smoothstep): speed never drops below 85% of the mean, so no ease-out hold
  before a cut. Move size grows with shot length (x dur/8, 0.8-1.6) so long shots don't crawl. A few cm of slow seeded drift on top.
- Push/pull/crane also arc gently round the subject (parallax); the camera follows only part of the cast's travel, so they
  visibly approach, recede or cross the frame (up to ~3.5 m). An empty or title set gets a lone figure walking away into the
  distance, framed low behind them (lower third, under the centre card) with a slow orbit.
- The desert has scattered rocks and dry shrubs (landmarks): plain night sand gave a moving camera nothing to show.
- Map shots move too: a visible push/pull (about 25% of the height) and a slight lateral slide.
- Frame heads in; vary sizes (street wide, low-angle leader, side dolly at the tent, crane-up pull-back at the end).
- Gates: before rendering, `scripts/charcheck.py` (page probe, no drawing: no on-screen character moves < 0.3 m in any 2 s);
  after, `python3 scripts/motioncheck.py video.mp4` must pass (no freezedetect hit, no mpdecimate run, no still run >= 0.5 s)
  before delivery; look at frames around anything it lists.

## Friendly cartoon Gulf characters (v2, owner's request)
- `templates/gulf.js` builds them in code: big head and eyes with catchlights and blinks, dishdasha with ghutra (white or red-check) and double agal, abaya with shayla, olive officer uniform with peaked cap and epaulettes. Skin tones vary; beards optional.
- Feet move from distance walked (step 0.55 m, speed 1.15 m/s), so no foot slide; arms swing opposite; breathing and head sway always on; `f.gesture = {t0,t1}` raises the right hand.
- Mood for this look: warm dusk sky, brighter hemisphere fill, lighter fog; keep the painted pass. No free rigged Arab-dress characters were downloadable from the cloud (Poly Pizza/Kenney/Quaternius block it), which is why they are code-built.
