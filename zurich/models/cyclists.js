// Riders of Zurich: 14 cyclists and 3 cargo bikes, bike and rider in one mesh each. Wheels, cranks and legs turn in the vertex shader. Front looks to -z.
// `mounts(season)` → geometries for a BatchedMesh with `cloth`/`shade`; per copy a "colour" vec4: crank angle (0..2π) + 8·look(0..15), wheel angle, hand signal (-1 left .. 1 right), foot on the ground (0..1).
// Copies through registry.fleet('cyclist') stand still in mid-stroke.
import * as THREE from 'three';
import * as K from '../js/kit.js';
import {figure,skin} from './pedestrians.js';
const {sin,cos,abs,hypot,atan2,PI,sqrt,min,max}=Math,L1=.42,L2=.415,BY=.28,CR=.17;
const POSE=`attribute vec2 limb;attribute vec4 rig; // limb: kind (0 still,1 leg,2 wheel,3 crank,4 pedal,6 body,7 flag,8 head,9 arm), weight. rig: pivot y,z, size, arm angle
void bendX(inout vec3 p,inout vec3 n,float y,float z,float a){float c=cos(a),s=sin(a);p.yz=vec2(y,z)+mat2(c,s,-s,c)*(p.yz-vec2(y,z));n.yz=mat2(c,s,-s,c)*n.yz;}
vec2 rot(vec2 q,float a){float c=cos(a),s=sin(a);return vec2(c*q.x-s*q.y,s*q.x+c*q.y);}
void ride(inout vec3 p,inout vec3 n,vec4 D){float S=rig.z,k=limb.x,w=limb.y,cr=mod(D.x,8.),side=p.x>0.?1.:-1.,sway=.013*sin(cr)*(1.-D.w);p/=S;
 if(k==1.){float ph=cr+(side>0.?0.:3.14159),st=side>0.?D.w:0.,a3=mix(-.16-.2*sin(ph-2.4),-.42,st);vec2 H=rig.xy,P=mix(vec2(${BY}+.018+${CR}*cos(ph),-${CR}*sin(ph)),vec2(.03,-.04),st),A=P-rot(vec2(-.085,-.12),a3),v=A-H;
  float d=clamp(length(v),.12,${(L1+L2-.004).toFixed(3)}),th=atan(-v.y,-v.x),a1=th+acos(clamp((${(L1*L1-L2*L2).toFixed(5)}+d*d)/(${2*L1}*d),-1.,1.)),a2=th-acos(clamp((${(L2*L2-L1*L1).toFixed(5)}+d*d)/(${2*L2}*d),-1.,1.));
  vec2 q=p.yz-H,Kn=H+rot(vec2(-${L1},0.),a1),An=Kn+rot(vec2(-${L2},0.),a2),t=H+rot(q,a1),s=Kn+rot(q+vec2(${L1},0.),a2),f=An+rot(q+vec2(${L1+L2},0.),a3);
  p.x+=side*st*.17*clamp(-q.x/.8,0.,1.)+sway*max(0.,1.+q.x*2.);p.yz=w<1.?mix(t,s,w):mix(s,f,w-1.);n.yz=rot(n.yz,w<1.?mix(a1,a2,w):mix(a2,a3,w-1.));}
 else if(k==2.)bendX(p,n,rig.x,rig.y,-D.y);
 else if(k==3.)bendX(p,n,${BY},0.,-cr);
 else if(k==4.){float ph=cr+(side>0.?0.:3.14159);p.y+=${CR}*cos(ph);p.z-=${CR}*sin(ph);}
 else if(k==6.)p.x+=sway*w;
 else if(k==7.)p.x+=w*.05*sin(uTime*9.+p.z*14.);
 else if(k==8.){float a=D.z*.75,c=cos(a),s=sin(a);p.z-=rig.y;p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z);n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z);p.z+=rig.y;p.x+=sway;}
 else if(k==9.){float g=clamp(D.z*side,0.,1.);bendX(p,n,rig.x,rig.y,g*rig.w);float a=g*1.4*side,c=cos(a),s=sin(a),x0=side*.165;p.x-=x0;p.z-=rig.y;p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z);n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z);p.x+=x0+sway*w;p.z+=rig.y;}
 p*=S;}
`;
const DATA=`vec4 DD=vec4(.9,0.,0.,0.);
#ifdef USE_BATCHING_COLOR
{int bz=textureSize(batchingColorTexture,0).x,bj=int(getIndirectIndex(gl_DrawID));DD=texelFetch(batchingColorTexture,ivec2(bj%bz,bj/bz),0);}
#endif
`;
export const cloth=K.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,envMapIntensity:.85}),{
 vhead:POSE+'attribute vec4 tint;attribute vec3 loc;varying vec4 vT;varying vec3 vO;varying float vV;vec3 posed;\n',
 vert:'transformed=posed;vColor.rgb=color.rgb;vT=tint;vO=loc;vV=floor(DD.x/8.)/16.;',head:'varying vec4 vT;varying vec3 vO;varying float vV;float shoe=0.;int sty=0;',
 color:`sty=int(vT.w*255.+.5);if(sty<20){\n${skin.userData.snip.color}\n}else{vec3 c=diffuseColor.rgb;float r1=fract(vV*3.71+.13),r2=fract(vV*17.3+.4);
  if(sty==21||sty==29){if(vV>0.){vec3 q=r1<.3?c:r1<.5?c.brg:r1<.7?c.gbr:vec3(dot(c,vec3(.33)));c=q*(.6+.7*r2);}
   if(sty==29){float a=abs(fract(vO.x*23.+.5)-.5);if(vO.y>1.7)c*=1.-.8*smoothstep(.2,.15,a)*smoothstep(.1,.25,abs(fract(vO.z*7.+.1)-.5));}}
  else if(sty==26)c*=.5+.55*step(.3,fract(vO.y*45.+.5*step(.5,fract((vO.x+vO.z)*22.))))*step(.12,fract((vO.x+vO.z)*44.));
  else if(sty==20)c*=.88+.2*n3(vO*40.);
  diffuseColor.rgb=c;}`,
 rough:'if(sty<3)roughnessFactor=.62;if(sty==21||sty==29||sty==27)roughnessFactor=.3;if(sty==22)roughnessFactor=.34;',
 emit:'if(sty==23)totalEmissiveRadiance+=vec3(1.,.95,.82)*(.25+uNight*3.);if(sty==24)totalEmissiveRadiance+=vec3(1.,.03,.02)*(.12+uNight*2.2);'});
{const f=cloth.onBeforeCompile;cloth.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+DATA+'posed=position;ride(posed,objectNormal,DD);');s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(sty==22)metalnessFactor=.75;')};cloth.customProgramCacheKey=()=>'cyclist'}
export const shade=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
shade.onBeforeCompile=s=>{s.uniforms.uTime=K.U.time;s.vertexShader='uniform float uTime;\n'+POSE+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+DATA+'{vec3 nn=vec3(0.,1.,0.);ride(transformed,nn,DD);}')};shade.customProgramCacheKey=()=>'cyclist-shade';
// ------------------------------------------------------------------------------------------------ gathering triangles
const C=new THREE.Color(),MATS={matte:20,paint:21,metal:22,light:23,glow:24,wood:26,gold:22,stone:27};
const hex=(c,s=20,t='#ffffff')=>{C.set(c);const a=[C.r*255,C.g*255,C.b*255,255];C.set(t);return{a,t:[sqrt(C.r)*255,sqrt(C.g)*255,sqrt(C.b)*255,s]}};
class Mesh{
 constructor(S=1){this.S=S;this.P=[];this.N=[];this.C=[];this.T=[];this.L=[];this.R=[];this.O=[];this.I=[];this.k=[0,0];this.rig=[0,0];this.phi=0;this.X=null}
 v(p,n,o,loc=p,w=this.k[1]){const X=this.X,S=this.S,i=this.P.length/3;if(X)p=[p[0]*X.s+X.x,p[1]*X.s+X.y,p[2]*X.s+X.z];this.P.push(p[0]*S,p[1]*S,p[2]*S);this.N.push(...n);this.C.push(...o.a);this.T.push(...o.t);this.L.push(X?0:this.k[0],w);this.R.push(this.rig[0],this.rig[1],S,this.phi);this.O.push(...loc);return i}
 /** the side that shows is the one the normals point to */
 tri(a,b,c){const P=this.P,N=this.N,e=i=>P[b*3+i]-P[a*3+i],f=i=>P[c*3+i]-P[a*3+i],x=e(1)*f(2)-e(2)*f(1),y=e(2)*f(0)-e(0)*f(2),z=e(0)*f(1)-e(1)*f(0);let d=0;for(const q of[a,b,c])d+=x*N[q*3]+y*N[q*3+1]+z*N[q*3+2];d<0?this.I.push(a,c,b):this.I.push(a,b,c)}
 as(kind,rig=[0,0],w=0){this.k=[kind,w];this.rig=rig;return this}
 /** parts made with the kit */
 kit(fn){const b=new K.Builder();fn(b);const g=b.geometries();for(const m in g){const a=g[m].attributes,ix=g[m].index,n0=this.P.length/3,n=a.position.count,t=hex('#fff',MATS[m]??20).t;for(let i=0;i<n;i++){const p=[a.position.getX(i),a.position.getY(i),a.position.getZ(i)];this.v(p,[a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i)],{a:[a.color.getX(i)*255,a.color.getY(i)*255,a.color.getZ(i)*255,255],t})}
   const c=ix?ix.count:n;for(let i=0;i<c;i+=3)this.tri(n0+(ix?ix.getX(i):i),n0+(ix?ix.getX(i+1):i+1),n0+(ix?ix.getX(i+2):i+2))}return this}
 /** a round limb along points [x,y,z,ru,rv,weight,locY]; u lies sideways */
 limb(pts,n,o,{cap0=0,cap1=0,lx=0}={}){const V=(a,b)=>[b[0]-a[0],b[1]-a[1],b[2]-a[2]],un=q=>{const l=hypot(...q)||1;return q.map(e=>e/l)},cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],m=pts.length,b0=this.P.length/3;let d;
  pts.forEach((p,j)=>{d=un(V(pts[max(0,j-1)],pts[min(m-1,j+1)]));const v=un(cx(d,abs(d[0])>.9?[0,1,0]:[1,0,0])),u=cx(v,d);for(let i=0;i<n;i++){const a=i/n*2*PI,c=cos(a),s=sin(a),q=[0,1,2].map(e=>u[e]*c+v[e]*s);this.v([0,1,2].map(e=>p[e]+u[e]*c*p[3]+v[e]*s*p[4]),q,o,[lx+c*p[3],p[6]??p[1],s*p[4]],p[5]||0)}});
  for(let j=0;j+1<m;j++)for(let i=0;i<n;i++){const a=b0+j*n+i,b=b0+j*n+(i+1)%n;this.tri(a,b,a+n);this.tri(b,b+n,a+n)}
  const cap=(j,h)=>{const p=pts[j],q=pts[j?j-1:1],e=un(V(q,p)),c=this.v([0,1,2].map(i=>p[i]+e[i]*h),e,o,[lx,p[6]??p[1],0],p[5]||0);for(let i=0;i<n;i++)this.tri(c,b0+j*n+i,b0+j*n+(i+1)%n)};if(cap0)cap(0,cap0);if(cap1)cap(m-1,cap1);return this}
 /** tyre, rim, hub and spokes around z */
 wheel(R,y,z,t,{rim='#b9bec2',tyre='#1b1c1d',spokes=14,deep=.014}={}){this.as(2,[y,z]);const n=22,sec=[[-.6,-1.5],[-1,-.8],[-.7,0],[.7,0],[1,-.8],[.6,-1.5]],ty=hex(tyre,20),ri=hex(rim,22),ring=(q,o)=>{const b=this.P.length/3,m=q.length;for(let i=0;i<=n;i++){const a=i/n*2*PI;for(let j=0;j<m;j++){const[x,r,nx,nr]=q[j];this.v([x,y+cos(a)*r,z+sin(a)*r],[nx,cos(a)*nr,sin(a)*nr],o)}}for(let i=0;i<n;i++)for(let j=0;j+1<m;j++){const a=b+i*m+j;this.tri(a,a+1,a+m);this.tri(a+1,a+m+1,a+m)}};
  ring(sec.map(([x,r])=>[x*t,R+r*t,x,r>-1?.8:-.3]),ty);ring([[t*.6,R-t*1.4,1,0],[t*.45,R-t*1.4-deep,.8,-.6],[-t*.45,R-t*1.4-deep,-.8,-.6],[-t*.6,R-t*1.4,-1,0]],ri);
  const sp=hex('#aeb4b8',22),r1=R-t*1.4-deep;for(let i=0;i<spokes;i++){const a=i/spokes*2*PI,q=a+(i%2?.5:-.5),x=i%4<2?.028:-.028,A=[x,y+cos(q)*.02,z+sin(q)*.02],B=[0,y+cos(a)*r1,z+sin(a)*r1],px=-sin(a)*.0016,pz=cos(a)*.0016;for(const s of[1,-1]){const b=[this.v([A[0],A[1]+px,A[2]+pz],[s,0,0],sp),this.v([A[0],A[1]-px,A[2]-pz],[s,0,0],sp),this.v([B[0],B[1]-px,B[2]-pz],[s,0,0],sp),this.v([B[0],B[1]+px,B[2]+pz],[s,0,0],sp)];this.tri(b[0],b[1],b[2]);this.tri(b[0],b[2],b[3])}}
  return this.kit(b=>b.tube([[-.045,y,z],[.045,y,z]],.018,'#83898d','metal',6)).as(0)}
 /** mudguard: a strip around a wheel from angle a0 to a1 (0 top, + backwards) */
 guard(R,y,z,w,a0,a1,o){const b=this.P.length/3,n=9;for(const s of[1,-1])for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const x of[-w,w])this.v([x,y+cos(a)*(R+s*.002),z+sin(a)*(R+s*.002)],[x*3*s,cos(a)*s,sin(a)*s],o)}for(const q of[0,(n+1)*2])for(let i=0;i<n;i++){const a=b+q+i*2;this.tri(a,a+1,a+2);this.tri(a+1,a+3,a+2)}return this}
 done(){const g=new THREE.BufferGeometry(),A=(n,a,k,T=Float32Array,nm=false)=>g.setAttribute(n,new THREE.BufferAttribute(T===Uint8Array?T.from(a,q=>q+.5):new T(a),k,nm));A('position',this.P,3);A('normal',this.N,3);A('color',this.C,4,Uint8Array,true);A('tint',this.T,4,Uint8Array,true);A('limb',this.L,2);A('rig',this.R,4);A('loc',this.O,3);g.setIndex(this.I);return g}
}
// ------------------------------------------------------------------------------------------------ the rider
/** a figure of models/pedestrians.js sat on a bike. d: {who, dress, helmet, top, legs:{a,b,cut}, shoe, glove}, hip [y,z], grip [x,y,z], bow 0..1 how round the back is */
function rider(m,d,season,hip,grip,{bow=.35,reach=.5,legs=true,still=false}={}){
 const g=figure(d.who,d.dress||season),a=g.attributes,S=a.limb.getW(0),n=a.position.count,ix=g.index.array,kind=i=>a.limb.getX(i),loc=i=>[a.position.getX(i)/S,a.position.getY(i)/S,a.position.getZ(i)/S];
 const col=i=>({a:[0,1,2,3].map(k=>a.color.array[i*4+k]),t:[0,1,2,3].map(k=>a.tint.array[i*4+k])}),find=(k,y0,y1,no)=>{for(let i=0;i<n;i++){const p=loc(i);if(abs(kind(i))===k&&p[1]>=y0&&p[1]<=y1&&(!no||a.tint.array[i*4+3]!==no))return col(i)}};
 const face=find(3,1.44,1.57)||hex('#dba98b',1),flesh={a:face.a,t:[255,255,255,1]};
 // lean forward until the hands reach the bar
 let th=0;const ang=h=>th*(1-bow)+2*bow*th*min(1,max(0,h/.5)),sp=h=>{let y=hip[0],z=hip[1];const k=12,e=h/k;for(let i=0;i<k;i++){const q=ang(e*(i+.5));y+=cos(q)*e;z-=sin(q)*e}return[y,z]};
 const wrist=x=>[x*grip[0],grip[1]+.035,grip[2]+.045];for(;th<1.25;th+=.02){const s=sp(.455),w=wrist(1);if(hypot(w[0]-.165,w[1]-s[0],w[2]-s[1])<reach)break}
 const neck=sp(.565),turn=(p,b)=>{const c=cos(-b),s=sin(-b);return[c*p[0]-s*p[1],s*p[0]+c*p[1]]},hp=th*.22;
 // trunk and head
 const bag=new Set();for(let i=0;i<n;i++)if(kind(i)===0&&abs(loc(i)[0])>.215)bag.add([...a.color.array.slice(i*4,i*4+3)].join());
 const map=new Int32Array(n).fill(-1),own=d.top&&find(0,1.2,1.35),same=i=>own&&[0,1,2].every(k=>a.color.array[i*4+k]===own.a[k]),K0=still?0:1;
 const put=i=>{if(map[i]>=0)return map[i];const p=loc(i),N=[a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i)],k=kind(i);let P,M,o=col(i);if(k===3){const[y,z]=turn([p[1]-1.485,p[2]],hp);P=[p[0],neck[0]+y,neck[1]+z];M=turn([N[1],N[2]],hp);m.as(8*K0,neck,1)}
  else{const h=p[1]-.92,b=ang(h),s=sp(h),[y,z]=turn([0,p[2]],b);P=[p[0],s[0]+y,s[1]+z];M=turn([N[1],N[2]],b);m.as(6*K0,[0,0],min(1,max(0,h/.45)));if(d.top&&same(i))o=d.top}
  return map[i]=m.v(P,[N[0],...M],o,p)};
 for(let i=0;i<ix.length;i+=3){const q=[ix[i],ix[i+1],ix[i+2]],k=kind(q[0]);if(k!==0&&k!==3)continue;if(k===0&&bag.size&&bag.has([...a.color.array.slice(q[0]*4,q[0]*4+3)].join()))continue;m.tri(...q.map(put))}
 const H=S<.85?1.22:1,ring=(R,o,k=9,c1=.012,w=1)=>{const A=R.map(([y,rx,rz,z,up=0])=>[1.525+(y-1.525)*H,rx*H,rz*H,z*H,up*H]),b=m.P.length/3;m.as(8*K0,neck,1);const P=(x,y,z,N)=>{const[Y,Z]=turn([y-1.485,z],hp),M=turn([N[1],N[2]],hp);return m.v([x,neck[0]+Y,neck[1]+Z],[N[0],...M],o,[x/H,1.525+(y-1.525)/H,z/H])};
  for(const[y,rx,rz,z,up]of A)for(let i=0;i<k;i++){const q=i/k*2*PI,f=max(0,cos(q)),t=(y-1.62)*4.5;P(sin(q)*rx,y+up*f*f,z-cos(q)*rz,[sin(q),t,-cos(q)])}for(let j=0;j+1<A.length;j++)for(let i=0;i<k;i++){const q=b+j*k+i,r=b+j*k+(i+1)%k;m.tri(q,r,q+k);m.tri(r,r+k,q+k)}const l=A.at(-1),c=P(0,l[0]+c1,l[3],[0,1,0]);for(let i=0;i<k;i++)m.tri(c,b+(A.length-1)*k+i,b+(A.length-1)*k+(i+1)%k)};
 if(d.helmet){const o=hex(d.helmet,29),w=d.aero?.02:0;ring([[1.655,.099,.119,.012,.05],[1.7,.103,.126+w,.012+w,.022],[1.752,.09,.112+w,.012+w,.004],[1.793,.052,.07,.012+w]],o,12);ring([[1.652,.0975,.1175,.012,.05],[1.67,.1,.121,.012,.047]],hex('#1c1f22',20),12,.02)}
 if(d.scarf||season==='winter'&&!d.noscarf){const s=sp(.55),sc=[['#7c2f33','#a9565b'],['#d2a03c','#b9862a'],['#3c5a48','#54755f'],['#6d7480','#9aa2ad'],['#2f4f7a','#5f83b0'],['#d5c7d8','#b59fbb']][d.who%6],o=hex(d.scarf||sc[0],12,sc[1]);m.as(6*K0,[0,0],1);m.limb([[0,s[0]-.035,s[1]+.004,.088,.084,1,1.42],[0,s[0]+.012,s[1]-.004,.093,.09,1,1.47],[0,s[0]+.05,s[1]-.012,.07,.07,1,1.51]],9,o)}
 // arms: the elbow points down and out
 const upper=d.top||find(2,1.3,1.4)||hex('#444'),fore=d.fore||(season==='winter'&&!still?upper:find(2,.95,1.15))||upper,bare=fore.t[3]===1,s=sp(.455),hand=d.glove||season==='winter'&&!still?hex(d.glove||'#1f2124'):flesh;
 for(const x of[-1,1]){const A=[x*.165,s[0],s[1]],W=wrist(x),D=[W[0]-A[0],W[1]-A[1],W[2]-A[2]],l=min(.535,hypot(...D)),u=D.map(q=>q/hypot(...D)),c=(.29*.29+l*l-.25*.25)/(2*.29*l),h=sqrt(max(0,1-c*c))*.29;let o=[x*.75,-1,.25];const q=o[0]*u[0]+o[1]*u[1]+o[2]*u[2];o=o.map((e,i)=>e-q*u[i]);const ol=hypot(...o),E=A.map((e,i)=>e+u[i]*c*.29+o[i]/ol*h),W1=A.map((e,i)=>e+u[i]*l),mix=(a,b,t)=>a.map((e,i)=>e+(b[i]-e)*t);
  m.as(9*K0,s);m.phi=atan2(-u[1],-u[2]);const lx={lx:x*.2},b1=mix(A,E,-.06),cut=mix(A,E,.55);
  if(bare){m.limb([[...b1,.05,.052,.95,1.4],[...mix(A,E,.25),.053,.055,.8,1.3],[...cut,.056,.056,.6,1.22]],7,upper,{cap0:.02,...lx});m.limb([[...mix(A,E,.45),.043,.043,.65,1.24],[...E,.038,.04,.45,1.13],[...mix(E,W1,.35),.038,.038,.3,1.05],[...W1,.025,.027,0,.88]],7,fore,lx)}
  else m.limb([[...b1,.05,.052,.95,1.4],[...mix(A,E,.4),.053,.055,.7,1.28],[...E,.045,.047,.45,1.13],[...mix(E,W1,.4),.042,.042,.3,1.04],[...W1,.032,.034,0,.88]],7,upper,{cap0:.02,...lx});
  const G=[x*grip[0],grip[1]+.012,grip[2]-.03];m.limb([[...W1,.024,.02,0,.88],[...mix(W1,G,.5),.04,.026,0,.82],[...G,.038,.03,0,.76]],6,hand,{cap1:.02,...lx});m.phi=0}
 // legs hang straight down here; the shader bends them to the pedals
 if(!legs)return th;const lg=d.legs||{},ua=lg.a||find(1,.6,.95,1)||find(1,.6,.95),lb=lg.b||find(1,.25,.5),cut=lg.cut??((lb.t[3]===1&&ua.t[3]!==1)?.53:0),shoe=d.shoe?hex(d.shoe,9,'#f2f2f0'):find(1,0,.06),wd=lg.slim?.88:1,Y=y=>hip[0]-(.92-y);m.as(1,hip);
 for(const x of[-1,1]){const X=x*.086,at=(y,rx,rz,z,w,f=1)=>[X*f,Y(y),hip[1]+z,rx*wd,rz*wd,w,y],o={lx:X};
  const R=[at(.93,.074,.098,.004,0,.92),at(.8,.079,.094,0,0,.97),at(.66,.071,.079,-.004,0),at(.55,.06,.068,-.006,.2),at(.5,.057,.066,-.008,.5),at(.45,.055,.062,-.002,.85),at(.33,.055,.063,.012,1),at(.2,.044,.05,.01,1),at(.09,.036,.043,.004,1.25)];
  if(cut){m.limb([R[0],R[1],at(.66,.078,.088,-.002,0),at(cut,.074,.082,-.003,cut<.56?.2:0)],8,ua,{cap0:.03,...o});m.limb(R.slice(2),8,lb,o)}else m.limb(R,8,ua,{cap0:.03,...o});
  m.limb([[X,Y(.03),hip[1]+.065,.03,.032,2,.03],[X,Y(.042),hip[1]+.02,.038,.045,2,.045],[X,Y(.05),hip[1]-.05,.043,.038,2,.05],[X,Y(.036),hip[1]-.12,.047,.03,2,.034],[X,Y(.028),hip[1]-.175,.034,.022,2,.026]],7,shoe,{cap0:.012,cap1:.018,...o});m.limb([[X,Y(.125),hip[1]+.006,.04,.046,2,.125],[X,Y(.05),hip[1]-.0,.042,.055,2,.06]],7,shoe,o)}
 return th}
