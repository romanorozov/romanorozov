// Everything on two wheels that stands around: bicycles, cargo bikes, e-scooters, bike racks with a real mix of bikes, motorbike rows.
// One mesh and one material per model. Fine parts (spokes, cables, chains, plates) come last in the mesh and are only drawn within 80 m.
import * as THREE from 'three';
import {patch} from '../js/kit.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{sin,cos,PI,hypot}=Math,TAU=PI*2,D=PI/180;
// mp = roughness, metalness, keeps its colour when a copy is tinted, glow at night
const mat=patch(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide}),{vhead:'attribute vec4 mp;varying vec4 vMp;\n',vert:'vMp=mp;\n#ifdef USE_INSTANCING_COLOR\nif(mp.z>.5)vColor.rgb=color.rgb;\n#endif\n',head:'varying vec4 vMp;\n',
 color:'if(vMp.x>.93)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.085,.03),smoothstep(.35,.7,n3(wp*31.))*.8);',rough:'roughnessFactor=vMp.x;',emit:'totalEmissiveRadiance+=vColor.rgb*vMp.w*(.25+uNight*2.2);'});
{const f=mat.onBeforeCompile;mat.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vMp.y;')};mat.customProgramCacheKey=()=>'bikes-parked'}
//            rough metal keep glow
const S={paint:[.34,.08,0,0],keep:[.4,.05,1,0],steel:[.3,.8,1,0],zinc:[.55,.55,1,0],dark:[.6,.15,1,0],rub:[.88,0,1,0],soft:[.8,0,1,0],rust:[1,.2,1,0],lamp:[.15,.3,1,0],led:[.5,0,1,1]};
const BLACK='#17181a',STEEL='#b9bdc0',RUB='#1c1c1d',LEATHER='#7a4524';
class Mesh{
 constructor(){this.a=[[],[]];this.i=0;this.M=new THREE.Matrix4();this.c=[1,1,1];this.s=S.paint}
 as(col,s=S.paint){const c=new THREE.Color(col);this.c=[c.r,c.g,c.b];this.s=s;return this}
 near(fn){const i=this.i;this.i=1;fn();this.i=i;return this}
 at(x,y,z,ry,fn,rz=0,rx=0,s=1){const o=this.M;this.M=o.clone().multiply(new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(s,s,s)));fn();this.M=o;return this}
 tri(a,b,c,na,nb,nc){const g=b.clone().sub(a).cross(c.clone().sub(a));if(g.lengthSq()<1e-14)return;if(!nb){const h=na;g.normalize();if(h&&g.dot(a.clone().sub(h))<0){[b,c]=[c,b];g.negate()}na=nb=nc=g}else if(g.dot(na.clone().add(nb).add(nc))<0){[b,c,nb,nc]=[c,b,nc,nb]}
  const L=this.a[this.i];for(const[p,n]of[[a,na],[b,nb],[c,nc]]){const q=p.clone().applyMatrix4(this.M),r=n.clone().transformDirection(this.M);L.push([q.x,q.y,q.z,r.x,r.y,r.z,...this.c,...this.s])}}
 quad(a,b,c,d,o){const f=p=>p.isVector3?p:V(...p);[a,b,c,d]=[a,b,c,d].map(f);this.tri(a,b,c,o);this.tri(a,c,d,o);return this}
 /** skin over rings of points; smooth from ring to ring, `flat` for hard edges */
 skin(R,{flat,caps,open,N}={}){const C=R.map(r=>r.reduce((s,p)=>s.add(p),V(0,0,0)).divideScalar(r.length)),k=R[0].length,e=open?k-1:k;N??=R.map((r,i)=>r.map(p=>p.clone().sub(C[i]).normalize()));
  for(let i=1;i<R.length;i++)for(let j=0;j<e;j++){const h=(j+1)%k,a=R[i-1][j],b=R[i-1][h],c=R[i][h],d=R[i][j];if(flat){const o=C[i-1].clone().add(C[i]).multiplyScalar(.5);this.tri(a,b,c,o);this.tri(a,c,d,o)}else{this.tri(a,b,c,N[i-1][j],N[i-1][h],N[i][h]);this.tri(a,c,d,N[i-1][j],N[i][h],N[i][j])}}
  if(caps)for(const[r,o]of[[R[0],C[1]],[R.at(-1),C.at(-2)]])for(let j=2;j<k;j++)this.tri(r[0],r[j-1],r[j],o);return this}
 pipe(P,r,k=5,caps){if(this.lo&&!(r[0]>.012||r>.012))k=3;P=P.map(p=>V(...p));let u=null;const N=[],R=P.map((p,i)=>{const t=(P[i+1]||p).clone().sub(P[i-1]||p).normalize();u=(u||(Math.abs(t.x)>.8?V(0,1,0):V(1,0,0))).clone();u.addScaledVector(t,-u.dot(t)).normalize();const v=t.clone().cross(u),q=r[i]??r,n=[];for(let j=0;j<k;j++)n.push(u.clone().multiplyScalar(cos(j/k*TAU)).addScaledVector(v,sin(j/k*TAU)));N.push(n);return n.map(w=>w.clone().multiplyScalar(q).add(p))});return this.skin(R,{N,caps})}
 /** ring or arc about an axle along x; prof = [[radius, x],...]; angle 0 = +z (rear), 90° = up */
 hoop([x,y,z],prof,n,{a0=0,a1=TAU,open,hub}={}){const c=prof.reduce((s,p)=>[s[0]+p[0]/prof.length,s[1]+p[1]/prof.length],[0,0]);if(hub!=null)c[0]=hub;const R=[],N=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;R.push(prof.map(([r,w])=>V(x+w,y+sin(a)*r,z+cos(a)*r)));N.push(prof.map(([r,w])=>V(w-c[1],sin(a)*(r-c[0]),cos(a)*(r-c[0])).normalize()))}return this.skin(R,{N,open})}
 disc([x,y,z],r,n,w=.004){for(const s of this.lo?[1]:[-1,1])for(let i=0;i<n;i++){const p=a=>V(x+s*w,y+sin(a)*r,z+cos(a)*r);this.tri(V(x+s*w,y,z),p(i/n*TAU),p((i+1)/n*TAU),V(x,y,z))}return this}
 ell([x,y,z],[a,b,c],n=6,m=4){const R=[],N=[];for(let i=0;i<=m;i++){const t=i/m*PI,r=[],q=[];for(let j=0;j<n;j++){const f=j/n*TAU,d=[sin(t)*cos(f),cos(t),sin(t)*sin(f)];r.push(V(x+a*d[0],y+b*d[1],z+c*d[2]));q.push(V(d[0]/a,d[1]/b,d[2]/c).normalize())}R.push(r);N.push(q)}return this.skin(R,{N})}
 box([x,y,z],[w,h,d],t=1){const r=(Y,k)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>V(x+i*w/2*k,Y,z+j*d/2*k));return this.skin([r(y-h/2,t),r(y+h/2,1)],{flat:1,caps:1})}
 /** body along z: sections [z, half width, bottom, top, roundness 0..1] */
 body(L,k=8,x=0){return this.skin(L.map(([z,w,b,t,e=.8])=>{const r=[];for(let j=0;j<k;j++){const a=(j+.5)/k*TAU,q=v=>Math.sign(v)*Math.abs(v)**e;r.push(V(x+q(cos(a))*w,(b+t)/2+q(sin(a))*(t-b)/2,z))}return r}),{caps:1})}
 done(height,dist){const L=[...this.a[0],...this.a[1]],n=L.length,g=new THREE.BufferGeometry(),P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),Q=new Float32Array(n*4);L.forEach((v,i)=>{P.set(v.slice(0,3),i*3);N.set(v.slice(3,6),i*3);C.set(v.slice(6,9),i*3);Q.set(v.slice(9),i*4)});
  for(const[k,a,s]of[['position',P,3],['normal',N,3],['color',C,3],['mp',Q,4]])g.setAttribute(k,new THREE.BufferAttribute(a,s));g.userData.lod={near:n,mid:this.a[0].length,far:this.a[0].length};return{parts:[{geometry:g,material:mat,mat:'bike'}],height,dist}}}
