// What stands between levels: real steps and handrails on every mapped stairway, and along residential streets the hedges, fences,
// garden walls with their gates and letterboxes; retaining walls where the hill begins right behind the pavement.
// Built in 125 m pieces near the camera, one mesh each. Quay railings belong to systems/water.js.
import * as THREE from 'three';
const T=250,C=125,RISE=.16,DS=.25,ST=.5,{hypot,floor,ceil,min,max,abs,round,sin,cos,PI}=Math;
const CONC=1,STONE=.8,IRON=.6,LEAF=.4,WOOD=.2;            // kind of surface, carried in the alpha of the vertex colour
const lin=h=>{const c=new THREE.Color(h);return[c.r*255,c.g*255,c.b*255]};
const pal=(...a)=>a.map(lin);
const GRANITE=pal('#b1ada3','#a7a49c','#b5ae9f'),WALL=pal('#b3ab98','#a8a295','#bfb59f','#9f9a90'),CEM=pal('#bdb9ae','#aaa79f','#d4ccba','#c9bfa8'),
 GREEN=pal('#3f5a2a','#4b6a2f','#35502c','#587034'),BEECH=lin('#8a6238'),GRASS=lin('#66743f'),METAL=pal('#2b302e','#2f3a34','#474c4c'),TIMBER=pal('#8d7a62','#6d5640','#e4e0d6'),BOX=pal('#b9bdbd','#3d4245','#8f9696'),DARK=lin('#1c1e1f'),PLATE=lin('#ecebe4'),LARCH=lin('#7b6244'),EARTH=lin('#a3977c');
const old=(x,z)=>((x-60)/430)**2+((z+150)/800)**2<1;
const cell=(x,z)=>(floor(x/4)+4096)*8192+floor(z/4)+4096;

class Mesher{constructor(ox,oz){this.ox=ox;this.oz=oz;this.p=[];this.n=[];this.c=[];this.I=[];this.D=[]}
 v(x,y,z,nx,ny,nz,c,k,m=1){this.p.push(x-this.ox,y,z-this.oz);this.n.push(nx*127,ny*127,nz*127,0);this.c.push(min(255,c[0]*m),min(255,c[1]*m),min(255,c[2]*m),k*255);return this.p.length/3-1}
 /** flat four-cornered face, counter-clockwise from outside */
 quad(a,b,c,d,col,k,m=1){let ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-b[0],vy=d[1]-b[1],vz=d[2]-b[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=hypot(x,y,z);if(l<1e-6)return;x/=l;y/=l;z/=l;
  const o=this.v(...a,x,y,z,col,k,m);this.v(...b,x,y,z,col,k,m);this.v(...c,x,y,z,col,k,m);this.v(...d,x,y,z,col,k,m);this.I.push(o,o+1,o+2,o,o+2,o+3)}
 /** round-looking bar from a to b */
 bar(a,b,r,col,k=IRON,n=4,I=this.I){let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];const l=hypot(dx,dy,dz);if(l<.005)return;dx/=l;dy/=l;dz/=l;let ux,uz;const h=hypot(dx,dz);if(h<.2){ux=1;uz=0}else{ux=-dz/h;uz=dx/h}
  const wx=dy*uz,wy=dz*ux-dx*uz,wz=-dy*ux,o=this.p.length/3;for(let i=0;i<n;i++){const A=i/n*2*PI+.785,s=sin(A),q=cos(A),x=ux*q+wx*s,y=wy*s,z=uz*q+wz*s;this.v(a[0]+x*r,a[1]+y*r,a[2]+z*r,x,y,z,col,k);this.v(b[0]+x*r,b[1]+y*r,b[2]+z*r,x,y,z,col,k)}
  for(let i=0;i<n;i++){const p=o+i*2,q=o+(i+1)%n*2;I.push(p,p+1,q,q,p+1,q+1)}}
 /** upright box; dir = unit vector of its width */
 box(x,y,z,w,h,d,dx,dz,col,k,m=1){const c=(a,b,e)=>[x+dx*w/2*a-dz*d/2*b,y+e*h,z+dz*w/2*a+dx*d/2*b],q=(a,b,e,f)=>this.quad(a,b,e,f,col,k,m);
  q(c(-1,1,0),c(1,1,0),c(1,1,1),c(-1,1,1));q(c(1,-1,0),c(-1,-1,0),c(-1,-1,1),c(1,-1,1));q(c(1,1,0),c(1,-1,0),c(1,-1,1),c(1,1,1));q(c(-1,-1,0),c(-1,1,0),c(-1,1,1),c(-1,-1,1));q(c(-1,1,1),c(1,1,1),c(1,-1,1),c(-1,-1,1))}
 mesh(mat){const n=this.p.length/3;if(!n)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(this.n),4,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(this.c),4,true));
  const I=new(n>65535?Uint32Array:Uint16Array)(this.I.length+this.D.length);I.set(this.I);I.set(this.D,this.I.length);g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.userData={base:this.I.length,all:I.length};m.castShadow=m.receiveShadow=true;m.position.set(this.ox,0,this.oz);m.updateMatrixWorld(true);m.matrixAutoUpdate=false;return m}}

