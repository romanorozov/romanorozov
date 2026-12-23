// Draws less: copies of a model share one set of meshes that only hold what the camera sees, far things become one mesh, and shadows come from one merged shape.
import * as THREE from 'three';
import {MAT} from './kit.js';
const PLAIN=new Set(['matte','stone','brick','tile','wood','metal','paint','gold','copper'].map(k=>MAT[k])),SHADE=new THREE.MeshBasicMaterial(),SHADE2=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
const plain=(g,m)=>PLAIN.has(m)&&g.attributes.color&&g.attributes.normal&&!g.morphAttributes.position&&g.drawRange.count===Infinity;
const solid=(g,m)=>!Array.isArray(m)&&!m.transparent&&!m.alphaTest&&!m.alphaMap&&m!==MAT.leaf&&!m.userData.sway&&g.attributes.position&&!g.isInstancedBufferGeometry&&g.drawRange.count===Infinity;
/** one geometry out of many: [{geometry,matrix?}], without index */
function merge(L,full=true){let n=0;for(const p of L)n+=(p.geometry.index||p.geometry.attributes.position).count;const P=new Float32Array(n*3),N=full&&new Int8Array(n*4),C=full&&new Uint8Array(n*4),nm=new THREE.Matrix3();let o=0;
 for(const{geometry:g,matrix:m}of L){const a=g.attributes,ix=g.index,c=(ix||a.position).count,e=m?.elements,q=m&&nm.getNormalMatrix(m).elements,flip=m&&m.determinant()<0;
  for(let i=0;i<c;i++){const s=flip?i-i%3+[0,2,1][i%3]:i,v=ix?ix.getX(s):s,x=a.position.getX(v),y=a.position.getY(v),z=a.position.getZ(v),k=o*3,w=o*4;o++;
   if(e){P[k]=e[0]*x+e[4]*y+e[8]*z+e[12];P[k+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[k+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}else{P[k]=x;P[k+1]=y;P[k+2]=z}
   if(full){let u=0,r=1,t=0;if(a.normal){u=a.normal.getX(v);r=a.normal.getY(v);t=a.normal.getZ(v)}if(q){const X=q[0]*u+q[3]*r+q[6]*t,Y=q[1]*u+q[4]*r+q[7]*t;t=q[2]*u+q[5]*r+q[8]*t;u=X;r=Y}const l=127/(Math.hypot(u,r,t)||1);N[w]=Math.round(u*l);N[w+1]=Math.round(r*l);N[w+2]=Math.round(t*l);
    if(a.color){C[w]=a.color.getX(v)*255+.5;C[w+1]=a.color.getY(v)*255+.5;C[w+2]=a.color.getZ(v)*255+.5}C[w+3]=255}}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));if(full){G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('color',new THREE.BufferAttribute(C,4,true))}return G}
const O=new THREE.Object3D();O.rotation.order='YXZ';const COL=new THREE.Color(),V=new THREE.Vector3(),SP=new THREE.Sphere(),M=new THREE.Matrix4();
/** far and shadow shapes of a model, made once; part 0 stays apart when copies are tinted */
function shapes(d,tint){const k=tint?'_lt':'_l';if(d[k])return d[k];const A=[],B=[],S=[],R=[];d.parts.forEach((p,i)=>{(plain(p.geometry,p.material)&&!(tint&&!i)?A:B).push(p);if(p.mat==='pane'||p.mat==='light')return;(solid(p.geometry,p.material)&&!p.depth?S:R).push(p)});
 const far=A.length>1?[...B,{geometry:merge(A),material:MAT.matte,mat:'matte'}]:d.parts;if(tint&&far!==d.parts)far.sort((a,b)=>(b===d.parts[0])-(a===d.parts[0]));
 const sh=S.length>1?[{geometry:d._s||=merge(S,false),material:S.some(p=>p.material.side===THREE.DoubleSide)?SHADE2:SHADE},...R]:[...S,...R];return d[k]={far,sh}}
export class Batch{
 constructor(ctx,d,cap,{shadow=true,receive=true,far=1e9,near=65}={}){this.ctx=ctx;this.model=d;this.o={shadow,receive,far,near};this.r=0;for(const p of d.parts){const g=p.geometry;if(!g.boundingSphere)g.computeBoundingSphere();this.r=Math.max(this.r,g.boundingSphere.center.length()+g.boundingSphere.radius)}this.n=0;this.C=null;this.alloc(cap);ctx.batches.list.add(this)}
 alloc(cap){this.free();this.max=cap;const old=this.M;this.M=new Float32Array(cap*16);if(old)this.M.set(old.subarray(0,cap*16));this.S=new Float32Array(cap).fill(1);if(this.C){const c=this.C;this.C=new Float32Array(cap*3).fill(1);this.C.set(c.subarray(0,cap*3))}this.meshes=[];this.sets=null;this.dirty=true;this.build()}
 build(){const mk=(parts,sh)=>{const at=new THREE.InstancedBufferAttribute(new Float32Array(this.max*16),16);at.setUsage(THREE.DynamicDrawUsage);let ct=null;if(this.C&&!sh){ct=new THREE.InstancedBufferAttribute(new Float32Array(this.max*3).fill(1),3);ct.setUsage(THREE.DynamicDrawUsage)}
   const ms=parts.map((p,i)=>{const m=new THREE.InstancedMesh(p.geometry,p.material,0);m.instanceMatrix=at;if(ct&&!i)m.instanceColor=ct;m.count=0;m.frustumCulled=false;m.matrixAutoUpdate=false;m.castShadow=!!sh;m.receiveShadow=!sh&&this.o.receive;m.visible=!sh;m.userData.model=this.model;this.ctx.scene.add(m);return m});return{at,ct,ms,n:0}};
  const s=shapes(this.model,!!this.C),near=mk(this.model.parts);this.sets=[near,s.far===this.model.parts?near:mk(s.far),this.o.shadow?mk(s.sh,true):null];this.meshes=near.ms}
 free(){if(this.sets)for(const s of new Set(this.sets))if(s)for(const m of s.ms){this.ctx.scene.remove(m);m.dispose()}this.sets=null}
 dispose(){this.free();this.ctx.batches.list.delete(this)}
 set(i,x,y,z,ry=0,s=1,rx=0,rz=0){if(i>=this.max)return;O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.setScalar(s);O.updateMatrix();O.matrix.toArray(this.M,i*16);this.S[i]=s}
 color(i,c){if(!this.C){this.C=new Float32Array(this.max*3).fill(1);this.free();this.build();this.dirty=true}COL.set(c).toArray(this.C,i*3)}
 commit(n){this.n=Math.min(n,this.max);this.dirty=true}
 cull(F,c){this.dirty=false;const[A,B,S]=this.sets,M=this.M,r0=this.r,o=this.o,sd=45+r0*20;A.n=B.n=0;if(S)S.n=0;const put=(s,i)=>{const k=s.n++*16,a=s.at.array,q=i*16;for(let e=0;e<16;e++)a[k+e]=M[q+e];if(s.ct){const b=s.ct.array,k=(s.n-1)*3;b[k]=this.C[i*3];b[k+1]=this.C[i*3+1];b[k+2]=this.C[i*3+2]}};
  for(let i=0;i<this.n;i++){const q=i*16,x=M[q+12],y=M[q+13],z=M[q+14],r=r0*this.S[i],d=Math.hypot(x-c.x,y-c.y,z-c.z);if(S&&d<Math.min(sd,200)+r)put(S,i);if(d-r>o.far||r<d*.003)continue;const p=r+.6+d*.02;let ok=true;if(d>p)for(let e=0;e<24;e+=4)if(F[e]*x+F[e+1]*y+F[e+2]*z+F[e+3]<-p){ok=false;break}if(ok)put(d-r<o.near?A:B,i)}
  for(const s of A===B?[A,S]:[A,B,S])if(s){for(const m of s.ms)m.count=s.n;for(const a of[s.at,s.ct])if(a&&s.n){a.clearUpdateRanges();a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}}
}
/** a building or scene that stands still: one mesh from afar, one shape for its shadow */
class Still{
 constructor(obj,near){this.obj=obj;this.near=near;this.t=0;obj.updateMatrixWorld(true);this.inv=new THREE.Matrix4();this.snap=new Map();this.rel((m,r)=>this.snap.set(m,r.clone()))}
 rel(f){this.inv.copy(this.obj.matrixWorld).invert();const go=(o,still)=>{for(const c of o.children){if(c.userData.lod)continue;const s=still&&c.visible&&!c.userData.tick;if(c.isMesh)f(c,M.multiplyMatrices(this.inv,c.matrixWorld),s);go(c,s)}};go(this.obj,!this.obj.isMesh)}
 build(){const A=[],S=[];this.all=[];this.rel((m,r,still)=>{const g=m.geometry,s=this.snap.get(m);if(m.isInstancedMesh||m.isSkinnedMesh||!g?.attributes.position)return;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;
   if(!s||!still||!r.elements.every((v,i)=>Math.abs(v-s.elements[i])<1e-4))return;const e={m,mask:m.layers.mask,c:b.center.clone().applyMatrix4(r),r:b.radius*r.getMaxScaleOnAxis(),geometry:g,matrix:r.clone(),far:false};if(!g.boundingBox)g.computeBoundingBox();const z=g.boundingBox.getSize(V).toArray().sort((a,b)=>b-a);e.w=z[1]*r.getMaxScaleOnAxis();this.all.push(e);if(plain(g,m.material))A.push(e);if(m.castShadow&&!m.customDepthMaterial&&solid(g,m.material))S.push(e)});
  this.snap=null;if(!this.all.length)return false;const a=A.length>1?A:[],only=S.filter(e=>!a.includes(e)),sh=S.length>1;const add=(g,mat)=>{const m=new THREE.Mesh(g,mat);m.userData.lod=1;m.visible=false;m.matrixAutoUpdate=false;this.obj.add(m);m.updateMatrixWorld(true);return m};
  if(a.length){a.sort((x,y)=>x.m.castShadow-y.m.castShadow);for(const e of a)e.far=true;const g=merge(a);g.computeBoundingSphere();this.far=add(g,MAT.matte);this.far.receiveShadow=true}
  if(sh){const L=[];const cast=a.filter(e=>S.includes(e));if(cast.length){const g=new THREE.BufferGeometry(),p=this.far.geometry.attributes.position,n=cast.reduce((s,e)=>s+(e.geometry.index||e.geometry.attributes.position).count,0);g.setAttribute('position',p);g.setDrawRange(p.count-n,n);g.boundingSphere=this.far.geometry.boundingSphere;L.push(add(g,SHADE))}if(only.length){const g=merge(only,false);g.computeBoundingSphere();L.push(add(g,only.some(e=>e.m.material.side===THREE.DoubleSide)?SHADE2:SHADE))}for(const m of L)m.castShadow=true;for(const e of S)e.m.castShadow=false;this.sh=L}
  const bb=new THREE.Box3();for(const e of this.all)bb.expandByPoint(V.copy(e.c).addScalar(e.r)).expandByPoint(V.copy(e.c).addScalar(-e.r));bb.getBoundingSphere(SP);this.c=SP.center.clone();this.r=0;for(const e of this.all)this.r=Math.max(this.r,e.c.distanceTo(this.c)+e.r);return true}
 cull(cam){const c=V.copy(cam).applyMatrix4(this.inv.copy(this.obj.matrixWorld).invert()),d=Math.max(0,c.distanceTo(this.c)-this.r);const far=!!this.far&&d>(this.isFar?this.near-4:this.near);this.isFar=far;if(this.far)this.far.visible=far;
  for(const e of this.all){const q=Math.max(.1,c.distanceTo(e.c)-e.r),hide=far&&e.far||q>60&&(e.w<q*.0035||e.r<q*.004);const k=hide?0:e.mask;if(e.m.layers.mask!==k)e.m.layers.mask=k}
  this.shade=d<Math.min(170,60+this.r*8)}
}
export class Batches{
 constructor(ctx){this.ctx=ctx;this.list=new Set();this.still=new Map();this.queue=[];this.casters=new Set();this.F=new Float32Array(24);this.last=new Float32Array(9);this.pv=new THREE.Matrix4();this.t=0;
  const sm=ctx.renderer.shadowMap,R=sm.render;sm.render=(l,s,c)=>{if(s!==ctx.scene||!l.length||(!sm.autoUpdate&&!sm.needsUpdate))return R.call(sm,l,s,c);const on=[];for(const b of this.list){const s=b.sets[2];if(s?.n)for(const m of s.ms)on.push(m)}for(const q of this.still.values())if(q.sh&&q.shade)on.push(...q.sh);for(const m of this.casters)on.push(m);for(const m of on)m.visible=true;try{R.call(sm,l,s,c)}finally{for(const m of on)m.visible=false}}}
 /** hand over a finished object that mostly stands still; parts that move or tick are left alone */
 add(obj,near=65){if(obj?.isObject3D)this.queue.push(new Still(obj,near))}
 remove(obj){this.still.delete(obj);this.queue=this.queue.filter(q=>q.obj!==obj)}
 /** for things with joints: the meshes directly inside a group cast their shadow as one shape */
 oneShadow(G){const L=G.children.filter(m=>m.isMesh&&m.castShadow&&solid(m.geometry,m.material));if(L.length<2)return G;for(const m of L){m.updateMatrix();m.castShadow=false}const m=new THREE.Mesh(merge(L.map(m=>({geometry:m.geometry,matrix:m.matrix})),false),SHADE);m.castShadow=true;m.visible=false;m.userData.lod=1;m.frustumCulled=false;G.add(m);this.casters.add(m);return G}
 update(dt){const c=this.ctx.camera;c.updateMatrixWorld();this.t+=dt;
  if(this.queue.length){for(const q of this.queue)q.t+=dt;const i=this.queue.findIndex(q=>q.t>.8);if(i>=0){const q=this.queue.splice(i,1)[0];try{if(q.build()){this.still.set(q.obj,q);q.cull(c.position)}}catch(e){console.error('batch',e)}}}
  const L=this.last,w=c.matrixWorld.elements,p=c.position,P=c.projectionMatrix.elements,mv=Math.abs(w[12]-L[0])+Math.abs(w[13]-L[1])+Math.abs(w[14]-L[2])>.3||Math.abs(w[8]-L[3])+Math.abs(w[9]-L[4])+Math.abs(w[10]-L[5])>.008||P[0]!==L[6]||P[5]!==L[7];
  if(mv){L.set([w[12],w[13],w[14],w[8],w[9],w[10],P[0],P[5]]);const e=this.pv.multiplyMatrices(c.projectionMatrix,M.copy(c.matrixWorld).invert()).elements,F=this.F;for(let i=0;i<6;i++){const a=i>>1,s=i&1?-1:1,o=i*4;let l=0;for(let k=0;k<4;k++)F[o+k]=e[k*4+3]+s*e[k*4+a];l=Math.hypot(F[o],F[o+1],F[o+2])||1;for(let k=0;k<4;k++)F[o+k]/=l}}
  for(const b of this.list)if(mv||b.dirty)b.cull(this.F,p);if(this.t>.15||mv&&this.t>.05){this.t=0;for(const q of this.still.values())q.cull(p)}}
}
