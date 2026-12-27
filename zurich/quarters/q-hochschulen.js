// Hochschulen: the hill of the learned. Twelve small scenes, the shops around the campus, and what people say between two lectures.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=10)=>{const T=b.kitT;return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
const make=kit=>{const b=new kit.Builder();b.kitT=kit.THREE;return b};
const limb=(b,p,r,col)=>{b.tube(p,r,col,'matte',7);for(let i=1;i<p.length-1;i++)b.sphere(...p[i],r,col,'matte',7)};
/** a person; o: sit, coat, legs, skin, hair, bald, hat, scarf, beard, apron, nod, hands [[x,y,z] left, right] */
function person(b,x,y,z,ry,o={}){const{sit,coat='#3d5a73',legs='#2c3038',skin='#dba987',hair='#4b3524',shoe='#2a211c',nod=0}=o,H=sit?.5:.9;b.at(x,y,z,ry,()=>{
  for(const s of[-1,1]){limb(b,sit?[[s*.09,H,0],[s*.11,H,.42],[s*.11,.09,.46]]:[[s*.09,H,0],[s*.1,.48,.02],[s*.1,.08,0]],.07,legs);ell(b,s*.11,.05,sit?.51:.05,.052,.05,.13,shoe,'matte',8)}
  b.lathe(0,H-.09,0,[[.0,0],[.17,.02],[.175,.12],[.16,.26],[.19,.46],[.17,.56],[.07,.62],[.05,.7]],coat,'matte',12);
  if(o.apron)b.box(0,H-.3,.17,.3,.62,.03,o.apron);
  const h=o.hands||[[-.27,H-.02,.06],[.27,H-.02,.06]];[-1,1].forEach((s,i)=>{const q=h[i],e=[(s*.2+q[0])/2+s*.07,(H+.45+q[1])/2-.09,q[2]/2-.03];limb(b,[[s*.18,H+.45,0],e,q],.052,coat);b.sphere(...q,.052,skin,'matte',8)});
  if(o.scarf){b.torus&&b.at(0,H+.56,0,0,()=>b.torus(0,0,0,.09,.045,o.scarf,'matte',12),1,PI/2);b.box(.07,H+.24,.17,.08,.32,.03,o.scarf)}
  b.at(0,H+.6,0,0,()=>{ell(b,0,.15,.01,.1,.125,.112,skin,'matte',12);ell(b,0,.14,.125,.018,.025,.025,skin,'matte',6);
   for(const s of[-1,1]){if(o.asleep)b.box(s*.04,.165,.108,.035,.008,.012,'#4a3026');else b.sphere(s*.04,.17,.105,.012,o.eye||'#221a16','matte',6);ell(b,s*.1,.145,0,.018,.032,.022,skin,'matte',6)}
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
/** an open window you can look into, hung in front of the wall */
function bay(b,w,h,d,y,frame,inside,fn){b.box(0,-1,d/2,w,y+1,d,frame,'wood').box(0,y,.06,w,h,.05,inside);for(const s of[-1,1])b.box(s*(w/2-.03),y,d/2+.02,.06,h,d-.04,frame,'wood');b.box(0,y+h,d/2,w+.16,.1,d+.12,frame,'wood').box(0,y+h-.05,d/2,w*.6,.03,.1,'#ffd79a','light');b.box(0,y,d-.02,w,.05,.05,frame,'wood').box(0,y+h-.3,d-.02,w,.04,.04,frame,'wood');b.at(0,y,0,0,fn)}
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.055,color:'#f4f1e6',bg:'#23407a',weight:600,...o});
const books=(b,x,y,z,n,o={})=>{const C=o.cols||['#7b2d28','#2d4a5e','#8a6b32','#40573a','#5a3a5f'];for(let i=0;i<n;i++)b.at(x,y+i*.075,z,(i*1.7%1-.5)*.5,()=>b.box(0,0,0,.34,.07,.25,C[(i+(o.k||0))%C.length]).box(.012,.012,.012,.33,.045,.25,'#efe6cd'))};
const cup=(b,x,y,z,col='#fff')=>b.cyl(x,y,z,.05,.05,.008,col,'paint',12).cyl(x,y+.008,z,.024,.034,.05,col,'paint',10).cyl(x,y+.05,z,.029,.029,.01,'#3b2114','matte',10);
const bench=(b,x,z,w)=>{for(let i=0;i<3;i++)b.box(x,.43,z-.14+i*.14,w,.04,.12,'#8d5f38','wood');for(let i=0;i<2;i++)b.box(x,.62+i*.17,z-.26,w,.12,.035,'#8d5f38','wood');for(const s of[-1,1])b.box(x+s*(w/2-.15),-.3,z,.05,.73,.4,'#3b4043','metal').box(x+s*(w/2-.15),.4,z-.23,.05,.5,.04,'#3b4043','metal')};
/** a blackboard with writing, standing on a frame; origin on the ground */
const board=(b,x,z,ry,w,h,txt,o={})=>b.at(x,0,z,ry,()=>{for(const s of[-1,1])b.box(s*(w/2+.03),-.3,0,.06,h+1.1,.06,'#8d683f','wood').box(s*(w/2+.03),0,0,.07,.05,.5,'#8d683f','wood');b.box(0,.72,0,w,h,.04,'#24473c').box(0,.68,.05,w,.03,.1,'#8d683f','wood').box(0,.72+h,0,w+.06,.04,.06,'#8d683f','wood');b.text(txt,0,.72+h/2,.03,{size:o.size||.11,color:'#eef2e6',font:'"Comic Sans MS",cursive',weight:400});for(let i=0;i<3;i++)b.box(-w*.3+i*.14,.71,.06,.07,.016,.016,['#fff','#f2d36b','#e58a8a'][i])});
function frog(b,x,y,z,ry,s=1){const g='#5f9a3f',l='#cfdc9a';b.at(x,y,z,ry,()=>{ell(b,0,.13,-.01,.125,.13,.12,g);ell(b,0,.11,.05,.095,.1,.08,l);ell(b,0,.27,.03,.115,.075,.095,g);b.tube([[-.085,.262,.095],[-.04,.243,.124],[.04,.243,.124],[.085,.262,.095]],.006,'#3b5d26','matte',5,true);
 for(const k of[-1,1]){b.sphere(k*.06,.335,.05,.037,g,'matte',8);b.sphere(k*.063,.34,.074,.022,'#f2e7a4','paint',7);b.sphere(k*.063,.341,.09,.012,'#16150f','paint',6);b.tube([[k*.1,.18,.05],[k*.16,.1,.1],[k*.12,.015,.13]],.02,g,'matte',6,true);b.tube([[k*.09,.06,-.03],[k*.2,.13,.05],[k*.16,.02,.0],[k*.2,.012,.14]],.026,g,'matte',6,true)}},s)}
const cap=(b,x,y,z,ry=0,s=1,col='#23242b')=>b.at(x,y,z,ry,()=>b.cyl(0,0,0,.085,.075,.07,col,'matte',12).box(0,.07,0,.25,.014,.25,col).sphere(0,.09,0,.012,'#c9a23a','gold',6).tube([[0,.09,0],[.11,.088,.09],[.128,.075,.128],[.13,-.02,.132]],.005,'#c9a23a','gold',4).cyl(.13,-.06,.132,.014,.006,.05,'#c9a23a','gold',6),s);

const finds=[
{id:'hochschulen-suslowa',title:'Doctor, with frog',caption:'In 1867 Nadeschda Suslowa became the first woman to earn a doctorate at the University of Zurich. The subject was lymph hearts, and frogs have those.',hint:'In the university grounds between Schönberggasse and Rämistrasse. Someone green is wearing a very good hat.',x:910.44,z:-93.29,ry:.31,build(kit){const b=make(kit);
  b.box(0,.7,.55,1.7,.06,.75,'#6a4024','wood').box(0,.57,.55,1.6,.12,.66,'#5a351d','wood');for(const i of[-1,1])for(const j of[-1,1])b.cyl(i*.75,-.3,.55+j*.28,.03,.045,.9,'#5a351d','wood',8);b.box(0,.58,.895,.5,.09,.02,'#6f4527','wood').sphere(0,.625,.915,.014,'#c9a23a','gold',6);
  books(b,.02,.76,.52,3);frog(b,.02,.98,.52,-.05,1.15);cap(b,.02,1.38,.55,.35,1.15);
  // brass microscope
  b.at(-.52,.76,.6,.5,()=>{b.box(0,0,0,.17,.025,.22,'#2b2c2e','metal').box(0,.02,-.07,.035,.26,.035,'#c49a3c','gold').box(0,.12,.02,.13,.012,.13,'#2b2c2e','metal').cyl(0,.05,.03,.035,.035,.008,'#dfe9ec','paint',10);b.at(0,.17,.02,0,()=>b.cyl(0,0,0,.012,.018,.05,'#c49a3c','gold',8).cyl(0,.05,0,.026,.026,.16,'#c49a3c','gold',12).cyl(0,.21,0,.018,.018,.05,'#2b2c2e','metal',10),1,-.18)});
  b.cyl(.55,.76,.42,.03,.04,.06,'#24303c','paint',10).tube([[.55,.79,.42],[.61,.98,.4],[.68,1.1,.38]],.006,'#f4f1e6','matte',5,true);b.at(.52,.765,.68,.12,()=>b.box(0,0,0,.3,.006,.22,'#f6f0dd').box(-.02,.007,-.05,.2,.002,.01,'#4d4a45').box(-.02,.007,-.01,.22,.002,.01,'#4d4a45').box(-.04,.007,.03,.17,.002,.01,'#4d4a45'));
  // the diploma
  b.box(0,1.62,.02,1.24,.86,.04,'#8f6b2d','gold').box(0,1.67,.045,1.14,.76,.012,'#f5edd4');b.text('UNIVERSITÄT ZÜRICH',0,2.3,.062,{size:.07,color:'#4a2a1a',font:'Georgia,serif'});b.text('DOCTOR MEDICINAE',0,2.12,.062,{size:.066,color:'#8a1f22',font:'Georgia,serif'});b.text('Nadeschda Suslowa\n1867',0,1.92,.062,{size:.075,color:'#33261c',font:'Georgia,serif'});b.cyl(.42,1.7,.07,.001,.001,.001,'#8a1f22');b.sphere(.44,1.79,.06,.045,'#a3262a','paint',10);
  // trunk that came a long way, with coat and bag
  b.at(1.35,0,.5,-.2,()=>{b.box(0,-.2,0,.8,.68,.5,'#6b4a2f').box(0,.3,0,.83,.03,.53,'#3d2a1b');for(const s of[-1,1])b.box(s*.27,-.2,0,.06,.71,.53,'#3d2a1b');b.box(0,.22,.255,.1,.1,.02,'#c49a3c','gold');b.text('ST. PETERSBURG\nZÜRICH',0,.1,.262,{size:.055,color:'#3a2418',bg:'#e9dcb8'});b.box(.02,.48,0,.44,.24,.2,'#2c2523').torus(.02,.72,0,.1,.014,'#2c2523','matte',12).box(.02,.62,.102,.05,.05,.012,'#c49a3c','gold')});
  for(let i=0;i<14;i++){const a=i/14*PI*2+.2;b.at(-1.25+Math.cos(a)*.24,1.55+Math.sin(a)*.24,.05,0,()=>ell(b,0,0,0,.045,.085,.02,i%2?'#4c7a3a':'#5f8f45','matte',7),1,0,a)}b.box(-1.2,1.13,.05,.05,.2,.012,'#b3262e').box(-1.3,1.15,.055,.05,.18,.012,'#b3262e');return b}},

{id:'hochschulen-gipspause',title:'Plaster break',caption:'The university’s archaeological collection grew out of plaster casts of ancient sculpture. After all those years of standing, they have earned a coffee.',hint:'On Rämistrasse, three very pale customers.',x:905.37,z:-124.57,ry:1.88,build(kit){const b=make(kit),W='#efebdf',V='#e2dccb',st={coat:W,legs:W,skin:W,hair:V,shoe:W,eye:'#d5cfbd'};
  const plinth=(x,z,t)=>{b.box(x,-.3,z,.62,.52,.62,'#b9b2a2','stone').box(x,.22,z,.7,.05,.7,'#c9c2b3','stone');b.text(t,x,.06,z+.325,{size:.07,color:'#4a463d',font:'Georgia,serif'})};
  // the armless lady
  plinth(-1.35,.55,'VENUS');b.at(-1.35,.27,.55,.3,()=>{b.lathe(0,0,0,[[.23,0],[.25,.03],[.2,.35],[.215,.62],[.205,.78],[.15,.95],[.135,1.02],[.17,1.2],[.18,1.3],[.1,1.42],[.052,1.46],[.05,1.55]],W,'matte',16);for(const s of[-1,1]){ell(b,s*.17,1.32,0,.06,.09,.065,W);ell(b,s*.072,1.22,.125,.06,.06,.055,W)}
   for(let i=0;i<7;i++){const a=-1.3+i*.43;b.tube([[Math.sin(a)*.215,.8-i*.02,Math.cos(a)*.215],[Math.sin(a+.12)*.225,.45,Math.cos(a+.12)*.225],[Math.sin(a+.05)*.25,.03,Math.cos(a+.05)*.25]],.02,V,'matte',5,true)}b.at(0,.78,0,0,()=>b.torus(0,0,0,.2,.03,V,'matte',16),1,PI/2+.15);
   ell(b,0,1.68,.02,.09,.12,.1,W,'matte',12);ell(b,0,1.73,-.03,.105,.105,.105,V);b.sphere(0,1.75,-.15,.055,V,'matte',8);ell(b,0,1.67,.12,.014,.03,.02,W,'matte',6);b.cyl(.02,1.835,-.02,.034,.044,.12,'#c0392b','paint',12).cyl(.02,1.955,-.02,.047,.047,.015,'#fff','paint',12).cyl(.03,1.96,-.02,.005,.005,.12,'#2b7a4b','paint',5)});
  // philosopher with a newspaper
  b.at(0,0,.35,0,()=>{b.box(0,-.3,0,.5,.78,.42,'#b9b2a2','stone');person(b,0,0,.02,0,{...st,sit:1,beard:V,hands:[[-.2,.88,.36],[.2,.88,.36]]});b.tube([[-.17,1.0,.1],[0,.82,.2],[.19,.62,.15]],.05,V,'matte',7,true);for(const s of[-1,1])b.at(s*.11,.76,.42,s*.35,()=>b.box(0,0,0,.24,.34,.006,'#f7f3e4').box(0,.27,.005,.19,.035,.003,'#3b3833').box(-.05,.05,.005,.08,.19,.003,'#a7a294').box(.06,.05,.005,.08,.19,.003,'#a7a294'))});
  // the discus thrower does the serving
  plinth(1.35,.5,'DISKOBOL');b.at(0,.27,0,0,()=>person(b,1.35,0,.5,-.25,{...st,hands:[[-.42,1.5,.18],[.2,1.02,.22]]}));b.at(.93,1.8,.78,0,()=>{b.cyl(0,0,0,.2,.17,.02,'#b9bdc0','metal',20);cup(b,-.07,.02,.03);cup(b,.08,.02,-.04);b.tube([[-.03,.045,-.12],[.03,.055,-.1],[.09,.04,-.13]],.022,'#c98a42','matte',6,true)});
  pigeon(b,.62,0,.95,-.6);b.at(-.72,0,.8,0,()=>{b.cyl(0,-.1,0,.02,.02,.82,'#3b4043','metal',8).cyl(0,.72,0,.24,.24,.03,'#e9e4d6','stone',20);cup(b,.05,.75,.05);cup(b,-.1,.75,-.03)});return b}},

{id:'hochschulen-sonnenflecken',title:'Counting freckles on the sun',caption:'Rudolf Wolf ran the federal observatory that Gottfried Semper built up the hill, and invented the sunspot number. Zurich counted for decades.',hint:'On Rämistrasse a brass telescope has caught the afternoon.',x:968.2,z:-33.5,ry:-1.26,build(kit){const b=make(kit),B='#c49a3c';
  b.at(-.3,0,1.05,0,()=>{for(let i=0;i<3;i++){const a=i*2.094+.5;b.tube([[0,1.25,0],[Math.sin(a)*.5,-.12,Math.cos(a)*.5]],.03,'#7a5233','wood',7)}b.cyl(0,1.2,0,.07,.07,.12,B,'gold',12);b.at(0,1.4,0,1.35,()=>{b.cyl(0,-.62,0,.055,.055,1.1,B,'gold',16).cyl(0,.48,0,.075,.075,.2,B,'gold',16).cyl(0,.66,0,.066,.066,.022,'#cfe3ea','paint',14).cyl(0,-.72,0,.03,.04,.1,'#2b2c2e','metal',12);for(const y of[-.4,.2])b.cyl(0,y,0,.064,.064,.03,'#8d6c25','gold',16)},1,.95)});
  // projected sun
  b.at(-1.2,0,.75,.35,()=>{for(const s of[-1,1])b.tube([[s*.42,-.12,.1],[s*.1,2.0,-.05]],.022,'#8d683f','wood',6);b.box(0,.7,.06,1.0,.98,.03,'#f7f4ea').box(0,.66,.08,1.06,.04,.08,'#8d683f','wood');b.at(0,1.19,.085,0,()=>{b.cyl(0,0,0,.4,.4,.012,'#ffdf83','light',36);for(const[x,z,r]of[[-.13,.05,.034],[-.08,.08,.02],[-.05,.04,.013],[.16,-.12,.04],[.21,-.09,.018],[.12,-.09,.012],[.05,.19,.022],[-.2,-.16,.015]])b.cyl(x,.005,z,r*1.6,r*1.6,.01,'#c98b34','matte',12).cyl(x,.008,z,r,r,.01,'#3a2413','matte',10)},1,PI/2)});
  person(b,.5,0,.75,-.6,{coat:'#30343f',legs:'#4a4a50',hair:'#8b857a',beard:'#a49d90',hands:[[-.2,1.2,.36],[.22,1.17,.32]]});b.at(.5,0,.75,-.6,()=>{b.at(-.02,1.16,.36,0,()=>b.box(0,0,0,.3,.02,.22,'#7b2d28').box(0,.02,0,.28,.012,.2,'#f6f0dd'),1,.5);b.cyl(.2,1.18,.36,.006,.006,.16,'#d4a02c','paint',5);b.cyl(0,.0,0,.001,.001,.001,'#000');b.lathe(0,.62,0,[[.23,0],[.2,.25],[.17,.3]],'#30343f','matte',14)});
  board(b,1.55,.45,-.3,1.05,.95,'R = k (10 g + f)\n\ng  Gruppen   5\nf  Flecken  37\nR = 87',{size:.088});cat(b,-.85,0,1.45,.5,'#e0a04a',{lie:1});for(const[x,z]of[[-.88,1.38],[-.8,1.5],[-.9,1.5]])ell(b,x,.172,z-.05,.025,.012,.025,'#6b3a18','matte',6);return b}},

{id:'hochschulen-mitschrift',title:'Notes on loan',caption:'Student Albert Einstein often skipped lectures and crammed from friends’ notes before the exams. These are due back, along with the violin.',hint:'Schönberggasse: a bench, a fiddle, no student.',x:886.75,z:-63.95,ry:1.88,build(kit){const b=make(kit);bench(b,0,.45,1.9);
  // violin
  b.at(.62,.49,.4,-.25,()=>b.at(0,.36,0,0,()=>{const C='#a9572a';ell(b,0,-.13,0,.115,.13,.032,C,'paint',14);ell(b,0,.06,0,.09,.105,.032,C,'paint',14);b.box(0,-.07,0,.13,.12,.045,C,'paint').box(0,.1,.03,.03,.34,.014,'#1e1713').box(0,.44,.01,.03,.1,.025,'#7a3c1b','wood').sphere(0,.55,.015,.022,'#7a3c1b','wood',7).box(0,-.07,.034,.07,.035,.008,'#e6c690').box(0,-.22,.035,.035,.1,.01,'#1e1713');for(const s of[-1,1])b.box(s*.05,-.06,.031,.008,.09,.004,'#1e1713').cyl(s*.03,.47,.01,.006,.006,.03,'#1e1713','matte',5);for(let i=0;i<4;i++)b.box(-.009+i*.006,-.17,.048,.0016,.62,.0016,'#e7e4da','metal')},1,-.22));
  b.tube([[.98,.05,.72],[.8,.86,.24]],.007,'#7a3c1b','wood',5);
  // tidy notebooks, tied with string
  for(let i=0;i<5;i++)b.box(-.05+i%2*.012,.47+i*.048,.42,.33,.044,.26,['#2f4a63','#7b2d28','#3f5b41','#2f4a63','#8a6b32'][i]).box(-.05,.478+i*.048,.426,.31,.03,.26,'#efe6cd');b.box(-.05,.468,.42,.012,.25,.275,'#d9c9a0').box(-.05,.468,.42,.35,.25,.01,'#d9c9a0');b.at(-.05,.73,.56,0,()=>b.text('Danke! Lese\nes morgen. A.',0,0,0,{size:.05,color:'#223',bg:'#fff6cf',font:'"Comic Sans MS",cursive',weight:400}),1,-.35);
  cat(b,-.55,.47,.42,.35,'#4b4d55',{lie:0});b.at(-.42,.475,.63,.3,()=>{for(const s of[-1,1])b.at(s*.085,0,0,0,()=>b.box(0,0,0,.17,.012,.2,'#f6f0dd'),1,0,s*.12)});
  // pipe, hat, sandals without socks, chalk formula on the ground
  b.tube([[.2,.5,.52],[.29,.49,.54],[.33,.5,.56]],.008,'#26201c','matte',5,true).cyl(.345,.478,.565,.02,.024,.05,'#6b3a20','wood',9);for(const s of[-1,1])b.at(.1+s*.09,0,.98,s*.15,()=>b.box(0,.0,0,.09,.025,.26,'#7d4e2b').tube([[-.045,.02,.05],[0,.075,.05],[.045,.02,.05]],.01,'#5d3822','matte',5,true).tube([[-.045,.02,-.05],[0,.08,-.06],[.045,.02,-.05]],.01,'#5d3822','matte',5,true));
  board(b,-1.55,.45,.35,.85,.85,'HEUTE 8 UHR\nGeometrie\n\nAnwesend: 11\nFehlt: 1',{size:.085});b.box(1.35,-.1,.5,.1,.95,.1,'#6a4024','wood').box(1.35,.85,.5,.34,.03,.3,'#6a4024','wood');cup(b,1.32,.88,.5);return b}},

{id:'hochschulen-florseide',title:'Overtime at the silkworms',caption:'The Florhof grew up with the silk trade: homes with workshops attached, turning out a humbler grade called Florseide.',hint:'Florhofgasse, where the colours are drying.',x:790.2,z:61.8,ry:.8,build(kit){const b=make(kit),W='#7a5233',C=['#c8323a','#e2a72e','#2f7f8c','#7c3f7d','#e8e0c9','#3f7a48'];
  // loom
  for(const x of[-1.05,.35])for(const z of[.2,1.15])b.box(x,-.3,z,.09,2.15,.09,W,'wood');for(const z of[.2,1.15])b.box(-.35,1.78,z,1.55,.09,.09,W,'wood');for(const x of[-1.05,.35])b.box(x,1.78,.67,.09,.09,1.0,W,'wood').box(x,.68,.67,.07,.08,1.0,W,'wood');
  b.at(0,0,0,0,()=>{for(const[y,z,r]of[[.8,.22,.07],[.76,1.12,.06]]){b.at(-.35,y,z,0,()=>b.cyl(0,-.66,0,r,r,1.32,'#8d683f','wood',12),1,0,PI/2)}});for(let i=0;i<30;i++){const x=-.93+i*.04;b.tube([[x,.87,.22],[x,.86,.72]],.004,C[4],'matte',4)}
  for(let i=0;i<8;i++)b.face([[-.95,.861-.004*i,.72+i*.05],[-.95,.857-.004*i,.77+i*.05],[.25,.857-.004*i,.77+i*.05],[.25,.861-.004*i,.72+i*.05]],C[(i*2+1)%5]);b.face([[-.95,.83,1.18],[-.95,.4,1.185],[.25,.4,1.185],[.25,.83,1.18]],C[2]);for(let i=0;i<4;i++)b.box(-.35,.46+i*.1,1.187,1.2,.035,.006,C[i%2?1:4]);
  b.box(-.35,.72,.66,1.3,.32,.03,'#a9814f','wood');for(const s of[-1,1])b.box(-.35+s*.6,1.02,.66,.03,.78,.03,W,'wood');b.at(-.1,.885,.86,.2,()=>ell(b,0,0,0,.14,.022,.03,'#a9814f','wood',10));
  // skeins drying on a line
  b.tube([[-1.25,2.35,.06],[.2,2.22,.1],[1.75,2.35,.06]],.008,'#d9c9a0','matte',5,true);for(let i=0;i<7;i++){const x=-1.05+i*.42,y=2.3-Math.sin((i+.5)/7*PI)*.07;for(let k=0;k<4;k++)b.tube([[x-.06+k*.03,y,.09],[x-.07+k*.045,y-.25,.11],[x-.03+k*.022,y-.48,.1]],.022,C[i%6],'matte',5,true);b.box(x,y-.09,.1,.12,.03,.05,'#f4f1e6')}
  // silkworms with luggage, on a mulberry branch over a barrel
  b.lathe(1.25,-.2,.6,[[.27,0],[.32,.45],[.27,.92],[.0,.93]],'#8d683f','wood',16);for(const y of[.0,.55])b.cyl(1.25,y,.6,.322,.322,.04,'#3b4043','metal',16);
  b.tube([[.9,.78,.62],[1.2,.8,.66],[1.65,.95,.6]],.016,'#5a4630','wood',6,true);for(let i=0;i<9;i++)b.at(.92+i*.09,.78+i*.017,.6+(i%2?.13:-.06),i*1.3,()=>ell(b,0,0,0,.075,.008,.05,i%2?'#5f9a3f':'#4c7f35','matte',7),1,.25);
  for(let w=0;w<3;w++)b.at(1.0+w*.24,.815+w*.035,.68,.15,()=>{for(let i=0;i<5;i++)b.sphere(-.07+i*.032,.008+Math.sin(i*1.5+w)*.012,0,.024,i%2?'#f1ecd9':'#e4dcc0','matte',7);b.sphere(.08,.03,0,.027,'#e9cfae','matte',7);for(const s of[-1,1])b.sphere(.095,.037,s*.014+.003,.006,'#1c1815','paint',5);b.box(-.03,.035,.0,.05,.035,.03,C[w],'matte')});
  person(b,-.35,0,.02,0,{coat:'#7d4a55',hair:'#5a3a22',apron:'#efe6d2',hat:'wool',hatCol:'#efe6d2',hands:[[-.22,1.04,.42],[.24,1.04,.42]]});plaque(b,'FLORSEIDE',-.35,1.94,1.21,{size:.11});return b}},

{id:'hochschulen-polyball',title:'The morning after the waltz',caption:'Since the 1940s every Polyball at ETH has had its own theme and matching decorations. The theme at five in the morning is always the same.',hint:'Opposite the ETH, a mirror ball that didn’t want to go home.',x:858.62,z:-262.3,ry:1.88,build(kit){const b=make(kit);
  for(let i=0;i<2;i++)b.box(0,-.3,.35+(i?0:.22),2.6,i?.75:.55,i?.7:1.1,'#bdb7a9','stone');
  person(b,-.32,0,.62,.12,{sit:1,coat:'#1d1f26',legs:'#1d1f26',hair:'#3a2a1c',asleep:1,nod:.12,tilt:-.22,hands:[[-.22,.55,.3],[.24,.62,.22]]});b.at(-.32,0,.62,.12,()=>{b.slab([[-.06,0],[.06,0],[.09,.2],[-.09,.2]],.165,.02,'#f4f1ea').at(0,1.03,.13,0,()=>{for(const s of[-1,1])ell(b,s*.035,0,0,.035,.022,.014,'#8f1f2b','matte',7)})});
  person(b,.2,0,.62,-.12,{sit:1,coat:'#b3263f',legs:'#b3263f',hair:'#c08a3a',asleep:1,nod:.1,tilt:.3,shoe:'#dba987',hands:[[-.2,.6,.24],[.16,.58,.3]]});b.at(.2,0,.62,-.12,()=>{b.at(0,.0,.0,0,()=>b.lathe(0,-.02,.33,[[.38,0],[.36,.06],[.27,.34],[.18,.56],[.0,.6]],'#b3263f','matte',18));b.sphere(0,1.38,-.08,.06,'#c08a3a','matte',8)});
  // shoes off
  for(const s of[0,1])b.at(.72+s*.16,s?.0:.25,s?1.2:.8,.6+s*1.4,()=>{ell(b,0,.045,.05,.035,.022,.07,'#d9b24a','paint',8);b.box(0,.05,-.045,.05,.025,.08,'#d9b24a','paint').cyl(0,-.0,-.075,.008,.014,.07,'#d9b24a','paint',6)},1,s?0:0,s?1.4:0);
  // mirror ball
  b.at(1.05,.45,.4,0,()=>{const R=.27;b.sphere(0,R,0,R-.012,'#7d8790','metal',16);for(let j=1;j<10;j++){const p=j/10*PI,n=Math.round(Math.sin(p)*20);for(let i=0;i<n;i++){const a=i/n*PI*2;b.at(Math.sin(a)*Math.sin(p)*R,R+Math.cos(p)*R,Math.cos(a)*Math.sin(p)*R,a,()=>b.box(0,-.032,0,.066,.064,.01,['#e9f1f5','#aebcc6','#f6e3b0','#c7b3d8'][(i*7+j*3)%4],(i+j)%5?'paint':'glow'),1,p-PI/2)}}b.cyl(0,2*R-.01,0,.03,.03,.05,'#3b4043','metal',8)});
  b.tube([[-1.3,2.3,.05],[-.65,2.08,.09],[0,2.28,.06],[.65,2.08,.09],[1.3,2.3,.05]],.01,'#c9a23a','gold',5,true);['#d8433b','#e8b53a','#3f8f6b','#3f78b5','#8a4d9c','#e8b53a','#d8433b'].forEach((c,i)=>{const x=-1.14+i*.38;b.at(x,2.1+Math.abs(Math.sin((x/.65)*PI/2+PI/2))*.12,.1,0,()=>b.slab([[-.12,0],[.12,0],[0,-.26]],0,.008,c))});
  b.text('POLYBALL',0,1.8,.04,{size:.22,color:'#c9a23a',bg:'#23242b',font:'Georgia,serif'});b.cyl(-.98,.45,.5,.04,.045,.2,'#2c5a37','glass',12).cyl(-.98,.65,.5,.016,.03,.1,'#2c5a37','glass',10).cyl(-.98,.73,.5,.02,.02,.05,'#c9a23a','gold',10);glass(b,-.82,.45,.6);glass(b,-1.12,.45,.62);
  for(let i=0;i<26;i++)b.at(-1.3+(i*.618%1)*2.7,.012,1.25+(i*.37%1)*.55,i,()=>b.box(0,0,0,.035,.006,.025,['#d8433b','#e8b53a','#3f8f6b','#3f78b5'][i%4]));return b}},

{id:'hochschulen-rechberg',title:'Slightly over-trimmed',caption:'Behind the house zum Rechberg climbs a terraced baroque garden you cannot see from the street. Out front, someone is practising.',hint:'Hirschengraben: snip, snip, and a snail that isn’t one.',x:747.9,z:-15.75,ry:-1.03,build(kit){const b=make(kit),r=kit.rng('buchs'),G=['#3f6b34','#487a3b','#35602f'];
  const tuft=(x,y,z,R,n)=>{b.sphere(x,y,z,R*.94,G[2],'matte',12);for(let i=0;i<n;i++){const u=r()*2-1,a=r()*6.283,q=Math.sqrt(1-u*u);b.sphere(x+q*Math.cos(a)*R*.92,y+u*R*.92,z+q*Math.sin(a)*R*.92,R*.2,G[i%3],'matte',5)}};
  const pot=(x,z)=>{b.box(x,-.2,z,.56,.66,.56,'#b98a5c','wood');for(const s of[-1,1])for(const t of[-1,1])b.box(x+s*.27,-.2,z+t*.27,.07,.72,.07,'#e9e4d6','paint').sphere(x+s*.27,.54,z+t*.27,.045,'#e9e4d6','paint',8);b.box(x,.42,z,.5,.05,.5,'#4a3524')};
  pot(-1.3,.55);b.cyl(-1.3,.46,.55,.03,.03,.25,'#5a4630','wood',7);tuft(-1.3,.92,.55,.3,38);tuft(-1.3,1.38,.55,.2,24);tuft(-1.3,1.7,.55,.12,14);
  // the snail
  pot(.15,.55);b.cyl(.15,.46,.55,.05,.05,.12,'#5a4630','wood',7);b.at(.15,.5,.55,0,()=>{for(let i=0;i<11;i++)tuft(-.42+i*.085,.13+(i>8?(i-8)*.13:0),0,.12,6);for(let i=0;i<20;i++){const a=i*.55-1.2,R=.36-i*.0165;tuft(-.1+Math.cos(a)*R,.55+Math.sin(a)*R,.0+i*.004,.115-i*.002,5)}for(const s of[-1,1])b.tube([[.42,.4,s*.05],[.5,.7,s*.1]],.014,G[0],'matte',5).sphere(.5,.71,s*.1,.03,G[1],'matte',6)});
  // gardener on a stool, shears wide
  b.box(1.2,-.2,.5,.5,.5,.36,'#8d683f','wood');b.at(0,.3,0,0,()=>person(b,1.2,0,.5,-1.0,{coat:'#4c6b7a',legs:'#5b4a35',apron:'#35563a',hat:'felt',hatCol:'#d9bf7d',hair:'#a9a295',hands:[[-.16,1.22,.42],[.2,1.2,.36]]}));b.at(.86,1.56,.7,-1.0,()=>{for(const s of[-1,1]){b.tube([[s*.1,0,-.05],[0,.02,.16]],.013,'#7a4a28','wood',6);b.at(0,.02,.16,-s*.3,()=>b.box(0,0,.17,.03,.01,.34,'#c9ced1','metal'))}});
  for(let i=0;i<30;i++)b.sphere(-.5+r()*1.7,.012,.95+r()*.5,.02+r()*.014,G[i%3],'matte',4);b.at(-.55,0,1.1,.5,()=>{b.box(0,.14,0,.42,.22,.32,'#b08a52','wood').torus(0,.36,0,.17,.014,'#8d683f','wood',14,PI);tuft(0,.36,0,.13,14)});
  // one real snail, flattered
  b.at(-.75,.0,1.55,.6,()=>{b.tube([[-.07,.012,0],[.03,.014,0],[.08,.03,0]],.014,'#b79a72','matte',6,true).torus(-.02,.05,0,.026,.014,'#8a5a34','paint',10).sphere(-.02,.05,0,.022,'#a97743','paint',7).tube([[.08,.03,.005],[.1,.065,.015]],.003,'#b79a72','matte',4).tube([[.08,.03,-.005],[.1,.065,-.015]],.003,'#b79a72','matte',4)},1.7);return b}},

{id:'hochschulen-karriereleiter',title:'The academic ladder',caption:'Zurich builds little stairs so that its cats can come and go. This one goes to full professor, with a long rest at the doctorate.',hint:'Freiestrasse: look for the narrowest career in town.',x:1095.1,z:-63.75,ry:2.07,build(kit){const b=make(kit),W='#8d683f';
  const R=[[-1.3,.0],[1.0,1.05],[-1.0,2.0],[.55,2.75]],L=['MATURA','BSc','MSc','DR.','PD','PROF.'];let k=0;for(let s=0;s<3;s++){const[a,c]=R[s],[d,e]=R[s+1],n=9,z=.3,g=Math.atan2(e-c,d-a);b.tube([[a,c+.02,z-.13],[d,e+.02,z-.13]],.016,W,'wood',5).tube([[a,c+.02,z+.13],[d,e+.02,z+.13]],.016,W,'wood',5);for(let i=1;i<n;i++){const q=i/n;b.box(a+(d-a)*q,c+(e-c)*q+.02,z,.1,.022,.3,'#a9814f','wood')}
   b.box(d,e,z,.42,.035,.38,'#a9814f','wood').box(d,e-.14,.12,.04,.14,.24,W,'wood');for(const q of s<2?[.45,.98]:[.5,.98]){const x=a+(d-a)*q,y=c+(e-c)*q;b.text(L[k++],x,y-.13,z+.17,{size:.105,color:'#f8f3e2',bg:['#6b7f8a','#4f7f6b','#3f6b9c','#a3262a','#7c4f8a','#b08423'][k-1],weight:700})}}
  // window with the professor
  b.at(.95,0,0,0,()=>{b.box(0,2.72,.03,.95,1.12,.06,'#e9e4d6','paint').box(0,2.8,.05,.8,.96,.04,'#4a3a2c').box(0,2.8,.1,.03,.96,.03,'#e9e4d6','paint').box(0,2.66,.14,1.05,.06,.28,'#bdb7a9','stone').box(0,3.68,.075,.5,.03,.03,'#ffd79a','light')});
  cat(b,.72,2.785,.3,.1,'#8b8d92');b.at(.72,2.785,.3,.1,()=>{cap(b,0,.4,.05,.2,.75);for(const s of[-1,1])b.torus(s*.028,.372,.118,.02,.004,'#c9a23a','gold',10)});
  cat(b,-1.0,2.035,.3,.45,'#c98241',{lie:1});cat(b,.98,1.085,.32,-.35,'#2f2d2f',{});
  b.at(-1.2,0,.75,.7,()=>{cat(b,0,0,0,0,'#d8b27a');b.at(.0,.0,-.12,0,()=>b.box(0,.16,-.03,.14,.16,.08,'#c0392b').box(0,.2,-.075,.09,.07,.02,'#8f2a20'))},.75);b.cyl(-.75,0,.6,.09,.075,.04,'#3f78b5','paint',14).cyl(-.75,.035,.6,.075,.075,.008,'#f4f1ea','paint',12);
  b.text('Bitte nicht drängeln',.95,.3,.06,{size:.1,color:'#3a2418',bg:'#f3e7bd'});return b}},

{id:'hochschulen-fuchs',title:'Evening classes',caption:'Foxes are the city’s most regular night students. This one is behind on Roman law, but strong on leftovers.',hint:'By the Züri-Säcke near the corner of Freiestrasse and Zürichbergstrasse.',x:1120.55,z:-61.1,ry:.42,build(kit){const b=make(kit),O='#c9622a',W='#f2e8d8',D='#2b211d';
  const sack=(x,y,z,s,ry)=>b.at(x,y,z,ry,()=>{b.lathe(0,0,0,[[.14,0],[.24,.06],[.27,.24],[.22,.42],[.07,.52],[.05,.55],[.1,.63]],'#eef0ee','paint',12);b.text('Züri-Sack',0,.26,.275,{size:.075,color:'#1f5fa8'})},s);
  for(const x of[-1.1,-.42]){b.box(x,.0,.4,.58,.98,.6,x<-1?'#4b5358':'#3f6b45','paint');b.at(x,.98,.4,0,()=>b.box(0,0,.01,.62,.06,.66,x<-1?'#3c4347':'#35593a','paint'),1,x<-1?0:-.0);b.box(x,.86,.71,.4,.05,.04,'#2b2f31','paint');for(const s of[-1,1])b.at(x+s*.26,.09,.16,PI/2,()=>b.torus(0,0,0,.07,.025,'#1d1f21','matte',12))}
  b.text('KEHRICHT',-1.1,.6,.706,{size:.07,color:'#fff'});b.text('ALTES\nWISSEN',-.42,.58,.706,{size:.07,color:'#fff'});sack(.28,0,.35,1,.1);sack(.8,0,.28,.92,-.3);sack(-.42,1.04,.4,.7,.3);
  // fox sitting at a desk of books
  b.at(.62,0,1.0,-.25,()=>{ell(b,0,.22,-.08,.15,.22,.2,O);ell(b,0,.38,.05,.115,.22,.115,O);ell(b,0,.38,.12,.075,.17,.06,W);for(const s of[-1,1]){b.cyl(s*.06,0,.13,.026,.034,.3,D,'matte',7);ell(b,s*.06,.02,.16,.035,.022,.05,D,'matte',6);ell(b,s*.13,.1,-.03,.06,.1,.13,O)}
   b.tube([[0,.08,-.24],[.2,.07,-.28],[.37,.1,-.1],[.38,.12,.1]],.075,O,'matte',8,true);ell(b,.38,.125,.15,.07,.07,.1,W);
   b.at(0,.68,.09,0,()=>{ell(b,0,0,0,.115,.095,.105,O);ell(b,0,-.03,.1,.055,.045,.1,O);for(const s of[-1,1]){ell(b,s*.065,-.035,.065,.055,.045,.06,W);b.at(s*.075,.06,-.01,0,()=>b.cone(0,0,0,.045,.13,O,'matte',6).cone(0,.05,0,.027,.085,D,'matte',6),1,0,-s*.18);b.sphere(s*.045,.02,.092,.014,'#1a1512','paint',6);b.torus(s*.05,.02,.106,.036,.005,'#c9a23a','gold',12)}ell(b,0,-.045,.12,.04,.025,.085,W);b.sphere(0,-.02,.2,.02,'#17110f','paint',7);b.box(0,.025,.11,.03,.006,.006,'#c9a23a','gold')},1,.22)});
  b.at(.5,0,1.42,-.25,()=>{for(const s of[-1,1])b.at(s*.15,.03,0,0,()=>b.box(0,0,0,.3,.035,.4,'#f6f0dd'),1,.0,s*.1);b.box(0,0,0,.64,.018,.44,'#7b2d28');for(const s of[-1,1])for(let i=0;i<7;i++)b.at(s*.15,.069,-.15+i*.048,0,()=>b.box(0,0,0,.22-(i%3)*.03,.002,.012,'#5f594e'),1,0,s*.1)});
  books(b,1.2,0,1.2,3,{k:1});b.cyl(1.2,.225,1.2,.045,.05,.02,'#c49a3c','gold',10).cyl(1.2,.245,1.2,.022,.022,.1,'#f4efdf','matte',8).cone(1.2,.35,1.2,.013,.05,'#ffd070','light',6);ell(b,-.1,.03,1.25,.12,.02,.09,'#d9a441','matte',9);b.at(-.1,.045,1.25,.4,()=>b.slab([[-.08,-.06],[.09,-.05],[0,.09]],0,.015,'#e8c55b'),1,-PI/2);for(const[x,z]of[[-.12,1.2],[-.07,1.26]])b.cyl(x,.06,z,.02,.02,.006,'#a3262a','matte',7);return b}},

{id:'hochschulen-fondue',title:'Study group, course one: cheese',caption:'Whoever loses the bread from the fork does the washing-up, or in this group, tomorrow’s presentation.',hint:'Plattenstrasse: follow the smell of Gruyère and panic.',x:1163,z:-113.42,ry:2.23,build(kit){const b=make(kit);
  table(b,0,.95,1.15,.7,.7);for(let i=0;i<8;i++)for(let j=0;j<5;j++)if((i+j)%2)b.box(-.5+i*.143,.7,.67+j*.14,.143,.004,.14,'#c0392b');b.box(0,.697,.95,1.17,.005,.72,'#f4f1ea');
  books(b,0,.705,.95,2,{cols:['#a3262a','#2d4a5e']});b.at(0,.86,.95,0,()=>{b.cyl(0,0,0,.1,.12,.03,'#2b2c2e','metal',14).cyl(0,.03,0,.03,.03,.04,'#ffb04a','light',10);for(let i=0;i<3;i++)b.cyl(Math.sin(i*2.1)*.1,.03,Math.cos(i*2.1)*.1,.008,.008,.08,'#2b2c2e','metal',5);b.lathe(0,.11,0,[[.1,0],[.155,.03],[.165,.11],[.15,.125]],'#c0532b','paint',20).cyl(0,.205,0,.148,.148,.012,'#f2d783','paint',20).box(.23,.17,0,.16,.03,.035,'#c0532b','paint');for(let i=0;i<5;i++)b.sphere(Math.cos(i*1.9)*.08,.217,Math.sin(i*2.3)*.08,.012,'#f8e6a6','paint',6)});
  const fork=(x,y,z,X,Z)=>b.tube([[x,y,z],[X,1.09,Z]],.006,'#b9bdc0','metal',5).sphere(X*1.0,1.085,Z,.022,'#c9954e','matte',6);
  const seat=(x,z)=>crate(b,x,0,z,.42,.46,.36);seat(-.92,.85);person(b,-.92,0,.88,1.35,{sit:1,coat:'#2f7f8c',hair:'#2a1c14',skin:'#a8704a',scarf:'#e2a72e',hands:[[-.18,.86,.36],[.14,.9,.42]]});fork(-.5,.95,1.02,-.05,.98);
  seat(0,.3);person(b,0,0,.3,0,{sit:1,coat:'#b8542f',hair:'#7a3d1c',hat:'wool',hatCol:'#3f6b9c',hands:[[-.24,.86,.38],[.2,1.02,.36]]});fork(.2,1.08,.68,.03,.9);
  seat(.94,.85);person(b,.94,0,.88,-1.35,{sit:1,coat:'#5a4b7a',hair:'#d9b25a',asleep:1,nod:.35,hands:[[-.2,.82,.36],[.2,.78,.38]]});
  b.at(.38,.71,1.12,.3,()=>b.lathe(0,0,0,[[.12,0],[.15,.06]],'#a9814f','wood',14));for(let i=0;i<9;i++)b.at(.38+Math.cos(i*2.4)*.07,.74+(i>5?.035:0),1.12+Math.sin(i*2.4)*.07,i,()=>b.box(0,0,0,.05,.04,.045,i%2?'#e9cf9a':'#c9954e'));glass(b,-.4,.705,1.18);glass(b,-.22,.705,.72);glass(b,.42,.705,.76);
  b.at(-.38,.708,.8,.4,()=>b.box(0,0,0,.2,.012,.14,'#f6f0dd'));board(b,1.75,.4,-.35,.7,.95,'PRÜFUNG\n08:15\n\njetzt: 02:40',{size:.1});b.cyl(-.55,.0,.5,.045,.045,.22,'#2c5a37','glass',10).cyl(-.55,.22,.5,.015,.03,.1,'#2c5a37','glass',8);
  b.tube([[-1.3,2.15,.08],[0,1.95,.12],[1.4,2.15,.08]],.006,'#2b2c2e','matte',4,true);for(let i=0;i<9;i++)b.sphere(-1.2+i*.31,2.09-Math.sin((i+.5)/9*PI)*.13,.11,.032,['#ffd890','#ff9d7a','#a7e0c0'][i%3],'glow',7);return b}},

{id:'hochschulen-beweis',title:'Nearly proved',caption:'The proof ran out of blackboard at noon and has been going down the wall ever since. The audience is one pigeon and very patient.',hint:'Zürichbergstrasse, chalk dust and muttering.',x:1034.55,z:8.6,ry:-2.64,build(kit){const b=make(kit),X={font:'"Comic Sans MS",cursive',weight:400,color:'#eef2e6'};
  b.box(-.3,.75,.04,2.5,1.45,.05,'#24473c').box(-.3,.7,.1,2.6,.05,.14,'#8d683f','wood').box(-.3,2.2,.05,2.6,.05,.07,'#8d683f','wood');for(const s of[-1,1])b.box(-.3+s*1.27,.72,.05,.05,1.5,.07,'#8d683f','wood');
  b.text('Satz:  Es git immer no eis Kafi.',-.45,2.04,.08,{...X,size:.115,color:'#f2d36b'});b.text('n = 1:  klar.\nn → n+1:  eh klar.\n⇒  Σ Kafi → ∞',-.95,1.67,.08,{...X,size:.115});b.text('aber:\nMaschine\ndefekt?!',.6,1.62,.08,{...X,size:.11,color:'#f0a8a0'});b.text('∴ fast bewiesen  (s. Wand)',-.45,1.13,.08,{...X,size:.115});
  b.text('…und somit',1.95,1.5,.03,{...X,size:.12,bg:'#3a4a46'});b.text('q. e. d.  (?)',2.12,.95,.03,{...X,size:.12,bg:'#3a4a46'});b.text('q. e. d.  !',2.05,.42,.03,{...X,size:.12,bg:'#3a4a46'});
  // arrows drawn round the little coffee cup
  person(b,.95,0,.62,2.6,{coat:'#8a6b4a',legs:'#3b3f48',hair:'#d8d4ca',beard:'#d8d4ca',scarf:'#a3262a',hands:[[-.42,1.55,.36],[.3,1.0,.2]]});b.at(.95,0,.62,2.6,()=>{b.cyl(-.42,1.56,.4,.01,.01,.09,'#fff','matte',6);for(const s of[-1,1])b.torus(s*.042,1.67,.118,.03,.005,'#2b2c2e','metal',10);cup(b,.3,1.05,.24)});
  // the audience in rows
  for(let i=0;i<3;i++)b.at(-1.35+i*.62,0,1.25,PI,()=>{b.box(0,.42,0,.36,.035,.34,'#c9954e','wood').box(0,.62,-.17,.36,.22,.025,'#c9954e','wood');for(const s of[-1,1])b.tube([[s*.15,.0,.16],[s*.15,.42,.1],[s*.15,.42,-.14],[s*.15,.82,-.19]],.012,'#3b4043','metal',5).tube([[s*.15,0,-.17],[s*.15,.42,-.1]],.012,'#3b4043','metal',5)});
  pigeon(b,-.73,.455,1.25,PI-.3);b.at(-1.35,.455,1.25,PI,()=>{b.box(0,0,.02,.3,.02,.2,'#c0392b').box(0,.02,.02,.27,.008,.18,'#f6f0dd')});cup(b,-.11,.455,1.25);for(let i=0;i<5;i++)cup(b,-1.1+i*.16,.75,.12);b.box(.5,.75,.12,.15,.05,.06,'#6a5a4a');
  for(let i=0;i<8;i++)b.at(.3+(i*.618%1)*1.5,.0,.85+(i*.37%1)*.5,i*1.3,()=>b.geo(new kit.THREE.IcosahedronGeometry(.05,0),'#f3eedd','matte',new kit.THREE.Matrix4().makeTranslation(0,.04,0)));return b}},

{id:'hochschulen-skelett',title:'Late for biology',caption:'The Alte Kantonsschule has stood on this rise since 1842. One member of the biology cupboard is still waiting for the bell.',hint:'On Rämistrasse, below the old school: a very thin pupil.',x:962.2,z:107.27,ry:1.02,build(kit){const b=make(kit),B='#efe7d2',D='#241f1b';bench(b,-.1,.42,1.7);
  b.at(-.35,0,.45,.12,()=>{const bone=(p,r=.02)=>{b.tube(p,r,B,'matte',6);for(const q of[p[0],p[p.length-1]])b.sphere(...q,r*1.55,B,'matte',7)};
   for(let i=0;i<11;i++)b.sphere(0,.52+i*.052,-.05+Math.sin(i*.3)*.015,.026,B,'matte',6);ell(b,-.075,.54,-.02,.08,.065,.05,B);ell(b,.075,.54,-.02,.08,.065,.05,B);
   for(let i=0;i<6;i++){const y=.8+i*.052,w=.15-Math.abs(i-2)*.012;for(const s of[-1,1])b.tube([[0,y+.02,-.05],[s*w,y,-.02],[s*w*.9,y-.03,.07],[s*.02,y-.035,.1]],.0105,B,'matte',5,true)}b.box(0,.8,.095,.035,.25,.015,B);
   for(const s of[-1,1]){bone([[0,1.09,.05],[s*.18,1.11,-.01]],.012);bone([[s*.09,.53,0],[s*.1,.52,.42]],.024);bone([[s*.1,.5,.43],[s*.11,.07,.45]],.02);ell(b,s*.11,.03,.52,.04,.025,.1,B,'matte',7);bone([[s*.19,1.08,0],[s*.24,.82,-.02]],.017)}
   bone([[-.24,.82,-.02],[-.12,.63,.24]],.013);bone([[.24,.82,-.02],[.13,.66,.27]],.013);for(let i=0;i<4;i++){b.tube([[-.12+i*.012,.63,.24],[-.08+i*.014,.6,.33]],.007,B,'matte',4);b.tube([[.13-i*.012,.66,.27],[.09-i*.014,.63,.35]],.007,B,'matte',4)}
   b.at(0,1.1,-.03,.25,()=>{b.cyl(0,-.01,0,.02,.02,.1,B,'matte',6);ell(b,0,.23,-.01,.105,.105,.12,B,'matte',14);ell(b,0,.15,.05,.07,.065,.07,B,'matte',10);b.box(0,.075,.06,.1,.03,.09,B);for(const s of[-1,1])ell(b,s*.042,.2,.095,.03,.032,.022,D,'matte',8);b.slab([[-.016,0],[.016,0],[0,.035]],.115,.01,D);b.box(0,.108,.112,.075,.006,.012,D);for(let i=0;i<5;i++)b.box(-.028+i*.014,.106,.114,.002,.028,.01,D);
    // school cap
    b.cyl(0,.29,-.01,.108,.112,.05,'#2f5d9c','matte',16).box(0,.29,.125,.15,.012,.09,'#1d2330','paint').cyl(0,.335,-.01,.13,.115,.02,'#2f5d9c','matte',16).cyl(0,.305,-.01,.1135,.1135,.015,'#e2a72e','matte',16);pigeon(b,0,.35,-.02,.9)});
   b.box(0,.6,.36,.3,.02,.2,'#40573a').box(0,.62,.36,.28,.012,.18,'#f6f0dd');b.at(0,1.06,.06,0,()=>{b.torus(0,0,0,.09,.026,'#c0392b','matte',12)},1,PI/2);b.box(.05,.78,.115,.06,.28,.02,'#c0392b')});
  // satchel, cowhide as it should be, and a well-meant apple
  b.at(.36,.47,.42,-.15,()=>{b.box(0,0,0,.36,.28,.15,'#8a5a34').box(0,.1,.078,.37,.19,.015,'#f0e7d6');for(const[x,y,q]of[[-.1,.2,.05],[.06,.24,.04],[.11,.15,.045],[-.03,.14,.03]])ell(b,x,y,.087,q,q*.7,.006,'#6b3f24','matte',8);for(const s of[-1,1])b.box(s*.11,.06,.09,.03,.1,.012,'#4a2f1c').box(s*.11,.08,.098,.035,.03,.008,'#c9ced1','metal');b.torus(0,.29,0,.05,.01,'#4a2f1c','matte',10)});
  b.sphere(.64,.515,.42,.045,'#b5322b','paint',10).cyl(.64,.555,.42,.004,.004,.03,'#4a3524','matte',4);
  // clock and timetable
  b.box(1.15,-.3,.3,.09,2.35,.09,'#3b4043','metal');b.at(1.15,1.95,.36,0,()=>b.clock(0,.12,.0,.24,{face:'#f4f1ea',mark:'#1d2330',hand:'#1d2330'}));b.box(1.15,1.0,.36,.5,.62,.03,'#f4f1ea','paint');b.text('BIOLOGIE\n\nMo  8.10\nSkelett\nmitbringen',1.15,1.31,.385,{size:.07,color:'#23407a'});b.text('ALTE KANTONSSCHULE',-.1,2.05,.05,{size:.12,color:'#f4f1e6',bg:'#5a5347',font:'Georgia,serif'});return b}}
];

const S=(x,z,name,kind,color,text,o={})=>({x,z,name,kind,color,text:text||'#fff',...o});
const shops=[
S(1193.2,-62.6,'Chriesi & Kern','Quartierladen','#7a1f2e','#fff3dc',{awning:'#a83242'}),
S(1181.5,-69,'Bäckerei Morgestund','Bäckerei','#6b4226','#ffe9bf',{awning:'#d9a441'}),
S(1171,-64,'Espresso Epsilon','Café','#23262b','#f2d36b'),
S(1150,-55,'Copy Kaspar','Copyshop','#d8433b','#fff'),
S(1181.9,-39.9,'Velo Pythagoras','Velowerkstatt','#1f5f56','#fff'),
S(1143.1,-37.8,'Lineal & Zirkel','Papeterie','#2d4a7a','#fff'),
S(1179.5,-91.6,'Zum müden Doktoranden','Beiz','#3c5a34','#f6e9c6',{blade:true}),
S(1170.6,-105.3,'Reagenzglas Bar','Bar','#4a2f63','#e8d7ff',{blade:true}),
S(1163.8,-117,'Pizzeria Pi Greco','Pizzeria','#1f6b3f','#fff',{awning:'#c0392b'}),
S(1101.7,-53.9,'Coiffeur Lockenkopf','Coiffeur','#8a3a5c','#fff'),
S(1088.6,-77.7,'Buchhandlung Eselsohr','Buchhandlung','#33463a','#f4e6b8'),
S(1122.7,-18,'Gipfeli-Institut','Bäckerei-Café','#c98a2b','#2a1a0c',{awning:'#f1e2bd'}),
S(1108,-25.4,'Apotheke zum Äskulap','Apotheke','#1c6e4a','#fff'),
S(1072.4,-23.6,'Rechenschieber','Antiquitäten','#5a4a34','#f3e2bb'),
S(1073,-8.5,'Teehaus Yunnan','Teehaus','#7c2f22','#ffe2a6'),
S(907.6,289.3,'Brasserie Applaus','Brasserie','#7a1c22','#ffe2a6',{awning:'#8f2a30'}),
S(930.5,296.6,'Hottinger Käsekuppel','Käseladen','#e0b23c','#3a2410'),
S(1023.1,325,'Fadenspiel','Schneiderei','#31506b','#fff'),
S(1042.2,330.8,'Trattoria Tre Esami','Trattoria','#2f6b45','#fff',{awning:'#e9e1cc'}),
S(1064,341.6,'Sirup & Söhne','Getränke','#b8542f','#fff'),
S(927.7,278.9,'Optik Weitblick','Optiker','#1d3557','#fff'),
S(996.3,316.8,'Blumen Löwenmäuli','Blumen','#3f7a48','#fff6d8',{awning:'#6fa35a'}),
S(1018.9,311.2,'Schallplatten Rille 33','Plattenladen','#222','#f0a23c'),
S(870.3,318.3,'Café Pausenklingel','Café','#58331f','#ffe3b0',{awning:'#7a4a2c'}),
S(873.9,331.3,'Theaterschminke Puder','Maskenbedarf','#a13a55','#fff'),
S(891.1,353.1,'Galerie Weisse Wand','Galerie','#ece8df','#22262a'),
S(882.7,340.8,'Rahmenwerk','Einrahmungen','#6a4a2a','#fff'),
S(896.2,285.6,'Klavierhaus Moll','Klaviere','#1f2023','#e6c987'),
S(919,292.9,'Pfauenrad Drogerie','Drogerie','#2c7a86','#fff'),
S(923.4,231.8,'Kunst & Kleister','Künstlerbedarf','#d9542b','#fff'),
S(939.1,282.5,'Museumsbeiz Farbtupf','Restaurant','#274b63','#f8dc9a',{awning:'#3b6c8a'}),
S(957.8,276.4,'Wolfbach Weine','Weinhandlung','#5c1f34','#f3dcc0')
];
const lines=[
'Sorry, isch da no frei? Ich mues nur schnäll min Laptop lade.',
'Vorlesig am achti? Das isch doch kei Ziit, das isch e Drohig.',
'S Polybähnli isch grad abgfahre. Chum, mir laufed.',
'Häsch du d Zämefassig? Nei? Ich ha gmeint, du heigsch sie!',
'Mensa oder Mensa? Also guet, Mensa.',
'Das ist nicht falsch, das ist nur noch nicht bewiesen.',
'Ich schreibe nur noch die Einleitung. Seit März.',
'Von der Polyterrasse sieht man heute bis in die Alpen. Von der Bibliothek leider nicht.',
'Zwei Hochschulen Tür an Tür, und der Kaffee ist immer in der anderen besser.',
'Excuse me, is this the ETH or the University? Oh. Then I am in the wrong exam.',
'I came for one semester. That was eleven years ago.',
'Mind the tram on Rämistrasse, it has never failed an exam.'];
export default{id:'q-hochschulen',name:'Hochschulen',x:900,z:55,finds,shops,lines};
