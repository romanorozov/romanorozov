# buerkliplatz
- js/worker.js / js/world.js: the two landing stages at Bürkliplatz (footways 253.9,790.9 > 287,859.8 and 308.4,774.3 > 337.7,824.9) are painted at water level (ground -0.27). Real decks stand about 1.2 m above the lake. Proposal: treat footways over lake water as bridge decks at y 1.2. Then set `Y=-.2` to `Y=1.2` in piers() of landmarks/buerkliplatz.js.
- systems/water.js: the quay line has gaps near 256,787 and 293,785; closed with stone blocks in landmarks/buerkliplatz.js.
