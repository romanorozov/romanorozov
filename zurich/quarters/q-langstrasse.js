// Langstrasse: twelve small scenes of Kreis 4, its shop signs, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z). The figure helpers are the ones of q-rathaus.
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=10)=>{const T=b.kitT;s=Math.min(s<10?10:s,sides(Math.max(rx,ry,rz)*.8,s));return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
/** a builder that spends its triangles by size: small round things get few sides */
let Q=1;const sides=(r,n)=>Math.max(4,Math.round(Q*Math.min(n,r<.02?4:r<.045?5:r<.08?6:r<.13?8:r<.25?11:18)));
const make=(kit,q=1)=>{Q=q;const b=new kit.Builder(),T=b.kitT=kit.THREE,{cyl,sphere,lathe,tube}=b;
  b.cyl=(x,y,z,r0,r1,h,c,m,n=16,o)=>cyl.call(b,x,y,z,r0,r1,h,c,m,sides(Math.max(r0,r1),n),o);b.sphere=(x,y,z,r,c,m,n=14)=>sphere.call(b,x,y,z,r,c,m,sides(r*.9,n));
  b.lathe=(x,y,z,p,c,m,n=20)=>lathe.call(b,x,y,z,p,c,m,sides(Math.max(...p.map(q=>q[0]))*1.2,n));b.tube=(p,r,c,m,n=6,s)=>tube.call(b,p,r,c,m,r<.012?3:Math.min(n,r<.03?4:6),s);
  b.torus=(x,y,z,r,t,c,m,n=24)=>b.geo(new T.TorusGeometry(r,t,t<.03?4:6,Math.min(n,r<.1?10:20)),c,m,new T.Matrix4().setPosition(x,y,z));return b};
const limb=(b,p,r,col)=>{b.tube(p,r,col,'matte',7);for(let i=1;i<p.length-1;i++)b.sphere(...p[i],r,col,'matte',7)};
/** a person; o: sit, coat, legs, skin, hair, bald, hat, scarf, beard, apron, nod, hands [[x,y,z] left, right] */
function person(b,x,y,z,ry,o={}){const{sit,coat='#3d5a73',legs='#2c3038',skin='#dba987',hair='#4b3524',shoe='#2a211c',nod=0}=o,H=sit?.5:.9;b.at(x,y,z,ry,()=>{
  for(const s of[-1,1]){limb(b,sit?[[s*.09,H,0],[s*.11,H,.42],[s*.11,.09,.46]]:[[s*.09,H,0],[s*.1,.48,.02],[s*.1,.08,0]],.07,legs);ell(b,s*.11,.05,sit?.51:.05,.052,.05,.13,shoe,'matte',8)}
  b.lathe(0,H-.09,0,[[.0,0],[.17,.02],[.175,.12],[.16,.26],[.19,.46],[.17,.56],[.07,.62],[.05,.7]],coat,'matte',12);
  if(o.apron)b.box(0,H-.3,.17,.3,.62,.03,o.apron);
  const h=o.hands||[[-.27,H-.02,.06],[.27,H-.02,.06]];[-1,1].forEach((s,i)=>{const q=h[i],e=[(s*.2+q[0])/2+s*.07,(H+.45+q[1])/2-.09,q[2]/2-.03];limb(b,[[s*.18,H+.45,0],e,q],.052,coat);b.sphere(...q,.052,skin,'matte',8)});
  if(o.scarf){b.torus&&b.at(0,H+.56,0,0,()=>b.torus(0,0,0,.09,.045,o.scarf,'matte',12),1,PI/2);b.box(.07,H+.24,.17,.08,.32,.03,o.scarf)}
  b.at(0,H+.6,0,0,()=>{ell(b,0,.15,.01,.1,.125,.112,skin,'matte',12);ell(b,0,.14,.125,.018,.025,.025,skin,'matte',6);
   for(const s of[-1,1]){if(o.asleep)b.box(s*.04,.165,.108,.035,.008,.012,'#4a3026');else b.sphere(s*.04,.17,.105,.012,'#221a16','matte',6);ell(b,s*.1,.145,0,.018,.032,.022,skin,'matte',6)}
   if(!o.bald)ell(b,0,.19,-.022,.108,.108,.112,hair,'matte',10);if(o.beard)ell(b,0,.075,.07,.075,.07,.06,o.beard,'matte',8);
   if(o.hat==='wool'){b.dome(0,.19,0,.12,o.hatCol||'#b8322c','matte',12,1.1).sphere(0,.34,0,.035,'#f1ece0','matte',7).cyl(0,.17,0,.124,.124,.04,'#f1ece0','matte',12)}
   if(o.hat==='felt'){b.cyl(0,.2,0,.17,.17,.016,o.hatCol||'#30382c','matte',16).cyl(0,.21,0,.115,.09,.11,o.hatCol||'#30382c','matte',14)}},1,nod,o.tilt||0)})}
/** a cat facing +z, sitting or lying */
function cat(b,x,y,z,ry,col='#c98241',o={}){const w=o.white||'#f2ead9';b.at(x,y,z,ry,()=>{const lie=o.lie;
  if(lie){ell(b,0,.09,-.05,.1,.09,.2,col);b.tube([[.05,.05,-.22],[.15,.04,-.18],[.17,.04,.02]],.022,col,'matte',6,true)}
  else{ell(b,0,.13,-.05,.09,.13,.12,col);ell(b,0,.2,.02,.07,.13,.07,col);ell(b,0,.2,.06,.045,.09,.04,w,'matte',8);for(const s of[-1,1]){b.cyl(s*.035,0,.08,.02,.022,.17,col,'matte',7);ell(b,s*.035,.015,.1,.022,.016,.032,w,'matte',6)}b.tube([[0,.04,-.14],[.13,.03,-.12],[.15,.03,.04],[.09,.03,.12]],.02,col,'matte',6,true)}
  const h=lie?.15:.36,f=lie?.17:.06;ell(b,0,h,f,.07,.06,.062,col);ell(b,0,h-.018,f+.05,.034,.024,.022,w,'matte',8);b.sphere(0,h-.004,f+.073,.008,'#c26a66','matte',5);
  for(const s of[-1,1]){b.at(s*.042,h+.04,f-.005,0,()=>b.cone(0,0,0,.024,.06,col,'matte',5),1,0,-s*.2);b.sphere(s*.028,h+.012,f+.052,.011,'#a9c24a','paint',6);b.sphere(s*.028,h+.012,f+.061,.006,'#111','paint',5)}})}
function pigeon(b,x,y,z,ry,col='#7c8590'){b.at(x,y,z,ry,()=>{ell(b,0,.13,0,.06,.065,.11,col);ell(b,0,.21,.08,.035,.045,.035,'#4e6a63');b.at(0,.21,.11,0,()=>b.cone(0,0,0,.011,.035,'#39332c','matte',5),1,PI/2);b.box(0,.12,-.16,.06,.02,.12,'#565e68');for(const s of[-1,1]){b.cyl(s*.025,0,.01,.006,.006,.09,'#b5564a','matte',4);b.sphere(s*.027,.22,.1,.007,'#d4702c','paint',5)}})}
const sausage=(b,x,y,z,ry,l=.2,col='#9c4a2c')=>b.at(x,y,z,ry,()=>{b.tube([[-l/2,0,.02],[-l/4,0,-.005],[l/4,0,-.005],[l/2,0,.02]],.022,col,'matte',7,true);b.sphere(-l/2,0,.02,.021,col,'matte',7).sphere(l/2,0,.02,.021,col,'matte',7)});
const glass=(b,x,y,z,wine='#e6cf7a')=>b.cyl(x,y,z,.03,.03,.008,'#cfd8da','paint',10).cyl(x,y,z,.005,.005,.08,'#cfd8da','paint',5).lathe(x,y+.075,z,[[.005,0],[.034,.025],[.035,.06]],wine,'paint',10);
const table=(b,x,z,w,d,h,col='#7a5233')=>{b.box(x,h-.05,z,w,.05,d,col,'wood');for(const i of[-1,1])for(const j of[-1,1])b.box(x+i*(w/2-.06),-.4,z+j*(d/2-.06),.06,h+.35,.06,col,'wood')};
const crate=(b,x,y,z,w,h,d,col='#a9814f')=>{for(let i=0;i<3;i++)for(const s of[-1,1])b.box(x,y+i*h/3+.01,z+s*d/2,w,h/3-.03,.02,col,'wood').box(x+s*w/2,y+i*h/3+.01,z,.02,h/3-.03,d,col,'wood');b.box(x,y,z,w,.02,d,col,'wood')};
/** a lit window you can look into, hung in front of the wall */
function bay(b,w,h,d,y,frame,inside,fn){b.box(0,-1,d/2,w,y+1,d,frame,'wood').box(0,y,.06,w,h,.05,inside);for(const s of[-1,1])b.box(s*(w/2-.03),y,d/2+.02,.06,h,d-.04,frame,'wood');b.box(0,y+h,d/2,w+.16,.1,d+.12,frame,'wood').box(0,y+h-.05,d/2,w*.6,.03,.1,'#ffd79a','light');b.box(0,y,d-.02,w,.05,.05,frame,'wood').box(0,y+h-.3,d-.02,w,.04,.04,frame,'wood');b.box(0,y+.05,d-.02,w-.12,h-.08,.012,'#cfe0e2','pane');b.at(0,y,0,0,fn)}
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.055,color:'#f4f1e6',bg:'#23407a',weight:600,...o});