const mir=(P,s)=>P.map(([x,y,z])=>[x*s,y,z]),both=f=>{f(-1);f(1)};
function wheel(m,c,R,t,q,o={}){const w=q.w,flat=o.flat?.55:1;m.as(o.tyre||RUB,S.rub).hoop(c,q.lo?[[R,0],[R-t*1.5,t*(2-flat)],[R-t*1.5,-t*(2-flat)]]:[[R,0],[R-t*.8,t*.95*(2-flat)],[R-t*2,0],[R-t*.8,-t*.95*(2-flat)]],w);
 m.near(()=>{m.as(o.rim||'#a9adb0',o.rust?S.rust:o.rim?S.keep:S.steel).hoop(c,q.lo?[[R-t*1.45,.012],[R-t*1.6-.024,-.002]]:[[R-t*1.6,.013],[R-t*1.6-.026,0],[R-t*1.6,-.013]],w,{open:1,hub:R+.02});
 m.as(o.rust?'#6b3f22':STEEL,o.rust?S.rust:S.steel).pipe([[c[0]-.05,c[1],c[2]],[c[0]+.05,c[1],c[2]]],o.hub||.018,q.k);const n=q.sp,r=R-t*1.6-.02;for(let i=0;i<n;i++){const s=i%2?1:-1,a=i/n*TAU,b=a+(i%4<2?.45:-.45),h=o.hub||.018,e=.0017;const p=(r,a,x,d)=>[c[0]+x,c[1]+sin(a)*r+cos(a)*d,c[2]+cos(a)*r-sin(a)*d];m.quad(p(h,b,s*.03,-e),p(h,b,s*.03,e),p(r,a,0,e),p(r,a,0,-e))}})}
const guard=(m,c,R,w,a0,a1,n)=>m.hoop(c,m.lo?[[R+.008,-w],[R+.008,w]]:[[R,-w],[R+.014,0],[R,w]],n,{a0:a0*D,a1:a1*D,open:1,hub:R-w-.03});
const saddle=(m,y,z,col,wide=.075)=>{m.as(col,S.soft).body([[z-.15,.014,y-.022,y+.006],[z-.04,.03,y-.035,y+.012],[z+.05,wide*.85,y-.05,y+.015],[z+.115,wide,y-.05,y+.026],[z+.14,wide*.7,y-.03,y+.02]],m.lo?5:6)};
function wires(m,[x,y,z],[w,h,d],col,k=.82){m.as(col,S.dark);const P=(i,j,t)=>[x+i*w/2*(k+(1-k)*t),y+h*t,z+j*d/2*(k+(1-k)*t)],E=[[-1,-1],[1,-1],[1,1],[-1,1]];m.pipe([...E,E[0]].map(e=>P(...e,1)),.006,3);m.quad(...E.map(e=>P(...e,0)));
 m.near(()=>{for(let e=0;e<4;e++){const a=E[e],b=E[(e+1)%4],l=(s,t)=>P(a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,t);for(let i=0,c=m.lo?4:6;i<c;i++){const s=i/c;m.quad(l(s-.011,0),l(s+.011,0),l(s+.011,1),l(s-.011,1))}for(const t of[.3,.65])m.quad(l(0,t-.012),l(1,t-.012),l(1,t+.012),l(0,t+.012))}})}
const crate=(m,[x,y,z],[w,h,d],col)=>{m.as(col,S.soft);if(m.lo){const E=[[-1,-1],[1,-1],[1,1],[-1,1]],P=(e,Y)=>[x+E[e%4][0]*w/2,y+Y*h,z+E[e%4][1]*d/2];m.quad(P(0,.02),P(1,.02),P(2,.02),P(3,.02));for(let e=0;e<4;e++)for(const[a,b]of[[0,.55],[.82,1]])m.quad(P(e,a),P(e+1,a),P(e+1,b),P(e,b),[x,y+h/2,z]);for(let e=0;e<4;e++){const f=E[e],X=x+f[0]*w/2,Z=z+f[1]*d/2,k=.028;m.quad([X-f[0]*k,y,Z],[X,y,Z-f[1]*k],[X,y+h,Z-f[1]*k],[X-f[0]*k,y+h,Z],[x,y+h/2,z])}return}const t=.012;m.box([x,y+t/2,z],[w,t,d]);for(const s of[-1,1]){m.box([x+s*w/2,y+h*.32,z],[t,h*.5,d]).box([x+s*w/2,y+h*.92,z],[t,h*.16,d]).box([x,y+h*.32,z+s*d/2],[w,h*.5,t]).box([x,y+h*.92,z+s*d/2],[w,h*.16,t]);for(const e of[-1,1])m.box([x+s*w/2,y+h/2,z+e*d/2],[.025,h,.025])}};
function flowers(m,[x,y,z],[w,d],r,n=13){const F=['#d8324a','#e8518f','#f4c531','#f3efe6','#7a4fb0'];for(let i=0;i<n;i++){const a=(r()-.5)*w,b=(r()-.5)*d,h=.05+r()*.09;m.as(i%2?'#4d7a35':'#39652d',S.soft).ell([x+a*.95,y+h*.4,z+b*.95],[.055,.05,.055],5,3);m.as(F[i%5],S.soft).ell([x+a*1.1,y+h+.03,z+b*1.1],[.026,.018,.026],5,2)}
 m.as('#4d7a35',S.soft);for(let i=0;i<6;i++){const s=i%2?1:-1,b=(r()-.5)*d,l=.1+r()*.12;m.quad([x+s*w*.5,y+.03,z+b-.03],[x+s*(w*.5+.05),y+.02,z+b+.03],[x+s*(w*.5+.035),y-l,z+b+.02],[x+s*(w*.5+.02),y-l*.9,z+b-.015])}}
