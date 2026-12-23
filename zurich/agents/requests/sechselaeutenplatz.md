# Sechseläutenplatz
systems/pedestrians.js, PLAZA: in winter the market (centre 658,790, radius 25) stands on the square and at 669,834 the pyre (radius 4.3) stands all year; strollers may walk through huts there.
Proposed: when placing and moving walkers push them out of `ctx.registry.active.get('sechselaeutenplatz')?.obj?.userData.S?.blocks`, a list of [x-631, z-804, radius].
js/paint.js: the footways that cross the square (X 590..700, Z 752..885) are painted as asphalt strips over the quartzite. In reality the stone runs through: give class 11 inside the square no paint of its own. The quartz colour `#8e918c` also reads almost white in sunshine; the real Vals stone is a mid to dark grey, about `#6a6e6b`.
