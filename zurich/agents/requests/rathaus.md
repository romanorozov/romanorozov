# Rathausbrücke: the square is cut down to the water and crossed by floating decks
Files: systems/water.js, js/worker.js. The water system takes the bridge (about 2.7 m) for river and lowers it by 2.5 m behind a quay wall; the ways on it hang above as decks.
`onSquare(x,z)` is ready in js/paint.js. Tried in a copy of the project (see agents/shots/rathaus.jpg). Please replace, once each:

## js/worker.js
```js
// old
import {paint} from './paint.js';
// new
import {paint,onSquare} from './paint.js';
```
```js
// old
function liftBridges(h){if(h.lifted)return;h.lifted=true;
// new
function liftBridges(h){if(h.lifted)return;h.lifted=true;for(const r of h.r)if(r[3]&1&&r[0]<15){let n=0;for(let i=0;i<r[4].length;i+=2)n+=onSquare(r[4][i]+h.cx*K,r[4][i+1]+h.cz*K);if(n*2>r[4].length*.7)r[3]&=~1}
```

## systems/water.js
```js
// old
import * as THREE from 'three';
// new
import * as THREE from 'three';
import {onSquare} from '../js/paint.js';
```
```js
// old
this.T.set(key(i,j),t)}},
// new
this.T.set(key(i,j),t)}
  // the Rathausbrücke is a paved square on piers: keep its ground, no cut and no quay wall there (landmarks/rathaus.js builds its edge)
  const b=this.B.get('0_0');if(b){const o=[[],[]];b[0].forEach((q,i)=>{if(!onSquare(q%N*GS,(q/N|0)*GS)){o[0].push(q);o[1].push(b[1][i])}});this.B.set('0_0',o)}
  const t=this.T.get(key(1,0));if(t){for(const c of[...t.cut.keys()])if(onSquare(T+(c%100+.5)*GS,((c/100|0)+.5)*GS))t.cut.delete(c);t.q=t.q.flatMap(p=>{const o=[];let r=[];for(let e=0;e<p.length;e+=6)if(onSquare(T+p[e],p[e+1])){if(r.length>6)o.push(r);r=[]}else r.push(...p.slice(e,e+6));if(r.length>6)o.push(r);return o})}},
```
