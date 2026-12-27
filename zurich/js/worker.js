import {deckY} from '../landmarks/toni-deck.js';
import {POSTS,UNDER} from './canopies.js';
import {smooth} from './smooth.js';
import {paint,onSquare} from './paint.js';
import {LEVELS} from './levels.js';
import {grade} from './grade.js';
// Decodes 1 km blocks and makes 250 m tiles: terrain, buildings, kerbs, bridge decks, collision lines and the painted ground.
const B=new Map(); const T=250,K=1000,N=401,GS=2.5; let base='';
const rnd=s=>{let h=0;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;h^=h>>>15;h=Math.imul(h,0x85ebca6b)>>>0;return((h^h>>>13)>>>0)/4294967296};
async function load(cx,cz){const k=cx+'_'+cz;if(B.has(k))return B.get(k);const p=(async()=>{
 const r=await fetch(`${base}data/b_${k}.bin`);if(!r.ok)return null;
 const b=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),A={};for(const r of h.r)if(r[0]===15&&!(r[3]&1))r[4]=smooth(r[4]);
 for(const[nm,t,o,l]of h.arr)A[nm]=new self[t+'Array'](b,4+n+o,l);
 const H=new Float32Array(N*N);for(let j=0;j<N;j++){let v=0;for(let i=0;i<N;i++){const q=j*N+i;v=i?v+A.terrain[q]:j?H[q-N]+A.terrain[q]:A.terrain[q];H[q]=v}}
 for(let i=0;i<H.length;i++)H[i]=H[i]*.02+h.tmin;
 // levelled places
 for(const[x,z,r0,r1,y,only]of LEVELS){const lx=x-cx*K,lz=z-cz*K;if(lx<-r1||lz<-r1||lx>K+r1||lz>K+r1)continue;const st=K/(N-1),i0=Math.max(0,Math.ceil((lx-r1)/st)),i1=Math.min(N-1,Math.floor((lx+r1)/st)),j0=Math.max(0,Math.ceil((lz-r1)/st)),j1=Math.min(N-1,Math.floor((lz+r1)/st));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=Math.hypot(i*st-lx,j*st-lz);if(d>r1)continue;const q=j*N+i,T=y,v=H[q];if(only==='cut'&&v<T||only==='fill'&&v>T)continue;let w=d<=r0?1:1-(d-r0)/(r1-r0);w=w*w*(3-2*w);H[q]=v+(T-v)*w}}
 h.H=H;h.bv=A.bv;h.bi=A.bi;h.p=A.p;h.s=A.s;const LV=LEVELS.filter(l=>l[0]>cx*K-80&&l[0]<cx*K+K+80&&l[1]>cz*K-80&&l[1]<cz*K+K+80);grade(H,N,GS,h.r,h.a,(x,z)=>LV.some(l=>Math.hypot(x+cx*K-l[0],z+cz*K-l[1])<l[3]+2));seat(h);return h})();B.set(k,p);return p}
const hs=(H,x,z)=>{x=Math.max(0,Math.min(N-1.001,x/GS));z=Math.max(0,Math.min(N-1.001,z/GS));const i=x|0,j=z|0,f=x-i,g=z-j,q=j*N+i;return(H[q]*(1-f)+H[q+1]*f)*(1-g)+(H[q+N]*(1-f)+H[q+N+1]*f)*g};
// Houses on a slope: the high ground hidden inside a house must not spill out through the wall on its low side (the grid is only 2.5 m fine).
// Grid points just inside such a wall, or right at it, come down to the ground in front of it, never below the foot of the house.
function seat(h){const H=h.H,O=H.slice(),v=h.bv,ix=h.bi,IN=3.3,OUT=2.9;let c=0;
 for(const b of h.b){const[vs,ts,nw]=b;let foot=1e9;const W=[];
  for(let t=0;t<nw;t++){const p=[0,1,2].map(q=>{const o=(vs+ix[(ts+t)*3+q])*3;return[v[o]/50-100,v[o+1]/50+h.by,v[o+2]/50-100]});let m=null,L=1;for(let q=0;q<3;q++){const A=p[q],E=p[(q+1)%3],l=Math.hypot(E[0]-A[0],E[2]-A[2]);if(l>L){L=l;m=[A,E]}foot=Math.min(foot,A[1])}if(!m)continue;
   const[a,e,d]=p;let nx=(e[1]-a[1])*(d[2]-a[2])-(e[2]-a[2])*(d[1]-a[1]),nz=(e[0]-a[0])*(d[1]-a[1])-(e[1]-a[1])*(d[0]-a[0]);const n=Math.hypot(nx,nz);if(n<1e-3)continue;nx/=n;nz/=n;const X=(m[0][0]+m[1][0])/2,Z=(m[0][2]+m[1][2])/2;if(X<0||Z<0||X>K||Z>K||Math.min(a[1],e[1],d[1])>hs(O,X,Z)+.5)continue;W.push(m[0][0],m[0][2],m[1][0],m[1][2],nx,nz)}
  for(let i=0;i<W.length;i+=6){const x0=W[i],z0=W[i+1],dx=W[i+2]-x0,dz=W[i+3]-z0,l=Math.hypot(dx,dz),nx=W[i+4],nz=W[i+5];const a0=Math.max(1,Math.floor((Math.min(x0,x0+dx)-IN)/GS)),a1=Math.min(N-2,Math.ceil((Math.max(x0,x0+dx)+IN)/GS)),b0=Math.max(1,Math.floor((Math.min(z0,z0+dz)-IN)/GS)),b1=Math.min(N-2,Math.ceil((Math.max(z0,z0+dz)+IN)/GS));
   for(let j=b0;j<=b1;j++)for(let k=a0;k<=a1;k++){const x=k*GS-x0,z=j*GS-z0,u=(x*dx+z*dz)/l,w=x*nx+z*nz;if(w>OUT||w<-IN||u<-.4||u>l+.4)continue;const q=j*N+k;if(H[q]<=foot+.25||O[q]-foot-.25<=.12)continue;const at=d=>hs(O,x0+dx*u/l+nx*d,z0+dz*u/l+nz*d),f1=at(4.2),f2=at(6),flat=Math.abs(f1-f2)<.45;if(w>.7&&!flat)continue;
    // in front of the wall lies a street: its height reaches up to the wall
    const g=Math.max(foot+.25,(flat?f1:at(3.4))+.05),e=w>.7?.12:.6;if(O[q]-g>e&&H[q]>g){H[q]=g;c++}}}}
 return c}
