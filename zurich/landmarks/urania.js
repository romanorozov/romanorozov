// Urania: Gustav Gull's observatory house of 1905-1907 with its 51 m tower, and the neighbouring Amtshaus IV with the arcade on Uraniastrasse.
// Walls and roofs follow the official survey (urania-shell.js); tower, dome, windows and stonework are built here.
// After dark the shutter slides back, the dome turns slowly and the big refractor looks out.
import{U as UR,A as AM}from'./urania-shell.js';
const PI=Math.PI,ST='#c0b499',ST2='#a59a80',ST3='#d0c6ae',AW='#cdc1a6',AS='#9f9880',TILE='#5e4338',COP='#7d9a8a',COP2='#5f7b6e',IRON='#2f3638';
const TC=[-15.67,10.05],RD=4.85,YD=45.4,SLIT=.8;
const OCT=[[-22.1,12.1],[-21.7,7],[-17.8,3.6],[-12.6,4],[-9.2,7.9],[-9.6,13.1],[-13.6,16.5],[-18.8,16.1]];
const wall=(b,p,q,fn)=>{const dx=q[0]-p[0],dz=q[1]-p[1];b.at((p[0]+q[0])/2,0,(p[1]+q[1])/2,Math.atan2(-dz,dx),()=>fn(Math.hypot(dx,dz)))};
export default{id:'urania',name:'Urania-Sternwarte',x:149,z:-145,radius:1800,hide:[{id:'8394BA15'},{id:'36E6E781'}],
build(ctx,kit){const{THREE}=kit,b=new kit.Builder();
 const shell=(S,idx,col,mat,skip)=>{const a=[];for(let t=0;t<idx.length;t+=3){const q=[0,1,2].map(e=>S.v.slice(idx[t+e]*3,idx[t+e]*3+3).map(v=>v/50));if(!skip||!skip(q))a.push(...q)}b.face(a,col,mat)};
 const inArc=q=>q.every(p=>p[0]>31.8&&p[2]<10.7&&p[1]<13.5);
 shell(UR,UR.w,ST,'stone');shell(UR,UR.r,TILE,'tile');shell(AM,AM.w,AW,'stone',inArc);shell(AM,AM.r,TILE,'tile',inArc);
 // windows and stonework on every open stretch of wall
 const dress=(S,tr,ur)=>{
  for(const[x,y,z,a,k]of S.win){if(!ur&&k===1&&z<6)continue;b.at(x+Math.sin(a)*.06,y,z+Math.cos(a)*.06,a,()=>{
   if(k===1){b.window(0,0,0,2.5,3.7,{arch:'round',frame:tr,bars:2,depth:.2,glass:'#2c3a40'});b.box(0,3.62,.02,.42,.55,.42,ST3,'stone')}
   else if(y>9||Math.abs(a)<1.7&&a<1.4)b.box(0,-.1,.02,1.45,2.3-(k===2?.6:0),.12,tr).box(0,-.16,.08,1.6,.12,.26,tr).box(0,0,.05,1.25,k===2?1.5:2.1,.1,'#33434d','glass').box(0,0,.07,.05,k===2?1.5:2.1,.1,'#e4ddcd');   // high up and at the back: simpler
   else b.window(0,0,0,1.25,k===2?1.5:2.1,{frame:tr,sill:tr,bars:1,depth:.12})})}
  for(const[x,z,a,L,y0,y1]of S.run)b.at(x,0,z,a,()=>{
   if(y0<3&&y1>7){b.box(0,4.35,.06,L,.28,.34,tr,'stone');b.box(0,-1.5,.03,L,1.62,.2,AS,'stone')}
   if(L>5.6&&y1>8&&y1<27.5){b.box(0,y1-.25,.1,L,.3,.45,tr,'stone').box(0,y1+.04,.2,L,.16,.7,tr,'stone')}
   if(ur&&L>12&&y1>19){const n=Math.floor((L-.5)/2.7);for(let i=0;i<=n;i++)b.box(-L/2+Math.min(L-.25,Math.max(.25,i*L/n)),4.62,.02,.5,y1-4.9,.28,ST3,'stone')}})};
 dress(UR,ST2,true);dress(AM,AS,false);
 // arcade of Amtshaus IV along Uraniastrasse, with a terrace on top
 const X0=32.3,X1=50.4,ZA=6.1,HA=8.9;b.at((X0+X1)/2,0,ZA,PI+.02,()=>{
  b.at(0,-.6,0,0,()=>b.arcade(0,0,0,5,(X1-X0)/5,HA+.6,.9,AS,'stone',.26));
  b.box(0,HA,-2.1,X1-X0+.5,.35,5.2,ST2,'stone').box(0,HA-.75,.05,X1-X0+.1,.22,.3,ST3,'stone');
  b.box(0,HA+.35,.25,X1-X0,.14,.28,ST2,'stone').box(0,HA+1.2,.25,X1-X0,.15,.34,ST2,'stone');for(let i=0;i<32;i++)b.cyl(-(X1-X0)/2+(i+.5)*(X1-X0)/32,HA+.49,.25,.1,.07,.71,ST2,'stone',6,true);
  for(let i=0;i<5;i++){const x=(i-2)*(X1-X0)/5;b.tube([[x,HA,-2.4],[x,HA-2.2,-2.4]],.025,IRON,'metal',5).sphere(x,HA-2.45,-2.4,.28,'#ffe2ae','glow',10)}});
 for(const x of[X0+.35,X1-.35])b.box(x,-1.5,8.4,.75,HA+1.5,4.2,AS,'stone');
 // tower shaft
 const mid=(p,k)=>[TC[0]+(p[0]-TC[0])*k,TC[1]+(p[1]-TC[1])*k],oct=k=>OCT.map(p=>mid(p,k)).reverse();
 b.prism(oct(1),19,22.1,ST,'stone').prism(oct(1.035),36.2,.4,ST2,'stone').prism(oct(1.06),36.6,.22,ST3,'stone').prism(oct(1.03),29.1,.35,ST2,'stone').prism(oct(1.05),40.55,.3,ST2,'stone');
 for(let i=0;i<8;i++){const p=OCT[i],q=OCT[(i+1)%8];
  b.at(p[0],0,p[1],Math.atan2(p[0]-TC[0],p[1]-TC[1]),()=>b.box(0,20,-.22,.95,16.2,.62,ST3,'stone'));
  const c=[(p[0]+q[0])/2-TC[0],(p[1]+q[1])/2-TC[1]],a=Math.atan2(c[0],c[1]),r=Math.hypot(...c);
  b.at(TC[0],0,TC[1],a,()=>{
   for(const x of[-1.05,1.05]){b.window(x,30.2,r,.85,2,{frame:ST2,bars:1});b.window(x,33.1,r,.85,2.5,{arch:'round',frame:ST2,bars:1})}
   b.window(0,25.6,r,.85,2.2,{frame:ST2,bars:1});
   // the bar below the dome: a ring of windows, warm after dark
   for(let k=-1;k<=1;k++)b.window(k*1.45,37.5,r,1.12,2.2,{frame:ST3,bars:1,mat:'glow',glass:'#4a3a26'});
   for(let k=0;k<5;k++)b.box((k-2)*1.05,35.75,r+.12,.26,.48,.34,ST3,'stone')})}
 // skirt roof, drum and gallery
 {const lo=OCT.map(p=>mid(p,1.13)),hi=OCT.map(p=>mid(p,.76));for(let i=0;i<8;i++){const j=(i+1)%8,A=lo[i],B=lo[j],C=hi[j],D=hi[i];b.face([[B[0],40.85,B[1]],[A[0],40.85,A[1]],[D[0],43.3,D[1]],[C[0],43.3,C[1]]].reverse(),TILE,'tile');b.face([[A[0],40.84,A[1]],[B[0],40.84,B[1]],[TC[0],40.84,TC[1]]].reverse(),ST2,'stone')}}
 b.at(TC[0],0,TC[1],0,()=>{b.cyl(0,42.4,0,RD-.05,RD-.05,2.8,ST,'stone',48).cyl(0,43.25,0,RD+.22,RD+.22,.2,ST2,'stone',48).lathe(0,44.95,0,[[RD-.1,0],[RD+.3,.1],[RD+.36,.3],[RD+.1,.42],[RD-.6,.42]],'#8d8a78','stone',48);
  b.ring(16,RD-.05,()=>b.box(0,43.65,0,.82,1.05,.12,ST2).box(0,43.75,.03,.62,.85,.1,'#33434d','glass'))});
 // corner turret: a ball on its cap
 b.cyl(-3.1,27,-1.05,.05,.03,1.5,IRON,'metal',6).sphere(-3.1,27.75,-1.05,.2,'#d9a93c','matte',10);
 b.at(-3.1,0,-1.05,0,()=>{for(const a of[90,132])b.at(0,0,0,a*PI/180,()=>{for(const y of[2,6.1,9.5,12.9,16.3,20.8])b.window(0,y,1.04,.4,1.4,{frame:ST2,bars:0})});for(const y of[4.35,19.4,23.3])b.cyl(0,y,0,1.24,1.24,.28,ST2,'stone',16)});
 // iron railings on the outer edges of the Lindenhofstrasse bridge
 b.railing([[49.85,7.1,5],[50.4,6.85,-8],[51.2,6.6,-26]],1.05,IRON,1.8,3).railing([[65.2,6.75,5],[65.7,6.1,-8],[66.3,5.2,-26]],1.05,IRON,1.8,3);
 // lettering and the way in
 const no=UR.run.filter(r=>Math.abs(r[2]-3.1)<.15&&r[3]>15)[0];
 b.at(no[0],0,no[1],no[2],()=>{const s=no[3]/5,o={color:'#4a3a22',font:'Georgia,serif',weight:700};
  b.text('URANIA',0,5.12,.24,{...o,size:.5});
  b.text('Urania-Sternwarte\nerbaut 1905–1907\nArchitekt Gustav Gull',s*1.5,1.75,.09,{size:.1,color:'#2e2618',bg:'#c2a25a',font:'Georgia,serif'});
  for(const i of[-1.5,-.5,.5,1.5])b.at(s*i,2.75,.1,0,()=>{b.box(0,0,.16,.06,.06,.4,IRON,'metal').cyl(0,-.1,.4,.1,.17,.42,'#ffd99a','glow',8).cone(0,.32,.4,.24,.2,IRON,'metal',8)});
  for(const i of[-2,-1,0]){const x=s*i,w=1.45;b.face([[x-w,2.75,1.35],[x+w,2.75,1.35],[x+w,3.35,.2],[x-w,3.35,.2]],'#7c2027').face([[x-w,3.33,.2],[x+w,3.33,.2],[x+w,2.73,1.35],[x-w,2.73,1.35]],'#5d181e').box(x,2.5,1.35,2*w,.26,.03,'#7c2027')}});
 const G=b.build();
 // the turning dome: a half sphere drawn around the x axis, so the slit is one open band
 const cap=(R,x0,x1,t0,t1,nx,nt,inside)=>{const a=[],P=(x,t)=>{const c=Math.sqrt(Math.max(0,R*R-x*x));return[x,Math.sin(t)*c,Math.cos(t)*c]};for(let i=0;i<nx;i++)for(let j=0;j<nt;j++){const f=u=>x0<-1&&x1<0?-R*Math.cos(u*Math.acos(-x1/R)):x1>1&&x0>0?R*Math.cos((1-u)*Math.acos(x0/R)):x0+(x1-x0)*u,A=f(i/nx),B=f((i+1)/nx),s=t0+(t1-t0)*j/nt,e=t0+(t1-t0)*(j+1)/nt,q=[P(A,s),P(B,s),P(B,e),P(A,e)];if(inside)q.reverse();a.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(a.flat()),3));const n=new Float32Array(a.flatMap(p=>p.map(v=>v/R*(inside?-1:1))));g.setAttribute('normal',new THREE.BufferAttribute(n,3));return g};
 const d=new kit.Builder(),back=1.95;
 for(const[R,c,m,ins]of[[RD,COP,'copper',false],[RD-.12,'#45170f','glow',true]]){d.geo(cap(R,-R,-SLIT,0,PI,9,24,ins),c,m);d.geo(cap(R,SLIT,R,0,PI,9,24,ins),c,m);d.geo(cap(R,-SLIT,SLIT,back,PI,2,14,ins),c,m)}
 for(const sx of[-1,1]){const p=[],r=Math.sqrt(RD*RD-SLIT*SLIT)+.05;for(let i=0;i<=18;i++){const t=i/18*back;p.push([sx*(SLIT+.05),Math.sin(t)*r,Math.cos(t)*r])}d.tube(p,.09,COP2,'copper',5,true)}
 for(let i=0;i<20;i++){const a=(i+.5)/20*PI*2;if(Math.abs(Math.sin(a)*RD)<SLIT+.3&&Math.cos(a)>0)continue;const p=[];for(let k=0;k<=8;k++){const e=k/8*1.36;p.push([Math.sin(a)*Math.cos(e)*(RD+.02),Math.sin(e)*(RD+.02),Math.cos(a)*Math.cos(e)*(RD+.02)])}d.tube(p,.045,COP2,'copper',4,true)}
 // refractor on its mount, in red working light
 d.cyl(0,-1.6,-.3,.45,.3,2.3,'#241a18','glow',10).sphere(0,.9,-.3,.5,'#241a18','glow',12);
 d.at(0,1.1,-.1,0,()=>d.cyl(0,-2,0,.2,.3,5,'#8a7468','glow',14).cyl(0,2.6,0,.36,.36,.6,'#8a7468','glow',14).cyl(.42,-1.6,0,.07,.07,2.6,'#6b4a1c','glow',8),1,.9);
 d.sphere(-1.6,.5,-3.6,.22,'#c02a18','glow',8).sphere(1.6,.5,-3.6,.22,'#c02a18','glow',8);
 const D=d.build(),s=new kit.Builder();s.geo(cap(RD+.13,-SLIT-.14,SLIT+.14,0,back+.08,3,18,false),COP,'copper');s.geo(cap(RD+.1,-SLIT-.14,SLIT+.14,0,back+.08,3,18,true),COP2,'copper');
 const Sh=s.build();D.add(Sh);D.position.set(TC[0],YD,TC[1]);D.scale.y=5.4/RD;D.rotation.y=PI*.9;G.add(D);G.userData.dome=D;G.userData.shutter=Sh;G.userData.open=kit.U.night.value>.5?1:0;return G},
update(dt,ctx,obj){const u=(obj?.userData?.dome?obj:obj?.children?.find(c=>c.userData.dome))?.userData;if(!u)return;const n=ctx.kit?.U?.night?.value??((ctx.time.hour<6.5||ctx.time.hour>19.5)?1:0),want=n>.5?1:0;
 u.open+=Math.max(-dt*.08,Math.min(dt*.08,want-u.open));u.shutter.rotation.x=-u.open*1.12;if(u.open>.5)u.dome.rotation.y+=dt*.02}};
