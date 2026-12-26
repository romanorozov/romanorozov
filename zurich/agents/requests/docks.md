# docks → bike-player
`systems/docks.js` emits `bike` with a kind ('city'). It only offers the city bike, because the rider's rig has no other kind.
Proposal: if bike-player gets a cargo or tall rig, let it listen to `bike` ('cargo' | 'tall') and list `kinds:['city','cargo','tall']`; then docks can put a rare one in the row.
docks sets `ctx.sys['bike-player'].M.paint.color` (edition colour) and hides `.rig` / `.rider` while you stand at a station: please keep those names.