function terrain(h,ox,oz){const n=101,s=n+2,P=new Float32Array(s*s*3),Nn=new Int8Array(s*s*4),I=[];
 for(let j=0;j<s;j++)for(let i=0;i<s;i++){const a=Math.max(0,Math.min(n-1,i-1)),b=Math.max(0,Math.min(n-1,j-1)),x=ox+a*GS,z=oz+b*GS,q=(j*s+i)*3,sk=a!==i-1||b!==j-1;P[q]=x;P[q+2]=z;P[q+1]=hs(h.H,x,z)-(sk?6:0);
  const e=2.5,nx=hs(h.H,x-e,z)-hs(h.H,x+e,z),nz=hs(h.H,x,z-e)-hs(h.H,x,z+e),l=Math.hypot(nx,5,nz),m=(j*s+i)*4;Nn[m]=nx/l*127;Nn[m+1]=5/l*127;Nn[m+2]=nz/l*127}
 for(let j=0;j<s-1;j++)for(let i=0;i<s-1;i++){const a=j*s+i;I.push(a,a+s,a+1,a+1,a+s,a+s+1)}
 return{pos:P,nor:Nn,idx:new Uint16Array(I)}}
// wall colours by building kind (0 homes,1 old town,2 office,3 industry,4 house,5 church,6 shed,7 public,8 open roof,9 tower/tank,10 glasshouse)
const PAL={0:[0xe9e1cf,0xdfd3b8,0xe8dcc4,0xd9d6cc,0xe6d9c9,0xcfc9bb,0xe3c9a8,0xd8cdbf,0xc9ccc4,0xeee9dd,0xd6b99a,0xc4b8a6],1:[0xeadfc8,0xe2c99a,0xdcb98a,0xe9d9c0,0xcfd3c4,0xd9b7a0,0xf0e9da,0xc9c2b0,0xb9c3b8,0xe4d2a4,0xc98f73,0xdfe0d8],2:[0x9aa3a8,0xb9bcb8,0x8a9298,0xc7c5bd,0x7e8a90,0xd2cfc6,0xa59f94],3:[0xb5aea2,0xa35f48,0x9a958c,0xc2bfb6,0x8f6a56,0xaab0b2],4:[0xefeae0,0xe8dcc4,0xe3cfa6,0xf2efe8,0xd8c4a8,0x9b7a58,0xdedbd2],5:[0xd8d2c2,0xcbbfa6,0xe6e0d2,0xb9ad98],6:[0xb8b2a6,0x8d7a64,0xcac6bc,0x7d6a55],7:[0xdcd8cd,0xcbc3b0,0xe4d8bb,0xb5b3ab,0xc9a98a],8:[0xaaa9a4],9:[0xb0aca4],10:[0xd5e2e0]};
// roof colours seen on aerial pictures where the register's kind of house misleads
const ROOF={E9A9E10A:0x4b4c50}; // Bahnhof Enge: slate
const KIND={'88CA6D29':10}; // Voliere Seebach: an aviary, light cages instead of garage doors
const RP=[0x9c5a42,0x8d4d3a,0xa8644a,0x7c4a3c,0x94604c,0x6e5147],RF=[0x8b8a85,0x9d9b93,0x787a78,0xa7a398,0x7d8a6a,0x6f7f5e];
/** Undersides and posts of an open roof: tri = its triangles, ends with [a,c,d,nx,ny,nz,null,kind] pushed on; kind 1 underside, 2 post */
function canopy(h,tri,id,g,ev){const wall=tri.filter(t=>t[6]),lim=wall.map(w=>[Math.min(w[0][1],w[1][1],w[2][1]),Math.max(w[0][1],w[1][1],w[2][1]),Math.min(w[0][2],w[1][2],w[2][2]),Math.max(w[0][2],w[1][2],w[2][2]),Math.max(w[0][0],w[1][0],w[2][0])]),roof=tri.filter(t=>!t[6]&&t[4]>.5),bare=[];
 for(const[a,c,d]of roof){// only walls that this triangle could meet
  const Y=Math.min(a[1],c[1],d[1],ev>g+2?ev-.3:1e9)-.5,za=Math.min(a[2],c[2],d[2]),zb=Math.max(a[2],c[2],d[2])+.02,xa=Math.min(a[0],c[0],d[0]),wl=wall.filter((_,i)=>{const l=lim[i];return l[0]<=Y&&l[1]>=Y&&l[2]<=zb&&l[3]>=za&&l[4]>=xa});
  let n=0;for(const[p,q]of[[1/3,1/3],[.15,.15],[.7,.15],[.15,.7]]){const x=a[0]+(c[0]-a[0])*p+(d[0]-a[0])*q,z=a[2]+(c[2]-a[2])*p+(d[2]-a[2])*q+.0137,y=Y;let k=0;
   for(const w of wl){let x0,z0,m=0;for(let i=0;i<3;i++){const s=w[i],e=w[(i+1)%3];if((s[1]>y)!==(e[1]>y)){const t=(y-s[1])/(e[1]-s[1]),X=s[0]+(e[0]-s[0])*t,Z=s[2]+(e[2]-s[2])*t;if(!m++){x0=X;z0=Z}else if((z0>z)!==(Z>z)&&x0+(X-x0)*(z-z0)/(Z-z0)>x)k++}}}if(!(k&1))n++}if(n>1)bare.push([a,c,d])}
 const dn=p=>[p[0],p[1]-.22,p[2]];for(const[a,c,d]of bare)tri.push([dn(a),dn(d),dn(c),0,-1,0,null,1]);
 if(!POSTS.has(id)||!bare.length)return;let L=0,ux=1,uz=0;for(const t of bare)for(let i=0;i<3;i++){const p=t[i],q=t[(i+1)%3],l=Math.hypot(q[0]-p[0],q[2]-p[2]);if(l>L){L=l;ux=(q[0]-p[0])/l;uz=(q[2]-p[2])/l}}
 let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const t of bare)for(const p of t){const u=p[0]*ux+p[2]*uz,w=p[2]*ux-p[0]*uz;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,w);v1=Math.max(v1,w)}
 const line=(a,b)=>{const l=b-a-.9;if(l<1.6)return[(a+b)/2];const n=Math.max(1,Math.round(l/5.5));return Array.from({length:n+1},(_,i)=>a+.45+l*i/n)};let n=0;
 const over=(x,z)=>{for(const[a,c,d]of bare){const D=(c[0]-a[0])*(d[2]-a[2])-(d[0]-a[0])*(c[2]-a[2]);if(Math.abs(D)<1e-6)continue;const s=((x-a[0])*(d[2]-a[2])-(d[0]-a[0])*(z-a[2]))/D,t=((c[0]-a[0])*(z-a[2])-(x-a[0])*(c[2]-a[2]))/D;if(s>=0&&t>=0&&s+t<=1)return a[1]+(c[1]-a[1])*s+(d[1]-a[1])*t}return null};
 // no post on a road, a cycle way or a track
 const x0=Math.min(...bare.flat().map(p=>p[0]))-4,x1=Math.max(...bare.flat().map(p=>p[0]))+4,z0=Math.min(...bare.flat().map(p=>p[2]))-4,z1=Math.max(...bare.flat().map(p=>p[2]))+4,way=[];
 for(const r of h.r){const p=r[4];if(r[0]<1||r[0]>17||r[3]&1)continue;const w=(r[0]===15?2.6:r[0]===16||r[0]===17?3.2:r[0]>8?Math.min(r[1],1.6):r[1])/2+.35;for(let i=0;i+3<p.length;i+=2)if(Math.max(p[i],p[i+2])>x0&&Math.min(p[i],p[i+2])<x1&&Math.max(p[i+1],p[i+3])>z0&&Math.min(p[i+1],p[i+3])<z1)way.push([p[i],p[i+1],p[i+2]-p[i],p[i+3]-p[i+1],w])}
 for(const u of line(u0,u1))for(const w of line(v0,v1)){const x=u*ux-w*uz,z=u*uz+w*ux,y=over(x,z);if(y===null||n>150||x<0||z<0||x>=K||z>=K)continue;if(way.some(s=>{const t=Math.max(0,Math.min(1,((x-s[0])*s[2]+(z-s[1])*s[3])/(s[2]*s[2]+s[3]*s[3]||1)));return Math.hypot(s[0]+s[2]*t-x,s[1]+s[3]*t-z)<s[4]}))continue;
  const lo=hs(h.H,x,z)-.2,hi=y-.2;if(hi-lo<2||hi-lo>9.5)continue;n++;const e=hi-lo>5?.14:.08,c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(a*ux-b*uz)*e,z+(a*uz+b*ux)*e]);
  for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],nx=(a[0]+b[0])/2-x,nz=(a[1]+b[1])/2-z,l=Math.hypot(nx,nz),A=[a[0],lo,a[1]],B=[b[0],lo,b[1]],C=[b[0],hi,b[1]],D=[a[0],hi,a[1]];tri.push([A,C,B,nx/l,0,nz/l,null,2],[A,D,C,nx/l,0,nz/l,null,2])}}}
