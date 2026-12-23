// Bellevue: Hermann Herter's big flat tram shelter of 1938 with the round glass house inside, the two roofs added in 2015, Herter's service building,
// Café Odeon in the Usterhof, a cinema front on Theaterstrasse and a sausage grill with its queue. Roof outlines, radii and heights follow the official model.
const PI=Math.PI,WH='#f1f0ea',WH2='#dcdbd4',ST='#8d9599',DK='#23282b',BLUE='#1b4f9c',CX=-7.85,CZ=6.95,R=7.04;
const ROOF=[[-8.1,-13.2],[-9.1,-12.8],[-10.1,-12.1],[-10.9,-11.3],[-26.6,7.3],[-27.3,8.2],[-27.8,9.2],[-28.1,10.3],[-28.2,12.1],[-27.9,13.8],[-27.1,15.3],[-26,16.6],[-24.6,17.6],[-22.9,18.2],[1.8,23.4],[3.8,23.6],[5.1,23.5],[6.4,23.1],[7.5,22.5],[8.6,21.7],[9.5,20.7],[10.3,19.6],[10.8,18.4],[11.1,17.1],[11.2,15.8],[11.1,14.5],[10.7,13.2],[10.5,12.6],[-.4,-10.1],[-1,-11.1],[-1.7,-11.9],[-2.6,-12.6],[-4.2,-13.3],[-5.3,-13.6],[-7,-13.5]];
const EAST=[[14.6,-.7],[14.9,-1.4],[15.5,-1.7],[16.3,-1.6],[16.7,-1.3],[29.9,13.6],[30.6,14.9],[30.6,15.6],[30.4,16.2],[30.1,16.8],[29.7,17.3],[29.2,17.8],[28.5,18],[27.8,18.1],[26.9,17.9],[26.4,17.6],[25.8,17],[14.9,.5],[14.6,-.3]];
const WEST=[[-50.1,-2.5],[-50.1,-3.3],[-49.9,-4.1],[-49.5,-4.8],[-49,-5.4],[-48.4,-5.9],[-27.2,-16.6],[-26.3,-16.8],[-25.4,-16.6],[-24.7,-16.1],[-24.2,-15.4],[-24,-14.5],[-24.2,-13.6],[-24.7,-12.9],[-43.8,.5],[-44.5,.9],[-45.2,1.2],[-46,1.3],[-46.8,1.3],[-47.5,1.1],[-48.3,.7],[-48.9,.3],[-49.4,-.3],[-49.8,-1],[-50,-1.8]];
const SERV=[[-19.4,35.5],[-19.2,34.6],[-18.1,29.8],[-17.8,29],[-17.1,28.3],[-16.1,27.9],[-15.3,27.9],[4.6,32.4],[5.5,32.7],[6.2,33.4],[6.6,34.3],[6.7,34.9],[6.6,35.5],[5.5,40.4],[5.4,40.8],[5,41.7],[4.2,42.8],[3.3,43.5],[2.7,43.8],[1.7,44.1],[.5,44.2],[-.5,44.1],[-15.7,40.7],[-16.5,40.4],[-17.3,40],[-18,39.3],[-18.5,38.7],[-18.9,37.9],[-19.2,37.1]];
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0);
const soft=(P,n=2)=>{if(area(P)<0)P=[...P].reverse();while(n--)P=P.flatMap((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=Math.min(.25,.4/l);return[[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],[q[0]+(p[0]-q[0])*t,q[1]+(p[1]-q[1])*t]]});return P};
const inset=(P,d)=>P.map((p,i)=>{const a=P.at(i-1),c=P[(i+1)%P.length],n=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[-(v[1]-u[1])/l,(v[0]-u[0])/l]},m=n(a,p),k=n(p,c),s=1+m[0]*k[0]+m[1]*k[1];return[p[0]+(m[0]+k[0])/s*d,p[1]+(m[1]+k[1])/s*d]});
const walk=(P,step,fn)=>{let L=0;const S=P.map((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);L+=l;return l});const n=Math.round(L/step);let i=0,d=0;for(let k=0;k<n;k++){const t=k*L/n;while(d+S[i]<t)d+=S[i++];const p=P[i],q=P[(i+1)%P.length],u=(t-d)/S[i];fn(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,k,Math.atan2(q[1]-p[1],-(q[0]-p[0])))}};
export default{id:'bellevue',name:'Bellevue',x:583,z:655,radius:900,clear:[{x:571,z:689,r:4},{x:576,z:690,r:4},{x:580,z:691,r:3}],hide:[{id:'9D674140'},{id:'4F4A38BE'},{id:'859D4C10'},{id:'1EBB1EAF'}],
async build(ctx,kit){const{THREE,MAT,patch}=kit,b=new kit.Builder(),rnd=kit.rng('bellevue');
 const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 MAT.bvSoffit??=patch(std({roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.25,.255,.26),vec3(.42,.35,.26),uNight);'});
 MAT.bvWarm??=patch(std({roughness:.7}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*(.12+uNight*1.);'});
 MAT.bvGlass??=patch(std({roughness:.07,metalness:.5}),{emit:'totalEmissiveRadiance+=vec3(1.,.55,.22)*uNight*(.16+.5*n3(wp*vec3(1.6,1.1,1.6)));'});
 MAT.bvStone??=patch(std({roughness:.9}),{color:'diffuseColor.rgb*=.86+.12*n3(wp*vec3(1.1,2.,1.1))+.07*n3(wp*7.);{float f=abs(fract(wp.y/.52)-.5);diffuseColor.rgb*=1.-.35*smoothstep(.46,.49,f)*step(abs(wn.y),.5);}',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.4)*uNight*.16;'});
 MAT.bvNeon??=patch(std({roughness:.5}),{emit:'totalEmissiveRadiance+=vColor.rgb*(.9+uNight*3.4);'});
 MAT.bvRed??=patch(std({roughness:.38}),{color:'diffuseColor.rgb*=.94+.08*n3(wp*2.);',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.6)*uNight*.55;'});
 MAT.bvTile??=patch(std({roughness:.4}),{color:'{vec2 f=abs(fract(vec2((wp.x*.626+wp.z*.78)/.2,wp.y/.1))-.5);diffuseColor.rgb*=1.-.22*step(.47,max(f.x,f.y));}',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.84,.62)*uNight*.6;'});
 // ---- one sheet for all lettering ----
 const cv=document.createElement('canvas');cv.width=2048;cv.height=2048;const g=cv.getContext('2d');let sx=0,sy=0,sh=0;const Q={lit:{p:[],u:[]},flat:{p:[],u:[]}};const V=new THREE.Vector3();
 const sign=(x,y,z,w,h,px,kind,draw)=>{const W=Math.round(w*px),H=Math.round(h*px);if(sx+W+4>2048){sx=0;sy+=sh+4;sh=0}g.save();g.translate(sx,sy);g.beginPath();g.rect(0,0,W,H);g.clip();draw(g,W,H);g.restore();const uv=[sx,sy,W,H];sx+=W+4;sh=Math.max(sh,H);quad(x,y,z,w,h,kind,uv);return uv};
 const quad=(x,y,z,w,h,kind,[a,t,W,H])=>{for(const[i,j]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){V.set(x-w/2+w*i,y+h*j,z).applyMatrix4(b.m);Q[kind].p.push(V.x,V.y,V.z);Q[kind].u.push((a+.5+(W-1)*i)/2048,1-(t+H-.5-(H-1)*j)/2048)}};
 const F='"Helvetica Neue",Helvetica,Arial,sans-serif',txt=(g,s,x,y,size,col,o={})=>{g.font=`${o.w||700} ${size}px ${o.f||F}`;g.fillStyle=col;g.textAlign=o.a||'center';g.textBaseline='middle';g.fillText(s,x,y,o.max)};
 const board=(bg,s,col,k=.62,o={})=>(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);txt(g,s,W/2,H*.54,H*k,col,{max:W*.94,...o})};
 // ---- light on the ground and on walls after dark ----
 const LP=[],LC=[];const c0=new THREE.Color();const pool=(x,y,z,rx,rz,col,k=1,up=false)=>{c0.set(col);const n=28,P=(a,r)=>{const u=Math.cos(a)*rx*r,v=Math.sin(a)*rz*r;V.set(x+u,up?y+v:y,up?z:z-v).applyMatrix4(b.m);LP.push(V.x,V.y+(up?0:.13),V.z);const f=k*(1-r)*(1-r*.3);LC.push(c0.r*f,c0.g*f,c0.b*f)};const rr=[0,.3,.62,1];for(let i=0;i<n;i++){const a=i/n*2*PI,e=(i+1)/n*2*PI;for(let j=0;j<3;j++){P(a,rr[j]);P(a,rr[j+1]);P(e,rr[j+1]);if(j){P(a,rr[j]);P(e,rr[j+1]);P(e,rr[j])}}}};
 const front=(ax,az,bx,bz,fn)=>{const l=Math.hypot(bx-ax,bz-az),n=[-(bz-az)/l,(bx-ax)/l];b.at((ax+bx)/2,0,(az+bz)/2,Math.atan2(n[0],n[1]),()=>fn(l))};
 // ---- flat roofs with a rounded white rim ----
 const roof=(P0,y,h,th=2)=>{const P=soft(P0,th),L=[[.5,0],[.2,.03],[.05,.1],[0,.18],[0,h-.12],[.06,h-.05],[.25,h]].map(([d,e])=>inset(P,d).map(p=>[p[0],y+e,p[1]]));
  for(let j=0;j<L.length-1;j++)for(let i=0;i<P.length;i++){const k=(i+1)%P.length;b.face([L[j][k],L[j][i],L[j+1][i],L[j+1][k]],WH,j<2?'bvSoffit':'matte')}
  b.prism(inset(P,.48),y+.005,.04,WH,'bvSoffit').prism(inset(P,.24),y+h-.05,.045,'#a9aba6','stone');b.prism(inset(P,.75),y-.02,.03,WH2,'bvSoffit').prism(inset(P,.83),y-.035,.03,WH,'bvSoffit');return P};
 const spot=(x,y,z,r=.17)=>b.geo(new THREE.CircleGeometry(r,12).rotateX(PI/2),'#fff3dc','light',b._t(x,y-.03,z)).geo(new THREE.RingGeometry(r,r+.05,12).rotateX(PI/2),'#b9bcbb','metal',b._t(x,y-.03,z));
 // ==== 1. the great roof ====
 const P=roof(ROOF,3.98,.42),Y=3.94;
 walk(inset(P,2.5),6.4,(x,z)=>{b.cyl(x,-.6,z,.13,.115,Y+.6,'#e3e4df','paint',14).cyl(x,-.1,z,.2,.18,.2,ST,'metal',10).lathe(x,Y-.34,z,[[.115,0],[.15,.16],[.27,.3],[.36,.34]],WH,'bvSoffit',14)});
 walk(inset(P,1.5),2.6,(x,z)=>spot(x,Y,z));walk(inset(P,4.6),3.4,(x,z)=>{if(Math.hypot(x-CX,z-CZ)>R+.9)spot(x,Y,z,.24)});
 pool(-8.3,.05,-6,9,7,'#ffb765',.34);pool(-20,.05,10,9,9,'#ffb765',.34);pool(2,.05,15,9.5,9.5,'#ffb765',.34);pool(-8,.05,8,17,16,'#ff9c48',.2);
 // letters on the rim, one word on each long side
 const rim=(i,j)=>{const a=ROOF[i],c=ROOF[j],e=area(ROOF)<0;front(...(e?a:c),...(e?c:a),fn)};const fn=l=>{sign(0,4.07,.03,3.1,.27,110,'flat',(g,W,H)=>{g.fillStyle='#efeee8';g.fillRect(0,0,W,H);g.letterSpacing='9px';txt(g,'BELLEVUE',W/2+4,H*.55,H*.92,'#1d2326');g.letterSpacing='0px'})};
 rim(3,4);rim(13,14);rim(27,28);
 // ==== 2. the round glass house ====
 b.at(CX,0,CZ,0,()=>{const N=32,W=2*R*Math.tan(PI/N);
  b.cyl(0,-.6,0,R+.05,R+.05,.63,'#77736b','stone',64).cyl(0,.03,0,R-.1,R-.1,.02,'#a08a6d','stone',48).cyl(0,3.55,0,R-.05,R-.05,.42,WH,'bvSoffit',64);
  const kiosk=i=>i>=9&&i<=13,door=i=>[0,1,20,21].includes(i);
  b.ring(N,0,i=>{const z=R;b.at(W/2,0,z,PI/N,()=>b.box(0,0,-.02,.07,3.6,.12,'#c9ccca','metal'));
   b.box(0,3.02,z,W,.06,.1,'#c9ccca','metal').box(0,3.5,z,W,.1,.14,'#c9ccca','metal');b.box(0,3.08,z-.02,W-.06,.42,.03,'#fff0d6','bvWarm');
   if(kiosk(i)){b.box(0,0,z,W-.02,.95,.16,BLUE,'paint').box(0,.95,z+.12,W,.05,.5,'#d7dad8','metal');return}
   if(door(i)){b.box(0,.03,z,W-.1,2.98,.03,'#cfe0e0','pane').box(0,1.05,z+.06,.05,.5,.05,'#c7a35a','gold').box(0,.03,z,W-.1,.1,.06,'#c9ccca','metal');return}
   b.box(0,.02,z,W-.02,.42,.14,'#dad7cc','stone').box(0,.44,z,W-.04,.05,.18,'#c9ccca','metal').box(0,.5,z,W-.08,2.52,.025,'#cfe0e0','pane')});
  // kiosk: shelves full of papers and magazines
  const COL=['#c8202c','#f3c614','#1c5fae','#e9e6dc','#198a4c','#e8751a','#6b2c86','#1d1f22','#e58aa8'];
  const mag=(g,W,H)=>{g.fillStyle='#2b2622';g.fillRect(0,0,W,H);const nx=5,ny=5;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const w=W/nx,h=H/ny,x=i*w+2,y=j*h+3;g.fillStyle=COL[rnd()*COL.length|0];g.fillRect(x,y,w-4,h-6);g.fillStyle='rgba(255,255,255,.88)';g.fillRect(x+3,y+3,w-10,h*.13);g.fillStyle=COL[rnd()*COL.length|0];g.beginPath();g.arc(x+w/2-2,y+h*.58,w*.24,0,7);g.fill()}};let mu;
  for(let i=9;i<=13;i++)b.at(0,0,0,i/N*2*PI,()=>{b.box(0,1,R-1,W*.86,1.98,.06,'#5a4634','wood');if(i===11){sign(0,3.1,R+.09,2.6,.38,100,'lit',board(BLUE,'Kiosk  am  Rondell','#fff',.6));b.box(0,1,R-.6,.5,.02,.4,'#d9d2bf','wood')}
   if(mu)quad(0,1.05,R-.95,W*.84,1.9,'lit',mu);else mu=sign(0,1.05,R-.95,W*.84,1.9,150,'lit',mag);
   for(let k=0;k<4;k++)b.box(-.48+k*.32,1,R+.12,.25,.05+.04*(k+i&3),.33,['#efece2','#e8e2d0','#f4f2ea'][k%3],'matte');});
  for(const i of[0,20])b.at(0,0,0,(i+.5)/N*2*PI,()=>{sign(0,3.1,R+.12,2.3,.38,100,'lit',board('#7a1f22','Café Kreisel','#fff3d8',.66,{f:'Georgia,serif'}))});
  // café: ring of a bar around the core
  b.cyl(0,0,0,2.3,2.3,3.6,'#6d4a30','bvWarm',32).cyl(0,.05,0,3.75,3.75,1.02,'#5b3823','wood',40).cyl(0,1.07,0,3.95,3.95,.06,'#c9b48e','gold',40).cyl(0,.05,0,3.82,3.82,.12,'#b98d3e','gold',40);
  for(const y of[1.5,2.05,2.6])b.cyl(0,y,0,2.62,2.62,.04,'#e8c98c','bvWarm',32),b.ring(40,2.5,()=>rnd()>.2&&b.cyl(0,y+.04,0,.045,.03,.24+rnd()*.12,['#3f6b34','#c98a2c','#e9e1cf','#7c2b1d','#3b5f7a'][rnd()*5|0],'bvWarm',6));
  b.ring(16,4.55,()=>b.cyl(0,.05,0,.17,.03,.03,ST,'metal',10).cyl(0,.05,0,.025,.025,.7,ST,'metal',6).cyl(0,.75,0,.18,.18,.08,'#8b2a26','matte',12),.1);
  b.ring(12,4.6,()=>b.cyl(0,2.75,0,.012,.012,.8,DK,'metal',4).sphere(0,2.62,0,.17,'#fff0d0','glow',9));
  b.ring(9,5.9,i=>{if(i===3)return;b.cyl(0,.05,0,.22,.22,.03,DK,'metal',12).cyl(0,.05,0,.03,.03,.7,DK,'metal',6).cyl(0,.75,0,.36,.36,.035,'#ece6d8','stone',18);for(const s of[-1,1])b.box(s*.62,.05,0,.38,.42,.38,'#6b4327','wood').box(s*.8,.47,0,.04,.42,.38,'#6b4327','wood');b.cyl(.12,.785,.05,.04,.045,.07,'#fff','matte',8)},.25);
  // drum with the skylight ring and its low cone
  b.cyl(0,4.3,0,3.17,3.17,.75,'#c7d3d4','bvWarm',40).ring(20,3.18,()=>b.box(0,4.35,0,.06,.68,.06,WH,'matte'));b.lathe(0,5,0,[[3.2,0],[3.45,.02],[3.45,.12],[2,.55],[.35,1],[0,1.03]],'#9aa3a2','metal',40);
  for(let i=0;i<6;i++){const a=i/6*2*PI+.3;b.at(Math.sin(a)*5.6,0,Math.cos(a)*5.6,a,()=>pool(0,.07,2.6,2.6,2,'#ffb060',.5))}
 });
 // ---- waiting under the roof ----
 const LINES=[['2','#d8232a'],['4','#3b3f8f'],['5','#8a5a34'],['8','#8bb63a'],['9','#4b3a86'],['11','#0d8a43'],['15','#c33a2f']];
 const bench=(x,z,a,l=2.6)=>b.at(x,0,z,a,()=>{for(const s of[-1,1])b.box(s*l*.38,-.1,0,.07,.53,.4,DK,'metal').box(s*l*.38,.4,-.2,.06,.5,.05,DK,'metal');for(let i=0;i<4;i++)b.box(0,.43,-.17+i*.12,l,.035,.095,'#a4713f','wood');for(let i=0;i<3;i++)b.box(0,.55+i*.12,-.235,l,.09,.03,'#a4713f','wood')});
 const A1=2.16,out=(a,r)=>[CX+Math.sin(a)*r,CZ+Math.cos(a)*r];
 for(const[a,r]of[[1.45,9.2],[.75,10.4],[.28,10.8],[-.5,9.4],[-1.25,11.4],[-1.75,9.6],[2.95,10.8],[-2.65,10.8]]){const[x,z]=out(a,r);bench(x,z,a)}
 const totem=(x,z,a)=>b.at(x,0,z,a,()=>{b.box(0,-.2,0,1.5,2.55,.16,DK,'metal');for(const s of[1,-1])b.at(0,0,0,s>0?0:PI,()=>{if(totem.u)quad(0,.35,.09,1.4,1.95,'lit',totem.u);else totem.u=sign(0,.35,.09,1.4,1.95,190,'lit',(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W,H);g.fillStyle=BLUE;g.fillRect(0,0,W,H*.15);txt(g,'Bellevue',W*.05,H*.08,H*.085,'#fff',{a:'left'});
   LINES.forEach(([n,c],i)=>{const x=W*(.09+i*.137);g.fillStyle=c;g.fillRect(x-14,H*.18,28,24);txt(g,n,x,H*.18+13,19,'#fff');});
   g.lineWidth=5;g.lineCap='round';g.lineJoin='round';LINES.forEach(([n,c],i)=>{const r2=kit.rng(n);g.strokeStyle=c;g.beginPath();let x=W*(.08+.12*i),y=H*.32;g.moveTo(x,y);g.lineTo(W/2+(i-3)*6,H*.56);g.lineTo(W/2+(i-3)*6,H*.64);g.lineTo(W*(.9-.12*i),H*(.86+.06*r2()));g.stroke();for(let k=1;k<4;k++){g.fillStyle='#fff';g.beginPath();g.arc(x+(W/2+(i-3)*6-x)*k/4,y+H*.24*k/4,3.4,0,7);g.fill()}});g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=3;g.beginPath();g.roundRect(W/2-34,H*.57,68,20,10);g.fill();g.stroke();txt(g,'Verkehrsbetriebe Zürich',W/2,H*.965,13,'#444',{w:400})})})});
 for(const[a,r]of[[2.55,12.5],[1.15,13],[-.95,14.5]]){const[x,z]=out(a,r);totem(x,z,a+.5)}
 const auto=(x,z,a)=>b.at(x,0,z,a,()=>{b.box(0,-.2,0,.8,2.05,.5,BLUE,'paint').box(0,1.85,0,.84,.06,.54,WH2,'paint');sign(0,.85,.262,.68,.92,170,'lit',(g,W,H)=>{g.fillStyle='#dfe5ea';g.fillRect(0,0,W,H);g.fillStyle='#1a2530';g.fillRect(8,30,W*.6,H*.36);txt(g,'Billette',W/2,16,19,BLUE);txt(g,'Zone 110',W*.36,60,15,'#8fe0ff');g.fillStyle='#e9b92a';g.fillRect(W*.74,34,20,34);g.fillStyle='#333';g.fillRect(W*.74,84,20,7);g.fillRect(12,H*.72,W-24,24)})});
 {const[x,z]=out(1.8,11.2);auto(x,z,1.95);const[u,v]=out(-1.5,13);auto(u,v,-1.4)}
 // blue name signs hanging below the rim
 for(const[x,z,a]of[[5.2,1.5,2.14],[-19.2,-.2,-2.27],[-10.5,18.9,-.207]])b.at(x,0,z,a,()=>{b.box(0,3.02,0,2.5,.5,.12,BLUE,'paint');for(const s of[-1,1]){b.cyl(s*.9,3.5,0,.02,.02,.5,ST,'metal',6);b.at(0,0,0,s>0?0:PI,()=>fn2())}});
 function fn2(){if(fn2.u)quad(0,3.04,.07,2.42,.46,'lit',fn2.u);else fn2.u=sign(0,3.04,.07,2.42,.46,110,'lit',board(BLUE,'Bellevue','#fff',.7))}
 b.at(3.4,0,-1.6,2.14,()=>{b.cyl(0,3.4,-.05,.03,.03,.6,ST,'metal',8);b.at(0,2.98,0,0,()=>b.geo(new THREE.CylinderGeometry(.5,.5,.14,32).rotateX(PI/2),'#e8e9e6','paint')).clock(0,2.98,.08,.46,{face:'#fbfbf7',mark:'#15181a',hand:'#15181a',roman:false})});
 // ==== 3. the two roofs of 2015 ====
 for(const[P1,ax,n]of[[EAST,[[17,1],[28,15.2]],3],[WEST,[[-46.4,-2],[-27,-14]],4]]){const q=roof(P1,3.36,.34),[a,c]=ax,an=Math.atan2(c[0]-a[0],c[1]-a[1]);walk(inset(q,.95),2.4,(x,z)=>spot(x,3.325,z,.12));
  for(let i=0;i<n;i++){const t=i/(n-1),x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;b.cyl(x,-.4,z,.17,.17,3.75,WH2,'paint',16).lathe(x,2.86,z,[[.17,0],[.22,.2],[.42,.38],[.78,.47]],WH,'bvSoffit',20);pool(x,.05,z,5,5,'#ffc078',.4);
   if(i<n-1){const u=(i+.5)/(n-1);b.at(a[0]+(c[0]-a[0])*u,0,a[1]+(c[1]-a[1])*u,an+PI/2,()=>{b.box(0,.12,0,3.4,2.15,.04,'#cfe0e0','pane').box(0,2.27,0,3.5,.05,.08,ST,'metal').box(0,.06,0,3.5,.06,.08,ST,'metal');for(const s of[-1,1])b.box(s*1.72,-.3,0,.06,2.6,.08,ST,'metal')});for(const s of[1,-1])b.at(a[0]+(c[0]-a[0])*u,0,a[1]+(c[1]-a[1])*u,an+s*PI/2,()=>b.at(0,0,0,0,()=>{b.box(0,.42,.34,2.8,.05,.42,'#a4713f','wood');for(const e of[-1,1])b.box(e*1.1,-.2,.34,.06,.62,.34,DK,'metal')}))}}}
 // ==== 4. Herter's service building ====
 {const q=roof(SERV,2.86,.36);walk(inset(q,.6),3,(x,z)=>spot(x,2.83,z,.11));
  for(const[x,z,r,n]of[[-14.6,35.6,3.55,22],[.4,39.2,3.85,24]]){b.cyl(x,-.6,z,r,r,3.45,'#e4e0d3','matte',48).cyl(x,-.6,z,r+.04,r+.04,.95,'#8d897f','stone',48);b.at(x,0,z,0,()=>b.ring(n,r,i=>i%4!==1&&b.box(0,1.75,.01,.72,.78,.06,'#33434d','bvGlass').box(0,1.7,.03,.84,.05,.1,WH,'matte')))}
  b.at(-7.1,0,37.4,-.24,()=>{b.box(0,-.6,0,8.5,3.45,2.6,'#e4e0d3','matte').box(0,-.6,0,8.52,.95,2.68,'#8d897f','stone');for(const s of[0,PI])b.at(0,0,0,s,()=>{for(const x of[-2.4,2.4])b.box(x,.0,1.33,1,2.15,.08,'#3c5a50','paint').box(x+.36,1,1.39,.04,.16,.04,'#c9ccca','metal');b.box(0,1.75,1.31,2.2,.78,.06,'#33434d','bvGlass')});sign(-2.4,2.25,1.4,.5,.34,130,'lit',board(BLUE,'WC','#fff',.75));sign(2.4,2.25,1.4,1.5,.3,130,'flat',board('#e4e0d3','Dienstgebäude','#2a2d2e',.6));});
  bench(-5.6,34.1,PI-.22,3);bench(-1.2,34.9,PI-.22,2.6)}
 // ==== 5. Café Odeon, ground floor of the Usterhof ====
 const CO='#cdbf9f',CO2='#b9a985',WIN='#3a2f28',BR='#c79a45';
 const bay=(w,h,o={})=>{const r=w/2,p=[[-r,.12]];p.push([r,.12]);for(let i=0;i<=14;i++){const a=i/14*PI;p.push([Math.cos(a)*r,h-r*.55+Math.sin(a)*r*.55])}return p};
 const odeon=(n,H,l)=>{const w=l/n,ow=w*.72,h=3.75,shape=(x)=>bay(ow,h).map(p=>[p[0]+x,p[1]]),H0=[];for(let i=0;i<n;i++)H0.push(shape((i-(n-1)/2)*w));
  b.slab([[-l/2,-1],[l/2,-1],[l/2,H],[-l/2,H]],.42,.4,CO,'bvStone',H0);b.box(0,H,.24,l,.16,.62,CO2,'stone').box(0,H+.16,.3,l,.14,.82,CO2,'stone').box(0,-1,.45,l,1.28,.06,'#7b7466','stone');
  for(let i=0;i<n;i++)b.at((i-(n-1)/2)*w,0,0,0,()=>{b.slab(bay(ow-.04,h-.02),.1,.04,WIN,'bvGlass');for(const s of[-1,0,1])b.box(s*ow*.25,.12,.14,.06,h-.35-Math.abs(s)*.12,.07,'#5b3a22','wood');b.box(0,2.72,.14,ow,.09,.08,'#5b3a22','wood').box(0,.12,.14,ow-.06,.5,.07,'#5b3a22','wood');
   b.box(0,h-.12,.46,.34,.55,.14,CO2,'stone');b.box(0,.95,.13,ow-.1,.03,.03,BR,'gold');
   // half drawn striped awning
   const aw=ow+.3,k=8;for(let j=0;j<k;j++){const x0=-aw/2+aw*j/k,x1=x0+aw/k,c=j%2?'#efe6d2':'#7c1e22';b.face([[x0,2.75,1.5],[x1,2.75,1.5],[x1,3.2,.44],[x0,3.2,.44]],c,'matte').face([[x1,2.73,1.5],[x0,2.73,1.5],[x0,3.18,.44],[x1,3.18,.44]],c,'matte').face([[x0,2.52,1.51],[x1,2.52,1.51],[x1,2.75,1.5],[x0,2.75,1.5]],c,'matte')}
   pool(0,.3,1.9,1.9,1.9,'#ffa850',.6)})};
 front(-7.1,-69.7,2.7,-56.8,l=>{b.at(0,-.42,0,0,()=>{odeon(5,4.75,l-.1);sign(0,4.0,.47,5.4,.62,90,'flat',(g,W,H)=>{g.fillStyle='#39231a';g.fillRect(0,0,W,H);g.strokeStyle='#c79a45';g.lineWidth=2;g.strokeRect(4,4,W-8,H-8);txt(g,'Grand Café  ODEON  seit 1911',W/2,H*.54,H*.56,'#eac67a',{f:'Georgia,"Times New Roman",serif',max:W*.92})})})});
 front(8.8,-55.9,16.2,-60.8,l=>b.at(0,-.1,0,0,()=>{odeon(3,4.45,l-.1);sign(0,3.88,.47,3,.44,100,'flat',board('#39231a','Café · Bar','#eac67a',.66,{f:'Georgia,serif'}))}));
 b.at(5.9,-.3,-56.9,0,()=>{const r=3.42;const seg=(a,fn)=>b.at(0,0,0,a,fn);b.cyl(0,4.5,0,r+.12,r+.12,.17,CO2,'stone',40).cyl(0,4.67,0,r+.3,r+.3,.15,CO2,'stone',40);
  for(let i=0;i<5;i++)seg(-.76+i*.55,()=>{const w=2*r*Math.tan(.275);b.slab([[-w/2,-1],[w/2,-1],[w/2,4.5],[-w/2,4.5]],r,.3,CO,'bvStone',[i===2?bay(1.35,3.5):bay(1.3,3.5)]);b.slab(bay(1.34,3.52),r-.22,.04,WIN,'bvGlass').box(0,.12,r-.16,.06,3.2,.06,'#5b3a22','wood').box(0,2.6,r-.16,1.3,.08,.07,'#5b3a22','wood');
   if(i===2){for(const s of[-1,1])b.box(s*.3,.9,r-.1,.035,.7,.05,BR,'gold');b.box(0,-.1,r+.3,1.8,.2,.6,'#8d897f','stone')}else b.box(0,.12,r-.15,1.3,.45,.06,'#5b3a22','wood');
   for(const s of[-1,1])b.box(s*w/2,2.55,r+.12,.1,.05,.3,BR,'gold').sphere(s*w/2,2.45,r+.24,.13,'#ffe6b4','glow',10)});
  // letters around the corner, gold by day, lit by night
  'ODEON'.split('').forEach((c,i)=>seg(.34+(i-2)*.2,()=>{const s=.62,z=r+.4,y=4.86,T=(p,sm)=>{b.tube(p.map(q=>[q[0]*s,y+q[1]*s,z]),.052,BR,'gold',8,sm);b.tube(p.map(q=>[q[0]*s,y+q[1]*s,z+.05]),.02,'#ffd27a','glow',5,sm)},O=[];for(let k=0;k<=16;k++)O.push([Math.sin(k/8*PI)*.42,.5+Math.cos(k/8*PI)*.5]);
   if(c==='O')T(O);if(c==='D')T([[-.35,0],[-.35,1],[0,1],[.28,.82],[.38,.5],[.28,.18],[0,0],[-.35,0]]);if(c==='E'){T([[.3,0],[-.3,0],[-.3,1],[.3,1]]);T([[-.3,.52],[.2,.52]])}if(c==='N')T([[-.35,0],[-.35,1],[.35,0],[.35,1]])}));
  pool(1.6,.36,5,4.2,3.6,'#ffa850',.55)});
 // ==== 6. the cinema on Theaterstrasse ====
 front(29,-4.2,44.3,13.1,l=>{const W=l-.3,GR='#17191c',RED='#ff2418',PK='#ff5a8a',CY='#5fd8ff';
  b.box(0,-.8,.12,W,5.1,.24,GR,'paint').box(0,-.8,.26,W+.04,.98,.06,'#2c2f33','stone');
  // foyer doors
  b.box(0,.02,.25,9.4,3.1,.05,'#e7c79a','bvWarm');for(let i=0;i<=6;i++)b.box(-4.7+i*9.4/6,0,.32,.09,3.15,.12,BR,'gold');b.box(0,3.1,.32,9.5,.1,.14,BR,'gold').box(0,2.3,.31,9.4,.05,.08,BR,'gold');for(let i=0;i<6;i++){b.box(-3.92+i*9.4/6,.02,.36,1.42,2.26,.02,'#cfe0e0','pane');for(const s of[-1,1])b.box(-3.92+i*9.4/6+s*.09,.8,.4,.03,.6,.04,BR,'gold');b.box(-3.92+i*9.4/6,0,.31,.05,2.3,.06,BR,'gold')}
  b.box(0,-.4,.9,9.8,.44,1.3,'#4a4c4e','stone').box(0,.041,.95,6,.012,1.1,'#8e1d22','matte');
  // posters of films that do not exist
  const FILM=[['#12324f','#f2b63c','NACHT AM','MYTHENQUAI'],['#8c1c2b','#f6e7c8','DAS LETZTE','TRAM'],['#e9b83a','#1b2a30','FÖHN',''],['#1f5b4c','#f4efe0','DIE UHR-','MACHERIN'],['#ece4d2','#b8231f','EIN SOMMER','IM LETTEN'],['#2b1f47','#ff8f6b','NEBEL-','MEER']];
  FILM.forEach(([c,d,s,t],i)=>{const x=(i<3?-10.2+i*2.05:6.1+(i-3)*2.05);b.box(x,.72,.27,1.55,2.2,.08,BR,'gold');sign(x,.79,.32,1.42,2.06,150,'lit',(g,W,H)=>{const r=kit.rng(s);g.fillStyle=c;g.fillRect(0,0,W,H);g.fillStyle=d;g.globalAlpha=.9;if(i===1){g.fillRect(W*.2,H*.34,W*.6,H*.3);g.fillStyle=c;for(let k=0;k<4;k++)g.fillRect(W*(.25+k*.135),H*.39,W*.09,H*.1)}else if(i===3||i===0){g.beginPath();g.arc(W/2,H*.36,W*.27,0,7);g.fill();if(i===3){g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.moveTo(W/2,H*.23);g.lineTo(W/2,H*.36);g.lineTo(W*.66,H*.42);g.stroke()}else for(let k=0;k<7;k++)g.fillRect(W*(.2+r()*.2),H*(.52+k*.022),W*(.2+r()*.3),3)}else{for(let k=0;k<3;k++){g.globalAlpha=.35+k*.28;g.beginPath();g.moveTo(0,H*.68);for(let q=0;q<=6;q++)g.lineTo(W*q/6,H*(.3+k*.1+r()*.14));g.lineTo(W,H*.68);g.fill()}}g.globalAlpha=1;txt(g,s,W/2,H*(t?.76:.8),H*(t?.085:.14),d,{w:900,max:W*.9});if(t)txt(g,t,W/2,H*.86,H*.085,d,{w:900,max:W*.9});txt(g,'Ab Donnerstag im Kino',W/2,H*.95,11,d,{w:400})})});
  // canopy: long, thin, rounded ends, title strip lit from within
  const cw=10.4,cd=2.7,co=[[-cw,.2],[-cw,cd-1.2],[-cw+.35,cd-.4],[-cw+1.2,cd],[cw-1.2,cd],[cw-.35,cd-.4],[cw,cd-1.2],[cw,.2]];b.prism(co,3.62,.1,'#d9d4c8','bvWarm').prism(co.map(p=>[p[0]*1.004,p[1]+(p[1]>.3?.03:0)]),3.72,.62,'#1b1d20','paint').prism(co.map(p=>[p[0]*1.008,p[1]+(p[1]>.3?.08:0)]),4.34,.08,'#c9ccca','metal');
  for(let j=0;j<3;j++)for(let i=0;i<20;i++)b.sphere(-9.5+i,3.6,.65+j*.75,.055,'#ffe2a8','light',6);
  sign(0,3.76,cd+.045,18.2,.54,64,'lit',(g,W,H)=>{g.fillStyle='#fbf6e6';g.fillRect(0,0,W,H);g.strokeStyle='#c9c2ae';for(const y of[.06,.94]){g.beginPath();g.moveTo(0,H*y);g.lineTo(W,H*y);g.stroke()}txt(g,'NACHT AM MYTHENQUAI   ·   DAS LETZTE TRAM   ·   FÖHN',W/2,H*.55,H*.74,'#16181a',{w:800,max:W*.94})});
  for(const[y,c]of[[4.5,RED],[4.62,PK]])b.tube([...co.slice(1,7).map(p=>[p[0]*.995,y,p[1]-.05])],.028,c,'bvNeon',6);
  for(const s of[-1,1])for(const x of[4.2,8.6])b.tube([[s*x,4.4,2.1],[s*x,6.6,.1]],.025,ST,'metal',6);
  // CORSO in neon tubes
  const S=1.75,arc=(cx,cy,rx,ry,a,e,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*PI;return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]}),G={C:[arc(0,.5,.38,.5,.26,1.74)],O:[arc(0,.5,.4,.5,0,2,18)],R:[[[-.32,0],[-.32,1],[.02,1]],arc(.02,.75,.27,.25,.5,-.5,8),[[.02,.5],[-.32,.5]],[[0,.5],[.32,0]]],S:[[...arc(0,.755,.3,.245,.15,1.5,10),...arc(0,.255,.32,.255,.5,-.85,10)]]};
  [...'CORSO'].forEach((c,i)=>b.at((i-2)*1.95,4.72,1.55,0,()=>{for(const s of G[c]){const p=s.map(q=>[q[0]*S,q[1]*S]);b.tube(p.map(q=>[...q,0]),.12,'#6d1512','paint',8);b.tube(p.map(q=>[...q,.12]),.036,'#ff3a24','bvNeon',6);b.tube(p.map(q=>[q[0]*1.0,q[1],.09]),.06,'#ff1a10','bvNeon',6)}for(const s of[-1,1])b.box(s*.35,-.35,-.05,.05,.5,.05,DK,'metal')}));
  // blade sign and neon lines up the front
  for(const s of[-1,1]){for(const[k,c]of[[0,CY],[.16,PK],[.32,RED]])b.tube([[s*(W/2-.35-k),4.6,.1],[s*(W/2-.35-k),16.4+k,.1],[s*(W/2-1.3-k),17.4+k*.4,.1]],.03,c,'bvNeon',6)}
  b.at(-W/2+.15,7.2,.1,0,()=>{b.box(0,0,.85,.26,5,1.2,GR,'paint').box(0,.8,.12,.08,.08,.3,ST,'metal').box(0,4,.12,.08,.08,.3,ST,'metal');for(const s of[-1,1])b.at(s*.14,0,.85,s*PI/2,()=>{if(b.kino)quad(0,.1,.01,1.05,4.8,'lit',b.kino);else b.kino=sign(0,.1,.01,1.05,4.8,70,'lit',(g,W,H)=>{g.fillStyle='#2a0b10';g.fillRect(0,0,W,H);g.strokeStyle='#ffcf6a';g.setLineDash([2,8]);g.lineCap='round';g.lineWidth=5;g.strokeRect(6,6,W-12,H-12);g.setLineDash([]);[...'KINO'].forEach((c,i)=>txt(g,c,W/2,H*(.15+i*.235),W*.74,'#ff6a4a',{w:900}))})})});
  pool(0,.05,3,12,5,'#ffb36a',.75);pool(0,.06,5.5,12,6.5,'#ff2a1c',.4);pool(0,6.2,.06,8,4.5,'#ff2414',.55,true)});
 // ==== 7. the sausage grill ====
 const saus=(x,y,z,c)=>b.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.012,-.11],[.014,0],[-.012,.11]].map(p=>new THREE.Vector3(p[0],0,p[1]))),4,.026,7),c,'paint',b._t(x,y,z)).sphere(x-.012,y,z-.11,.026,c,'paint',6).sphere(x-.012,y,z+.11,.026,c,'paint',6);
 let grillM;front(63.1,33,72,44.1,()=>{grillM=b.m.clone();const w=8.6,RD='#b3201f';
  b.box(0,-.6,.1,w,4,.18,'#efe9db','bvTile').box(0,2.55,.24,w,.9,.12,RD,'bvRed');for(const s of[-1,1])b.box(s*w/2,-.6,.95,.16,3.95,1.75,RD,'bvRed');
  b.box(0,-.6,1.72,w,1.62,.12,RD,'bvRed').box(0,-.6,1.79,w,.75,.04,'#4b4d4e','stone').box(0,1.02,1.62,w+.05,.05,.62,'#cfd2d1','metal');for(let i=0;i<14;i++)b.box(-w/2+.35+i*.61,.25,1.79,.05,.68,.02,'#efe9db','paint');
  // canopy, warm soffit, sign
  b.prism([[-w/2-.2,.15],[-w/2-.2,2.5],[-w/2+.2,2.85],[w/2-.2,2.85],[w/2+.2,2.5],[w/2+.2,.15]],3.02,.07,'#fff1d2','bvWarm').prism([[-w/2-.22,.12],[-w/2-.22,2.52],[-w/2+.2,2.88],[w/2-.2,2.88],[w/2+.22,2.52],[w/2+.22,.12]],3.09,.72,RD,'bvRed');
  sign(0,3.13,2.91,7.6,.62,90,'lit',(g,W,H)=>{g.fillStyle='#b3201f';g.fillRect(0,0,W,H);txt(g,'Bürli-Egge',W*.27,H*.53,H*.86,'#ffd23e',{f:'Georgia,serif',w:700,max:W*.5});txt(g,'Grill am Bellevue · scharfe Senf',W*.74,H*.55,H*.4,'#fff',{max:W*.47})});
  // menu boards
  const M=[['Bratwurst','8.50'],['Cervelat','7.50'],['Schüblig','9.–'],['Bürli, extra','1.50'],['Bier vom Fass','6.–']];
  for(const s of[-1,1])sign(s*2.35,1.72,.22,2.9,1,110,'lit',(g,W,H)=>{g.fillStyle='#20231f';g.fillRect(0,0,W,H);if(s<0){txt(g,'Vom Grill',W*.05,15,19,'#ffd23e',{a:'left'});M.forEach(([a,p],i)=>{txt(g,a,W*.05,37+i*16,14,'#fff',{a:'left',w:600});txt(g,p,W*.95,37+i*16,14,'#fff',{a:'right',w:600})})}else{txt(g,'Alles mit knusprigem Bürli',W/2,20,18,'#ffd23e',{max:W*.94});txt(g,'und Senf: scharf!',W/2,46,24,'#fff');g.strokeStyle='#c4783a';g.lineWidth=17;g.lineCap='round';g.beginPath();g.arc(W*.36,58,46,.25*PI,.72*PI);g.stroke();g.fillStyle='#c08a48';g.beginPath();g.ellipse(W*.68,86,34,17,0,0,7);g.fill();g.strokeStyle='#f3dfb5';g.lineWidth=3;g.beginPath();g.moveTo(W*.6,82);g.lineTo(W*.76,82);g.stroke()}});
  // grill with the sausages
  b.box(-1.5,.6,1.1,2.6,.42,.75,'#3a3d3f','metal').box(-1.5,1.03,1.1,2.4,.02,.6,'#ff5a1c','light').box(-1.5,1.045,1.1,2.4,.012,.6,'#2a1510','matte');for(let i=0;i<24;i++)b.box(-2.66+i*.101,1.075,1.1,.012,.012,.66,'#6d7072','metal');
  for(let i=0;i<14;i++)for(let j=0;j<2;j++){if(rnd()<.12)continue;const x=-2.56+i*.166,z=.95+j*.3,c=['#d9b98c','#c98f55','#a85f31','#8f3b22'][(i/3.6|0)];saus(x,1.115,z,c)}
  b.box(-1.5,2.45,1,2.7,.35,.9,'#b9bdbd','metal');
  // Bürli in baskets, mustard, plates, till, beer tap
  for(const x of[.55,1.35]){b.cyl(x,1.07,1.6,.24,.31,.16,'#a4713f','wood',14);for(let i=0;i<9;i++){const a=i*2.4,r=i<6?.17:.07;b.at(x+Math.sin(a)*r,1.24+(i>5?.07:0),1.6+Math.cos(a)*r,a,()=>b.dome(0,-.04,0,.095,i%2?'#b9793a':'#a5642c','matte',8,.75).box(0,.022,0,.11,.012,.02,'#ecd3a2','matte'))}}
  for(const x of[-3.6,-.05,2.2,3.7])b.cyl(x,1.07,1.72,.05,.05,.17,'#f2b90f','paint',10).cone(x,1.24,1.72,.04,.08,'#f2b90f','paint',8);
  b.box(2.85,1.07,1.6,.34,.2,.3,DK,'paint').box(2.85,1.27,1.5,.3,.2,.04,DK,'paint').cyl(3.3,1.07,1.5,.04,.04,.38,BR,'gold',8).sphere(3.3,1.48,1.5,.07,BR,'gold',8);for(let i=0;i<5;i++)b.box(1.85,1.07+i*.012,1.65,.22,.009,.16,'#f4f1e8','matte');
  // standing tables with plates: sausage, mustard, roll
  for(const[x,z]of[[-5.7,3.2],[-6.4,5.4],[5.9,3.4]])b.at(x,-.02,z,x,()=>{b.cyl(0,0,0,.27,.25,.04,DK,'metal',16).cyl(0,0,0,.035,.035,1.08,ST,'metal',8).cyl(0,1.08,0,.4,.4,.035,'#e9e4d6','paint',22);for(const s of[-1,1])b.at(s*.18,1.12,.04*s,s,()=>b.box(0,0,0,.24,.008,.16,'#fbf9f2','matte').tube([[-.09,.03,.02],[0,.035,-.02],[.08,.03,.02]],.021,'#a85f31','paint',7,true).cyl(.07,.008,.05,.028,.02,.014,'#e8b01a','paint',8).dome(-.06,.0,.06,.04,'#b9793a','matte',8,.8));b.cyl(0,1.115,.24,.035,.035,.18,'#d99a2b','bvWarm',10).cyl(0,1.295,.24,.037,.037,.03,'#fff','matte',10)});
  pool(0,.05,3.2,6.5,4,'#ffb765',.9)});
 // ---- finish ----
 const G=b.build(),tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 for(const k in Q){const q=Q[k],n=q.p.length/3,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(q.u,2));geo.computeVertexNormals();const m=new THREE.MeshStandardMaterial({map:tex,roughness:.55,polygonOffset:true,polygonOffsetFactor:-1});patch(m,{emit:k==='lit'?'totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*1.15);':'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.22;'});const o=new THREE.Mesh(geo,m);o.receiveShadow=true;G.add(o)}
 {const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(LP,3));geo.setAttribute('col',new THREE.Float32BufferAttribute(LC,3));const m=new THREE.ShaderMaterial({uniforms:{uNight:kit.U.night},vertexShader:'attribute vec3 col;varying vec3 c;void main(){c=col;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 c;uniform float uNight;void main(){gl_FragColor=vec4(c*uNight*.42,1.);}',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});const o=new THREE.Mesh(geo,m);o.renderOrder=3;G.add(o)}
 // the queue, the people eating and the one at the grill
 if(ctx.registry.has('person')){const T=new THREE.Group();T.applyMatrix4(grillM);G.add(T);for(const[v,x,z,a]of[[4,-1.5,.62,PI],[2,.5,2.55,0],[9,1.1,3.3,.5],[14,1.9,3.75,1.1],[6,2.8,3.95,1.45],[19,3.7,4.2,1.3],[11,-5.75,3.85,.05],[17,-5.1,3.0,1.4]])try{const o=await ctx.registry.object('person',v);o.position.set(x,-.02,z);o.rotation.y=a;T.add(o)}catch(e){}}
 return G}};
