# Speed: what remains, by importance
Measured in software rendering on a busy 4-core machine, so times are upper limits.
Done: Sechseläutenplatz, street lamps and tram stops now build about 4 ms per frame (worst single frame on a test ride 51 ms, before 201 ms, on a machine of varying load).
Still over target: draw calls at night in the old town (118,-40: 549) and from the air above Sechseläutenplatz (573 calls, 3.2 M triangles); the goal is 350 and 2.5 M. At night the lit copies of ground, kerbs and walls in systems/street-lamps.js add calls.
4. systems/bike-player.js: about 52 meshes in view all the time. Merge the still parts of one pack that share a look; shadows are already merged (24 left).
5. models/pedestrians.js: 24 figures are 24 draw calls plus 24 for shadows. Fewer figures at once (say 14 near the rider) would save about 20.
6. onTile listeners take up to 100 ms together when a tile arrives (listener 2 is the ground of systems/water.js).
For authors: solid kit materials in a landmark, find or model are merged by js/batch.js, so only own materials, panes and texts cost extra draw calls. A child that moves is noticed and taken out; `userData.tick` on it avoids the extra work.