// Flat roofs that reach out past the walls are one thin sheet in the survey: their free edges get a fascia, so they look built
function rim(tri){const R=tri.filter(t=>!t[6]&&!t[7]&&t[4]>.985);if(!R.length||R.length>300)return;const E=new Map(),k=p=>Math.round(p[0]*10)+','+Math.round(p[1]*10)+','+Math.round(p[2]*10);
 for(const t of tri){if(t[6]||t[7])continue;for(let i=0;i<3;i++){const a=t[i],c=t[(i+1)%3],A=k(a),C=k(c),q=A<C?A+C:C+A,e=E.get(q);if(e)e.n++;else E.set(q,{n:1,a,c,d:t[(i+2)%3],f:t[4]>.985})}}
 const F=[...new Set(tri.map(t=>t[6]).filter(Boolean))];
 for(const{n,a,c,d,f}of E.values()){if(n>1||!f)continue;let nx=c[2]-a[2],nz=a[0]-c[0];const l=Math.hypot(nx,nz);if(l<.6)continue;nx/=l;nz/=l;if(nx*(d[0]-a[0])+nz*(d[2]-a[2])>0){nx=-nx;nz=-nz}
  const x=(a[0]+c[0])/2,z=(a[2]+c[2])/2;let m=9;for(const g of F){const u=x*g.az-z*g.ax;if(u>g.u0-.3&&u<g.u1+.3)m=Math.min(m,Math.abs(x*g.ax+z*g.az-g.k))}if(m<.35)continue;
  const A=[a[0],a[1]-.24,a[2]],C=[c[0],c[1]-.24,c[2]];const w=(a[2]-c[2])*nx+(c[0]-a[0])*nz<0;tri.push(...(w?[[a,C,c,nx,0,nz,null,1],[a,A,C,nx,0,nz,null,1]]:[[a,c,C,nx,0,nz,null,1],[a,C,A,nx,0,nz,null,1]]))}}