/** a small round bistro table */
const bistro=(b,x,z,h=.74,col='#e9e4d6')=>b.cyl(x,-.05,z,.2,.03,.07,'#2b2d30','metal',14).cyl(x,0,z,.025,.025,h,'#2b2d30','metal',8).cyl(x,h,z,.34,.34,.03,col,'stone',20);
const chair=(b,x,z,ry,col='#8a5a34')=>b.at(x,0,z,ry,()=>{for(const i of[-1,1])for(const j of[-1,1])b.box(i*.17,-.1,j*.17,.035,.56,.035,col,'wood');b.box(0,.45,0,.4,.035,.4,col,'wood');for(const s of[-1,1])b.box(s*.17,.48,-.18,.035,.42,.035,col,'wood');b.box(0,.74,-.18,.36,.14,.025,col,'wood')});
/** a wheel in the x-y plane */
const wheel=(b,x,y,z,r=.33)=>{b.torus(x,y,z,r,.022,'#1c1c1e','matte',22);b.torus(x,y,z,r-.03,.009,'#c9ced1','metal',22);for(let i=0;i<8;i++){const a=i*PI/8;b.tube([[x-Math.cos(a)*r,y-Math.sin(a)*r,z],[x+Math.cos(a)*r,y+Math.sin(a)*r,z]],.0035,'#c9ced1','metal',3)}b.sphere(x,y,z,.035,'#8d9296','metal',7)};
/** a bicycle pointing to +x */
const velo=(b,x,z,ry,col)=>b.at(x,0,z,ry,()=>{wheel(b,-.52,.35,0);wheel(b,.52,.35,0);const t=(...p)=>b.tube(p,.018,col,'paint',7);t([-.52,.35,0],[-.1,.33,0],[-.22,.8,0],[-.52,.35,0]);t([-.1,.33,0],[.36,.74,0],[-.2,.76,0]);t([.52,.35,0],[.36,.74,0],[.32,.98,0]);b.box(-.23,.84,0,.26,.05,.13,'#2a211c').tube([[.24,1.0,-.27],[.36,1.0,-.1],[.36,1.0,.1],[.24,1.0,.27]],.013,'#c9ced1','metal',6).cyl(-.1,.32,0,.09,.09,.02,'#8d9296','metal',14).tube([[-.1,.33,.03],[-.02,.17,.06]],.012,'#8d9296','metal',5).box(-.02,.15,.09,.1,.02,.08,'#222').sphere(.42,.86,0,.045,'#ffe9bd','glow',7)});
const bin=(b,x,z,ry,col='#4b5358',tilt=0)=>b.at(x,0,z,ry,()=>{b.box(0,.06,0,.56,.92,.6,col,'paint').box(0,.98,.02,.62,.06,.68,col,'paint').box(0,.86,.31,.4,.05,.03,'#2d3235');for(const s of[-1,1])b.at(s*.3,.1,-.24,PI/2,()=>b.torus(0,0,0,.08,.03,'#1c1c1e','matte',10))},1,tilt);

