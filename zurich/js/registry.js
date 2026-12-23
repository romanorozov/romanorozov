// Finds every module listed in manifest.json and puts it to work: landmarks, models, quarters and systems.
import * as THREE from 'three';
import * as kit from './kit.js';
export class Registry{
 constructor(ctx,man){this.ctx=ctx;this.man=man;this.models=new Map();this.active=new Map();this.pool=new Map();this.cache=new Map();this.finds=[];this.shops=[];
  const only=window.__cfg?.only;if(only)for(const k of['landmarks','quarters'])man[k]=man[k].filter(m=>only.includes(m.id));
  for(const m of man.models)for(const p of m.provides)this.models.set(p,m)}
 has(name){return this.models.has(name)}
 /** → {parts:[{geometry,material}],height,...} for a model name and variant; cached */
 async model(name,variant=0){const m=this.models.get(name);if(!m)return null;const n=m.variants?.[name]??1;variant=((variant%n)+n)%n;const k=name+'#'+variant;if(this.cache.has(k))return this.cache.get(k);const p=(async()=>{const mod=(await import('../'+m.file)).default;let r=await mod.make(kit,name,variant,this.ctx);if(r?.p&&r.build)r=r.geometries();if(r&&!r.parts)r={parts:Object.entries(r).map(([k,g])=>({geometry:g,material:kit.MAT[k]||kit.MAT.matte,mat:k}))};return r})().catch(e=>{console.error('model',name,e);return null});this.cache.set(k,p);return p}
 /** an ordinary Group of a model */
 async object(name,variant=0){const d=await this.model(name,variant),g=new THREE.Group();if(d)for(const p of d.parts){const m=new THREE.Mesh(p.geometry,p.material);m.castShadow=p.mat!=='pane';m.receiveShadow=true;g.add(m)}return g}
 /** many copies of one model that can move: {set(i,x,y,z,ry,scale,rx),count,color(i,c),commit()} */
 async fleet(name,variant,max,{shadow=true}={}){const d=await this.model(name,variant);if(!d)return null;const O=new THREE.Object3D();O.rotation.order='YXZ';const ms=d.parts.map(p=>{const m=new THREE.InstancedMesh(p.geometry,p.material,max);m.count=0;m.frustumCulled=false;m.castShadow=shadow&&p.mat!=='pane';m.receiveShadow=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.ctx.scene.add(m);return m});
  return{model:d,meshes:ms,max,set(i,x,y,z,ry=0,s=1,rx=0,rz=0){O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.setScalar(s);O.updateMatrix();for(const m of ms)m.setMatrixAt(i,O.matrix)},color(i,c){const m=ms[0];m.setColorAt(i,new THREE.Color(c));m.instanceColor.needsUpdate=true},commit(n){for(const m of ms){m.count=n;m.instanceMatrix.needsUpdate=true}}}}
 update(){const{x,z}=this.ctx.focus,w=this.ctx.world;for(const m of this.man.landmarks){const d=Math.hypot(m.x-x,m.z-z),r=m.radius||900,a=this.active.get(m.id);if(!a&&d<r&&!this.busy)this.start(m);else if(a&&a.obj&&d>r*1.25){this.ctx.scene.remove(a.obj);a.obj.traverse(o=>{if(o.isMesh)o.geometry.dispose()});try{a.mod.remove?.(this.ctx,a.obj)}catch(e){}this.active.delete(m.id)}}}
 async start(m){this.busy=true;const a={};this.active.set(m.id,a);try{const mod=(await import('../'+m.file)).default;a.mod=mod;let o=await mod.build(this.ctx,kit);if(o?.p&&o.build)o=o.build();const y=mod.y??this.ctx.world.terrain(mod.x,mod.z);o.position.add(new THREE.Vector3(mod.x,y,mod.z));if(mod.rot)o.rotation.y+=mod.rot;o.updateMatrixWorld(true);this.ctx.scene.add(o);a.obj=o;a.y=mod.y==null?y:null}catch(e){console.error('landmark',m.id,e)}this.busy=false}
 tick(dt){this.t=(this.t||0)+dt;const slow=this.t>1;if(slow)this.t=0;for(const a of this.active.values())if(a.obj){try{a.mod.update?.(dt,this.ctx,a.obj)}catch(e){if(!a.bad){a.bad=1;console.error(a.mod.id,e)}}if(slow&&a.y!=null){const y=this.ctx.world.terrain(a.mod.x,a.mod.z);if(Math.abs(y-a.y)>.02){a.obj.position.y+=y-a.y;a.y=y;a.obj.updateMatrixWorld(true)}}if(slow)a.obj.traverse(o=>o.userData.tick?.())}}
}
// ---- street furniture and trees: the points on the map, drawn with whatever model provides them ----
const PT=['tree','street_lamp','bench','waste_basket','fire_hydrant','drinking_water','fountain','bicycle_parking','bicycle_rental','traffic_signals','crossing','bus_stop','post_box','recycling','vending_machine','bollard','artwork','information','parking','stop','give_way','toilets','street_cabinet','flagpole','tram_stop','atm','shrub','viewpoint','power_pole','motorcycle_parking','kiosk_place'];
export{PT};
export class Scatter{
 constructor(ctx){this.ctx=ctx;this.tiles=new Map();this.skip=[];ctx.world.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e==='add')this.make(k,t);else{const g=this.tiles.get(k);if(g){ctx.scene.remove(g);g.traverse(o=>o.dispose?.())}this.tiles.delete(k)}})}
 async make(k,t){const R=this.ctx.registry,G=new THREE.Group();this.tiles.set(k,G);const by=new Map(),put=(n,v,x,y,z,r,s)=>{const q=n+'#'+v;let L=by.get(q);L||by.set(q,L=[]);L.push(x,y,z,r,s)};const clear=(x,z)=>this.skip.some(s=>Math.hypot(s.x-x,s.z-z)<s.r);
  const P=t.pts;for(let i=0;i<P.length;i+=6){const n=PT[P[i]],x=P[i+1],z=P[i+3];if(!R.has(n)||n==='crossing'||clear(x,z))continue;const h=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1,m=R.models.get(n),nv=m.variants?.[n]??1;const v=n==='tree'?P[i+5]*3+(h*3|0):h*nv|0;put(n,v%nv,x,P[i+2],z,n==='tree'?h*6.28:P[i+4],n==='tree'?.75+h*.5:1)}
  const W=t.wood;if(R.has('tree'))for(let i=0;i<W.length;i+=5)put(W[i]===3&&R.has('shrub')?'shrub':'tree',W[i]===3?0:W[i+4]<.3?3+(W[i+4]*10|0):W[i+4]*3|0,W[i+1],W[i+2],W[i+3],W[i+4]*6.28,.85+W[i+4]*.5);
  const O=new THREE.Object3D();for(const[q,L]of by){const[n,v]=q.split('#'),d=await R.model(n,+v);if(!d||this.tiles.get(k)!==G)continue;const N=L.length/5,lod=n==='tree'||n==='shrub';for(const p of d.parts){const m=new THREE.InstancedMesh(p.geometry,p.material,N);for(let i=0;i<N;i++){O.position.set(L[i*5],L[i*5+1],L[i*5+2]);O.rotation.y=L[i*5+3];O.scale.setScalar(L[i*5+4]);O.updateMatrix();m.setMatrixAt(i,O.matrix)}m.computeBoundingSphere();m.castShadow=p.mat!=='pane';m.receiveShadow=!lod;m.userData.far=d.dist||(n==='tree'?1e9:n==='street_lamp'?420:180);G.add(m)}}
  if(this.tiles.get(k)===G)this.ctx.scene.add(G)}
 update(){const c=this.ctx.camera.position;for(const G of this.tiles.values())for(const m of G.children){const s=m.boundingSphere;if(s)m.visible=Math.hypot(s.center.x-c.x,s.center.z-c.z)-s.radius<m.userData.far}}
}
