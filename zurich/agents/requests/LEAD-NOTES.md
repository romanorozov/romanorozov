For testers (collected by the lead):
- Blank diagonal wedges across windows: wall planes are now merged tolerantly in js/worker.js; verify at (-835,-512), (-881,-402), (-956,-242), (-182,-95), (88,259), (184,-350).
- (-251,-199) Gessnerallee: house without ground floor, white slivers.
- Augustinergasse (135,99), Rennweg: doors drawn on the upper floor on sloping lots.
- Walkers go through quarter scenes: keep 1.8 m from ctx.quarters.finds.
- One "drawElementsInstanced: no buffer is bound to enabled attribute" with all systems on.
- Crossings painted on the slope under lifted bridges near (-1283,-722), (-1240,-745).
- People stand on tracks beneath the Hohlstrasse deck (-1262,-738).
- (-45,-213): facade fault at building 6EB31D55: its official outline at ground level is only 1.5 m deep though the roof is about 11 m deep, so it probably stands on an arcade or has no lower walls.
- Facts to verify: Seefeld 1963 lake freeze, Heureka 1964/1967; trolleybus streets in systems/overhead-wires.js; Helmhaus bays and Zwingli statue facing; q-lindenhof marroni prices and "never idle" chess caption.
- q-seefeld scenes over 4,000 triangles: wohnung 5718, hund 4810, muehle 4686, schwan 4514.
- From memory: Bellevue's Odeon and cinema fronts and the cinema's exact building; q-hochschulen: Suslowa's lymph-heart topic, Kantonsschule 1842. Bellevue: clock unlit at night, 22 meshes.
- Terrain, Limmatstrasse: at the foot of the long wall around x -1061, z -1861 (roughly 40 m either way) the ground heaves up in lumps of about 0.5 m against the facade and on the pavement. Proposal: flatten terrain within about 6 m of streets and walls there. I moved a scene away from it.
- Buildings: a large plain grey slab floats in the air above the facade when looking north-west from x -1395, z -1800 (Giessereistrasse); probably a roof part without walls. Similar dark panel roofs hang unsupported at x -1430, z -1725 (Schiffbaustrasse).
- Bederstrasse at about x -510, z 921: the ground between street and shop fronts bulges up like a bank, so the pavement by the wall lies in a hollow, out of sight from the road.
- Grütlistrasse at about x -520, z 1088: the footway surface lies clearly above the ground beside it and cuts into things standing there.
- Lavaterstrasse: whole ground floors of residential houses (x -376 z 1196, x -359 z 1280) get café shop fronts; real street is mostly plain housing and offices.
- Clouds still show jagged comb-like edges in every view (systems/sky-weather*): high priority for the picture tester.
- From memory: Abfallhai proportions, hydrant colours, ZüriWC cabin (models/benches-bins.js).
- (-45,-200) looking at (-52,5,-222): yellow house has a large windowless area in the middle of its street front, though ground floor windows continue below it: facade grouping in js/worker.js buildings() or facade.glsl.
- Rathausbrücke: sky-coloured gaps at its south-west and north-east ends; Rathaus lions black at night.
- Bethaus Wiedikon (0C263A8D) gets a shop front with books: should be a plain wall.
- Credits page (systems/display.js): add "Bundesamt für Verkehr BAV: stops".
- tram-2000: over triangle budget (5635/5881/8378); not seen moving or in curves; Pony length, doors, bogies, sign colours and termini from memory.
- From memory: q-oerlikon Crocodile and market-morning facts; Polybahn car, bridge and portal details.
- Vending machines / ticket boxes: a plain red box of about 2 m without any detail stands on the pavement, e.g. Ohmstrasse near 545,-4299 and Edisonstrasse near 490,-4150. Probably a furniture model with no front; file not traced.
- Ground beside the tram depot (about 705,-4040): the terrain drops about 1.4 m within a few metres and the tracks lie on the slope. Proposed: a line in js/levels.js for the depot yard.
- `--systems base-sky` in tools/shot.cjs renders everything black at 15:00. In that run and in one without the option, a MeshStandardMaterial failed to compile with "'vColor' : undeclared identifier" (material used on geometry without vertex colours). Not seen in the two latest runs.
- Buildings: the Bethaus Wiedikon (0C263A8D) and most ground floors in Schlossgasse get a generic shop front; a plain wall would suit the Bethaus better.
- Streets: nothing floating, blocked or wrongly bridged in the still views of Birmensdorferstrasse, Steinstrasse, Schlossgasse, Zelgstrasse, Meiliweg, Goldbrunnenstrasse, Zurlindenstrasse and Grubenstrasse. I did not ride every street.
- From memory: Kunsthaus relief scenes, window layout, gate position, peacock sign.
- sound: `emit('horn',{x,z,ship:'steam'|'motor'})` comes from the lake ships (without `ship` it is a car): steam = low two-tone whistle, motor = deep horn.
- buerkliplatz / seefeld: berths are kept free of furniture please: steamer centre 283.8,828 (heading 335 deg, 59 x 13.5 m) and Panta Rhei 265.6,839 (57 x 10.6 m), east and west of the big landing stage; Zürichhorn 1198,2318 west of the stage; Wollishofen 35,3050 off the end of the stage.
- From memory: Landesmuseum tile patterns, window layout, signs; Stüssibrunnen colours and figure; Turbinenstrasse name origin (q-escherwyss). Ride through the Landesmuseum passage (212,-700 to 216,-740) to test it.
- Nordstrasse at about x -715, z -2280 (building DFD96B3B): the terrain covers the ground floor, only the tops of the lowest windows stick out of the ground.
- Not confirmed: sources differ on the first Wipkingen bridge (HLS 1872, another says 1874); the ferry scene follows HLS.
- Bahnhofstrasse: 4 parts have 16-17 meshes; statue position, pedestal text, facade details unverified; shop windows look flat at night; street clocks unchecked close up.
- buerkliplatz: the stages are flat paving at water level (-0.27). If you build raised ones that world.ground does not know, set `ctx.sys['ship-lake'].stageY` = deck height so the gangways end on it.
- Trolleybus: over budget (front 6.2k, city bus 7.7k triangles); wheels do not turn; termini from memory. Check that the 25 m bus_lightram appears in traffic.
- ship-lake: dimensions, colours, layout from memory; look at the berths at Zürichhorn (1198,2318) and Wollishofen (35,3050).
- tram-stops: 29 platforms without a line; 7 with a sign only; platform-to-line matching inferred.
- tram-flexity: nose, livery, section lengths, doors and lines from memory; not seen moving or in curves.
- tools/shot.cjs --systems base-sky gives a black picture: repair or drop from AGENTS.md.
- From memory: ETH window layout, dome colour, sgraffito, attic lettering; Predigerkirche tower tip (survey 86 m above base, web 96 to 97 m), doors, clock, fountain; Bürkliplatz pavilion ornament, Ganymed pose; q-werd moving-day dates.
- Landing stages: check collision and riding out and back on both at Bürkliplatz, and boats' gangways.
- systems/water.js or terrain, river path near x -1028..-1024, z -2041 (upstream of Wipkingerbrücke): patches of river water show through the bank on the land side of the new railing, next to the ferry scene. Proposal: clip the water at the quay line, or raise the bank there.
- To verify: sources differ on the first Wipkingen bridge (HLS 1872, another 1874). The ferry scene follows the HLS.
- From memory: guild house windows, colours, emblems; Lindenhof chessboard and boules positions, fountain, lodge door; Paradeplatz facade details, statues, kiosk interior.
- LOOK UP: did the lodge on the Lindenhof burn in January 2026? If so, show it as it is now.
- Heavy: paradeplatz 95k triangles and 20 meshes (budget 60k, 12); zunfthaeuser 65.6k; lindenhof 19 meshes.
- Speed: 420 and 391 calls in the two test views, 549 at night in the old town, 573 from the air; target 350. See agents/SPEED.md.
- Facades, Friedhof Forum (Aemtlerstrasse, about -2028,-262): thin bright vertical strips run up the front across the windows, visible at 14 h. They are not part of the quarter's scenes. Probably narrow wall facets catching the sun, or a light leak in the shadows. Not traced further.
- No floating houses, blocked roads or wrong bridges seen in the four street views checked (Weststrasse, Sihlfeldstrasse, Idastrasse, Badenerstrasse).
- q-sihlfeld: Züri-Sack lettering overhangs the bags; Brupbacherplatz spot inferred.
- From memory: UZH window patterns, columns, lantern, lettering; re-photograph its sign lettering.
- From memory: Walchebrücke animals, Waldmann's facing and inscription, span counts of the old town bridges except Münsterbrücke.
- From memory: Quaibrücke railing pattern, lamps, span count.
- Traffic lights: 142 mid-street signals are missing; phase times, the 60-franc fine and the push box design are from memory. Check that nobody runs a red with the earlier stop line.
- Trains: not seen in live traffic; SZU length, nose shapes, doors, livery from memory; double-deck sections 5,300-6,400 triangles.
- q-hard: ground drops 3-5 m beside the pavements at (-2172,-899) Norastrasse and (-2104,-900) Bullingerstrasse; houses seem to stand on slanting ground. Fix with js/levels.js if it looks wrong.
- Frauenbad: north bank of the Schanzengraben (x -400..-345, z 215..270) is drawn as a zigzag of pale spikes (quay walls in js/worker.js); smooth the wall line there.
- q-gewerbeschule: 1925 lorry and Röntgen's 1869 doctorate from memory; five signs not seen (Konradstrasse, Klingenstrasse, Zollstrasse, lower Limmatstrasse).
- Männerbad Schanzengraben: position and form estimated; a footbridge of the engine ends at a wall without a door at the Frauenbad; ~66k triangles.
- Limmat boats: livery, stop order, winter berths assumed; 16k triangles each; world.ground ignores their jetties; check they pass under the arched Rudolf-Brun-Brücke and Mühlesteg (deck 2.6) and wait for the lake ships on the new course.
- Traffic: trams and cars now wait for cyclists (why 'cyclist'); check that no long jams form and that riders stop at red. Walkers wait for green (at most ~30 s).
- js/facade.glsl or the building tiles: on Konradstrasse at x -358.7, z -1029.7 (wall facing south-west) house door no. 9 hangs about 1.5 m above the pavement, with no steps. Proposal: draw doors from the ground at the wall, or add steps below them.
- Seen once, not again in two later runs: "computeBoundingSphere(): Computed radius is NaN" (1314 vertices) while loading near Limmatplatz. Source not found.
- q-hard: Güterbahnhof dates (1897, 2013) from memory; only 5 of 34 shop signs seen.
- Schiffbau: brick pattern, windows, gate design, deck and frame positions interpreted; decks and frames on Turbinenplatz have no collision.
- Urania: window layout, colours, tower details, arcade shape estimated; Werdmühlestrasse arcades missing.
- Stadelhofen: 90k triangles (budget 60k); house facade, column spacing, stair mouths estimated; fountain and trees on the square unchecked; ride the promenade.
- q-oberstrass: the Hadlaubstrasse namesake fact is from memory; only some Universitätstrasse signs seen.
- systems/water.js / terrain near the canal path at Oberer Letten (x -260..-160, z -1450..-1350): after loading, some views show water-coloured triangles and sky-blue holes lying in the footpath, others at the same spot do not (compare by loading at -245,-1431 several times). `world.ground` is right (about 1.0) there, so it looks like the drawn mesh is stale: the terrain mesh probably needs a refresh after the quay cut / water levelling has finished. Not reproduced reliably.
- landmarks/letten.js: decks, courts and jetties stand on known ground but `world.ground` and `world.collide` don't know them; riders pass through the hut, the bar and the seat steps.
- Sound: nobody has listened to it (only levels and spectrograms); only the Grossmünster's bell notes are documented; tram squeal, gulls and birdsong never played in the test.
- Letten: arch layout, deck, hut and court positions estimated; 26 meshes (limit 12); riders pass through deck, hut and bar.
- Vans: 4,000-4,600 triangles each, bin lorry 6,700 (budget 2,500); lights at night not re-photographed; ERZ livery unconfirmed. Check that they appear in traffic (systems/traffic-brain.js).
- Botanical garden: plantings of the smaller domes, door positions, framing, beds and pots guessed; night view older than the last trim. Domes stand at (1840,1650) per survey: check that city map, finds and other texts use this place, not (1721,1554).
- Birds: only seen in winter daylight; check summer cygnets and gull hoods, night, the flying swan pair, birds coming to a stopped rider, pigeons clipping roofs; kites look tiny.
- Viadukt: 143k triangles (budget 60k); western ramp invented, stairs to the path missing; truss shapes, facades, limestone unverified; ride the Letten path on top; Josefwiese empty.
- Kiosks: machine types guessed; newspaper kiosks and the Edisonstrasse machine not seen in place; Limmatplatz sausage stand may touch the round building; huts ~5k triangles.
- models/benches-bins.js: its `vending_machine` is no longer used; systems/kiosks.js chooses snack, ticket, parking or dog bag post for each mapped point. The map data drops the kind (OSM tag `vending`); keeping it in tools/build_tiles.py would replace this guess.
- Europaallee: stone colours, bridge height, clock design, mast lights guessed; Zollhaus and the Kasernenstrasse side plain; SIHLPOST lettering faint by day; triangles unmeasured. The Negrellisteg cannot be ridden or walked (its deck was taken out of js/worker.js, list BUILT); give it a surface at 9.7 m if possible.
- Docks: bikes at stations are only 'city' (rider rig has no cargo or tall bike).
- q-unterstrass: five scenes 4,082-5,686 triangles; facts only from search summaries; few shop signs seen.
- Letzigrund: no Baslerstrasse ramp; blue track, seat colours, mast height, name signs unconfirmed.
- Uetliberg: stag shape and colour, TV mast banding, planet stones unconfirmed; the parked SZU train at the summit station may overlap a moving SZU train: test.
- Fluntern: only ~10 shop signs checked; some doorsteps stand high on slopes; professor's window looks like a kiosk.
- Docks: full cycle (E dock, A/D choose, E ride off) tested only at Limmatquai; try 5 more stations; pedestrians can walk through docks (systems/docks.js could offer `blocks` [x,z,r], already read by systems/pedestrians.js).
- Zoo: 148k triangles in the game's count against 70k offline (unexplained, maybe shadow pass), 18 meshes; Masoala forest looks thin; gate, animal places, skylights invented.
- Voices: pavement, station, climb and night lines and the phone layout untested; parked cars can hide a speaker; Swiss German for t-german; Tamil and Serbian unchecked by a native speaker.
- Emergency: liveries not compared with photos; other traffic ignores them; horn never listened to.
- Letten, Letzigrund etc. use the new `floor`/`solid`; other landmarks with terraces could too. Toblerplatz canopy (5885EB45) got an underside via CANOPY in js/worker.js.
- Weinegg: cat ladder window above a real door, sign painter's board overlaps a door; Kinderspital, waterworks and word-test captions from memory (t-facts).
- Signs: positions of traffic signs and signposts by rule; plates may cross windows; pedestrian-zone and priority signs, night, riding speed unchecked.
- Hoengg: eight scenes over 4,000 triangles (max 5,368); few shop signs seen.
- Hottingen: four scenes over 4,000 triangles (max 5,012); few shop signs seen.
- Parked bikes: racks heavy (3,500-6,900 triangles near, 2,200-4,400 far); night unchecked; 14% of racks are now single cargo bikes or e-scooters (js/registry.js Scatter).
Night (for t-speed too):
- js/main.js `ctx.stats()`: three.js resets its counter after the shadow pass, so `calls` leaves shadow draws out. The saving at night (moon shadows redrawn every 1.5 s or 12 m instead of each frame) therefore does not show in shot.cjs.
- Night draw calls still reach 435 to 753 in the old town; systems/night.js itself makes 3 or 4 of them. The rest are street, quarter and landmark meshes: candidates for merging in js/batch.js.
- Night unchecked: red tower lamps, rain, car bodies behind headlights, summer at 17.5 and 20 h.
- Dolder: hotel 75.6k triangles, 14 meshes; terrain humps cover part of the terrace wall (a line in js/levels.js could flatten); sleepers partly buried; colours, cars, middle stops estimated; summer rink and platforms not photographed.
- Kreis 4: facades, portal, church colours, monument from memory; two windows of St. Jakob overlap; script neon hard to read at an angle; triangles unmeasured.
- Touch: no real phone or gamepad tried; pull-down roll-back untested; gamepad landing from the map not seen to finish.
- Quarters in general (Affoltern, Wollishofen and others): most shop signs only placed by the tool, few seen; ride past some with --at. Ground at house walls was changed (js/worker.js seat): check that scenes and doorsteps still sit on the ground.
- Muehlebach: horse's feedbag and snowman's sign not photographed; lanterns at night; customs from memory (t-facts).
- Olivengasse near x 1535, z 1003: the ground at the house wall lies clearly below the carriageway edge, so things by the wall are half hidden.
- Railings/walls: riding the stairs, wall collisions, night untested; seen only with few systems on. Weinbergstrasse near (540,-930): parked cars stick out over a steep bank where a retaining wall stands in reality: check it.
- Photo mode: real drag, pinch, WASD input, clipboard copy, phone sharing and 'high' quality untested. NOTE: inside a claude.ai artifact, downloads/clipboard/share may be blocked: needs a fallback (show the picture to save by hand).
systems/water.js (or js/levels.js): on the towpath at Oberer Letten, in front of the sun deck (local x 60-75, z 0-3; about world -207,-1400), triangles of canal water lie on the path between the quay railing and the deck steps. Seen in summer from `--cam -213,3.6,-1392 --look -207,2.4,-1402`. The land cells next to the quay line there should stay dry / be raised to the coping.
- Lucy: canopy ends near z 644 (short of Buerkliplatz); light patterns, tints and rope heights are estimates (t-facts); rain, snow and full set of systems untested.
- MFO-Park: stairs and deck can't be climbed; open end, loggias, basin, goblets guessed; Oerliker Park's red pavilion missing (position unknown), tower is blue; night checked at low quality only.
- Freitag/Frau Gerolds Garten: final bulb colours, summer planting and riding into the garden's walls unchecked; rear stairs' position guessed.
- Altstetten: five scenes over 4,000 triangles (gnomes about 7,000, t-speed); most shop signs unseen; final checks without the full set of systems.
- River swimmers: jumps and splashes never seen in a picture; steam faint by day; Seebad Enge deck invented and not rideable; possible double with landmarks/enge.js.
## quarters.js sign depth
- `js/quarters.js` `shop()`: on building 244B65CC (Herzogenmühlestrasse, about 2611,-3553) the drawn facade stands proud of the collision wall, so sign boards (0.14 m deep) vanish inside it while awnings show. I moved my three shops elsewhere. Proposed: push the sign out to the drawn facade, e.g. a short raycast along the wall normal, or an optional `out` field per shop.
## facade hash precision
- js/facade.glsl: `h31()` of large arguments (q0 up to 4095) loses single-precision bits, so `a,b,e` can differ between graphics cards.
- systems/dogs-cats.js repeats that hash on the CPU to find window ledges. Proposal: compute a, b, e per wall in js/worker.js and pass them as attributes; the CPU could then read them too.
- Generated facades: 88CA6D29 "Voliere Seebach" (x 750, z -5579) is an aviary but is drawn with garage doors. Proposal: treat it as mesh cages.
- tools/shot.cjs: `--at 742,-5226 --heading 212` with all systems on timed out at page.screenshot (30 s) on the busy machine. Seebach was therefore only checked with base-sky and sky-weather.
- Alps: peaks small at normal lens (true scale); ~510k triangles before culling (t-speed); faint lake seam from above; Lindenhof, high quality, overcast unchecked.
- Open roofs (js/canopies.js, worker canopy()): 1568 with posts, 2217 underside only, new; look for posts in odd places (t-*).
- Dogs and cats: dogs about 1,700 triangles (budget 700; t-speed); old-town cats, winter, night unseen.
- Oerlikon: Messeturm is only the official building; reddish patch high on the open track's east stand; entrance and track not ridden; race also runs in dry winter (should it?).
- Opening: real-time smoothness and tap on a real phone untested; repeat visits depend on loading speed.
- Rote Fabrik: 62k triangles, 17 meshes (over budget, t-speed); brick shimmers at distance (t-lake); window layout, shipyard hall and slip position guessed.
- Hardau/Lochergut: 63k triangles (t-speed); loggia and window layout estimated; deck edges are earth slopes, should be walls (t-west).
## Hirzenbach
- Building 3AA7F53F (one-storey shops, Hirzenbachstrasse, about x 3860, z -3444): a long thin brown bar (looks like a roof edge) floats clear of the flat roof and reaches out past the walls. Seen from x 3830.6, z -3452.9 looking west to east, and from x 3825, z -3420 looking north. Probably an eave/roof-edge piece generated for this flat roof at the wrong height; please check in the roofs code.
- Hardbrücke: decks lifted to the survey heights (js/worker.js, toni-deck.js): t-west: ride every ramp end and the tram line, look for modules with fixed heights there.
- Albisrieden: sign Kiosk am Rank unconfirmed; facts from search summaries (t-facts).
1. systems/signs.js: real house number plates are hung without looking at the facade, so some sit on a window pane (Feldeggstrasse 42 at 1087,1420) or between windows instead of beside the door. Proposal: move the plate to the nearest door edge or pier. (js/facade.glsl painted a second, random number beside every door, for instance 9 and another at Konradstrasse; I removed it.)
2. js/facade.glsl still paints a random "year of building" (1380 to 1789) over some old doors. On real houses that is an invented fact: remove it or use the register's year.
3. Züri-Sack lettering is wider than the bag (q-gewerbeschule fox scene, q-sihlfeld, others): letters float beside it.
4. Passers-by stand in front of finds (Langstrasse horse at -878,-430).
5. Tamil and Serbian lines need a native reader; Zurich German was checked by an agent, not by a person from Zurich.
6. The same shop names still occur in several quarters (Waschsalon Schleudergang, Musikhaus Halbton, Gelateria Due Palline, Chäs-Egge). Harmless, but noticeable on a long ride.
- FIFA: flag, door and name wall positions estimated; garage ramp only a pit; 63k triangles, 15 meshes (t-speed).
- Saatlen: half the signs unseen; mole's tunnel fact (1986) from memory (t-facts).
- Leimbach: sandpit blocks a front door; fox and cat notices too small to read (t-west or t-seams).
- Christmas market: choir silent (systems/sound could sing it), bare trees partly hide the stage; bumping into huts and switching season untested.
- Hirzenbach (t-facts): meaning of Hirz, line 9 terminus, Helen Keller's pump are from memory; compare the terminus with LINES in systems/tram-stops-data.js. Some shop signs unseen.
- Enge: roof of the station wings now slate through ROOF in js/worker.js (not yet seen in a picture, t-lake); arcade bay count, lettering, tree species and table design are guesses (t-facts); peak lettering on the Alps table not re-shot.
- Mobimo/Technopark: facade colours, window sizes, interiors unsourced; wind sculpture on the forecourt invented (t-facts: remove it or make it clearly no real artwork); Turbinenstrasse has nothing of its own; triangles unmeasured (t-speed).
- Swissmill/Löwenbräu: colours, window layouts, signs, gates and Black's overhang interpreted (t-facts); riding under the conveyor bridge on Sihlquai untested (t-west).
- Seefeld: China Garden 69k triangles, Heureka 13 meshes (t-speed); Heureka's height and mechanism and the Corbusier panel pattern approximated (t-facts); riding around all four untested (t-lake).
- Andreasturm/Bahnhof Oerlikon: underpass is a dead end, not rideable (t-north: at least a closed end that looks right); blue tiles, stair position and Franklinturm's colour are guesses (t-facts).
- Friesenberg: six finds over 4,000 triangles (max 4,728, fine); courgette scene partly blocks a door (t-hills); railway date 1875 from memory (t-facts); half the signs unseen.
## Old town, open after the test
# t-old-town: what remains, by importance
Fixed (js/worker.js, js/world.js, js/facade.glsl): walls are grouped largest first and by best fit (split wall area in the centre 41,000 -> 1,200 m2 by offline count); new wall attribute `slope` makes doors, plinths and shop fronts follow the street; widths, heights and seeds are rounded so doors and windows no longer speckle.
1. Rathausbrücke, south-west corner (about 326,178): a small blue hole beside the abutment. North-east end not looked at.
2. "Hilfsbrücke Süd" (328,182 to 303,174; js/worker.js decks/archBridges): a dark deck rises over the Weinplatz quay without railings, and its end juts into the view. Decide whether this temporary bridge should be shown at all.
3. Speed: 395 to 586 draw calls in the lanes by day (target 350); worst at Ankengasse (484,200). For t-speed.
4. systems/dogs-cats.js repeats the facade layout on the CPU without `slope`: cats on ground-floor ledges of sloping walls may sit beside the window.
5. Plinths on steep lanes step once per window bay; coarse on Fortunagasse (184,-21).
6. Pfalzgasse/Lindenhof (250,-36): paving heaves up steeply against the terrace wall.
Resolved on looking: yellow house at (-45,-213) now has its windows.
Not looked at: riding with the pedals (all still views, winter 15 h), night, Rathaus lions at night, (88,259), (-182,-95), Schipfe steps, Spiegelgasse, Trittligasse, Zähringerplatz, Bellevue end.
## Facts, open after the test
1. Lindenhof fire (night of 25/26 January 2026): the lodge at Lindenhof 4 and its library were saved, Lindenhof 2 next to it was badly damaged and had to lose its roof. In March 2026 the middle and corner buildings were in use again and the lodge planned to rebuild the rest. Sources: stadt-zuerich.ch "Grossbrand auf dem Lindenhof", Tages-Anzeiger, Limmattaler Zeitung (search results, pages not readable from here). No source found for its state since March, nor for which wing of building 48170FD0 is no. 2, so I changed nothing in the model. Number 2 is missing from the federal address register of December 2026. Someone who has been there should decide on scaffolding or a missing roof, and check that the lodge door at x 262.5, z 41.7 belongs to no. 4 (address point x 246.7, z 48.1).
2. Zwingli statue: site (south side of the Wasserkirche) confirmed, the direction it faces not.
3. systems/overhead-wires.js: the street list was not confirmed for the 2026 network (lines 69 and 80 were planned for electrification).
4. Spring-water fountains: the city's pages give about 320, 400 and 437. The text keeps 320, from the city's fountain page.
5. Leimbach high-bay warehouse "largest in Europe": one source only (blue News).
6. First Wipkingen bridge: 1872 (HLS) or 1874. The ferry caption keeps 1872.
7. Most other captions were compared with general knowledge, not looked up one by one. Shop names: about 500 read for well-known brands, six searched; a small real shop with the same name is still possible.
8. Building details named "from memory" in LEAD-NOTES (facades, liveries, ship and tram layouts) were not checked: that needs photographs.
