# Police, ambulance and fire
Your id: `emergency`

models/emergency.js and systems/emergency.js: police (Stadtpolizei estate, white-blue-orange stripes, blue lights), ambulance (Schutz & Rettung yellow), fire_engine (red). Every few minutes one drives through on a main road with flashing blue lights and the Swiss two-tone horn (emit('siren',{x,z})), cars ahead of it need not react. Uses its own simple path along world.city edges. It is seen from 1 to 30 m away, so proportions, glass, lettering and lights count. Look at it by adding registry.object(...) copies to the scene through --eval or a tiny test in your picture command, by day and by night.
