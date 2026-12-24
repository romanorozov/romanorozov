// Predigerkirche, Zürich. Local axes follow the church: +x towards the choir (east-north-east), +z towards Predigerplatz (south).
// Corners, eaves, ridges, buttress positions and the tower's gables come from the official 3D model, turned into these axes.
const ROT=.4856,CA=Math.cos(ROT),SA=Math.sin(ROT),X0=593,Z0=-96,Y0=8.72,PI=Math.PI;
const W='#ece8dd',W2='#dcd6c8',CH='#d3cbb9',S='#b5ab95',S2='#9b927d',S3='#c4baa4',TILE='#75503f',TILE2='#5f4033',CU='#7fa394',CU2='#5f8677',GOLD='#e9b949',OAK='#573a26',GL='#39464f',LIT='#4a4239',DARK='#262a2b',IRON='#2e3336';
export default{id:'predigerkirche',name:'Predigerkirche',x:X0,z:Z0,y:Y0,rot:ROT,radius:1800,hide:[{id:'464C6B1E'},{id:'95EF36B0'}],clear:[{x:577.6,z:-64.3,r:1}],
build(ctx,kit){
 const b=new kit.Builder(),B=-5;
 const gy=(u,v)=>{const x=X0+u*CA+v*SA,z=Z0-u*SA+v*CA;const h=ctx?.world?.terrain?.(x,z);return Number.isFinite(h)?h-Y0:0};
 // a face turned so that it looks towards d
 const F=(q,d,col,mat)=>{const[a,c,e]=q,u=c.map((v,i)=>v-a[i]),w=e.map((v,i)=>v-a[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];b.face(n[0]*d[0]+n[1]*d[1]+n[2]*d[2]<0?[...q].reverse():q,col,mat)};
 const roof=(q,col=TILE)=>{F(q,[0,1,0],col,'tile');F(q.map(p=>[p[0],p[1]-.14,p[2]]),[0,-1,0],'#4a3b30','wood')};
 const block=(x0,x1,z0,z1,y0,y1,col,mat='matte')=>b.box((x0+x1)/2,y0,(z0+z1)/2,x1-x0,y1-y0,z1-z0,col,mat);
 const pipe=(x,z,y0,y1)=>{b.tube([[x,y0,z],[x,y1,z]],.055,'#7a5a45','metal',6)};
 // tall Gothic window of two lights with tracery; origin at the sill
 const lancet=(w,h,frame=S3,louvre,dim)=>{b.window(0,0,0,w,h,{arch:'gothic',frame,sill:null,bars:1,glass:louvre?DARK:dim?GL:LIT,mat:louvre?'matte':dim?'paint':'glow',depth:.26});
  const t=h-w*.8;b.box(0,t-.1,.1,w,.12,.12,frame,'stone');b.torus(0,t+w*.33,.1,w*.17,.05,frame,'stone',14);
  for(const s of[-1,1]){b.torus(s*w/4,t-w*.1,.09,w*.2,.045,frame,'stone',10,PI)}
  if(louvre){const n=Math.floor((t-.3)/.55);for(let i=0;i<n;i++)for(const s of[-1,1])b.at(s*w/4,.35+i*.55,.12,0,()=>b.box(0,0,0,w/2-.12,.05,.3,'#6d6a5f','wood'),1,.6)}
  else for(let y=1.4;y<t-.6;y+=1.4)b.box(0,y,.06,w,.05,.05,'#5b5a52','metal');
  b.at(0,-.32,.12,0,()=>b.box(0,0,0,w+.5,.22,.4,S,'stone'))};
 const round=(w,h)=>{b.window(0,0,0,w,h,{arch:'round',frame:S3,sill:S,bars:2,glass:LIT,mat:'glow',depth:.18});for(let y=.7;y<h*.55;y+=.7)b.box(0,y,.05,w,.035,.04,'#5b5a52','metal')};
 // stepped buttress growing out along +z from a wall at z=0
 const buttress=(w,d,yTop,yMid,y0=B)=>{const p=(z0,z1,ya,yb,rise)=>{b.box(0,ya,(z0+z1)/2,w,yb-ya,z1-z0,S3,'stone');
   F([[-w/2-.08,yb+rise,z0],[w/2+.08,yb+rise,z0],[w/2+.08,yb-.05,z1+.12],[-w/2-.08,yb-.05,z1+.12]],[0,1,0],S2,'stone');
   for(const s of[-1,1])F([[s*w/2,yb-.05,z0],[s*w/2,yb-.05,z1],[s*w/2,yb+rise,z0]],[s,0,0],S3,'stone')};
  p(-.1,d*.68,y0,yTop,1.5);p(-.1,d,y0,yMid,1);b.box(0,y0,d/2,w+.24,gyB+.9-y0,d+.24,S,'stone')};
 let gyB=0;
 const door=(w,h,arch)=>{const H=w/2,o=[[-H,0],[H,0]],q=(k)=>{const p=[[-H-k,0],[H+k,0]];for(let i=0;i<=12;i++){const a=i/12*PI;p.push([Math.cos(a)*(H+k),h-H+Math.sin(a)*(H+k)])}return p};
  b.slab(q(.42),.3,.75,S3,'stone',[q(0).reverse()]);b.slab(q(.18),.38,.1,S,'stone',[q(.02).reverse()]);b.slab(q(-.01),.07,.06,OAK,'wood');
  b.box(0,0,.09,.05,h-H,.06,'#3c2718','wood');b.box(0,h-H-.06,.1,w,.14,.1,'#3c2718','wood');
  for(const s of[-1,1]){for(let j=0;j<2;j++)b.box(s*w/4,.3+j*(h-H-.4)/2,.09,w*.34,(h-H-.7)/2,.05,'#6b482f','wood');b.sphere(s*.14,1.05,.15,.05,GOLD,'gold',8);b.box(s*(H+.21),h-H-.1,.3,.52,.16,.2,S,'stone')}
  b.at(0,h-H+.1,.09,0,()=>{for(let i=1;i<6;i++){const a=i/6*PI;b.tube([[0,0,0],[Math.cos(a)*H*.94,Math.sin(a)*H*.94,0]],.02,IRON,'metal',4)}});
  b.box(0,h+.1,.34,.42,.62,.26,S,'stone')};

 // ---- nave: high white middle vessel, eaves 17, ridge 25.5
 const N0=-27.6,N1=10,rz=.25;
 block(N0,N1,-5.6,6.1,B,18.9,W);
 for(const[x,s]of[[N0,-1],[N1,1]])F([[x,18.85,-5.6],[x,18.85,6.1],[x,25.35,rz]],[s,0,0],W,'matte');
 roof([[N0-.35,25.5,rz],[N1+.1,25.5,rz],[N1+.1,17,7.65],[N0-.35,17,7.65]]);
 roof([[N0-.35,25.5,rz],[N1+.1,25.5,rz],[N1+.1,17,-7.5],[N0-.35,17,-7.5]]);
 b.tube([[N0-.4,25.52,rz],[N1,25.52,rz]],.16,TILE2,'tile',6);
 for(const[z,s]of[[6.1,1],[-5.6,-1]]){block(N0,N1,Math.min(z,z+s*.28),Math.max(z,z+s*.28),17.45,18,S3,'stone');b.tube([[N0,16.98,z+s*1.55],[N1,16.98,z+s*1.55]],.09,'#7a5a45','metal',6)}
 // barge boards of the west gable
 for(const z of[7.65,-7.5])b.tube([[N0-.33,25.42,rz],[N0-.33,16.95,z]],.13,S,'stone',4);
 const bays=[-22.6,-18.4,-14.05,-9.7,-5.4,-1.1];
 for(const u of bays){b.at(u,14,6.1,0,()=>round(1.25,2.6));if(u>-19)b.at(u,13.2,-5.6,PI,()=>round(1.25,3.2))}
 b.at(5.8,14.7,-5.6,PI,()=>round(1.25,2.2));

 // south aisle with its buttresses and the sloping walls that carry their push over the aisle roof
 block(-27.4,.6,6,11.8,B,7.25,W);roof([[-27.7,9.9,6.05],[.6,9.9,6.05],[.6,6.95,12.35],[-27.7,6.95,12.35]]);
 for(const x of[-27.4])F([[x,7.2,6],[x,7.2,11.8],[x,9.8,6.05]],[-1,0,0],W,'matte');
 b.tube([[-27.6,6.9,12.42],[.4,6.9,12.42]],.08,'#7a5a45','metal',6);
 gyB=gy(-12,14);block(-27.5,.6,11.7,11.92,B,gyB+.8,S,'stone');
 for(const u of[-20.55,-16.2,-11.85,-7.55,-3.2]){b.box(u,B,13,.95,7.1-B,2.4,W2,'matte');b.box(u,B,13.05,1.15,gyB+.8-B,2.55,S,'stone');
  const t=[[11.8,7],[14.35,7],[14.35,7.35],[11.8,8.2],[6,13.8],[6,9.8]];b.at(u-.42,0,0,-PI/2,()=>b.slab(t,0,.84,W2,'matte'));
  F([[u-.6,7.3,14.5],[u+.6,7.3,14.5],[u+.6,8.35,11.8],[u-.6,8.35,11.8]],[0,1,0],TILE,'tile');F([[u-.6,8.35,11.8],[u+.6,8.35,11.8],[u+.6,14,6],[u-.6,14,6]],[0,1,0],TILE,'tile')}
 for(const u of[-24.2,-18.4,-14.05,-9.7,-5.4,-1.1])b.at(u,1.9,11.8,0,()=>round(1.7,4.1));
 // low stair porch in the south-west corner
 block(-28.1,-26.3,10.5,14.4,B,3.3,W);roof([[-28.3,4.6,11.7],[-26.1,4.6,11.7],[-26.1,3.2,14.6],[-28.3,3.2,14.6]]);for(const x of[-28.1,-26.3])F([[x,3.25,11.7],[x,3.25,14.4],[x,4.55,11.7]],[x<-27?-1:1,0,0],W,'matte');
 b.at(-28.1,gy(-28.4,12.5)+.02,12.6,-PI/2,()=>door(1.15,2.4));

 // south transept-like chapel towards Predigerplatz, walls 10, ridge 15.1
 block(.5,11.1,5.9,15.1,B,10,W);const e=.45;
 roof([[5.8,15.1,6],[5.8,15.1,11.6],[.5-e,9.7,15.1+e],[.5-e,9.7,6]]);roof([[5.8,15.1,6],[5.8,15.1,11.6],[11.1+e,9.7,15.1+e],[11.1+e,9.7,6]]);roof([[5.8,15.1,11.6],[.5-e,9.7,15.1+e],[11.1+e,9.7,15.1+e]]);
 for(const s of[-1,1])b.tube([[5.8,15.1,11.6],[5.8+s*5.7,9.75,15.5]],.12,TILE2,'tile',6);b.tube([[5.8,15.12,6.2],[5.8,15.12,11.6]],.14,TILE2,'tile',6);
 b.box(5.8,9.35,15.12,10.8,.35,.3,S3,'stone');
 for(const s of[-1,1])for(let y=gy(5.8,15.5)+.5,i=0;y<9.2;y+=.62,i++)b.box(5.8+s*(5.3-(i%2?.32:.45)),y,15.08,i%2?.64:.9,.52,.16,S3,'stone');
 {const g=gy(5.8,15.6);gyB=g;block(.42,11.18,15,15.24,B,g+.5,S,'stone');b.at(5.8,g+.32,15.26,0,()=>door(1.7,3.2));b.steps(5.8,g-.3,16.2,3,3,.2,.36,S3);
  for(const s of[-1,1])b.at(5.8+s*3.2,3.2,15.1,0,()=>round(1.5,4.4));b.at(5.8,6.1,15.1,0,()=>round(1.2,2.3))}
 b.at(11.1,3.6,11,PI/2,()=>round(1.4,4));

 // north aisle, with the small gable near the choir
 block(-20,11,-11.4,-5.5,B,7.3,W);roof([[-20.4,9.8,-5.55],[11,9.8,-5.55],[11,7.05,-11.95],[-20.4,7.05,-11.95]]);F([[11,7.2,-11.4],[11,7.2,-5.5],[11,9.7,-5.55]],[1,0,0],W,'matte');
 b.tube([[-17.8,6.98,-12],[11,6.98,-12]],.08,'#7a5a45','metal',6);
 for(const u of[-16.5,-11.85,-7.7,-3.3,1.1])b.box(u,B,-11.7,.9,6.6-B,.75,W2,'matte');
 for(const u of[-14.2,-9.75,-5.5,-1.1])b.at(u,2,-11.4,PI,()=>round(1.6,3.9));
 block(3.8,7.3,-12.1,-5.6,B,8.9,W);F([[3.8,8.85,-12.1],[7.3,8.85,-12.1],[5.55,10.35,-12.1]],[0,0,-1],W,'matte');
 roof([[5.55,10.5,-12.45],[5.55,10.5,-5.6],[3.4,8.6,-5.6],[3.4,8.6,-12.45]]);roof([[5.55,10.5,-12.45],[5.55,10.5,-5.6],[7.7,8.6,-5.6],[7.7,8.6,-12.45]]);
 b.at(5.55,gy(5.5,-12.6)+.05,-12.1,PI,()=>door(1.4,2.9));b.at(5.55,5.2,-12.1,PI,()=>round(1.1,2.2));

 // west front: porch with the main door, tall window, round window in the gable
 block(-31.6,-27.5,-3.2,3.7,B,4.1,W);F([[-31.6,4.05,-3.2],[-31.6,4.05,3.7],[-31.6,6.75,.25]],[-1,0,0],W,'matte');
 roof([[-32,6.95,.25],[-27.5,6.95,.25],[-27.5,3.75,4.15],[-32,3.75,4.15]]);roof([[-32,6.95,.25],[-27.5,6.95,.25],[-27.5,3.75,-3.65],[-32,3.75,-3.65]]);
 for(const z of[4.15,-3.65])b.tube([[-31.98,6.88,.25],[-31.98,3.7,z]],.11,S,'stone',4);
 {const g=gy(-32.2,.25);b.at(-31.6,g+.18,.25,-PI/2,()=>{b.at(0,0,.13,0,()=>door(2.1,3.5));
   b.box(2.5,1.05,.06,1.5,.9,.09,'#40474a','paint');b.text('Predigerkirche',2.5,1.62,.125,{size:.15,color:'#f3efe4'});b.text('Reformierte Kirche Zürich',2.5,1.33,.125,{size:.085,color:'#d9d4c6',weight:400});
   for(const s of[-1,1]){b.box(s*1.95,2.5,.2,.05,.05,.4,IRON,'metal');b.cyl(s*1.95,2.1,.4,.08,.13,.32,'#ffd9a0','glow',6);b.cone(s*1.95,2.42,.4,.19,.16,IRON,'metal',6)}});
  b.box(-32.3,g-.8,.25,1.4,.95,4,S3,'stone');b.box(-33,g-.8,.25,.7,.8,4.6,S3,'stone');
  block(-31.7,-27.5,-3.3,3.8,B,g+.7,S,'stone');gyB=g;block(-27.72,-27.4,-5.6,11.8,B,g+.9,S,'stone')}
 b.at(N0,8.6,.25,-PI/2,()=>lancet(3,8.2));b.at(N0,20.2,.25,-PI/2,()=>{b.torus(0,0,.06,.85,.14,S3,'stone',28);b.at(0,0,.04,0,()=>b.cyl(0,-.02,0,.82,.82,.04,LIT,'glow',24),1,PI/2);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;b.torus(Math.cos(a)*.38,Math.sin(a)*.38,.08,.33,.045,S3,'stone',14)}});
 for(const z of[-3.9,4.4])b.at(N0,10,z,-PI/2,()=>round(1.1,3.4));

 // ---- choir: 1320s to 1350s Gothic, twice as tall as wide; eaves 24.2, ridge 33.7
 const hw=5.95,ap=[[10,hw],[35.75,hw],[39.2,2.45],[39.2,-2.3],[35.75,-hw],[10,-hw]],ex=.75,er=[[9.9,6.8],[35.95,6.8],[40.05,2.75],[40.05,-2.6],[35.95,-6.7],[9.9,-6.7]],R0=[9.9,33.7,.12],R1=[32.5,33.7,.12];
 b.prism(ap,B,24.9-B,CH,'matte');
 b.prism(ap.map(([x,z])=>[x>10?x+(x>39?.16:.08):x,z*1.028]),23.4,.42,S3,'stone');b.prism(ap.map(([x,z])=>[x>10?x+(x>39?.26:.12):x,z*1.045]),23.82,.35,S3,'stone');
 b.prism(ap.map(([x,z])=>[x>10?x+(x>39?.2:.1):x,z*1.033]),7.1,.28,S,'stone');
 const E=er.map(p=>[p[0],24.1,p[1]]);roof([R0,R1,E[1],E[0]]);roof([R0,R1,E[4],E[5]]);roof([R1,E[1],E[2]]);roof([R1,E[2],E[3]]);roof([R1,E[3],E[4]]);
 for(let i=0;i<5;i++)b.tube([E[i],E[i+1]].map(p=>[p[0],p[1]-.04,p[2]]),.1,'#7a5a45','metal',6);
 b.tube([[9.8,33.75,.12],R1],.18,TILE2,'tile',6);for(let i=1;i<5;i++)b.tube([R1,E[i]],.13,TILE2,'tile',6);
 b.lathe(32.5,33.7,.12,[[.2,0],[.12,.5],[.2,.8],[.04,1.2],[.03,2.4]],CU2,'copper',8);b.sphere(32.5,35.9,.12,.15,GOLD,'gold',10);
 // the gable over the nave roof
 F([[9.95,24.1,6.6],[9.95,24.1,-6.5],[9.95,33.55,.12]],[-1,0,0],CH,'matte');for(const z of[6.8,-6.7])b.tube([[9.88,33.65,.12],[9.88,24.05,z]],.14,S,'stone',4);
 const bu=[15.6,20.5,25.4,30.25];
 for(const s of[1,-1]){for(const u of bu){gyB=gy(u,s*7.6);b.at(u,0,s*hw,s>0?0:PI,()=>buttress(.95,1.7,20.3,8.1))}
  for(const u of[12.9,18.05,22.95,27.8,33])if(!(u<13&&s>0))b.at(u,8.4,s*hw,s>0?0:PI,()=>lancet(u<13?1.9:2.3,13.2));pipe(11.2,s*(hw+.12),s>0?9:7,23.4)}
 b.at(12.9,11.2,hw,0,()=>lancet(1.8,10.4));
 // five-sided end: buttresses on the corners, three-window view towards Chorgasse
 for(const[x,z,a]of[[35.75,hw,PI/8],[39.2,2.45,3*PI/8],[39.2,-2.3,5*PI/8],[35.75,-hw,7*PI/8]]){gyB=gy(x+Math.sin(a)*1.7,z+Math.cos(a)*1.7);b.at(x,0,z,a,()=>buttress(.95,1.75,20.3,8.1))}
 b.at(39.2,8.4,.07,PI/2,()=>lancet(2.5,13.2));
 for(const s of[1,-1]){const x=(35.75+39.2)/2,z=s*(hw+2.38)/2,a=Math.atan2(hw-2.4,3.45);b.at(x,8.4,z,s>0?Math.PI/2-a+0:Math.PI/2+a,()=>lancet(2.4,13.2))}

 // ridge turret of the choir, tip at 55.8
 b.at(13.8,0,.15,0,()=>{const o=PI/8;b.box(0,31.6,0,2.3,1.9,2.3,CU2,'copper');b.cyl(0,33.4,0,1.15,1.05,.35,CU,'copper',8);b.cyl(0,33.7,0,.55,.55,3.9,DARK,'matte',8);
  b.ring(8,.92,()=>{b.box(0,33.7,0,.17,4.1,.17,OAK,'wood');},o);b.ring(8,.86,()=>{b.box(0,33.75,0,.58,.95,.06,CU2,'copper');b.torus(0,37.35,0,.3,.05,CU2,'copper',10,PI)});
  b.cyl(0,37.7,0,1.12,1.3,.22,CU,'copper',8);b.lathe(0,37.9,0,[[1.38,0],[1.02,.6],[.78,1.6],[.6,3.6],[0.04,16]],CU,'copper',8);
  b.ring(8,1,()=>{b.at(0,38.1,0,0,()=>{b.face([[-.36,-.1,.16],[.36,-.1,.16],[0,1.1,.02]],CU2,'copper')})});
  b.cyl(0,53.6,0,.035,.02,2.6,GOLD,'gold',6);b.sphere(0,54.2,0,.2,GOLD,'gold',12)});

 // ---- tower of 1900: 7.6 m square, clock gables, needle-like copper helm, tip at 81.6
 const T='#bdb39c',T2='#a79d86';
 b.at(-23.7,0,-14.7,0,()=>{const h=3.72,g=gy(-24,-19);
  b.box(0,B,0,h*2,41.8-B,h*2,T,'stone');b.box(0,B,0,h*2+.7,g+1-B,h*2+.7,T2,'stone');b.box(0,g+1,0,h*2+.4,.22,h*2+.4,S3,'stone');
  for(const[y,k]of[[9.6,.34],[18.6,.34],[27.2,.38],[41.3,.55]]){b.box(0,y,0,h*2+k,.3,h*2+k,S3,'stone');b.box(0,y-.2,0,h*2+k*.5,.2,h*2+k*.5,T2,'stone')}
  // corner buttresses, thinner at every storey
  for(const sx of[-1,1])for(const sz of[-1,1]){for(const[y0,y1,w,p]of[[B,9.4,1.5,.62],[9.4,18.4,1.35,.46],[18.4,27,1.2,.32],[27,41.3,1.05,.18]])b.box(sx*(h+p-w/2),y0,sz*(h+p-w/2),w,y1-y0,w,S3,'stone');
   // corner pinnacles
   b.box(sx*3.45,41.6,sz*3.45,.95,2.6,.95,S3,'stone');b.box(sx*3.45,44.1,sz*3.45,1.15,.16,1.15,T2,'stone');b.at(sx*3.45,44.26,sz*3.45,0,()=>{b.geo(new kit.THREE.ConeGeometry(.62,3.4,4),S3,'stone',b._t(0,1.7,0).multiply(new kit.THREE.Matrix4().makeRotationY(PI/4)));b.sphere(0,3.4,0,.15,S,'stone',8)})}
  for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2,()=>{
   for(const s of[-1,1])b.at(s*1.32,28.4,h,0,()=>lancet(1.75,10.6,S3,true));
   b.at(0,20.4,h,0,()=>lancet(1.5,5,S3,false,true));b.at(0,11.6,h,0,()=>b.window(0,0,0,.8,4.4,{arch:'gothic',frame:S3,sill:S,bars:0,glass:GL,mat:'paint',depth:.24}));
   // blind arcade under the bells' floor
   for(let k=0;k<7;k++)b.torus((k-3)*.78,26.35,h+.03,.33,.07,S3,'stone',10,PI);
   // clock gable
   b.slab([[-3.15,41.6],[3.15,41.6],[0,50.2]],h+.2,.5,T,'stone');for(const s of[-1,1]){b.tube([[s*3.25,41.6,h+.08],[0,50.45,h+.08]],.2,S3,'stone',4);for(let k=1;k<7;k++)b.sphere(s*3.3*(1-k/7),41.75+8.75*k/7+.18,h+.08,.2,S3,'stone',6)}
   b.lathe(0,50.2,h+.08,[[.2,0],[.14,.5],[.34,.8],[.1,1.15],[.16,1.4],[0,1.7]],S3,'stone',8);
   b.torus(0,44.25,h+.24,1.5,.14,S3,'stone',32);b.clock(0,44.25,h+.27,1.42,{face:'#1f2c3a',mark:GOLD,hand:GOLD});b.window(0,46.5,h+.2,.62,1.5,{arch:'gothic',frame:S3,sill:null,bars:0,glass:DARK,mat:'matte'});
   const c=h+.05;for(const s of[-1,1])F([[s*c,41.7,c-.2],[0,50.1,c-.25],[0,50.1,0]],[0,1,0],CU2,'copper')});
  // helm
  const y0=45,H=81.6-y0,r=3.15,TH=kit.THREE,cg=new TH.ConeGeometry(r,H,8,1,true).toNonIndexed();cg.computeVertexNormals();b.geo(cg,CU,'copper',new TH.Matrix4().makeRotationY(PI/8).setPosition(0,y0+H/2,0));
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8;b.tube([[Math.sin(a)*r,y0,Math.cos(a)*r],[0,81.6,0]],.075,CU2,'copper',5)}
  for(const[y,s]of[[53.6,1],[61.5,.68]])for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2+(s<1?PI/4:0),()=>{const z=(81.6-y)*r/H*.93;b.at(0,y,z,0,()=>{b.box(0,0,0,.8,.95,.75,CU2,'copper');b.box(0,.12,.39,.5,.7,.02,DARK,'matte');b.face([[-.5,.9,.45],[.5,.9,.45],[0,2.1,.4]],CU2,'copper');for(const q of[-1,1])F([[q*.5,.9,.45],[0,2.1,.45],[0,2.1,-.35],[q*.5,.9,-.35]],[q,1,0],CU,'copper')},s)});
  b.lathe(0,80.4,0,[[.14,0],[.3,.35],[.12,.8],[.05,1.3],[.035,4]],CU2,'copper',8);b.sphere(0,82.2,0,.36,GOLD,'gold',14);
  b.at(0,84.2,0,.7,()=>{b.slab([[-.75,.1],[-.5,.05],[-.2,-.1],[.2,-.1],[.45,.12],[.62,.42],[.8,.46],[.62,.6],[.45,.62],[.35,.35],[-.2,.25],[-.5,.65],[-.8,.7],[-.9,.4]],.025,.05,GOLD,'gold')});
  // door at the tower's foot, towards Zähringerplatz
  b.at(-h-.38,gy(-28,-14.7)+.1,0,-PI/2,()=>door(1.5,3))});
 // stair house between tower and north aisle
 block(-20,-17.8,-16.6,-11.2,B,9.6,T,'stone');roof([[-20,11,-16.95],[-20,11,-11.2],[-17.4,9.4,-11.2],[-17.4,9.4,-16.95]]);F([[-20,9.55,-16.6],[-17.8,9.55,-16.6],[-20,10.95,-16.6]],[0,0,-1],T,'stone');
 for(const y of[1.8,5.2])b.at(-18.8,y,-16.6,PI,()=>b.window(0,0,0,.55,1.7,{arch:'gothic',frame:S3,bars:0,glass:GL,mat:'paint'}));
 // fountain under the trees of Predigerplatz: eight-sided stone basin, pillar with two spouts
 b.at(-28.42,gy(-28.42,20.85),20.85,.3,()=>{const o=(r,n=8)=>[...Array(n)].map((_,i)=>{const a=(i+.5)/n*PI*2;return[Math.cos(a)*r,Math.sin(a)*r]});
  b.prism(o(1.75),-.6,.68,S2,'stone');b.prism(o(1.3),.08,.62,S3,'stone',[o(1.12).reverse()]);b.prism(o(1.4),.7,.13,S,'stone',[o(1.1).reverse()]);b.prism(o(1.13),.1,.52,'#456069','paint');
  b.lathe(0,.1,0,[[.34,0],[.34,.75],[.26,.85],[.22,1],[.2,1.9],[.3,2.02],[.32,2.15],[.2,2.25],[.26,2.45],[.2,2.68],[0,2.8]],S3,'stone',12);
  for(const s of[-1,1]){b.sphere(s*.23,1.35,0,.1,CU2,'copper',8);b.tube([[s*.2,1.35,0],[s*.52,1.38,0],[s*.56,1.32,0]],.028,'#8a6a3c','metal',6);b.tube([[s*.56,1.33,0],[s*.62,1.1,0],[s*.66,.62,0]],.018,'#dcebf0','pane',5);}});
 return b},
update(dt,ctx,o){o?.userData?.tick?.(dt)}};
