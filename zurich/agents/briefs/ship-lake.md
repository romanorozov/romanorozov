# Lake ships
Your id: `ship-lake`

models/ship-lake.js and systems/ship-lake.js: ship_paddle (paddle steamer 'Stadt Zürich' of 1909: white hull, yellow funnel, turning paddle wheels, flags, awnings) and ship_modern (glass-fronted big motor ship). They sail real-looking routes from Bürkliplatz round the lake basin and to Zürichhorn and Wollishofen, slow down and dock, horn sounds by emit('horn'), wakes via ctx.sys.water?.wake. It is seen from 1 to 30 m away, so proportions, glass, lettering and lights count. Look at it by adding registry.object(...) copies to the scene through --eval or a tiny test in your picture command, by day and by night.