const childSeat=(m,y,z,col)=>{m.as(col,S.keep).box([0,y+.03,z],[.25,.05,.24]);m.skin([[z+.1,y],[z+.13,y+.22],[z+.15,y+.4]].map(([Z,Y],i)=>[[-.13,-.07],[-.1,-.015],[.1,-.015],[.13,-.07],[.14-i*.01,.01],[.08,.035],[-.08,.035],[-.14+i*.01,.01]].map(([X,q])=>V(X,Y,Z+q))),{flat:1,caps:1});both(s=>m.box([s*.13,y-.12,z-.07],[.045,.26,.09]));m.as('#33373b',S.soft).box([0,y+.2,z+.1],[.17,.3,.02])};
// ---- the bicycle ----
const HIGH={w:20,k:5,sp:24},LOW={w:14,k:4,sp:10,lo:1};
export function bike(m,o={},q=HIGH){const k=q.k,R=o.R||.345,t=o.t||.019,wb=o.wb||1.08,zr=wb/2,zf=-wb/2,cs=o.cs||.44,by=o.by??.28,st=o.st||.52,A=o.A||72*D,bb=[0,by,zr-cs],pt=l=>[0,by+l*sin(A),bb[2]+l*cos(A)];
 const top=pt(st),sad=pt(o.sad||.68),H=o.head||[.76,.9],hz=y=>zf+(y-R)*.344+.05,hb=[0,H[0],hz(H[0])],ht=[0,H[1],hz(H[1])],col=o.col||'#31536b',fs=o.rust?S.rust:S.paint,F=()=>m.as(col,fs),met=o.rust?S.rust:S.steel,mc=o.rust?'#7d6a58':o.black?BLACK:STEEL,T=o.T||.016,mm=()=>m.as(mc,o.black?S.dark:met);
 const rear=[0,R,zr],front=[0,R,zf],style=o.frame||'diamond';
 wheel(m,rear,R,t,q,{...o,hub:o.hubgear?.034:0});
 F();m.pipe([bb,top],T,k);m.pipe([hb,ht],T*1.15,k);both(s=>{m.pipe([[s*.02,by,bb[2]+.03],[s*.062,R,zr]],T*.6,4);if(style!=='fold')m.pipe([[s*.015,top[1]-.03,top[2]],[s*.062,R,zr]],T*.5,4)});
 const lo=[0,H[0]+.02,hb[2]+.01],hi=[0,H[1]-.03,ht[2]+.005];
 if(style==='diamond'){m.pipe([hi,[0,top[1]-(o.slope||0)-.02,top[2]-.005]],T*.9,k);m.pipe([lo,bb],T*1.1,k)}
 else if(style==='step'){m.pipe([lo,[0,.5,hb[2]+.15],[0,by+.05,bb[2]-.13],bb],T*1.25,k);m.pipe([hi,[0,.6,hb[2]+.2],[0,by+.17,bb[2]-.05],pt(.2)],T*.8,k)}
 else if(style==='dutch'){m.pipe([hi,[0,.69,hb[2]+.1],[0,.5,hb[2]+.21],[0,.36,bb[2]-.13],bb],T*1.05,k);m.pipe([lo,[0,.6,hb[2]+.075],[0,.41,hb[2]+.18],[0,.3,bb[2]-.13],bb],T*.8,k)}
 else if(style==='mixte'){m.pipe([lo,bb],T*1.1,k);both(s=>m.pipe([[s*.012,hi[1],hi[2]],[s*.03,by+.3,bb[2]+.1],[s*.062,R,zr]],T*.5,4))}
 else if(style==='fold'){m.pipe([[0,H[0]+.02,hb[2]+.01],[0,by+.1,bb[2]-.12],[0,by+.1,bb[2]+.02],[0,R+.02,zr-.06]],T*1.7,k);m.near(()=>m.as('#c9cdd0',S.steel).box([0,by+.17,(hb[2]+bb[2])/2+.0],[.05,.07,.025]))}
 if(o.battery){m.as('#1d2023',S.keep);const a=V(...lo),b=V(...bb),p=u=>a.clone().lerp(b,u).toArray();m.pipe([p(.22),p(.27),p(.78),p(.83)],[.02,.037,.037,.02],6,1);m.box([0,by,bb[2]-.01],[.1,.12,.17],.8)}
 // seat post and saddle
 mm().pipe([pt(st-.02),sad],.0125,k);saddle(m,sad[1]+.055,sad[2]+.01,o.leather||(o.saddle||BLACK),o.wide||.075);
 if(o.springs)m.near(()=>both(s=>m.as(STEEL,S.steel).pipe([[s*.045,sad[1]-.02,sad[2]+.1],[s*.045,sad[1]+.02,sad[2]+.1]],.016,5)));
 if(o.cover)m.as(o.cover,S.keep).ell([0,sad[1]+.048,sad[2]+.02],[.098,.055,.17],m.lo?6:8,m.lo?3:4);
 if(o.fender!==0){m.as(o.fender||col,o.rust?S.rust:o.fender?S.keep:S.paint);m.near(()=>guard(m,rear,R+.012,.026,-25,158,q.w*.5|0))}
 // crank, chain
 const rx=.048;m.as(o.rust?'#6a4227':'#8f9498',met);if(!o.case){m.disc([rx,by,bb[2]],o.kid?.06:.088,!q.lo?14:9,.003);m.near(()=>{m.as(o.rust?'#54301a':'#3c3d3e',o.rust?S.rust:S.dark);const r=o.kid?.058:.086;for(const s of[1,-1])m.quad([rx-.004,by+s*r-.004,bb[2]],[rx-.004,by+s*r+.004,bb[2]],[rx-.004,R+s*.034+.004,zr],[rx-.004,R+s*.034-.004,zr]).quad([rx-.004,by+s*r,bb[2]],[rx+.004,by+s*r,bb[2]],[rx+.004,R+s*.034,zr],[rx-.004,R+s*.034,zr]);m.disc([rx,R,zr],.04,8)})}
 else{m.as(o.case,S.keep);const r1=.115,r2=.06,pts=[];for(let i=0;i<=4;i++){const a=(90+i*45)*D;pts.push([by+sin(a)*r1,bb[2]+cos(a)*r1])}for(let i=0;i<=4;i++){const a=(-90+i*45)*D;pts.push([R+sin(a)*r2,zr+cos(a)*r2])}m.skin([-.02,.02].map(x=>pts.map(p=>V(rx+x+.012,p[0],p[1]))),{flat:1,caps:1})}
 const ca=(o.crank??25)*D,cl=o.kid?.1:.17;m.near(()=>both(s=>{const e=[s*.085,by+s*sin(ca)*cl,bb[2]-s*cos(ca)*cl];m.as(o.rust?'#77543a':'#a5a9ac',met).pipe([[s*.066,by,bb[2]],e],.011,4);m.as(BLACK,S.soft).box([e[0]+s*.05,e[1],e[2]],[.09,.022,.075])}));
 // carrier
 const cy=2*R+.055;if(o.rack!==0&&o.rack!==undefined){m.as(o.rust?'#6f4a30':o.rackCol||BLACK,o.rust?S.rust:S.dark);const z0=sad[2]-.0+.02,z1=zr+.24;m.pipe([[-.05,cy,z0],[-.065,cy,z1-.03],[0,cy,z1],[.065,cy,z1-.03],[.05,cy,z0]],.006,4);m.near(()=>both(s=>m.pipe([[s*.065,R,zr],[s*.065,cy,zr+.06]],.005,3)));m.pipe([[0,cy+.004,z0],[0,cy+.004,z1]],.008,3);
  if(!m.lo)m.near(()=>{for(let i=0;i<4;i++)m.box([0,cy,z0+.06+i*.1],[.12,.006,.008])});m.as('#b3141c',S.lamp).box([0,cy-.03,z1+.012],[.07,.035,.02])}
 else if(!o.nolight)m.as('#b3141c',S.lamp).box([0,sad[1]-.09,sad[2]+.01],[.03,.045,.025]);
 if(o.crate)crate(m,[0,cy+.01,zr+.02],[.36,.24,.3],o.crate);
 if(o.seat)childSeat(m,cy+.05,zr-.02,o.seat);
 if(o.bags)both(s=>{m.as(o.bags,S.soft).box([s*.135,R+.2,zr+.05],[.12,.32,.3],.85);m.as('#d9dcdc',S.keep).near(()=>m.box([s*.198,R+.27,zr+.05],[.005,.03,.05]))});
 if(o.skirt){m.as(BLACK,S.soft);both(s=>{for(let i=0;i<6;i++){const p=(r,a)=>V(s*.036,R+sin(a)*r,zr+cos(a)*r),a=(62+i*18)*D,b=(80+i*18)*D;m.quad(p(.09,a),p(.09,b),p(R+.005,b),p(R+.005,a),V(0,R,zr))}})}
 if(o.framebag){m.as(LEATHER,S.soft);const a=[top[1]-.045,top[2]-.05],b=[H[1]-.075,ht[2]+.06],c=[H[0]-.02,hb[2]+.055],d=[by+.16,bb[2]-.04];m.skin([-.045,.045].map(x=>[a,b,c,d].map(p=>V(x,p[0],p[1]))),{flat:1,caps:1});m.near(()=>{m.as('#c9a35a',S.steel);both(s=>m.box([s*.048,.71,(a[1]+b[1])/2],[.006,.05,.03]))});m.as('#4b4f3a',S.soft).pipe([[-.17,cy+.075,zr-.02],[.17,cy+.075,zr-.02]],.068,8,1)}
 if(o.bottle){const a=V(...lo),b=V(...bb),p=u=>{const v=a.clone().lerp(b,u);return[0,v.y+.055,v.z+.05]};m.as(o.bottle,S.keep).pipe([p(.42),p(.47),p(.8)],[.018,.036,.036],7,1)}
 // stand
 if(o.stand!==0){m.near(()=>m.as('#55595c',S.dark).pipe([[-.05,by-.01,bb[2]+.1],[-.19,.0,bb[2]+.15]],.009,4))}
 // lock
 if(o.lock==='ring')m.as('#26282a',S.dark).hoop([0,R,zr],[[R+.03,-.05],[R+.03,.05],[R-.05,.05],[R-.05,-.05]],2,{a0:128*D,a1:146*D});
 if(o.lock==='chain')m.as(o.lockCol||'#2f4f9a',S.soft).pipe([[.03,.62,bb[2]+.07],[.1,.52,bb[2]+.16],[.05,.43,bb[2]+.25],[-.06,.5,bb[2]+.24],[-.08,.63,bb[2]+.13],[-.02,.66,bb[2]+.08]],.013,4);
 // everything that turns with the bars
 const steer=o.steer??-.16;m.at(0,H[0],hz(H[0]),steer,()=>m.at(0,-H[0],-hz(H[0]),0,()=>{
  wheel(m,front,R,t,q,{...o,flat:o.flat,hub:o.dyn?.03:0});if(o.noFrontWheel)return;
  const cr=2*R+.035+(o.susp?.03:0),cz=hz(cr);m.as(o.susp?'#2a2c2e':o.fork||col,o.susp?S.dark:o.fork?S.keep:fs);m.pipe([[0,cr,cz],hb],T*1.05,k);m.pipe([[-.055,cr-.01,cz],[.055,cr-.01,cz]],T*1.0,4,1);both(s=>o.susp?m.pipe([[s*.055,cr,cz],[s*.06,R+.17,zf+.05],[s*.06,R,zf]],[.017,.022,.02],k):m.pipe([[s*.05,cr,cz],[s*.055,R+.12,zf+.045],[s*.055,R,zf]],[.013,.011,.008],4));
  if(o.fender!==0){m.as(o.fender||col,o.rust?S.rust:o.fender?S.keep:S.paint);m.near(()=>guard(m,front,R+.012,.026,-32,118,q.w*.42|0))}
  const by2=o.bar||[1.02,.02],y=by2[0],z=ht[2]+by2[1]*-1+(ht[1]-H[1]),b=o.bars||'city';mm();m.pipe([ht,[0,y-.02,hz(H[1])+.02],[0,y,z]],.0125,k);
  const B={flat:[[0,y,z],[.12,y+.005,z],[.29,y+.01,z+.045]],city:[[0,y,z],[.1,y+.02,z-.03],[.24,y+.035,z+.01],[.29,y+.02,z+.09],[.3,y,z+.2]],high:[[0,y,z],[.07,y+.0,z-.04],[.2,y+.13,z-.03],[.29,y+.15,z+.07],[.3,y+.11,z+.24]],riser:[[0,y,z],[.06,y,z],[.13,y+.04,z],[.33,y+.05,z+.05]],drop:[[0,y,z],[.17,y+.005,z],[.2,y,z-.06],[.205,y-.04,z-.105],[.21,y-.1,z-.085],[.215,y-.13,z-.02],[.215,y-.13,z+.04]]}[b];
  both(s=>{const P=mir(B,s),a=P.at(-2),e=P.at(-1);if(b==='drop'){m.as(o.tape||'#e8e8e4',S.soft).pipe(P,.015,k);m.as(BLACK,S.dark).pipe([[s*.205,y+.045,z-.12],[s*.205,y+.005,z-.095],[s*.207,y-.11,z-.125]],[.013,.014,.005],4)}else{mm().pipe(P,.0115,k);const u=b==='flat'||b==='riser'?.42:.3,g=a.map((v,i)=>v+(e[i]-v)*u);m.as(o.grip||BLACK,S.soft).pipe([g,e],.0165,k,1);m.near(()=>m.as('#5d6164',S.dark).pipe([g,[g[0]+s*.03*(b==='flat'),g[1]-.03,g[2]-.05],[e[0],e[1]-.045,e[2]-(b==='flat'||b==='riser'?.05:.02)]],.005,3))}
   m.near(()=>m.as('#1a1a1b',S.soft).pipe([[P[1][0],P[1][1],P[1][2]-.01],[s*.07,y+.02,z-.065],[s*.02,y-.1,z-.055],[s*.02,cr+.03,cz-.03]],.0028,m.lo?2:3))});
  if(o.bell!==0&&!m.lo)m.near(()=>m.as(STEEL,S.steel).ell([-.12,y+.045,z],[.026,.02,.026],6,3));
  if(!o.nolight)m.near(()=>{const ly=o.lampLow?cr+.06:y-.1,lz=o.lampLow?cz-.07:z-.05;m.as('#25272a',S.dark).pipe([[0,ly,lz+.05],[0,ly,lz-.005]],[.018,.034],7,1);m.as('#eef1ee',S.lamp);m.at(0,ly,lz-.008,PI/2,()=>m.disc([0,0,0],.029,7,.003))})
  if(o.basket){const Y=y-.27,Z=z-.24;if(o.basket==='wood')crate(m,[0,Y,Z],[.4,.22,.28],'#a57c4c');else if(o.basket==='wicker'){m.as(o.rust?'#7c5f3d':'#a87b47',S.soft);const n=m.lo?8:10,r=(w,d,Y)=>{const L=[];for(let i=0;i<n;i++)L.push(V(cos(i/n*TAU)*w,Y,Z+sin(i/n*TAU)*d));return L};m.skin([r(.135,.09,Y),r(.175,.125,Y+.12),r(.19,.135,Y+.24)],{});m.pipe([...r(.192,.138,Y+.24),r(.192,.138,Y+.24)[0]].map(p=>p.toArray()),.011,4);m.as(o.rust?'#5f4529':'#85592c',S.soft).near(()=>{for(const h of m.lo?[]:[.06,.12,.18])m.pipe([...r(.145+h*.21,.1+h*.17,Y+h),r(.145+h*.21,.1+h*.17,Y+h)[0]].map(p=>p.toArray()),.005,3)})}else wires(m,[0,Y,Z],[.36,.24,.27],o.basketCol||'#2a2c2e');if(o.flowers)flowers(m,[0,Y+.2,Z],[.34,.24],o.flowers,!q.lo?15:9)}
 }));
 if(o.trainers)both(s=>{m.as('#c9cdd0',S.steel).pipe([[s*.06,R,zr],[s*.15,R-.01,zr],[s*.17,.06,zr+.01]],.008,4);m.at(s*.185,.0,0,0,()=>m.as('#f2f2ee',S.soft).hoop([0,.062,zr+.01],[[.062,-.013],[.062,.013],[.01,.013],[.01,-.013]],9))});
 if(o.flag){m.as('#e9e9e2',S.keep).pipe([[-.06,R,zr],[-.08,1.45,zr+.05]],.004,3);m.as('#f26a1b',S.soft).quad([-.08,1.45,zr+.05],[-.08,1.28,zr+.045],[-.07,1.34,zr+.25],[-.07,1.38,zr+.25])}}
