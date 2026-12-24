// Overhead wires: tram contact wire with zigzag, span cables to house rosettes or masts, trolleybus pairs, railway catenary.
// The network (supports, spans) is worked out once from the map; geometry is made in chunks near the camera.
import * as THREE from 'three';
const C=125,T=250,H=5.5,CELL=40;
// Streets with trolleybus wires (lines 31, 32, 33, 46, 72). Hardplatz to Albisriederplatz is run on battery, so Hardstrasse has none.
const TROLLEY=new Set(('Witikonerstrasse,Klusplatz,Hegibachstrasse,Hegibachplatz,Zeltweg,Seilergraben,Central,Bahnhofbrücke,Löwenstrasse,Militärstrasse,Hohlstrasse,Langstrasse,Limmatplatz,Kornhausbrücke,Rotbuchstrasse,Rötelstrasse,Wehntalerstrasse,Hofwiesenstrasse,Bucheggstrasse,Rosengartenstrasse,Hardbrücke,Toblerstrasse,Gladbachstrasse,Bergstrasse,Nordstrasse,Lehenstrasse,Limmattalstrasse,Regensdorferstrasse,Zypressenstrasse,Mutschellenstrasse').split(','));
const NARROW=new Set(['Langstrasse','Toblerstrasse','Lehenstrasse']); // the bus also uses their small-class stretches
const key=(x,z)=>(Math.floor(x/CELL)+4096)*8192+Math.floor(z/CELL)+4096,ck=(x,z)=>Math.floor(x/C)+'_'+Math.floor(z/C);
const KIND={tram:{g:0,gap:24,dev:.4,reach:9},bus:{g:0,gap:25,dev:.5,reach:9},rail:{g:1,gap:52,dev:.35,reach:7.5}};

class Track{constructor(k,p,br){this.k=k;this.p=p;this.br=br;this.S=[0];for(let i=2;i<p.length;i+=2)this.S.push(this.S.at(-1)+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]));this.L=this.S.at(-1);this.V=[]}
 at(s){const S=this.S,p=this.p;let a=0,b=S.length-1;while(b-a>1){const m=a+b>>1;S[m]<=s?a=m:b=m}const l=S[b]-S[a]||1,q=(s-S[a])/l,dx=p[b*2]-p[a*2],dz=p[b*2+1]-p[a*2+1];return{x:p[a*2]+dx*q,z:p[a*2+1]+dz*q,dx:dx/l,dz:dz/l,i:a}}
 dev(a,b){const A=this.at(a),B=this.at(b),dx=B.x-A.x,dz=B.z-A.z,l=Math.hypot(dx,dz)||1;let m=0;for(let i=A.i+1;i<=B.i;i++)m=Math.max(m,Math.abs((this.p[i*2]-A.x)*dz-(this.p[i*2+1]-A.z)*dx)/l);return m}}

