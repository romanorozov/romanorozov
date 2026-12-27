// Lamps for every street, and their light. Between houses they hang on a cable over the middle of the road, in the old town square
// lanterns sit on the walls, elsewhere they stand on masts. The mapped lamps keep their place and get the type that suits it.
// Light: one small light map per tile, drawn over ground and house walls with their own colours; 4 real lights follow the player.
import * as THREE from 'three';
import {U,rng} from '../js/kit.js';
const T=250,K=1000,LM=384,GAP=30,{hypot,min,max,floor,round,abs,PI,atan2,sin,cos}=Math;
// roughly Central, Seilergraben, Hirschengraben, Bellevue, Fraumünster, Rennweg, Lindenhof
const OLD=[[270,-330],[480,-440],[600,-230],[690,60],[680,320],[590,530],[440,560],[230,520],[125,330],[115,20],[170,-190]];
const inside=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if(b>z!==e>z&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c};
const HEAD=[[0,8.05,1.3],[0,4.4,0],[0,3.8,0],[0,4.6,.62],[0,-.36,0]]; // where the light sits in each model
const REACH=[17,11,11,10,15];
const TONE='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>';
export default{id:'street-lamps',order:42,lamps:[],
async init(ctx){this.ctx=ctx;this.w=ctx.world;this.tiles=new Map();this.grid=new Map();this.queue=[];this.dirty=true;this.lx=1e9;this.lz=1e9;
 const R=ctx.registry;this.fl=[];for(let v=0;v<4;v++)this.fl.push(await R.fleet('street_lamp',v,700));this.fl.push(await R.fleet('lamp_wire',0,700));
 R.models.delete('street_lamp'); // from here on this system stands the mapped lamps too, so the scatter leaves them out
 const cg=new THREE.CylinderGeometry(1,1,1,5,1,true);this.cab=new THREE.InstancedMesh(cg,new THREE.MeshStandardMaterial({color:'#24282a',roughness:.6}),3500);this.cab.count=0;this.cab.frustumCulled=false;ctx.scene.add(this.cab);
 this.gain={value:0};const add={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:false};this.add=add;
 // glow around each lamp
 const N=this.N=4000,hg=this.hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));hg.setAttribute('sz',new THREE.BufferAttribute(new Float32Array(N),1));hg.setDrawRange(0,0);
 this.hm=new THREE.ShaderMaterial({...add,polygonOffset:false,uniforms:{g:this.gain,px:{value:500},mist:{value:0}},vertexShader:`attribute float sz;uniform float px,mist;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=length(p.xyz);p.xyz*=1.-min(.5,.6/d);gl_Position=projectionMatrix*p;float s=sz*(1.+1.6*mist)*px/max(.5,-p.z);gl_PointSize=clamp(s,2.5,420.);a=min(1.,s/2.5)*smoothstep(1.,5.,d)*(1.-smoothstep(500.,800.,d))/(1.+d*d*.00004*(1.+mist*8.));}`,
  fragmentShader:`uniform float g,mist;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=1.-r;gl_FragColor=vec4(vec3(1.,.66,.34)*(k*k*k*.42+pow(k,9.)*.9)*a*g*(1.+mist*.5),1.);${TONE}}`});
 this.halo=new THREE.Points(hg,this.hm);this.halo.frustumCulled=false;this.halo.renderOrder=6;this.halo.visible=false;ctx.scene.add(this.halo);
 this.pm=new THREE.ShaderMaterial({...add,side:THREE.DoubleSide,uniforms:{g:this.gain},vertexShader:'attribute vec2 quv;varying vec2 q;void main(){q=quv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform float g;varying vec2 q;void main(){float r=dot(q,q);gl_FragColor=vec4(vec3(1.,.7,.4)*.17*g*max(0.,1.-r)/(1.+5.*r),1.);${TONE}}`});
 this.real=ctx.quality.name==='low'?[]:[0,1,2,3].map(()=>{const l=new THREE.PointLight('#ffb870',0,20,1.7);l.position.set(0,-50,0);ctx.scene.add(l);return{l,lamp:null,k:0}});
 this.w.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e==='add'){this.queue.push(k);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const o=this.tiles.get((t.i+a)+'_'+(t.j+b));if(o?.part&&!this.queue.includes(o.k))this.queue.push(o.k)}}else this.forget(k)})},
