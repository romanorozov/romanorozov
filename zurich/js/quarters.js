// Loads each quarter's module when you come near: its small scenes (finds) and its shop signs.
import * as THREE from 'three';import * as kit from './kit.js';
export class Quarters{constructor(ctx){this.ctx=ctx;this.on=new Map();this.finds=ctx.man.quarters.flatMap(q=>q.finds.map(f=>({...f,quarter:q.id})))}
 /** the quarter you are in */
 at(x,z){let b=null,d=1e9;for(const q of this.ctx.man.quarters){const e=Math.hypot(q.x-x,q.z-z);if(e<d){d=e;b=q}}return b}
 async load(q){const Q={mod:null,done:new Set(),objs:[]};this.on.set(q.id,Q);try{Q.mod=(await import('../'+q.file)).default}catch(e){console.error('quarter',q.id,e)}}
 update(){const{x,z}=this.ctx.focus,w=this.ctx.world;for(const q of this.ctx.man.quarters){const d=Math.hypot(q.x-x,q.z-z),Q=this.on.get(q.id);if(!Q){if(d<2300)this.load(q);continue}if(!Q.mod)continue;let n=0;
   for(const[k,L]of[['f',Q.mod.finds||[]],['s',Q.mod.shops||[]]])for(let i=0;i<L.length&&n<3;i++){const f=L[i],key=k+i,e=Math.hypot(f.x-x,f.z-z);if(!Q.done.has(key)&&e<(k==='f'?380:220)&&w.tiles.get(Math.floor(f.x/250)+'_'+Math.floor(f.z/250))?.state===1){Q.done.add(key);n++;try{const o=k==='f'?this.scene(f):this.shop(f);if(o){o.userData.src=[Q,key,f];Q.objs.push(o);this.ctx.scene.add(o)}}catch(x){console.error(q.id,f.id||f.name,x)}}}
   for(let i=Q.objs.length;i--;){const o=Q.objs[i],[,key,f]=o.userData.src;if(Math.hypot(f.x-x,f.z-z)>520){this.ctx.scene.remove(o);o.traverse(m=>{if(m.isMesh)m.geometry.dispose()});Q.objs.splice(i,1);Q.done.delete(key)}}}}
 scene(f){if(!f.build)return null;let o=f.build(kit,this.ctx);if(!o)return null;if(o.p&&o.build)o=o.build();o.position.add(new THREE.Vector3(f.x,f.y??this.ctx.world.ground(f.x,f.z),f.z));if(f.ry)o.rotation.y=f.ry;return o}
 /** a shop sign (and awning) on the nearest wall */
 shop(s){const W0=this.ctx.world,st=W0.street(s.x,s.z,25),w=(st&&W0.wall(s.x,s.z,s.reach||16,st))||W0.wall(s.x,s.z,s.reach||16);if(!w)return null;const b=new kit.Builder(),W=Math.min(w.width-.6,Math.max(2.4,s.width||s.name.length*.34+1.2)),y=s.h||2.95,mx=Math.max(W/2+.2,Math.min(w.width-W/2-.2,w.q*w.width))/w.width,px=w.ax+(w.bx-w.ax)*mx,pz=w.az+(w.bz-w.az)*mx;if(w.width<2.8)return null;
  b.box(0,y,.07,W,.62,.14,s.color||'#22343c','paint').text(s.name,0,y+.31,.16,{size:Math.min(.34,(W-.5)/Math.max(4,s.name.length)*1.5),color:s.text||'#fff',font:s.font,weight:s.weight,glow:.6});
  if(s.awning)b.at(0,y-.12,.1,0,()=>{b.face([[-W/2,0,0],[-W/2,-.5,1.2],[W/2,-.5,1.2],[W/2,0,0]],s.awning).face([[-W/2,0,-.01],[W/2,0,-.01],[W/2,-.52,1.19],[-W/2,-.52,1.19]],s.awning).box(0,-.72,1.2,W,.22,.02,s.awning)});
  if(s.blade)b.box(W/2-.2,y+.9,.5,.06,.8,.8,s.color||'#22343c','paint');const o=b.build();o.position.set(px,this.ctx.world.ground(px+w.nx,pz+w.nz),pz);o.rotation.y=w.ry;return o}}
