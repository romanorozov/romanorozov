// Swissmill (grain silo, 118 m, 2016, and the old mill) and the Löwenbräu brewery with its Black, White and Red additions (Gigon/Guyer, atelier ww).
// Everything is drawn in a street frame: +x runs along Sihlquai (south-east), +z looks to Limmatstrasse, -z to the river. Heights y are above lake level.
const X=-864,Z=-1821,RY=-.646,C=.7985,S=.602;
const wx=(u,v)=>X+C*u-S*v,wz=(u,v)=>Z+S*u+C*v,seg=(a,b,c,d,r)=>[wx(a,b),wz(a,b),wx(c,d),wz(c,d),r];
const BUFF='#b99f78',PALE='#cfc6b2',RED='#9a4f38',TRIM='#d3c3a4',CONC='#b8afa1',DARK='#3b4144',WHITE='#e4e2dc';

/** solid with ribbon windows: a glass core, a ceramic band per floor and piers between the panes */
function clad(b,c,poly,y0,y1,floors,bay,col,glassCol,skip=()=>false){
 let A=0;poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length];A+=p[0]*q[1]-q[0]*p[1]});if(A<0)poly=[...poly].reverse();
 const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length,cz=poly.reduce((s,p)=>s+p[1],0)/poly.length,F=(y1-y0)/floors,B=F*.3;
 b.prism(poly.map(p=>[cx+(p[0]-cx)*.966,cz+(p[1]-cz)*.966]),y0,y1-y0-.1,glassCol,'glass');
 for(let f=0;f<=floors;f++)c.prism(poly,y0+f*F-(f?B*.5:0),f===floors?B*1.6:B,col,'matte');
 poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<1.5)return;const n=Math.max(1,Math.round(l/bay)),st=l/n,a=Math.atan2(q[1]-p[1],-(q[0]-p[0]));
  c.at((p[0]+q[0])/2,0,(p[1]+q[1])/2,a+Math.PI,()=>{for(let f=0;f<floors;f++){if(skip(f))continue;for(let k=0;k<=n;k++){const end=k===0||k===n,w=end?.9:1.15,x=-l/2+k*st+(k===0?.47:k===n?-.47:(f%2?.32:-.32)*bay/3);c.box(x,y0+f*F+B*.4,-.26,w,F-B*.7,.44,col,'matte')}}
   });
  b.at((p[0]+q[0])/2,0,(p[1]+q[1])/2,a+Math.PI,()=>{for(let f=0;f<floors;f++)for(let k=0;k<n;k++)b.box(-l/2+(k+.5)*st,y0+f*F+B*.4,-.4,.09,F-B*.7,.1,DARK,'metal')})})}

/** plain factory window on a wall looking to +z: raised surround, so the pane sits back */
function win(b,x,y,w,h,o={}){const t=o.trim||TRIM;b.box(x,y,.04,w,h,.05,'#35434b','glass').box(x,y-.16,.11,w+.4,.16,.24,t).box(x,y+h,.08,w+.36,.24,.18,t);
 for(const s of[-1,1])b.box(x+s*(w/2+.06),y,.07,.12,h,.14,t);b.box(x,y,.08,.06,h,.05,'#e6e2d6').box(x,y+h*.62,.08,w,.06,.05,'#e6e2d6')}
const grid=(b,x0,x1,n,ys,w,h,o)=>{for(const y of ys)for(let i=0;i<n;i++)win(b,x0+(x1-x0)*(i+.5)/n,y,w,h,o)};

/** roller gate with guards, a canopy lamp and a number */
function gate(b,x,y,w,h){b.box(x,y,.08,w,h,.12,'#7d8688','metal');for(let i=1;i<9;i++)b.box(x,y+h*i/9,.15,w,.05,.04,'#5f686b','metal');b.box(x,y+h,.2,w+.5,.35,.4,DARK,'metal');
 for(const s of[-1,1]){b.box(x+s*(w/2+.12),y,.12,.24,h,.24,DARK,'metal').cyl(x+s*(w/2+.35),y,.85,.11,.11,1.1,'#e2b51e','matte',10);for(const k of[.25,.65])b.cyl(x+s*(w/2+.35),y+k,.85,.115,.115,.2,'#22262a','matte',10)}
 b.box(x,y+h+.55,.3,.7,.16,.4,'#ffe2ae','glow')}