function rnd(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const BIKES=()=>[
 {col:'#24506e',rack:1,fender:BLACK,basket:'wire',bars:'city',lock:'ring',hubgear:1,dyn:1,lampLow:1},                                             // city bike
 {col:'#a8c4b8',frame:'step',rack:1,basket:'wicker',bars:'city',leather:'#8a5a34',grip:'#8a5a34',tyre:'#d9d0ba',case:'#a8c4b8',lampLow:1,wide:.09,lock:'chain',lockCol:'#b04a6a'},
 {col:'#c22026',fender:0,t:.013,R:.336,wb:.99,cs:.41,st:.55,sad:.72,head:[.78,.9],bar:[.94,.09],bars:'drop',black:1,stand:0,bell:0,nolight:1,bottle:'#eceff0',wide:.066,fork:BLACK,rim:'#1b1c1e',T:.017,rack:0,steer:-.05},     // racing bike
 {col:'#15171a',frame:'dutch',R:.355,wb:1.14,cs:.47,sad:.66,head:[.76,.92],bar:[1.0,-.03],bars:'high',rack:1,case:'#101113',skirt:1,springs:1,wide:.1,saddle:'#2b1d14',lampLow:1,lock:'ring',hubgear:1,crate:'#c3352b'}, // Dutch bike with a crate
 {col:'#e2572b',frame:'fold',R:.25,wb:.99,cs:.4,by:.29,st:.32,sad:.68,head:[.53,.64],bar:[1.0,-.04],bars:'flat',rack:1,fender:BLACK,black:1,T:.018,t:.02},              // folding bike
 {col:'#f0487f',R:.2,wb:.72,cs:.29,by:.2,st:.24,sad:.31,head:[.45,.54],bar:[.6,-.01],bars:'riser',kid:1,trainers:1,flag:1,fender:'#f6f3ea',rack:0,stand:0,nolight:1,wide:.065,saddle:'#f6f3ea',grip:'#7fd0d8',slope:.07,T:.016,rim:'#f6f3ea',steer:-.3,low:1}, // first bike
 {col:'#5d6b52',rust:1,flat:1,rack:1,basket:'wicker',flowers:rnd(5),bars:'city',leather:'#6d5238',lampLow:1,steer:-.4,crank:75,stand:1,springs:1,wide:.09,tyre:'#3c3833',crate:'#8a6b48',ivy:1},      // old and rusty, planted
 {col:'#2f7a4a',R:.352,t:.027,wb:1.12,slope:.1,st:.46,sad:.68,fender:0,susp:1,bars:'riser',bar:[.99,.05],black:1,T:.019,rack:0,nolight:1,bottle:'#26282a',rim:'#1b1c1e',lock:'chain',lockCol:'#1f2123'}, // mountain bike
 {col:'#d6d8d6',frame:'mixte',battery:1,rack:1,fender:'#2a2c2e',bars:'city',bags:'#27506b',t:.024,lampLow:1,T:.019,black:1,fork:'#d6d8d6',lock:'ring'},             // e-bike with panniers
 {col:'#efeee8',fender:0,t:.015,wb:1.0,cs:.4,bars:'flat',bar:[.93,.06],rim:'#19a5a0',rack:0,leather:'#9a6234',grip:'#9a6234',stand:0,nolight:1,bell:0,black:1,lock:'chain',lockCol:'#e3b21c'},  // single speed
 {col:'#7b2f3a',rack:1,fender:'#c9ccce',seat:'#6f8590',bars:'city',basket:'wood',cover:'#e4342c',lampLow:1,lock:'ring',dyn:1},                           // parent's bike, rain cover on the saddle
 {col:'#23261f',rack:1,framebag:1,leather:LEATHER,springs:1,wide:.095,bars:'city',bar:[.99,0],R:.35,t:.021,lampLow:1,wb:1.15,cs:.46,rackCol:'#23261f'}]; // Swiss army bicycle
export const bikeSpec=v=>{const o=BIKES()[v];return o};
function solo(v){const m=new Mesh(),o=bikeSpec(v);const lean=o.trainers?0:5*D;m.at(0,0,0,0,()=>bike(m,o),lean);if(o.ivy){const r=rnd(9);for(let i=0;i<22;i++){const u=i/22,p=[.03*(r()-.5),.3+u*.5,-.02-u*.27];m.as(i%3?'#3f6b30':'#5b8a3c',S.soft);const a=r()*6,s=.035+.02*r();m.at(p[0]-(.0+p[1]*.087),p[1],p[2],a,()=>m.quad([0,0,-s],[s*1.3,.02,0],[0,-.01,s],[-.01,.03,0]),r()-.5)}}return m.done(o.flag?1.5:1.15,170)}
// ---- cargo bikes ----
function cargo(m,v,q=HIGH){const long=v<2,k=q.k,col=['#e9e6dc','#1f2326','#e0a51e'][v],F=()=>m.as(col),R=.33,wb=long?1.98:1.32,zr=wb/2,zf=-wb/2,Rf=.25,bz=zr-.45,by=.29;
 const st=[0,.72,bz+.14],hy=.93,hzz=bz-.5;
 wheel(m,[0,R,zr],R,.026,q,{rim:'#1b1c1e',hub:.035});F();m.pipe([[0,by,bz],st],.019,k);both(s=>{m.pipe([[s*.03,by,bz+.03],[s*.075,R,zr]],.012,4);m.pipe([[s*.02,.62,bz+.11],[s*.075,R,zr]],.009,4)});
 m.pipe([[0,.72,hzz+.02],[0,hy,hzz+.07]],.022,k);m.pipe([[0,.76,hzz+.035],[0,.45,bz-.24],[0,by+.02,bz]],.026,k);
 m.as(BLACK,S.dark).pipe([[0,.7,bz+.13],[0,.89,bz+.2]],.0135,k);saddle(m,.94,bz+.21,BLACK,.085);
 m.as('#1d2023',S.keep).box([0,by,bz],[.11,.14,.2],.8).box([0,.53,bz-.0],[.08,.27,.09]);m.as('#232527',S.keep);guard(m,[0,R,zr],R+.012,.032,-25,150,q.w*.5|0);
 m.as('#8f9498',S.steel).disc([.06,by,bz],.085,12,.003);both(s=>{const e=[s*.1,by+s*.07,bz-s*.155];m.as('#55595c',S.dark).pipe([[s*.07,by,bz],e],.011,4);m.as(BLACK,S.soft).box([e[0]+s*.05,e[1],e[2]],[.09,.022,.08])});
 m.as('#26282a',S.dark).near(()=>{for(const s of[1,-1])m.quad([.055,by+s*.084,bz],[.065,by+s*.084,bz],[.065,R+s*.036,zr],[.055,R+s*.036,zr])});
 const bar=(y,z)=>{m.as(BLACK,S.dark).pipe([[0,.9,hzz+.06],[0,y,z]],.016,k);both(s=>{const P=mir([[0,y,z],[.12,y+.02,z-.02],[.28,y+.04,z+.03],[.32,y+.03,z+.17]],s);m.as(BLACK,S.dark).pipe(P,.012,k);m.as('#3b3d40',S.soft).pipe([P[2].map((a,i)=>a+(P[3][i]-a)*.25),P[3]],.017,k,1)});m.as('#30343a',S.lamp).near(()=>m.box([.05,y+.04,z],[.06,.045,.015]))};bar(1.08,hzz+.03);
 m.as('#55595c',S.dark);both(s=>m.pipe([[s*.06,by-.03,long?-.05:bz-.1],[s*.21,.01,long?.03:bz]],.013,4));
 if(long){const z1=hzz-.02,z0=zf+.3,zm=(z0+z1)/2,L=z1-z0;F();both(s=>m.pipe([[s*.02,by+.02,bz-.03],[s*.13,.27,z1+.1],[s*.15,.27,z0+.1],[s*.06,.45,z0-.0],[0,.6,zf+.13]],.018,k));m.pipe([[0,.54,zf+.12],[0,.7,zf+.17]],.022,k);
  m.at(0,0,zf+.1,-.22,()=>m.at(0,0,-zf-.1,0,()=>{wheel(m,[0,Rf,zf],Rf,.026,q,{rim:'#1b1c1e',hub:.032});m.as('#232527',S.dark);both(s=>m.pipe([[s*.055,.56,zf+.11],[s*.07,Rf,zf]],.014,4));m.pipe([[-.06,.56,zf+.11],[.06,.56,zf+.11]],.016,4,1);m.as('#232527',S.keep);guard(m,[0,Rf,zf],Rf+.014,.034,-30,125,q.w*.42|0)}));
  m.as('#222527',S.dark).pipe([[0,.66,zf+.02],[0,.66,zf-.03]],[.02,.036],7,1);m.at(0,.66,zf-.034,PI/2,()=>m.as('#eef1ee',S.lamp).disc([0,0,0],.031,7,.003));
  // the box: open at the top, a little wider than below
  const wood=v===0,bc=wood?'#b98a56':'#33383c',w=.31,Y0=.32,Y1=.8,ring=(k,y,a=0)=>[[-w*k,z0+.05*(1-k)*5+a],[w*k,z0+.05*(1-k)*5+a],[w*k,z1-a],[-w*k,z1-a]].map(([x,z])=>V(x,y,z));m.as(bc,wood?S.soft:S.keep).skin([ring(.8,Y0),ring(1,Y1)],{flat:1});m.quad(...ring(.8,Y0+.01));m.skin([ring(1,Y1),ring(.94,Y1,.02)],{flat:1});m.skin([ring(.75,Y0+.012,.02),ring(.94,Y1,.02)],{flat:1});
  m.as(wood?'#6e4a28':'#4b5257',S.soft).box([0,.55,z1-.2],[w*1.75,.05,.2]);m.as(wood?'#e9e6dc':'#e0651e',S.keep).near(()=>both(s=>m.quad([s*(w*.93+.008),.62,z0+.08],[s*(w*.93+.008),.62,z1-.04],[s*(w*.955+.008),.68,z1-.04],[s*(w*.955+.008),.68,z0+.08])));
  if(wood){ // rain hood on hoops
   const hood=(z,h,W=w)=>[[-W,Y1],[-W*.96,Y1+h*.7],[-W*.6,Y1+h],[W*.6,Y1+h],[W*.96,Y1+h*.7],[W,Y1]].map(p=>V(p[0],p[1]+.006,z));m.as('#2f6d86',S.soft).skin([hood(z0,.24),hood(z0+.2,.46),hood(z1-.12,.5),hood(z1,.4)],{open:1,flat:1});const c=hood(z0,.24),e=hood(z1,.4);for(let j=2;j<6;j++){m.tri(c[0],c[j-1],c[j],V(0,Y1,zm));m.tri(e[0],e[j-1],e[j],V(0,Y1,zm))}
   m.as('#a9c3cb',S.lamp);both(s=>m.quad([s*(w+.004),Y1+.08,z0+.24],[s*(w+.004),Y1+.08,z1-.16],[s*(w*.98+.004),Y1+.29,z1-.16],[s*(w*.98+.004),Y1+.29,z0+.24]))}
  else{m.as('#8d6a45',S.soft).box([-.08,.6,zm-.05],[.26,.24,.3]);m.as('#3d7a3a',S.soft).ell([.15,.8,zm-.12],[.07,.14,.08],6,4);m.as('#cfd3cf',S.keep).box([.12,.5,zm+.08],[.2,.22,.2])}
 }else{ // longtail with two child seats' rails
  m.at(0,0,zf+.1,-.2,()=>m.at(0,0,-zf-.1,0,()=>{wheel(m,[0,R,zf],R,.026,q,{rim:'#1b1c1e',hub:.02});F();const cz=hzz-.03;both(s=>m.pipe([[s*.055,.71,cz],[s*.065,R,zf]],.013,4));m.pipe([[-.06,.71,cz],[.06,.71,cz]],.017,4,1);m.pipe([[0,.71,cz],[0,.76,hzz+.03]],.02,k);m.as('#232527',S.keep);guard(m,[0,R,zf],R+.014,.034,-30,120,q.w*.42|0)}));
  wires(m,[0,.84,hzz-.24],[.42,.24,.32],'#26282a');m.as('#25282b',S.soft).box([0,.73,zr+.0],[.2,.07,.78]);F();m.pipe([[0,.66,bz+.13],[0,.68,zr+.42]],.018,k);both(s=>{m.as('#25282b',S.dark).pipe([[s*.13,.76,bz+.24],[s*.17,.98,bz+.24],[s*.17,.98,zr+.4],[s*.13,.76,zr+.4]],.011,4);m.pipe([[s*.08,R,zr],[s*.09,.7,zr+.15]],.01,4);m.as('#33383c',S.dark).box([s*.17,.24,zr-.1],[.1,.02,.52]);m.pipe([[s*.13,.25,zr-.32],[s*.03,by,bz+.05]],.01,4);m.as('#3d4a50',S.soft).box([s*.145,.5,zr+.16],[.1,.36,.34],.9)});m.as('#b3141c',S.lamp).box([0,.67,zr+.44],[.08,.035,.02])}}
// ---- e-scooters ----
function scoot(m,v){const c=['#ff6a13','#25c9a8'][v],R=.125,zf=-.46,zr=.44;for(const z of[zf,zr])m.as(RUB,S.rub).hoop([0,R,z],[[R,-.018],[R,.018],[R-.045,.022],[R-.045,-.022]],16),m.as('#9ea3a6',S.steel).disc([0,R,z],R-.045,12,.021);
 m.as('#2b2e31',S.keep).body([[-.33,.055,.12,.17],[-.24,.085,.1,.165,.4],[.27,.085,.1,.165,.4],[.36,.05,.12,.17]],8);m.as('#1a1b1c',S.rub).box([0,.17,.0],[.15,.008,.5]);m.as(c);both(s=>m.pipe([[s*.088,.14,-.24],[s*.088,.14,.27]],.012,4));m.as('#2b2e31',S.keep);guard(m,[0,R,zr],R+.02,.035,-10,150,6);both(s=>m.pipe([[s*.04,.14,.33],[s*.045,R,zr]],.014,4));
 m.as('#55595c',S.dark).pipe([[-.05,.12,-.02],[-.17,.0,.04]],.009,4);
 m.at(0,0,zf+.03,-.28,()=>m.at(0,0,-zf-.03,0,()=>{m.as(c).pipe([[0,.24,zf+.045],[0,.36,zf+.075],[0,1.08,zf+.21]],[.034,.03,.026],8);m.as('#2b2e31',S.keep);guard(m,[0,R,zf],R+.02,.035,-5,130,6);both(s=>m.pipe([[s*.03,.27,zf+.05],[s*.042,R,zf]],.016,4));m.pipe([[-.26,1.1,zf+.2],[-.08,1.12,zf+.205],[.08,1.12,zf+.205],[.26,1.1,zf+.2]],.013,6);both(s=>m.as(BLACK,S.soft).pipe([[s*.14,1.112,zf+.204],[s*.27,1.1,zf+.2]],.018,6,1));
  m.as('#202326',S.keep).box([0,1.125,zf+.2],[.1,.045,.09]);m.as('#6fe08a',S.led).box([0,1.15,zf+.21],[.03,.004,.03]);m.as('#eef1ee',S.lamp).box([0,1.03,zf+.165],[.04,.05,.03]);m.as('#f7f7f2',S.keep).at(0,.72,zf+.15,0,()=>m.box([0,0,.02],[.07,.16,.02]),0,-.19);m.near(()=>{m.at(0,.72,zf+.18,0,()=>{m.as('#17181a',S.keep);for(let i=0;i<16;i++)if((i*7+(i>>2))%3)m.box([(i%4-1.5)*.012,(i>>2)*.012-.0,.003],[.009,.009,.002])},0,-.19);both(s=>m.as('#1a1a1b',S.soft).pipe([[s*.13,1.1,zf+.18],[s*.05,1.05,zf+.09],[0,.9,zf+.145]],.003,3))})}));
 m.as('#c4161c',S.lamp).box([0,R+.13,zr+.09],[.05,.025,.02])}
// ---- motorbikes ----
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',H:'fegbc'};
function glyph(m,ch,x,y,h){const w=h*.52,t=h*.15,L={a:[0,h/2,w,t],g:[0,0,w,t],d:[0,-h/2,w,t],b:[w/2,h/4,t,h/2],c:[w/2,-h/4,t,h/2],f:[-w/2,h/4,t,h/2],e:[-w/2,-h/4,t,h/2]},r=(a,b,c,d)=>m.quad([x+a-c/2,y+b-d/2,.007],[x+a+c/2,y+b-d/2,.007],[x+a+c/2,y+b+d/2,.007],[x+a-c/2,y+b+d/2,.007],V(x,y,-1));if(ch==='Z'){r(...L.a);r(...L.d);m.quad([x-w/2-t/2,y-h/2,.007],[x-w/2+t/2,y-h/2,.007],[x+w/2+t/2,y+h/2,.007],[x+w/2-t/2,y+h/2,.007],V(x,y,-1))}else for(const s of SEG[ch])r(...L[s])}
/** Swiss plate facing the rear (+z): motorbike 18 x 14 cm white in two lines, moped 10 x 14 cm yellow */
function plate(m,y,z,num,moped){m.at(0,y,z,0,()=>{const w=moped?.1:.18;m.as(moped?'#f2c61a':'#f1f1ec',S.keep).box([0,0,0],[w,.14,.008]);m.near(()=>{m.as('#111213',S.keep);if(!moped){glyph(m,'Z',-.02,.035,.042);glyph(m,'H',.02,.035,.042);m.as('#d0121b',S.keep).quad([-.078,.02,.007],[-.05,.02,.007],[-.05,.052,.007],[-.078,.052,.007],V(0,0,-1));m.as('#f1f1ec',S.keep).quad([-.0665,.026,.009],[-.0615,.026,.009],[-.0615,.046,.009],[-.0665,.046,.009],V(0,0,-1)).quad([-.074,.0335,.009],[-.054,.0335,.009],[-.054,.0385,.009],[-.074,.0385,.009],V(0,0,-1));m.as('#1c5fae',S.keep).tri(V(.05,.02,.007),V(.078,.02,.007),V(.05,.052,.007),V(0,0,-1));m.as('#111213',S.keep)}
 const s=String(num),d=moped?.021:.03,h=moped?.028:.042;[...s].forEach((c,i)=>glyph(m,c,(i-(s.length-1)/2)*d,moped?-.02:-.032,h))})},0,.12)}
const mwheel=(m,z,R,w,q,rim='#8f9498')=>{m.as(RUB,S.rub).hoop([0,R,z],[[R,0],[R-.02,w],[R-.09,w*.9],[R-.09,-w*.9],[R-.02,-w]],q.w);m.near(()=>{m.as(rim,S.steel).hoop([0,R,z],[[R-.088,w*.8],[R-.12,w*.5],[R-.12,-w*.5],[R-.088,-w*.8]],q.w);for(let i=0;i<5;i++){const a=i/5*TAU;m.pipe([[0,R,z],[0,R+sin(a)*(R-.11),z+cos(a)*(R-.11)]],[.03,.014],4)}m.as('#9da2a5',S.steel).disc([w+.012,R,z],R*.5,10,.003)})};
const mirror=(m,s,x,y,z)=>m.near(()=>{m.as(BLACK,S.dark).pipe([[s*x,y,z],[s*(x+.07),y+.15,z-.02]],.006,4);m.ell([s*(x+.09),y+.18,z-.02],[.06,.038,.02],7,3)});
const lens=(m,y,z,r)=>m.near(()=>{m.as('#e8eeee',S.lamp);m.at(0,y,z,PI/2,()=>m.disc([0,0,0],r,10,.004))});
function vespa(m,c,q,num,o={}){const R=.235,zf=-.64,zr=.6;mwheel(m,zr,R,.05,q);
 m.as(c).body([[.0,.11,.33,.6],[.14,.18,.28,.72],[.38,.235,.26,.75],[.62,.21,.33,.76],[.8,.1,.48,.72],[.86,.04,.56,.68]],10);m.body([[-.36,.13,.2,.28,.4],[-.2,.19,.2,.28,.4],[.1,.18,.22,.3,.4]],8);
 m.as('#2a2c2e',S.soft).box([0,.287,-.12],[.24,.012,.36]);m.as(o.seat||'#3a2a20',S.soft).body([[-.02,.08,.73,.79],[.08,.13,.72,.82],[.36,.15,.73,.83],[.42,.15,.74,.87],[.7,.12,.74,.87],[.76,.06,.76,.84]],8);
 m.as(c).skin([[.27,.17,-.36],[.45,.23,-.4],[.75,.22,-.45],[.93,.1,-.5]].map(([y,w,z])=>[[-w,.06],[-w*.6,-.02],[0,-.06],[w*.6,-.02],[w,.06],[0,-.01]].map(([x,d])=>V(x,y,z+d))),{caps:1});
 m.at(0,0,zf+.14,-.3,()=>m.at(0,0,-zf-.14,0,()=>{mwheel(m,zf,R,.05,q);m.as(c).body([[zf-.24,.03,.3,.37],[zf-.12,.085,.34,.5],[zf+.06,.1,.36,.56],[zf+.2,.05,.33,.47]],8);m.as(STEEL,S.steel).pipe([[.07,R,zf],[.05,.5,zf+.09]],.02,5);
  m.as(c).body([[-.62,.06,.94,1.03],[-.57,.1,.93,1.07],[-.46,.09,.95,1.07],[-.4,.04,.97,1.04]],8);lens(m,.995,-.625,.052);both(s=>{m.as(STEEL,S.steel).pipe([[s*.07,1.01,-.5],[s*.22,1.03,-.47]],.013,5);m.as(BLACK,S.soft).pipe([[s*.21,1.03,-.47],[s*.34,1.03,-.43]],.018,6,1);mirror(m,s,.18,1.03,-.49)})}));
 m.as('#c4161c',S.lamp).box([0,.68,.86],[.09,.06,.03]);m.as('#3a3d40',S.dark).pipe([[.13,.24,.3],[.16,.22,.72]],[.03,.045],7,1);m.as('#55595c',S.dark).pipe([[-.1,.2,.08],[-.2,.0,.12]],.012,4);
 plate(m,.5,.885,num);if(o.box)m.as(o.box).body([[.68,.17,.86,1.12,.5],[.74,.2,.85,1.17,.5],[1.0,.2,.85,1.17,.5],[1.06,.16,.87,1.12,.5]],10);
 if(o.screen)m.as('#aebcc2',S.lamp).skin([[1.02,.17,-.63],[1.25,.22,-.58],[1.42,.15,-.5]].map(([y,w,z])=>[[-w,.06],[0,-.02],[w,.06]].map(([x,d])=>V(x,y,z+d))),{open:1})}
function moto(m,c,q,num,o={}){const R=.31,zf=-.74,zr=.68;mwheel(m,zr,R,.085,q,'#26282a');
 m.as('#8a8f93',S.steel).body([[-.3,.12,.24,.44,.5],[-.2,.17,.2,.5,.5],[.14,.18,.2,.48,.5],[.24,.1,.26,.44,.5]],8);m.as('#5d6266',S.zinc);m.near(()=>{for(let i=0;i<4;i++)m.box([0,.5+i*.045,-.12+i*-.008],[.27,.028,.22])});
 m.as(BLACK,S.dark);both(s=>{m.pipe([[s*.05,.88,-.44],[s*.15,.66,-.1],[s*.14,.42,.2],[s*.12,R,zr]],[.026,.026,.026,.02],5)});m.pipe([[0,.78,.0],[0,.76,.5],[0,.84,.86]],.03,5);
 m.as(c).body([[-.42,.07,.8,.93],[-.32,.15,.76,1.0],[-.1,.17,.76,1.02],[.08,.1,.76,.9]],10);m.as('#202123',S.soft).body([[.04,.09,.8,.86],[.16,.14,.77,.86],[.42,.14,.79,.87],[.5,.12,.82,.93],[.8,.08,.86,.94]],8);m.as(c).body([[.44,.1,.74,.83],[.7,.09,.8,.88],[.93,.04,.86,.92]],8);
 m.as('#a9aeb1',S.steel).pipe([[.1,.5,-.24],[.13,.3,-.36],[.15,.2,-.15],[.17,.24,.25],[.2,.36,.8]],[.022,.022,.022,.03,.055],7,1);
 m.at(0,0,zf+.28,-.32,()=>m.at(0,0,-zf-.28,0,()=>{mwheel(m,zf,R,.06,q,'#26282a');both(s=>m.as(o.gold?'#b98d2f':STEEL,S.steel).pipe([[s*.095,R,zf],[s*.095,.55,zf+.1],[s*.095,.98,zf+.28]],[.026,.026,.018],6));m.as(c);guard(m,[0,R,zf],R+.02,.07,15,140,8);
  m.as('#232527',S.keep).pipe([[0,.88,zf+.27],[0,.88,zf+.17],[0,.88,zf+.1]],[.05,.1,.105],10);lens(m,.88,zf+.095,.095);both(s=>{m.as('#2b2d2f',S.dark).pipe([[s*.02,1.01,zf+.29],[s*.2,1.06,zf+.31],[s*.37,1.05,zf+.41]],.013,5);m.as(BLACK,S.soft).pipe([[s*.25,1.057,zf+.34],[s*.37,1.05,zf+.41]],.02,6,1);mirror(m,s,.22,1.06,zf+.3);m.as('#e8871e',S.lamp).ell([s*.17,.86,zf+.2],[.03,.022,.022],5,3)})}));
 m.as('#c4161c',S.lamp).box([0,.87,.94],[.11,.04,.03]);m.as(BLACK,S.dark).box([0,.72,.88],[.05,.22,.02]);plate(m,.63,.905,num);m.as('#55595c',S.dark).pipe([[-.12,.24,.02],[-.27,.0,.04]],.013,4);
 if(o.cases){both(s=>m.as('#aeb3b6',S.zinc).box([s*.3,.66,.62],[.2,.34,.4]));m.as('#aeb3b6',S.zinc).box([0,1.075,.82],[.4,.27,.3])}}
/** the Swiss moped, a "Töffli" */
function toeffli(m,c,q,num){const R=.29,zf=-.56,zr=.53;for(const z of[zr])wheel(m,[0,R,z],R,.028,q,{hub:.05});
 m.as(c).body([[-.4,.03,.68,.8],[-.3,.045,.6,.78],[-.08,.055,.44,.62],[.1,.055,.4,.6],[.3,.045,.46,.62]],8);m.pipe([[0,.55,.12],[0,.76,.2]],.02,6);both(s=>m.pipe([[s*.03,.5,.2],[s*.08,R,zr]],.018,4));guard(m,[0,R,zr],R+.02,.045,-5,165,10);
 m.as('#8a8f93',S.steel).body([[-.02,.09,.2,.36,.5],[.2,.1,.18,.36,.5]],8);m.as('#6a6e71',S.zinc);m.near(()=>{for(let i=0;i<4;i++)m.box([0,.28,-.07-i*.03],[.12,.12,.014])});m.as('#b9bdc0',S.steel).pipe([[.06,.24,-.1],[.09,.2,.1],[.1,.22,.62]],[.012,.012,.028],6,1);both(s=>{m.as('#a5a9ac',S.steel).pipe([[s*.1,.27,.1],[s*.12,.27-s*.1,.1-s*.1]],.009,4);m.as(BLACK,S.soft).box([s*.17,.27-s*.1,.1-s*.1],[.09,.022,.07])});
 m.as('#202123',S.soft).body([[.02,.05,.76,.82],[.12,.11,.75,.84],[.3,.12,.76,.86],[.35,.08,.78,.84]],8);m.as(STEEL,S.steel);both(s=>m.pipe([[s*.07,.66,.36],[s*.08,.66,.78],[0,.66,.8]],.008,4));for(let i=0;i<3;i++)m.box([0,.66,.45+i*.12],[.15,.008,.012]);both(s=>m.pipe([[s*.08,R,zr],[s*.08,.66,.6]],.007,3));
 m.at(0,0,zf+.16,-.3,()=>m.at(0,0,-zf-.16,0,()=>{wheel(m,[0,R,zf],R,.028,q,{hub:.045});m.as(c);guard(m,[0,R,zf],R+.02,.045,-25,130,8);both(s=>m.pipe([[s*.065,R,zf],[s*.06,.64,zf+.13],[s*.05,.8,zf+.17]],[.014,.02,.02],5));m.as(STEEL,S.steel);both(s=>{const P=[[0,.86,zf+.18],[s*.06,.86,zf+.18],[s*.14,1.07,zf+.2],[s*.3,1.08,zf+.3],[s*.33,1.06,zf+.4]];m.as(STEEL,S.steel).pipe(P,.011,5);m.as(BLACK,S.soft).pipe([[s*.31,1.074,zf+.33],P[4]],.018,6,1)});m.as(c).pipe([[0,.86,zf+.2],[0,.86,zf+.1],[0,.86,zf+.05]],[.035,.06,.063],9);lens(m,.86,zf+.045,.056);mirror(m,-1,.2,1.08,zf+.2)}));
 m.as('#c4161c',S.lamp).box([0,.6,.86],[.06,.04,.03]);plate(m,.49,.875,num,1)}
/** a motorbike asleep under its tarpaulin */
function tarp(m,c){const r=rnd(3);mwheel(m,-.72,.3,.06,LOW,'#26282a');mwheel(m,.68,.3,.08,LOW,'#26282a');m.as(c,S.soft).skin([[-1.0,.09,.12,.6],[-.86,.16,.14,.86],[-.55,.34,.12,1.1],[-.35,.34,.14,1.14],[0,.27,.13,1.02],[.3,.26,.16,.9],[.7,.25,.13,.95],[.95,.17,.15,.92],[1.05,.1,.2,.7]].map(([z,w,b,t])=>[[-1.12,0],[-1,.35],[-.85,.75],[-.4,.97],[0,1],[.4,.97],[.85,.75],[1,.35],[1.12,0]].map(([x,u])=>V(x*w*(1+(r()-.5)*.16),b+(t-b)*u,z+(r()-.5)*.03))),{open:1})}
// ---- racks ----
const TINTS=['#24506e','#7b2f3a','#2b2d30','#d6d8d6','#3e6b4e','#c9a227','#5b7fa6','#8c8f92','#a63a2a','#1e3b3a'];
const ZINC='#a4aaad';
const uBow=(m,x)=>{m.as(ZINC,S.zinc).pipe([[x,-.35,-.4],[x,.62,-.4],[x,.76,-.35],[x,.81,-.24],[x,.81,.24],[x,.76,.35],[x,.62,.4],[x,-.35,.4]],.024,7);m.pipe([[x,.38,-.4],[x,.38,.4]],.014,4);m.near(()=>both(s=>m.pipe([[x,0,s*.4],[x,.012,s*.4]],[.055,.05],8,1)))};
// each: [bike variant or 'c0' cargo, x, turned, z offset, lean°, tint]
const RACKS=[
 {bow:[-.95,0,.95],b:[[0,-1.15,0,.05,-5],[1,-.72,1,-.1,5],[7,-.2,1,0,-4,8],[10,.25,0,.05,5],[4,.77,0,.1,-4],[9,1.17,1,-.05,4]]},
 {rail:3.3,b:[[0,-1.5,0,0,2,4],[8,-1.05,1,0,-2],[3,-.6,0,0,1],[2,-.16,1,0,2],[1,.3,0,0,-2,6],[7,.72,1,0,2,5],[0,1.12,0,0,-1,1],[9,1.55,1,0,2]]},
 {bow:[-1.4,-.45,.5,1.45],b:[[11,-1.62,0,0,-4],[2,-1.2,1,.1,4,6],[10,-.67,1,0,-4,4],[5,-.2,0,-.28,0],[0,.29,0,.05,-5,7],[8,.74,1,-.05,4],[9,1.66,0,0,4,9]]},
 {rail:2.4,b:[[1,-1.05,0,0,2,9],[7,-.6,1,0,-2,3],[0,-.12,0,0,2,2],[4,.3,1,0,-1,5],[3,1.02,0,0,2]]},
 {bow:[-1.3,-.35,.6],b:[['c0',-1.0,0,.1,0],[8,-.1,1,0,5,1],[1,.4,0,.05,-4],[6,.83,1,0,4],[2,-1.56,1,0,-4,1]]},
 {bow:[-1.0,0],b:[[0,-1.22,1,0,-4,8],[9,-.77,0,.05,4,2],[7,.24,0,.0,5,7]],orphan:-.0,fallen:1}];
function rack(v){const m=new Mesh(),r=RACKS[v];m.lo=1;for(const x of r.bow||[])uBow(m,x);
 if(r.rail){const L=r.rail/2+.12,n=Math.round(r.rail/.44)+1;m.as(ZINC,S.zinc);both(s=>{m.pipe([[s*L,-.35,0],[s*L,.42,0]],.03,6);m.pipe([[s*L,.03,-.3],[s*L,.03,.3]],.022,4,1)});m.pipe([[-L,.42,0],[L,.42,0]],.024,6);m.pipe([[-L,.1,0],[L,.1,0]],.02,5);
  for(let i=0;i<n;i++){const x=-r.rail/2+i*r.rail/(n-1);m.near(()=>both(s=>m.pipe([[x+s*.032,.1,-.02],[x+s*.032,.3,(i%2?-.2:.2)],[x+s*.032,.46,(i%2?-.12:.12)],[x+s*.032,.42,0]],.007,3)))}}
 for(const[k,x,turn,z,lean,tint]of r.b){if(k==='c0'){m.at(x,0,z,turn?PI:0,()=>cargo(m,0,LOW));continue}const o=bikeSpec(k);if(tint!==undefined){const c=TINTS[tint];if(o.case===o.col)o.case=c;o.col=c;if(o.fork&&o.fork!==BLACK)o.fork=c}if(!o.kid)o.stand=0;o.steer=((x*7.3+v)%1)*.3-.05;if(r.rail){o.steer=0}
  const zz=r.rail?(turn?-1:1)*((o.wb||1.08)/2-.0+.06):z;m.at(x,0,zz,(turn?PI:0)+(r.rail?0:((x*3.7)%1)*.08),()=>bike(m,o,o.kid?{...LOW,w:14}:LOW),(turn?-1:1)*-lean*D)}
 if(r.orphan!=null)m.at(-.045,0,.3,.03,()=>{wheel(m,[0,.345,0],.345,.018,LOW);m.as('#e3b21c',S.soft).pipe([[.0,.5,.03],[.07,.55,.02],[.09,.5,-.06],[.02,.42,-.08],[-.04,.44,0],[0,.5,.03]],.012,4)},.05); // the last wheel of a stolen bike, still locked
 if(r.fallen)m.at(.75,.05,.1,.12,()=>bike(m,{col:'#4f86a8',rack:1,fender:'#c9ccce',bars:'city',stand:1,lampLow:1,steer:.5},LOW),-78*D);
 return m.done(1.15,160)}
const MOTO=[
 [(m,q)=>vespa(m,'#8fbfb5',q,48213),(m,q)=>moto(m,'#a5161c',q,71536,{gold:1}),(m,q)=>toeffli(m,'#d8621e',q,3482),(m,q)=>vespa(m,'#ece6d4',q,20957,{box:'#ece6d4',seat:'#7a4524'}),(m,q)=>tarp(m,'#7d868c')],
 [(m,q)=>moto(m,'#24282c',q,63094,{cases:1}),(m,q)=>vespa(m,'#26364d',q,15872,{screen:1,box:'#26364d',seat:'#202123'}),(m,q)=>vespa(m,'#b8332c',q,92640),(m,q)=>toeffli(m,'#2f5d94',q,7125),(m,q)=>moto(m,'#1f5a9c',q,38417)]];
function motos(v){const m=new Mesh(),q={w:14,k:4,sp:14},r=rnd(v+2);MOTO[v].forEach((f,i)=>m.at((i-2)*.98+(r()-.5)*.1,0,(r()-.5)*.22,(r()-.5)*.1-.1,()=>f(m,q),i===4&&!v?0:4*D));return m.done(1.45,170)}
export default{id:'bikes-parked',provides:['bike','cargo_bike_parked','escooter','bicycle_parking','motorcycle_parking'],variants:{bike:12,cargo_bike_parked:3,escooter:2,bicycle_parking:6,motorcycle_parking:2},
 make(kit,name,v=0){if(name==='bike')return solo(v);if(name==='bicycle_parking')return rack(v);if(name==='motorcycle_parking')return motos(v);const m=new Mesh();name==='escooter'?m.at(0,0,0,0,()=>scoot(m,v),4*D):cargo(m,v);return m.done(name==='escooter'?1.2:1.4,170)}};
