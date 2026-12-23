# What people say
Your id: `voices`

systems/voices.js: speech bubbles as crisp small HTML labels above people you pass (nearest from ctx.sys.pedestrians?.near) or by ctx.say: about 160 short lines: Züritüütsch with natural spelling ("Grüezi!", "Achtung, Tram!", "Hesch es Billett?"), High German, English, some Italian, Portuguese, Serbian, Tamil greetings as heard in town. Situation-dependent: ringing, wheelie, near miss, rain, snow, evening, on the pavement, by the lake, by the station; and quarter lines from quarter modules (ctx.quarters.on.get(id)?.mod?.lines). Never more than two at a time, never the same twice in a row. Get the Swiss German right.
