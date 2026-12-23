For testers (collected by the lead):
- Blank diagonal wedges across windows: wall planes are now merged tolerantly in js/worker.js; verify at (-835,-512), (-881,-402), (-956,-242), (-182,-95), (88,259), (184,-350).
- (-251,-199) Gessnerallee: house without ground floor, white slivers.
- Augustinergasse (135,99), Rennweg: doors drawn on the upper floor on sloping lots.
- Walkers go through quarter scenes: keep 1.8 m from ctx.quarters.finds.
- One "drawElementsInstanced: no buffer is bound to enabled attribute" with all systems on.
- Crossings painted on the slope under lifted bridges near (-1283,-722), (-1240,-745).
- People stand on tracks beneath the Hohlstrasse deck (-1262,-738).
- (-45,-213): facade fault at building 6EB31D55: its official outline at ground level is only 1.5 m deep though the roof is about 11 m deep, so it probably stands on an arcade or has no lower walls.
