// Christmas in the old town (winter only): markets beside the station, on Werdmühleplatz with the Singing Christmas Tree, in the Rosenhof and on Hirschenplatz; stars over Rennweg and Niederdorfstrasse.
import * as THREE from 'three';
import {Batch} from '../js/batch.js';
import * as P from './christmas-market-parts.js';
const {sin,cos,PI,hypot,floor,max,min,atan2}=Math,E=PI/2;
const HUT={w:['wine','Glühwein & Punsch','#6f4a2c','#6e1b20'],c:['candles','Cherzezieh','#75502f'],t:['toys','Holzspielzeug','#694528'],b:['balls','Christbaumkugeln','#6f4a2c','#26364f'],g:['biscuits','Guetzli & Lebkuchen','#7a5230'],l:['wool','Mützen & Finken','#64432a','#26364f'],r:['raclette','Raclette','#6f4a2c','#6e1b20']};
// huts: kind, x, z, direction of the front; tables x, z
const PLACES=[
 {id:'werd',x:162,z:-188,tree:[165.8,-199.5,.3],huts:[['g',150.9,-204,E],['c',150.8,-196.5,E],['t',151,-187,E],['w',158.4,-188.6,E],['b',158,-199.6,E],['r',164.6,-168.2,0]],tables:[[163.6,-189],[166.4,-186.6],[162.7,-185.6]],crowd:[[164.6,-192.6],[166,-192],[167.4,-192.8],[168.9,-191.6],[165.4,-190.9],[167.6,-190.6]]},
 {id:'hb',x:245,z:-466,crystal:[247.8,-467],huts:[['w',243,-472,1.18],['g',239.9,-463.6,1.18],['t',237,-457,1.18],['r',248.6,-475,.15],['l',254.4,-471.2,-.8],['b',254.8,-464.8,-1.35]],tables:[[241.4,-458.4],[249.6,-461.6],[250.8,-471.2]],crowd:[]},
 {id:'rosenhof',x:429,z:21,huts:[['w',419.9,19.4,E],['c',419.9,23.9,E],['l',438.7,19.4,-E],['t',438.7,23.9,-E],['g',428.6,24.6,PI]],tables:[[424,20],[425.4,22.6],[435.2,21.4]],crowd:[]},
 {id:'hirschen',x:468,z:-32,huts:[['w',468.8,-38.6,-E],['b',468.8,-32.6,-E],['g',468.6,-23.2,-E]],tables:[[467.6,-35.6]],crowd:[]},
];
const LINES=[{id:'renn',gap:17,star:3,p:[[132,-20.6],[142.6,-2],[145.6,3.4],[171.2,48.8],[184.4,71.4],[197.3,89.7]]},{id:'renn2',gap:17,star:3,p:[[95,-87.6],[130.5,-23.3]]},{id:'dorfN',gap:15,p:[[474,-258],[468.8,-232.2],[466.8,-196.7],[467.8,-147]]},{id:'dorfM',gap:15,p:[[463.2,-121],[461.5,-100.6],[459.2,-74.5],[459.9,-55.4],[461.2,-42.7]]},{id:'dorfS',gap:15,p:[[462.8,-25.4],[464.4,-2],[465.1,11.2],[464.7,22.5],[466.7,43.9],[467.5,50.2],[473.4,78.5]]}];
const pause=()=>new Promise(r=>setTimeout(r,0));
export default{id:'christmas-market',order:45,
 init(ctx){this.ctx=ctx;this.w=ctx.world;this.blocks=[];this.t=0;this.S=[];
  for(const p of PLACES){const B=p.blocks=[];for(const[,x,z,a]of p.huts)for(const s of[-.8,.8])B.push([x+cos(a)*s,z-sin(a)*s,1.2]);for(const[x,z]of p.tables)B.push([x,z,.95]);for(const[x,z]of p.crowd)B.push([x,z,.35]);if(p.tree)B.push([p.tree[0],p.tree[1],4.2]);if(p.crystal)B.push([...p.crystal,2.6]);
   for(const[x,z,r]of B)if(r>.5)ctx.scatter.skip.push({x,z,r:r+.25});this.S.push({...p,r:330,make:b=>this.market(p,b)})}
  for(const l of LINES){const m=l.p[l.p.length>>1];this.S.push({...l,x:(l.p[0][0]+l.p.at(-1)[0])/2,z:(l.p[0][1]+l.p.at(-1)[1])/2,r:320,blocks:[],make:b=>this.street(l,b)})}
  this.choir=[0,1,2,3,4].map(v=>{const g=P.singer(v).geometries();return new Batch(ctx,{parts:Object.entries(g).map(([k,geometry])=>({geometry,material:k==='matte'?P.SHOW:ctx.kit.MAT[k],mat:k}))},14,{far:150})});
  const n=this.NP=72,g=new THREE.BufferGeometry();this.pp=new THREE.BufferAttribute(new Float32Array(n*3),3);this.pa=new THREE.BufferAttribute(new Float32Array(n*2),2);g.setAttribute('position',this.pp);g.setAttribute('a',this.pa);
  this.sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color()},h:{value:600}},vertexShader:'attribute vec2 a;varying float o;uniform float h;void main(){o=a.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(300.,a.x*h/max(.5,-p.z));}',fragmentShader:'varying float o;uniform vec3 c;void main(){vec2 p=gl_PointCoord*2.-1.;float d=1.-dot(p,p);if(d<=0.)discard;gl_FragColor=vec4(c,o*d*d);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  this.steam=new THREE.Points(g,this.sm);this.steam.frustumCulled=false;this.steam.visible=false;ctx.scene.add(this.steam)},
 async market(p,b){const w=this.w,r=this.ctx.kit.rng('market-'+p.id),y0=w.terrain(p.x,p.z),at=(x,z,a,f)=>b.at(x-p.x,w.terrain(x,z)-y0,z-p.z,a,f),hot=[],L=[],o={hot,singers:L};
  for(const[k,x,z,a]of p.huts){const[g,name,col,bg]=HUT[k];at(x,z,a,()=>P.hut(b,r,{g,name,col,bg}));if(k==='w')for(const s of[-.95,-.4])hot.push([x+cos(a)*s+sin(a)*1.02,w.terrain(x,z)+1.5,z-sin(a)*s+cos(a)*1.02,1]);await pause()}
  for(const[x,z]of p.tables){at(x,z,0,()=>{P.table(b,r);const n=2+r()*2|0,a0=r()*6;for(let i=0;i<n;i++){const a=a0+i*2.2;b.at(sin(a)*.72,0,cos(a)*.72,a+PI+(r()-.5)*.5,()=>P.figure(b,{...P.people(r),mug:1}),.94+r()*.1)}});hot.push([x,w.terrain(x,z)+1.25,z,.5]);await pause()}
  for(const[x,z]of p.crowd)at(x,z,atan2(p.tree[0]-x,p.tree[1]-z),()=>b.at(0,0,0,0,()=>P.figure(b,{...P.people(r),mug:r()<.4}),r()<.3?.72:.95+r()*.1));
  if(p.tree){const[x,z,a]=p.tree,y=w.terrain(x,z);let S;at(x,z,a,()=>{S=P.stage(b,r)});for(const s of S)L.push([x+s[0]*cos(a)+s[2]*sin(a),y+s[1],z-s[0]*sin(a)+s[2]*cos(a),a+s[3]*.75,s[4]])}
  if(p.crystal){const[x,z]=p.crystal;at(x,z,0,()=>{o.gem=P.crystalTree(b,r)});o.gem.position.set(x-p.x,w.terrain(x,z)-y0,z-p.z)}return o},
 /** stars on strings between the houses, Advent windows on the walls */
 async street(l,b){const w=this.w,r=this.ctx.kit.rng(l.id),X=this.cur.x,Z=this.cur.z,y0=w.terrain(X,Z);let k=0,run=l.gap*.4;const taken=[];
  for(let i=1;i<l.p.length;i++){const[ax,az]=l.p[i-1],[bx,bz]=l.p[i],len=hypot(bx-ax,bz-az),dx=(bx-ax)/len,dz=(bz-az)/len;for(;run<len;run+=l.gap){const x=ax+dx*run,z=az+dz*run,y=w.terrain(x,z)-y0,W=[];
    for(const s of[-1,1]){const q=w.wall(x-dz*s*1.6,z+dx*s*1.6,13);W.push(q&&(q.x-x)*-dz*s+(q.z-z)*dx*s>1.2?q:null)}
    if(W[0]&&W[1]){const c=[(W[0].x+W[1].x)/2-X,y+6.6,(W[0].z+W[1].z)/2-Z],e=W.map(q=>[q.x-X,y+7.7,q.z-Z]);P.cable(b,e[0],c,e[1]);for(const q of e)b.box(q[0],q[1]-.06,q[2],.12,.12,.12,'#33383c','metal');
     b.at(c[0],c[1]-(l.star?1:.85),c[2],atan2(dx,dz),()=>{if(l.star)P.star3(b,.9);else P.comet(b,.72);b.tube([[0,l.star?.85:.7,0],[0,l.star?1:.85,0]],.01,'#22262a')})}
    const q=W[k%2];if(q&&q.width>5){const tx=q.nz,tz=-q.nx,lo=(q.ax-q.x)*tx+(q.az-q.z)*tz,hi=(q.bx-q.x)*tx+(q.bz-q.z)*tz,on=u=>[-1.15,0,1.15].every(v=>{const h=w.wall(q.x+tx*(u+v)+q.nx*.4,q.z+tz*(u+v)+q.nz*.4,1.2);return h&&Math.abs(h.d-.4)<.12&&h.nx*q.nx+h.nz*q.nz>.99}),s=[2.6,-2.6,1.6,-1.6,3.6,-3.6,0].find(u=>u>min(lo,hi)+1.3&&u<max(lo,hi)-1.3&&on(u)),wx=q.x+tx*s,wz=q.z+tz*s;if(s!==undefined&&!taken.some(t=>hypot(t[0]-wx,t[1]-wz)<6)){taken.push([wx,wz,q.nx,q.nz]);b.at(wx-X,w.terrain(wx,wz)-y0+3.7,wz-Z,q.ry,()=>P.advent(b,r,String(1+(k*7+l.id.length*3+l.p.length)%24)))}}
    k++;await pause()}run-=len}return{hot:[],singers:[],taken}},
 ready(s){const i=floor(s.x/250),j=floor(s.z/250);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!this.w.tiles.get((i+a)+'_'+(j+b))?.state)return false;return true},
 async build(s){this.busy=true;try{await this.w.exact(s.x,s.z);this.cur=s;const b=new this.ctx.kit.Builder(),o=await s.make(b),G=b.build();if(s.huts)G.traverse(m=>{if(m.isMesh)for(const k in P.LIT)if(m.material===this.ctx.kit.MAT[k])m.material=P.LIT[k]});if(o.gem)G.add(o.gem);G.position.set(s.x,this.w.terrain(s.x,s.z),s.z);G.updateMatrixWorld(true);s.o=o;s.G=G;this.ctx.scene.add(G);this.ctx.batches.add(G)}catch(e){s.bad=true;console.error('christmas-market',s.id,e)}this.busy=false;this.list()},
 drop(s){this.ctx.batches.remove(s.G);this.ctx.scene.remove(s.G);s.G.traverse(m=>{if(m.isMesh)m.geometry.dispose()});s.G=s.o=null;this.list()},
 list(){this.blocks=this.S.filter(s=>s.G).flatMap(s=>s.blocks)},
 update(dt){const ctx=this.ctx,f=ctx.focus,win=ctx.time.season==='winter';this.t-=dt;if(this.t<0){this.t=.4;let best=null,bd=1e9;for(const s of this.S){const d=s.d=hypot(s.x-f.x,s.z-f.z);if(s.G){if(!win||d>s.r*1.35)this.drop(s)}else if(win&&!s.bad&&d<s.r&&d<bd&&this.ready(s)){best=s;bd=d}}if(best&&!this.busy)this.build(best)}
  // riders bump gently against the huts
  const p=ctx.player?.pos;if(p&&ctx.mode==='ride')for(const[a,b,r]of this.blocks){const x=p.x-a,z=p.z-b,R=r+.35;if(x<R&&x>-R&&z<R&&z>-R){const d=hypot(x,z);if(d<R&&d>.01){p.x+=x/d*(R-d);p.z+=z/d*(R-d)}}}
  // the choir sings from early afternoon until nine, swaying together
  const T=ctx.time.elapsed,h=ctx.time.hour,N=[0,0,0,0,0],s=this.S[0];if(s.G&&s.d<170&&h>=14&&h<21)s.o.singers.forEach((q,i)=>{const v=i*3%5,b=sin(T*1.9+q[1]*.5);this.choir[v].set(N[v]++,q[0],q[1]+Math.abs(b)*.015,q[2],q[3]+sin(T*.7+i*1.7)*.12,q[4],0,b*.055)});
  if(N[0]||this.sang)this.choir.forEach((c,v)=>c.commit(N[v]));this.sang=N[0]>0;this.puff(T)},
 puff(T){const f=this.ctx.focus,L=[];for(const s of this.S)if(s.o&&s.d<120)for(const q of s.o.hot){const d=hypot(q[0]-f.x,q[2]-f.z);if(d<70)L.push([d,q])}this.steam.visible=L.length>0;if(!L.length)return;L.sort((a,b)=>a[0]-b[0]);const U=this.ctx.kit.U,wi=U.wind.value,M=6,n=this.NP/M;
  for(let i=0;i<this.NP;i++){const q=L[i/n|0]?.[1],k=i%n;if(!q){this.pa.setXY(i,0,0);continue}const u=(T*.3+k/n)%1,b=u*u;this.pp.setXYZ(i,q[0]+sin(k*7+T*.7)*.12*u*q[3]+wi*.5*b,q[1]+u*(.35+q[3]*.6),q[2]+cos(k*5+T*.6)*.12*u*q[3]+wi*.25*b);this.pa.setXY(i,(.1+u*.4)*(.4+q[3]*.6),.32*min(1,u*7)*(1-u))}
  this.pp.needsUpdate=this.pa.needsUpdate=true;this.sm.uniforms.c.value.set('#e8dccb').multiplyScalar(1-U.night.value*.62);this.sm.uniforms.h.value=innerHeight*this.ctx.renderer.getPixelRatio()/(2*Math.tan(this.ctx.camera.fov*PI/360))}
};
