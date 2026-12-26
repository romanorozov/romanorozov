# kiosks
- systems/pedestrians.js, `obstacles()`: people walk through café tables and stands. `ctx.sys.kiosks.blocks` is a list of `[x,z,r]` of everything standing now. Proposed: `for(const b of this.ctx.sys.kiosks?.blocks||[])o.push(b);` before `this.big=o` (up to about 300 entries, so filter by distance first).
- models/benches-bins.js: its `vending_machine` is no longer used; systems/kiosks.js chooses snack, ticket, parking or dog bag post for each mapped point. The map data drops the kind (OSM tag `vending`); keeping it in tools/build_tiles.py would replace this guess.
