# Phone controls
Your id: `touch`

systems/touch.js: phone and tablet controls: hold anywhere to pedal, slide left and right to steer (input.pedal, input.steer), two fingers to brake, small round buttons for bell, hop, view, map and menu within thumb reach, tilt not available. Also gamepad support. Only on coarse pointers; prevent page zoom and scroll; big enough targets (44 px); don't fight with city-map's touch handling (mode check). Test with an emulated phone in your own small Playwright script modelled on tools/shot.cjs (use its locks).