/** covered hopper wagon for grain, buffers along x */
function wagon(b,x,y,z){b.at(x,y,z,0,()=>{const g='#a9aaa2',L=12.4;b.box(0,1.05,0,L+.6,.24,2.3,DARK,'metal');
 b.at(L/2-.9,0,0,Math.PI/2,()=>b.slab([[-1.4,2],[1.4,2],[1.45,3.35],[1.05,3.95],[.4,4.15],[-.4,4.15],[-1.05,3.95],[-1.45,3.35]],0,L-1.8,g,'matte'));
 for(let i=0;i<4;i++){const c=-4.05+i*2.7;b.face([[c-1.3,2,1.4],[c-.4,1.0,.5],[c+.4,1.0,.5],[c+1.3,2,1.4]],g).face([[c+1.3,2,-1.4],[c+.4,1.0,-.5],[c-.4,1.0,-.5],[c-1.3,2,-1.4]],g).face([[c-1.3,2,-1.4],[c-.4,1,-.5],[c-.4,1,.5],[c-1.3,2,1.4]],g).face([[c+1.3,2,1.4],[c+.4,1,.5],[c+.4,1,-.5],[c+1.3,2,-1.4]],g).box(c,4.13,0,1.1,.12,.8,'#8d8f88','metal')}
 for(let i=0;i<9;i++)for(const s of[-1,1])b.box(-5+i*1.25,2,s*1.45,.09,1.35,.08,'#8f9089');
 for(const e of[-1,1]){b.box(e*4.4,.62,0,3,.3,2.05,'#2d3032','metal');for(const w of[-.9,.9])for(const s of[-1,1])b.at(e*4.4+w,.46,s*.75,0,()=>b.cyl(0,-.07,0,.46,.46,.14,'#4b4542','metal',16),1,Math.PI/2);
  for(const s of[-1,1])b.at(e*(L/2+.55),1.17,s*.87,0,()=>b.cyl(0,-.3,0,.09,.09,.5,DARK,'metal',8).cyl(0,.2,0,.2,.2,.06,DARK,'metal',12),1,0,-e*Math.PI/2);
  for(let k=0;k<7;k++)b.box(e*(L/2-.45),1.4+k*.4,1.15,.05,.05,.5,'#d9b23a')}})}

function tower(b,c,g){
 const U0=19.5,U1=48.9,V0=-41.8,V1=-19.8,cu=34.2,cv=-30.8,w=U1-U0,d=V1-V0;
 c.box(cu,-7,cv,w,113,d,CONC,'matte');                                       // shaft
 c.box(cu,106,cv,w-.35,.45,d-.35,'#8b8478','matte');                           // shadow joint under the crown
 c.box(cu,106.45,cv,w,11.05,d,CONC,'matte');
 for(const [x,z,W,D] of[[cu,V0+.2,w+.12,.52],[cu,V1-.2,w+.12,.52],[U0+.2,cv,.52,d-.4],[U1-.2,cv,.52,d-.4]])c.box(x,117.5,z,W,.85,D,CONC,'matte');
 c.box(17.9,-7,-31.3,3.4,47.4,16.8,'#aaa193','matte');                       // stair and lift shaft against the old mill
 for(let y=1.5;y<38;y+=3.55)b.box(17.9,y,-22.86,.9,1.5,.12,'#35434b','glass');
 // roof
 b.box(cu-4,117.5,cv+1,9,2.2,6,'#8d9292','metal').box(cu+7,117.5,cv-3,4,1.6,4,'#a3a7a5','metal');
 b.cyl(cu+8,117.5,cv+4,.07,.03,6,'#c9ccca','metal',8);
 for(const u of[U0+.4,U1-.4])for(const v of[V0+.4,V1-.4])b.cyl(u,118.35,v,.05,.05,.5,DARK,'metal',6).sphere(u,119,v,.24,'#ff2a18','glow',10);
 // street side: gates, dust pipes, lamps
 b.at(cu,0,V1,0,()=>{for(const x of[-9.8,-4.9,4.9])gate(b,x,g(cu+x,V1+1),3.6,4.3);b.box(10.4,g(cu+10,V1+1),.07,1.1,2.15,.1,'#5d6668','metal').box(10.4,g(cu+10,V1+1)+2.6,.16,.5,.14,.25,'#ffe2ae','glow');
  for(const x of[-.35,.35])b.tube([[x,1.2,.12],[x,1.2,.4],[x,38,.4],[x,38,.05]],.16,'#9aa1a2','metal',8);for(let y=4;y<38;y+=4.6)b.box(0,y,.3,1.1,.08,.35,'#6d7577','metal')});
 // conveyor bridge over Sihlquai and the sidings to the silos beyond
 b.box(18.4,4.6,-5.4,2.6,5.5,33,'#a7aca8','matte').gable(18.4,10.1,-5.4,33,.7,2.6,'#6b7274','metal',.15);
}