const finds=[
{id:'langstrasse-sirup',title:'Cheers! It’s raspberry',caption:'The Volkshaus opened in 1910 without a drop of alcohol, and stayed dry until 1978. The comrades toasted with syrup.',hint:'Two caps and a very red bottle outside the Volkshaus.',x:-789,z:-242,ry:-.93,build(kit){const b=make(kit);
  bistro(b,0,.85);chair(b,-.8,.8,PI/2);chair(b,.8,.8,-PI/2);
  person(b,-.78,0,.8,PI/2,{sit:1,coat:'#4a5560',legs:'#33302c',beard:'#6b4a30',hat:'felt',hatCol:'#4a4438',hands:[[-.16,.8,.45],[.12,1.12,.58]]});
  person(b,.78,0,.8,-PI/2,{sit:1,coat:'#7b3a30',legs:'#3a3f4a',hair:'#c5bfb2',hat:'felt',hatCol:'#26282b',beard:'#d8d2c6',hands:[[-.12,1.12,.58],[.2,.8,.42]]});
  for(const[x,z]of[[-.12,.72],[.12,.92]])b.cyl(x,1.08,z,.036,.032,.15,'#d8324a','glass',12).cyl(x,1.085,z,.029,.026,.1,'#d11f3c','paint',12);
  b.lathe(.02,.77,1.0,[[0,0],[.045,0],[.045,.19],[.016,.26],[.016,.33],[0,.33]],'#b01630','paint',12).cyl(.02,1.1,1.0,.02,.02,.03,'#f1ece0','paint',8).text('SIRUP',.02,.87,1.05,{size:.035,color:'#8c1f2e',bg:'#f6efdc'});
  b.cyl(-.15,.77,1.02,.1,.12,.015,'#f4f1ea','paint',14);for(let i=0;i<4;i++)ell(b,-.15+Math.cos(i*1.6)*.045,.8,1.02+Math.sin(i*1.6)*.045,.035,.022,.03,'#c98a45');
  b.at(1.75,0,.5,-.35,()=>{b.at(0,0,0,0,()=>b.box(0,.02,0,.66,1.1,.04,'#5a3a22','wood').box(0,.08,.025,.58,.98,.02,'#22302a').text('Heute:\nHimbeer\nMorgen:\nHimbeer',0,.6,.05,{size:.115,color:'#f4f1e6',font:'Georgia,serif',weight:400}),1,-.14);b.at(0,0,-.32,0,()=>b.box(0,.02,0,.6,1.06,.03,'#5a3a22','wood'),1,.14)});return b}},

{id:'langstrasse-achttausend',title:'Congratulations, it is you',caption:'No stretch of road in Zurich carries more cyclists than the Langstrasse underpass. Somebody finally brought a cake.',hint:'A finishing tape on the way to the railway underpass.',x:-756.6,z:-739.8,ry:1.2,build(kit){const b=make(kit,.78),r=kit.rng('8501');
  for(const s of[-1,1]){b.cyl(s*1.75,-.1,.6,.035,.035,2.55,'#c9ced1','metal',10).cyl(s*1.75,0,.6,.22,.25,.08,'#4a4d50','stone',14)}
  b.box(0,1.98,.6,3.5,.5,.04,'#e23b32','paint').text('MERCI!  BRAVO!',0,2.23,.625,{size:.3,color:'#ffffff'});for(let i=0;i<14;i++)for(let j=0;j<2;j++)if((i+j)%2)b.box(-1.625+i*.25,1.74+j*.12,.6,.25,.12,.03,'#1d1d22','paint');else b.box(-1.625+i*.25,1.74+j*.12,.6,.25,.12,.03,'#f7f4ea','paint');
  velo(b,-.25,1.0,.12,'#f2b51d');person(b,-.35,0,.55,.1,{coat:'#2a7f9e',legs:'#26303c',hair:'#5a2f1c',hands:[[-.42,1.95,.05],[.42,1.95,.05]]});b.dome(-.35,1.7,.54,.135,'#e23b32','paint',12,.95);
  person(b,1.2,0,.95,-.4,{coat:'#e8e3d2',legs:'#7a4a6a',hair:'#d0cabb',apron:'#e58aa0',hands:[[-.18,1.12,.42],[.18,1.12,.42]]});
  b.at(1.2,1.12,.95,-.4,()=>{b.cyl(0,0,.45,.23,.23,.015,'#c9ced1','metal',18).cyl(0,.015,.45,.18,.18,.12,'#f6d9df','matte',20).cyl(0,.135,.45,.13,.13,.08,'#fbf3e4','matte',18);for(let i=0;i<8;i++)b.sphere(Math.cos(i*PI/4)*.155,.15,.45+Math.sin(i*PI/4)*.155,.018,'#c2253a','paint',6);for(let i=0;i<4;i++)b.cyl(-.06+i*.04,.215,.45,.006,.006,.07,'#3b7fc4','paint',5).sphere(-.06+i*.04,.295,.45,.01,'#ffb52e','light',5)});
  for(let i=0;i<32;i++){const h=i<14?.004:.3+r()*1.9;b.at(-1.6+r()*3.2,h,.3+r()*1.6,r()*6,()=>b.box(0,0,0,.045,.004,.03,['#e23b32','#f2b51d','#2a7f9e','#4a9a55','#f7f4ea'][i%5]),1,h>.1?r()*2:0)}return b}},

{id:'langstrasse-markt',title:'The pumpkins were up first',caption:'Helvetiaplatz has its farmers’ market on Tuesday and Friday mornings, from six. The farmer has been awake since three. Was.',hint:'Green stripes on Helvetiaplatz, and gentle snoring.',x:-769.2,z:-323.2,ry:.99,build(kit){const b=make(kit,.74),r=kit.rng('markt');
  for(const s of[-1,1])b.cyl(s*1.4,-.2,-.5,.03,.03,2.75,'#7d848a','metal',8).cyl(s*1.4,-.2,.75,.03,.03,2.4,'#7d848a','metal',8);
  for(let i=0;i<10;i++){const x=-1.5+i*.3,c=i%2?'#f3efe2':'#3f8a4a';b.face([[x,2.15,1.05],[x+.3,2.15,1.05],[x+.3,2.62,-.7],[x,2.62,-.7]],c).face([[x+.3,2.13,1.05],[x,2.13,1.05],[x,2.6,-.7],[x+.3,2.6,-.7]],c).box(x+.15,1.97,1.06,.3,.19,.015,c)}
  b.box(0,.62,.4,2.7,.05,.8,'#8d683f','wood').box(0,-.1,.78,2.6,.72,.02,'#3f8a4a','wood');for(const s of[-1,1])b.box(s*1.2,-.2,.35,.07,.84,.7,'#6f5030','wood');
  const pump=(x,y,z,R,c)=>{for(let i=0;i<7;i++){const a=i*PI*2/7;ell(b,x+Math.cos(a)*R*.42,y+R*.72,z+Math.sin(a)*R*.42,R*.6,R*.72,R*.55,c,'paint',8)}b.cyl(x,y+R*1.3,z,R*.1,R*.16,R*.4,'#6d7a3a','matte',6)};
  pump(-1.0,.67,.45,.2,'#e07a1f');pump(-.62,.67,.55,.15,'#d9601a');pump(-.75,.67,.22,.13,'#5f8a52');pump(-1.75,0,1.15,.33,'#e8871f');pump(-1.1,0,1.25,.24,'#e6a53a');
  crate(b,.55,.67,.55,.46,.14,.36);for(let i=0;i<14;i++)b.sphere(.38+(i%5)*.085,.79+(i>9?.06:0),.44+Math.floor(i/5)%3*.1,.05,i%3?'#c9392c':'#d9a83a','paint',7);
  crate(b,1.08,.67,.55,.44,.14,.36,'#8a6a40');for(let i=0;i<5;i++){const x=.95+(i%3)*.13,z=.47+(i>2?.15:0);ell(b,x,.84,z,.075,.07,.075,'#6fa04a');for(let j=0;j<3;j++)ell(b,x+Math.cos(j*2.1)*.055,.84,z+Math.sin(j*2.1)*.055,.045,.06,.045,j%2?'#86b45c':'#548a3c','matte',6)}
  // the farmer, head on his arms
  person(b,.02,0,-.08,0,{sit:1,coat:'#5d86a8',legs:'#4a3b2a',skin:'#d79a78',beard:'#cfc8b8',hat:'felt',hatCol:'#c9a65e',nod:.75,asleep:1,hands:[[-.16,.73,.52],[.16,.73,.52]]});chair(b,.02,-.1,0);
  ['z','z','Z'].forEach((c,i)=>b.text(c,.3+i*.13,1.42+i*.16,.4,{size:.12+i*.05,color:'#ffffff'}));
  b.at(-.18,.67,.7,.2,()=>b.cyl(0,0,0,.075,.085,.12,'#c9ced1','metal',12).sphere(0,.14,0,.05,'#d9a441','metal',8)).at(-.05,1.8,1.09,0,()=>b.box(0,-.0,0,1.5,.2,.02,'#f6efdc','wood').text('CHÜRBIS  4.– / KG',0,.1,.02,{size:.12,color:'#2f5a35'}));return b}},

{id:'langstrasse-flohmi',title:'One careful owner, possibly a duke',caption:'Every Saturday the old Kanzlei school yard turns into a flea market. Everything leaves with a better story than it came with.',hint:'By the Kanzlei gym, an armchair is waiting for an offer.',x:-854.2,z:-228.9,ry:.79,build(kit){const b=make(kit);
  b.box(0,.012,.9,3.7,.012,1.9,'#8c2f3a').box(0,.018,.9,3.4,.012,1.6,'#c9a45c').box(0,.024,.9,3.2,.012,1.4,'#7a2832');
  b.at(-1.05,0,.65,.35,()=>{const c='#2f6a5e';b.box(0,.14,0,.78,.26,.72,c).box(0,.4,.04,.56,.12,.6,'#3c8273').box(0,.4,-.3,.78,.66,.16,c);b.at(0,1.06,-.3,0,()=>b.cyl(0,0,-.08,.24,.24,.16,c,'matte',16),1,PI/2);for(const s of[-1,1]){b.box(s*.33,.4,.02,.13,.22,.66,c);b.at(s*.33,.62,-.31,0,()=>b.cyl(0,0,0,.085,.085,.68,c,'matte',12),1,PI/2);b.cyl(s*.3,0,.28,.025,.035,.15,'#4a2f1c','wood',8)}cat(b,0,.52,.08,.1,'#8f8a84',{lie:1})});
  b.cyl(-1.75,.03,.4,.15,.17,.04,'#a5803a','metal',14).cyl(-1.75,.05,.4,.016,.016,1.5,'#a5803a','metal',8).lathe(-1.75,1.42,.4,[[.24,0],[.2,.08],[.13,.24],[.1,.3]],'#e6b86a','glow',16);for(let i=0;i<16;i++)b.cyl(-1.75+Math.cos(i*PI/8)*.235,1.36,.4+Math.sin(i*PI/8)*.235,.008,.008,.07,'#a8553a','matte',4);
  // gramophone on a tea chest
  b.box(.1,.03,.6,.6,.5,.5,'#a8814f','wood').box(.1,.53,.6,.42,.16,.42,'#6b3d20','wood').cyl(.1,.69,.6,.17,.17,.02,'#17171a','paint',22).cyl(.1,.711,.6,.055,.055,.004,'#c2322b','paint',14);
  b.tube([[.1,.72,.48],[.1,.78,.36],[.1,.98,.34],[.1,1.08,.44]],.022,'#c99a3a','metal',8,true);b.at(.1,1.05,.42,0,()=>b.lathe(0,0,0,[[.02,0],[.035,.12],[.08,.26],[.19,.38],[.31,.43],[.3,.435],[.17,.4],[.06,.28],[.015,.1]],'#d9a441','metal',20),1,1.0);
  // the portrait, and its admirer
  b.at(1.05,.02,.32,-.1,()=>{b.box(0,0,0,.84,1.06,.05,'#b98d35','wood').box(0,.09,.03,.66,.88,.02,'#3a3026');ell(b,0,.6,.05,.13,.17,.02,'#dba987','matte',12);ell(b,0,.22,.05,.27,.16,.018,'#27406a','matte',12);b.box(0,.12,.04,.5,.12,.015,'#27406a');ell(b,0,.77,.055,.25,.08,.02,'#17171a','matte',12);b.sphere(0,.78,.075,.022,'#e23b32','paint',6);b.tube([[-.1,.55,.075],[0,.565,.08],[.1,.55,.075]],.014,'#4a3026','matte',5);for(const s of[-1,1]){b.sphere(s*.045,.63,.072,.012,'#17171a','paint',5);b.cyl(s*.24,.32,.05,.06,.06,.02,'#d9a441','metal',8)}b.text('ÄCHT!',.27,.16,.07,{size:.08,color:'#c2322b',bg:'#fff3a8'})},1,-.1);
  person(b,1.75,.0,1.15,-2.1,{coat:'#c78a2c',legs:'#3a4660',hair:'#2f2420',scarf:'#4a7a86',hands:[[-.08,1.42,.24],[.24,.98,.12]]});
  for(let i=0;i<5;i++)b.at(.55+i*.02,.03+i*.045,1.35,i*.23,()=>b.box(0,0,0,.26,.042,.19,['#7a2832','#2f5a7a','#c9a45c','#3c6b45','#5a3a52'][i]));glass(b,.18,.03,1.4,'#8fb5c4');glass(b,.02,.03,1.32,'#c48f9c');b.lathe(-.3,.03,1.35,[[.0,0],[.07,0],[.11,.1],[.05,.2],[.04,.26],[.06,.29]],'#3f79a8','paint',14);return b}},

{id:'langstrasse-cheib',title:'Not a cheib. Just tired',caption:'Kreis 4 is lovingly called Chreis Cheib. A “cheib” was a dead animal: the carcass pits lay out here. This horse wishes to be left out of it.',hint:'Someone large has lain down on Langstrasse with a pillow.',x:-878,z:-430.5,ry:1.14,build(kit){const b=make(kit),h='#8a5230',m='#2b1c14';
  b.box(0,.01,.95,2.9,.025,1.7,'#3c5f8a');for(let i=0;i<9;i++)b.box(-1.28+i*.32,.02,.95,.06,.02,1.69,'#e9e3cf');for(let j=0;j<5;j++)b.box(0,.024,.27+j*.34,2.89,.02,.05,'#c9493a');
  b.at(.1,.03,.85,0,()=>{ell(b,0,.36,0,.78,.36,.4,h,'matte',16);ell(b,.52,.38,0,.42,.38,.38,h,'matte',14);ell(b,-.55,.37,.02,.38,.34,.35,h,'matte',14);
   // neck and head on the pillow, left
   limb(b,[[-.7,.45,.05],[-.95,.62,.08],[-1.05,.52,.12]],.17,h);
   b.at(-1.08,.42,.16,.35,()=>{ell(b,0,0,.05,.13,.15,.2,h,'matte',12);ell(b,0,-.05,.3,.095,.1,.2,h,'matte',12);ell(b,0,-.075,.45,.09,.085,.08,'#4a2c1c','matte',10);b.box(0,.03,.27,.05,.05,.3,'#f1ece0','matte');for(const s of[-1,1]){b.at(s*.075,.12,-.02,0,()=>b.cone(0,0,0,.04,.15,h,'matte',7),1,-.2,-s*.25);b.at(s*.118,.035,.14,s*.9,()=>b.box(0,0,0,.06,.012,.02,m));b.sphere(s*.04,-.06,.525,.016,m,'matte',6)}for(let i=0;i<4;i++)ell(b,0,.13-i*.015,.02+i*.03,.03,.05,.05,m,'matte',6)});
   for(let i=0;i<7;i++)ell(b,-.62-i*.065,.66+i*.025-(i>4?(i-4)*.04:0),.0,.07,.1,.055,m,'matte',7);
   limb(b,[[-.45,.2,.32],[-.75,.12,.6],[-.35,.08,.72]],.065,h);limb(b,[[-.3,.2,.34],[-.5,.1,.5],[-.12,.07,.6]],.06,h);limb(b,[[.5,.28,.33],[.2,.12,.52],[.62,.08,.64]],.075,h);
   for(const[x,z]of[[-.33,.72],[-.1,.6],[.64,.64]])b.at(x,.08,z,0,()=>b.cyl(0,-.06,0,.065,.065,.11,m,'matte',10),1,0,PI/2-.1);
   b.tube([[.9,.42,0],[1.08,.3,.12],[1.12,.08,.3],[1.0,.05,.5]],.06,m,'matte',8,true);});
  ell(b,-1.05,.14,1.05,.36,.12,.27,'#f7f3e8','matte',14);b.text('PSST',-1.05,.12,1.33,{size:.09,color:'#3c5f8a'});
  b.at(1.62,0,.75,-.35,()=>{b.box(0,-.1,0,.05,1.2,.05,'#7a5233','wood').box(0,.76,.03,.98,.48,.03,'#f6efdc','wood').text('ICH BI KEIN\nCHEIB.\nICH SCHLAF NUR.',0,1.0,.05,{size:.076,color:'#7a2a22'})});
  pigeon(b,.42,.79,.85,-.6);b.lathe(1.35,.02,1.45,[[0,0],[.13,0],[.16,.2],[.145,.2],[.12,.03]],'#8f979c','metal',14);ell(b,1.35,.17,1.45,.055,.05,.055,'#c9392c','paint',8);ell(b,1.42,.18,1.42,.05,.05,.05,'#7fae3f','paint',8);return b}},

{id:'langstrasse-neinsager',title:'The one per cent',caption:'In 1891, 99 per cent of Aussersihl voted to become part of Zurich. We found the other one.',hint:'A ballot box is overflowing on Langstrasse. Someone is not amused.',x:-845.5,z:-501.2,ry:1.2,build(kit){const b=make(kit),r=kit.rng('1891');
  b.box(-.35,-.15,.6,1.0,.9,.62,'#6b4a2c','wood').box(-.35,.75,.6,1.1,.05,.72,'#7d5834','wood');for(const x of[-.6,-.1])b.box(x,.1,.915,.36,.5,.02,'#7d5834','wood');
  b.box(-.35,.8,.6,.62,.52,.44,'#2f5f7a','paint').box(-.35,1.32,.6,.66,.04,.48,'#26485c','paint').box(-.35,1.362,.6,.3,.006,.05,'#111').cyl(-.35,1.12,.83,.035,.035,.02,'#d9b24a','metal',8).text('JA zu Züri',-.35,1.04,.835,{size:.1,color:'#f4f1e6',font:'Georgia,serif'});
  for(let i=0;i<34;i++){const top=i<12,x=top?-.35+(r()-.5)*.4:-.35+(r()-.5)*1.9,z=top?.6+(r()-.5)*.3:.95+r()*.55,y=top?1.37+i*.012:.085+i*.0012;b.at(x,y,z,r()*6,()=>{b.box(0,0,0,.13,.004,.09,'#f7f3e4');if(i%3===0)b.box(-.02,.005,0,.06,.002,.012,'#23407a')},1,top?(r()-.5)*.9:0)}
  for(let i=0;i<3;i++)b.at(-.38+i*.05,1.36,.6,.2*i,()=>b.box(0,0,0,.13,.12,.004,'#f7f3e4').text('JA',0,.075,.006,{size:.055,color:'#23407a'}),1,(i-1)*.15,(i-1)*.2);
  chair(b,1.05,.62,-.5);person(b,1.05,0,.62,-.5,{sit:1,coat:'#2c2c30',legs:'#4a453e',hair:'#8a8378',beard:'#a39c90',hat:'felt',hatCol:'#1d1d20',nod:.18,tilt:.08,hands:[[.13,.86,.24],[-.13,.92,.23]]});
  b.at(1.05,0,.62,-.5,()=>{b.at(.62,0,.2,.1,()=>b.box(0,-.05,0,.035,1.5,.035,'#8d683f','wood').box(0,1.3,.03,.52,.34,.02,'#f6efdc','wood').text('NEI.',0,1.47,.045,{size:.17,color:'#a8322a',font:'Georgia,serif'}))});
  for(const k of[-1,1])b.box(-.35+k*.6,-.1,.2,.045,2.3,.045,'#4a2f1c','wood');b.text('ABSTIMMIG 1891',-.35,2.05,.23,{size:.15,color:'#f6efdc',bg:'#4a2f1c',font:'Georgia,serif'});return b}},

{id:'langstrasse-coiffeur',title:'Next, please. Quietly',caption:'He promised to close his eyes only while the dryer warmed up. That was before lunch.',hint:'A barber’s pole and no sound of scissors on Dienerstrasse.',x:-828.4,z:-593.8,ry:2.49,build(kit){const b=make(kit);
  bay(b,2.3,1.9,1.05,.62,'#1f4a4a','#b5684c',()=>{b.at(-.35,0,.5,0,()=>{b.cyl(0,0,0,.2,.22,.04,'#c9ced1','metal',16).cyl(0,.04,0,.05,.05,.12,'#c9ced1','metal',10).box(0,.14,0,.5,.1,.46,'#a8322a','paint');b.box(0,.24,-.2,.5,.56,.09,'#a8322a','paint');for(const s of[-1,1])b.box(s*.27,.34,.02,.06,.05,.4,'#c9ced1','metal')});
    b.at(-.35,-.27,.5,0,()=>person(b,0,0,-.04,.0,{sit:1,coat:'#f4f4f0',legs:'#2b2f38',hair:'#1f1a18',beard:'#1f1a18',nod:.3,tilt:.35,asleep:1,hands:[[-.24,.72,.12],[.24,.72,.12]]}),.94);
    b.cyl(.62,0,.55,.16,.18,.04,'#2b2d30','metal',14).cyl(.62,0,.55,.02,.02,.95,'#c9ced1','metal',8).lathe(.62,.95,.55,[[.17,0],[.19,.1],[.15,.24],[.05,.3],[0,.3]],'#d9e6e2','paint',16);
    cat(b,.62,.0,.8,.1,'#1f1d1e');
    b.box(.55,.62,.1,.62,.8,.03,'#d9b24a','wood').box(.55,.67,.12,.52,.7,.015,'#b9d0d6','pane');for(let i=0;i<4;i++)b.cyl(-.92+i*.09,.72,.14,.025,.03,.16+i%2*.05,['#4a9a8a','#d98a3a','#b84a6a','#5a7ab8'][i],'paint',8);b.box(-.78,.69,.15,.46,.025,.14,'#7a5233','wood')});
  b.at(1.42,1.3,.3,0,()=>{b.cyl(0,-.08,0,.09,.09,.08,'#c9ced1','metal',14).cyl(0,0,0,.075,.075,.7,'#f4f1ea','paint',16).cyl(0,.7,0,.09,.09,.07,'#c9ced1','metal',14).sphere(0,.82,0,.07,'#ffe9bd','glow',10);for(let k=0;k<2;k++){const p=[];for(let i=0;i<=16;i++){const a=i/16*PI*3+k*PI;p.push([Math.sin(a)*.077,.03+i/16*.64,Math.cos(a)*.077])}b.tube(p,.016,k?'#2a55a0':'#c2322b','paint',5)}b.box(0,.3,-.16,.04,.04,.26,'#c9ced1','metal')});
  b.text('SALON SCHNARCHI',0,2.72,1.13,{size:.18,color:'#f1d9a0',bg:'#1f4a4a',font:'Georgia,serif'}).text('Chume grad',.72,1.75,1.05,{size:.09,color:'#1f4a4a',bg:'#f6efdc'});return b}},

{id:'langstrasse-dj',title:'Resident DJ',caption:'Plays every night from ten, mostly by sitting on the record. The purring is the bass line.',hint:'Two turntables, one tail, on Langstrasse.',x:-804.5,z:-607.1,ry:1.2,build(kit){const b=make(kit);
  for(const s of[-1,1]){b.at(s*1.55,0,.5,-s*.25,()=>{b.box(0,-.1,0,.68,1.75,.55,'#1b1b1e','wood');for(const[y,R]of[[.42,.25],[1.02,.25],[1.42,.1]])b.at(0,y,.275,0,()=>{b.cyl(0,0,0,R,R,.03,'#3a3a40','metal',20).cyl(0,.012,0,R*.82,R*.45,.03,'#0f0f11','matte',18).sphere(0,.03,0,R*.28,'#8f979c','metal',8)},1,PI/2)})}
  b.box(0,-.1,.55,1.8,.95,.62,'#26262b','wood').box(0,.85,.55,1.9,.05,.7,'#3a2a5a','paint').text('DJ BÜSI',0,.45,.875,{size:.27,color:'#ff5fa8',glow:1.2,font:'Arial Black,Arial,sans-serif'}).box(0,.16,.87,1.5,.025,.02,'#4fd8e8','glow').box(0,.72,.87,1.5,.025,.02,'#4fd8e8','glow');
  for(const s of[-1,1]){b.box(s*.58,.9,.55,.52,.07,.44,'#c9ced1','metal').cyl(s*.58-.05,.97,.55,.19,.19,.02,'#111114','paint',26).cyl(s*.58-.05,.991,.55,.06,.06,.004,s<0?'#f2b51d':'#e23b32','paint',14).tube([[s*.58+.2,1.0,.38],[s*.58+.2,1.03,.55],[s*.58+.08,1.0,.64]],.009,'#f1ece0','metal',5);for(const q of[.13,.165])b.torus&&b.at(s*.58-.05,.992,.55,0,()=>b.torus(0,0,0,q,.002,'#3a3a40','paint',24),1,PI/2)}
  b.box(0,.9,.55,.3,.09,.44,'#2b2b30','metal');for(let i=0;i<8;i++)b.cyl(-.09+(i%4)*.06,.99,.45+Math.floor(i/4)*.1,.014,.016,.025,['#f1ece0','#ff5fa8','#4fd8e8','#f2b51d'][i%4],'paint',7);
  cat(b,-.63,.99,.5,.3,'#e09a4a');b.at(-.63,.99,.5,.3,()=>{b.tube([[-.08,.36,.06],[-.07,.44,.05],[0,.47,.05],[.07,.44,.05],[.08,.36,.06]],.012,'#1b1b1e','paint',6,true);for(const s of[-1,1])b.at(s*.082,.35,.06,PI/2,()=>b.cyl(0,-.03,0,.035,.035,.045,'#ff5fa8','paint',12),1,PI/2)});
  // the crowd: three mice on record crates
  crate(b,.0,.0,1.35,.5,.28,.34);for(let i=0;i<8;i++)b.box(-.2+i*.055,.04,1.35,.012,.31,.3,['#c2322b','#2f6f9c','#f1ece0','#3c6b45'][i%4]);for(let i=0;i<4;i++){const x=.5+i*.17,z=1.35+(i%2)*.12;ell(b,x,.06,z,.035,.06,.035,'#8f8a84','matte',7);b.sphere(x,.135,z-.01,.03,'#8f8a84','matte',7);for(const s of[-1,1])b.sphere(x+s*.027,.165,z,.018,'#d9a9a4','matte',6);b.tube([[x,.02,z+.03],[x+.05,.02,z+.1],[x+.02,.02,z+.15]],.005,'#d9a9a4','matte',4)}
  b.tube([[0,2.75,.05],[0,2.7,.7]],.015,'#8f979c','metal',6).cyl(0,2.45,.7,.006,.006,.25,'#8f979c','metal',4).sphere(0,2.3,.7,.17,'#dfe6ea','metal',9);return b}},

{id:'langstrasse-fuchs',title:'With everything, no onions',caption:'City foxes know the closing time of every kitchen in Kreis 4. This one has a loyalty card.',hint:'Two bins on Militärstrasse, one of them rustling.',x:-739.8,z:-697.8,ry:2.52,build(kit){const b=make(kit),o='#c8622a',w='#f2ead9',k='#2a1d18';
  bin(b,-1.15,.4,.05);bin(b,-.45,.42,-.08,'#3f6b45');b.at(-.45,.98,.1,0,()=>b.box(0,.0,-.02,.62,.06,.66,'#3f6b45','paint'),1,-1.2);for(let i=0;i<5;i++)ell(b,-.6+i*.08,1.0,.4+(i%2)*.1,.1,.08,.1,i%2?'#e9e4d6':'#c9b48a','matte',7);
  // the fox, sitting
  b.at(.55,0,.85,-.35,()=>{ell(b,0,.2,-.1,.15,.2,.19,o,'matte',12);ell(b,0,.34,.03,.115,.2,.115,o,'matte',12);ell(b,0,.36,.09,.075,.15,.07,w,'matte',10);for(const s of[-1,1]){b.cyl(s*.055,0,.12,.026,.034,.3,s?o:k,'matte',8).cyl(s*.055,0,.12,.028,.03,.13,k,'matte',8);ell(b,s*.055,.02,.15,.032,.022,.05,k,'matte',7);ell(b,s*.13,.1,-.04,.06,.1,.12,o,'matte',8)}
   ell(b,0,.6,.08,.11,.095,.1,o,'matte',12);for(const s of[-1,1])ell(b,s*.055,.57,.13,.055,.045,.06,w,'matte',8);b.at(0,.575,.14,0,()=>b.cone(0,0,0,.055,.17,o,'matte',9),1,PI/2+.08);b.sphere(0,.57,.31,.018,'#141010','paint',7);for(const s of[-1,1]){b.at(s*.07,.67,.06,0,()=>b.cone(0,-.02,0,.045,.13,o,'matte',6).cone(0,.05,0,.022,.065,k,'matte',6),1,-.05,-s*.2);b.sphere(s*.045,.625,.165,.014,'#e8b52e','paint',6);b.sphere(s*.045,.625,.176,.008,'#111','paint',5)}
   b.tube([[0,.09,-.24],[.2,.08,-.3],[.34,.08,-.12]],.075,o,'matte',9,true);ell(b,.35,.085,.0,.075,.07,.13,o,'matte',9);ell(b,.33,.085,.12,.055,.05,.08,w,'matte',8);
   // napkin round the neck
   b.face([[-.1,.5,.145],[0,.3,.19],[.1,.5,.145]],'#e23b32').face([[.1,.5,.14],[0,.3,.185],[-.1,.5,.14]],'#e23b32')});
  // the kebab on a crate, laid like a table
  b.at(.3,0,1.4,-.2,()=>{crate(b,0,0,0,.5,.24,.36);b.box(0,.25,0,.56,.02,.42,'#f4f1ea');for(let i=0;i<4;i++)b.box(-.21+i*.14,.262,0,.05,.012,.421,'#c9493a');b.cyl(0,.275,0,.13,.14,.012,'#f4f1ea','paint',16);b.at(0,.3,0,.4,()=>{b.at(0,.03,-.1,0,()=>b.cone(0,0,0,.075,.26,'#e8e6e0','metal',12).cyl(0,-.0,0,.08,.075,.05,'#d9a860','matte',12),1,-PI/2+.0);for(let i=0;i<9;i++)ell(b,-.05+(i%3)*.05,.03+Math.floor(i/3)*.035,-.13,.03,.022,.035,['#7a4427','#6fa04a','#c9392c'][(i*2+(i>4))%3],'matte',6)});
   b.cyl(.2,.27,.1,.022,.022,.09,'#f4f1ea','paint',8).sphere(.2,.37,.1,.014,'#ffb52e','light',6)});
  b.at(-.05,.02,1.6,.4,()=>b.box(0,0,0,.24,.008,.15,'#f6efdc').text('10. KEBAB GRATIS',0,.045,.08,{size:.028,color:'#a92b32',bg:'#f6efdc'}));
  b.at(1.45,-.04,.55,0,()=>{for(let i=0;i<3;i++)ell(b,i*.22-.2,.2+(i%2)*.05,(i%2)*.18,.2,.24,.18,['#e4e6e2','#d8dbd6','#e4e6e2'][i],'matte',9)});b.text('Züri-Sack',1.45,.2,.93,{size:.085,color:'#1f5fa8'});return b}},

{id:'langstrasse-schach',title:'Pigeon to e4',caption:'She knocks over the pieces, walks across the board and coos as if she had won. He has asked for a rematch.',hint:'A very slow game at the edge of the Bäckeranlage park.',x:-976,z:-523.8,ry:2.61,build(kit){const b=make(kit,.73);
  table(b,0,.75,.75,.7,.74,'#8a6a45');b.box(0,.745,.75,.6,.025,.6,'#5a3a22','wood');b.box(0,.768,.75,.52,.005,.52,'#eadcb8','wood');for(let i=0;i<64;i++){const x=i%8,y=i>>3,u=-.2275+x*.065,v=.5225+y*.065,k=.0325;if((x+y)%2)b.face([[u-k,.777,v+k],[u+k,.777,v+k],[u+k,.777,v-k],[u-k,.777,v-k]],'#3a2a1e','wood')}
  const pc=(i,j,c,h,fall)=>b.at(-.2275+i*.065,.777,.5225+j*.065,fall||0,()=>{const f=()=>{b.lathe(0,0,0,[[0,0],[.022,0],[.02,.012],[.01,.025],[.008,h*.7],[.015,h*.75],[0,h*.8]],c,'paint',8);b.sphere(0,h*.85,0,.013,c,'paint',7)};fall?b.at(0,.018,0,0,f,1,PI/2):f()});
  for(let i=0;i<8;i++){pc(i,i===4?3:1,'#23201e',.06);pc(i,0,'#23201e',i===3||i===4?.12:.09);if(i<5)pc(i,6,'#f3ead2',.06,i%2?.7+i:0);pc(i,7,'#f3ead2',i===3||i===4?.12:.09,i===6?2.2:0)}
  // board runs across: he sits left, she stands right
  chair(b,-.95,.75,PI/2);person(b,-.95,0,.75,PI/2,{sit:1,coat:'#6f7a4a',legs:'#4a4038',hair:'#cfc8b8',hat:'felt',hatCol:'#7a6a4a',nod:.3,scarf:'#b8563a',hands:[[-.1,1.03,.28],[.16,.8,.5]]});
  b.at(.02,.78,.75,0,()=>pigeon(b,.11,0,0,-PI/2,'#8a93a0'));chair(b,.95,.75,-PI/2);b.at(.95,.48,.75,-PI/2,()=>b.box(0,0,0,.36,.06,.36,'#b8323c').box(0,.06,0,.34,.05,.34,'#3c6b8a'));
  pigeon(b,.95,.92,.93,-1.9,'#a39a92');pigeon(b,.72,0,1.55,-2.2);pigeon(b,1.25,0,1.4,-2.6,'#5f6872');pigeon(b,.35,0,1.7,2.9,'#c2bdb4');
  b.box(-.28,.745,1.03,.13,.09,.06,'#7a4a2a','wood');for(const s of[-1,1])b.at(-.28+s*.032,.795,1.062,0,()=>b.cyl(0,0,0,.022,.022,.006,'#f6efdc','paint',12),1,PI/2);
  b.at(-1.0,0,1.35,.4,()=>b.lathe(0,0,0,[[0,0],[.09,0],[.13,.18],[.1,.26],[.09,.26]],'#d9c394','matte',10));return b}},

{id:'langstrasse-fondue',title:'Fondue, first floor, no heating',caption:'Whoever loses his bread in the pot pays the next round. The neighbour below collects the evidence.',hint:'Look up on Brauerstrasse when it smells of Gruyère.',x:-849.5,z:-538.1,ry:2.5,build(kit){const b=make(kit,.64);
  b.at(0,2.75,0,0,()=>{b.box(0,-.16,.7,3.0,.16,1.4,'#b9b2a4','stone');for(const s of[-1,1])b.box(s*1.1,-.5,.35,.14,.36,.7,'#b9b2a4','stone');b.box(0,.86,1.36,3.0,.04,.05,'#26302e','metal').box(0,.06,1.36,3.0,.03,.03,'#26302e','metal');for(let i=0;i<=16;i++)b.box(-1.47+i*.18375,0,1.36,.018,.88,.018,'#26302e','metal');for(const s of[-1,1]){b.box(s*1.47,.86,.7,.05,.04,1.34,'#26302e','metal');for(let i=0;i<7;i++)b.box(s*1.47,0,.1+i*.19,.018,.88,.018,'#26302e','metal')}
   b.box(0,0,.03,1.1,2.1,.05,'#e9e4d6','wood').box(0,.12,.05,.9,1.9,.03,'#ffd79a','glow').box(0,.12,.075,.04,1.9,.02,'#e9e4d6','wood');
   table(b,0,.75,.8,.6,.72);b.cyl(0,.72,.75,.1,.12,.05,'#3a3a3e','metal',12).cyl(0,.77,.75,.03,.05,.05,'#ff9a3c','light',8).lathe(0,.83,.75,[[.1,0],[.15,.02],[.16,.13],[.145,.13],[.13,.03]],'#b8322c','paint',18).cyl(0,.93,.75,.145,.145,.015,'#f3d67a','paint',18).at(.22,.9,.75,PI/2,()=>b.box(0,0,0,.03,.03,.14,'#b8322c','paint'));
   person(b,-.85,0,.75,PI/2-.0,{sit:1,coat:'#c2322b',legs:'#2c3038',hat:'wool',hatCol:'#2f5f8a',scarf:'#f1ece0',hands:[[-.12,1.12,.42],[.2,.78,.35]]});person(b,.85,0,.75,-PI/2,{sit:1,coat:'#2f6b5a',legs:'#4a3b52',hair:'#c98a3a',hat:'wool',hands:[[-.2,.78,.35],[.12,1.15,.42]]});chair(b,-.87,.75,PI/2);chair(b,.87,.75,-PI/2);
   b.tube([[-.42,1.14,.86],[-.03,.95,.77]],.006,'#c9ced1','metal',4);b.tube([[.42,1.17,.86],[.12,1.12,1.42]],.006,'#c9ced1','metal',4);b.box(.1,1.09,1.44,.045,.045,.045,'#d9a860');
   // the long string of cheese over the railing
   b.tube([[.1,1.09,1.45],[.13,.6,1.5],[.09,0,1.48],[.12,-.75,1.49]],.009,'#f3d67a','paint',5,true);ell(b,.12,-.8,1.49,.025,.04,.025,'#f3d67a','paint',7);
   glass(b,-.25,.72,.55);glass(b,.25,.72,.95);b.box(.62,.0,.2,.3,.36,.26,'#8a5a34','wood');for(let i=0;i<9;i++)b.sphere(-1.35+i*.34,.99-Math.sin(i*PI/2)*.03,1.39,.028,['#ffcf6a','#ff8a5a','#9ad8a0'][i%3],'glow',6);});
  // below: neighbour with a slice of bread held high
  person(b,.12,0,1.0,0,{coat:'#5a4a7a',legs:'#33383f',hair:'#5a5048',hands:[[-.13,1.77,.42],[.15,1.77,.42]],nod:-.35});b.box(.12,1.77,1.46,.24,.02,.18,'#c98a45');ell(b,.12,1.795,1.47,.05,.012,.04,'#f3d67a','paint',8);b.cyl(.12,1.745,1.46,.16,.17,.015,'#f4f1ea','paint',16);
  cat(b,.75,0,1.2,-1.0,'#3a3634');return b}},

{id:'langstrasse-nonna',title:'Neighbourhood watch, since 1964',caption:'No camera on Brauerstrasse is as sharp. She saw you brake late at the corner, too.',hint:'A pillow on a window sill, and somebody on it.',x:-898.3,z:-574.7,ry:2.5,build(kit){const b=make(kit,.89);
  b.box(0,.95,.06,1.5,1.55,.1,'#e9e4d6','wood').box(0,1.05,.115,1.26,1.35,.02,'#4a3226').box(0,.88,.2,1.7,.08,.36,'#d3ccbd','stone');for(const s of[-1,1])b.at(s*.76,1.0,.12,s*.35,()=>{b.box(s*.36,0,0,.7,1.46,.05,'#3f7a5a','wood');for(let i=0;i<11;i++)b.box(s*.36,.08+i*.123,.03,.58,.07,.03,'#4c8d69','wood')});
  for(const s of[-1,1])for(let i=0;i<4;i++)b.box(s*(.34+i*.08),1.1,.14+.02*(i%2),.075,1.28,.02,'#f7f1e6');
  ell(b,0,1.02,.24,.5,.085,.17,'#c94f5a','matte',14);for(let i=0;i<7;i++)ell(b,-.36+i*.12,1.095,.3-(i%2)*.06,.022,.014,.022,'#f7e3d6','matte',6);
  b.at(0,.1,.06,0,()=>{person(b,0,0,.06,0,{coat:'#7a3f62',legs:'#2f2f3a',hair:'#8f8a88',skin:'#d9a27c',scarf:'#e9c46a',hands:[[-.13,1.16,.3],[.13,1.16,.3]],nod:.12});},.92);
  b.box(0,-.6,.2,1.2,1.48,.4,'#cfc6b4','stone');ell(b,0,1.81,.06,.075,.07,.07,'#8f8a88','matte',10);for(const s of[-1,1])ell(b,s*.055,1.735,.15,.06,.035,.06,'#8f8a88','matte',8);
  for(const s of[-1,1])b.torus(s*.04,1.64,.245,.034,.007,'#8a6a2a','metal',12);
  b.cyl(.48,.96,.3,.075,.085,.012,'#f7f3e8','paint',14).cyl(.48,.97,.3,.032,.024,.055,'#f7f3e8','paint',12).cyl(.48,1.02,.3,.028,.028,.004,'#3a2014','paint',10);b.at(-.5,.96,.3,.5,()=>{for(const s of[-1,1])b.at(s*.042,.045,0,0,()=>b.cyl(0,-.06,0,.045,.033,.14,'#1d1d22','paint',12),1,PI/2);b.box(0,.03,0,.05,.03,.06,'#1d1d22')});
  b.box(0,.62,.42,1.3,.2,.2,'#a5553a','stone');for(let i=0;i<11;i++){ell(b,-.55+i*.11,.86,.42+(i%2)*.05,.07,.06,.07,'#4f8a42','matte',7);b.sphere(-.55+i*.11,.92,.48+(i%2)*.04,.038,i%3?'#d8323c':'#f08aa0','matte',7)}
  // her notebook of traffic offences
  b.at(1.3,0,.7,-.4,()=>{b.box(0,-.05,0,.05,1.15,.05,'#7a5233','wood').box(0,.72,.03,.68,.56,.03,'#22302a').text('HÜT:\n14 × z schnäll\n9 × ohni Liecht\n1 × fründlich',0,1.0,.05,{size:.07,color:'#f4f1e6',weight:400,font:'Georgia,serif'})});
  cat(b,-1.25,0,.7,.4,'#c98241');pigeon(b,-.65,0,1.15,.8);return b}},
];
// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
[-757.2,-740,1.2,'Gleis Null','Bar','#1d1d22','#4fd8e8'],[-743.2,-734.6,-1.94,'Döner Morgestund','Kebab','#a92b32',C,'#e9e3cf'],[-751.1,-755.9,1.2,'Velo Plattfuess','Velowerkstatt','#f2b51d','#1d1d22'],[-762.8,-684,-1.94,'Nudelhuus Glückskatze','Ramen','#8c1f2e','#ffd98a'],
[-770.3,-714.7,1.2,'Kiosk Immeroffe','Kiosk','#1f5fa8','#ffffff','#f2b51d'],[-786.2,-656.6,1.2,'Copy Paste & Pasta','Copyshop','#e8e4d8','#a8322a'],[-790.9,-644.5,1.2,'Perlage','Weinbar','#3a2a5a','#f0c9d8'],[-805.2,-612.5,1.2,'Nachtfalter','Club','#17171a','#ff5fa8'],
[-820.6,-567.7,1.2,'Pollo Contento','Pollo a la brasa','#d4622a','#fff3cf','#f3e2a8'],[-829,-512.9,-1.93,'Saigon Suppechuchi','Phở','#2f6b45',C,'#e9e3cf'],[-846.2,-501.4,1.2,'Tattoo Tintefisch','Tattoo','#22343c','#e6c06a'],[-840.1,-517.2,1.2,'Beck Nachtschicht','Bäckerei','#e8c98a','#4a2d18','#e8c98a'],
[-842.7,-463.6,-.49,'Bar Sottovoce','Bar','#7a1f2b','#ffd98a'],[-871.5,-446.2,1.14,'Libreria Pagina Tre','Buchhandlung','#2d4a3e',C],[-862.4,-423.3,-2.01,'Kafi Chuchichaschte','Café','#d98a3a','#2a1a10','#f0e6d8'],[-886,-415.4,1.13,'Barbershop Istanbul Blau','Barbier','#1f6f9a','#ffffff'],
[-869.8,-407.9,-2.01,'Gold & Gschwätz','Pfandleihe','#26282b','#e3b545'],[-879,-388,-2.01,'Brocki Zweitläbe','Brockenhaus','#7a5233',C],[-922.8,-336.6,1.13,'Addis Kaffeeduft','Restaurant','#3c6b35','#f4d64a','#c9493a'],[-943.4,-292.7,1.13,'Mercado La Yuca','Lebensmittel','#e2b12e','#7a2a22','#3f8a4a'],
[-957.9,-261.8,1.13,'Schallplatte Chratz','Schallplatten','#1d1d22','#f08a3c'],[-975.4,-224.8,1.13,'Mamma Rosa','Pizzeria','#2f6b45',C,'#b8392c'],
[-814.8,-511.4,2.5,'Trattoria Mezzogiorno','Trattoria','#8a3a25','#f1d9a0','#e9e3cf'],[-807.6,-521.2,-.65,'Glacé Schlecki','Gelateria','#f2d5d8','#7a2f46','#f2d5d8'],[-885,-564.2,2.5,'Schlüssel Chlüpfer','Schlüsseldienst','#23407a','#ffffff'],[-871.9,-553.2,1.05,'Blueme Chläb','Blumen','#6d8fb5',C,'#e6eef4'],
[-842.1,-603.8,2.49,'Lavanderia Schüümli','Waschsalon','#4aa0b8','#ffffff'],[-821.3,-602.8,-.65,'Zum Letschte Tram','Beiz','#3f5a34','#f4d64a'],[-869.2,-624.3,2.5,'Atelier Schrägstrich','Grafik','#f4f4f0','#1d1d22'],[-778.1,-556,2.51,'Thai-Imbiss Lotusblatt','Take-away','#7a3f8a','#ffe3a0','#f3e2a8'],[-764.3,-546.1,2.52,'Handy Dokter','Handyreparatur','#d8323c','#ffffff'],
[-726.4,-687.2,2.52,'Hotel Halbpension','Hotel','#5b1f33','#f1d9a0'],[-684.9,-657.7,2.52,'Pfanneland','Haushalt','#e8e4d8','#2f5f39'],[-719.5,-697,-.62,'Gitarre Saiteblick','Musikhaus','#7a3f1f','#f1d9a0'],[-600.4,-597.3,2.52,'Reisebüro Weitweg','Reisebüro','#1f8a8a','#ffffff'],
[-765.7,-425.9,-.21,'Näherei Nachtnaht','Änderungsatelier','#c98aa8','#2a1a2a'],[-878,-484.1,-.53,'Gwürz Kontor Safran','Gewürze','#d98a1f','#3a1a10','#d98a1f']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-langstrasse',name:'Langstrasse',x:-807,z:-477,finds,shops,lines:[
'Chunsch no eis go zieh? Isch ja erscht Mäntig.',
'Im Chreis Cheib grüesst me sich. Au am Morge am vieri.',
'Obacht, Velo! Ah, du bisch ja selber eis.',
'D Unterfüehrig isch de einzig Ort, wo’s nie rägnet.',
'Zwei Mal mit allem, eis Mal ohni Zwieble, bitte. S Date chunnt no.',
'Min Coiffeur weiss meh als s Tagblatt.',
'Ich wohne seit dreissig Jahren hier. Der Lärm ist auch älter geworden.',
'Früher war das hier ein Arbeiterquartier. Heute arbeiten alle im Café.',
'Am Samstag auf dem Kanzlei-Flohmarkt habe ich meine eigene Lampe zurückgekauft.',
'Ciao bella, il caffè è pronto! Und s Gipfeli au.',
'We came for one drink. That was Thursday.',
'Excuse me, is it always this loud, or is that you ringing the bell?']};