function trolleyTracks(city){const E=[],adj=new Map(),out=[];
 for(const e of city.edges){const nm=city.names[e[5]];if(!TROLLEY.has(nm)||e[2]>(NARROW.has(nm)?6:4))continue;const a=city.nodes[e[0]],b=city.nodes[e[1]];if(Math.hypot(a[0],a[1])>7500)continue;const n=E.length;E.push({p:[...a,...(e[6]||[]),...b],n:[e[0],e[1]],w:e[3],f:e[4]&3,mate:[-1,-1]});for(const q of[0,1]){let L=adj.get(e[q]);L||adj.set(e[q],L=[]);L.push([n,q])}}
 const dir=([n,q])=>{const p=E[n].p,l=p.length,d=q?[p[l-4]-p[l-2],p[l-3]-p[l-1]]:[p[2]-p[0],p[3]-p[1]],m=Math.hypot(...d)||1;return[d[0]/m,d[1]/m]};
 for(const L of adj.values()){const c=[];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(E[L[i][0]].f===E[L[j][0]].f){const a=dir(L[i]),b=dir(L[j]);c.push([a[0]*b[0]+a[1]*b[1],L[i],L[j]])}c.sort((a,b)=>a[0]-b[0]);for(const[d,a,b]of c)if(d<-.5&&E[a[0]].mate[a[1]]<0&&E[b[0]].mate[b[1]]<0){E[a[0]].mate[a[1]]=b;E[b[0]].mate[b[1]]=a}}
 const used=new Set();for(let n=0;n<E.length;n++){if(used.has(n))continue;let a=[n,0],g=0;while(E[a[0]].mate[a[1]]!==-1&&g++<900){const m=E[a[0]].mate[a[1]];if(m[0]===n)break;a=[m[0],1-m[1]]}
  const p=[];let c=a;const f=E[n].f,w=E[n].w;for(g=0;g<900&&!used.has(c[0]);g++){used.add(c[0]);const q=E[c[0]].p,l=q.length/2;for(let i=p.length?1:0;i<l;i++){const j=c[1]?l-1-i:i;p.push(q[j*2],q[j*2+1])}const m=E[c[0]].mate[1-c[1]];if(m===-1)break;c=m}
  const off=o=>{const r=[],N=p.length/2;for(let i=0;i<N;i++){const h=Math.max(0,i-1),k=Math.min(N-1,i+1);let ax=p[i*2]-p[h*2],az=p[i*2+1]-p[h*2+1],bx=p[k*2]-p[i*2],bz=p[k*2+1]-p[i*2+1];const la=Math.hypot(ax,az),lb=Math.hypot(bx,bz);if(la){ax/=la;az/=la}if(lb){bx/=lb;bz/=lb}let tx=ax+bx,tz=az+bz;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;const m=Math.min(1.4,1/Math.max(.4,la&&lb?tx*ax+tz*az:1));r.push(p[i*2]-tz*o*m,p[i*2+1]+tx*o*m)}return r};
  const o=Math.max(1.5,Math.min(2.4,w/4));for(const q of f&2?[0]:[o,-o]){const t=new Track('bus',off(q),!!(f&1));if(t.L>14)out.push(t)}}
 return out}

const cylG=(o,ax,ay,az,bx,by,bz,r0,r1,n,c)=>{let dx=bx-ax,dy=by-ay,dz=bz-az;const l=Math.hypot(dx,dy,dz);if(!(l>1e-4))return;dx/=l;dy/=l;dz/=l;let ux,uy,uz;if(Math.abs(dy)>.9){ux=1;uy=0;uz=0}else{ux=-dz;uy=0;uz=dx}const d=ux*dx+uy*dy+uz*dz;ux-=d*dx;uy-=d*dy;uz-=d*dz;const m=Math.hypot(ux,uy,uz);ux/=m;uy/=m;uz/=m;const vx=dy*uz-dz*uy,vy=dz*ux-dx*uz,vz=dx*uy-dy*ux;
 if(n===4){for(let i=0;i<4;i++){const q=o.p.length/3,F=j=>{const a=j*1.5708+.7854;return[Math.cos(a),Math.sin(a)]},[k,s]=F(i),[K,Z]=F(i+1),M=F(i+.5);for(const[a,b]of[[k,s],[K,Z]])o.p.push(ax+(ux*a+vx*b)*r0,ay+(uy*a+vy*b)*r0,az+(uz*a+vz*b)*r0,bx+(ux*a+vx*b)*r1,by+(uy*a+vy*b)*r1,bz+(uz*a+vz*b)*r1);for(let j=0;j<4;j++){o.n.push(ux*M[0]+vx*M[1],uy*M[0]+vy*M[1],uz*M[0]+vz*M[1]);o.c.push(...c)}o.i.push(q,q+1,q+2,q+1,q+3,q+2)}}
 else{const base=o.p.length/3;for(let i=0;i<=n;i++){const a=i/n*6.28319+.7854,s=Math.sin(a),k=Math.cos(a),nx=ux*k+vx*s,ny=uy*k+vy*s,nz=uz*k+vz*s;o.p.push(ax+nx*r0,ay+ny*r0,az+nz*r0,bx+nx*r1,by+ny*r1,bz+nz*r1);o.n.push(nx,ny,nz,nx,ny,nz);o.c.push(...c,...c);if(i<n){const q=base+i*2;o.i.push(q,q+1,q+2,q+1,q+3,q+2)}}}
 if(r1>.03){const q=o.p.length/3;for(let i=0;i<n;i++){const a=i/n*6.28319+.7854,s=Math.sin(a)*r1,k=Math.cos(a)*r1;o.p.push(bx+ux*k+vx*s,by+uy*k+vy*s,bz+uz*k+vz*s);o.n.push(dx,dy,dz);o.c.push(...c)}for(let i=1;i<n-1;i++)o.i.push(q,q+i+1,q+i)}};
