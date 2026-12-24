# traffic-lights
**systems/traffic-brain.js, extend():** vehicles wait for red at the end of their lane, which often lies on or beyond the zebra. The stop line is `lights.back(node,edge)` metres earlier.
Proposed: replace `if(mark.j)V.marks.push(mark);` by `if(mark.j){mark.s-=this.ctx.sys['traffic-lights']?.back?.(mark.node,mark.edge)||0;V.marks.push(mark)}` (`mark.e` is computed before and stays).
**systems/pedestrians.js:** walkers do not look at their lights yet. Before stepping onto a zebra: `const w=ctx.sys['traffic-lights']?.walk?.(x,z)`; go when it is undefined or 'green', wait at the kerb otherwise. Who is already on the zebra walks on.