function buildings(h,ox,oz,hide){const Q=[],P=[],Nn=[],U=[],W=[],C=[],S=[],info=[];const v=h.bv,ix=h.bi;
 for(const b of h.b){const[vs,ts,nw,nr,cx,cz,y0,y1,ev,g,cl0,lv,fc,rc,id]=b,cl=KIND[id]??cl0;if(cx<ox||cx>=ox+T||cz<oz||cz>=oz+T)continue;
  const wx=cx+h.cx*K,wz=cz+h.cz*K;const hid=hide.some(q=>q.id?id.startsWith(q.id):q.x!=null&&Math.hypot(q.x-wx,q.z-wz)<q.r);
  const s=rnd(id+cl),s2=rnd(id+'r'),pal=PAL[cl]||PAL[0],wc=fc||pal[s*pal.length|0],pt=q=>{const o=(vs+ix[q])*3;return[v[o]/50-100,v[o+1]/50+h.by,v[o+2]/50-100]};
  const faces=new Map(),tri=[];const e0=ts*3;
  // big wall triangles first: they set the planes, small ones join the plane that fits all their corners best (else windows are cut diagonally)
  const area=[],ord=[];for(let t=0;t<nw+nr;t++){ord.push(t);const a=pt(e0+t*3),c=pt(e0+t*3+1),d=pt(e0+t*3+2),x=c[0]-a[0],y=c[1]-a[1],z=c[2]-a[2],X=d[0]-a[0],Y=d[1]-a[1],Z=d[2]-a[2];area.push(t<nw?Math.hypot(y*Z-z*Y,z*X-x*Z,x*Y-y*X):-t)}ord.sort((p,q)=>area[q]-area[p]);
  for(const t of ord){const a=pt(e0+t*3),c=pt(e0+t*3+1),d=pt(e0+t*3+2);let nx=(c[1]-a[1])*(d[2]-a[2])-(c[2]-a[2])*(d[1]-a[1]),ny=(c[2]-a[2])*(d[0]-a[0])-(c[0]-a[0])*(d[2]-a[2]),nz=(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0]);const l=Math.hypot(nx,ny,nz);if(l<1e-4)continue;nx/=l;ny/=l;nz/=l;
   let f=null;if(t<nw||Math.abs(ny)<.08){const q=Math.hypot(nx,nz)||1,ax=nx/q,az=nz/q,k0=ax*a[0]+az*a[2];let fd=.35;for(const g of faces.values())if(g.ax*ax+g.az*az>.996){const e=Math.max(Math.abs(g.ax*a[0]+g.az*a[2]-g.k),Math.abs(g.ax*c[0]+g.az*c[2]-g.k),Math.abs(g.ax*d[0]+g.az*d[2]-g.k));if(e<fd){fd=e;f=g}}if(!f)faces.set(faces.size,f={ax,az,k:k0,u0:1e9,u1:-1e9,lo:1e9});for(const p of[a,c,d]){const u=p[0]*f.az-p[2]*f.ax;f.u0=Math.min(f.u0,u);f.u1=Math.max(f.u1,u);f.lo=Math.min(f.lo,p[1]);(f.pts??=[]).push(u,p[1])}}
   tri.push([a,c,d,nx,ny,nz,f])}
  if(!hid&&(POSTS.has(id)||UNDER.has(id)))canopy(h,tri,id,g,ev);
  if(!hid)rim(tri);
  // height of each wall: the lower of its two upper corners (eaves for a gable)
  for(const f of faces.values()){const top=U=>{let m=-1e9;for(let i=0;i<f.pts.length;i+=2)if(Math.abs(f.pts[i]-U)<.4)m=Math.max(m,f.pts[i+1]);return m};f.top=Math.min(top(f.u0),top(f.u1));
   // a side whose street lies a storey or more below the house's own ground gets that storey: doors stand on the street
   f.g=g;if(f.u1-f.u0>3&&cl!==5){let q=0,n=0;for(const t of[.2,.5,.8]){const u=f.u0+(f.u1-f.u0)*t,x=(f.k+3.4)*f.ax+u*f.az,z=(f.k+3.4)*f.az-u*f.ax;if(x>1&&z>1&&x<K-1&&z<K-1){q+=hs(h.H,x,z);n++}}if(n){const d=g-q/n;if(d>1.5&&d<14)f.g=g-d}}
   // height of the street at both ends of the wall, from the storey line: doors, plinths and shop fronts follow it (facade.glsl)
   f.s=[0,0];if(f.u1-f.u0>1.7&&f.lo<g+3)f.s=[f.u0+.4,f.u1-.4].map(u=>Math.round(Math.max(-1,Math.min(1,(hs(h.H,(f.k+1.4)*f.ax+u*f.az,(f.k+1.4)*f.az-u*f.ax)-f.g)/8))*127))}
  for(const[a,c,d,nx,ny,nz,f,kd]of tri){if(f&&!f.p){f.p=a}
   if(hid)continue;const roof=!f,col=kd?(kd===1?0xb9b6ae:0x8f9497):roof?(ROOF[id]||rc||(Math.abs(ny)<.985&&cl!==2&&cl!==3||cl===5?RP[s2*RP.length|0]:RF[s2*RF.length|0])):wc;
   for(const p of[a,c,d]){P.push(p[0],p[1],p[2]);Nn.push(nx*127,ny*127,nz*127,0);
    if(roof){const q=Math.hypot(nx,nz);if(q<.05)U.push(p[0],p[2]);else U.push((p[0]*nz-p[2]*nx)/q,p[1]/q);W.push(-1,Math.abs(ny),s2,cl);Q.push(0,0,0,0)}
    else{U.push(p[0]*f.az-p[2]*f.ax-f.u0,p[1]-f.g);W.push(f.u1-f.u0,Math.max(2.2,f.top-f.g),Math.round(s*4095)/4095,cl);Q.push(f.s[0],f.s[1],0,0)}
    C.push(col>>16&255,col>>8&255,col&255,255)}}
  for(const f of faces.values())if(f.p&&f.lo<g+3&&f.u1-f.u0>.25&&cl!==8){const k=f.ax*f.p[0]+f.az*f.p[2];info.push(k*f.ax+f.u0*f.az,k*f.az-f.u0*f.ax,k*f.ax+f.u1*f.az,k*f.az-f.u1*f.ax)}}
 return{pos:new Float32Array(P),nor:new Int8Array(Nn),uv:new Float32Array(U),wall:new Float32Array(W),slope:new Int8Array(Q),col:new Uint8Array(C),solid:new Float32Array(info)}}
