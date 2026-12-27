// Draws less: copies of a model share one set of meshes that only hold what the camera sees, all solid kit materials are drawn in one go, and shadows come from one merged shape.
import * as THREE from 'three';
import {MAT,patch} from './kit.js';
// one material that looks like every solid kit material; the attribute `mk` says which one a triangle has (+32: takes the tint of its copy)
const KIND=['matte','stone','brick','tile','wood','metal','paint','gold','copper','glass','glow','light'],PLAIN=new Map(KIND.map((k,i)=>[MAT[k],i]));
const UBER=(()=>{const pick=f=>KIND.map((k,i)=>[f(MAT[k]),i]).filter(q=>q[0]).map(([c,i])=>`if(mI==${i}){${c}}`).join('\n'),num=p=>`float[${KIND.length}](${KIND.map(k=>MAT[k][p].toFixed(3)).join()})[mI]`;
 const m=patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1}),{vhead:'attribute float mk;flat varying float vMk;\n',vert:'vMk=mod(mk,32.);\n#ifdef USE_INSTANCING_COLOR\nif(mk<31.5)vColor.rgb=color.rgb;\n#endif\n',head:'flat varying float vMk;int mI=0;\n',color:'mI=int(vMk+.5);'+pick(m=>m.userData.snip.color),rough:`roughnessFactor=${num('roughness')};`,emit:pick(m=>m.userData.snip.emit)});
 const f=m.onBeforeCompile;m.onBeforeCompile=q=>{f(q);q.fragmentShader=q.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\nmetalnessFactor=${num('metalness')};`)};m.customProgramCacheKey=()=>'uber';return m})();
const SHADE=new THREE.MeshBasicMaterial(),SHADE2=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
const plain=(g,m)=>PLAIN.has(m)&&g.attributes.color&&g.attributes.normal&&!g.morphAttributes.position&&g.drawRange.count===Infinity;
const solid=(g,m)=>!Array.isArray(m)&&!m.transparent&&!m.alphaTest&&!m.alphaMap&&m!==MAT.leaf&&!m.userData.sway&&g.attributes.position&&!g.isInstancedBufferGeometry&&g.drawRange.count===Infinity;
/** plain numbers of an attribute: [array, step, offset, scale] */
const raw=a=>{if(a.isInterleavedBufferAttribute)return[a.data.array,a.data.stride,a.offset,1];const r=a.array;return[r,a.itemSize,0,a.normalized?1/(r instanceof Int8Array?127:r instanceof Uint8Array||r instanceof Uint8ClampedArray?255:r instanceof Int16Array?32767:65535):1]};
/** one geometry out of many: [{geometry,matrix?,mk}], without index */
function merge(L,full=true){let n=0;for(const p of L)n+=(p.geometry.index||p.geometry.attributes.position).count;const P=new Float32Array(n*3),N=full&&new Int8Array(n*4),C=full&&new Uint8Array(n*4),K=full&&new Uint8Array(n),I=new THREE.Matrix4();let o=0;
 for(const{geometry:g,matrix,mk=0}of L){const m=matrix||I,a=g.attributes,ix=g.index?.array,c=(g.index||a.position).count,e=m.elements,q=new THREE.Matrix3().getNormalMatrix(m).elements,flip=m.determinant()<0,[pa,ps,po,pk]=raw(a.position),[na,ns,no]=full?raw(a.normal):[],[ca,cs,cO,ck]=full?raw(a.color):[],kc=ck*255;
  for(let i=0;i<c;i++,o++){const s=flip?(i%3?i%3===1?i+1:i-1:i):i,v=ix?ix[s]:s;let k=v*ps+po;const x=pa[k]*pk,y=pa[k+1]*pk,z=pa[k+2]*pk;k=o*3;P[k]=e[0]*x+e[4]*y+e[8]*z+e[12];P[k+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[k+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
   if(full){const w=o*4;k=v*ns+no;const u=na[k],r=na[k+1],t=na[k+2],X=q[0]*u+q[3]*r+q[6]*t,Y=q[1]*u+q[4]*r+q[7]*t,Z=q[2]*u+q[5]*r+q[8]*t,l=127/(Math.sqrt(X*X+Y*Y+Z*Z)||1);N[w]=Math.round(X*l);N[w+1]=Math.round(Y*l);N[w+2]=Math.round(Z*l);k=v*cs+cO;C[w]=ca[k]*kc+.5;C[w+1]=ca[k+1]*kc+.5;C[w+2]=ca[k+2]*kc+.5;C[w+3]=255;K[o]=mk}}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));if(full){G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('color',new THREE.BufferAttribute(C,4,true));G.setAttribute('mk',new THREE.BufferAttribute(K,1))}return G}
const O=new THREE.Object3D();O.rotation.order='YXZ';const COL=new THREE.Color(),V=new THREE.Vector3(),SP=new THREE.Sphere(),M=new THREE.Matrix4();
/** what is drawn of a model (by distance, if it brings lighter versions) and what throws its shadow; made once */
function shapes(d){if(d._l)return d._l;const A=[],B=[],S=[],R=[];d.parts.forEach((p,i)=>{plain(p.geometry,p.material)?A.push({...p,mk:PLAIN.get(p.material)+(i?0:32)}):B.push(p);if(p.mat==='pane'||p.mat==='light')return;(solid(p.geometry,p.material)&&!p.depth?S:R).push(p)});
 let all=d.parts;if(A.length>1){const u={geometry:merge(A),material:UBER,mat:'all'};all=A[0].mk>31?[u,...B]:[...B,u]}
 const cut=(p,k)=>{const l=p.geometry.userData.lod;if(!l)return p;const g=new THREE.BufferGeometry();for(const n in p.geometry.attributes)g.setAttribute(n,p.geometry.attributes[n]);g.setIndex(p.geometry.index);g.setDrawRange(0,l[k]);return{...p,geometry:g}},lod=d.parts.some(p=>p.geometry.userData.lod);
 const sh=S.length>1?[{geometry:merge(S,false),material:S.some(p=>p.material.side===THREE.DoubleSide)?SHADE2:SHADE},...R]:[...S,...R];
 return d._l={levels:lod?[[80,all.map(p=>cut(p,'near'))],[210,all.map(p=>cut(p,'mid'))],[1e9,all.map(p=>cut(p,'far'))]]:[[1e9,all]],sh:sh.map(p=>cut(p,'mid'))}}
export class Batch{
 constructor(ctx,d,cap,{shadow=true,receive=true,far=1e9}={}){this.ctx=ctx;this.model=d;this.o={shadow,receive,far};this.r=0;for(const p of d.parts){const g=p.geometry;if(!g.boundingSphere)g.computeBoundingSphere();this.r=Math.max(this.r,g.boundingSphere.center.length()+g.boundingSphere.radius)}this.n=0;this.C=null;this.alloc(cap);ctx.batches.list.add(this)}
 alloc(cap){this.free();this.max=cap;const old=this.M;this.M=new Float32Array(cap*16);if(old)this.M.set(old.subarray(0,cap*16));this.S=new Float32Array(cap).fill(1);if(this.C){const c=this.C;this.C=new Float32Array(cap*3).fill(1);this.C.set(c.subarray(0,cap*3))}this.meshes=[];this.sets=null;this.dirty=true;this.build()}
 build(){const mk=(parts,sh)=>{const at=new THREE.InstancedBufferAttribute(new Float32Array(this.max*16),16);at.setUsage(THREE.DynamicDrawUsage);let ct=null;if(this.C&&!sh){ct=new THREE.InstancedBufferAttribute(new Float32Array(this.max*3).fill(1),3);ct.setUsage(THREE.DynamicDrawUsage)}
   const ms=parts.map((p,i)=>{const m=new THREE.InstancedMesh(p.geometry,p.material,0);m.instanceMatrix=at;if(ct&&!i)m.instanceColor=ct;m.count=0;m.frustumCulled=false;m.matrixAutoUpdate=false;m.castShadow=!!sh;m.receiveShadow=!sh&&this.o.receive;m.visible=!sh;m.userData.model=this.model;this.ctx.scene.add(m);return m});return{at,ct,ms,n:0}};
  const s=shapes(this.model);this.lv=s.levels.map(l=>Object.assign(mk(l[1]),{to:l[0]}));this.sh=this.o.shadow?mk(s.sh,true):null;this.sets=this.sh?[...this.lv,this.sh]:this.lv;this.meshes=this.lv.flatMap(l=>l.ms)}
 free(){if(this.sets)for(const s of this.sets)for(const m of s.ms){this.ctx.scene.remove(m);m.dispose()}this.sets=null}
 dispose(){this.free();this.ctx.batches.list.delete(this)}
 set(i,x,y,z,ry=0,s=1,rx=0,rz=0){if(i>=this.max)return;O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.setScalar(s);O.updateMatrix();O.matrix.toArray(this.M,i*16);this.S[i]=s}
 color(i,c){if(!this.C){this.C=new Float32Array(this.max*3).fill(1);this.free();this.build();this.dirty=true}COL.set(c).toArray(this.C,i*3)}
 commit(n){this.n=Math.min(n,this.max);this.dirty=true}
 cull(F,c){this.dirty=false;const L=this.lv,S=this.sh,M=this.M,r0=this.r,o=this.o,sd=45+r0*20;for(const s of this.sets)s.n=0;const put=(s,i)=>{const k=s.n++*16,a=s.at.array,q=i*16;for(let e=0;e<16;e++)a[k+e]=M[q+e];if(s.ct){const b=s.ct.array,k=(s.n-1)*3;b[k]=this.C[i*3];b[k+1]=this.C[i*3+1];b[k+2]=this.C[i*3+2]}};
  for(let i=0;i<this.n;i++){const q=i*16,x=M[q+12],y=M[q+13],z=M[q+14],r=r0*this.S[i],d=Math.hypot(x-c.x,y-c.y,z-c.z);if(S&&d<Math.min(sd,200)+r)put(S,i);if(d-r>o.far||r<d*.003)continue;const p=r+.6+d*.02;let ok=true;if(d>p)for(let e=0;e<24;e+=4)if(F[e]*x+F[e+1]*y+F[e+2]*z+F[e+3]<-p){ok=false;break}if(ok){let l=0;while(d-r>L[l].to)l++;put(L[l],i)}}
  for(const s of this.sets){for(const m of s.ms){m.count=s.n;if(s!==S)m.visible=s.n>0&&!this.hidden}for(const a of[s.at,s.ct])if(a&&s.n){a.clearUpdateRanges();a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}}
}
/** a building or scene that stands still: all its solid parts in one mesh, one shape for its shadow */
class Still{
 constructor(obj){this.obj=obj;this.t=0;this.moving=new Set();this.inv=new THREE.Matrix4();this.look()}
 look(){this.obj.updateMatrixWorld(true);this.snap=new Map();this.rel((m,r)=>this.snap.set(m,r.clone()))}
 rel(f){this.inv.copy(this.obj.matrixWorld).invert();const go=(o,still)=>{for(const c of o.children){if(c.userData.lod)continue;const s=still&&c.visible&&!c.userData.tick&&!this.moving.has(c);if(c.isMesh)f(c,M.multiplyMatrices(this.inv,c.matrixWorld),s);go(c,s)}};go(this.obj,!this.obj.isMesh)}
 build(){const A=[],S=[],nodes=new Set();this.all=[];this.own=[];this.rel((m,r,still)=>{const g=m.geometry,s=this.snap.get(m);if(m.isInstancedMesh||m.isSkinnedMesh||!g?.attributes.position)return;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;
   if(!s||!still||!r.elements.every((v,i)=>Math.abs(v-s.elements[i])<1e-4))return;const e={m,mat:m.material,mask:m.layers.mask,cast:m.castShadow,c:b.center.clone().applyMatrix4(r),r:b.radius*r.getMaxScaleOnAxis(),geometry:g,matrix:r.clone(),one:false,mk:PLAIN.get(m.material)};if(!g.boundingBox)g.computeBoundingBox();const z=g.boundingBox.getSize(V).toArray().sort((a,b)=>b-a);e.w=z[1]*r.getMaxScaleOnAxis();this.all.push(e);if(plain(g,m.material))A.push(e);if(m.castShadow&&!m.customDepthMaterial&&solid(g,m.material))S.push(e);for(let n=m;n!==this.obj;n=n.parent)nodes.add(n)});
  this.snap=null;if(!this.all.length)return false;const a=A.length>1?A:[],only=S.filter(e=>!a.includes(e)),add=(g,mat)=>{const m=new THREE.Mesh(g,mat);m.userData.lod=1;m.matrixAutoUpdate=false;this.obj.add(m);m.updateMatrixWorld(true);this.own.push(m);return m};
  if(a.length){a.sort((x,y)=>S.includes(x)-S.includes(y));const g=merge(a);g.computeBoundingSphere();this.one=add(g,UBER);this.one.receiveShadow=true;for(const e of a){e.one=true;e.m.layers.mask=0;e.geometry.dispose()}}
  if(S.length>1){const L=[],cast=a.filter(e=>S.includes(e));if(cast.length){const g=new THREE.BufferGeometry(),p=this.one.geometry.attributes.position,n=cast.reduce((s,e)=>s+(e.geometry.index||e.geometry.attributes.position).count,0);g.setAttribute('position',p);g.setDrawRange(p.count-n,n);g.boundingSphere=this.one.geometry.boundingSphere;L.push(add(g,SHADE))}if(only.length){const g=merge(only,false);g.computeBoundingSphere();L.push(add(g,only.some(e=>e.mat.side===THREE.DoubleSide)?SHADE2:SHADE))}for(const m of L){m.castShadow=true;m.visible=false}for(const e of S)e.m.castShadow=false;this.sh=L}
  this.lone=S.length===1?S[0].m:null;this.nodes=[...nodes].map(n=>[n,this.sum(n)]);const bb=new THREE.Box3();for(const e of this.all)bb.expandByPoint(V.copy(e.c).addScalar(e.r)).expandByPoint(V.copy(e.c).addScalar(-e.r));bb.getBoundingSphere(SP);this.c=SP.center.clone();this.r=0;for(const e of this.all)this.r=Math.max(this.r,e.c.distanceTo(this.c)+e.r);return true}
 sum(n){const p=n.position,q=n.quaternion,s=n.scale;return p.x*3.1+p.y*5.3+p.z*7.7+q.x*11+q.y*13+q.z*17+q.w*19+s.x*23+s.y*29+s.z*31+(n.visible?1e4:0)}
 /** back to the separate parts */
 undo(){for(const m of this.own){this.obj.remove(m);m.geometry.dispose()}for(const e of this.all){e.m.layers.mask=e.mask;e.m.castShadow=e.cast}this.one=this.sh=null}
 /** false when something in it has begun to move: it is then taken apart and put together again without that part */
 cull(cam){let ok=this.own.every(m=>m.parent===this.obj)&&this.all.every(e=>e.m.parent);for(const[n,s]of this.nodes)if(Math.abs(this.sum(n)-s)>1e-4){this.moving.add(n);ok=false}for(const e of this.all)if(e.one&&e.m.material!==e.mat){this.moving.add(e.m);ok=false}if(!ok){this.undo();this.t=0;this.look();return false}
  const c=V.copy(cam).applyMatrix4(this.inv.copy(this.obj.matrixWorld).invert()),d=Math.max(0,c.distanceTo(this.c)-this.r);
  for(const e of this.all){if(e.one)continue;const q=c.distanceTo(e.c)-e.r,k=q>60&&(e.w<q*(q>150?.007:.0045)||e.r<q*.004)?0:e.mask;if(e.m.layers.mask!==k)e.m.layers.mask=k}
  if(this.one)this.one.visible=this.r>d*.004;this.shade=d<Math.min(170,45+this.r*8);if(this.lone)this.lone.castShadow=this.shade;return true}
}
export class Batches{
 constructor(ctx){this.ctx=ctx;this.list=new Set();this.still=new Map();this.queue=[];this.casters=new Set();this.F=new Float32Array(24);this.last=new Float32Array(9);this.pv=new THREE.Matrix4();this.t=0;
  const sm=ctx.renderer.shadowMap,R=sm.render;sm.render=(l,s,c)=>{if(s!==ctx.scene||!l.length||(!sm.autoUpdate&&!sm.needsUpdate))return R.call(sm,l,s,c);const on=[];for(const b of this.list){const s=b.sh;if(s?.n)for(const m of s.ms)on.push(m)}for(const q of this.still.values())if(q.sh&&q.shade)on.push(...q.sh);for(const m of this.casters)on.push(m);for(const m of on)m.visible=true;try{R.call(sm,l,s,c)}finally{for(const m of on)m.visible=false}}}
 /** hand over a finished object that mostly stands still; parts that move or tick are left alone */
 add(obj){if(obj?.isObject3D)this.queue.push(new Still(obj))}
 remove(obj){this.still.delete(obj);this.queue=this.queue.filter(q=>q.obj!==obj)}
 /** for things with joints: the meshes directly inside a group cast their shadow as one shape */
 oneShadow(G){const L=G.children.filter(m=>m.isMesh&&m.castShadow&&solid(m.geometry,m.material));if(L.length<2)return G;for(const m of L){m.updateMatrix();m.castShadow=false}const m=new THREE.Mesh(merge(L.map(m=>({geometry:m.geometry,matrix:m.matrix})),false),SHADE);m.castShadow=true;m.visible=false;m.userData.lod=1;m.frustumCulled=false;G.add(m);this.casters.add(m);return G}
 update(dt){const c=this.ctx.camera;c.updateMatrixWorld();this.t+=dt;
  if(this.queue.length){for(const q of this.queue)q.t+=dt;const i=this.queue.findIndex(q=>q.t>.8);if(i>=0){const q=this.queue.splice(i,1)[0];try{if(q.build()){this.still.set(q.obj,q);q.cull(c.position)}}catch(e){console.error('batch',e)}}}
  const L=this.last,w=c.matrixWorld.elements,p=c.position,P=c.projectionMatrix.elements,mv=Math.abs(w[12]-L[0])+Math.abs(w[13]-L[1])+Math.abs(w[14]-L[2])>.3||Math.abs(w[8]-L[3])+Math.abs(w[9]-L[4])+Math.abs(w[10]-L[5])>.008||P[0]!==L[6]||P[5]!==L[7];
  if(mv){L.set([w[12],w[13],w[14],w[8],w[9],w[10],P[0],P[5]]);const e=this.pv.multiplyMatrices(c.projectionMatrix,M.copy(c.matrixWorld).invert()).elements,F=this.F;for(let i=0;i<6;i++){const a=i>>1,s=i&1?-1:1,o=i*4;let l=0;for(let k=0;k<4;k++)F[o+k]=e[k*4+3]+s*e[k*4+a];l=Math.hypot(F[o],F[o+1],F[o+2])||1;for(let k=0;k<4;k++)F[o+k]/=l}}
  for(const b of this.list)if(mv||b.dirty)b.cull(this.F,p);if(this.t>.15||mv&&this.t>.05){this.t=0;for(const[k,q]of this.still)if(!q.cull(p)){this.still.delete(k);this.queue.push(q)}}}
}
