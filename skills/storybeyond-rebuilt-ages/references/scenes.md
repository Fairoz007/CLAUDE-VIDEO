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

## Camera
- Every shot moves, slowly; no static hold over ~4 s; frame heads in; vary sizes (street wide, low-angle leader, side dolly at the tent, crane-up pull-back at the end).