// Kerbs that run across the carriageway of another street or a tram track (lanes that overlap in the map) are cut out. Once a block.
function cutKerbs(h){if(h.kc)return;h.kc=true;const G=new Map(),C=20;
 for(const r of h.r){const c=r[0],w=c===15?Math.max(1.95,r[1]/2-.9):r[1]/2-.7;if(!(c>=2&&c<=7||c===15)||r[3]&1||r[7]||w<.3)continue;const p=r[4];for(let i=0;i+3<p.length;i+=2){const s=[p[i],p[i+1],p[i+2]-p[i],p[i+3]-p[i+1],w];for(let a=Math.floor((Math.min(p[i],p[i+2])-w)/C);a<=(Math.max(p[i],p[i+2])+w)/C;a++)for(let b=Math.floor((Math.min(p[i+1],p[i+3])-w)/C);b<=(Math.max(p[i+1],p[i+3])+w)/C;b++){const k=a*9973+b;(G.get(k)||G.set(k,[]).get(k)).push(s)}}}
 const on=(x,z)=>{const L=G.get(Math.floor(x/C)*9973+Math.floor(z/C));if(L)for(const s of L){const t=Math.max(0,Math.min(1,((x-s[0])*s[2]+(z-s[1])*s[3])/(s[2]*s[2]+s[3]*s[3]||1)));if(Math.hypot(s[0]+s[2]*t-x,s[1]+s[3]*t-z)<s[4])return true}return false};
 const O=[];for(const k of h.k){let cur=[];let cut=false;const end=()=>{let l=0;for(let i=0;i+3<cur.length;i+=2)l+=Math.hypot(cur[i+2]-cur[i],cur[i+3]-cur[i+1]);if(l>(cut?45:0))O.push(cur);cur=[]};for(let i=0;i+3<k.length;i+=2){const x=k[i],z=k[i+1],dx=k[i+2]-x,dz=k[i+3]-z,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/12)),B=[];let any=false;for(let q=0;q<n;q++){const t=(q+.5)/n;any=(B[q]=on((x+dx*t)/10,(z+dz*t)/10))||any}
   if(!any){if(!cur.length)cur.push(x,z);cur.push(x+dx,z+dz);continue}for(let q=0;q<n;q++){if(B[q]){cut=true;end();continue}if(!cur.length)cur.push(x+dx*q/n,z+dz*q/n);cur.push(x+dx*(q+1)/n,z+dz*(q+1)/n)}}end()}
 h.k=O}
