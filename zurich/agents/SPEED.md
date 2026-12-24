# Speed: what remains, by importance
Measured in software rendering on a busy 4-core machine, so times are upper limits.
1. landmarks/sechselaeutenplatz.js: `update` lays the whole square again when its terrain signature changes (120 to 180 ms in one frame). Lay it once: start() in js/registry.js now waits for the exact terrain, so build() can trust world.terrain().
2. systems/street-lamps.js: `build(k)` and `shine(o)` take 25 to 99 ms per tile. Make them generators that work about 4 ms per frame, as systems/water.js now does with quays.
3. systems/tram-stops.js: `rebuild()` takes 25 to 60 ms. Keep the finished platforms of a stop (its `R` and quads) and only redo stops of new tiles.
4. systems/bike-player.js: about 52 meshes in view all the time. Merge the still parts of one pack that share a look; shadows are already merged (24 left).
5. models/pedestrians.js: 24 figures are 24 draw calls plus 24 for shadows. Fewer figures at once (say 14 near the rider) would save about 20.
6. onTile listeners take up to 100 ms together when a tile arrives (listener 2 is the ground of systems/water.js).
For authors: solid kit materials in a landmark, find or model are merged by js/batch.js, so only own materials, panes and texts cost extra draw calls. A child that moves is noticed and taken out; `userData.tick` on it avoids the extra work.
