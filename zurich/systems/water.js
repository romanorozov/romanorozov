// Limmat, Sihl, Schanzengraben and lake: levels the water, cuts the ground along the surveyed quay line, builds the quay walls with railings and ladders.
// The look of the surface is in js/water.glsl. For other modules: ctx.sys.water.wake(x,z,strength) leaves ripples (duck .1, swan .2, pedalo .4, ship 1); call it as often as you like.
// ctx.sys.water.level(x,z) = height of the water next to a quay, or null.
import * as THREE from 'three';
import {onSquare,onBridge,bridgeLevel} from '../js/paint.js';
const T=250,N=401,GS=2.5,K=1000,FAR=14,key=(i,j)=>(i+512)*1024+j+512;
const LAMP=1,V2=THREE.Vector2;
const inside=(p,x,z)=>{let c=false;for(let a=0,b=p.length-3;a<p.length;b=a,a+=3)if((p[a+2]>z)!==(p[b+2]>z)&&x<(p[b]-p[a])*(z-p[a+2])/(p[b+2]-p[a+2])+p[a])c=!c;return c};
const blend=(p,x,z)=>{let s=0,w=0;for(let a=0;a<p.length;a+=3){const q=1/((p[a]-x)**2+(p[a+2]-z)**2+1e-4);s+=q*p[a+1];w+=q}return s/w};
export default{id:'water',order:12,
 async init(ctx){this.ctx=ctx;this.B=new Map();this.T=new Map();this.seen=new WeakSet();this.live=new Set();this.wk=[];this.t=0;
  this.U={uWk:{value:Array.from({length:24},()=>new THREE.Vector4())},uWn:{value:0},uLp:{value:Array.from({length:16},()=>new THREE.Vector4())},uLn:{value:0},uSunD:{value:new THREE.Vector3(0,1,0)},uDayW:{value:1}};
  this.mat=ctx.kit.patch(new THREE.MeshStandardMaterial({roughness:.92,side:THREE.DoubleSide,shadowSide:THREE.BackSide}),{vhead:'attribute vec4 wq;varying vec4 vW;\n',vert:'vW=wq;',head:'varying vec4 vW;\n',color:`{float k=floor(vW.z+.5),h=vW.y,nr=clamp(1.-length(wp-cameraPosition)/90.,0.,1.);vec3 c;
 float a=n3(wp*vec3(.5,.9,.5)),b=n3(wp*5.),g=n3(wp*31.);
 if(k==0.){float row=floor(wp.y/.44),u=vW.x/1.05+h31(vec3(row,2.,7.))*3.+row*.5;vec2 f=vec2(fract(u),fract(wp.y/.44));float id=h31(vec3(floor(u),row,3.));
  c=mix(vec3(.27,.265,.225),vec3(.4,.375,.31),id)*(.78+.3*a+.2*b+.22*(g-.5)*nr);c=mix(c,vec3(.33,.36,.31),step(.86,id)*.7);
  vec2 e=min(f,1.-f)*vec2(1.05,.44);float w=max(fwidth(wp.y),.004);float m=1.-smoothstep(.008,.02+w,min(e.x,e.y));c*=1.-.55*m*nr;
  c*=1.-.35*smoothstep(.5,.85,n3(vec3(vW.x*1.7,wp.y*.18,4.)));}
 else if(k==1.){c=vec3(.43,.42,.385)*(.82+.2*a+.12*b+.2*(g-.5)*nr);float f=fract(vW.x/1.6);c*=1.-.45*nr*(1.-smoothstep(.004,.014,min(f,1.-f)*1.6));}
 else if(k==2.){float s=n3(wp*vec3(1.7,2.3,1.7)),r=n3(wp*vec3(3.9,4.4,3.9)+9.);c=mix(vec3(.12,.12,.095),vec3(.33,.32,.27),s*.6+r*.5)*(.65+.5*b+.2*(g-.5));float jt=min(abs(n3(wp*vec3(1.5,2.,1.5)+4.)-.5),abs(n3(wp*vec3(2.1,2.7,2.1)+17.)-.5));c*=.3+.7*smoothstep(.0,.055,jt);c=mix(c,vec3(.05,.075,.024)*(.45+1.1*g),smoothstep(.5,.62,a*.6+.5*b)*smoothstep(.15,.7,h)*.85);}
 else c=vec3(.018,.026,.023)*(.8+.5*b);
 if(k<3.){float y=h+(b-.5)*.16;c=mix(c,mix(vec3(.03,.045,.018),vec3(.075,.08,.045),a),(1.-smoothstep(.12,.42,y))*.88);c*=1.-.3*(1.-smoothstep(.3,.9,y));}
 diffuseColor.rgb=c;}`,rough:'if(floor(vW.z+.5)==3.)roughnessFactor=.45;else if(vW.y<.3)roughnessFactor=.4;'});
  const b=await new Response((await fetch(new URL('./water-data.bin',import.meta.url))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();this.decode(b);
  const w=ctx.world,old=w.terrain.bind(w),S=this;w.terrain=function(x,z){if(onBridge(x,z))return bridgeLevel(x);const i=Math.floor(x/T),j=Math.floor(z/T),t=S.T.get(key(i,j));if(t){const a=x-i*T,b=z-j*T,c=t.cut.get(Math.min(99,b/GS|0)*100+Math.min(99,a/GS|0));if(c){for(const p of c.l)if(inside(p,a,b))return blend(p,a,b);if(c.w.length)return blend(c.w[0],a,b)}}return old(x,z)};
  w.onTile((e,t)=>{if(e==='add'){this.ground(t);this.live.add(t)}else this.live.delete(t)})},
 decode(buf){const dv=new DataView(buf),P=[];let o=28;for(let i=0;i<7;i++){P.push(o);o+=dv.getUint32(i*4,true)}const a=new Uint8Array(buf),r=n=>{let v=0,m=1,b;do{b=a[P[n]++];v+=(b&127)*m;m*=128}while(b>127);return v&1?-(v+1)/2:v/2};
  for(let n=r(0);n--;){const k=r(0)+'_'+r(0),c=r(0),I=new Uint32Array(c),V=new Float32Array(c);let q=0,l=0;for(let i=0;i<c;i++){q+=r(1);l+=r(2);I[i]=q;V[i]=l/100}this.B.set(k,[I,V])}
  for(let n=r(0);n--;){const i=r(0),j=r(0),t={i,j,cut:new Map(),q:[]};for(const s of['l','w']){let c=0,y=0;for(let m=r(0);m--;){c+=r(3);const p=[];for(let e=r(3);e--;){const x=r(4),z=r(4);y+=r(5);p.push(x/100+c%100*GS,y/100,z/100+(c/100|0)*GS)}let u=t.cut.get(c);u||t.cut.set(c,u={l:[],w:[]});u[s].push(p)}}
   for(let m=r(0);m--;){const p=[],l=[0,0,0,0,0,0];for(let e=r(6)*6,f=0;f<e;f++)p.push((l[f%6]+=r(6))/100);t.q.push(p)}this.T.set(key(i,j),t)}
  // the Rathausbrücke is a paved square on piers: keep its ground, no cut and no quay wall there (landmarks/rathaus.js builds its edge)
  const b=this.B.get('0_0');if(b){const o=[[],[]];b[0].forEach((q,i)=>{if(!onSquare(q%N*GS,(q/N|0)*GS)){o[0].push(q);o[1].push(b[1][i])}});this.B.set('0_0',o)}
  const t=this.T.get(key(1,0));if(t){for(const c of[...t.cut.keys()])if(onSquare(T+(c%100+.5)*GS,((c/100|0)+.5)*GS))t.cut.delete(c);t.q=t.q.flatMap(p=>{const o=[];let r=[];for(let e=0;e<p.length;e+=6)if(onSquare(T+p[e],p[e+1])){if(r.length>6)o.push(r);r=[]}else r.push(...p.slice(e,e+6));if(r.length>6)o.push(r);return o})}},
 /** level the water, cut the ground at the quay line, tell each point its bank and current */
 ground(t){const w=this.ctx.world,cx=Math.floor(t.i/4),cz=Math.floor(t.j/4),bk=cx+'_'+cz,H=w.H.get(bk);this.shade(t.mat);if(!H)return;const D=this.B.get(bk);if(D&&!this.seen.has(H)){this.seen.add(H);const[I,V]=D;for(let i=0;i<I.length;i++)H[I[i]]=V[i];
   // between the lake and the Platzspitz weir the Limmat stands level (the survey has a bump there)
   if(cx===0&&(cz===0||cz===-1))for(let q=0;q<H.length;q++){const x=q%N*GS,z=cz*K+(q/N|0)*GS;if(x>230&&x<480&&z>-800&&z<680&&H[q]>-.36&&H[q]<.45)H[q]=-.31}}
  const W=this.T.get(key(t.i,t.j));if(W&&t.i===1&&t.j===0&&!W.sq){W.sq=true;this.squareEdge(W,H)}
  if(!W&&!D)return;const n=101,s=103,ii=(t.i-cx*4)*100,jj=(t.j-cz*4)*100,ox=ii*GS,oz=jj*GS,h=(i,j)=>H[(jj+j)*N+ii+i],cut=W?.cut,isCut=(i,j)=>!!cut&&i>=0&&j>=0&&i<100&&j<100&&cut.has(j*100+i);
  // bank distance and current on the 2.5 m grid
  const dd=new Float32Array(n*n).fill(1e3),fx=new Float32Array(n*n),fz=new Float32Array(n*n),fw=new Float32Array(n*n);
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const Q=this.T.get(key(t.i+a,t.j+b));if(Q)for(const p of Q.q)for(let e=0;e+6<p.length;e+=6){const x0=p[e]+a*T,z0=p[e+1]+b*T,dx=p[e+6]-p[e],dz=p[e+7]-p[e+1],L=Math.hypot(dx,dz);if(L<.05)continue;
    const lake=t.j*T+z0>680&&p[e+2]>-.37&&p[e+2]<-.23,R=lake?FAR:80,sg=dx*-.55+dz*-.83>0?1:-1,tx=dx/L*sg,tz=dz/L*sg,al=Math.max(.02,Math.abs(dx*-.55+dz*-.83)/L);
    const i0=Math.max(0,Math.ceil((Math.min(x0,x0+dx)-R)/GS)),i1=Math.min(100,Math.floor((Math.max(x0,x0+dx)+R)/GS)),j0=Math.max(0,Math.ceil((Math.min(z0,z0+dz)-R)/GS)),j1=Math.min(100,Math.floor((Math.max(z0,z0+dz)+R)/GS));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*GS-x0,z=j*GS-z0,u=Math.max(0,Math.min(1,(x*dx+z*dz)/L/L)),d=Math.hypot(x-dx*u,z-dz*u),q=j*n+i;if(d<dd[q])dd[q]=d;if(d<R){const g=Math.min(L,12)/(d*d+60)*al*(1-d/R)**2;fw[q]+=g;if(!lake){fx[q]+=tx*g;fz[q]+=tz*g}}}}}
  const cells=cut?[...cut.values()]:[];let ex=0;for(const c of cells)for(const k of['l','w'])for(const p of c[k])ex+=p.length/3;
  // cells whose one corner is nipped by the line: a small piece of land over flat water, instead of a spike of water
  const nips=new Map();if(cut)for(const c0 of cut.keys())for(const d of[-101,-100,-99,-1,1,99,100,101]){const c=c0+d,i=c%100,j=c/100|0;if(c<0||c>9999||Math.abs(i-c0%100)>1||cut.has(c)||nips.has(c))continue;const K=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],y=K.map(k=>h(...k)),lo=Math.min(...y),hi=y.filter(v=>v>lo+.45);if(hi.length!==1||y.filter(v=>v<lo+.12).length!==3)continue;const wy=[c0,...[-101,-100,-99,-1,1,99,100,101].map(e=>c0+e)].map(e=>cut.get(e)?.w[0]?.[1]).find(v=>v!==undefined);if(wy===undefined||lo>wy+.4)continue; // a dry path below a bank is no water
  
   const e=y.findIndex(v=>v>lo+.45),V=K[e],vy=y[e],on=k=>{const x0=V[0]*GS,z0=V[1]*GS,dx=k[0]-V[0],dz=k[1]-V[1];let b=null;for(const m of[-101,-100,-99,-1,1,99,100,101])for(const p of cut.get(c+m)?.l||[])for(let q=0;q<p.length;q+=3){const X=p[q]-x0,Z=p[q+2]-z0,u=X*dx+Z*dz;if(Math.abs(X*dz-Z*dx)<.02&&u>.02&&u<GS-.02)b=[p[q],p[q+1],p[q+2]]}return b||[x0+dx*.4,vy,z0+dz*.4]};
   nips.set(c,{i,j,lo,land:[[V[0]*GS,vy,V[1]*GS],on(K[(e+1)%4]),on(K[(e+3)%4])]})}
  t.nips=[...nips.values()];for(const k of t.nips){const x=k.i*GS,z=k.j*GS,w=[x,k.lo,z,x,k.lo,z+GS,x+GS,k.lo,z+GS,x+GS,k.lo,z];cells.push({l:[k.land.flat()],w:[w]});ex+=7}
  const M=s*s+ex,P=new Float32Array(M*3),Nn=new Int8Array(M*4),Q=new Float32Array(M*3),Bk=new Float32Array(M),I=[];
  const field=(v,i,j,x,z)=>{const q=j*n+i,f=fw[q]+2e-4,m=Math.min(1,Math.hypot(fx[q],fz[q])/f*1.3)/(Math.hypot(fx[q],fz[q])||1);Q[v*3+1]=fx[q]*m;Q[v*3+2]=fz[q]*m;Bk[v]=Math.max(0,1-dd[q]/12)};
  for(let j=0;j<s;j++)for(let i=0;i<s;i++){const a=Math.max(0,Math.min(100,i-1)),b=Math.max(0,Math.min(100,j-1)),v=j*s+i,y=h(a,b);P[v*3]=ox+a*GS;P[v*3+2]=oz+b*GS;P[v*3+1]=y-(a!==i-1||b!==j-1?6:0);
   // slope from the uncut side only, so quay edges don't look rounded
   const g=(di,dj)=>{let sum=0,c=0;for(const e of[-1,1]){const x=ii+a+di*e,z=jj+b+dj*e;if(x<0||z<0||x>=N||z>=N)continue;const l=di?isCut(e<0?a-1:a,b)||isCut(e<0?a-1:a,b-1):isCut(a,e<0?b-1:b)||isCut(a-1,e<0?b-1:b);if(l)continue;sum+=(H[z*N+x]-y)*e/GS;c++}return c?sum/c:0};
   const nx=-g(1,0),nz=-g(0,1),l=Math.hypot(nx,1,nz);Nn[v*4]=nx/l*127;Nn[v*4+1]=127/l;Nn[v*4+2]=nz/l*127;field(v,a,b);
   // a point well above the water beside it is bank, whatever the map paints there: no spikes of water up the slope
   if(y>.25){let lo=y;for(let q=-1;q<2;q++)for(let e=-1;e<2;e++){const x=ii+a+e,z=jj+b+q;if(x>=0&&z>=0&&x<N&&z<N)lo=Math.min(lo,H[z*N+x])}if(y-lo>.8)Q[v*3]=-40}}
  for(let j=0;j<s-1;j++)for(let i=0;i<s-1;i++){if(isCut(i-1,j-1)||i&&j&&i<101&&j<101&&nips.has((j-1)*100+i-1))continue;const a=j*s+i;I.push(a,a+s,a+1,a+1,a+s,a+s+1)}
  let v=s*s;for(const c of cells)for(const k of['l','w'])for(const p of c[k]){const m=p.length/3;let ax=0,ay=0,az=0;for(let e=0,b=p.length-3;e<p.length;b=e,e+=3){ax+=(p[b+1]-p[e+1])*(p[b+2]+p[e+2]);ay+=(p[b+2]-p[e+2])*(p[b]+p[e]);az+=(p[b]-p[e])*(p[b+1]+p[e+1])}const l=k==='w'?0:Math.hypot(ax,ay,az);
    for(let e=0;e<m;e++){const x=p[e*3],z=p[e*3+2],q=v+e;P[q*3]=ox+x;P[q*3+1]=p[e*3+1];P[q*3+2]=oz+z;if(l){const f=ay<0?-127:127;Nn[q*4]=ax/l*f;Nn[q*4+1]=ay/l*f;Nn[q*4+2]=az/l*f}else Nn[q*4+1]=127;const gi=Math.round(x/GS),gj=Math.round(z/GS);field(q,gi,gj);Q[q*3]=k==='w'?1:-1;const off=Math.hypot(gi*GS-x,gj*GS-z);if(off>.03)Bk[q]=1}
    const tri=m===3?[[0,1,2]]:THREE.ShapeUtils.triangulateShape(Array.from({length:m},(_,e)=>new V2(p[e*3],p[e*3+2])),[]);for(const[a,b,c]of tri){const cr=(p[b*3]-p[a*3])*(p[c*3+2]-p[a*3+2])-(p[c*3]-p[a*3])*(p[b*3+2]-p[a*3+2]);cr<0?I.push(v+a,v+b,v+c):I.push(v+a,v+c,v+b)}v+=m}
  const g=new THREE.BufferGeometry(),A=(a,c,m)=>new THREE.BufferAttribute(a,c,m);g.setAttribute('position',A(P,3));g.setAttribute('normal',A(Nn,4,true));g.setAttribute('wq',A(Q,3));g.setAttribute('wb',A(Bk,1));g.setIndex(I);const o=t.terrain.geometry;t.terrain.geometry=g;o.dispose();
  // lamps close to the water, for their reflections
  if(W){t.wl=[];for(let e=0;e<t.pts.length;e+=6)if(t.pts[e]===LAMP){const x=t.pts[e+1],z=t.pts[e+3];if(W.q.some(p=>{for(let k=0;k<p.length;k+=6)if(Math.hypot(p[k]+t.i*T-x,p[k+1]+t.j*T-z)<24)return true;return false}))t.wl.push([x,this.ctx.world.terrain(x,z)+5.5,z])}}},
 shade(m){if(m.userData.water)return;m.userData.water=true;const o=m.onBeforeCompile,U=this.U;m.onBeforeCompile=(s,r)=>{o(s,r);Object.assign(s.uniforms,U);s.vertexShader='attribute vec3 wq;attribute float wb;varying vec4 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=vec4(wq.x,wb,wq.yz);');
   s.fragmentShader='#define WATER_SYS\nvarying vec4 vQ;\n'+s.fragmentShader.replace('gK=texture2D(gMask,q);','gK=texture2D(gMask,q);gQ=vQ;if(vQ.x>.5)gK=vec4(1.,0.,0.,1.);else if(vQ.x<-.5&&gK.r>.02){gK.r=0.;if(abs(vQ.x+1.)>.002)gK.g=1.;}').replace('#include <opaque_fragment>','if(gK.r>.02)waterLight(outgoingLight,normalize((vec4(normal,0.)*viewMatrix).xyz));\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'ground-water';m.needsUpdate=true},
 /** Rathausbrücke: no sloping bank between the square and the river; flat water runs in under the rim built by landmarks/rathaus.js */
 squareEdge(W,H){for(let j=46;j<73;j++)for(let i=29;i<51;i++){const c=j*100+i;if(W.cut.has(c)||j>66&&i<33)continue;const q=j*N+100+i,y=[H[q],H[q+1],H[q+N+1],H[q+N]],lo=Math.min(...y);if(lo>1||Math.max(...y)<1.6||![0,1].some(a=>[0,1].some(b=>onSquare(T+(i+a)*GS,(j+b)*GS))))continue;const x=i*GS,z=j*GS;W.cut.set(c,{l:[],w:[[x,lo,z,x,lo,z+GS,x+GS,lo,z+GS,x+GS,lo,z]]})}},
 /** quay walls of one tile */
 *build(t){t.quay=true;const W=this.T.get(key(t.i,t.j));if(!W?.q.length)return;const w=this.ctx.world,ox=(t.i-Math.floor(t.i/4)*4)*T,oz=(t.j-Math.floor(t.j/4)*4)*T,X=t.i*T,Z=t.j*T,A={p:[],q:[],i:[]},R={p:[],q:[],i:[]};
  const box=(G,a,b,r,k=3)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);if(l<.01)return;const up=Math.abs(d[1])/l>.8;let sx=up?1:-d[2],sz=up?0:d[0];const m=Math.hypot(sx,sz);sx=sx/m*r;sz=sz/m*r;const ux=0,uy=up?0:r,uz=up?r:0,o=G.p.length/3;for(const e of[a,b])for(const[f,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){G.p.push(ox+e[0]+sx*f+ux*g,e[1]+uy*g,oz+e[2]+sz*f+uz*g);G.q.push(0,1,k,0)}for(let e=0;e<4;e++){const f=(e+1)%4;G.i.push(o+e,o+f,o+4+f,o+e,o+4+f,o+4+e)}};
  for(const q of W.q){yield;const n=q.length/6,pt=[];let u=(X*7.3+Z*3.1+q[0])%97;for(let i=0;i<n;i++){const e=i*6;if(i&&Math.hypot(q[e]-q[e-6],q[e+1]-q[e-5])<.05)continue;pt.push({x:q[e],z:q[e+1],w:q[e+2],y:q[e+3]})}if(pt.length<2)continue;
   const seg=[];for(let i=0;i+1<pt.length;i++){const a=pt[i],b=pt[i+1],dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz);seg.push({l,nx:-dz/l,nz:dx/l})}
   const sgn=seg[0].nx*q[4]+seg[0].nz*q[5]<0?-1:1;for(const s of seg){s.nx*=sgn;s.nz*=sgn}
   let town=0;for(const p of pt){const s=w.street(X+p.x,Z+p.z,13,s=>s.c<15);if(s&&p.y-p.w>.55)town++}const urban=town>pt.length*.45;
   pt.forEach((p,i)=>{const a=seg[Math.max(0,i-1)],b=seg[Math.min(seg.length-1,i)];let x=a.nx+b.nx,z=a.nz+b.nz;const l=Math.hypot(x,z)||1;x/=l;z/=l;const m=Math.min(1.8,1/Math.max(.4,x*b.nx+z*b.nz));p.nx=x*m;p.nz=z*m;if(i)u+=seg[i-1].l;p.u=u});
   const prof=p=>urban?[[.42,p.y-.12,1],[.42,p.y+.15,1],[-.07,p.y+.15,1],[-.07,p.y-.08,1],[0,p.y-.08,0],[0,p.w-1.3,0]]:[[.3,p.y-.05,2],[.12,p.y+.07,2],[-.12-Math.min(.5,(p.y-p.w)*.18),p.w+.12,2],[-.75,p.w-.9,2]];
   for(let i=0;i<seg.length;i++){const a=pt[i],b=pt[i+1],L=Math.max(1,Math.round(urban?1:seg[i].l/2.5));for(let k=0;k<L;k++){const mix=f=>{const o={};for(const c in a)o[c]=a[c]+(b[c]-a[c])*f;return o},c=mix(k/L),d=mix((k+1)/L),C=prof(c),E=prof(d);
     for(let e=0;e+1<C.length;e++){if(C[e][2]!==C[e+1][2])if(C[e][2]===1){}const kd=C[e+1][2],o=A.p.length/3;for(const[P,Y]of[[c,C[e]],[c,C[e+1]],[d,E[e]],[d,E[e+1]]]){const j=urban?0:(Math.sin(P.x*3.1+P.z*2.3+Y[0]*9)*.16);A.p.push(ox+P.x+P.nx*(Y[0]+j),Y[1]+(urban?0:Math.abs(j)*.3),oz+P.z+P.nz*(Y[0]+j));A.q.push(P.u,Y[1]-P.w,kd,0)}
      sgn>0?A.i.push(o,o+2,o+1,o+1,o+2,o+3):A.i.push(o,o+1,o+2,o+1,o+3,o+2)}}}
   if(!urban)continue;
   // iron railing on the coping, and now and then a ladder down to the water
   let last=null,cnt=0;for(let i=0;i<seg.length;i++){const a=pt[i],b=pt[i+1],s=seg[i],m=Math.max(1,Math.round(s.l/1.9));for(let k=i?1:0;k<=m;k++){if(k%5===4)yield;const f=k/m,x=a.x+(b.x-a.x)*f+s.nx*.17,z=a.z+(b.z-a.z)*f+s.nz*.17,y=a.y+(b.y-a.y)*f+.13,wy=a.w,gx=X+x,gz=Z+z,S=y-wy>1.05&&w.street(gx,gz,12,s=>s.c<14);
     const deck=()=>{for(const[ex,ez]of[[0,0],[-s.nz*1.2,s.nx*1.2],[s.nz*1.2,-s.nx*1.2]])if(w.ground(gx+ex-s.nx*2.4,gz+ez-s.nz*2.4,y+1)>wy+.9)return true;return false},ok=S&&deck()?false:S&&!w.wall(gx,gz,1.6)&&w.ground(gx,gz)<y+.45;if(!ok){last=null;continue}const p=[x,y,z];box(R,p,[x,y+1.02,z],.024);
     if(last&&Math.hypot(x-last[0],z-last[2])<3)for(const[h,r]of[[1.02,.03],[.7,.013],[.4,.013],[.12,.013]])box(R,[last[0],last[1]+h,last[2]],[x,y+h,z],r);last=p;
     if(++cnt%34===17&&k<m){const tx=(b.x-a.x)/s.l*.2,tz=(b.z-a.z)/s.l*.2,lx=x-s.nx*.29,lz=z-s.nz*.29;for(const e of[-1,1])box(R,[lx+tx*e,wy-.8,lz+tz*e],[lx+tx*e,y+.02,lz+tz*e],.022);for(let h=wy-.5;h<y;h+=.3)box(R,[lx-tx,h,lz-tz],[lx+tx,h,lz+tz],.014)}}}}
  for(const k of t.nips||[]){const[,a,b]=k.land,o=A.p.length/3;for(const p of[a,b])for(const y of[p[1],k.lo-1])A.p.push(ox+p[0],y,oz+p[2]),A.q.push(p[0]+p[2],y-k.lo,0,0);A.i.push(o,o+1,o+2,o+2,o+1,o+3)}
  const mk=(G,cast)=>{if(!G.i.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G.p,3));g.setAttribute('wq',new THREE.Float32BufferAttribute(G.q,4));g.setIndex(G.i);g.computeVertexNormals();const m=new THREE.Mesh(g,this.mat);m.castShadow=cast;m.receiveShadow=true;m.matrixAutoUpdate=false;t.g.add(m);m.updateMatrixWorld(true);return m};t.qw=mk(A,true);t.qr=mk(R,true)},
 level(x,z){const i=Math.floor(x/T),j=Math.floor(z/T),t=this.T.get(key(i,j));let b=null,bd=60;if(t)for(const q of t.q)for(let e=0;e<q.length;e+=6){const d=Math.hypot(q[e]+i*T-x,q[e+1]+j*T-z);if(d<bd){bd=d;b=q[e+2]}}return b},
 wake(x,z,s=.5){const p=this.ctx.camera.position;if(Math.hypot(x-p.x,z-p.z)>140)return;for(const k of this.wk)if(k.z<1.2&&Math.hypot(k.x-x,k.y-z)<.5+s)return;if(this.wk.length>=24)this.wk.shift();this.wk.push({x,y:z,z:0,s:Math.min(1.5,s)})},
 update(dt,ctx){const U=this.U,p=ctx.camera.position;if(ctx.sunDir)U.uSunD.value.copy(ctx.sunDir);U.uDayW.value=ctx.day??1;
  let n=0;for(const k of this.wk){k.z+=dt;if(k.z<9)U.uWk.value[n++].set(k.x,k.y,k.z,k.s)}U.uWn.value=n;if(this.wk[0]?.z>=9)this.wk=this.wk.filter(k=>k.z<9);
  if(this.job){const t0=performance.now();let q;do q=this.job.next();while(!q.done&&this.live.has(this.jt)&&performance.now()-t0<4);if(q.done||!this.live.has(this.jt))this.job=null;return} // a quay takes shape over several frames
  this.t-=dt;if(this.t>0)return;this.t=.12;let best=null,bd=ctx.quality.name==='low'?450:900;const L=[];
  for(const t of this.live){const d=Math.hypot(Math.max(Math.abs((t.i+.5)*T-p.x)-125,0),Math.max(Math.abs((t.j+.5)*T-p.z)-125,0));if(t.qr)t.qr.visible=d<180;if(!t.quay&&d<bd){bd=d;best=t}if(t.wl&&d<220)for(const l of t.wl)L.push([Math.hypot(l[0]-p.x,l[2]-p.z),l])}
  if(best){this.jt=best;this.job=this.build(best);this.t=0}
  if(ctx.kit.U.night.value>.02){L.sort((a,b)=>a[0]-b[0]);const m=Math.min(16,L.length);for(let i=0;i<m;i++)U.uLp.value[i].set(...L[i][1],1-Math.max(0,L[i][0]-150)/150);U.uLn.value=m}else U.uLn.value=0}};
