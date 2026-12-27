// Mobimo Tower (Diener & Diener, 2011: pentagonal plan, 24 storeys, hotel below and flats above) and the Technopark (1993: three office wings, glazed halls between them).
// Outlines, roof heights and the comb plan follow the official model. Window sizes, interiors and the forecourt's wind sculpture are our own estimates.
const X=-1779,Z=-1648;
const E=[23.9,-1],N=[-16.2,-23.5],W=[-30.5,-6.1],SW=[-9.8,16.1],S=[14.6,23.9],PENTA=[E,N,W,SW,S];   // left to right seen from outside
const mid=[-3.6,2],inset=k=>PENTA.map(p=>[mid[0]+(p[0]-mid[0])*k,mid[1]+(p[1]-mid[1])*k]);
const STONES=['#d6cebd','#d9d2c2','#d2c9b7','#d8cfbd','#cfc7b6'],BAND='#cbc2b0',REV='#bdb4a2',BRONZE='#6e5a41',GLASS=['#33414a','#3a4850','#2f3c45'],LIT='#474540',CURT=['#8f8b80','#9a9384','#7d7c76'];
const BRICK='#d2c8b1',CONC='#b4b0a5',STEEL='#5c666a',ALU='#a5abab';
const TA=-.4353,TX=14.1,TZ=-142.1,TY=-.45;      // the Technopark's own axes: x along the front, -z into the block
const WING=[[0,17.7],[41.3,60.6],[84,103.7]],HALL=[[17.7,41.3],[60.6,84]];
const F0=10.4,HOTEL=13,HH=3.1,FLAT=9,FH=3.45,TOP=83.8;
export default{id:'mobimo',name:'Mobimo Tower und Technopark',x:X,z:Z,radius:1800,
hide:[{id:'0A974ED3'},{id:'D7559550'}],
clear:[{x:X-4,z:Z,r:27},{x:X+12,z:Z-29,r:5}],
solid:[[-1722.4,-1756.4,-1722.4,-1756.4,1.3]],
build(ctx,kit){
 const T=kit.THREE,b=new kit.Builder(),R=kit.rng('mobimo'),pick=a=>a[R()*a.length|0];
 kit.MAT.mobimoGlass??=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.1,metalness:.55}),{});
 kit.MAT.mobimoRoom??=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.12,metalness:.5}),{emit:'totalEmissiveRadiance+=vec3(1.,.62,.29)*vColor.g*uNight*(4.+7.*h31(floor(wp*.31)));'});
 kit.MAT.mobimoLobby??=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=vColor.rgb*vec3(1.,.8,.56)*uNight*.75;'});
 const quad=(x0,x1,y0,y1,z,c,m='stone')=>b.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,m);
 const sideR=(x,y0,y1,z0,z1,c,m='stone')=>b.face([[x,y0,z1],[x,y0,z0],[x,y1,z0],[x,y1,z1]],c,m);   // looks to +x
 const sideL=(x,y0,y1,z0,z1,c,m='stone')=>b.face([[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],c,m);   // looks to -x
 const up=(x0,x1,y,z0,z1,c,m='stone')=>b.face([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],c,m);
 const down=(x0,x1,y,z0,z1,c,m='stone')=>b.face([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],c,m);
 const ledge=(x0,x1,y,h,z0,z1,c,m='stone')=>{quad(x0,x1,y,y+h,z1,c,m);up(x0,x1,y+h,z0,z1,c,m);down(x0,x1,y,z0,z1,c,m)};
 const person=(B,x,y,z,ry,top,leg,hair='#3a2a20')=>B.at(x,y,z,ry,()=>{for(const s of[-.1,.1])B.cyl(s,0,0,.07,.09,.82,leg,'matte',6);B.cyl(0,.8,0,.17,.21,.6,top,'matte',8).sphere(0,1.6,0,.12,'#d9ab8a','matte',8).sphere(0,1.65,-.02,.125,hair,'matte',8);for(const s of[-1,1])B.tube([[s*.23,1.36,0],[s*.28,1.08,.05],[s*.2,.92,.24]],.05,top,'matte',5)});

 // ---------- tower ----------
 const wall=(A,B,fn)=>{const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz);b.at(A[0],0,A[1],Math.atan2(-dz,dx),()=>fn(l))};
 const pane=(x0,x1,y0,y1,z,lit)=>{const on=R()<lit;quad(x0,x1,y0,y1,z,on?LIT:pick(GLASS),on?'mobimoRoom':'mobimoGlass')};
 for(let f=0;f<5;f++)wall(PENTA[f],PENTA[(f+1)%5],l=>{
  const n=2*Math.round(l/5.3),g=l/n;
  const storey=(y,h,ww,sill,wh,flat)=>{const s=(g-ww)/2,y1=y+h;
   for(let i=0;i<n;i++){const x=i*g,a=x+s,c=x+g-s,w0=y+sill,w1=w0+wh,lg=flat&&(i%4===2)&&i>1&&i<n-2,d=lg?-1.75:-.42;
    quad(x,a,y,y1,0,pick(STONES));quad(c,x+g,y,y1,0,pick(STONES));
    quad(a,c,y,w0,-.09,BAND);quad(a,c,w1,y1,-.09,BAND);
    sideR(a,y,y1,d,0,REV);sideL(c,y,y1,d,0,REV);up(a,c,w0,d,-.09,'#d8d1c2');down(a,c,w1,d,-.09,'#8f887a');
    quad(a,c,w0,w1,d,BRONZE,'metal');const t=.08,m=a+(c-a)*(i%2?.36:.64);
    if(lg){pane(a+t,c-t,w0+t,w1-t,d+.03,.4);b.box((a+c)/2,w0+.98,-.2,c-a,.06,.06,BRONZE,'metal');quad(a,c,w0+.02,w0+.96,-.2,'#9fb3b4','pane');
     if(R()<.6)b.geo(new T.IcosahedronGeometry(.32,0),pick(['#4d7038','#61823f','#3f6236']),'leaf',new T.Matrix4().makeTranslation(a+.5+R()*(ww-1),w0+.75,-.7));}
    else{const lit=flat?.42:.34,on=R()<lit,G=on?LIT:pick(GLASS),M=on?'mobimoRoom':'mobimoGlass';quad(a+t,m-.04,w0+t,w1-t,-.39,G,M);quad(m+.04,c-t,w0+t,w1-t,-.39,G,M);
     const r=R();if(r<.42)quad(a+t,a+t+(m-a)*(.35+r),w0+t,w1-t,-.375,pick(CURT),'mobimoGlass');else if(r>.86)quad(m+.04,c-t,w1-t-wh*(r-.6),w1-t,-.375,'#aaa594','matte')}}};
  for(let j=0;j<HOTEL;j++)storey(F0+j*HH,HH,1.72,.62,1.92,false);
  const y2=F0+HOTEL*HH;for(let j=0;j<FLAT;j++)storey(y2+j*FH,FH,2.02,.3,2.62,true);
  const y3=y2+FLAT*FH;quad(0,l,y3,TOP,0,'#d6cebd');down(0,l,y3,-.1,0,REV);down(0,l,F0+.005,-.6,0,REV);b.box(l/2,TOP,-.3,l+.35,.12,.75,'#a89f8d','stone');quad(0,l,y3,TOP,-.6,REV);b.face([[l,y3,-.6],[0,y3,-.6],[0,TOP,-.6],[l,TOP,-.6]],REV,'stone');
  // two tall public storeys: a pier on every second axis
  const G=g*2,k=n/2,p=.55;
  for(let i=0;i<=k;i++){const x=i*G,a=i?x-p:0,c=i<k?x+p:l;quad(a,c,-1.5,F0,0,pick(STONES));if(i)sideL(a,-1.5,F0,-.6,0,REV);if(i<k)sideR(c,-1.5,F0,-.6,0,REV);
   for(const y of[2.6,5.2,7.8])quad(a,c,y-.012,y+.012,.012,'#9d9483','matte')}
  for(let i=0;i<k;i++){const a=i*G+p,c=(i+1)*G-p,door=f===0&&i===(k>>1);
   ledge(a,c,5.15,1.35,-.6,-.09,BAND);ledge(a,c,9.7,.7,-.6,-.09,BAND);if(!door)ledge(a,c,-1.5,1.72,-.6,-.15,'#a59c8a');
   quad(a,c,6.5,9.7,-.5,BRONZE,'metal');for(let q=0;q<3;q++){const w=(c-a)/3;pane(a+q*w+.05,a+(q+1)*w-.05,6.58,9.62,-.46,.5)}
   quad(a,c,door?3:.22,5.15,-.42,'#a9bcbc','pane');for(let q=0;q<=3;q++)if(!door||q%3===0)b.box(a+(c-a)*q/3,.2,-.42,.07,4.95,.12,BRONZE,'metal');b.box((a+c)/2,3,-.42,c-a,.07,.12,BRONZE,'metal');
   // lobby, bar and restaurant behind the glass
   const cx=(a+c)/2;b.cyl(cx,3.35,-2.1,.27,.17,.34,'#ffd49a','light',10).cyl(cx,3.69,-2.1,.012,.012,1.4,'#222','matte',4);
   if(!door&&i&&i<k-1){if((i+f)%2){b.cyl(cx,.1,-2.1,.05,.05,.7,'#2c2c2c','metal',6).cyl(cx,.8,-2.1,.45,.45,.04,'#7b5637','wood',14);for(const s of[-1,1])b.box(cx+s*.8,.1,-2.1,.46,.44,.46,'#4a3a33','matte').box(cx+s*1,.5,-2.1,.07,.5,.46,'#4a3a33','matte');if(R()<.6)person(b,cx+.62,-.22,-2.1,-1.57,pick(['#34506b','#7c3b3b','#d8d2c4']),'#2b2d33')}
    else for(const s of[-1,1])b.at(cx+s*.85,.1,-2.2,-s*.5,()=>{b.box(0,.12,0,.8,.32,.75,'#8c6a45','matte').box(0,.4,-.32,.8,.5,.14,'#8c6a45','matte');for(const q of[-1,1])b.box(q*.36,.4,0,.1,.22,.7,'#7d5d3b','matte')})}
   if(door)entrance(cx,c-a)}
 });
 function entrance(x,w){
  b.at(x,0,0,0,()=>{
   b.box(0,4.15,1.9,w+4.4,.3,4.6,'#5f4e39','metal').box(0,4.12,1.9,w+4,.03,4.2,'#cdbb95','matte');for(let i=0;i<5;i++)for(const z of[.8,2.9])b.cyl(-3+i*1.5,4.085,z,.09,.09,.03,'#ffe2b0','light',8);
   for(const s of[-1,1])b.cyl(s*(w/2+1.7),0,3.7,.09,.09,4.15,BRONZE,'metal',10);
   b.text('MOBIMO TOWER',0,4.3,4.215,{size:.2,color:'#f2e3c0',weight:500,glow:.8});
   b.at(0,.05,2.4,0,()=>b.box(0,-.6,4.2,11.5,.6,8.4,'#a29e94','stone'),1,.055);
   // revolving door
   b.cyl(0,2.75,-.2,1.32,1.32,.32,BRONZE,'metal',24).cyl(0,.06,-.2,1.3,1.3,2.7,'#a9bcbc','pane',20,true).cyl(0,.05,-.2,1.32,1.32,.03,'#3b3835','matte',24);for(let i=0;i<4;i++)b.at(0,.08,-.2,.4+i*Math.PI/2,()=>b.box(.62,0,0,1.2,2.66,.03,'#a9bcbc','pane').box(1.2,0,0,.05,2.66,.05,BRONZE,'metal').box(.9,1,.05,.03,.4,.03,'#d8c9a0','metal'));
   b.box(0,.075,2.3,2.6,.02,3.4,'#5b2630','matte');
   for(const s of[-1,1])b.at(s*3.1,.05,1.1,0,()=>{b.box(0,0,0,.8,.7,.8,'#46413a','paint').cyl(0,.6,0,.05,.05,.9,'#5a4632','wood',6);for(const[y,r]of[[1.55,.44],[2.15,.33],[2.6,.22]])b.geo(new T.IcosahedronGeometry(r,1),'#3f6236','leaf',new T.Matrix4().makeTranslation(0,y,0))});
   // brass luggage trolley
   b.at(-4.3,.05,2.6,.5,()=>{b.box(0,.2,0,1.1,.07,.6,'#6d2530','matte');for(const s of[-1,1]){for(const q of[-1,1])b.sphere(s*.45,.1,q*.24,.1,'#222','matte',8).tube([[s*.5,.24,q*.26],[s*.5,1.5,q*.26]],.02,'#d8b45a','gold',6);b.tube([[s*.5,1.5,-.26],[s*.3,1.85,0],[s*.5,1.5,.26]],.02,'#d8b45a','gold',6,true)}b.tube([[-.42,1.74,0],[.42,1.74,0]],.02,'#d8b45a','gold').box(-.2,.27,0,.5,.62,.3,'#2f5f78','paint').box(.28,.27,.04,.36,.5,.26,'#c9572f','paint').box(-.15,.89,0,.46,.2,.3,'#6b4a30','matte')});
   person(b,2.2,.05,2.2,.4,'#2b2f3c','#23252c')})}
 b.prism(inset(1.16),-.5,.555,'#a9a59b','stone').prism(inset(.975),-.3,.4,'#8a7a66','mobimoLobby').prism(inset(.98),5.2,.2,'#d9d0bd','mobimoLobby').prism(inset(.72),0,5.2,'#8d6a48','mobimoLobby').prism(inset(.985),82.2,.2,'#8d8a82','matte');
 b.at(-5.9,82.4,-2.2,-.507,()=>{b.box(0,0,0,16,3.2,7.4,'#9b978d','metal');for(let i=0;i<20;i++)for(const s of[-1,1])b.box(-7.6+i*.8,.3,s*3.75,.1,2.6,.12,'#7d7a72','metal');b.cyl(5,3.2,0,.05,.03,5,'#c9cccb','metal',6).sphere(5,8.2,0,.16,'#ff3322','glow',8)});

 // ---------- Technopark ----------
 // office front of w metres; b's origin at its left end, wall face z=0
 const office=(w,o={})=>{const n=Math.max(1,Math.round(w/3.6)),g=w/n,{gf=true,base=0,h=24.4}=o;
  for(let j=base?1:0;j<6;j++){const y=j?5.2+(j-1)*3.5:0,sill=j?.95:.45,top=j?3.05:4.4,hh=j?3.5:5.2;
   if(j)quad(0,w,y-.02,y+sill,0,BRICK,'brick');else quad(0,w,-2,sill,0,CONC,'stone');quad(0,w,y+top,y+hh+(j===5?0:-.02),0,j?BRICK:CONC,j?'brick':'stone');
   for(let i=0;i<=n;i++){const x=i*g,a=Math.max(0,x-.2),c=Math.min(w,x+.2);quad(a,c,y+sill,y+top,0,j?BRICK:CONC,j?'brick':'stone');if(i)sideL(a,y+sill,y+top,-.24,0,'#a89f8c','matte');if(i<n)sideR(c,y+sill,y+top,-.24,0,'#a89f8c','matte')}
   down(0,w,y+top,-.25,0,'#a89f8c','matte');up(0,w,y+sill,-.24,.07,ALU,'metal');quad(0,w,y+sill-.07,y+sill,.07,ALU,'metal');quad(0,w,y+sill,y+top,-.24,STEEL,'paint');
   for(let i=0;i<n;i++){const a=i*g+.24,ww=(g-.48)/2,on=R()<.3;for(let q=0;q<2;q++)quad(a+q*ww+.04,a+(q+1)*ww-.04,y+sill+.07,y+top-.07,-.21,on?LIT:pick(GLASS),on?'mobimoRoom':'mobimoGlass');
    const r=R();if(j&&r<.4){const d=(top-sill)*(.2+r*1.7);quad(a,a+2*ww,y+top-d,y+top,-.12,'#b9bcb8','matte')}}
   if(j)ledge(0,w,y-.16,.14,0,.1,CONC)}
  quad(0,w,22.68,h,0,ALU,'paint');b.box(w/2,h,-.2,w+.1,.12,.6,'#7b8182','metal')};
 const stair=(x,y,z,ry,w=8.4)=>b.at(x,y,z,ry,()=>{b.box(0,-2,.6,w,25.6,1.3,'#4b585d','mobimoGlass');for(let i=0;i<=4;i++)b.box(-w/2+w*i/4,-2,1.28,.1,25.7,.1,ALU,'metal');for(let j=1;j<15;j++)b.box(0,j*1.72-.4,1.27,w,.07,.08,ALU,'metal');for(let j=0;j<6;j++)b.box(R()*3-1.5,2.7+j*3.5,1.262,1.6,.1,.02,'#ffe0ac','glow');b.box(0,23.6,.6,w+.2,.3,1.5,'#7b8182','metal')});
 b.at(TX,TY,TZ,TA,()=>{
  const P=Math.PI/2;
  for(const[a,c]of WING){const w=c-a;
   b.at(a,0,0,0,()=>office(w)).at(c,0,0,P,()=>office(79.6)).at(a,0,-79.6,-P,()=>office(79.6));
   b.at(c,0,-98,P,()=>office(47.2)).at(a,0,-145.2,-P,()=>office(47.2)).at(c,0,-145.2,Math.PI,()=>office(w));
   for(const[z,l]of[[-39.8,79.2],[-121.6,46.8]])b.box((a+c)/2,22.7,z,w-.5,.7,l,'#8a8b84','matte');
   // set-back attic with its skylights
   for(const[z,l]of[[-45,70],[-119,41]]){b.box(a+7.6,23.4,z,9.6,3.7,l,'#8f9798','metal').box(a+7.6,27.1,z,10.2,.18,l+.6,'#6c7374','metal');for(let i=0,n=Math.floor(l/3.5);i<n;i++)for(const s of[-1,1])b.box(a+7.6+s*4.82,24.7,z-l/2+(i+.5)*l/n,.06,1.7,2.5,R()<.3?LIT:pick(GLASS),'mobimoRoom')}
   for(const s of[-1,1])stair(s<0?a:c,0,-17.2,s*P);
  }
  // crossbar that ties the three wings together (raised in 2012)
  for(const[z,ry]of[[-79.6,0],[-98,Math.PI]])for(const[a,c]of HALL)b.at(ry?c:a,0,z,ry,()=>office(c-a,{base:1,h:26}));
  b.at(103.7,0,-79.6,P,()=>office(18.4,{h:26})).at(0,0,-98,-P,()=>office(18.4,{h:26}));
  b.box(51.85,23.4,-88.8,103.4,2.65,18.1,'#8f9798','metal').box(51.85,26.05,-88.8,103.9,.2,18.6,'#6c7374','metal');
  for(const x of[4.4,47.4,88.6])b.box(x,26.2,-88.5,5.3,3.4,5.3,'#7d8586','metal');
  HALL.forEach(([a,c],k)=>{const w=c-a,m=(a+c)/2;
   b.box(m,7.7,-39.8,w-.1,.5,79.4,'#8a8b84','matte');b.at(m,8.2,-36,P,()=>b.gable(0,0,0,53,1.6,9.6,'#5f757c','mobimoGlass',0));
   b.box(m,-2,-121.6,w-.1,10.3,47,'#a9aba4','metal');b.at(c,0,-145.2,Math.PI,()=>{for(let i=0;i<5;i++){b.box((i+.5)*w/5,.1,.06,w/5-.7,4.6,.12,'#76808a','paint');for(let q=1;q<8;q++)b.box((i+.5)*w/5,.1+q*.57,.13,w/5-.7,.04,.03,'#5d666f','paint')}});
   // glazed front, 24 m wide and two storeys high, with the hall behind it
   b.box(m,-2,-10,w-.05,2.08,20,'#9a968b','mobimoLobby').box(m,0,-19.8,w,7.7,.3,'#d9d3c4','mobimoLobby').box(m,3.75,-17.2,w-.1,.3,5,CONC,'stone').railing([[a+.2,4.05,-14.7],[c-.2,4.05,-14.7]],1.05,ALU,2.6);
   for(const s of[-1,1]){b.box(m+s*(w/2-.1),0,-10,.2,7.7,19.6,'#cfc7b4','mobimoLobby');for(const z of[-5,-12])b.cyl(m+s*5.6,.05,z,.24,.24,7.7,CONC,'stone',14)}
   for(let i=0;i<7;i++)b.box(m-9+i*3,1.2,-19.6,1.1,2.2,.06,pick(['#b4543a','#d29a3a','#47708a','#7a8f5c']),'paint').box(m-9+i*3,5,-19.6,2,1.7,.05,LIT,'mobimoRoom');
   for(let i=0;i<4;i++)for(const z of[-3.5,-9])b.box(m-7.5+i*5,6.9,z,2.6,.07,.18,'#fff0d2','light');
   const n=12,g=w/n;for(let i=0;i<=n;i++)b.box(a+i*g,-.5,0,i%3?.07:.16,8.2,i%3?.12:.3,STEEL,'paint');for(const y of[.1,2.75,5.2,7.6])b.box(m,y,0,w,.09,.14,STEEL,'paint');
   quad(a,c,2.8,7.6,0,'#a7bcbf','pane');for(let i=0;i<n;i++)if(k||i<5||i>6)quad(a+i*g,a+(i+1)*g,.1,2.75,0,'#a7bcbf','pane');
   b.box(m,7.68,.15,w,.75,.6,ALU,'metal');
   if(!k){ // way in
    b.box(m,3,2.1,10,.22,4.2,STEEL,'paint').box(m,2.97,2.1,9.6,.03,3.9,'#e2ded2','matte');for(let i=0;i<4;i++)b.box(m-3.6+i*2.4,2.94,2.4,1.1,.03,.12,'#fff0d2','light');for(const s of[-1,1]){b.tube([[m+s*4.6,3.2,3.9],[m+s*4.6,6.9,.1]],.035,ALU,'metal');quad(m+s*1.5-.9,m+s*1.5+.9,.1,2.72,.09,'#a7bcbf','pane');b.box(m+s*.62,.1,.1,.05,2.6,.05,ALU,'metal')}
    b.text('TECHNOPARK',m,9.3,.3,{size:1.25,color:'#f4f3ec',bg:'#1c4058',weight:700,glow:.8});b.box(m,8.42,.2,11.5,.1,.1,STEEL,'metal');for(const s of[-1,-.33,.33,1])b.box(m+s*5.3,8.2,.2,.07,1.7,.07,STEEL,'metal');
    b.box(m+4.5,.08,-9.5,4.4,1.1,.8,'#8a6542','wood').box(m+4.5,1.18,-9.5,4.6,.06,1,'#e8e4da','paint');person(b,m+4,.08,-10.4,0,'#d8d2c4','#30343c');person(b,m-3.4,.08,-4,.9,'#7c3b3b','#2b3140');person(b,m-2.5,.08,-3.5,-2.3,'#3c6470','#4b4238','#a07a45');
    b.steps(m-6.5,.08,-10,2.6,14,.285,.33,CONC)}
   else{b.cyl(m,.08,-3.6,1.5,1.5,.45,'#e6e3da','paint',28);person(b,m+2.9,.08,-4.4,-1.2,'#dfe5e6','#30343c');person(b,m-3.3,.08,-3.2,1.2,'#55704a','#2b3140','#1f1a18')}
  });
  // forecourt: slabs laid in the rhythm of the wings, seats, and the base of the wind sculpture
  b.box(51.85,-.6,5.5,103.7,.64,10.9,'#aaa79e','stone');for(let i=0;i<=17;i++)b.box(i*6.1,-.55,5.5,.22,.6,10.88,'#85837b','stone');
  for(const x of[8,14,68,76,92,98])b.box(x,0,7.4,3.2,.42,.75,CONC,'stone').box(x,.42,7.4,3.1,.06,.65,'#9a7048','wood');
  b.cyl(51,-.5,8.2,1.25,1.25,.95,CONC,'stone',28).cyl(51,.44,8.2,.11,.07,5.3,'#c2c8c8','metal',12);for(let i=0;i<8;i++)b.box(51+Math.cos(i*.785)*1.05,.43,8.2+Math.sin(i*.785)*1.05,.14,.04,.14,'#ffe0ac','glow')
 });
 const G=b.build(),local=new T.Group();local.position.set(TX,TY,TZ);local.rotation.y=TA;G.add(local);
 // three rings that turn in the wind
 const rings=[];for(const[i,r]of[1.9,1.42,.95].entries()){const q=new kit.Builder();q.torus(0,0,0,r,.075,['#d5dada','#d84a2b','#e2b33c'][i],i?'paint':'metal',40);for(const s of[-1,1])q.cyl(0,s*(r+.2)-.2,0,.03,.03,.4,'#c2c8c8','metal',6);if(i===2)q.sphere(0,0,0,.34,'#e8eceb','metal',18);const o=q.build();o.position.set(51,6.1,8.2);local.add(o);rings.push(o)}
 // a robot arm in the second hall's window, showing a small tram to the people outside
 const O='#e8772e',a0=new kit.Builder(),a1=new kit.Builder(),a2=new kit.Builder();
 a0.cyl(0,0,0,.5,.42,.4,'#2e3336','paint',18).cyl(0,.4,0,.32,.3,.4,O,'paint',16);a1.box(0,0,0,.3,1.5,.36,O,'paint');for(const y of[0,1.5])a1.at(-.24,y,0,0,()=>a1.cyl(0,0,0,.23,.23,.48,'#3a4043','paint',16),1,0,-Math.PI/2);
 a2.box(0,-.12,.62,.22,.24,1.25,O,'paint').cyl(0,-.3,1.25,.09,.09,.32,'#3a4043','metal',10).box(0,-.36,1.25,.44,.06,.1,'#c9cccb','metal').box(0,-.62,1.25,1.05,.26,.2,'#1f5fa8','paint').box(0,-.54,1.25,.95,.11,.21,'#27333a','paint').box(0,-.37,1.25,1.03,.02,.19,'#f0f0ec','paint');
 const A0=a0.build(),A1=a1.build(),A2=a2.build();A0.position.set(72.3,.53,-3.6);A1.position.y=.95;A2.position.y=1.5;A1.add(A2);A0.add(A1);local.add(A0);
 // window cleaners on the south-east front
 const c=new kit.Builder();c.box(0,0,.75,4.2,.08,.8,'#8b9192','metal');for(const z of[.38,1.12])for(const y of[.5,1.02])c.box(0,y,z,4.2,.05,.05,'#e0a82e','paint');for(const x of[-2.08,-.7,.7,2.08])for(const z of[.38,1.12])c.box(x,0,z,.05,1.05,.05,'#e0a82e','paint');c.box(0,.06,1.15,4.2,.4,.02,'#e0a82e','paint');
 for(const x of[-1.9,1.9])c.box(x,1,.75,.3,.45,.3,'#3a4043','paint');
 person(c,-.9,.08,.72,Math.PI,'#d9622b','#28425e');person(c,.8,.08,.75,2.6,'#d9622b','#28425e','#c9a35a');c.cyl(0,.08,.8,.13,.16,.3,'#3f7fb0','paint',12).tube([[-.72,1,.5],[-.6,2,.2]],.02,'#c9cccb','metal').box(-.6,1.98,.16,.5,.04,.05,'#2a2a2a','matte');
 const rope=new kit.Builder();for(const x of[-1.9,1.9])rope.box(x,0,.75,.035,1,.035,'#3a4043','metal');const ro=rope.build();ro.position.y=1.4;
 const dv=new kit.Builder();for(const x of[-1.9,1.9])dv.box(x,TOP+.1,-.3,.4,.5,.9,'#3a4043','paint').box(x,TOP+.6,.1,.16,.18,1.6,'#e0a82e','paint');const dav=dv.build();
 const cr=c.build(),dx=E[0]-S[0],dz=E[1]-S[1];cr.position.set(S[0]+dx*.42,13,S[1]+dz*.42);cr.rotation.y=Math.atan2(-dz,dx);cr.add(ro);dav.position.set(cr.position.x,0,cr.position.z);dav.rotation.y=cr.rotation.y;G.add(cr,dav);
 G.userData.mob={rings,A0,A1,A2,cr,ro,t:0};return G},
update(dt,ctx,obj){const m=obj?.userData?.mob;if(!m)return;const t=m.t+=dt,s=Math.sin;
 m.rings.forEach((r,i)=>{r.rotation.y+=dt*[.5,-.8,1.3][i]});
 m.A0.rotation.y=s(t*.35)*1.1;m.A1.rotation.x=.25+s(t*.5)*.28;m.A2.rotation.x=-.15+s(t*.5+1.4)*.35;
 m.cr.position.y=14+3.1*(1.5+1.5*s(t*.05))+Math.min(1,Math.abs(s(t*.9)))*.02;m.ro.scale.y=TOP+.6-1.4-m.cr.position.y}};