function kerbs(h,ox,oz){cutKerbs(h);const P=[],I=[];for(const k of h.k){const n=k.length/2;let run=null;
  for(let i=0;i<n;i++){const x=k[i*2]/10,z=k[i*2+1]/10,ins=x>=ox&&x<ox+T&&z>=oz&&z<oz+T;const a=Math.max(0,i-1),b=Math.min(n-1,i+1);let dx=k[b*2]-k[a*2],dz=k[b*2+1]-k[a*2+1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const y=hs(h.H,x,z),w=.09,q=P.length/3;
   P.push(x-dz*w,y-.05,z+dx*w,x-dz*w,y+.1,z+dx*w,x+dz*w,y+.1,z-dx*w,x+dz*w,y-.05,z-dx*w);
   if(run!==null&&(ins||run))for(let e=0;e<3;e++)I.push(q-4+e,q+e,q-3+e,q-3+e,q+e,q+1+e);run=ins}}
 return{pos:new Float32Array(P),idx:new Uint32Array(I)}}
// Bridge decks whose ends stand on the slope of a cutting: lift them to the street and reach out to it. Runs once a block.
// Footbridges that a landmark builds itself, with their stairs: [x,z,radius] around both ends; the flat deck of the map is left out.
const BUILT=[[-419,-860,14],[-481,-713,14]]; // Negrellisteg (landmarks/europaallee.js)
function liftBridges(h){if(h.lifted)return;h.lifted=true;for(const r of h.r)if(r[3]&1&&r[0]<=15)r[5]=r[5].map((y,i)=>deckY(r[4][i*2]+h.cx*K,r[4][i*2+1]+h.cz*K)??y); // Hardbrücke: surveyed heights
 h.r=h.r.filter(r=>{if(!(r[3]&1)||r[0]<9||r[0]>14)return true;const p=r[4],near=(i)=>BUILT.some(b=>Math.hypot(p[i]+h.cx*K-b[0],p[i+1]+h.cz*K-b[1])<b[2]);return!(near(0)&&near(p.length-2))});for(const r of h.r)if(r[3]&1&&r[0]<15){let n=0;for(let i=0;i<r[4].length;i+=2)n+=onSquare(r[4][i]+h.cx*K,r[4][i+1]+h.cz*K);if(n*2>r[4].length*.7)r[3]&=~1}const B=h.r.filter(r=>(r[3]&1)&&r[0]!==16&&r[0]!==17&&r[4].length>3),N=new Map(),key=(p,i)=>Math.round(p[i*2])+','+Math.round(p[i*2+1]);
 // a track or lane that ends on another deck takes the height of that deck
 const onDeck=(x,z,self)=>{let b=-1e9,bd=1.5;for(const r of B){if(r===self)continue;const p=r[4];for(let i=0;i+3<p.length;i+=2){const dx=p[i+2]-p[i],dz=p[i+3]-p[i+1],s=Math.max(0,Math.min(1,((x-p[i])*dx+(z-p[i+1])*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(p[i]+dx*s-x,p[i+1]+dz*s-z);if(d<bd){bd=d;b=r[5][i/2]+(r[5][i/2+1]-r[5][i/2])*s}}}return b};
 const nd=k=>{let v=N.get(k);if(!v)N.set(k,v={e:[]});return v};B.forEach(r=>{const p=r[4],n=p.length/2;let l=0;for(let i=1;i<n;i++)l+=Math.hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]);const a=nd(key(p,0)),b=nd(key(p,n-1));a.e.push([b,l,r,0]);b.e.push([a,l,r,1])});
 for(const v of N.values()){const[,,r,s]=v.e[0],p=r[4],n=p.length/2,i=s?n-1:0,j=s?n-2:1,x=p[i*2],z=p[i*2+1];v.y=r[5][i];if(v.e.length>1)continue;v.end=true;{const y=onDeck(x,z,r);if(y>v.y+.8){v.y=y;v.up=true;continue}}let dx=x-p[j*2],dz=z-p[j*2+1];const l=Math.hypot(dx,dz)||1;let m=v.y,at=0;for(let d=2;d<=14;d+=2){const X=x+dx/l*d,Z=z+dz/l*d;if(X<0||Z<0||X>K||Z>K)break;const q=hs(h.H,X,Z);if(q>m+.15){m=q;at=d}}if((m-v.y>.8||m-v.y>.4&&at<=8)&&m-v.y<9){v.up=true;v.y=m;v.out=[x+dx/l*at,z+dz/l*at]}
  // an end that hangs over a dip: a short piece on to the nearest ground of its height, if a plain way (no stairs) goes on there
  else if(r[0]<13&&v.y-hs(h.H,x,z)>.6){let ok=false,st=false;for(const w of h.r){if(w[3]&1)continue;const p=w[4],m=p.length-2;if(Math.hypot(p[0]-x,p[1]-z)<1.5||Math.hypot(p[m]-x,p[m+1]-z)<1.5)w[0]===13?st=true:ok=true}if(ok&&!st)find:for(let d=1.5;d<=8;d+=1)for(const t of[0,.4,-.4,.8,-.8]){const c=Math.cos(t),s=Math.sin(t),X=x+(dx*c-dz*s)/l*d,Z=z+(dx*s+dz*c)/l*d;if(X>0&&Z>0&&X<K&&Z<K&&Math.abs(hs(h.H,X,Z)-v.y)<.3){v.on=[X,Z,hs(h.H,X,Z)];break find}}}}
 for(let t=0;t<40;t++)for(const v of N.values())if(!v.end){let s=0,w=0;for(const[o,l]of v.e){const q=1/Math.max(1,l);s+=o.y*q;w+=q}v.y=s/w}
 const seen=new Set();const reach=v=>{const st=[v];while(st.length){const q=st.pop();if(seen.has(q))continue;seen.add(q);for(const[o]of q.e)st.push(o)}};for(const v of N.values())if(v.up)reach(v);
 for(const r of B){let p=r[4],y=r[5],n=p.length/2;const a=N.get(key(p,0)),b=N.get(key(p,n-1));const tip=()=>{if(a.on){r[4]=[a.on[0],a.on[1],...r[4]];r[5]=[a.on[2],...r[5]]}if(b.on){r[4]=[...r[4],b.on[0],b.on[1]];r[5]=[...r[5],b.on[2]]}};if(!seen.has(a)){tip();continue}const D=[0];for(let i=1;i<n;i++)D.push(D[i-1]+Math.hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]));r[5]=y=y.map((v,i)=>Math.max(v,a.y+(b.y-a.y)*D[i]/(D[n-1]||1)));
  if(a.out){r[4]=p=[...a.out,...p];r[5]=y=[a.y,...y]}if(b.out){r[4]=[...p,...b.out];r[5]=[...y,b.y]}tip()}}