/** thin parts of the conveyor bridge */
function bridge(b,g){for(const s of[-1,1])for(let i=0;i<13;i++){const v=-20.6+i*2.55;b.box(18.4+s*1.33,4.6,v,.1,5.5,.12,'#838a88');if(i<12){b.box(18.4+s*1.32,7.1,v+1.27,.06,1.1,1.7,'#35434b','glass');b.tube([[18.4+s*1.36,4.7,v],[18.4+s*1.36,6.9,v+2.55]],.05,'#838a88','metal',4)}}
 for(const v of[-4.6,8.9])for(const s of[-1,1]){const y=g(18.4,v)-1;b.box(18.4+s*1.05,y,v,.35,4.6-y,.35,DARK,'metal')}
 b.box(18.4,4.35,-9.5,.12,.2,7,'#ffd9a0','glow')}

function mill(b,g){
 const y0=-7;
 b.box(-32.45,y0,-33.7,47.4,26.9,20,BUFF,'brick').box(4,y0,-33.4,25.6,29.7,19.8,PALE,'matte').box(-9.5,y0,-21.2,52.9,14.6,5,PALE,'matte');
 b.box(-32.45,19.9,-33.7,48,.35,20.6,TRIM).box(4,22.7,-33.4,26.2,.35,20.4,TRIM).box(-9.5,7.6,-21.1,53.3,.25,5.2,TRIM);
 b.box(-32.45,y0,-33.7,47.8,5.2,20.4,'#8e8a80').box(8,y0,-44.75,10.6,16.6,2.9,BUFF,'brick').box(8,9.6,-44.75,11,.3,3.3,TRIM);
 // head house with its pyramid roof, lift boxes, vents
 b.box(9.05,22,-31.5,6.3,9.4,7.3,PALE).box(9.05,31.4,-31.5,6.9,.3,7.9,TRIM).spire(9.05,31.7,-31.5,5,3.3,'#5b4a43','tile',4);
 b.box(-2.6,22.7,-33.6,4.8,1.9,7.4,'#8d9292','metal').box(-19.6,19.9,-36.6,6,2.3,2.2,PALE).box(-44,19.9,-30.7,3.2,2.8,3.5,PALE).box(-52.8,19.9,-35,4,2.5,6.6,BUFF,'brick');
 for(let i=0;i<7;i++){const u=-48+i*6.2;b.cyl(u,19.9,-27,.32,.32,1.6,'#a4a9a6','metal',12).cone(u,21.6,-27,.55,.4,'#7d8482','metal',12)}
 for(const u of[1,3.2])b.tube([[u,22,-24.4],[u,26.5,-24.4],[u,27.3,-25.4],[7,27.3,-28]],.28,'#a4a9a6','metal',10);
 b.at(9.05,0,-27.85,0,()=>grid(b,-2.7,2.7,2,[25,28.3],1.3,1.9));b.at(9.05,0,-35.15,Math.PI,()=>grid(b,-2.7,2.7,2,[25,28.3],1.3,1.9));
 // street side
 b.at(-46,0,-23.7,0,()=>{grid(b,-9.8,9.8,5,[-1,3,7,11.1,15.3],1.55,2.4);for(let i=0;i<=5;i++)b.box(-9.8+i*3.92,-2.6,.09,.5,22,.2,'#a98f69','brick')});
 b.at(-22.4,0,-23.7,0,()=>{grid(b,-13.6,13.4,7,[9.1,12.4,16],1.55,2.2);for(let i=0;i<=7;i++)b.box(-13.6+i*3.857,8,.09,.5,11.4,.2,'#a98f69','brick')});
 b.at(4,0,-23.5,0,()=>grid(b,-12.4,12.4,6,[9.3,12.7,16.1,19.4],1.7,2.1));
 b.at(-9.5,0,-18.7,0,()=>{grid(b,-26,-9,5,[-1,3.5],1.9,2.2);grid(b,9,26,5,[3.5],1.9,2.2);for(const x of[-5,0,5])gate(b,x,g(-9.5+x,-18),3.4,4.1);b.box(0,g(-9.5,-18)+5.3,1,15.4,.22,2.2,'#667072','metal');
  for(const x of[12,17,22])win(b,x,-1.2,1.9,2.2)});
 b.at(-56.15,0,-33.7,-Math.PI/2,()=>grid(b,-9,9,4,[-1,3,7,11.1,15.3],1.5,2.3));
 // river side: mill windows above the water, rubbing timbers, grain pipes
 b.at(-32.45,0,-43.7,Math.PI,()=>{grid(b,-22.6,22.6,11,[-.6,3.2,7.1,11.1,15.3],1.6,2.3);for(let i=0;i<=11;i++)b.box(-22.6+i*4.11,-1.8,.09,.55,21.2,.2,'#a98f69','brick')});
 b.at(4,0,-43.3,Math.PI,()=>{grid(b,-12.4,-1,3,[11.4,14.6,17.9],1.7,2.1);grid(b,0,12.4,4,[11.4,14.6,17.9],1.7,2.1)});b.at(8,0,-46.2,Math.PI,()=>grid(b,-5,5,3,[-.6,3,6.4],1.6,2.1));
 for(let u=-54;u<13;u+=5.5)b.box(u,-7,-44.05,.3,4.6,.3,'#5b5048');
 b.text('SWISSMILL',-23,18.35,-23.44,{size:1.15,color:'#f3efe4',bg:'#8f1f22',pad:.4,glow:.5});
 b.at(-23,21.6,-43.9,Math.PI,()=>b.text('SWISSMILL',0,0,0,{size:1.9,color:'#8f1f22',glow:.4}));for(let i=0;i<9;i++)b.box(-30+i*1.75,20.2,-43.6,.08,2,.08,DARK,'metal');
}

