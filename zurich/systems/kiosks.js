// Puts the stands and café terraces on the pavements: works out where there is room beside the carriageway, the tracks, the doors and the trees.
import * as THREE from 'three';
const {hypot,min,max,abs,sin,cos,PI,floor}=Math,hash=(x,z)=>{const v=abs(sin(x*12.9898+z*78.233)*43758.5453);return v-floor(v)};
// places for stands: x, z, winter stand, summer stand (the exact spot is looked for around it)
const SPOTS=[[628,738,'marroni_hut','glace_cart'],[258,748,'marroni_hut','glace_cart'],[142,2,'marroni_hut',0],[92,-468,'marroni_hut','sausage_stand'],[486,-240,'marroni_hut',0],[266,325,'marroni_hut','glace_cart'],[-474,-1290,'sausage_stand','sausage_stand'],[-1712,-85,'marroni_hut','glace_cart'],[520,690,'marroni_hut','glace_cart'],[783,1310,0,'glace_cart'],[-122,1716,0,'glace_cart'],[214,20,'marroni_hut','glace_cart'],[-666,-2222,'marroni_hut','glace_cart'],[2572,-3478,'sausage_stand','sausage_stand'],[-2078,-548,'sausage_stand','sausage_stand'],[-878,-340,'marroni_hut','sausage_stand'],[-2890,-3163,'marroni_hut',0],[1240,886,'marroni_hut','glace_cart'],[60,-2068,'marroni_hut','sausage_stand'],[540,-4290,'marroni_hut','sausage_stand']];
const CLOTH=['#f3ecdc','#b5372f','#2f5f4a','#e2b64a','#27476b','#d9d3c5','#8f3d4c'],WOOL=['#a8352f','#3f5f73','#7b7f58','#c98a3a','#6a4a63','#8c8f91'];
const MAXN={marroni_hut:8,sausage_stand:6,newspaper_kiosk:16,glace_cart:8,terrace_set:170,parasol:130,terrace_extra:90,vending_machine:90};
export default{id:'kiosks',order:46,
 async init(ctx){this.ctx=ctx;this.w=ctx.world;const R=ctx.registry;this.F={};this.C=new Map();this.tiles=new Set();this.blocks=[];this.live=[];this.t=0;this.fx=this.fz=1e9;this.dirty=true;
  for(const n in MAXN){if(R.models.get(n)?.file!=='models/kiosks.js')continue;const k=n==='vending_machine'?4:R.models.get(n).variants[n];for(let v=0;v<k;v++)this.F[n+v]=await R.fleet(n,v,MAXN[n],{far:n==='terrace_set'||n==='terrace_extra'?130:n==='vending_machine'?180:320})}
  if(this.F.vending_machine0)R.models.delete('vending_machine'); // the map does not say what kind of machine a point is: this system chooses and turns them
  this.water=ctx.world.city.water||[];
  this.w.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e!=='add'){this.tiles.delete(t);for(const[q,c]of this.C)if(c.k===k)this.C.delete(q)}else{this.tiles.add(t);
    const S=t.shops,P=t.pts;for(let i=0;i<S.length;i+=5)if(S[i]<3)this.C.set(k+'s'+i,{k,x:S[i+1],z:S[i+3],kind:'cafe'});for(let i=0;i<P.length;i+=6)if(P[i]===14||P[i]===30)this.C.set(k+'p'+i,{k,x:P[i+1],z:P[i+3],ry:P[i+4],kind:P[i]===14?'machine':'kiosk'});
    SPOTS.forEach((s,i)=>{if(floor(s[0]/250)===t.i&&floor(s[1]/250)===t.j)this.C.set('spot'+i,{k,x:s[0],z:s[1],kind:'spot',win:s[2],sum:s[3]})})}this.dirty=true});
  // smoke
  const n=this.NP=60,g=new THREE.BufferGeometry();this.pp=new THREE.BufferAttribute(new Float32Array(n*3),3);this.pa=new THREE.BufferAttribute(new Float32Array(n*2),2);g.setAttribute('position',this.pp);g.setAttribute('a',this.pa);
  this.sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color('#c9ccd0')},h:{value:600}},vertexShader:'attribute vec2 a;varying float o;uniform float h;void main(){o=a.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(400.,a.x*h/max(.5,-p.z));}',fragmentShader:'varying float o;uniform vec3 c;void main(){vec2 p=gl_PointCoord*2.-1.;float d=1.-dot(p,p);if(d<=0.)discard;gl_FragColor=vec4(c,o*d*d);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  this.smoke=new THREE.Points(g,this.sm);this.smoke.frustumCulled=false;this.smoke.visible=false;ctx.scene.add(this.smoke)},
 wet(x,z){x*=10;z*=10;for(const q of this.water){let o=false;for(const g of q)for(let i=0,j=g.length-2;i<g.length;j=i,i+=2)if(g[i+1]>z!==g[j+1]>z&&x<(g[j]-g[i])*(z-g[i+1])/(g[j+1]-g[i+1])+g[i])o=!o;if(o)return true}return false},
 /** is a circle free of carriageway, tracks, walls, furniture and other stands? foot = room kept beside the middle of a footpath */
 free(x,z,r,{wall=r+.1,foot=.5,lane=1.8,pts=true}={}){const w=this.w,ctx=this.ctx;
  for(const s of ctx.scatter.skip)if(hypot(s.x-x,s.z-z)<s.r+r)return false;
  const W=w.wall(x,z,12);if(W&&(W.d<wall||(x-W.x)*W.nx+(z-W.z)*W.nz<0))return false;
  let bad=false;w.street(x,z,8,s=>{if(!bad&&s.c<=8)bad=seg(s.p,x,z)<s.w/2+r+.25;else if(!bad){const d=seg(s.p,x,z);if(d<(s.c===9?lane:s.c===15?1.5:s.c===16?3.5:s.c===10?s.w/2:s.c===13?s.w/2+.4:foot)+r)bad=true}return false});if(bad)return false;
  for(const p of ctx.sys['tram-stops']?.pl||[])if(abs(p.x-x)<60&&abs(p.z-z)<60&&seg(p.p,x,z)<(p.w||3)/2+r+.4)return false;
  if(pts)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const t=w.tiles.get((floor(x/250)+a)+'_'+(floor(z/250)+b));if(!t?.pts)continue;const P=t.pts;for(let i=0;i<P.length;i+=6){const k=P[i];if(k===14||k===18||k===29||k===30)continue;const dx=P[i+1]-x,dz=P[i+3]-z;if(abs(dx)<4&&abs(dz)<4&&hypot(dx,dz)<r+(k===10||k===6?2:k===11||k===24?1.6:k===7?1.2:.4))return false}}
  for(const f of ctx.quarters?.finds||[])if(abs(f.x-x)<9&&abs(f.z-z)<9&&hypot(f.x-x,f.z-z)<r+3)return false;
  for(const o of this.live)if(abs(o.x-x)<5&&abs(o.z-z)<5&&hypot(o.x-x,o.z-z)<o.r+r)return false;return true},
 flat(x,z,r){const t=(a,b)=>this.w.terrain(x+a,z+b);return max(abs(t(r,0)-t(-r,0)),abs(t(0,r)-t(0,-r)))/(2*r)},
 add(L,n,v,x,z,ry,r,col,sum){const o={n,v,x,z,ry,r,col,when:sum};L.push(o);if(r)this.live.push(o)},
 make(c){const L=c.L=[],w=this.w,h=hash(c.x,c.z);
  if(c.kind==='cafe'){const st=w.street(c.x,c.z,30,s=>s.c<=9||s.c===11),W=w.wall(c.x,c.z,9,st);if(!W||W.width<3)return;const tx=W.nz,tz=-W.nx,at=(s,o)=>[W.x+tx*s+W.nx*o,W.z+tz*s+W.nz*o],lo=((W.ax-W.x)*tx+(W.az-W.z)*tz),hi=((W.bx-W.x)*tx+(W.bz-W.z)*tz),a=max(-6,min(lo,hi)+1),b=min(6,max(lo,hi)-1),style=h*3|0,cloth=CLOTH[h*97%7|0],wool=WOOL[h*61%6|0],row=[[],[]];
   if(this.flat(...at(0,1.5),1.2)>.075)return;const n0=L.length,S0=this.live.length;
   for(const side of[-1,1])for(let k=0;k<3;k++){const s=side*(1.55+k*1.95);if(s<a||s>b)continue;for(const j of[0,1]){const[x,z]=at(s,j?2.75:.85);if((!j||row[0].includes(s))&&this.free(x,z,.72,{wall:.6,foot:.3,lane:1.7})){row[j].push(s);this.add(L,'terrace_set',style,x,z,W.ry+(hash(x,z)-.5)*.16+(j?.05:0),.72,wool,j||k===2?1:2)}}}
   if(row[0].length+row[1].length<2){L.length=n0;this.live.length=S0;return}
   // a parasol between the rows where the canopy stays clear of the wall and the carriageway
   if(h<.86)for(const s of row[0]){const[x,z]=at(s,1.85);const q=w.street(x,z,12,s=>s.c<=8);if(q&&q.d<q.w/2+1.25||w.wall(x,z,1.5))continue;if(L.some(o=>o.n==='parasol'&&hypot(o.x-x,o.z-z)<1.9))continue;if(this.free(x,z,.2,{foot:.3,pts:true})||row[1].includes(s))this.add(L,'parasol',0,x,z,W.ry,0,cloth)}
   const e=max(...row[0]),f=min(...row[0]);for(const s of[e+1.25,f-1.25]){const[x,z]=at(s,.75);if(s<b+.8&&s>a-.8&&this.free(x,z,.42,{wall:.3,foot:.3}))this.add(L,'terrace_extra',1,x,z,W.ry+PI/2,.4)}
   const[mx,mz]=at(h<.5?.62:-.62,1.9);if(this.free(mx,mz,.3,{foot:.3}))this.add(L,'terrace_extra',0,mx,mz,W.ry+PI/2+.2,.3);return}
  if(c.kind==='machine'){let near=false;for(const t of this.tiles)if(abs((t.i+.5)*250-c.x)<150&&abs((t.j+.5)*250-c.z)<150){const P=t.pts;for(let i=0;i<P.length;i+=6)if((P[i]===11||P[i]===24)&&hypot(P[i+1]-c.x,P[i+3]-c.z)<18)near=true}if(this.ctx.scatter.skip.some(s=>hypot(s.x-c.x,s.z-c.z)<s.r))return;const T=near||(this.ctx.sys['tram-stops']?.pl||[]).some(p=>abs(p.x-c.x)<60&&abs(p.z-c.z)<60&&seg(p.p,c.x,c.z)<9),st=w.street(c.x,c.z,25,s=>s.c<=9);let x=c.x,z=c.z,W=w.wall(x,z,3.2),q;let shops=0;for(const[,o]of this.C)if(o.kind==='cafe'&&hypot(o.x-x,o.z-z)<45)shops++;
   if(T)q=1;else if(W&&W.width>4&&shops>1&&h<.4)q=0;else q=st&&st.c<9&&st.d<st.w/2+3.5&&h<.75?2:3;
   // out of the carriageway, then back against the wall if there is one
   if(st&&st.c<9&&st.d<st.w/2+.55){const l=st.d||1,dx=st.d>.05?(x-st.x)/l:-st.dz,dz=st.d>.05?(z-st.z)/l:st.dx,o=st.w/2+.6;x=st.x+dx*o;z=st.z+dz*o;W=w.wall(x,z,3.2)}
   const D=[.45,.3,.2,.2][q];let ry=st?Math.atan2(st.x-x,st.z-z):c.ry;const inside=W&&(x-W.x)*W.nx+(z-W.z)*W.nz<0;if(W&&(q<2||inside||W.d<D)){x=W.x+W.nx*D;z=W.z+W.nz*D;ry=W.ry}
   if(this.live.some(o=>hypot(o.x-x,o.z-z)<o.r+.5))return;this.add(L,'vending_machine',q,x,z,ry,.5);return}
  if(c.kind==='kiosk'){for(let k=0;k<13;k++){const a=k*2.4,r=k?1+k*.35:0,x=c.x+sin(a)*r,z=c.z+cos(a)*r;if(this.free(x,z,1.75,{wall:1.7,foot:.4,lane:1.5})&&this.flat(x,z,1.5)<.06){const s=w.street(x,z,40,s=>s.c<=11);this.add(L,'newspaper_kiosk',h*2|0,x,z,s?Math.atan2(s.x-x,s.z-z):c.ry,2);return}}return}
  for(let k=0;k<170;k++){const a=k*2.4,r=2.6*Math.sqrt(k),x=c.x+sin(a)*r,z=c.z+cos(a)*r;if(this.flat(x,z,1.3)>.055||!this.free(x,z,1.6,{wall:2.2,foot:1.1,lane:2.2})||this.wet(x,z))continue;const s=w.street(x,z,45,s=>s.c<=11||s.c===9);const ry=s?Math.atan2(s.x-x,s.z-z):0;if(c.win)this.add(L,c.win,h*2|0,x,z,ry,1.75,null,3);if(c.sum)this.add(L,c.sum,0,x,z,ry,c.win?0:1.4,null,4);c.at=[x,z];return}},
 update(dt){const ctx=this.ctx,w=this.w,f=ctx.focus;this.t-=dt;if(this.t<0){this.t=.25;
   // work out the nearest places that are still open, a few milliseconds at a time
   const Q=[];for(const c of this.C.values()){c.d=hypot(c.x-f.x,c.z-f.z);if(!c.L&&c.d<(c.kind==='cafe'?150:c.kind==='machine'?190:330))Q.push(c)}
   if(Q.length){const O={spot:0,kiosk:1,machine:2,cafe:3};Q.sort((a,b)=>O[a.kind]-O[b.kind]||a.d-b.d);this.live=[];for(const c of this.C.values())if(c.L)for(const o of c.L)if(o.r)this.live.push(o);const t0=performance.now();
    for(const c of Q){const i=floor(c.x/250),j=floor(c.z/250);let ok=true;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const t=w.tiles.get((i+a)+'_'+(j+b));if(!t?.state&&i+a>=-24&&i+a<20&&j+b>=-24&&j+b<20)ok=false}if(!ok)continue;this.make(c);this.dirty=true;if(performance.now()-t0>(ctx.started?4:40))break}}
   const s=ctx.time.season;if(this.dirty||s!==this.season||hypot(f.x-this.fx,f.z-this.fz)>18){this.dirty=false;this.season=s;this.fx=f.x;this.fz=f.z;this.fill(s==='winter')}}
  this.puff(dt)},
 fill(win){const N={},ctx=this.ctx;for(const k in this.F)N[k]=0;this.blocks=[];this.fires=[];let live=0;const Q=[...this.C.values()].filter(c=>c.L?.length).sort((a,b)=>a.d-b.d);
  for(const c of Q){if(c.kind==='cafe'&&(c.d>170||++live>40))continue;for(const o of c.L){if(o.when===3&&!win||o.when===4&&win||win&&o.when===1)continue;let v=o.v;if(o.n==='terrace_set')v+=win?3:0;else if(o.n==='parasol')v=win?1:0;const k=o.n+v,F=this.F[k];if(!F||N[k]>=MAXN[o.n])continue;const y=this.w.ground(o.x,o.z),i=N[k]++;F.set(i,o.x,y,o.z,o.ry);if(o.col)F.color(i,o.col);
    if(o.n!=='parasol')this.blocks.push([o.x,o.z,o.r||1.5]);if(o.n==='marroni_hut'||o.n==='sausage_stand'){const m=o.n==='marroni_hut',lx=m?-.8:-.6,lz=m?-.25:.5,cs=cos(o.ry),sn=sin(o.ry);this.fires.push({x:o.x+lx*cs+lz*sn,z:o.z-lx*sn+lz*cs,y:y+(m?3.15:1.3),m,d:c.d})}}}
  for(const k in this.F)this.F[k].commit(N[k]);this.fires.sort((a,b)=>a.d-b.d)},
 puff(){const L=(this.fires||[]).filter(q=>hypot(q.x-this.ctx.focus.x,q.z-this.ctx.focus.z)<130).slice(0,3);this.smoke.visible=L.length>0;if(!L.length)return;const T=this.ctx.time.elapsed,n=this.NP/3,wi=this.ctx.kit.U.wind.value,ni=this.ctx.kit.U.night.value;
  for(let i=0;i<this.NP;i++){const q=L[i/n|0],k=i%n,u=q?(T*.22+k/n)%1:0;if(!q){this.pa.setXY(i,0,0);continue}const b=u*u;this.pp.setXYZ(i,q.x+(.35+wi*1.6)*b+sin(k*7+T*.6)*.16*u,q.y+u*(q.m?1.9:.8),q.z+(.2+wi*.8)*b+cos(k*5+T*.5)*.16*u);this.pa.setXY(i,.14+u*(q.m?.9:.5),(q.m?.3:.16)*min(1,u*8)*(1-u))}
  this.pp.needsUpdate=this.pa.needsUpdate=true;this.sm.uniforms.c.value.setScalar(.62*(1-ni*.86));this.sm.uniforms.h.value=innerHeight*this.ctx.renderer.getPixelRatio()/(2*Math.tan(this.ctx.camera.fov*PI/360))}
};
/** distance from x,z to a line x0,z0,x1,z1,... */
function seg(p,x,z){let b=1e9;for(let i=0;i+3<p.length;i+=2){const dx=p[i+2]-p[i],dz=p[i+3]-p[i+1],q=max(0,min(1,((x-p[i])*dx+(z-p[i+1])*dz)/(dx*dx+dz*dz||1)));b=min(b,hypot(p[i]+dx*q-x,p[i+1]+dz*q-z))}return b}