// The low bridges over the Limmat arch up to 2.6 m, so that the boats pass under them (landmarks/altstadt-bridges-data.js holds the same heights).
const arch=(p,y,A,B)=>{const n=y.length,D=[0];for(let i=1;i<n;i++)D.push(D[i-1]+Math.hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]));const L=D[n-1];return y.map((v,i)=>Math.max(v,Math.min(2.6,A?y[0]+.12*D[i]:9,B?y[n-1]+.12*(L-D[i]):9)))};
function archBridges(h){if(h.arched)return;h.arched=true;for(const r of h.r){if(!(r[3]&1)||r[0]>14||r[4].length<4)continue;const p=r[4],n=p.length/2,wx=p[0]+h.cx*K,wz=p[1]+h.cz*K;if(wx<250||wx>470||wz<-660||wz>640||Math.max(...r[5])>2.9)continue;const q=[[p[0],p[1]]];for(let i=1;i<n;i++){const l=Math.hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]),m=Math.max(1,Math.ceil(l/4));for(let e=1;e<=m;e++)q.push([p[i*2-2]+(p[i*2]-p[i*2-2])*e/m,p[i*2-1]+(p[i*2+1]-p[i*2-1])*e/m,i-1,e/m])}
  if(!q.some(c=>hs(h.H,c[0],c[1])<0))continue;const y=q.map(c=>c.length<3?r[5][0]:r[5][c[2]]+(r[5][c[2]+1]-r[5][c[2]])*c[3]),dry=c=>hs(h.H,c[0],c[1])>.5;r[4]=q.flatMap(c=>[c[0],c[1]]);r[5]=arch(r[4],y,dry(q[0]),dry(q.at(-1)))}}
// Footways out over the lake (landing stages) become wooden decks 1.2 m above the water; the part on land stays as it is.
const STAGE=1.2;
function stages(h){if(h.staged)return;h.staged=true;const out=[];for(const r of h.r){const p=r[4];if(r[0]<9||r[0]>13||r[3]&5){out.push(r);continue}
  const q=[];for(let i=0;i<p.length;i+=2){if(i){const l=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]),m=Math.max(1,Math.ceil(l/3));for(let e=1;e<m;e++)q.push([p[i-2]+(p[i]-p[i-2])*e/m,p[i-1]+(p[i+1]-p[i-1])*e/m])}q.push([p[i],p[i+1]])}
  const g=q.map(c=>hs(h.H,c[0],c[1])),wet=g.map((v,i)=>Math.abs(v+.27)<.12&&q[i][1]+h.cz*K>740);let n=0,a=-1,A=0,B=0;for(let i=0;i<=q.length;i++){if(i<q.length&&wet[i]){if(a<0)a=i}else if(a>=0){if(i-a>n){n=i-a;A=a;B=i-1}a=-1}}
  if(n<6||A>0&&B<q.length-1){out.push(r);continue}
  // the deck starts a few metres inland, on the quay, and slopes down to its height over the water
  const a0=A>0?Math.max(0,A-3):0,b0=B<q.length-1?Math.min(q.length-1,B+3):B,w=q.slice(a0,b0+1),y=w.map((c,i)=>wet[a0+i]?STAGE:Math.max(STAGE,g[a0+i]+.02));
  if(A===0||A===1){const [u,v]=[w[0],w[1]],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,c=[u[0]-(v[0]-u[0])/l*3,u[1]-(v[1]-u[1])/l*3],e=hs(h.H,c[0],c[1]);if(e>.5){w.unshift(c);y.unshift(Math.max(STAGE,e+.02))}}
  const land=A>0?q.slice(0,a0+1):B<q.length-1?q.slice(b0):[];if(land.length>1){const l=r.slice();l[4]=land.flat();out.push(l)}
  const d=r.slice();d[1]=Math.max(3,r[1]);d[3]|=1;d[4]=w.flat();d[5]=y;out.push(d)}h.r=out;
 // paving drawn on the lake bed under them goes
 h.a=h.a.filter(a=>{if(![10,11,17,18,19].includes(a[0]))return true;const p=a[1][0];let n=0,m=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)for(let e=0;e<8;e++){const x=(p[j]+(p[i]-p[j])*e/8)/10,z=(p[j+1]+(p[i+1]-p[j+1])*e/8)/10;m++;if(z+h.cz*K>740&&hs(h.H,x,z)<.1)n++}return n<m*.6})}
