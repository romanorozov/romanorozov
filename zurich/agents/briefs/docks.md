# Bike docks
Your id: `docks`

systems/docks.js: bike share stations at the real positions (tile pts kind 8 bicycle_rental; if ctx.registry.has('dock') use it, else build simple ones): row of docks with 4 to 8 bikes, a sign with invented name (use the name the bike-player module uses). Press E near one: the rider steps off, the bike locks in, station is stamped in store ('docks'), then E takes a fresh bike (colour or kind may vary: city bike, cargo bike, tall bike as a rare surprise via emit('bike',kind)). Also E at a few places to 'go in'? Skip that. Prompt shows 'E Dock the bike'. Count for the finds book.
