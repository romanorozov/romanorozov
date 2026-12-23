# Photo mode
Your id: `photo`

systems/photo.js: P opens photo mode: time stops for the rider, free camera (drag to look, WASD and Q/E to move within 60 m), focal lengths 18 to 135 mm, tilt, time of day, season, film looks (clean, warm slide film, black and white, old postcard with white border and 'Grüsse aus Zürich' lettering), grid, hide HUD, take picture: shows it large with 'Hold or right-click to save' since page downloads may be blocked, tries navigator.clipboard for copying. Use ctx.mode='photo' and ctx.cameraOwner. Emit 'photo'.
