# Traffic lights
Your id: `traffic-lights`

models/traffic-lights.js + systems/traffic-lights.js: signals at real junctions (tile pts kind 9): black-backed heads with white edge, bicycle lights, yellow pedestrian push boxes, beacon at zebra crossings, blue square crossing sign. Phases per junction shared with traffic: expose state(nodeIndex,edgeIndex) → 'green'|'yellow'|'red' as traffic-brain expects (read systems/traffic-brain.js), red to yellow-red to green as in Switzerland. Little pedestrian figures light up. Riding through red: a friendly `say` once in a while.