function brewery(b,c,g){
 // the brick brewery of the 1890s
 const O=[[1,86.1],[30.9,86.3],[43,93.6],[42.7,106.7],[1,106.1]];
 b.prism(O,-5,23.7,RED,'brick').prism([[-9.2,105.2],[-8.7,92.2],[-4.9,86.8],[1.05,86.3],[1.05,106]],-5,20.5,RED,'brick');
 const cor=(P,y,k)=>{const x=P.reduce((s,p)=>s+p[0],0)/P.length,z=P.reduce((s,p)=>s+p[1],0)/P.length;return P.map(p=>[p[0]+Math.sign(p[0]-x)*k,p[1]+Math.sign(p[1]-z)*k])};
 b.prism(cor(O,0,.35),18.7,.5,TRIM).prism(cor(O,0,.14),4.0,.35,TRIM).prism(cor(O,0,.2),-5,3.1,'#a39a8a');
 b.box(-4,15.5,99,10.4,.45,12.8,TRIM).box(-4,16,99,9.4,.5,11.8,RED,'brick');
 b.hip(21.5,19.2,96.3,41,2.6,19.4,'#6b4a3f','tile',.2,24);
 // stepped gable to Limmatstrasse with the brewery's name
 b.at(21.8,0,106.42,.0144,()=>{b.slab([[-5.6,18.6],[5.6,18.6],[5.6,20.6],[4.2,20.6],[4.2,22],[2.8,22],[2.8,23.4],[-2.8,23.4],[-2.8,22],[-4.2,22],[-4.2,20.6],[-5.6,20.6]],.3,.9,RED,'brick');
  for(const [x,y,w] of[[-4.9,20.6,1.7],[4.9,20.6,1.7],[-3.5,22,1.7],[3.5,22,1.7],[0,23.4,6]])b.box(x,y,-.15,w,.22,1.2,TRIM);
  b.text('LÖWENBRÄU',0,20.3,.33,{size:.95,color:'#e9d9b0',font:'Georgia,serif'});
  for(let i=0;i<=9;i++){const x=-20.2+i*4.45;b.box(x,-2.6,.1,.75,21.2,.3,'#8d4632','brick')}
  for(let i=0;i<9;i++){const x=-17.98+i*4.45;for(const y of[5.4,10,14.4])win(b,x,y,1.7,2.7);if(i!==4)b.window(x,-.9,.0,2.1,4,{arch:'round',frame:TRIM,bars:2,depth:.16});for(let k=0;k<6;k++)b.box(x-1.65+k*.66,18.05,.16,.3,.62,.34,'#8d4632','brick')}
  // carriage gate
  b.slab([[-1.5,g(21.8,107.5)],[1.5,g(21.8,107.5)],...Array.from({length:11},(_,i)=>[Math.cos(i/10*Math.PI)*1.5,1.2+Math.sin(i/10*Math.PI)*1.5])],.12,.1,'#3f4a3c');b.box(0,g(21.8,107.5),.15,.08,5,.06,'#2a3228').box(0,3.2,.35,.6,.3,.5,'#ffe2ae','glow')});
 b.at(-4,0,105.55,.075,()=>{for(const y of[-.6,5.4,10.2])for(const x of[-2.6,.9])win(b,x,y,1.6,2.6)});
 b.at(16,0,86.2,Math.PI-.0067,()=>{for(let i=0;i<7;i++)for(const y of[-.6,5.4,10,14.4])win(b,-13+i*4.3,y,1.6,2.6)});
 b.at(42.85,0,100.1,Math.PI/2,()=>grid(b,-6,6,3,[-.6,5.4,10,14.4],1.6,2.6));
 // chimney
 b.lathe(42.3,-4,69.8,[[1.35,0],[1.3,3],[1.05,3.2],[.78,41],[1,41.4],[1,42.6],[.82,43.6],[.6,43.7]],RED,'brick',20).cyl(42.3,4,69.8,1.16,1.16,.25,TRIM,'matte',20);
 // White: the art centre, white concrete storey over the old brick
 const W=[[-48.9,105.2],[-48.1,81.6],[-18.8,82.5],[-8.6,87],[-9.3,106.6],[-16.3,106.5]];
 b.prism(W,-5,16.1,RED,'brick');b.prism(cor(W,0,.1),10.9,.3,TRIM);b.prism(W.map(p=>[-29+(p[0]+29)*1.012,95+(p[1]-95)*1.012]),11.2,5,WHITE);
 for(let i=0;i<6;i++)b.at(-44+i*6,16.2,95,0,()=>b.face([[-2.2,0,8],[1.6,0,8],[1.6,1.6,8]],WHITE).face([[1.6,0,-8],[-2.2,0,-8],[1.6,1.6,-8]],WHITE).face([[-2.2,0,8],[1.6,1.6,8],[1.6,1.6,-8],[-2.2,0,-8]],'#c9cbc8').face([[1.6,0,8],[1.6,0,-8],[1.6,1.6,-8],[1.6,1.6,8]],'#4b5a62','glass'));
 b.at(-32.6,0,105.85,-.04,()=>{for(let i=0;i<=8;i++)b.box(-15.6+i*3.9,-2.6,.09,.6,13.3,.24,'#8d4632','brick');for(let i=0;i<8;i++){const x=-13.65+i*3.9;if(i!==3&&i!==4)win(b,x,-.8,1.9,3);win(b,x,5.8,1.7,2.8)}
  const y=g(-32,107);b.box(0,y,.1,6.6,3.5,.14,'#46555c','glass').box(0,y+3.6,.9,7.6,.22,1.9,WHITE).box(0,y+3.52,.9,5,.06,.3,'#fff0d2','glow');for(const x of[-3.3,-1.1,1.1,3.3])b.box(x,y,.2,.1,3.5,.1,DARK,'metal');
  b.text('KUNSTHALLE ZÜRICH',0,13.9,.46,{size:.85,color:'#22262a',weight:500});b.box(-10.5,12.4,.3,5,2.4,.2,'#46555c','glass').box(11.5,12.4,.3,3,2.4,.2,'#46555c','glass')});
 // Black: residential tower, its upper part leaning out over the brewery
 const K='#25272a';clad(b,c,[[-18.5,58.4],[3,58.8],[2.4,79],[-18.9,78.6]],-3.2,22,8,3.7,K,'#414d55');
 clad(b,c,[[-18.5,58.2],[3,59],[2.1,87],[-19.4,86.2]],22.2,70,15,3.7,K,'#414d55');b.box(-8.2,70.2,71,8,2.4,9,'#303336','metal');
 // Red: offices, a low wing to the yard and a high one to Limmatstrasse
 const R='#8e3526';clad(b,c,[[44,61.5],[62.1,62.1],[72.4,90.6],[43.1,90.2]],-3,23.5,7,3.4,R,'#4d5a60');clad(b,c,[[43,90.4],[72.6,91.3],[72,109.6],[42.4,108.5]],-3,37.2,11,3.4,R,'#4d5a60');b.box(58,37.4,100,9,2.2,7,'#6c3a30','metal');
}