// ------------------------------------------------------------------------------------------------ the bikes
const BK='#1b1d1f',ST='#a8aeb2',HUB=.44;
const GEOM={city:{hip:[.985,.215],grip:[.27,1.055,-.2],bow:.25,reach:.49},trek:{hip:[1.0,.215],grip:[.27,1.0,-.37],bow:.3,reach:.5},race:{hip:[1.03,.2],grip:[.2,.955,-.535],bow:.5,reach:.51},fixie:{hip:[1.01,.21],grip:[.22,.95,-.42],bow:.38,reach:.51},cargo:{hip:[.985,.215],grip:[.27,1.05,-.22],bow:.25,reach:.49}};
/** o: {type, col, step (low frame), basket, bags, rack, ebike, seat, flag, lunch} */
function bike(m,o){const T=o.type,G=GEOM[T],R=.34,ty=T==='race'?.013:T==='fixie'?.016:o.fat?.028:.02,cg=T==='cargo',c=o.col,fr=o.army?'stone':'paint',hy=G.hip[0]-.095,sd=(hy-BY)*.235,hd=o.step||cg?.74:.7,FZ=-.6,black=hex(BK,20);
 m.wheel(R,R,HUB,ty,{rim:o.rim||'#b9bec2',deep:T==='race'?.034:.012,spokes:16});if(!cg)m.wheel(R,R,FZ,ty,{rim:o.rim||'#b9bec2',deep:T==='race'?.034:.012,spokes:16});
 m.as(0).kit(b=>{const t=(p,r,s=7,q=c,k=fr)=>b.tube(p,r,q,k,s);
  t([[0,BY,0],[0,hy-.12,sd-.03]],.017);t([[0,hy-.12,sd-.03],[0,hy-.02,sd]],.0135,6,ST,'metal');
  for(const s of[-1,1]){t([[s*.03,BY,.03],[s*.055,R,HUB]],.009,5);t([[s*.014,hy-.16,sd-.04],[s*.055,R,HUB]],.0075,5)}
  if(!cg){t([[0,.88,-.373],[0,hd-.02,-.421]],.02);if(o.step){t([[0,hd,-.415],[0,.43,-.23],[0,.33,-.1],[0,BY,0]],.022);t([[0,hd+.07,-.4],[0,.56,-.2],[0,.5,.06]],.014)}else{t([[0,hd,-.415],[0,BY,0]],o.ebike?.03:.021);t([[0,.845,-.383],[0,hy-.16,sd-.04]],.0165)}
   for(const s of[-1,1])t([[s*.02,hd-.03,-.425],[s*.05,hd-.06,-.435],[s*.05,R,FZ]],.0105,5,o.fork||c)}
  // saddle, drive, brakes
  b.at(0,hy-.02,sd,0,()=>{b.box(0,.0,.07,T==='race'||T==='fixie'?.13:.18,.035,.13,o.leather||BK,'matte').box(0,.0,-.06,.05,.03,.16,o.leather||BK,'matte')});
  if(!cg||1){t([[.048,BY+.055,0],[.048,R+.03,HUB]],.004,3,'#4b4a47','metal');t([[.048,BY-.055,0],[.048,R-.03,HUB]],.004,3,'#4b4a47','metal')}
  if(o.guard!==0&&T==='city')b.box(.058,BY+.0,.2,.012,.11,.42,o.step?c:BK,fr);
  if(o.ebike){b.box(0,BY-.07,-.01,.12,.15,.2,'#26292c','stone');o.step||cg?b.box(0,.42,sd+.06,.08,.34,.1,'#26292c','stone'):b.at(0,.47,-.23,0,()=>b.box(0,-.17,0,.075,.34,.075,'#26292c','stone'),1,-.78)}
  // bars
  const gx=G.grip[0],gy=G.grip[1],gz=G.grip[2],bz=-.375;
  if(T==='race'){t([[0,.88,-.373],[0,.93,-.375],[0,.94,-.47]],.015,6,BK,'stone');b.tube([[-.2,.94,-.47],[.2,.94,-.47]],.0125,BK,'matte',6);for(const s of[-1,1]){t([[s*.2,.94,-.47],[s*.2,.935,-.55],[s*.2,.88,-.585],[s*.2,.81,-.55],[s*.2,.8,-.46]],.0135,6,BK,'matte');t([[s*.2,.94,-.55],[s*.2,.985,-.575]],.017,5,BK,'matte');t([[s*.2,.96,-.58],[s*.2,.85,-.61]],.006,4,'#8a9094','metal')}}
  else if(T==='fixie'){t([[0,.88,-.373],[0,.93,-.38],[0,.94,-.42]],.014,6,BK,'stone');t([[-.27,.945,-.42],[.27,.945,-.42]],.0115,6,ST,'metal');for(const s of[-1,1])t([[s*.16,.945,-.42],[s*.27,.945,-.42]],.017,6,o.leather||BK,'matte')}
  else{const top=gy-.01;t([[0,.8,bz-.02],[0,top-.01,bz]],.014,6,ST,'metal');if(gz>-.3){t([[-gx,gy,gz+.06],[-gx,gy,gz-.04],[-.19,gy+.02,bz-.01],[0,top,bz],[.19,gy+.02,bz-.01],[gx,gy,gz-.04],[gx,gy,gz+.06]],.011,6,ST,'metal');for(const s of[-1,1])t([[s*gx,gy,gz-.05],[s*gx,gy,gz+.07]],.017,6,o.leather||BK,'matte')}else{t([[0,top,bz],[0,top,gz]],.014,5,BK,'stone');t([[-gx-.05,gy,gz],[gx+.05,gy,gz]],.012,6,BK,'stone');for(const s of[-1,1])t([[s*(gx-.06),gy,gz],[s*(gx+.055),gy,gz]],.018,6,BK,'matte')}
   for(const s of[-1,1])t([[s*(gx-.07),gy-.01,gz-.04],[s*(gx+.02),gy-.035,gz-.075]],.006,4,'#7f868a','metal');b.sphere(-.13,gy+.045,bz,.024,'#c9ced0','metal',7)}
  // lights (e-bikes must show them by day too)
  if(!cg)b.box(0,T==='race'?.9:.86,T==='race'?-.52:-.47,.05,.05,.05,'#23272a','stone').box(0,T==='race'?.905:.865,T==='race'?-.549:-.499,.038,.038,.01,'#fff4d8','light');b.box(0,o.rack||cg?.7:hy-.12,o.rack||cg?.72:sd+.045,.05,.035,.025,'#d01818','glow');
  if(o.rack||cg){for(const s of[-1,1]){t([[s*.06,.71,.17],[s*.06,.71,.7]],.006,4,BK,'stone');t([[s*.06,R,HUB],[s*.06,.71,.42]],.006,4,BK,'stone');t([[s*.06,R,HUB],[s*.06,.71,.64]],.006,4,BK,'stone')}b.box(0,.705,.44,.11,.008,.5,BK,'stone')}
  for(const[s,q]of(o.bags||[])){b.box(s*.145,.36,.49,.13,.35,.3,q,'stone').box(s*.147,.655,.49,.14,.07,.31,BK,'matte').box(s*.212,.45,.49,.006,.05,.1,'#e6e8e6','stone')}
  if(o.basket){const y=.83,z=-.6;b.at(0,y,z,0,()=>{b.box(0,0,0,.3,.012,.22,'#9a7040','wood');for(const[x,zz,w,d]of[[0,-.12,.34,.016],[0,.12,.34,.016],[-.165,0,.016,.24],[.165,0,.016,.24]])b.box(x,0,zz,w,.21,d,'#b98a50','wood').box(x,.2,zz,w+.012,.022,d+.014,'#8d6335','wood');
    if(o.basket==='flowers'){b.cyl(.06,.03,0,.03,.07,.24,'#efe8d8','matte',7);for(let i=0;i<9;i++){const a=i*2.4,r=.02+.012*i**.8;b.sphere(.06+cos(a)*r,.29+.012*(i%3),sin(a)*r,.028,['#e8b32c','#d8446a','#f3efe6'][i%3],'matte',5)}b.box(-.08,.02,0,.12,.17,.15,'#efeadd','matte')}
    else{b.tube([[-.1,.08,.02],[-.05,.38,.05]],.032,'#c98f4a','matte',6);for(const q of[0,.02,.04])b.tube([[.06+q,.08,0],[.1+q*1.5,.34,-.03]],.012,'#5f9a44','matte',4);b.sphere(.02,.2,-.04,.05,'#c8362c','matte',7).sphere(-.03,.2,.05,.045,'#e09b2c','matte',7)}});t([[0,.84,-.4],[0,.82,-.52]],.012,4,BK,'stone')}
  if(o.army){b.at(0,0,0,0,()=>b.slab([[-.33,.76],[.08,.76],[.05,.62],[-.05,.5],[-.3,.66]],.03,.06,'#6b4526','matte')).box(0,.72,.44,.24,.09,.36,'#5d6049','matte');for(const z of[.34,.54])b.box(0,.72,z,.246,.096,.025,'#6b4526','matte')}
  if(o.bottle)b.at(0,.47,-.235,0,()=>b.cyl(0,-.02,0,.036,.036,.17,o.bottle,'stone',8).cyl(0,.15,0,.022,.016,.035,BK,'matte',7),1,-.78,0);
  if(o.seat){b.box(0,.75,.5,.27,.05,.27,'#3b4147','matte').at(0,.78,.64,0,()=>b.box(0,0,0,.3,.52,.05,'#3b4147','matte'),1,.1);for(const s of[-1,1])b.box(s*.15,.78,.52,.03,.17,.24,'#3b4147','matte').box(s*.1,.42,.36,.09,.03,.13,'#3b4147','matte').box(s*.15,.43,.38,.02,.34,.09,'#3b4147','matte')}
 });
 if(T==='city'||T==='trek'||cg){const p=hex(o.step?c:BK,o.step?21:20);m.guard(R+.03,R,HUB,.026,-1.2,1.9,p);if(!cg)m.guard(R+.03,R,FZ,.026,-.55,1.75,p)}
 // cranks and pedals; at angle 0 the right one points up
 m.as(3).kit(b=>{b.at(.05,BY,0,PI/2,()=>b.slab(Array.from({length:14},(_,i)=>[cos(i*PI/7)*(T==='race'?.095:.08),sin(i*PI/7)*(T==='race'?.095:.08)]),.003,.006,'#6e7478','metal',[Array.from({length:7},(_,i)=>[cos(-i*2*PI/7)*.055,sin(-i*2*PI/7)*.055])]));b.tube([[-.07,BY,0],[.07,BY,0]],.013,'#5b6064','metal',6);for(const s of[-1,1])b.box(s*.075,s>0?BY:BY-CR,0,.014,CR,.026,'#8f969a','metal')});
 m.as(4).kit(b=>{for(const s of[-1,1])b.box(s*.125,BY-.011,0,.085,.022,.085,BK,'matte').box(s*.125,BY-.006,.044,.05,.012,.003,'#f0a020','stone')});
 m.as(0);
 if(o.flag){m.kit(b=>b.tube([[-.07,R,HUB],[-.09,1.75,.58]],.004,'#e8e8e4','stone',4));const a=hex('#e8501e',20),q=[[1.74,.58,0],[1.62,.82,1],[1.55,.57,0]];for(const s of[-1,1]){const i=q.map(([y,z,w])=>{m.as(7,[0,0],w);return m.v([-.09+s*.002,y,z],[s,0,0],a)});m.tri(...i)}}
 return G}