export default{id:'railings-walls',order:47,
 init(ctx){this.ctx=ctx;this.chunks=new Map();this.job=null;this.t=0;this.steps=new Map();
  this.group=new THREE.Group();this.group.name='railings-walls';ctx.scene.add(this.group);
  this.mat=ctx.kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,side:THREE.DoubleSide}),{color:`float rwK=diffuseColor.a;diffuseColor.a=1.;{float d=length(wp-cameraPosition),nr=clamp(1.-d/45.,0.,1.);vec2 t=normalize(vec2(-wn.z,wn.x)+1e-4);vec2 q=vec2(dot(wp.xz,t),wp.y);
 if(rwK>.9)diffuseColor.rgb*=.82+.2*n3(wp*vec3(1.3,.5,1.3))+.1*n3(wp*9.)+.1*(n3(wp*42.)-.5)*nr;
 else if(rwK>.7){if(abs(wn.y)>.6)diffuseColor.rgb*=.85+.25*n3(wp*4.);else{float r=q.y/.27+.25*n3(vec3(q.x*.7,2.,3.)),ro=floor(r);float x=q.x/(.42+.3*h31(vec3(ro,3.,7.)))+h31(vec3(ro,1.,2.))*9.;vec2 f=vec2(fract(x),fract(r));float j=max(step(.95,f.x),step(.91,f.y));diffuseColor.rgb*=.74+.42*h31(vec3(floor(x),ro,5.))+.16*n3(wp*11.);diffuseColor.rgb*=1.-.42*j*clamp(1.-d/70.,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.17,.07),.35*smoothstep(.6,.85,n3(wp*1.4)));}}
 else if(rwK>.5)diffuseColor.rgb*=.9+.2*n3(wp*5.);
 else if(rwK>.3){float a=n3(wp*vec3(19.,23.,19.)),b=n3(wp*vec3(47.,41.,47.)),c=n3(wp*2.1);diffuseColor.rgb*=mix(.95,.32+1.05*smoothstep(.2,.8,a)*(.55+.9*b),max(nr,.25))*(.78+.4*c);diffuseColor.rgb*=mix(vec3(1.),vec3(1.2,1.12,.8),smoothstep(.62,.9,b)*nr);}
 else diffuseColor.rgb*=.76+.34*n3(vec3(q.x*24.,wp.y*1.6,wn.y*3.));}`,rough:'if(rwK>.5&&rwK<.7)roughnessFactor=.45;'});
  const self=this;ctx.world.floors.push({id:'railings-walls',x:0,z:0,r:1e6,at(x,z){const L=self.steps.get(cell(x,z));if(!L)return undefined;let y;for(let i=0;i<L.length;i++){const q=L[i],dx=x-q.x,dz=z-q.z,u=dx*q.dx+dz*q.dz;if(u<-.16||u>.16)continue;const v=dz*q.dx-dx*q.dz;if(v<-q.l||v>q.r)continue;const h=q.y+u*q.g;if(y===undefined||h>y)y=h}return y}});
  ctx.world.onTile((e,t)=>{if(e==='remove')for(const[k,c]of this.chunks)if(c.i===t.i&&c.j===t.j)this.drop(k,c)})},
 drop(k,c){this.chunks.delete(k);if(this.job?.c===c)this.job=null;if(c.mesh){this.group.remove(c.mesh);c.mesh.geometry.dispose()}for(const q of c.cells||[]){const L=this.steps.get(q[0]);if(!L)continue;const i=L.indexOf(q[1]);if(i>=0)L.splice(i,1);if(!L.length)this.steps.delete(q[0])}
  if(c.solid){const S=this.ctx.world.solids,i=S.indexOf(c.solid);if(i>=0)S.splice(i,1)}},
 // ---- questions to the town
 near9(x,z,r,f){const w=this.ctx.world;for(let i=floor((x-r)/T);i<=floor((x+r)/T);i++)for(let j=floor((z-r)/T);j<=floor((z+r)/T);j++){const t=w.tiles.get(i+'_'+j);if(t?.state===1)f(t)}},
 /** distance along a ray to the first house wall */
 ray(x,z,dx,dz,m){let b=m;this.near9(x+dx*m/2,z+dz*m/2,m/2+14,t=>{const s=t.solid;let last;for(let q=0;q<=m+3;q+=3){const X=floor((x+dx*min(q,m))/8),Z=floor((z+dz*min(q,m))/8),k=X*65536+Z;if(k===last)continue;last=k;const L=t.grid.get(k);if(L)for(const n of L){const ex=s[n+2]-s[n],ez=s[n+3]-s[n+1],D=dx*ez-dz*ex;if(abs(D)<1e-6)continue;const ax=s[n]-x,az=s[n+1]-z,u=(ax*ez-az*ex)/D,v=(ax*dz-az*dx)/D;if(u>=0&&u<b&&v>=-.01&&v<=1.01)b=u}}});return b},
 /** is a house wall closer than r? */
 wallNear(x,z,r){let hit=false;this.near9(x,z,14,t=>{if(hit)return;const s=t.solid;for(let i=floor((x-r)/8);i<=floor((x+r)/8);i++)for(let j=floor((z-r)/8);j<=floor((z+r)/8);j++){const L=t.grid.get(i*65536+j);if(L)for(const n of L){const dx=s[n+2]-s[n],dz=s[n+3]-s[n+1],q=max(0,min(1,((x-s[n])*dx+(z-s[n+1])*dz)/(dx*dx+dz*dz||1)));if(hypot(s[n]+dx*q-x,s[n+1]+dz*q-z)<r){hit=true;return}}}});return hit},
 /** pieces of street of a tile in 16 m squares */
 lanes(t){if(t.rw)return t.rw;const G=t.rw=new Map();for(const s of t.streets){const p=s.p;for(let i=0;i+3<p.length;i+=2){const l=hypot(p[i+2]-p[i],p[i+3]-p[i+1]),m=ceil(l/8)||1,seg=[s,p[i],p[i+1],p[i+2],p[i+3]];let last;for(let e=0;e<=m;e++){const k=floor((p[i]+(p[i+2]-p[i])*e/m)/16)*65536+floor((p[i+1]+(p[i+3]-p[i+1])*e/m)/16);if(k===last)continue;last=k;let L=G.get(k);L||G.set(k,L=[]);L.push(seg)}}}return G},
 /** does f(street, distance) hold for a street near x,z? */
 lane(x,z,f){let hit=false;this.near9(x,z,120,t=>{if(hit)return;const G=this.lanes(t),a=floor(x/16),b=floor(z/16);for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){const L=G.get(i*65536+j);if(L)for(const q of L){const dx=q[3]-q[1],dz=q[4]-q[2],u=max(0,min(1,((x-q[1])*dx+(z-q[2])*dz)/(dx*dx+dz*dz||1)));if(f(q[0],hypot(q[1]+dx*u-x,q[2]+dz*u-z))){hit=true;return}}}});return hit},
 thing(x,z){let hit=false;this.near9(x,z,10,t=>{if(hit)return;for(let i=0;i<t.pts.length;i+=6){const dx=abs(t.pts[i+1]-x),dz=abs(t.pts[i+3]-z);if(dx<1.1&&dz<1.1&&hypot(dx,dz)<(t.pts[i]===0?.75:1.1)){hit=true;return}}for(let i=0;i<t.shops.length;i+=5)if(hypot(t.shops[i+1]-x,t.shops[i+3]-z)<9){hit=true;return}});if(!hit)for(const f of this.finds)if(hypot(f.x-x,f.z-z)<(f.r||0)*.5+4){hit=true;break}return hit},
 inWood(x,z){const c=this.ctx.world.city,p=this.ctx.player;return!!p?.inPoly?.(c.woods,x,z)},
 /** points every d metres along a line, with direction */
 sample(p,d){const S=[0];for(let i=2;i<p.length;i+=2)S.push(S.at(-1)+hypot(p[i]-p[i-2],p[i+1]-p[i-1]));const L=S.at(-1),n=max(1,round(L/d)),o=[];let k=0;for(let i=0;i<=n;i++){const s=L*i/n;while(k<S.length-2&&S[k+1]<s)k++;const q=(s-S[k])/(S[k+1]-S[k]||1);o.push({x:p[k*2]+(p[k*2+2]-p[k*2])*q,z:p[k*2+1]+(p[k*2+3]-p[k*2+1])*q,s})}
  const w=max(1,round(.6/d));for(let i=0;i<=n;i++){const a=o[max(0,i-w)],b=o[min(n,i+w)],l=hypot(b.x-a.x,b.z-a.z)||1;o[i].dx=(b.x-a.x)/l;o[i].dz=(b.z-a.z)/l}return o},
 // ---- stairways
 *stair(M,s,c){const w=this.ctx.world;let q=this.sample(s.p,DS);if(q.length<7)return;
  const off=p=>this.lane(p.x,p.z,(r,d)=>r.c<9&&!(r.f&5)&&d<r.w/2+(r.c<8&&r.w>5?1.6:.1));let a=0,b=q.length-1;while(a<b&&off(q[a]))a++;while(b>a&&off(q[b]))b--;q=q.slice(a,b+1);if(q.length<7)return;yield;
  const m=q[q.length>>1];for(const f of w.floors)if(f.id!=='railings-walls'&&abs(m.x-f.x)<f.r&&abs(m.z-f.z)<f.r&&f.at(m.x,m.z,w.terrain(m.x,m.z)+1)>w.terrain(m.x,m.z)+.25)return;
  const h0=max(.7,s.w/2),wood=this.inWood(m.x,m.z),R=this.ctx.kit.rng(round(m.x*7+m.z*13)),n=q.length;
  for(let i=0;i<n;i++){const p=q[i];if(i%4===0){const g=(sx,sz)=>{const d=this.ray(p.x,p.z,sx,sz,h0+1.3);return d<h0+1.25?[max(.05,d-.02),1]:[h0,0]};[p.l,p.wl]=g(p.dz,-p.dx);[p.r,p.wr]=g(-p.dz,p.dx);{const t=w.terrain(p.x,p.z);for(const[k,f,S]of[['l','wl',-1],['r','wr',1]]){const W=p[k];for(let e=.4;e<=W;e+=.2)if(w.terrain(p.x-p.dz*S*e,p.z+p.dx*S*e)>t+.38){p[k]=max(.55,e-.1);if(p[k]<W)p[f]=0;break}}}if(i%16===0)yield}else{const o=q[i-i%4];p.l=o.l;p.r=o.r;p.wl=o.wl;p.wr=o.wr}}
  for(const k of['l','r']){const v=q.map((_,i)=>{let z=9;for(let e=-4;e<=4;e++)z=min(z,q[max(0,min(n-1,i+e))][k]);return z});q.forEach((p,i)=>p[k]=v[i])}
  if(q.filter(p=>p.l+p.r<.9).length>n*.3)return;
  const H=q.map(p=>{const t=w.terrain(p.x,p.z);let h=t;for(const e of[-p.l*.9,p.r*.9])h=max(h,w.terrain(p.x-p.dz*e,p.z+p.dx*e));return min(h,t+.45)});
  if(max(...H)-min(...H)<.4)return;yield;
  // no steeper than 16 on 26 cm: the lower steps come forward
  const Y=H.slice(),g=.62*DS;for(let i=1;i<n;i++)Y[i]=max(Y[i],Y[i-1]-g);for(let i=n-2;i>=0;i--)Y[i]=max(Y[i],Y[i+1]-g);for(let i=0;i<n;i++)Y[i]=max(H[i],min(Y[i],H[0]+.1+i*DS*.95,H[n-1]+.1+(n-1-i)*DS*.95));
  const at=(f)=>{const i=min(n-2,floor(f)),u=f-i,A=q[i],B=q[i+1],k=e=>A[e]+(B[e]-A[e])*u;return{x:k('x'),z:k('z'),dx:k('dx'),dz:k('dz'),l:k('l'),r:k('r')}},P=(o,e,y)=>[o.x-o.dz*e,y,o.z+o.dx*e];
  // treads: a riser wherever the ground has climbed one step
  let lev=H[0]+.02;const TR=[];let s0=0;const up=[lev];for(let i=0;i<n-1;i++){const y0=Y[i],y1=Y[i+1];for(;;){let f=null,d=0;if(y1>lev+.03){f=y1>y0?max(0,(lev+.03-y0)/(y1-y0)):0;d=RISE}else if(y1<lev-RISE+.02&&y1<y0){f=max(0,min(1,(lev-RISE+.02-y0)/(y1-y0)));d=-RISE}if(f===null)break;const F=max(s0,i+min(1,f));if(F>s0+.02)TR.push([s0,F,lev]);s0=F;lev+=d}up.push(lev)}TR.push([s0,n-1,lev]);
  const col=wood?EARTH:GRANITE[R()*3|0],rc=wood?LARCH:col,rk=wood?WOOD:CONC;let prev=null,cnt=0;
  for(const[f0,f1,y]of TR){if(++cnt%8===0)yield;const m=max(1,ceil((f1-f0)*DS/1)),tone=.93+R()*.14;let A=at(f0);
   {const lo=prev===null?y-.5:min(prev,y),hi=prev===null?y:max(prev,y),dn=prev!==null&&prev>y,L=P(A,-A.l,lo),Q=P(A,A.r,lo),e=[L[0],hi,L[2]],f=[Q[0],hi,Q[2]];dn?M.quad(L,Q,f,e,rc,rk,.78):M.quad(Q,L,e,f,rc,rk,.78);
    // worn, lighter edge of the step
    const E=at(min(n-1,max(0,f0+(dn?-.05:.05)/DS)));dn?M.quad(P(E,E.r,hi+.004),P(A,A.r,hi+.004),P(A,-A.l,hi+.004),P(E,-E.l,hi+.004),rc,rk,1.22):M.quad(P(A,A.r,hi+.004),P(E,E.r,hi+.004),P(E,-E.l,hi+.004),P(A,-A.l,hi+.004),rc,rk,1.22)}
   for(let k=1;k<=m;k++){const B=at(f0+(f1-f0)*k/m);M.quad(P(A,A.r,y),P(B,B.r,y),P(B,-B.l,y),P(A,-A.l,y),col,CONC,tone);if(!A.wl)M.quad(P(A,-A.l,y),P(B,-B.l,y),P(B,-B.l,y-1.1),P(A,-A.l,y-1.1),col,CONC,.8);if(!A.wr)M.quad(P(B,B.r,y),P(A,A.r,y),P(A,A.r,y-1.1),P(B,B.r,y-1.1),col,CONC,.8);A=B}prev=y}
  {const A=at(n-1);M.quad(P(A,-A.l,prev),P(A,A.r,prev),P(A,A.r,prev-.5),P(A,-A.l,prev-.5),rc,rk,.78)}
  // the line wheels and feet follow
  const Z=up.map((_,i)=>{let t=0,k=0;for(let e=-1;e<=1;e++){t+=up[max(0,min(n-1,i+e))];k++}return t/k});
  for(let i=0;i<n;i++){const p=q[i],o={x:p.x,z:p.z,dx:p.dx,dz:p.dz,l:p.l,r:p.r,y:Z[i],g:(Z[min(n-1,i+1)]-Z[max(0,i-1)])/(2*DS)},seen=new Set();for(let e=-p.l;e<=p.r+.01;e+=max(.3,(p.l+p.r)/4))for(const u of[-.16,.16]){const k=cell(p.x-p.dz*e+p.dx*u,p.z+p.dx*e+p.dz*u);if(seen.has(k))continue;seen.add(k);let L=this.steps.get(k);L||this.steps.set(k,L=[]);L.push(o);c.cells.push([k,o])}}
  yield;
  // cheeks and handrails
  const iron=METAL[R()*3|0],wide=q[n>>1].l+q[n>>1].r;for(const S of[-1,1]){const kw=S<0?'wl':'wr',ke=S<0?'l':'r';let post=null,run=0;if(!wood)for(let i=0;i+4<n;i+=4){const A=q[i],B=q[i+4];if(A[kw]||B[kw])continue;const o=[S*A[ke],S*(A[ke]+.24)],u=[S*B[ke],S*(B[ke]+.24)],ya=max(Y[i],Z[i])+.14,yb=max(Y[i+4],Z[i+4])+.14,p=(e,k,y)=>P(e,k,y);
     const f=(a,b,c,d)=>S>0?M.quad(a,b,c,d,col,CONC,.9):M.quad(d,c,b,a,col,CONC,.9);f(p(A,o[1],ya),p(B,u[1],yb),p(B,u[0],yb),p(A,o[0],ya));f(p(A,o[0],ya),p(B,u[0],yb),p(B,u[0],yb-.5),p(A,o[0],ya-.5));f(p(B,u[1],yb),p(A,o[1],ya),p(A,o[1],ya-1.2),p(B,u[1],yb-1.2));
     if(i===0)M.quad(p(A,o[0],ya),p(A,o[1],ya),p(A,o[1],ya-1),p(A,o[0],ya-1),col,CONC,.8);if(i+8>=n)M.quad(p(B,u[0],yb),p(B,u[1],yb),p(B,u[1],yb-1),p(B,u[0],yb-1),col,CONC,.8)}
    if(wide<2.6&&S<0&&!q.some((p,i)=>i%8===0&&w.terrain(p.x+p.dz*(p.l+1.4),p.z-p.dx*(p.l+1.4))<Z[i]-.8)&&(wood||R()<.6))continue;
    const pc=wood?LARCH:iron,pk=wood?WOOD:IRON,pr=wood?.05:.021;for(let i=1;i<n;i+=6){const p=q[i];if(p.l+p.r<1.1||this.wallNear(p.x-p.dz*S*(p[ke]-.12),p.z+p.dx*S*(p[ke]-.12),.02)){post=null;continue}const e=S*(p[ke]+(p[kw]?-.1:wood?.05:.12)),x=p.x-p.dz*e,z=p.z+p.dx*e,y=Z[i]+(p[kw]||wood?0:.1),t=[x,y,z],drop=w.terrain(p.x-p.dz*S*(p[ke]+1.4),p.z+p.dx*S*(p[ke]+1.4))<Z[i]-.8;
     if(!p[kw]||wood)M.bar([x,y-.25,z],[x,y+.93,z],pr,pc,pk);else M.bar([x,y+.86,z],[x-p.dz*S*.1,y+.8,z+p.dx*S*.1],.01,pc,pk,3);
     if(post){M.bar([post[0],post[1]+.93,post[2]],[x,y+.93,z],wood?.045:.024,pc,pk,wood?6:5);if(!p[kw])M.bar([post[0],post[1]+.48,post[2]],[x,y+.48,z],wood?.035:.012,pc,pk);if(drop&&!wood&&!p[kw])for(let k=1;k<12;k++){const u=k/12,X=post[0]+(x-post[0])*u,V=post[1]+(y-post[1])*u,W=post[2]+(z-post[2])*u;M.bar([X,V+.06,W],[X,V+.92,W],.008,pc,pk,3,M.D)}}
     post=t}yield}},
 // ---- gardens along a street
 *gardens(M,s,side,c){const w=this.ctx.world,q=this.sample(s.p,ST),n=q.length;if(n<14)return;const F=s.w/2+(s.c===7?.8:2.15),R=this.ctx.kit.rng(round(q[0].x*3+q[0].z*11)*2+side),pt=[];
  for(let i=0;i<n;i++){const p=q[i],nx=-p.dz*side,nz=p.dx*side;pt.push({x:p.x+nx*F,z:p.z+nz*F,nx,nz,dx:p.dx*side,dz:p.dz*side,hd:99})}
  for(let i=0;i<n;i+=2){const p=pt[i],d=this.ray(p.x,p.z,p.nx,p.nz,27);p.hd=d<26.9?d:99;if(pt[i+1])pt[i+1].hd=p.hd;if(i%12===0)yield}
  if(!pt.some(p=>p.hd<27))return;
  for(let i=0;i<n;i++){const p=pt[i];let h=99;for(let e=-18;e<=18;e+=2)h=min(h,pt[max(0,min(n-1,i+e))].hd);p.ok=h<27&&p.hd>1.9;let near=99;for(let e=-4;e<=4;e+=2)near=min(near,pt[max(0,min(n-1,i+e))].hd);p.room=min(3,near-.25);if(p.room<1.4)p.ok=false;
   if(p.ok&&(i&1)&&i<n-1&&!pt[i-1].ok)p.ok=false;else if(p.ok)p.ok=!this.wallNear(p.x+p.nx*.4,p.z+p.nz*.4,1)&&!this.lane(p.x+p.nx*.35,p.z+p.nz*.35,(r,d)=>d<r.w/2+(r.c<8?1.95:r.c>=15?1.6:.9))&&!this.thing(p.x+p.nx*.3,p.z+p.nz*.3);if(i%6===0)yield}
  for(const p of pt)if(p.ok){p.y=w.terrain(p.x,p.z);p.up=w.terrain(p.x+p.nx*p.room,p.z+p.nz*p.room)-p.y}
  let a=0;while(a<n){if(!pt[a].ok){a++;continue}let b=a;while(b+1<n&&pt[b+1].ok)b++;
   for(let i=a;i<b-6;){let e=min(b,i+26+(R()*20|0));if(b-e<14)e=b;yield*this.lot(M,pt.slice(i,e+1),R,c);i=e}a=b+1}},
 *lot(M,L,R,c){const n=L.length;if(n<8)return;const ups=L.map(p=>p.up).sort((a,b)=>a-b),rise=ups[n>>1],style=R(),g0=n>16?2+((n-8)*(.25+R()*.5)|0):-9,drive=n>24&&R()<.4?6:0;yield;
  const cuts=[];if(g0>0)cuts.push([g0,g0+2]);if(drive){g0<n/2?cuts.push([n-1-drive,n-1]):cuts.unshift([0,drive])}
  const runs=[];let k=0;for(const[a,b]of cuts){if(a-k>=2)runs.push([k,a]);k=b}if(n-1-k>=2)runs.push([k,n-1]);
  const P=(p,o,y)=>[p.x+p.nx*o,y,p.z+p.nz*o],cum=(f,a,b)=>{for(let i=a;i<b;i++)f(L[i],L[i+1],i)};
  /** a wall between two depths, from yb to yt */
  const wall=(a,b,o0,o1,yb,yt,col,kd,m=1)=>{cum((p,q)=>{const A=yt(p),B=yt(q);M.quad(P(p,o0,yb(p)),P(p,o0,A),P(q,o0,B),P(q,o0,yb(q)),col,kd,m);M.quad(P(q,o1,yb(q)),P(q,o1,B),P(p,o1,A),P(p,o1,yb(p)),col,kd,m);M.quad(P(p,o0,A),P(p,o1,A),P(q,o1,B),P(q,o0,B),col,kd,m*1.05)},a,b);for(const[p,f]of[[L[a],1],[L[b],0]]){const v=[P(p,o0,yb(p)),P(p,o1,yb(p)),P(p,o1,yt(p)),P(p,o0,yt(p))];f?M.quad(...v,col,kd,m):M.quad(...v.reverse(),col,kd,m)}};
  const hedge=(a,b,o,hw,y,h,col)=>{const pr=[[-1,0],[-1.04,.45],[-.96,.86],[-.6,1],[.6,1],[.96,.86],[1.04,.45],[1,0]],m=pr.length,q0=M.p.length/3;for(let i=a;i<=b;i++){const p=L[i],e=i===a||i===b?.8:1;for(let j=0;j<m;j++){const[u,v]=pr[j],r=(R()-.5)*.1,O=o+u*hw*e+r,Y=y(p)+v*h*(e<1?.97:1)+(v>.8?r*.7:v?0:-.3),s=(i===a?-1:i===b?1:0)*.6;let nx=v>.9?u*.5:u,ny=v>.8?.8:.1;const l=hypot(nx,ny,s);nx/=l;ny/=l;M.v(p.x+p.nx*O,Y,p.z+p.nz*O,p.nx*nx+p.dx*s/l,ny,p.nz*nx+p.dz*s/l,col,LEAF,.82+R()*.3)}}
   for(let i=0;i<b-a;i++)for(let j=0;j<m-1;j++){const o=q0+i*m+j;M.I.push(o,o+1,o+m,o+1,o+m+1,o+m)}for(const[o,f]of[[q0,0],[q0+(b-a)*m,1]])for(let j=1;j<m-1;j++)f?M.I.push(o,o+j,o+j+1):M.I.push(o,o+j+1,o+j)};
  const bars=(a,b,o,y,h,col,gap=.125)=>{cum((p,q,i)=>{const A=P(p,o,y(p)),B=P(q,o,y(q)),r=(u,e)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+e,A[2]+(B[2]-A[2])*u];for(const e of[.1,h-.12])M.bar(r(0,e),r(1,e),.014,col);if((i-a)%4===0)M.bar(r(0,-.1),r(0,h+.05),.022,col);const m=round(hypot(B[0]-A[0],B[2]-A[2])/gap);for(let e=0;e<m;e++)M.bar(r((e+.5)/m,.04),r((e+.5)/m,h+(e&1?.03:0)),.0085,col,IRON,3,M.D)},a,b);const A=P(L[b],o,y(L[b]));M.bar([A[0],A[1]-.1,A[2]],[A[0],A[1]+h+.05,A[2]],.022,col)};
  const pales=(a,b,o,y,h,col)=>cum((p,q,i)=>{const A=P(p,o,y(p)),B=P(q,o,y(q));for(const e of[.25,h-.22])M.bar([A[0]+p.nx*.03,A[1]+e,A[2]+p.nz*.03],[B[0]+q.nx*.03,B[1]+e,B[2]+q.nz*.03],.025,col,WOOD);if((i-a)%4===0)M.bar([A[0]+p.nx*.06,A[1]-.2,A[2]+p.nz*.06],[A[0]+p.nx*.06,A[1]+h-.05,A[2]+p.nz*.06],.045,col,WOOD);for(let e=0;e<4;e++){const u=(e+.18)/4,v=(e+.78)/4,X=u=>A[0]+(B[0]-A[0])*u,V=u=>A[1]+(B[1]-A[1])*u,W=u=>A[2]+(B[2]-A[2])*u,t=.94+R()*.14;M.quad([X(u),V(u)+.07,W(u)],[X(u),V(u)+h,W(u)],[X(v),V(v)+h,W(v)],[X(v),V(v)+.07,W(v)],col,WOOD,t)}},a,b);
  const pier=(p,o,h,col,kd)=>{M.box(p.x+p.nx*o,p.y-.4,p.z+p.nz*o,.34,h+.4,.34,p.dx,p.dz,col,kd);M.box(p.x+p.nx*o,p.y+h,p.z+p.nz*o,.44,.07,.44,p.dx,p.dz,col,CONC,1.08)};
  /** the Swiss letterbox: slot above, parcel compartment below, name plate */
  const letter=(p,o,y)=>{const col=BOX[R()*3|0],x=p.x+p.nx*o,z=p.z+p.nz*o,f=(d,e,h,w,cc)=>M.box(x-p.nx*d,y+e,z-p.nz*d,w,h,.012,p.dx,p.dz,cc,IRON);for(const e of[-.15,.15])M.bar([x+p.dx*e,p.y-.2,z+p.dz*e],[x+p.dx*e,y,z+p.dz*e],.02,METAL[2]);M.box(x,y,z,.42,.56,.38,p.dx,p.dz,col,IRON);f(.19,.27,.012,.4,DARK);f(.19,.44,.035,.32,DARK);f(.19,.32,.05,.16,PLATE)};
  const S=(a,b,o)=>{for(let i=a;i<b;i+=8){const p=L[i],q=L[min(b,i+8)];c.list.push([p.x+p.nx*o,p.z+p.nz*o,q.x+q.nx*o,q.z+q.nz*o,.12])}};
  const y=p=>p.y,gate=g0>0?[L[g0],L[g0+2]]:null,leaf=(o,h,wood,col)=>{const[p,q]=gate,A=P(p,o,p.y),B=P(q,o,q.y),r=(u,e)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+e,A[2]+(B[2]-A[2])*u];for(const e of[.12,h-.1])M.bar(r(.18,e),r(.82,e),.016,col,wood?WOOD:IRON);for(let e=0;e<=6;e++){const u=.18+.64*e/6;M.bar(r(u,.07),r(u,h+(wood?0:.1*sin(e/6*PI))),wood?.032:.01,col,wood?WOOD:IRON,4)}};
  if(rise>.65){// the hill starts here: a retaining wall, the garden behind it on a level with its top
   const col=style<.6?WALL[style*6.6|0]:CEM[R()*4|0],kd=style<.6?STONE:CONC,sm=L.map((_,i)=>{let t=0,k=0;for(let e=-6;e<=6;e++){const p=L[max(0,min(n-1,i+e))];t+=p.y+max(.45,min(2.3,p.up));k++}return t/k});L.forEach((p,i)=>{p.top=max(p.y+.4,sm[i])});
   const top=p=>p.top,rs=[];let k=0;if(g0>0){rs.push([0,g0],[g0+2,n-1])}else rs.push([0,n-1]);
   for(const[a,b]of rs){wall(a,b,0,.3,p=>p.y-.6,top,col,kd);wall(a,b,-.04,.34,p=>p.top-.01,p=>p.top+.07,CEM[0],CONC);S(a,b,.15);yield;
    cum((p,q)=>{const e=p=>P(p,p.room,max(p.top-.02,p.y+p.up+.03));M.quad(P(p,.3,p.top),e(p),e(q),P(q,.3,q.top),GRASS,LEAF)},a,b);for(const p of[L[a],L[b]])M.quad(P(p,.3,p.top),P(p,p.room,max(p.top-.02,p.y+p.up+.03)),P(p,p.room,p.y-.3),P(p,.3,p.y-.3),col,kd,.9);
    if(b-a>3){if(style<.3||style>.8)hedge(a,b,.72,.32,p=>p.top,.75+R()*.35,GREEN[R()*4|0]);else if(style<.65)bars(a,b,.15,p=>p.top+.06,.85,METAL[R()*3|0]);yield}}
   if(gate){const[p,q]=gate,m=L[g0+1],H=m.top-m.y,N=max(2,ceil(H/.17)),sl=max(.5,m.up/m.room),tr=min(.3,H/N/sl);for(let i=0;i<N;i++){const o=.05+i*tr,Yy=m.y+(i+1)*H/N,o1=i===N-1?max(o+tr,m.room):o+tr;M.quad(P(p,o,Yy-.3),P(p,o,Yy),P(q,o,Yy),P(q,o,Yy-.3),GRANITE[0],CONC,.8);M.quad(P(p,o,Yy),P(p,o1,Yy),P(q,o1,Yy),P(q,o,Yy),GRANITE[0],CONC,1.05)}
    M.bar(P(q,.1,q.y+.9),P(q,.1+N*tr,q.y+.9+H),.02,METAL[0]);M.bar(P(q,.1,q.y-.1),P(q,.1,q.y+.9),.02,METAL[0]);if(g0+4<n)letter(L[g0+4],-.02,min(L[g0+4].y+.72,L[g0+4].top-.3))}
   return}
  if(rise<-.8){const col=METAL[R()*3|0];wall(0,n-1,.05,.27,p=>p.y-1,p=>p.y+.12,CEM[0],CONC);bars(0,n-1,.16,p=>p.y+.1,.95,col);S(0,n-1,.15);return}
  const G=GREEN[R()*4|0],winter=this.ctx.time.season==='winter';
  if(style<.4){const h=[1.1,1.45,1.75][R()*3|0],hc=winter&&style<.1?BEECH:G;for(const[a,b]of runs){hedge(a,b,.42,.34,y,h,hc);S(a,b,.4);yield}if(gate){for(const p of gate)M.box(p.x+p.nx*.3,p.y-.3,p.z+p.nz*.3,.1,1.45,.1,p.dx,p.dz,METAL[1],IRON);leaf(.3,1,false,METAL[1])}}
  else if(style<.68){const col=style<.55?WALL[R()*4|0]:CEM[R()*4|0],kd=style<.55?STONE:CONC,ir=METAL[R()*3|0],h=.38+R()*.25;for(const[a,b]of runs){wall(a,b,.02,.28,p=>p.y-.6,p=>p.y+h,col,kd);wall(a,b,-.02,.32,p=>p.y+h-.01,p=>p.y+h+.06,CEM[0],CONC);bars(a,b,.15,p=>p.y+h+.05,.8,ir);S(a,b,.15);yield;if(R()<.6)hedge(a,b,.75,.3,y,h+.85+R()*.3,G);yield}for(const[a,b]of cuts)for(const e of[a,b])pier(L[e],.15,1.3,col,kd);if(gate)leaf(.15,1.1,false,ir)}
  else if(style<.82){const col=TIMBER[R()*3|0];for(const[a,b]of runs){pales(a,b,.15,y,.98,col);S(a,b,.15);yield}if(gate){for(const p of gate)M.box(p.x+p.nx*.15,p.y-.3,p.z+p.nz*.15,.12,1.45,.12,p.dx,p.dz,col,WOOD);leaf(.15,.98,true,col)}}
  else if(style<.92){const col=WALL[R()*4|0];for(const[a,b]of runs){wall(a,b,.02,.36,p=>p.y-.6,p=>p.y+.55,col,STONE);hedge(a,b,.65,.36,p=>p.y+.35,.45,G);S(a,b,.2);yield}for(const[a,b]of cuts)for(const e of[a,b])pier(L[e],.18,.95,col,STONE)}
  else return;
  if(gate&&g0+4<n)letter(L[g0+4],-.02,L[g0+4].y+.72)},
 *build(c){const w=this.ctx.world,t=w.tiles.get(c.i+'_'+c.j),M=new Mesher(c.x+C/2,c.z+C/2);this.finds=[...(this.ctx.quarters?.finds||[])];c.cells=[];c.list=[];if(!t?.streets)return;
  for(const s of t.streets){const p=s.p,m=(p.length>>2)*2,x=p[m],z=p[m+1];if(min(floor((x-t.i*T)/C),1)!==c.a||min(floor((z-t.j*T)/C),1)!==c.b||s.f&5)continue;
   if(s.c===13||s.c===9&&s.name==='Trittligasse')yield*this.stair(M,s,c);else if(s.c>=3&&s.c<=7&&!old(x,z)&&!this.inWood(x,z)){yield*this.gardens(M,s,1,c);yield*this.gardens(M,s,-1,c)}yield}
  c.mesh=M.mesh(this.mat);if(c.mesh)this.group.add(c.mesh);
  if(c.list.length){let r=0;for(const s of c.list)r=max(r,abs(s[0]-c.x),abs(s[2]-c.x),abs(s[1]-c.z),abs(s[3]-c.z));c.solid={id:'rw',x:c.x,z:c.z,r:r+3,list:c.list};w.solids.push(c.solid)}},
 update(dt,ctx){const w=ctx.world,p=ctx.camera.position,low=ctx.quality.name==='low';
  if(this.job){const t0=performance.now(),lim=globalThis.__cfg?.shot?60:3;let d;try{do d=this.job.g.next();while(!d.done&&performance.now()-t0<lim)}catch(e){console.error('railings-walls',e);d={done:true}}if(d.done){this.job.c.done=true;this.job=null}}
  this.t-=dt;if(this.t>0)return;this.t=.2;const R=low?110:170,dist=(x,z)=>hypot(max(abs(x+C/2-p.x)-C/2,0),max(abs(z+C/2-p.z)-C/2,0)),sky=p.y-w.terrain(p.x,p.z)>90;
  let best=null,bd=R;for(let i=floor((p.x-R)/C);i<=floor((p.x+R)/C);i++)for(let j=floor((p.z-R)/C);j<=floor((p.z+R)/C);j++){const k=i+'_'+j,d=dist(i*C,j*C);if(d>=bd||this.chunks.has(k))continue;const ti=floor(i/2),tj=floor(j/2);if(w.tiles.get(ti+'_'+tj)?.state!==1)continue;let ok=true;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const t=w.tiles.get((ti+a)+'_'+(tj+b));if(t&&t.state===0||!t&&ti+a>=-24&&ti+a<20&&tj+b>=-24&&tj+b<20)ok=false}if(!ok)continue;bd=d;best={k,i:ti,j:tj,a:i-ti*2,b:j-tj*2,x:i*C,z:j*C}}
  if(best&&!this.job){this.chunks.set(best.k,best);this.job={c:best,g:this.build(best)}}
  for(const[k,c]of this.chunks){const d=dist(c.x,c.z);if(d>R+130){this.drop(k,c);continue}if(c.mesh){c.mesh.visible=!sky&&d<R+30;c.mesh.castShadow=d<70;c.mesh.geometry.setDrawRange(0,d<(low?20:45)?c.mesh.userData.all:c.mesh.userData.base)}}}};
