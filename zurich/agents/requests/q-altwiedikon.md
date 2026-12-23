# From q-altwiedikon
- systems/water.js:38: while the first tiles load, `ground` is called before `W` is initialised ("Cannot access 'W' before initialization", called from water.js:26 and World.loadTile). Seen once in shot.cjs. Proposed: declare `W` before the wrapper around `ground` is installed.
- Streets: no floating houses, blocked roads or wrong bridges seen at the places I looked at (Birmensdorferstrasse, Steinstrasse, Schlossgasse, Zelgstrasse, Meiliweg, Goldbrunnenstrasse, Zurlindenstrasse, Grubenstrasse). Not a full ride through every street.
- Buildings: the Bethaus Wiedikon (0C263A8D) gets a generic shop front with books on its Schlossgasse side; a plain wall would suit it better.