function decks(h,ox,oz){const P=[],I=[],U=[],L=[];for(const[c,w,name,fl,p,y,sf,lv]of h.r){if(!(fl&1)||c===17)continue;const n=p.length/2,m=(n>>1)*2;if(p[m]<ox||p[m]>=ox+T||p[m+1]<oz||p[m+1]>=oz+T)continue;
  const lift=c>=15?.03:c>=9&&c<=13?.05:c*.002,car=c<9,rail=c>=15,ww=rail?w:car&&w>5?w+3.6:w+.3,th=rail||c>8?.35:.9;let d=0;const q0=P.length/3;
  for(let i=0;i<n;i++){const x=p[i*2],z=p[i*2+1],a=Math.max(0,i-1),b=Math.min(n-1,i+1);let dx=p[b*2]-p[a*2],dz=p[b*2+1]-p[a*2+1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(i)d+=Math.hypot(x-p[i*2-2],z-p[i*2-1]);const Y=y[i]+lift,e=ww/2;
   for(const[s,t]of[[-1,0],[1,0],[1,0],[1,-th],[1,-th],[-1,-th],[-1,-th],[-1,0]]){P.push(x-dz*e*s,Y+t,z+dx*e*s);U.push(s*e,d,w,t<0?-1:c)}
   if(i){const q=q0+i*8;for(let e=0;e<8;e+=2)I.push(q-8+e,q+e,q-7+e,q-7+e,q+e,q+1+e)}}
  L.push({c,w:ww,p,y:y.map(v=>v+lift),name})}
 return{pos:new Float32Array(P),uv:new Float32Array(U),idx:new Uint32Array(I),list:L}}
onmessage=async({data:d})=>{if(d.base!=null){base=d.base;return}
 const cx=Math.floor(d.i/4),cz=Math.floor(d.j/4);let h;try{h=await load(cx,cz)}catch(e){h=null}if(!h){postMessage({id:d.id,none:true});return}
 const ox=(d.i-cx*4)*T,oz=(d.j-cz*4)*T;
 liftBridges(h);archBridges(h);stages(h);
 if(d.op==='paint'){const[a,m]=paint(h,ox,oz,d.size);postMessage({id:d.id,a,m},[a,m]);return}
 const t=terrain(h,ox,oz),b=buildings(h,ox,oz,d.hide||[]),k=kerbs(h,ox,oz),q=decks(h,ox,oz),pts=[],sh=[];
 for(let i=0;i<h.p.length;i+=5){const x=h.p[i+1]/10,z=h.p[i+2]/10;if(x>=ox&&x<ox+T&&z>=oz&&z<oz+T)pts.push(h.p[i],x,hs(h.H,x,z),z,h.p[i+3]/127*Math.PI,h.p[i+4])}
 for(let i=0;i<h.s.length;i+=4){const x=h.s[i+1]/10,z=h.s[i+2]/10;if(x>=ox&&x<ox+T&&z>=oz&&z<oz+T)sh.push(h.s[i],x,hs(h.H,x,z),z,h.s[i+3]/127*Math.PI)}
 // wooded areas get their own trees
 const wood=[];const cc=new OffscreenCanvas(1,1).getContext('2d');paintPaths(h);let seed=(d.i*7919+d.j*104729)>>>0;const R=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 for(const a of h.ap)if((a.c===2||a.c===3)&&a.x1>ox&&a.x0<ox+T&&a.z1>oz&&a.z0<oz+T){const st=a.c===2?7.5:5;for(let x=ox;x<ox+T;x+=st)for(let z=oz;z<oz+T;z+=st){const px=x+R()*st,pz=z+R()*st,kd=R();if(px>a.x0&&px<a.x1&&pz>a.z0&&pz<a.z1&&cc.isPointInPath(a.p,px,pz,'evenodd')&&!near(h,px,pz))wood.push(a.c,px,hs(h.H,px,pz),pz,kd)}}
 const streets=h.r.filter(r=>{const q=r[4],n=q.length>>1,m=(n>>1)<<1;return q[m]>=ox&&q[m]<ox+T&&q[m+1]>=oz&&q[m+1]<oz+T}).map(r=>({c:r[0],w:r[1],name:r[2],f:r[3],p:r[4],y:r[5]}));
 const names=h.bn.map(([i,n])=>[h.b[i][4],h.b[i][5],n,h.b[i][8]]).filter(q=>q[0]>=ox&&q[0]<ox+T&&q[1]>=oz&&q[1]<oz+T);
 const out={id:d.id,t,b,k,q,pts:new Float32Array(pts),shops:new Float32Array(sh),wood:new Float32Array(wood),streets,names};
 if(d.needH)out.H=h.H.slice();
 postMessage(out,[t.pos.buffer,b.pos.buffer,b.uv.buffer,b.wall.buffer,b.slope.buffer,b.col.buffer,b.nor.buffer])};
function paintPaths(h){if(!h.ap)paint(h,0,0,8);if(!h.seg){h.seg=new Map();for(const r of h.rp)for(let i=0;i+3<r.q.length;i+=2){const l=Math.hypot(r.q[i+2]-r.q[i],r.q[i+3]-r.q[i+1]);for(let d=0;d<=l;d+=2){const x=r.q[i]+(r.q[i+2]-r.q[i])*d/l,z=r.q[i+1]+(r.q[i+3]-r.q[i+1])*d/l;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(r.w>1.5||(!a&&!b))h.seg.set((x/2+a|0)*4096+(z/2+b|0),1)}}}}
const near=(h,x,z)=>h.seg.has((x/2|0)*4096+(z/2|0));
