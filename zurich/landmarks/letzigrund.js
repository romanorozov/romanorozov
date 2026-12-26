// Stadion Letzigrund (2007, Bétrix & Consolascio with Frei & Ehrensperger): the sunk bowl, the floating roof lined with robinia wood
// on 31 twisted pairs of weathering-steel columns, and the 31 slanting light masts. Shape and heights from the official survey.
import {CUTS} from './letzigrund-data.js';
const N=CUTS.length,RUST='#7d4129',RUST2='#6b3722',AX=37*Math.PI/180;
const EDGE=5.6;                                     // the concourse ends this far inside the columns
const SEAT=[[.2,.2,.2],[.13,.135,.14],[.28,.27,.25]];
// --- ground to ride on: heights above the pitch on a 1 m grid, filled once from the same cuts as the model ---
const Y0=.6,GR=150,GW=GR*2+1,LIFT=.14;let grid=null,base=0;
const foot=q=>-Math.max(q.F,EDGE+12);
// where the ground outside lies much lower the terrace reaches out over the bank; elsewhere a short apron slopes down to it
const rim=q=>{const t=Math.min(1,Math.max(0,q.H-q.out-.9));return q.o-.5+5*t*t*(3-2*t)};
const apron=(q,w)=>q.H-q.out<1.35&&w.H-w.out<1.35;
function fill(c){const g=new Float32Array(GW*GW).fill(NaN);
 const tri=(a,b,d)=>{const D=(b[0]-a[0])*(d[2]-a[2])-(d[0]-a[0])*(b[2]-a[2]);if(Math.abs(D)<1e-6)return;
  for(let j=Math.ceil(Math.min(a[2],b[2],d[2]));j<=Math.max(a[2],b[2],d[2]);j++)for(let i=Math.ceil(Math.min(a[0],b[0],d[0]));i<=Math.max(a[0],b[0],d[0]);i++){if(Math.abs(i)>GR||Math.abs(j)>GR)continue;
   const u=((i-a[0])*(d[2]-a[2])-(d[0]-a[0])*(j-a[2]))/D,v=((b[0]-a[0])*(j-a[2])-(i-a[0])*(b[2]-a[2]))/D;if(u<-1e-4||v<-1e-4||u+v>1.0001)continue;g[(j+GR)*GW+i+GR]=a[1]+(b[1]-a[1])*u+(d[1]-a[1])*v}};
 const at=(q,d,y)=>[q.x+q.nx*d,y,q.z+q.nz*d];
 for(let k=0;k<N;k++){const q=c[k],w=c[(k+1)%N],prof=e=>[[foot(e)-1.6,LIFT],[foot(e),Y0+.15],[-EDGE,e.H],[rim(e),e.H],[rim(e)+4,e.out-.05]],A=prof(q),B=prof(w),m=apron(q,w)?4:3;
  tri([-.6,LIFT,-4],at(q,...A[0]),at(w,...B[0]));
  for(let i=0;i<m;i++){const a=at(q,...A[i]),b=at(w,...B[i]),d=at(w,...B[i+1]),e=at(q,...A[i+1]);tri(a,b,d);tri(a,d,e)}}
 return g}
// --- what stops the bike: rails with a gap at every second column, the restaurant's glass, the feet of the columns ---
const QA=9,QZ=27,RD=-EDGE+.25,TW=[1,-1,.35,-.6,.8];
const spot=(k,d)=>{const i=Math.floor(k),f=k-i,a=CUTS[i%N],b=CUTS[(i+1)%N],m=j=>a[j]*(1-f)+b[j]*f;return[m(0)+m(3)*d,m(9)+LIFT,m(1)+m(4)*d]};
const RAILS=[];{const span=(a,b,n)=>{for(let i=0;i<n;i++)RAILS.push([spot(a+(b-a)*i/n,RD),spot(a+(b-a)*(i+1)/n,RD)])};
 span(QZ,31.6,2);for(let k=32;k<128;k+=8)span(k+.4,k+7.6,3);span(128.4,N+QA,2)}
