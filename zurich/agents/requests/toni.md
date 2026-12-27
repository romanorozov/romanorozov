# js/worker.js: the Hardbrücke is 2 to 6 m too low and wavy
Problem: the map's deck heights for the Hardbrücke, its ramps and its tram line go up and down (-1.8 to 5 m above the lake) while the federal height survey (swissSURFACE3D 2024) shows an even deck at 3.2 to 9.9 m. At Escher-Wyss-Platz less than 1 m is left under the deck at the lowest spot; by the survey it is about 5.5 m.

`landmarks/toni-deck.js` holds the survey height for every deck vertex. Tested in a private copy: decks, trams, parapets, piers and stairs fit together. Not tested: every ramp end, and other modules that carry fixed heights there.

Patch, all three parts together:
1. js/worker.js, imports: `import {deckY} from '../landmarks/toni-deck.js';`
2. js/worker.js, in `liftBridges(h)`, directly after `h.lifted=true;`:
   `for(const r of h.r)if(r[3]&1&&r[0]<=15)r[5]=r[5].map((y,i)=>deckY(r[4][i*2]+h.cx*K,r[4][i*2+1]+h.cz*K)??y);`
3. landmarks/toni-deck.js: set `LIFTED=true` (parapets, piers, lamps and stairs of toni-hardbruecke follow).
Until then everything follows the map's heights.