export default {id:'swissmill',name:'Swissmill und Löwenbräu-Areal',x:X,z:Z,y:0,radius:2200,
 hide:['237349B9','A5955D27','E578D458','A6AA5E6A','A373595C','BA9442A6','6A792030'].map(id=>({id})),
 // Sihlquai, its pavement and the sidings run under the conveyor bridge
 open:[seg(6,-9.5,31,-9.5,5),seg(6,-15.6,31,-15.4,2.4),seg(6,2,31,2,5)],
 solid:[[...seg(-37,.2,-8,.1,1.4)]],
 build(ctx,kit){
  const{THREE}=kit,b=new kit.Builder(),con=new kit.Builder(),cer=new kit.Builder(),y=0,g=(u,v)=>ctx.world.terrain(wx(u,v),wz(u,v));
  b.at(0,-y,0,RY,()=>{con.at(0,-y,0,RY,()=>cer.at(0,-y,0,RY,()=>{tower(b,con,g);bridge(b,g);mill(b,g);brewery(b,cer,g);for(const u of[-30,-15.8])wagon(b,u,g(u,.15)+.1,.15)}))});
  const G=b.build(),cx=wx(34.2,-30.8).toFixed(2),cz=wz(34.2,-30.8).toFixed(2);
  // slip-formed concrete: panel joints, faint lift marks, rain streaks, and the seam where the old silo ended
  const cm=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}),{color:`if(abs(wn.y)<.5){vec2 n=normalize(wn.xz),t=vec2(-n.y,n.x);float s=dot(wp.xz-vec2(${cx},${cz}),t),bay=abs(dot(n,vec2(${C},${S})))>.5?5.5:4.9,q=s/bay,e=abs(fract(q+.5)-.5)*bay,a=max(fwidth(s),.02);
   float j=clamp(.09/a,0.,1.)*(1.-smoothstep(.05,.05+a,e));float id=floor(q);float old=1.-step(40.4,wp.y);
   diffuseColor.rgb*=.95+.09*h31(vec3(id,old,3.))+.10*(n3(vec3(s*.9,wp.y*.045,1.))-.5)+.05*(n3(vec3(s*.05,wp.y*1.1,5.))-.5)+.08*(n3(wp*vec3(.35))-.5);
   diffuseColor.rgb*=1.-.38*j;diffuseColor.rgb*=mix(vec3(1.),vec3(.90,.895,.88),old);
   float ay=max(fwidth(wp.y),.03);diffuseColor.rgb*=1.-.4*clamp(.12/ay,0.,1.)*(1.-smoothstep(.07,.07+ay,abs(wp.y-40.4)));
   float r=n3(vec3(s*2.6,wp.y*.03,9.));diffuseColor.rgb*=1.-.13*smoothstep(.55,.9,r)*smoothstep(70.,118.,wp.y);
   float near=clamp(1.-length(wp-cameraPosition)/45.,0.,1.);vec2 h=vec2(fract(s/1.225)-.5,fract(wp.y/1.2)-.5)*1.2;diffuseColor.rgb*=1.-near*.45*(1.-smoothstep(.025,.05,length(h)))*step(wp.y,1.2)-near*.08*n3(wp*14.);}`});
  // glazed ceramic: upright flutes that melt into a sheen farther away
  const km=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.05}),{color:`if(abs(wn.y)<.5){vec2 n=normalize(wn.xz);float s=dot(wp.xz,vec2(-n.y,n.x)),k=clamp(.06/max(fwidth(s),.001),0.,1.);diffuseColor.rgb*=.92+.16*h31(vec3(floor(s/.6),floor(wp.y/1.1),2.))+k*.4*(abs(fract(s/.2)-.5)*2.-.5);}`});
  for(const [k,m] of[[con,cm],[cer,km]]){const o=k.build();o.traverse(q=>{if(q.isMesh)q.material=m});G.add(o)}
  return G}};
