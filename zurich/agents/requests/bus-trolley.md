# systems/traffic-brain.js: double-articulated trolleybus
models/bus-trolley.js also exports the set `bus_lightram` (24.7 m, sections a + c + b). The traffic only spawns `bus_trolley`, so it is never seen.
Proposal in spawnRoad: when n is `bus_trolley`, use `bus_lightram` in about 40 % of cases if `this.sets.bus_lightram` exists; variant 0 or 1 (lines 31, 32).
Variants 0-4 are lines 31, 32, 33, 46, 72 and must be the same for all sections of one bus.