/** the long front of a cargo bike */
function box(m,o,season){const r=.25,z=-1.62,c=o.col;m.wheel(r,r,z,.022,{spokes:14});m.guard(r+.03,r,z,.028,-.7,1.6,hex(BK,20));
 m.as(0).kit(b=>{const t=(p,q=.022)=>b.tube(p,q,c,'paint',7);t([[0,BY,0],[0,.27,-.45],[0,.27,-1.2],[0,.62,-1.42]],.027);t([[0,.86,-.375],[0,.27,-.5]]);t([[0,.7,-.41],[0,.62,.1]],.018);t([[0,.7,-1.4],[0,.54,-1.47]],.022);for(const s of[-1,1])b.tube([[s*.02,.54,-1.47],[s*.05,.5,-1.49],[s*.05,r,z]],.011,c,'paint',5);b.tube([[.05,.3,-.44],[.05,.3,-1.5]],.007,ST,'metal',4);
  b.box(0,.6,-1.52,.07,.06,.05,'#23272a','stone').box(0,.608,-1.549,.05,.045,.01,'#fff4d8','light');for(const s of[-1,1])b.tube([[s*.16,.29,-.92],[s*.17,.24,-.6]],.009,BK,'stone',5);
  if(o.closed){b.box(0,.33,-.86,.6,.56,.74,o.box,'paint').box(0,.89,-.86,.63,.045,.77,BK,'matte').box(0,.55,-.86,.61,.1,.745,'#f4f2ea','stone').box(0,.6,-.485,.08,.05,.02,'#c9ced0','metal');for(const s of[-1,1])b.at(s*.307,.6,-.95,s*PI/2,()=>b.torus(-.12,0,0,.075,.012,BK,'matte',12).torus(.12,0,0,.075,.012,BK,'matte',12).tube([[-.12,0,0],[-.03,.12,0],[.09,.12,0],[.12,0,0]],.01,BK,'matte',4))}
  else{const W='#b8894f',y0=.31,y1=.74,zb=-.5,zf=-1.24,w=.31;b.box(0,y0,-.86,.52,.02,.66,W,'matte');const pan=(q)=>{const f=q.slice().reverse();b.face(q,W,'matte');b.face(f,W,'matte')};for(const s of[-1,1])pan([[s*.25,y0,-.54],[s*.25,y0,-1.14],[s*w,y1-.05,zf],[s*w,y1,zb]]);pan([[-.25,y0,-.54],[.25,y0,-.54],[w,y1,zb],[-w,y1,zb]]);pan([[-.25,y0,-1.14],[.25,y0,-1.14],[w,y1-.05,zf],[-w,y1-.05,zf]]);b.tube([[-w,y1,zb],[w,y1,zb],[w,y1-.05,zf],[-w,y1-.05,zf],[-w,y1,zb]],.016,'#6f4a26','matte',5);
   if(o.shop)b.box(-.13,.36,-1.02,.2,.42,.16,'#e8e2d2','matte').box(.1,.36,-1.03,.18,.36,.18,'#2f6f55','matte').tube([[-.16,.7,-1.02],[-.2,.98,-1.05]],.03,'#c98f4a','matte',6).tube([[-.08,.7,-1.0],[-.06,.93,-1.02]],.013,'#5f9a44','matte',4).tube([[-.1,.7,-1.03],[-.09,.96,-1.07]],.013,'#5f9a44','matte',4)}});
 for(const[who,x,hel,zz]of(o.kids||[]))child(m,who,season,[x,.5,zz??-.78],hel,.66)}