forget(k){const o=this.tiles.get(k);if(!o)return;for(const l of o.L){const c=this.grid.get(l.c);if(c){const i=c.indexOf(l);if(i>=0)c.splice(i,1)}}for(const m of[o.gl,o.wl,o.kl])if(m)o.t.g.remove(m);o.tex?.dispose();o.gm?.dispose();o.km?.dispose();o.wm?.dispose();if(o.deck){this.ctx.scene.remove(o.deck);o.deck.geometry.dispose()}this.tiles.delete(k);this.dirty=true},
near(x,z,r){const a=floor(x/25),b=floor(z/25);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const l of this.grid.get((a+i)+','+(b+j))||[])if(hypot(l.x-x,l.z-z)<r)return l;return null},
/** first house wall along a ray: distance, segment and whether we look at its outside */
ray(x,z,dx,dz,far){const seen=new Set();let best=null;const ts=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const t=this.w.tiles.get((floor(x/T)+a)+'_'+(floor(z/T)+b));if(t?.grid)ts.push(t)}
 for(let s=0;s<=far;s+=2){if(best&&best.d<s-4)break;const c=floor((x+dx*s)/8)*65536+floor((z+dz*s)/8);if(seen.has(c))continue;seen.add(c);for(const t of ts)for(const n of t.grid.get(c)||[]){const S=t.solid,ax=S[n],az=S[n+1],ex=S[n+2]-ax,ez=S[n+3]-az,q=dx*ez-dz*ex;if(abs(q)<1e-6)continue;const u=((ax-x)*ez-(az-z)*ex)/q,v=((ax-x)*dz-(az-z)*dx)/q;if(u<.05||u>far||v<0||v>1||best&&best.d<=u)continue;const l=hypot(ex,ez);best={d:u,t,n,x:x+dx*u,z:z+dz*u,nx:-ez/l,nz:ex/l,l}}}
 if(best)best.out=best.nx*dx+best.nz*dz;return best},
/** top of the wall a ray has hit (from the drawn walls, so removed houses carry no cables) */
top(h){const t=h.t;if(!t.lampTop){const M=t.lampTop=new Map(),g=t.walls?.geometry;if(g){const P=g.attributes.position.array,W=g.attributes.wall.array,ox=floor(t.i/4)*K,oz=floor(t.j/4)*K;for(let i=0,j=0;i<P.length;i+=3,j+=4)if(W[j]>=0){const k=round(P[i]+ox)*20011+round(P[i+2]+oz);const y=P[i+1];if(!(M.get(k)>=y))M.set(k,y)}}}
 const S=t.solid,f=(x,z)=>{let m=-1e9;x=round(x);z=round(z);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)m=max(m,t.lampTop.get((x+a)*20011+z+b)??-1e9);return m};return min(f(S[h.n],S[h.n+1]),f(S[h.n+2],S[h.n+3]))},
