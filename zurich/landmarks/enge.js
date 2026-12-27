// Kirche Enge (Alfred Friedrich Bluntschli, 1892–94). Origin = centre of the dome, +x = entrance side (towards the lake), y 0 = church terrace.
// Plan, eaves, ridges, dome and tower heights: official 3D model. Roof colours: aerial picture (slate, eight copper ribs, copper cap and gilt ball on the campanile).
const PI=Math.PI,ST='#d8cbad',TR='#e7ddc6',SH='#b9ab8e',GN='#8d8c86',SL='#4a4c52',CU='#6fa592',GO='#e6b545',OAK='#5b3f29',DK='#2a2d30';
export default{id:'enge',name:'Kirche Enge',x:-580.3,z:1182.7,y:29.9,rot:.074,radius:1800,hide:[{id:'F5E1066C'}],clear:[{x:-552,z:1181,r:7}],
build(ctx,kit){const b=new kit.Builder(),C=Math.cos(.074),S=Math.sin(.074),gy=(u,v)=>{const h=ctx.world.terrain(-580.3+u*C+v*S,1182.7-u*S+v*C)-29.9;return Number.isFinite(h)?Math.max(-14,Math.min(3,h)):0};
 const arch=(x,y,w,h,g=0)=>{const W=w/2+g,p=[[x-W,y-g],[x+W,y-g]];for(let i=0;i<=12;i++){const a=i/12*PI;p.push([x+Math.cos(a)*W,y+h-w/2+Math.sin(a)*W])}return p};
 // arched window with moulded frame, keystone and sill
 const win=(x,y,z,w,h)=>{b.slab(arch(x,y,w,h,.28),z+.12,.14,TR,'stone',[arch(x,y,w,h)]).slab(arch(x,y,w,h,.02),z+.03,.03,'#3c4a55','glass').box(x,y-.5,z+.16,w+.8,.24,.36,TR,'stone').box(x,y+h-.06,z+.14,.34,.52,.26,TR,'stone');
  for(const s of[-1,1])b.box(x+s*w*.17,y,z+.06,.07,h-w*.12,.06,DK);for(let q=.9;q<h-w/2+.1;q+=.9)b.box(x,y+q,z+.06,w,.05,.05,DK)};
 const oculus=(x,y,z,r)=>b.torus(x,y,z+.06,r,.16,TR,'stone',24).at(x,y,z+.03,0,()=>b.geo(new kit.THREE.CircleGeometry(r,24),'#3c4a55','glass'));
 const pil=(x,y,z,w,h,d=.28)=>b.box(x,y,z+d/2,w,h,d,TR,'stone').box(x,y,z+d/2+.04,w+.22,.5,d+.12,SH,'stone').box(x,y+h-.55,z+d/2+.04,w+.18,.2,d+.1,TR,'stone').box(x,y+h-.28,z+d/2+.06,w+.36,.28,d+.2,TR,'stone');
 // gable front of one arm: half width a, wall face at z=0
 const front=(a,o={})=>{const E=14.8,R=18.9;b.box(0,-4,.1,2*a+.3,5.3,.5,GN,'stone').box(0,1.3,.12,2*a+.5,.22,.5,TR,'stone').box(0,6.9,.1,2*a+.1,.35,.4,TR,'stone');
  for(let y=1.9;y<6.8;y+=.62)for(const s of[-1,1])b.box(s*(a-.62),y,.1,1.2,.55,.3,TR,'stone');
  for(const s of[-1,1]){pil(s*(a-.6),7.25,0,.95,6.5);pil(s*(a-2.05),7.25,0,.8,6.5)}
  b.box(0,13.75,.16,2*a+.4,.5,.5,TR,'stone').box(0,14.25,.26,2*a+.9,.3,.8,TR,'stone').box(0,14.55,.36,2*a+1.4,.28,1.1,TR,'stone');
  b.slab([[-a,E],[a,E],[0,R-.1]],.02,.5,ST,'stone');const L=Math.hypot(a+.6,R-E);for(const s of[-1,1])b.at(s*(a+.6)/2,(E+R)/2+.02,.3,0,()=>b.box(0,-.05,0,L+.1,.36,1.1,TR,'stone').box(0,-.3,-.12,L-.4,.26,.75,SH,'stone'),1,0,-s*Math.atan2(R-E,a+.6));
  oculus(0,16.2,.03,.72);b.box(0,R+.1,.3,.7,.8,.7,TR,'stone').sphere(0,R+1.2,.3,.34,TR,'stone',10);
  if(!o.plain){for(const x of[-2.35,0,2.35]){win(x,8,0,x?1.45:1.75,x?4.2:5.1)}for(const x of o.low||[-3.6,0,3.6])win(x,2.5,0,1.3,3)}};
 // ---- body: Greek cross with slate roofs
 b.box(0,-4,0,35.1,18.8,14.7,ST,'stone').box(0,-4,0,15.6,18.8,29.3,ST,'stone').box(0,0,0,16,19.4,16,ST,'stone').box(0,19.2,0,16.7,.45,16.7,TR,'stone').box(0,18.6,0,16.3,.3,16.3,TR,'stone');
 b.gable(0,14.83,0,35,4,14.7,SL,'tile',.45,ST);b.at(0,0,0,PI/2,()=>b.gable(0,14.85,0,29.2,4,15.5,SL,'tile',.45,ST));
 b.hip(0,19.65,0,16.2,1.1,16.2,SL,'tile',.1,12);
 b.at(0,0,14.65,0,()=>front(7.8)).at(0,0,-14.65,PI,()=>front(7.8)).at(17.55,0,0,PI/2,()=>front(7.35,{low:[]})).at(-17.55,0,0,-PI/2,()=>front(7.35,{plain:1}));
 for(const v of[-1,1]){for(const s of[-1,1]){if(s<0&&v<0)continue;b.box(s*9,-4,v*11.1,2.5,12.9,7.2,ST,'stone').box(s*9.15,8.9,v*11.1,2.9,.35,7.7,TR,'stone');b.at(s*7.8,9.25,v*11.1,s>0?PI/2:-PI/2,()=>b.face([[-3.8,0,2.7],[3.8,0,2.7],[3.8,1.7,0],[-3.8,1.7,0]],SL,'tile'));
   b.at(s*10.25,0,v*11.1,s*PI/2,()=>{win(0,3,0,1.4,3.6);b.box(0,-4,.1,7.4,5.3,.4,GN,'stone')}).at(s*9,0,v*14.7,v>0?0:PI,()=>win(0,3,0,1,3.2))}
  // side walls of the long arm
  b.at(0,0,v*7.35,v>0?0:PI,()=>{for(const x of[-13.9,13.9]){if(v<0&&x>0)continue;win(x,7.6,0,1.9,4.9);b.box(x,-4,.1,6.9,5.3,.4,GN,'stone').box(x,6.7,.1,7,.35,.4,TR,'stone').box(x,14.3,.25,7,.5,.7,TR,'stone')}if(v<0){win(-13.9,2.4,0,1.4,3)}})}
 // sacristy on the hill side
 b.box(-18.4,-4,0,1.7,18.3,9.8,ST,'stone').box(-18.4,14.3,0,2.1,.4,10.3,TR,'stone');b.at(-19.25,0,0,-PI/2,()=>{for(const x of[-2.8,0,2.8]){win(x,7.4,0,1.3,4.4);win(x,2.4,0,1.1,2.8)}b.box(0,-4,.1,9.9,5.3,.4,GN,'stone').box(0,6.5,.1,9.9,.3,.36,TR,'stone')});
 // ---- drum and dome
 b.cyl(0,20,0,7.15,7.15,6.2,ST,'stone',48).cyl(0,20.2,0,7.5,7.5,.7,TR,'stone',48).cyl(0,25.35,0,7.4,7.4,.3,TR,'stone',48).lathe(0,25.65,0,[[7.2,0],[7.5,.15],[7.85,.45],[7.85,.7],[7.2,.75]],TR,'stone',48);
 b.ring(16,7.15,i=>{win(0,21.5,-.06,1.35,3.2)},PI/16);b.ring(16,7.13,()=>pil(0,20.9,0,.5,4.45,.3));
 const P=[[7.12,26.35],[7.1,27.3],[6.88,28.7],[6.35,30.2],[5.5,31.7],[4.4,33],[3.35,33.85]];b.lathe(0,0,0,P,SL,'tile',48);
 for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2;b.tube(P.map(([r,y])=>[Math.sin(a)*(r+.04),y,Math.cos(a)*(r+.04)]),.2,CU,'copper',6,true);
  const c=i/8*PI*2;b.at(Math.sin(c)*6.55,28.9,Math.cos(c)*6.55,c,()=>b.box(0,0,.05,.8,1,.8,CU,'copper').box(0,.15,.47,.45,.6,.04,DK).cyl(0,.9,0,.5,.5,.1,CU,'copper',8))}
 // viewing platform and lantern
 b.cyl(0,33.75,0,3.5,3.7,.3,CU,'copper',32);const ring=[];for(let i=0;i<=20;i++){const a=i/20*PI*2;ring.push([Math.sin(a)*3.5,34.05,Math.cos(a)*3.5])}b.railing(ring,1.05,'#39443f',1.1,3);
 b.cyl(0,34,0,1.35,1.35,4,'#39434a','glass',16).ring(8,1.62,()=>b.box(0,34,0,.42,3.9,.5,TR,'stone')).ring(8,1.5,()=>b.slab([[-.66,3],[.66,3],[.66,4],[-.66,4]].map(p=>[p[0],p[1]+34]),.1,.3,TR,'stone',[arch(0,35.6,.7,1.95).slice(0).map(p=>[p[0],Math.max(37.01,p[1])])].filter(()=>false)),PI/8);
 b.lathe(0,37.9,0,[[1.75,0],[2.15,.3],[2.15,.55],[1.8,.6]],TR,'stone',24).lathe(0,38.5,0,[[1.85,0],[1.75,.7],[1.25,1.6],[.5,2.3],[.28,3]],CU,'copper',24).sphere(0,41.9,0,.45,GO,'gold',14).cyl(0,42.2,0,.05,.04,1.8,GO,'gold',6).box(0,43.2,0,.07,.08,.8,GO,'gold');
 // ---- campanile in the north-west corner
 b.at(-12.74,0,-9.42,0,()=>{const H=3.3;b.box(0,-4,0,6.6,37.4,6.6,ST,'stone').box(0,-4,0,7.2,5.4,7.2,GN,'stone').box(0,1.4,0,7.1,.3,7.1,TR,'stone');
  for(const y of[9,20,28.2])b.box(0,y,0,7,.4,7,TR,'stone').box(0,y+.4,0,6.8,.2,6.8,SH,'stone');
  b.box(0,33.2,0,7.1,.45,7.1,TR,'stone').box(0,33.65,0,6.7,.9,6.7,ST,'stone').box(0,34.5,0,3,8,3,DK,'matte');
  for(let k=0;k<4;k++)b.at(0,0,0,k*PI/2,()=>{for(const s of[-1,1]){b.box(s*(H-.35),1.7,H+.02,.75,31.5,.22,TR,'stone')}for(const y of[4,12.5,23])win(0,y,H,.75,y<5?2.6:3.4);
   b.clock(0,30.9,H+.1,1.25,{face:'#efe9da',mark:'#2a2a2a',hand:'#1d1d1d'}).torus(0,30.9,H+.06,1.32,.14,TR,'stone',28);
   // open belfry: three arches on slim columns
   const o=[-1.62,0,1.62].map(x=>arch(x,35.4,1.25,5));b.slab([[-H,34.4],[H,34.4],[H,42.6],[-H,42.6]],H,.6,ST,'stone',o);for(const x of[-1.62,0,1.62])b.slab(arch(x,35.4,1.25,5,.17),H+.07,.09,TR,'stone',[arch(x,35.4,1.25,5)]);
   for(const x of[-.81,.81])b.column(x,34.6,H+.12,.15,5.3,TR);b.balustrade(0,34.55,H+.1,5.4,.9,TR,.4);for(let i=0;i<11;i++)b.box(-3.2+i*.64,42.35,H+.25,.3,.42,.5,TR,'stone')});
  b.sphere(0,37.5,0,.1,GO,'metal',6);
  b.box(0,42.75,0,7.7,.35,7.7,TR,'stone').box(0,43.1,0,8.1,.3,8.1,TR,'stone').box(0,43.4,0,7.5,.5,7.5,CU,'copper');for(const s of[-1,1])for(const t of[-1,1])b.box(s*3.3,43.9,t*3.3,.6,.7,.6,TR,'stone').sphere(s*3.3,44.9,t*3.3,.33,CU,'copper',10);
  b.cyl(0,43.8,0,3.3,3.3,1.7,ST,'stone',32).lathe(0,45.4,0,[[3.3,0],[3.6,.15],[3.6,.4],[3.35,.45]],TR,'stone',32).ring(8,3.3,()=>oculus(0,44.75,0,.36));
  const T=[[3.35,45.85],[3.25,46.8],[2.9,48],[2.35,49.2],[1.6,50.3],[.8,51],[.42,51.5],[.3,52.6]];b.lathe(0,0,0,T,CU,'copper',32);for(let i=0;i<16;i++){const a=i/16*PI*2;b.tube(T.slice(0,6).map(([r,y])=>[Math.sin(a)*r,y,Math.cos(a)*r]),.07,'#86b8a5','copper',4,true)}
  b.sphere(0,52.95,0,.5,GO,'gold',16).cyl(0,53.3,0,.07,.04,3.3,GO,'gold',6).box(0,55.3,0,1.2,.1,.08,GO,'gold')});
 // ---- entrance porch
 b.at(17.7,0,0,PI/2,()=>{const D=6.35,o=[arch(0,0,2.9,6.1)];b.box(0,-5,D/2,8.2,5,D+.2,GN,'stone').slab([[-3.9,-.01],[3.9,-.01],[3.9,8.6],[-3.9,8.6]],D,.8,ST,'stone',[arch(0,.02,2.9,6.1)]).slab(arch(0,.02,2.9,6.1,.3),D+.08,.1,TR,'stone',[arch(0,.02,2.9,6.1)]);
  for(const s of[-1,1]){for(const x of[2.15,3.35])b.box(s*x,0,D+.4,.95,1.1,.85,GN,'stone').column(s*x,1.1,D+.4,.3,6.45,'#b3aca3');b.at(s*3.9,0,D/2,s*PI/2,()=>b.slab([[-3,0],[3,0],[3,8.6],[-3,8.6]],0,.6,ST,'stone',[arch(0,.7,2.2,5.2)]).slab(arch(0,.7,2.2,5.2,.22),.07,.1,TR,'stone',[arch(0,.7,2.2,5.2)]).balustrade(0,.02,-.3,2.2,.95,TR))}
  b.box(0,7.6,D/2+.25,8.3,.5,D+1,TR,'stone').box(0,8.1,D/2+.3,8.7,.25,D+1.3,TR,'stone').box(0,8.35,D/2+.35,9.1,.22,D+1.6,TR,'stone');
  b.at(0,0,D/2+.3,PI/2,()=>b.gable(0,8.6,0,D+1,2.15,8.6,CU,'copper',.25,TR));b.slab([[-3.3,8.85],[3.3,8.85],[0,10.3]],D+.86,.1,SH,'stone').sphere(0,11.1,D+.6,.3,TR,'stone',10).torus(0,9.35,D+.88,.32,.07,TR,'stone',16);
  // doors
  b.slab(arch(0,.02,2.6,5.2,.35),.16,.16,TR,'stone').slab(arch(0,.02,2.6,5.2),.2,.1,'#3c4a55','glass').box(0,.02,.2,2.6,3.5,.16,OAK,'wood').box(0,.02,.3,.06,3.5,.05,'#3a281a');for(const s of[-1,1]){for(const y of[.35,1.95])b.box(s*.65,y,.3,.9,1.3,.05,'#765336','wood');b.box(s*.18,1.6,.36,.05,.4,.06,GO,'gold')}
  b.tube([[0,7.5,D/2],[0,5.6,D/2]],.03,DK).sphere(0,5.35,D/2,.28,'#ffe0a0','glow',12);b.text('KIRCHE ENGE',0,7.86,D+.77,{size:.3,color:'#6a5d47',font:'Georgia,serif',weight:600})});
 // ---- the wide stairs towards the lake: one flight, a landing, then two arms
 const y1=-3.7,U=24.2,N=22,run=.37,U2=U+N*run;b.at(U2,y1,0,PI/2,()=>{for(let i=0;i<N;i++){const w=10.4-i*.13;b.box(0,-3,-i*run-run/2,w,3+(i+1)*3.7/N,run+.01,i%2?'#bcb7aa':'#c6c1b4','stone')}});
 for(const s of[-1,1]){for(let i=0;i<4;i++){const u=U+1+i*2.05,y=-(i+.5)*3.7/4,v=s*(4.45+i*.3);b.box(u,y-4,v,2.06,4.75,.6,ST,'stone').box(u,y+.75,v,2.1,.16,.8,TR,'stone')}
  b.box(U+.1,-3,s*4.4,.95,4.5,.95,ST,'stone').box(U+.1,1.5,s*4.4,1.2,.2,1.2,TR,'stone').box(U2+.1,y1-6,s*5.6,1,7.5,1,ST,'stone').box(U2+.1,y1+1.5,s*5.6,1.25,.2,1.25,TR,'stone');
  for(const[u,y,v]of[[U+.1,1.7,4.4],[U2+.1,y1+1.7,5.6]])b.cyl(u,y,s*v,.06,.05,2.3,'#2f3a36','metal',8).sphere(u,y+2.5,s*v,.27,'#fff0c8','glow',12).cone(u,y+2.72,s*v,.2,.25,'#2f3a36','metal',8);
  // arms along the slope
  b.at(U2+2,y1,s*5.3,s>0?0:PI,()=>{for(let i=0;i<24;i++)b.box(0,-(i+1)*.17-4,i*.36+.18,3.4,4,.37,i%2?'#bcb7aa':'#c6c1b4','stone');for(let i=0;i<4;i++)if(gy(U2+3.95,s*(5.3+i*2.16+1.08))<y1-(i+.5)*1.02+.5)b.box(s*1.95,-(i+.5)*1.02-4,i*2.16+1.08,.5,4.8,2.17,ST,'stone').box(s*1.95,-(i+.5)*1.02+.8,i*2.16+1.08,.7,.14,2.2,TR,'stone')});
  // parapet of the terrace
  b.at(U+.2,0,s*10.4,PI/2,()=>{const g=Math.min(gy(U,s*6),gy(U,s*15),0);b.box(0,g-3,0,11,3.1-g,.6,GN,'stone').balustrade(0,.1,0,11,.95,TR,.42)})}
 b.box(U2+2,y1-7,0,4.05,7,11.2,'#c1bcaf','stone');b.at(U2+4,y1,0,PI/2,()=>b.balustrade(0,0,0,11.2,.95,TR,.4));
 return b}};