function child(m,who,season,[x,y,z],helmet,s=.64,legs){m.X={s,x,y:y-.92*s,z};rider(m,{who,helmet,noscarf:1},season,[.92,0],[.13,1.02,-.33],{legs:false,still:true,reach:.47,bow:.2});if(legs)for(const q of[-1,1]){m.as(0);m.limb([[q*.09,.92,0,.085,.085],[q*.11,.93,-.33,.066,.066],[q*.12,.84,-.41,.055,.055],[q*.13,.56,-.34,.045,.045]],7,hex(legs,20),{cap0:.02});m.limb([[q*.13,.56,-.3,.045,.04],[q*.13,.53,-.4,.045,.04],[q*.13,.51,-.5,.035,.028]],6,hex('#d8543c',9,'#fff'),{cap0:.01,cap1:.01})}m.X=null}
// ------------------------------------------------------------------------------------------------ who rides what
const J=(c,t,s)=>hex(c,s,t),bib={a:hex('#15171a',0),b:hex('#d9a88a',1),cut:.52,slim:1},wbib={a:hex('#15171a',0),b:hex('#15171a',0),cut:0,slim:1};
/** v: usual speed in m/s; job: what the system does with them */
export const RIDERS=[
 {job:'commuter',v:5.6,d:{who:0,dress:'summer',helmet:'#2d3338',scarf:null},b:{type:'trek',col:'#23262b',rack:1,bags:[[1,'#c8452c']]}},
 {job:'student',v:4.8,d:{who:4},b:{type:'city',col:'#6f9c94',step:1,basket:'market',leather:'#7a4b28'}},
 {job:'courier',v:7.4,cube:'#12a08c',d:{who:21,helmet:'#e9ebec',legs:{slim:1}},b:{type:'fixie',col:'#d6d8d6',rim:'#22252a',fork:'#22252a'}},
 {job:'racer',v:9.4,d:{who:17,dress:'summer',helmet:'#f0f1f1',aero:1,shoe:'#f2f2f0',top:J('#c61f2b','#f3f3f0',13)},race:1,b:{type:'race',col:'#c61f2b',rim:'#1d1f22',bottle:'#e8e8e4'}},
 {job:'racer',v:9,d:{who:18,dress:'summer',helmet:'#1f7fb8',aero:1,shoe:'#f2f2f0',top:J('#123a63','#5cc0d8',10)},race:1,b:{type:'race',col:'#dfe3e4',fork:'#1d1f22',rim:'#1d1f22',bottle:'#3fa9d0'}},
 {job:'child',v:3.2,S:.7,d:{who:12,helmet:'#2f7dc0'},b:{type:'trek',col:'#d8342c',fat:1}},
 {job:'child',v:3,S:.68,d:{who:11,helmet:'#e06a94',legs:{a:hex('#4d5f8a',0),b:hex('#4d5f8a',0),cut:0}},b:{type:'city',step:1,col:'#7cc0c8',guard:0,flag:1}},
 {job:'old',v:4.6,d:{who:13,dress:'summer'},b:{type:'city',col:'#2f3f35',ebike:1,rack:1,leather:'#7a4b28',bags:[[-1,'#4a5a48']]}},
 {job:'old',v:3.9,d:{who:14,dress:'summer'},b:{type:'city',step:1,col:'#8f2f3a',basket:'flowers',rack:1,leather:'#8a5a34'}},
 {job:'army',v:5.2,d:{who:10},b:{type:'city',col:'#17191a',army:1,guard:0,leather:'#6b4526'}},
 {job:'commuter',v:6.4,d:{who:22,dress:'summer',helmet:'#d9d6cc'},b:{type:'trek',col:'#4c6f8f',ebike:1,rack:1,bags:[[1,'#2b2e33'],[-1,'#2b2e33']]}},
 {job:'student',v:5.4,d:{who:3,helmet:'#39424d'},b:{type:'trek',col:'#e08a1e',fat:1,bottle:'#d8dcd8'}},
 {job:'father',v:4.7,seat:1,d:{who:7,helmet:'#3b4147'},b:{type:'trek',col:'#3e5c46',seat:1,rack:1}},
 {job:'student',v:5.8,d:{who:23},b:{type:'fixie',col:'#2f6fb0',leather:'#8a5a34'}}];
