// Finds every module listed in manifest.json and puts it to work: landmarks, models, quarters and systems.
import * as THREE from 'three';
import * as kit from './kit.js';
import {Batch} from './batch.js';
export class Registry{
 constructor(ctx,man){this.ctx=ctx;this.man=man;this.models=new Map();this.active=new Map();this.pool=new Map();this.cache=new Map();this.finds=[];this.shops=[];
  const only=window.__cfg?.only;if(only)for(const k of['landmarks','quarters'])man[k]=man[k].filter(m=>only.includes(m.id));
  for(const m of man.models)for(const p of m.provides)this.models.set(p,m)}
 has(name){return this.models.has(name)}
 /** → {parts:[{geometry,material}],height,...} for a model name and variant; cached */
 async model(name,variant=0){const m=this.models.get(name);if(!m)return null;const n=m.variants?.[name]??1;variant=((variant%n)+n)%n;const k=name+'#'+variant;if(this.cache.has(k))return this.cache.get(k);const p=(async()=>{const mod=(await import('../'+m.file)).default;let r=await mod.make(kit,name,variant,this.ctx);if(r?.p&&r.build)r=r.geometries();if(r&&!r.parts)r={parts:Object.entries(r).map(([k,g])=>({geometry:g,material:kit.MAT[k]||kit.MAT.matte,mat:k}))};if(r&&!r.name)r.name=k;return r})().catch(e=>{console.error('model',name,e);return null});this.cache.set(k,p);return p}
 /** an ordinary Group of a model */
 async object(name,variant=0){const d=await this.model(name,variant),g=new THREE.Group();if(d)for(const p of d.parts){const m=new THREE.Mesh(p.geometry,p.material);m.castShadow=p.mat!=='pane';m.receiveShadow=true;g.add(m)}return g}
 /** many copies of one model that can move: {set(i,x,y,z,ry,scale,rx),count,color(i,c),commit()} */
 async fleet(name,variant,max,o={}){const d=await this.model(name,variant);return d?new Batch(this.ctx,d,max,o):null}
 update(){const{x,z}=this.ctx.focus,w=this.ctx.world;for(const m of this.man.landmarks){const d=Math.hypot(m.x-x,m.z-z),r=m.radius||900,a=this.active.get(m.id);if(!a&&d<r&&!this.busy)this.start(m);else if(a&&a.obj&&d>r*1.25){this.ctx.batches.remove(a.obj);this.ctx.scene.remove(a.obj);a.obj.traverse(o=>{if(o.isMesh)o.geometry.dispose()});try{a.mod.remove?.(this.ctx,a.obj)}catch(e){}this.active.delete(m.id)}}}
 async start(m){this.busy=true;const a={};this.active.set(m.id,a);try{const mod=(await import('../'+m.file)).default;a.mod=mod;for(const o of mod.open||[])if(!this.ctx.world.open.includes(o))this.ctx.world.open.push(o);if(mod.solid&&!this.ctx.world.solids.some(f=>f.id===mod.id))this.ctx.world.solids.push({id:mod.id,x:mod.x,z:mod.z,r:mod.solid.reduce((m,s)=>Math.max(m,Math.abs(s[0]-mod.x),Math.abs(s[2]-mod.x),Math.abs(s[1]-mod.z),Math.abs(s[3]-mod.z)),0)+4,list:mod.solid});if(mod.floor&&!this.ctx.world.floors.some(f=>f.id===mod.id))this.ctx.world.floors.push({id:mod.id,x:mod.x,z:mod.z,r:mod.floorR||150,at:mod.floor});await this.ctx.world.exact(mod.x,mod.z);let o=await mod.build(this.ctx,kit);if(o?.p&&o.build)o=o.build();const y=mod.y??this.ctx.world.terrain(mod.x,mod.z);o.position.add(new THREE.Vector3(mod.x,y,mod.z));if(mod.rot)o.rotation.y+=mod.rot;o.updateMatrixWorld(true);o.name||=m.id;this.ctx.scene.add(o);this.ctx.batches.add(o);a.obj=o;a.y=mod.y==null?y:null}catch(e){console.error('landmark',m.id,e)}this.busy=false}
 tick(dt){this.t=(this.t||0)+dt;const slow=this.t>1;if(slow)this.t=0;for(const a of this.active.values())if(a.obj){try{a.mod.update?.(dt,this.ctx,a.obj)}catch(e){if(!a.bad){a.bad=1;console.error(a.mod.id,e)}}if(slow&&a.y!=null){const y=this.ctx.world.terrain(a.mod.x,a.mod.z);if(Math.abs(y-a.y)>.02){a.obj.position.y+=y-a.y;a.y=y;a.obj.updateMatrixWorld(true)}}if(slow)a.obj.traverse(o=>o.userData.tick?.())}}
}
// ---- street furniture and trees: the points on the map, drawn with whatever model provides them ----
const PT=['tree','street_lamp','bench','waste_basket','fire_hydrant','drinking_water','fountain','bicycle_parking','bicycle_rental','traffic_signals','crossing','bus_stop','post_box','recycling','vending_machine','bollard','artwork','information','parking','stop','give_way','toilets','street_cabinet','flagpole','tram_stop','atm','shrub','viewpoint','power_pole','motorcycle_parking','kiosk_place'];
export{PT};
export class Scatter{
 constructor(ctx){this.ctx=ctx;this.tiles=new Map();this.by=new Map();this.skip=[];ctx.world.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e==='add')this.make(k,t);else{const L=this.tiles.get(k);this.tiles.delete(k);if(L)for(const q of L.keys()){const b=this.by.get(q);if(b){b.L.delete(k);b.dirty=true}}}})}
 make(k,t){const R=this.ctx.registry,by=new Map(),put=(n,v,x,y,z,r,s)=>{const q=n+'#'+v;let L=by.get(q);L||by.set(q,L=[]);L.push(x,y,z,r,s)};this.tiles.set(k,by);const clear=(x,z)=>this.skip.some(s=>Math.hypot(s.x-x,s.z-z)<s.r);
  const P=t.pts,RACK=PT.indexOf('bicycle_parking');const beside=(x,z)=>{for(let i=0;i<P.length;i+=6)if(P[i]===RACK&&Math.hypot(P[i+1]-x,P[i+3]-z)<4.5)return true;return false};
  for(let i=0;i<P.length;i+=6){let n=PT[P[i]];const x=P[i+1],z=P[i+3];if(!R.has(n)||n==='crossing'||clear(x,z)||n==='motorcycle_parking'&&beside(x,z))continue;let h=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1;
   // now and then a single cargo bike or a pair of e-scooters stands where the map has a small rack
   if(n==='bicycle_parking'&&h<.14){const o=h<.09?'cargo_bike_parked':'escooter';if(R.has(o)){n=o;h=h*311%1}}
   const m=R.models.get(n),nv=m.variants?.[n]??1;const v=n==='tree'?P[i+5]*3+(h*3|0):h*nv|0;put(n,v%nv,x,P[i+2],z,n==='tree'?h*6.28:P[i+4],n==='tree'?.75+h*.5:1)}
  const W=t.wood;if(R.has('tree'))for(let i=0;i<W.length;i+=5)put(W[i]===3&&R.has('shrub')?'shrub':'tree',W[i]===3?0:W[i+4]<.3?3+(W[i+4]*10|0):W[i+4]*3|0,W[i+1],W[i+2],W[i+3],W[i+4]*6.28,.85+W[i+4]*.5);
  for(const[q,L]of by){let b=this.by.get(q);if(!b)this.by.set(q,b={L:new Map()});b.L.set(k,L);b.dirty=true}}
 /** every kind of thing is one batch for all tiles; a few kinds are filled per call */
 async fill(q,b){b.dirty=false;b.busy=true;const[n,v]=q.split('#'),d=await this.ctx.registry.model(n,+v);b.busy=false;if(!d)return;let c=0;for(const L of b.L.values())c+=L.length/5;const lod=n==='tree'||n==='shrub';
  if(!b.B)b.B=new Batch(this.ctx,d,Math.ceil(c*1.4)+8,{receive:!lod,far:d.dist||(n==='tree'?1e9:n==='street_lamp'?420:180)});else if(c>b.B.max)b.B.alloc(Math.ceil(c*1.4));let i=0;for(const L of b.L.values())for(let e=0;e<L.length;e+=5)b.B.set(i++,L[e],L[e+1],L[e+2],L[e+3],L[e+4]);b.B.commit(i)}
 update(){let n=0;for(const[q,b]of this.by)if(b.dirty&&!b.busy){this.fill(q,b);if(++n>14)break}}
}