const col=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const MAST=col('#66706c'),STEEL=col('#7d8380'),INS=col('#5b3527'),INT=col('#8d938c'),IRON=col('#3b3f40'),BASE=col('#9a978f');

export default{id:'overhead-wires',order:45,
 init(ctx){this.ctx=ctx;this.chunks=new Map();this.t=0;const city=ctx.world.city;
  const tr=this.tracks=[];for(const r of city.rails){if(r[1]&2||r[0]===17||r[2].length<4)continue;tr.push(new Track(r[0]===15?'tram':'rail',Array.from(r[2]),!!(r[1]&1)))}
  tr.sort((a,b)=>b.L-a.L);tr.push(...trolleyTracks(city));
  const seg=this.seg=new Map();tr.forEach(t=>{for(let i=0;i+3<t.p.length;i+=2){const p=t.p,m=Math.ceil(Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1])/18)||1;let last;for(let e=0;e<=m;e++){const k=key(p[i]+(p[i+2]-p[i])*e/m,p[i+1]+(p[i+3]-p[i+1])*e/m);if(k===last)continue;last=k;let L=seg.get(k);L||seg.set(k,L=[]);L.push([t,i])}}});
  this.cells=new Map();this.cell=(x,z)=>{const k=ck(x,z);let c=this.cells.get(k);c||this.cells.set(k,c={w:[],s:[]});return c};
  for(const t of tr)this.supports(t);
  for(const t of tr){t.V.push({s:0,ox:0,oz:0},{s:t.L,ox:0,oz:0});t.V.sort((a,b)=>a.s-b.s);for(let i=0;i+1<t.V.length;i++){const m=t.at((t.V[i].s+t.V[i+1].s)/2);this.cell(m.x,m.z).w.push([t,i])}}
  this.U={px:{value:new THREE.Vector2(1,1)},far:{value:400},fog:{value:0},lit:{value:1}};
  this.wireMat=new THREE.ShaderMaterial({uniforms:this.U,transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:`attribute vec3 a,b;attribute vec2 k;uniform vec2 px;varying vec3 v;varying vec2 q;varying float d;
void main(){vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);const float N=-.1;if(A.z>N&&B.z>N){gl_Position=vec4(2.,2.,2.,1.);return;}
if(A.z>N)A=mix(B,A,(N-B.z)/(A.z-B.z));if(B.z>N)B=mix(A,B,(N-A.z)/(B.z-A.z));
vec4 P=projectionMatrix*A,Q=projectionMatrix*B;vec2 s=(Q.xy/Q.w-P.xy/P.w)*px;s=length(s)<1e-4?vec2(1.,0.):normalize(s);vec4 o=position.x<.5?P:Q;float z=position.x<.5?-A.z:-B.z;
float w=2.*k.x*projectionMatrix[1][1]*px.y/z,h=.5*max(w,1.)+.6;o.xy+=vec2(-s.y,s.x)*position.y*h/px*o.w;o.z-=.00002*o.w;gl_Position=o;v=vec3(position.y*h*o.w,o.w,w*o.w);d=z;q=vec2(k.y,0.);}`,
   fragmentShader:`uniform float far,fog,lit;varying vec3 v;varying vec2 q;varying float d;void main(){float x=abs(v.x/v.y),w=v.z/v.y;float c=clamp(.5*max(w,1.)+.5-x,0.,1.)*pow(min(w,1.),.62);c*=1.-smoothstep(far*.55,far,d);c*=exp(-fog*fog*d*d);if(c<.012)discard;gl_FragColor=vec4(mix(vec3(.022,.024,.027),vec3(.075,.052,.038),q.x)*(.12+.88*lit),c);
#include <colorspace_fragment>
}`});
  this.mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.25});
  this.quad=new THREE.BufferAttribute(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3);
  this.group=new THREE.Group();this.group.name='overhead-wires';ctx.scene.add(this.group);
  ctx.on('quality',()=>{this.t=0})},
 /** walk along a track and set supports where the wire needs one */
 supports(t){const K=KIND[t.k];let cur=0,n=0;if(t.L<9)return;
  for(;;){let s=cur+6;const lim=Math.min(t.L,cur+K.gap);while(s+2<=lim&&t.dev(cur,s+2)<K.dev)s+=2;if(lim-s<2&&t.dev(cur,lim)<K.dev)s=lim;
   let ex=null;for(const v of t.V)if(v.s>cur+5&&v.s<=s+1.5&&(!ex||v.s>ex.s))ex=v;if(s>=t.L-.1)break;if(ex&&ex.s>cur+(s-cur)*.45){cur=ex.s;continue}
   if(t.L-s<6&&t.L-cur>14)s=Math.max(cur+6,t.L-8);if(s>=t.L-3)break;this.span(t,s,s-cur<14,n++);cur=s}},
 span(t,s,tight,n){const K=KIND[t.k],o=t.at(s),nx=-o.dz,nz=o.dx,X=[];const seen=new Set([t]);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const[q,i]of this.seg.get(key(o.x+a*CELL,o.z+b*CELL))||[]){if(q===t||KIND[q.k].g!==K.g)continue;const p=q.p,ex=p[i+2]-p[i],ez=p[i+3]-p[i+1],l=Math.hypot(ex,ez);if(l<.05)continue;const dn=ex*o.dx+ez*o.dz;if(Math.abs(dn)<l*.8)continue;const f=((o.x-p[i])*o.dx+(o.z-p[i+1])*o.dz)/dn;if(f<0||f>1)continue;const u=(p[i]+ex*f-o.x)*nx+(p[i+1]+ez*f-o.z)*nz;if(Math.abs(u)<26)X.push({t:q,s:q.S[i/2]+l*f,u})}
  X.sort((a,b)=>Math.abs(a.u)-Math.abs(b.u));const us=[{t,s,u:0}];let lo=0,hi=0;for(const x of X){if(seen.has(x.t))continue;if(x.u>=0&&x.u-hi<K.reach){hi=Math.max(hi,x.u)}else if(x.u<0&&lo-x.u<K.reach){lo=Math.min(lo,x.u)}else continue;seen.add(x.t);us.push(x)}
  us.sort((a,b)=>a.u-b.u);const A=t.at(Math.max(0,s-6)),B=t.at(Math.min(t.L,s+6)),c=A.dx*B.dz-A.dz*B.dx,cv=Math.abs(c)>.1?-Math.sign(c):0,z=cv?cv*.14:(n&1?.21:-.21);
  for(const x of us){x.o=x.t.k==='bus'?0:z;if(x.t.V.some(v=>Math.abs(v.s-x.s)<4)||x.s<2||x.s>x.t.L-2){x.skip=true;continue}x.t.V.push({s:x.s,ox:nx*x.o,oz:nz*x.o})}
  this.cell(o.x,o.z).s.push({x:o.x,z:o.z,nx,nz,us,cv:tight&&cv?cv:0,rail:K.g===1,br:t.br,n})},
 y(t,x,z){const w=this.ctx.world;return t.br?w.ground(x,z):w.terrain(x,z)},
 /** first house wall along a ray: distance and eaves height */
 cast(x,z,dx,dz,max){const w=this.ctx.world;let bd=max,hit=null;const i0=Math.floor(x/T),j0=Math.floor(z/T);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const t=w.tiles.get((i0+a)+'_'+(j0+b));if(!t?.solid)continue;const s=t.solid;for(let n=0;n<s.length;n+=4){const ax=s[n]-x,az=s[n+1]-z;if(ax>45||ax<-45||az>45||az<-45)continue;const ex=s[n+2]-s[n],ez=s[n+3]-s[n+1],k=dx*ez-dz*ex;if(Math.abs(k)<1e-6)continue;const d=(ax*ez-az*ex)/k,f=(ax*dz-az*dx)/k;if(d<.3||d>bd||f<0||f>1)continue;bd=d;const l=Math.hypot(ex,ez);hit={d,t,ax:s[n],az:s[n+1],bx:s[n+2],bz:s[n+3],cos:Math.abs(k)/l,nx:-ez/l,nz:ex/l}}}
  if(hit){const t=hit.t;if(!t.eaves&&t.walls){const m=t.eaves=new Map(),p=t.walls.geometry.attributes.position.array,ox=t.g.position.x,oz=t.g.position.z;for(let i=0;i<p.length;i+=3){const k=Math.round((p[i]+ox)*2)*1e5+Math.round((p[i+2]+oz)*2);const y=m.get(k);if(y===undefined||p[i+1]>y)m.set(k,p[i+1])}}
   const g=(X,Z)=>{let b=-1e9;const m=t.eaves;if(m)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)b=Math.max(b,m.get((Math.round(X*2)+i)*1e5+Math.round(Z*2)+j)??-1e9);return b};hit.eave=Math.min(g(hit.ax,hit.az),g(hit.bx,hit.bz));if(hit.nx*dx+hit.nz*dz>0){hit.nx*=-1;hit.nz*=-1}}return hit},
 inside(x,z){const w=this.ctx.world;let c=0;const i0=Math.floor(x/T),j0=Math.floor(z/T);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const s=w.tiles.get((i0+a)+'_'+(j0+b))?.solid;if(s)for(let n=0;n<s.length;n+=4)if(s[n+1]>z!==s[n+3]>z&&x<s[n]+(z-s[n+1])/(s[n+3]-s[n+1])*(s[n+2]-s[n]))c++}return c&1},
 free(x,z,g,r){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const[t,i]of this.seg.get(key(x+a*8,z+b*8))||[]){if(t.k==='bus')continue;const p=t.p,ex=p[i+2]-p[i],ez=p[i+3]-p[i+1],l=ex*ex+ez*ez||1,q=Math.max(0,Math.min(1,((x-p[i])*ex+(z-p[i+1])*ez)/l));if(Math.hypot(p[i]+ex*q-x,p[i+1]+ez*q-z)<r)return false}return true},
 mast(o,x,y,z,h){cylG(o,x,y-.6,z,x,y+.35,z,.19,.19,10,BASE);cylG(o,x,y+.3,z,x,y+h,z,.125,.08,10,MAST);cylG(o,x,y+h,z,x,y+h+.1,z,.095,.03,8,MAST)},
 anchor(o,sp,side,masts){const e=side<0?sp.us[0]:sp.us.at(-1),x=sp.x+sp.nx*e.u,z=sp.z+sp.nz*e.u,dx=sp.nx*side,dz=sp.nz*side,w=this.ctx.world,y=this.y(e.t,x,z),h=this.cast(x,z,dx,dz,22);
  if(h&&h.cos>.35&&h.eave>y+7&&!sp.br)return{wall:h,d:h.d,x:x+dx*h.d,z:z+dz*h.d,y:Math.min(h.eave-.8,y+H+1.1+h.d*.09+(sp.n*7%5)*.08)};
  const near=masts.find(m=>{const a=(m.x-x)*dx+(m.z-z)*dz;return a>1.6&&a<14&&Math.hypot(m.x-x-dx*a,m.z-z-dz*a)<Math.min(5,a*.8)});if(near)return{x:near.x,z:near.z,y:near.y+H+1.4,d:Math.hypot(near.x-x,near.z-z),old:true};
  const max=Math.min(16,h?h.d-.4:16);for(let d=2.3;d<max;d+=.45){const X=x+dx*d,Z=z+dz*d;if(!this.free(X,Z,0,1.9))continue;const s=w.street(X,Z,14);if(s&&s.d<s.w/2+.35)continue;const g=w.ground(X,Z,sp.br?undefined:y+1);if(Math.abs(g-y)>1.3)continue;return{x:X,z:Z,y:g+H+1.4,g,d,mast:true}}
  return null},
 build(c){const o={p:[],n:[],c:[],i:[]},W=[],masts=[],wd=this.ctx.world;const R=(a,b,r,k=0)=>W.push(a[0],a[1],a[2],b[0],b[1],b[2],r,k);
  for(const[t,i]of c.w){const a=t.V[i],b=t.V[i+1],A=t.at(a.s),B=t.at(b.s);if(b.s-a.s<.2)continue;const ax=A.x+a.ox,az=A.z+a.oz,bx=B.x+b.ox,bz=B.z+b.oz,ya=this.y(t,ax,az)+H,yb=this.y(t,bx,bz)+H;
   if(t.k==='bus'){for(const s of[-.3,.3])R([ax-A.dz*s,ya,az+A.dx*s],[bx-B.dz*s,yb,bz+B.dx*s],.0085,1);continue}
   R([ax,ya,az],[bx,yb,bz],.0085,1);
   if(t.k==='rail'){const l=b.s-a.s,n=Math.max(1,Math.round(l/8)),low=(x,z,y)=>!t.br&&wd.ground(x,z)-wd.terrain(x,z)>3?.3:1.4,ha=low(ax,az),hb=low(bx,bz),sag=Math.min(.85,l*l/52/52*.85)*(ha+hb)/2.8;let P=null;for(let e=0;e<=n;e++){const f=e/n,x=A.x+(B.x-A.x)*f,z=A.z+(B.z-A.z)*f,y=ya+(yb-ya)*f,Q=[x,y+ha+(hb-ha)*f-sag*4*f*(1-f),z];if(P)R(P,Q,.007);if(e&&e<n)R(Q,[ax+(bx-ax)*f,y,az+(bz-az)*f],.0035);P=Q}}}
  for(const sp of c.s)sp.rail?this.rail(o,R,sp):this.street(o,R,sp,masts);
  const g=[];if(W.length){const e=new THREE.InstancedBufferGeometry();e.setAttribute('position',this.quad.clone());e.setIndex([0,1,2,0,2,3]);const b=new THREE.InstancedInterleavedBuffer(new Float32Array(W),8);e.setAttribute('a',new THREE.InterleavedBufferAttribute(b,3,0));e.setAttribute('b',new THREE.InterleavedBufferAttribute(b,3,3));e.setAttribute('k',new THREE.InterleavedBufferAttribute(b,2,6));e.instanceCount=W.length/8;const B=new THREE.Box3();for(let i=0;i<W.length;i+=8){B.expandByPoint(new THREE.Vector3(W[i],W[i+1],W[i+2]));B.expandByPoint(new THREE.Vector3(W[i+3],W[i+4],W[i+5]))}e.boundingBox=B;e.boundingSphere=B.getBoundingSphere(new THREE.Sphere());const m=new THREE.Mesh(e,this.wireMat);m.renderOrder=4;g.push(m)}
  if(o.p.some(v=>v!==v)){const bad=i=>{const q=i*3;return o.p[q]+o.p[q+1]+o.p[q+2]!==o.p[q]+o.p[q+1]+o.p[q+2]},I=[];for(let i=0;i<o.i.length;i+=3)if(!bad(o.i[i])&&!bad(o.i[i+1])&&!bad(o.i[i+2]))I.push(o.i[i],o.i[i+1],o.i[i+2]);o.i=I;o.p=o.p.map(v=>v===v?v:0)} // a post without a height is left out
  if(o.i.length){const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));e.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));e.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));e.setIndex(o.i);const m=new THREE.Mesh(e,this.mat);m.castShadow=m.receiveShadow=true;g.push(m)}
  for(const m of g){m.matrixAutoUpdate=false;this.group.add(m)}return g},
 street(o,R,sp,masts){const w=this.ctx.world,P=u=>[sp.x+sp.nx*u,sp.z+sp.nz*u],us=sp.us,pts=us.map(q=>{const[x,z]=P(q.u);return[x,this.y(q.t,x,z)+H,z]});
  if(!sp.br&&w.ground(sp.x,sp.z)-w.terrain(sp.x,sp.z)>3)return; // under a bridge the wire hangs from the deck
  let L=null,Q=null;if(sp.cv){const a=this.anchor(o,sp,sp.cv,masts);sp.cv<0?L=a:Q=a;if(!a){const b=this.anchor(o,sp,-sp.cv,masts);sp.cv<0?Q=b:L=b}}else{L=this.anchor(o,sp,-1,masts);Q=this.anchor(o,sp,1,masts)}
  const wide=us.at(-1).u-us[0].u;if(L&&Q&&!L.wall&&!Q.wall&&wide<7&&Math.min(L.d,Q.d)<5){if(L.d<Q.d-.3)Q=null;else L=null}
  if(!L&&!Q)return;const one=L&&Q?null:L||Q,arm=one&&!one.wall&&one.d<5.2&&!sp.cv&&wide<8;
  for(const a of[L,Q])if(a){if(a.mast){this.mast(o,a.x,a.g,a.z,H+(arm?2.1:1.75));masts.push({x:a.x,y:a.g,z:a.z})}
   else if(a.wall){const h=a.wall;cylG(o,a.x-h.nx*.05,a.y,a.z-h.nz*.05,a.x+h.nx*.05,a.y,a.z+h.nz*.05,.13,.11,10,IRON);cylG(o,a.x+h.nx*.04,a.y,a.z+h.nz*.04,a.x+h.nx*.17,a.y,a.z+h.nz*.17,.035,.025,6,IRON);a.x+=h.nx*.16;a.z+=h.nz*.16}
   else cylG(o,a.x,a.y-.05,a.z,a.x,a.y+.05,a.z,.13,.13,8,IRON)}
  const up=.42,hang=pts.map(p=>[p[0],p[1]+up,p[2]]);
  if(arm){const far=L?hang.at(-1):hang[0],m=[one.x,one.g+H+up+.12,one.z],dx=far[0]-m[0],dz=far[2]-m[2],l=Math.hypot(dx,dz)||1,e=[far[0]+dx/l*.5,far[1]+.02,far[2]+dz/l*.5];cylG(o,...m,...e,.036,.03,7,MAST);cylG(o,m[0],m[1]-.1,m[2],m[0],m[1]+.1,m[2],.14,.14,8,MAST);const top=[one.x,one.g+H+1.95,one.z];for(const f of l>5?[.45,.9]:[.8])R(top,[m[0]+(e[0]-m[0])*f,m[1]+(e[1]-m[1])*f+.03,m[2]+(e[2]-m[2])*f],.008)}
  else{const ch=[];if(L)ch.push([L.x,L.y,L.z]);ch.push(...hang);if(Q)ch.push([Q.x,Q.y,Q.z]);for(let i=0;i+1<ch.length;i++){const a=ch[i],b=ch[i+1],end=i===0&&L||i===ch.length-2&&Q,l=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(l<.05)continue;
    if(end&&l>6){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2-l*.006,(a[2]+b[2])/2];R(a,m,.006);R(m,b,.006)}else R(a,b,.006);
    if(end&&l>2){const s=i===0&&L?b:a,q=i===0&&L?a:b,f=k=>[s[0]+(q[0]-s[0])*k/l,s[1]+(q[1]-s[1])*k/l,s[2]+(q[2]-s[2])*k/l];cylG(o,...f(.85),...f(1.12),.028,.028,6,INT)}}}
  us.forEach((q,i)=>{if(q.skip)return;const p=pts[i],h=hang[i];if(q.t.k==='bus'){const a=[p[0]-sp.nx*.3,p[1]+.06,p[2]-sp.nz*.3],b=[p[0]+sp.nx*.3,p[1]+.06,p[2]+sp.nz*.3];cylG(o,...a,...b,.014,.014,5,INT);R(h,a,.006);R(h,b,.006);for(const e of[a,b])cylG(o,e[0],e[1]-.06,e[2],e[0],e[1]+.05,e[2],.022,.022,5,IRON)}
   else{const x=p[0]+sp.nx*q.o,z=p[2]+sp.nz*q.o,k=-Math.sign(q.o)*.55;cylG(o,h[0],h[1]+.04,h[2],h[0],h[1]-.12,h[2],.03,.03,6,INT);cylG(o,p[0]+sp.nx*k,p[1]+.3,p[2]+sp.nz*k,x,p[1]+.03,z,.013,.013,5,IRON);R([p[0]+sp.nx*k,p[1]+up,p[2]+sp.nz*k],[p[0]+sp.nx*k,p[1]+.28,p[2]+sp.nz*k],.008);cylG(o,x-sp.nz*.09,p[1]+.02,z+sp.nx*.09,x+sp.nz*.09,p[1]+.02,z-sp.nx*.09,.02,.02,5,IRON)}})},
 rail(o,R,sp){const w=this.ctx.world,us=sp.us,P=u=>[sp.x+sp.nx*u,sp.z+sp.nz*u],y0=this.y(us.find(q=>q.u===0).t,sp.x,sp.z)+H;if(this.inside(sp.x,sp.z)||!sp.br&&w.ground(sp.x,sp.z)-w.terrain(sp.x,sp.z)>3)return;
  const lo=us[0].u,hi=us.at(-1).u,post=(u,top)=>{const[x,z]=P(u),g=w.ground(x,z,y0-H+1);if(Math.abs(g-y0+H)>3)return false;if(this.inside(x,z)||!this.free(x,z,1,1.7))return false;cylG(o,x,g-.8,z,x,g+.3,z,.36,.36,4,BASE);cylG(o,x,g+.2,z,x,top,z,.17,.14,4,STEEL);return[x,z]};
  const reg=(q,x,z,side)=>{const wx=x+sp.nx*q.o,wz=z+sp.nz*q.o,k=side*.9;cylG(o,x+sp.nx*k,y0+.32,z+sp.nz*k,wx,y0+.02,wz,.014,.014,5,STEEL)};
  if(us.length<3&&hi-lo<7){for(const q of us){const side=us.length>1?(q.u===lo?-1:1):(sp.cv||1);const m=post(q.u+side*2.9,y0+2.1);if(!m)continue;const[x,z]=P(q.u),f=(d,h)=>[x+sp.nx*side*d,y0+h,z+sp.nz*side*d];
    cylG(o,...f(2.8,.45),...f(2.35,.55),.055,.055,7,INS);cylG(o,...f(2.35,.55),...f(0,1.38),.03,.03,6,STEEL);cylG(o,...f(2.8,1.6),...f(2.35,1.57),.055,.055,7,INS);cylG(o,...f(2.35,1.57),...f(-.1,1.42),.022,.022,6,STEEL);cylG(o,...f(1.9,.7),...f(.5,.42),.018,.018,5,STEEL);if(!q.skip)reg(q,x,z,side)}return}
  const top=y0+2.35;let a=lo-2.9,b=hi+2.9,A,B;for(const d of[2.9,2.4,2,3.6])if(A=post(lo-d,top+.75)){a=lo-d;break}for(const d of[2.9,2.4,2,3.6])if(B=post(hi+d,top+.75)){b=hi+d;break}if(!A)a=lo-1.1;if(!B)b=hi+1.1;if(!A&&!B)return;
  if(b-a>27){let g=0,at=0;for(let i=1;i<us.length;i++){const d=us[i].u-us[i-1].u,m=(us[i].u+us[i-1].u)/2,s=d-Math.abs(m-(a+b)/2)*.08;if(d>4.3&&s>g){g=s;at=m}}if(g)post(at,top)}
  const ux=-sp.nz*.2,uz=sp.nx*.2,pt=(u,h,s)=>{const[x,z]=P(u);return[x+ux*s,top+h,z+uz*s]};for(const s of[-1,1]){for(const h of[0,.6])cylG(o,...pt(a,h,s),...pt(b,h,s),.045,.045,4,STEEL);const n=Math.max(2,Math.round((b-a)/1.1));for(let i=0;i<n;i++)cylG(o,...pt(a+(b-a)*i/n,i&1?.6:0,s),...pt(a+(b-a)*(i+1)/n,i&1?0:.6,s),.02,.02,3,STEEL)}
  for(const q of us){const[x,z]=P(q.u),s=q.o>0?-1:1,f=(d,h)=>[x+sp.nx*s*d,y0+h,z+sp.nz*s*d];cylG(o,x,top,z,x,y0+1.72,z,.028,.028,6,STEEL);cylG(o,x,y0+1.75,z,x,y0+1.4,z,.055,.055,7,INS);cylG(o,...f(.95,2.35),...f(.95,.25),.03,.03,6,STEEL);if(!q.skip)reg(q,x,z,s)}},
 update(dt,ctx){const U=this.U,cam=ctx.camera,far=Math.min(430,ctx.quality.view*.62);const s=ctx.renderer.getDrawingBufferSize(U.px.value);s.multiplyScalar(.5);U.far.value=far;U.fog.value=(ctx.scene.fog?.density||0);U.lit.value=ctx.day??1;
  this.t-=dt;if(this.t>0&&!this.todo?.length)return;const x=ctx.focus.x,z=ctx.focus.z;
  if(this.t<=0){this.t=.3;this.todo=[];const n=Math.ceil(far/C),ci=Math.floor(x/C),cj=Math.floor(z/C);const D=(i,j)=>Math.hypot(Math.max(Math.abs((i+.5)*C-x)-C/2,0),Math.max(Math.abs((j+.5)*C-z)-C/2,0));
   for(let i=ci-n;i<=ci+n;i++)for(let j=cj-n;j<=cj+n;j++){const k=i+'_'+j,d=D(i,j);if(d<far&&this.cells.has(k)&&!this.chunks.has(k))this.todo.push([d,k,i,j])}this.todo.sort((a,b)=>a[0]-b[0]);
   for(const[k,g]of this.chunks){const[i,j]=k.split('_').map(Number);if(D(i,j)>far+60){for(const m of g){this.group.remove(m);m.geometry.dispose()}this.chunks.delete(k)}}}
  const t0=performance.now();while(this.todo.length&&performance.now()-t0<4){const[,k,i,j]=this.todo.shift();if(this.ready(i,j))this.chunks.set(k,this.build(this.cells.get(k)))}},
 ready(i,j){const w=this.ctx.world;for(const a of[-24,C+24])for(const b of[-24,C+24]){const t=w.tiles.get(Math.floor((i*C+a)/T)+'_'+Math.floor((j*C+b)/T));if(!t||t.state===0)return false}return true}};