export const CARGO=[
 {job:'cargo',v:4.9,d:{who:18,helmet:'#e9e4da',legs:{slim:1}},b:{type:'cargo',col:'#2c6e8a',ebike:1},f:{col:'#2c6e8a',kids:[[11,-.135,'#e06a94'],[12,.135,'#f0b52c']]}},
 {job:'cargo',v:4.7,d:{who:10,helmet:'#4a5a48'},b:{type:'cargo',col:'#d9dcd9',ebike:1},f:{col:'#d9dcd9',shop:1,kids:[[12,0,'#2f7dc0',-.7]]}},
 {job:'cargo',v:5.8,d:{who:21,helmet:'#23272c'},b:{type:'cargo',col:'#1f2225',ebike:1},f:{col:'#1f2225',closed:1,box:'#e2b01f'}}];
const made=new Map();
export function mount(cargo,i,season='summer'){const k=cargo+'_'+i+season;if(made.has(k))return made.get(k);const w=(cargo?CARGO:RIDERS)[i],m=new Mesh(w.S||1),win=season==='winter',G=bike(m,w.b),d={...w.d};if(w.S)G.hip&&0;if(w.race)d.legs=win?wbib:bib,win&&(d.fore=null),d.noscarf=1;
 const th=rider(m,d,season,G.hip,G.grip,G);
 if(w.cube){const y=G.hip[0]+.4*cos(th),z=G.hip[1]-.4*sin(th);m.as(6,[0,0],.8).kit(b=>b.at(0,y,z,0,()=>{b.box(0,-.24,.33,.44,.46,.4,w.cube,'stone').box(0,-.05,.33,.446,.06,.406,'#f2f4f0','stone').box(0,.2,.33,.45,.03,.41,'#0c5f54','stone');for(const s of[-1,1])b.box(s*.1,-.02,-.128,.035,.2,.012,'#1d2224','matte')},1,-th))}
 if(w.seat)child(m,12,season,[0,.84,.5],'#f0b52c',.6,win?'#2c313c':'#4a5f86');if(w.f)box(m,w.f,season);
 const g=m.done();made.set(k,g);return g}
export const mounts=season=>[...RIDERS.map((_,i)=>mount(0,i,season)),...CARGO.map((_,i)=>mount(1,i,season))];
export default{id:'cyclists',provides:['cyclist','cargo_bike'],variants:{cyclist:14,cargo_bike:3},make(kit,name,v,ctx){return{parts:[{geometry:mount(name==='cargo_bike'?1:0,v,ctx?.time?.season||'summer'),material:cloth,mat:'cloth'}],height:1.8}}};