const SOLID=RAILS.map(([a,b])=>[a[0],a[2],b[0],b[2],.05]);
for(const d of[4.5,-5])[9,13,18,23].forEach((k,i,L)=>{const a=spot(k,d),b=spot(L[i+1]??QZ,d);SOLID.push([a[0],a[2],b[0],b[2],.15])});
for(const k of[QA,QZ]){const a=spot(k,-5),b=spot(k,4.5);SOLID.push([a[0],a[2],b[0],b[2],.2])}
for(let i=0;i<31;i++){const k=i*4,q=CUTS[k],w=TW[i%5];if(k>QA&&k<QZ)continue;const f=(d,t)=>[q[0]+q[3]*d-q[4]*t,q[1]+q[4]*d+q[3]*t];SOLID.push([...f(-1.5,-w-.3),...f(1.9,1.3*w+.3),.3])}
for(const e of SOLID){e[0]-=2567;e[2]-=2567;e[1]-=1031;e[3]-=1031}
export default {id:'letzigrund',name:'Stadion Letzigrund',x:-2567,z:-1031,radius:1100,hide:[{id:'C1FCBE2D'}],floorR:GR-1,solid:SOLID,
floor(x,z){if(!grid)return;const u=x+2567+GR,v=z+1031+GR,i=Math.floor(u),j=Math.floor(v),k=j*GW+i,a=u-i,b=v-j,h=(grid[k]*(1-a)+grid[k+1]*a)*(1-b)+(grid[k+GW]*(1-a)+grid[k+GW+1]*a)*b;return h===h?h+base:undefined},
build(ctx,kit){
 const T=kit.THREE,b=new kit.Builder(),G=new T.Group(),c=CUTS.map(([x,z,y,nx,nz,o,oy,i,iy,H,F,out])=>({x,z,y,nx,nz,o,oy,i,iy,H:H+LIFT,F,out}));
 base=ctx.world.terrain(-2567,-1031);grid=fill(c);
 // point at cut k, d metres outwards from the columns
 const P=(k,d,y)=>{const q=c[(k+N)%N];return[q.x+q.nx*d,y,q.z+q.nz*d]};
 // band between two profiles around the ring; f0,f1: k => [d,y]; seen from the side the order f0→f1 turns left to
 const band=(f0,f1,col,mat,a=0,e=N)=>{const t=[];for(let k=a;k<e;k++){const A=P(k,...f0(c[k%N])),B=P(k+1,...f0(c[(k+1)%N])),C=P(k+1,...f1(c[(k+1)%N])),D=P(k,...f1(c[k%N]));t.push(A,C,B,A,D,C)}b.face(t,col,mat)};
 // own surfaces carry a coordinate for their shader
 const mesh=(pos,s,m,cast)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos.flat()),3));g.setAttribute('aS',new T.BufferAttribute(new Float32Array(s.flat()),2));g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=!!cast;o.receiveShadow=true;G.add(o)};
 const mat=(o,color,emit)=>kit.patch(new T.MeshStandardMaterial(o),{color,emit,vhead:'attribute vec2 aS;varying vec2 vS;\n',vert:'vS=aS;',head:'varying vec2 vS;\nfloat ln(float d,float w){float f=fwidth(d);return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,w*2./f);}\nfloat bx(vec2 p,vec2 h){vec2 q=abs(p)-h;return length(max(q,0.))+min(max(q.x,q.y),0.);}'});

 // --- roof: gravel on top, robinia battens below, a thin rust edge ---
 const lo=q=>q.oy-.45,li=q=>q.iy-.5,lv=q=>q.y-1.7;
 band(q=>[q.o,q.oy],q=>[0,q.y+.02],'#8d8a80','stone');band(q=>[0,q.y+.02],q=>[-q.i,q.iy],'#8d8a80','stone');
 band(q=>[q.o,lo(q)],q=>[q.o+.03,q.oy+.12],RUST,'copper');band(q=>[q.o+.03,q.oy+.12],q=>[q.o-.4,q.oy+.12],RUST,'copper');
 band(q=>[-q.i-.03,q.iy+.12],q=>[-q.i,li(q)],RUST,'copper');band(q=>[-q.i+.4,q.iy+.12],q=>[-q.i-.03,q.iy+.12],RUST,'copper');
 {const p=[],s=[];const R=[[q=>q.o,lo],[q=>q.o*.45,q=>lv(q)*.6+lo(q)*.4],[()=>0,lv],[q=>-q.i*.35,q=>lv(q)*.62+li(q)*.38-.1],[q=>-q.i,li]];
  for(let k=0;k<N;k++)for(let r=0;r<4;r++){const g=(kk,j)=>{const q=c[kk%N],d=R[j][0](q);return[P(kk,d,R[j][1](q)),[kk/4,d]]};const A=g(k,r),B=g(k+1,r),C=g(k+1,r+1),D=g(k,r+1);for(const v of[A,B,C,A,C,D]){p.push(v[0]);s.push(v[1])}}
  mesh(p,s,mat({color:'#c8a481',roughness:.8},
   `{float fd=clamp(1.-fwidth(vS.y)*4.,0.,1.);float r=vS.y*3.2;diffuseColor.rgb*=.86+.24*n3(vec3(floor(r)*3.1,vS.x*9.,1.));diffuseColor.rgb*=1.-.5*fd*smoothstep(.68,.8,fract(r));float j=abs(fract(vS.x+.5)-.5);diffuseColor.rgb*=1.-.35*ln(j,.006);}`,
   'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.55)*uNight*(.16+.85*exp(-abs(vS.y)*.16))+diffuseColor.rgb*(1.-uNight)*.13;'),true)}
 // solar fields on some bays
 for(const k of[18,22,50,54,58,62,66,70,74,78])for(let r=0;r<3;r++){const q=k%N,at=(kk,d)=>{const w=c[kk%N];return P(kk,-d,w.y+(w.iy-w.y)*d/w.i+.3)};const d=3+r*4.6;b.face([at(q,d+3.6),at(q+3,d+3.6),at(q+3,d),at(q,d)],'#1c2740','metal')}

 // --- concourse, retaining wall to the lower training grounds, stands ---
 band(q=>[rim(q),q.H],q=>[-EDGE,q.H],'#a5a199','stone');
 band(q=>[rim(q),Math.min(q.out,q.H)-2],q=>[rim(q),q.H],'#a8a59c','stone');
 const rows=19,F=foot;
 band(q=>[F(q),Y0],q=>[F(q)-1.6,LIFT],'#3f4a55','matte');
 for(let k=0;k<N;k++)if(apron(c[k],c[(k+1)%N]))band(q=>[rim(q)+4.3,q.out-.15],q=>[rim(q),q.H],'#a5a199','stone',k,k+1);
 {const p=[],s=[],pt=(kk,r,up)=>{const q=c[kk%N],f=F(q),d=f+(-EDGE-f)*r/rows,y=Y0+(q.H-Y0)*(r+up)/rows;return P(kk,d,Math.min(y,q.H))};
  for(let k=0;k<N;k++)for(let r=0;r<rows;r++){const u=k/4,v=(k+1)/4,q=(A,B,C,D,s0,s1)=>{p.push(A,B,C,A,C,D);s.push([u,s0],[v,s0],[v,s1],[u,s0],[v,s1],[u,s1])};
   q(pt(k,r,0),pt(k+1,r,0),pt(k+1,r,1),pt(k,r,1),r,r+.3);q(pt(k,r,1),pt(k+1,r,1),pt(k+1,r+1,1),pt(k,r+1,1),r+.3,r+1)}
  const v=SEAT.map(a=>`vec3(${a.map(x=>x.toFixed(2)).join(',')})`);
  mesh(p,s,mat({color:'#a29f97',roughness:.85},
   `{float bay=fract(vS.x),row=floor(vS.y),f=fract(vS.y);float ais=step(.035,abs(bay-.5))*step(.035,.5-abs(bay-.5));float n=vS.x*22.,far=clamp(1.5-fwidth(n)*2.,0.,1.);
    float h=h31(vec3(floor(n),row,3.));vec3 sc=h<.45?${v[0]}:h<.8?${v[1]}:${v[2]};sc=mix(vec3(.19),sc,far);float on=ais*mix(.72,step(.12,fract(n))*smoothstep(.42,.5,f)*(1.-smoothstep(.94,1.,f)),clamp(1.4-fwidth(vS.y)*2.5,0.,1.));
    diffuseColor.rgb=mix(diffuseColor.rgb*(.75+.25*step(.3,f)),sc,on);}`,'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.10;'))}
 {const t=[];for(let k=0;k<N;k++){const q=c[k],w=c[(k+1)%N];t.push(P(k,F(q),-.8),P(k+1,F(w),-.8),P(k+1,F(w),Y0),P(k,F(q),-.8),P(k+1,F(w),Y0),P(k,F(q),Y0))}b.face(t,'#3f4a55','matte')}
 // rails along the concourse edge
 for(const[a,e]of RAILS){const l=Math.hypot(e[0]-a[0],e[2]-a[2]),n=Math.round(l/2.5);
  b.at((a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2,Math.atan2(a[2]-e[2],e[0]-a[0]),()=>{b.box(0,1,0,l+.05,.05,.06,'#5b5f60','metal').box(0,.55,0,l,.05,.04,'#5b5f60','metal');for(let i=0;i<=n;i++)b.box(-l/2+l*i/n,-.1,0,.05,1.1,.05,'#5b5f60','metal')})}

 // --- 31 pairs of columns and the masts that carry their line on into the sky ---
 const V3=(a)=>new T.Vector3(...a);
 const blade=(A,B,wa,wb,ta,tb,col)=>{const ax=B.clone().sub(A).normalize(),cor=(p,w,t)=>{const u=w.clone().addScaledVector(ax,-w.dot(ax)),l=w.length();u.setLength(l);const n=ax.clone().cross(u).setLength(t);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.clone().addScaledVector(u,i).addScaledVector(n,j).toArray())};
  const a=cor(A,wa,ta),e=cor(B,wb,tb),t=[];for(let i=0;i<4;i++){const j=(i+1)%4;t.push(a[i],a[j],e[j],a[i],e[j],e[i])}b.face(t,col,'copper')};
 for(let i=0;i<31;i++){const k=i*4,q=c[k],n=V3([q.nx,0,q.nz]),t=V3([-q.nz,0,q.nx]),sw=TW[i%5],at=(d,s,y)=>V3([q.x,y,q.z]).addScaledVector(n,d).addScaledVector(t,s),top=q.y-1.4;
  const turn=a=>n.clone().multiplyScalar(Math.cos(a)).addScaledVector(t,Math.sin(a));
  blade(at(-1.5,-1.0*sw-.3,q.H-.3),at(.2,.7*sw,top),turn(.9*sw).multiplyScalar(.36),turn(-.5*sw).multiplyScalar(.62),.2,.24,RUST);
  blade(at(1.9,1.3*sw+.3,q.H-.3),at(.9,-.6*sw,top),turn(-1.1*sw).multiplyScalar(.3),turn(.5*sw).multiplyScalar(.5),.16,.2,RUST2);
  const L=16.5,m0=at(.3,.4*sw,q.y-.3),m1=at(3.6,2.6*sw,q.y+L);blade(m0,m1,n.clone().multiplyScalar(.36),n.clone().multiplyScalar(.17),.27,.13,RUST);
  const dx=-m1.x,dz=-m1.z;
  b.at(m1.x,m1.y,m1.z,Math.atan2(dx,dz),()=>{b.box(0,-2.5,.2,2.7,.12,.14,RUST2,'copper').box(0,-1.2,.2,2.7,.12,.14,RUST2,'copper').box(0,.05,.2,2.7,.12,.14,RUST2,'copper');
   for(let r=0;r<3;r++)for(let j=0;j<4;j++)b.at((j-1.5)*.68,-2.15+r*1.27,.45,0,()=>{b.box(0,-.24,-.13,.52,.48,.24,'#4a4d4e','metal').box(0,-.2,.0,.44,.4,.04,'#e9f1ff','glow')},1,.45)});
  b.cyl(q.x+q.nx*.3,q.y-.05,q.z+q.nz*.3,.8,.7,.3,'#5c5a55','metal',8)}

 // --- main stand on the north-west side: glazed restaurant and boxes under the roof ---
 const win=new kit.Builder(),A=QA,Z=QZ,wall=(d,flip)=>{for(let k=A;k<Z;k++){const q=c[k],w=c[k+1],p=P(k,d,q.H),r=P(k+1,d,w.H),l=Math.hypot(r[0]-p[0],r[2]-p[2]),s=(p[0]+r[0])/2,z=(p[2]+r[2])/2,top=Math.min(q.y,w.y)-1.45,ry=Math.atan2((q.nx+w.nx)*(flip?-1:1),(q.nz+w.nz)*(flip?-1:1));
   b.at(s,Math.min(q.H,w.H),z,ry,()=>{const h=top-Math.min(q.H,w.H);win.at(s,Math.min(q.H,w.H),z,ry,()=>win.box(0,0,0,l+.02,h,.08,'#4a5a60','glass'));b.box(0,3.9,.02,l+.04,.45,.3,'#4b4a47','metal').box(0,0,.02,l+.04,.25,.2,'#4b4a47','metal');for(let j=0;j<3;j++)b.box(-l/2+j*l/3,0,.06,.07,h,.14,'#3b3d3d','metal')})}};
 wall(4.5,false);wall(-5,true);
 for(const k of[A,Z]){const q=c[k],p=P(k,-.25,q.H);b.at(p[0],p[1],p[2],Math.atan2(q.nx,q.nz),()=>b.box(0,0,0,.35,q.y-1.4-q.H,9.7,RUST2,'copper'))}

 // --- the field: 400 m track with eight lanes and the football pitch ---
 {const cx=-.6,cz=-4,sx=Math.sin(AX),cs=Math.cos(AX),p=[],s=[],S=v=>{const x=v[0]-cx,z=v[2]-cz;return[x*cs+z*sx,x*sx-z*cs]},O=[cx,.14,cz];
  for(let k=0;k<N;k++){const a=P(k,F(c[k])+.05,.14),e=P(k+1,F(c[(k+1)%N])+.05,.14);p.push(O,e,a);s.push(S(O),S(e),S(a))}
  mesh(p,s,mat({color:'#ffffff',roughness:.9},
   `{vec2 q=vS;vec2 a=abs(q);float d=length(vec2(a.x,max(a.y-42.195,0.)))-36.5;float gn=n3(vec3(q*3.,1.))*.16+n3(vec3(q*.21,4.))*.12;
    vec3 gr=vec3(.13,.27,.07)*(.8+gn+.13*step(.5,fract(q.y/10.95+.25)));vec3 tr=vec3(.07,.16,.30)*(.93+gn*.5);vec3 col=d<0.?gr:tr;
    if(d<0.&&a.y>54.&&q.y>0.)col=tr;
    float w=0.;if(d>-.3&&d<10.2){float l=d/1.22;w=ln((l-floor(l+.5))*1.22,.035);if(d>9.9)w=0.;if(q.x>0.)w=max(w,ln(q.y+42.195,.05)*step(0.,d)*step(d,9.76));}
    float fb=ln(bx(q,vec2(34.,52.5)),.06);if(a.x<34.&&a.y<52.5){fb=max(fb,ln(a.y,.06));fb=max(fb,ln(length(q)-9.15,.06));vec2 e=vec2(q.x,52.5-a.y);fb=max(fb,ln(bx(e,vec2(20.16,16.5)),.06));fb=max(fb,ln(bx(e,vec2(9.16,5.5)),.06));if(e.y>16.5)fb=max(fb,ln(length(e-vec2(0.,11.))-9.15,.06));fb=max(fb,1.-smoothstep(.1,.2,length(e-vec2(0.,11.))));}
    col=mix(col,vec3(.86),max(w,fb)*.9);
    if(d>11.4&&d<14.4&&a.y>31.&&a.y<40.&&q.x<0.)col=vec3(.62,.54,.38)*(.9+gn);
    diffuseColor.rgb=col;}`,'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,.97,1.)*uNight*.32;'));
  const W=(u,v)=>[cx+u*cs+v*sx,cz+u*sx-v*cs];
  for(const e of[1,-1]){const[x,z]=W(0,52.5*e);b.at(x,.14,z,-AX+(e>0?0:Math.PI),()=>{b.box(-3.66,0,0,.12,2.5,.12,'#f4f4f2','paint').box(3.66,0,0,.12,2.5,.12,'#f4f4f2','paint').box(0,2.44,0,7.44,.12,.12,'#f4f4f2','paint');for(const u of[-3.66,3.66])b.tube([[u,2.5,0],[u,1.9,-1.6],[u,0,-2]],.03,'#c9cccc','paint',4)});
   for(const u of[-1,1]){const[fx,fz]=W(34*u,52.5*e);b.cyl(fx,.14,fz,.03,.03,1.5,'#e8d24a','paint',5)}}
  // team benches in front of the main stand
  for(const v of[-13,13]){const[x,z]=W(-49.5,v);b.at(x,.14,z,Math.PI/2-AX,()=>b.box(0,0,-.8,9,.4,1.6,'#8f8d86','stone').box(0,.4,-1.5,9,1.9,.08,'#54646b','glass').box(0,2.25,-.8,9,.08,1.7,'#54646b','glass'))}
 }
 // two video walls of 62 square metres hang at the inner roof edge, one at each end
 for(const k of[49,110]){const q=c[k],p=P(k,-q.i-.55,q.iy-5.1);b.at(p[0],p[1],p[2],Math.atan2(-q.nx,-q.nz),()=>{b.box(0,0,0,11.2,6.1,.5,'#25282a','metal');b.box(-4,6.1,-.2,.2,.5,.2,RUST2,'copper').box(4,6.1,-.2,.2,.5,.2,RUST2,'copper');
  b.box(0,.25,.24,10.7,5.6,.04,'#0d2f6b','light');b.text('Stadion\nLetzigrund',0,3.05,.31,{size:1.25,color:'#ffffff',glow:1})})}
 // name on low weathering-steel walls at the south and east approaches
 for(const[k,d,y]of SIGNS){const p=P(k,d,y),q=c[k];b.at(p[0],p[1],p[2],Math.atan2(q.nx,q.nz),()=>{b.box(0,-1.5,0,10.5,3.1,.35,RUST,'copper');b.text('STADION LETZIGRUND',0,.95,.2,{size:.62,color:'#f1e9dc',glow:.6})})}
 // the restaurant glows evenly after dark, brighter towards its ceilings
 {const w=win.build();w.traverse(o=>{if(o.isMesh)o.material=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.06,metalness:.55}),{emit:'totalEmissiveRadiance+=vec3(1.,.66,.34)*uNight*(.1+.22*fract((wp.y-3.4)/3.95))*(.75+.5*n3(wp*vec3(.35,.1,.35)));'})});G.add(w)}
 G.add(b.build());return G}};
const SIGNS=[[101,22,8.4],[60,24,8]];
