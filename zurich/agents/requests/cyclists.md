# From `cyclists`
- systems/traffic-brain.js: cars, buses and trams do not see the cyclists and may brush them on narrow streets (the cyclists move to the kerb and give way). Proposal: in `think()`, treat each of `ctx.sys.cyclists?.near(A.x,A.z,40)` like the rider, i.e. call `this.rider(A,{pos:{x:c.x,y:c.y,z:c.z},v:c.v},{x:c.dx,z:c.dz})` and apply the returned `g`,`v` with `con(q.g,q.v,2.2,'cyclist')`.
- Sound: `ctx.on('bike-bell',{x,z})` is sent when another cyclist rings before passing the player; nothing plays it yet.