*build(k){const w=this.w,t=w.tiles.get(k),old=this.tiles.get(k);this.forget(k);if(t?.state!==1)return;const o={k,t,L:[],part:false,stale:false,old:old?.old||old?.L||[]};this.tiles.set(k,o); // the lamps of before stay up until the new ones stand
 // everything that lies on the ground around here: carriageways and tracks, to keep masts off them
 const seg=[],x0=t.i*T,z0=t.j*T,ts=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const q=w.tiles.get((t.i+a)+'_'+(t.j+b));if(!q||q.state===0){o.part=true;continue}if(q.streets)ts.push(q)}
 for(const q of ts)for(const s of q.streets)if(s.c<=8||s.c>=15)for(let i=0;i+3<s.p.length;i+=2){const p=s.p;if(max(p[i],p[i+2])<x0-150||min(p[i],p[i+2])>x0+T+150||max(p[i+1],p[i+3])<z0-150||min(p[i+1],p[i+3])>z0+T+150)continue;seg.push(p[i],p[i+1],p[i+2],p[i+3],s.w,s.c)}
 const road=(x,z,cars)=>{let b=null,bd=1e9;for(let i=0;i<seg.length;i+=6){if(cars&&seg[i+5]>8)continue;const dx=seg[i+2]-seg[i],dz=seg[i+3]-seg[i+1],l=dx*dx+dz*dz||1,q=max(0,min(1,((x-seg[i])*dx+(z-seg[i+1])*dz)/l)),X=seg[i]+dx*q,Z=seg[i+1]+dz*q,d=hypot(X-x,Z-z)-seg[i+4]/2;if(d<bd){bd=d;const L=hypot(dx,dz)||1;b={d,x:X,z:Z,dx:dx/L,dz:dz/L,w:seg[i+4],c:seg[i+5]}}}return b};
 const skip=(x,z)=>this.ctx.scatter.skip.some(s=>hypot(s.x-x,s.z-z)<s.r),trees=[],P=t.pts;for(let i=0;i<P.length;i+=6)if(P[i]===0)trees.push(P[i+1],P[i+3]);
 const wooded=(x,z)=>{const W=t.wood;for(let i=0;i<W.length;i+=5)if(hypot(W[i+1]-x,W[i+3]-z)<7)return true;return false};
 const put=(v,x,y,z,ry,more)=>{const H=HEAD[v],l={v,x,y,z,ry,hx:x+sin(ry)*H[2],hy:y+H[1],hz:z+cos(ry)*H[2],g:v===4?more.g:y,c:floor(x/25)+','+floor(z/25),...more};let c=this.grid.get(l.c);c||this.grid.set(l.c,c=[]);c.push(l);o.L.push(l);return l};
 const lift=(x,z)=>w.ground(x,z)-w.terrain(x,z)>1.4;
 /** cable from house to house across a street */
 const wire=(x,z,dx,dz,far)=>{const a=this.ray(x,z,-dz,dx,far),b=a&&this.ray(x,z,dz,-dx,far);if(!b||a.out>-.55||b.out>-.55||a.d+b.d<5||a.d+b.d>34||a.d<1.6||b.d<1.6||lift(x,z))return null;const g=w.terrain(x,z),S=a.d+b.d,h=g+(S>13?9:7.9),ya=min(h,this.top(a)-.45),yb=min(h,this.top(b)-.45),s=.3+S*.022,y=ya+(yb-ya)*a.d/S-s;if(ya<g+6||yb<g+6||y<g+5.8)return null;return put(4,x,y,z,atan2(dx,dz),{g,wire:[a.x,ya,a.z,b.x,yb,b.z,a.nx,a.nz,b.nx,b.nz]})};
 const onWall=(x,z,far)=>{const q=w.wall(x,z,far);if(!q||q.q<=.02||q.q>=.98&&q.width<3)return null;const e=.8/q.width,f=max(e,min(1-e,q.q)),X=q.ax+(q.bx-q.ax)*f,Z=q.az+(q.bz-q.az)*f;if((x-X)*q.nx+(z-Z)*q.nz<-.3)return null;const y=w.terrain(X+q.nx,Z+q.nz);const hit=this.ray(X+q.nx,Z+q.nz,-q.nx,-q.nz,2);if(!hit||this.top(hit)<y+5.4)return null;return put(3,X+q.nx*.02,y,Z+q.nz*.02,atan2(q.nx,q.nz),{})};
 /** a mapped lamp on or just beside a road bridge belongs on the edge of its deck */
 const span=(x,z)=>{let b=null,bd=3.5;for(const q of ts)for(const d of q.decks||[]){if(d.c>8||x<d.x0-4||x>d.x1+4||z<d.z0-4||z>d.z1+4)continue;const p=d.p;for(let i=0;i+3<p.length;i+=2){const dx=p[i+2]-p[i],dz=p[i+3]-p[i+1],l=hypot(dx,dz)||1,f=((x-p[i])*dx+(z-p[i+1])*dz)/l/l;if(f<-.02||f>1.02)continue;const X=p[i]+dx*f,Z=p[i+1]+dz*f,s=((x-X)*-dz+(z-Z)*dx)/l,e=abs(s)-d.w/2,y=d.y[i/2]+(d.y[i/2+1]-d.y[i/2])*f;if(e<bd&&e>-2.2&&y-w.terrain(x,z)>.5){bd=e;const o=(s<0?-1:1)*(d.w/2-.25);b={x:X-dz/l*o,z:Z+dx/l*o,y,dir:[dx/l,dz/l,d.w/2,X,Z]}}}}return b};
 // 1. the lamps on the official map stay where they are
 yield;for(let i=0;i<P.length;i+=6)if(P[i]===1){yield;const x=P[i+1],z=P[i+3];if(skip(x,z)||this.near(x,z,2))continue;const old=inside(OLD,x,z),r=road(x,z,true);
  if(r&&r.d<-r.w*.22&&r.c>1){if(wire(r.x,r.z,r.dx,r.dz,20))continue}
  const br=span(x,z);if(br){put(old?2:0,br.x,br.y,br.z,atan2(br.dir[3]-br.x,br.dir[4]-br.z),{deck:true,dir:br.dir});continue}
  const y=w.ground(x,z),deck=y-w.terrain(x,z)>.5;if(!deck&&onWall(x,z,old?1.8:.9))continue;
  const face=r&&r.d<14?atan2(r.x-x,r.z-z):P[i+4];const v=old?2:r&&r.d<5&&r.c<=7?0:1;const l=put(v,x,y,z,face,{});if(deck){l.deck=true;if(r)l.dir=[r.dx,r.dz,r.w/2+1.5,r.x,r.z]}}
 // 2. streets without lamps on the map get one every 30 m
 const S=[...t.streets].sort((a,b)=>(a.c===9?6.5:a.c)-(b.c===9?6.5:b.c));
 for(const s of S){const named=s.name!=null&&s.name!==''&&s.name!==-1;if(s.c>11&&s.c!==13||s.c===8&&!named||s.c<1)continue;const foot=s.c>=10,p=s.p,D=[0];for(let i=2;i<p.length;i+=2)D.push(D.at(-1)+hypot(p[i]-p[i-2],p[i+1]-p[i-1]));const len=D.at(-1);if(len<9)continue;const n=max(1,round(len/(foot?34:GAP)));
  const at=q=>{q=max(0,min(len,q));let i=1;while(i<D.length-1&&D[i]<q)i++;const f=(q-D[i-1])/(D[i]-D[i-1]||1),a=i*2-2,dx=p[a+2]-p[a],dz=p[a+3]-p[a+1],l=hypot(dx,dz)||1;return{x:p[a]+dx*f,z:p[a+1]+dz*f,dx:dx/l,dz:dz/l,y:s.y?s.y[i-1]+(s.y[i]-s.y[i-1])*f:0}};
  const side=rng('lamp'+s.name)()<.5?-1:1;
  for(let i=0;i<n;i++){yield;const q=(i+.5)*len/n,c=at(q),old=inside(OLD,c.x,c.z);if(this.near(c.x,c.z,foot?25:20)||skip(c.x,c.z))continue;
   if(s.f&1){if(foot&&s.w<2.4)continue;for(const e of[side,-side]){const off=s.w/2+(s.c<9&&s.w>5?1.55:-.05),x=c.x-c.dz*off*e,z=c.z+c.dx*off*e;const r=road(x,z);if(r&&r.d<.1&&s.w>5)continue;const l=put(old?2:foot?1:0,x,c.y+.02,z,atan2(c.x-x,c.z-z),{deck:true,dir:[c.dx,c.dz,s.w/2+1.5,c.x,c.z]});break}continue}
   if(foot){const r=road(c.x,c.z,true);if(r&&r.d<9||wooded(c.x,c.z)||!named&&!old&&s.c!==13&&!w.wall(c.x,c.z,26))continue}
   if(old&&(s.c>=7||s.w<5.5)){let ok=null;for(const d of[0,4,-4])if(!ok&&(d===0||len>14)){const g=at(q+d),e=(i&1?1:-1)*1.2;ok=onWall(g.x-g.dz*e,g.z+g.dx*e,7.5)}if(ok)continue}
   else if(!foot&&s.c>1){let ok=null;for(const d of[0,3,-3,6,-6,9,-9])if(!ok&&(abs(d)<len/2-2)){const g=at(q+d);ok=wire(g.x,g.z,g.dx,g.dz,26)}if(ok)continue}
   if(foot&&s.w<2.1&&!named)continue;
   mast:for(const e of[side,-side])for(const d of[0,2.5,-2.5,6,-6]){const g=at(q+d),off=s.w/2+(foot?.45:.65),x=g.x-g.dz*off*e,z=g.z+g.dx*off*e,r=road(x,z);if(r&&r.d<.3)continue;const h=this.ray(g.x,g.z,-g.dz*e,g.dx*e,off+.45);if(h||lift(x,z))continue;let tr=false;for(let m=0;m<trees.length;m+=2)if(hypot(trees[m]-x,trees[m+1]-z)<1.1)tr=true;if(tr)continue;
     put(old?2:s.c>=8?1:0,x,w.terrain(x,z),z,atan2(g.x-x,g.z-z),{});break mast}}}
 // light on bridge decks: a flat pool that follows the slope
 const V=[],Q=[];for(const l of o.L)if(l.deck&&l.dir){yield;const[dx,dz,hw,cx,cz]=l.dir,N=6,R=REACH[l.v]*.8,y=(X,Z)=>w.ground(X,Z,l.y)+.05;for(let i=0;i<N;i++){const a=-R+2*R*i/N,b=-R+2*R*(i+1)/N,c=[[a,-hw],[b,-hw],[b,hw],[a,-hw],[b,hw],[a,hw]];const Y=[a,b].map(u=>y(cx+dx*u,cz+dz*u));for(const[u,v]of c){const X=cx+dx*u-dz*v,Z=cz+dz*u+dx*v;V.push(X,u===a?Y[0]:Y[1],Z);const lu=u-((l.hx-cx)*dx+(l.hz-cz)*dz),lv=v-((l.hz-cz)*dx-(l.hx-cx)*dz);Q.push(lu/R,lv/R)}}}
 if(V.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('quv',new THREE.Float32BufferAttribute(Q,2));o.deck=new THREE.Mesh(g,this.pm);o.deck.visible=false;this.ctx.scene.add(o.deck)}
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const q=this.tiles.get((t.i+a)+'_'+(t.j+b));if(q&&(q===o||!q.old))q.stale=true}o.old=null;this.dirty=true},
/** paints the tile's light map and picks the triangles it touches */
*shine(o){o.stale=false;const t=o.t,x0=t.i*T,z0=t.j*T,F=new Float32Array(LM*LM),s=T/LM;let any=false;
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const l of this.tiles.get((t.i+a)+'_'+(t.j+b))?.L||[]){yield;if(l.deck)continue;const R=REACH[l.v],x=(l.hx-x0)/s-.5,z=(l.hz-z0)/s-.5,r=R/s;if(x<-r||z<-r||x>LM+r||z>LM+r)continue;any=true;const h=(l.hy-l.g)*.72,A=l.v===0||l.v===4?1:.8;for(let j=max(0,Math.ceil(z-r));j<=min(LM-1,z+r);j++)for(let i=max(0,Math.ceil(x-r));i<=min(LM-1,x+r);i++){const d=hypot(i-x,j-z)*s;if(d>=R)continue;const q=1-(d/R)**2;F[j*LM+i]+=A*q*q/(1+(d/h)**2)}}
 if(!any)return;yield;const D=o.data||=new Uint8Array(LM*LM);for(let i=0;i<F.length;i++)D[i]=min(255,Math.sqrt(F[i]/1.6)*255);
 if(!o.tex){const X=o.tex=new THREE.DataTexture(D,LM,LM,THREE.RedFormat);X.magFilter=X.minFilter=THREE.LinearFilter;const un={g:this.gain,lm:{value:X},org:{value:new THREE.Vector2(x0,z0)},uSnow:U.snow,uWet:U.wet},m=t.mat.userData,vh='varying vec3 wp;varying vec3 n;';
  o.gm=new THREE.ShaderMaterial({...this.add,uniforms:{...un,gMap:m.map,gMask:m.mask},vertexShader:vh+'void main(){wp=(modelMatrix*vec4(position,1.)).xyz;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:vh+`uniform sampler2D lm,gMap,gMask;uniform vec2 org;uniform float g,uSnow,uWet;void main(){vec2 q=(wp.xz-org)/250.;float l=texture2D(lm,q).r;l*=l*1.6;if(l<.002)discard;\n#ifdef KERB\nvec3 a=vec3(.2,.19,.17);\n#else\nvec3 a=texture2D(gMap,q).rgb;\n#endif\nfloat w=smoothstep(.45,.6,texture2D(gMask,q).r);a=mix(a*(1.-.3*uWet),vec3(.75,.8,.88),uSnow*.85*step(.5,n.y));gl_FragColor=vec4(a*vec3(1.,.7,.41)*l*g*.62*(1.-w*.93),1.);${TONE}}`});
  o.km=o.gm.clone();o.km.uniforms=o.gm.uniforms;o.km.defines={KERB:1};o.km.side=THREE.DoubleSide;
  o.wm=new THREE.ShaderMaterial({...this.add,uniforms:un,vertexShader:vh+'attribute vec2 wuv;attribute vec4 color;varying vec4 c;varying float h;void main(){c=color;h=wuv.y;n=normal;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:vh+`varying vec4 c;varying float h;uniform sampler2D lm;uniform vec2 org;uniform float g;void main(){vec3 k=normalize(n);float l=texture2D(lm,(wp.xz+k.xz*1.3-org)/250.).r;l*=l*1.6;l*=(.5+.5*smoothstep(0.,3.5,h))*(1.-smoothstep(4.5,11.,h));if(l<.002)discard;gl_FragColor=vec4(pow(c.rgb,vec3(2.2))*vec3(1.,.7,.41)*l*g*.26,1.);${TONE}}`})}
 else o.tex.needsUpdate=true;o.tex.needsUpdate=true;
 const ox=floor(t.i/4)*K-x0,oz=floor(t.j/4)*K-z0,lit=(x,z)=>{const i=floor(x/s),j=floor(z/s);return i>=0&&j>=0&&i<LM&&j<LM&&F[j*LM+i]>.004},mesh=(g,I,m,r)=>{const e=new THREE.BufferGeometry();for(const n in g.attributes)e.setAttribute(n,g.attributes[n]);e.setIndex(I);const M=new THREE.Mesh(e,m);M.matrixAutoUpdate=false;M.renderOrder=r;M.visible=false;t.g.add(M);M.updateMatrixWorld(true);return M};
 // the old meshes share their buffers with the town, so they are dropped, not disposed
 let ground=null,house=null;if(!o.kl&&t.kerb){const M=o.kl=new THREE.Mesh(t.kerb.geometry,o.km);M.matrixAutoUpdate=false;M.renderOrder=1;M.visible=false;t.g.add(M);M.updateMatrixWorld(true)}
 {const g=t.terrain.geometry,P=g.attributes.position.array,I=g.index.array,J=[];for(let i=0;i<I.length;i+=3){if(i%6000===0)yield;const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;if(lit(P[a]+ox,P[a+2]+oz)||lit(P[b]+ox,P[b+2]+oz)||lit(P[c]+ox,P[c+2]+oz))J.push(I[i],I[i+1],I[i+2])}if(J.length)ground=J}
 if(t.walls){const g=t.walls.geometry,P=g.attributes.position.array,W=g.attributes.wall.array,N=g.attributes.normal.array,uv=g.attributes.wuv.array,J=[];for(let v=0;v<P.length/3;v+=3){if(v%3000===0)yield;if(W[v*4]<0||min(uv[v*2+1],uv[v*2+3],uv[v*2+5])>11)continue;const nx=N[v*4]/127*1.3,nz=N[v*4+2]/127*1.3,i=v*3;let ok=false;for(let e=0;e<3&&!ok;e++){const a=i+e*3,b=i+(e+1)%3*3,L=hypot(P[b]-P[a],P[b+2]-P[a+2]),m=Math.ceil(L/3)||1;for(let q=0;q<=m&&!ok;q++)ok=lit(P[a]+(P[b]-P[a])*q/m+ox+nx,P[a+2]+(P[b+2]-P[a+2])*q/m+oz+nz)}if(ok)J.push(v,v+1,v+2)}if(J.length)house=J}
 if(o.gl)t.g.remove(o.gl);if(o.wl)t.g.remove(o.wl);o.gl=ground&&mesh(t.terrain.geometry,ground,o.gm,1);o.wl=house&&mesh(t.walls.geometry,house,o.wm,2)},
/** stands the lamps around the player and strings their cables */
place(fx,fz){const n=[0,0,0,0,0],O=new THREE.Object3D(),A=new THREE.Vector3(),B=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);let c=0,h=0;const P=this.hg.attributes.position,Z=this.hg.attributes.sz;this.lamps.length=0;
 const rod=(ax,ay,az,bx,by,bz,r)=>{if(c>=3500)return;A.set(ax,ay,az);B.set(bx,by,bz);O.position.copy(A).add(B).multiplyScalar(.5);B.sub(A);const l=B.length();O.quaternion.setFromUnitVectors(UP,B.normalize());O.scale.set(r,l,r);O.updateMatrix();this.cab.setMatrixAt(c++,O.matrix)};
 for(const o of this.tiles.values())for(const l of o.old||o.L){const d=hypot(l.x-fx,l.z-fz);if(h<this.N&&d<820){P.setXYZ(h,l.hx,l.hy+(l.v===2?.24:l.v===3?.02:-.05),l.hz);Z.setX(h++,l.v===4||l.v===0?1.7:1.35)}if(d>330)continue;this.lamps.push(l);const f=this.fl[l.v];if(f&&n[l.v]<f.max)f.set(n[l.v]++,l.x,l.y,l.z,l.ry);
  if(l.wire&&d<240){const[ax,ay,az,bx,by,bz,p,q,u,v]=l.wire;rod(ax,ay,az,l.x,l.y,l.z,.011);rod(l.x,l.y,l.z,bx,by,bz,.011);rod(ax-p*.05,ay,az-q*.05,ax+p*.12,ay,az+q*.12,.05);rod(bx-u*.05,by,bz-v*.05,bx+u*.12,by,bz+v*.12,.05);
   const mx=(ax+l.x)/2,mz=(az+l.z)/2,my=(ay+l.y)/2-.16;if(d<120){rod(ax,ay-.12,az,mx,my,mz,.008);rod(mx,my,mz,l.x,l.y-.08,l.z,.008)}}} // the slack line is the power supply
 this.fl.forEach((f,i)=>f?.commit(n[i]));this.cab.count=c;this.cab.instanceMatrix.needsUpdate=true;this.hg.setDrawRange(0,h);P.needsUpdate=Z.needsUpdate=true},
update(dt,ctx){const f=ctx.focus,night=U.night.value;
 if(this.job){const t0=performance.now(),j=this.job,live=()=>this.tiles.get(j.k)===j.o;let q={};while(live()&&!(q=j.g.next()).done&&performance.now()-t0<4);if(q.done||!live())this.job=null}
 else if(this.queue.length){let bi=0,bd=1e9;this.queue.forEach((k,i)=>{const[a,b]=k.split('_'),d=hypot((+a+.5)*T-f.x,(+b+.5)*T-f.z);if(d<bd){bd=d;bi=i}});const k=this.queue.splice(bi,1)[0],o=this.tiles.get(k);
   // a tile whose neighbours were missing is done again once they are there, unless it is already close
   let wait=false;if(o){const[i,j]=k.split('_').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(this.w.tiles.get((i+a)+'_'+(j+b))?.state===0)wait=true}if(!wait){const g=this.build(k);if(!g.next().done)this.job={k,g,o:this.tiles.get(k)}}else this.queue.push(k)}
 if(this.dirty&&(this.wt=(this.wt||0)+dt)>.25||hypot(f.x-this.lx,f.z-this.lz)>22){this.wt=0;this.dirty=false;this.lx=f.x;this.lz=f.z;this.place(f.x,f.z)}
 const on=night>.02;this.gain.value=night;this.halo.visible=on;this.hm.uniforms.mist.value=min(1,(ctx.weather.fog||0)+(ctx.weather.rain||0)*.4+(ctx.weather.snow||0)*.5);
 if(on){const r=ctx.renderer;this.hm.uniforms.px.value=r.domElement.height*ctx.camera.projectionMatrix.elements[5]*.5}
 let done=false;for(const o of this.tiles.values()){const t=o.t,d=hypot(max(0,abs((t.i+.5)*T-f.x)-T/2),max(0,abs((t.j+.5)*T-f.z)-T/2));if(on&&o.stale&&!done&&d<330&&!this.queue.length&&!this.job){done=true;this.job={k:o.k,g:this.shine(o),o}}if(o.gl)o.gl.visible=on&&d<330;if(o.wl)o.wl.visible=on&&d<200;if(o.kl)o.kl.visible=on&&d<160;if(o.deck)o.deck.visible=on&&d<330}
 if(!this.real.length)return;const p=ctx.cfg.cam?ctx.camera.position:ctx.player.pos;this.nt=(this.nt||0)-dt;if(this.nt<=0){this.nt=.3;const N=on?this.lamps.map(l=>[hypot(l.hx-p.x,l.hz-p.z),l]).filter(q=>q[0]<32).sort((a,b)=>a[0]-b[0]).slice(0,4).map(q=>q[1]):[];this.want=N}
 this.want||=[];const free=this.want.filter(l=>!this.real.some(r=>r.lamp===l));for(const r of this.real){const keep=r.lamp&&this.want.includes(r.lamp);r.k+=((keep?1:0)-r.k)*min(1,dt*5);if(!keep&&r.k<.04&&free.length){r.lamp=free.shift();r.k=.04;r.l.position.set(r.lamp.hx,r.lamp.hy-.45,r.lamp.hz)}const d=r.lamp?hypot(r.lamp.hx-p.x,r.lamp.hz-p.z):99;r.l.intensity=night*r.k*(r.lamp?.v===0||r.lamp?.v===4?9:4.5)*max(0,min(1,(34-d)/12))}}};
