// Seefeld: twelve small scenes between Kreuzstrasse and Tiefenbrunnen, the shop signs of Seefeldstrasse, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=10)=>{const T=b.kitT,q=Math.max(rx,ry,rz);s=Math.min(s,q<.04?5:q<.09?7:9);return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
// Round things get only as many facets as their size deserves, so that a whole scene stays near 4,000 triangles.
const make=kit=>{const b=new kit.Builder(),T=b.kitT=kit.THREE,cap=(r,n)=>Math.min(n,r<.03?5:r<.09?7:r<.2?10:16),{sphere,cyl,lathe,tube}=b;
  b.sphere=(x,y,z,r,c,m,n=14)=>sphere.call(b,x,y,z,r,c,m,Math.min(n,r<.03?5:r<.09?6:9));
  b.cyl=(x,y,z,r0,r1,h,c,m,n=16,o)=>cyl.call(b,x,y,z,r0,r1,h,c,m,cap(Math.max(r0,r1),n),o);
  b.lathe=(x,y,z,p,c,m,n=20)=>lathe.call(b,x,y,z,p,c,m,cap(Math.max(...p.map(q=>q[0])),n));
  b.tube=(p,r,c,m,n=6,s)=>tube.call(b,p,r,c,m,Math.min(n,r<.012?3:r<.03?4:6),s);
  b.torus=(x,y,z,r,t,c,m,n=24,a=PI*2)=>b.geo(new T.TorusGeometry(r,t,t<.012?3:5,Math.min(n,r<.06?9:r<.15?12:20),a),c,m,new T.Matrix4().makeTranslation(x,y,z));return b};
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
/** an open window you can look into, hung in front of the wall */
function bay(b,w,h,d,y,frame,inside,fn){b.box(0,-1,d/2,w,y+1,d,frame,'wood').box(0,y,.06,w,h,.05,inside);for(const s of[-1,1])b.box(s*(w/2-.03),y,d/2+.02,.06,h,d-.04,frame,'wood');b.box(0,y+h,d/2,w+.16,.1,d+.12,frame,'wood').box(0,y+h-.05,d/2,w*.6,.03,.1,'#ffd79a','light');b.box(0,y,d-.02,w,.05,.05,frame,'wood').box(0,y+h-.3,d-.02,w,.04,.04,frame,'wood');b.at(0,y,0,0,fn)}
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.055,color:'#f4f1e6',bg:'#23407a',weight:600,...o});

/** a dog facing +z; standing or sitting */
function dog(b,x,y,z,ry,col,o={}){const e=o.ear||col;b.at(x,y,z,ry,()=>{const sit=o.sit;
  if(sit){ell(b,0,.2,-.12,.13,.17,.17,col);b.at(0,.36,.0,0,()=>ell(b,0,0,0,.105,.23,.12,o.coat||col),1,.3);for(const s of[-1,1]){limb(b,[[s*.07,.36,.08],[s*.07,.18,.13],[s*.07,.03,.13]],.032,col);ell(b,s*.07,.025,.16,.036,.025,.055,col,'matte',7);ell(b,s*.12,.1,-.02,.06,.1,.13,col,'matte',8)}b.tube([[0,.1,-.26],[.08,.05,-.36],[.16,.05,-.36]],.025,col,'matte',6)}
  else{ell(b,0,.42,-.02,.12,.13,.3,o.coat||col);for(const s of[-1,1])for(const k of[-.2,.2]){limb(b,[[s*.075,.38,k],[s*.08,.2,k-.02],[s*.08,.03,k]],.032,col);ell(b,s*.08,.025,k+.03,.036,.025,.055,col,'matte',7)}b.tube([[0,.48,-.28],[0,.6,-.38],[0,.68,-.36]],.022,col,'matte',6)}
  const h=sit?.66:.66,f=sit?.12:.3;b.tube([[0,h-.18,f-.1],[0,h,f]],.065,col,'matte',8);ell(b,0,h+.03,f+.02,.088,.085,.1,col);ell(b,0,h,f+.13,.048,.042,.085,o.snout||col);b.sphere(0,h+.02,f+.21,.021,'#17120f','paint',7);
  for(const s of[-1,1]){b.sphere(s*.04,h+.05,f+.1,.013,'#140f0c','paint',6);ell(b,s*.095,h-.01,f+.0,.026,.09,.05,e,'matte',7)}
  if(o.curl)for(const p of[[0,h+.12,f],[.06,h+.1,f-.03],[-.06,h+.1,f-.03],[0,h+.1,f-.07]])b.sphere(...p,.055,col,'matte',8);
  b.at(0,h-.09,f-.04,0,()=>b.torus(0,0,0,.072,.013,o.collar||'#b8322c','paint',14),1,PI/2-.3)})}
/** a mute swan on foot, facing +z */
function swan(b,x,y,z,ry,fn){const W='#f7f5ee';b.at(x,y,z,ry,()=>{for(const s of[-1,1]){b.cyl(s*.09,.02,.02,.018,.018,.26,'#2b2b2b','matte',6);b.box(s*.09,0,.07,.12,.02,.17,'#2b2b2b')}
  ell(b,0,.42,-.03,.22,.2,.4,W,'matte',14);b.at(0,.5,-.42,0,()=>b.cone(0,0,0,.12,.26,W,'matte',8),1,-1.1);for(const s of[-1,1])b.at(s*.17,.47,-.08,s*.08,()=>{ell(b,0,0,0,.075,.15,.36,'#fffdf7');for(let i=0;i<4;i++)ell(b,s*.03,-.03+i*.035,-.22-i*.025,.03,.035,.17,'#ebe8de','matte',7)});
  b.tube([[0,.46,.27],[0,.62,.42],[0,.84,.4],[0,1.02,.31],[0,1.15,.36],[0,1.17,.42]],.052,W,'matte',9,true);ell(b,0,1.17,.44,.062,.058,.09,W);b.at(0,1.155,.5,0,()=>b.cone(0,0,0,.036,.17,'#e0762a','paint',8),1,PI/2+.15);b.sphere(0,1.195,.51,.024,'#1a1a1a','paint',7);for(const s of[-1,1])b.sphere(s*.05,1.185,.475,.012,'#111','paint',6);fn&&fn()})}
const cup=(b,x,y,z,s=1,col='#f6f2e8')=>b.at(x,y,z,.5,()=>{b.cyl(0,0,0,.075,.085,.012,col,'paint',14).lathe(0,.012,0,[[.0,0],[.03,.003],[.048,.03],[.05,.058]],col,'paint',14).cyl(0,.06,0,.046,.046,.008,'#c99a63','matte',12).torus(.062,.045,0,.018,.006,col,'paint',8)},s);
const pot=(b,x,z,col='#b05f3a',h=.4)=>{b.cyl(x,-.1,z,.13,.17,h*.6+.1,col,'matte',12);for(let i=0;i<9;i++)b.at(x,h*.5,z,i*.7,()=>ell(b,0,.13+.05*(i%3),.08,.05,.13,.09,i%2?'#4e7d42':'#6a9a50','leaf',7))};
const roundTable=(b,x,z,h=.74)=>b.cyl(x,-.03,z,.2,.18,.05,'#3a3f42','metal',14).cyl(x,0,z,.025,.025,h-.02,'#3a3f42','metal',8).cyl(x,h-.025,z,.32,.32,.03,'#e9e6de','stone',22);
const chair=(b,x,z,ry,col='#a5392f')=>b.at(x,0,z,ry,()=>{for(const i of[-1,1])for(const j of[-1,1])b.box(i*.17,-.1,j*.17,.03,.54,.03,'#8a6a42','wood');b.box(0,.43,0,.42,.035,.42,col,'wood');for(const s of[-1,1])b.box(s*.17,.46,-.19,.03,.44,.03,'#8a6a42','wood');for(let i=0;i<3;i++)b.box(0,.56+i*.12,-.19,.34,.06,.018,col,'wood')});
const board=(b,s,x,z,ry=0,o={})=>b.at(x,-.05,z,ry,()=>{for(const k of[-1,1])b.at(0,0,k*.2,0,()=>b.box(0,0,0,.6,.98,.03,'#7a5233','wood').box(0,.08,k*.018,.52,.82,.01,'#26302c'),1,-k*.2);b.at(0,0,.2,0,()=>b.text(s,0,.52,.05,{size:.047,color:'#f3efe2',font:'Georgia,serif',weight:500,...o}),1,-.2)});

const finds=[
{id:'seefeld-vermessung',title:'Please move the tram',caption:'Seefeldstrasse was laid out in the late 1830s, straight as a ruler. The surveyor is happy with it. He would only like the number 4 out of his picture.',hint:'A brass telescope on three legs looks down Seefeldstrasse.',x:1256.8,z:1611,ry:-1.03,build(kit){const b=make(kit);
  b.at(-.15,0,1.25,0,()=>{for(let i=0;i<3;i++){const a=i*2.094+.5;b.tube([[Math.sin(a)*.42,-.05,Math.cos(a)*.42],[Math.sin(a)*.05,1.2,Math.cos(a)*.05]],.022,'#a77b4b','wood',7);b.cone(Math.sin(a)*.42,-.06,Math.cos(a)*.42,.02,.03,'#3a3f42','metal',6)}b.cyl(0,1.18,0,.1,.1,.03,'#c59a45','gold',16).cyl(0,1.21,0,.03,.03,.08,'#c59a45','gold',10);for(const s of[-1,1])b.box(0,1.27,s*.05,.05,.13,.014,'#c59a45','gold');
   b.at(0,1.38,0,PI/2,()=>{b.cyl(0,-.2,0,.026,.026,.26,'#c59a45','gold',14).cyl(0,.05,0,.036,.036,.2,'#2b2b2b','metal',14).cyl(0,.25,0,.043,.043,.03,'#c59a45','gold',14).cyl(0,-.23,0,.02,.03,.03,'#2b2b2b','metal',10)},1,PI/2);b.at(0,1.33,.07,0,()=>b.torus(0,0,0,.06,.007,'#c59a45','gold',20))});
  person(b,-.78,0,1.25,PI/2,{coat:'#4a4038',legs:'#6c6252',hat:'felt',hatCol:'#231f1c',beard:'#6a4a30',nod:.22,hands:[[-.1,1.36,.42],[.2,1.02,.2]]});b.cyl(-.78,1.7,1.25,.122,.13,.29,'#231f1c','matte',16);
  person(b,1.45,0,1.2,-PI/2,{coat:'#7c5b3a',legs:'#4a4a48',hat:'felt',hatCol:'#8b7a55',hands:[[-.1,1.2,.26],[.1,1.45,.26]]});for(let i=0;i<10;i++)b.box(1.16,i*.21,1.2,.05,.21,.03,i%2?'#f3efe2':'#c2322b','wood');
  b.at(.55,0,.42,.2,()=>{b.box(0,-.05,0,.8,.4,.42,'#7a5233','wood');b.box(0,.35,0,.86,.03,.48,'#8d683f','wood');b.at(.02,.385,0,-.1,()=>{b.box(0,0,0,.62,.006,.4,'#efe6cc');b.box(0,.007,0,.03,.004,.38,'#b8322c');b.box(-.2,.007,0,.1,.004,.38,'#7fb0cc');for(let i=0;i<8;i++)b.box(-.1+(i%2)*.22,.007,-.15+Math.floor(i/2)*.1,.07,.004,.05,'#a58b62')});b.cyl(.32,.39,.12,.03,.03,.04,'#c59a45','gold',12)});
  dog(b,.35,0,1.75,-1.2,'#8a5f38',{sit:1,ear:'#4a3222'});b.text('SEEFELDSTRASSE\n1836–1839',.55,.13,.68,{size:.075,color:'#efe6cc',bg:'#4a3222',font:'Georgia,serif'});return b}},

{id:'seefeld-riesbach',title:'Counter closed since 1893',caption:'Riesbach was a municipality of its own until 1893, when Zurich swallowed it and eleven neighbours. One clerk has not been informed.',hint:'A desk stands on the pavement of Feldeggstrasse, waiting for one last stamp.',x:1087.3,z:1420.3,ry:-2.82,build(kit){const b=make(kit);
  b.box(0,-.1,.95,1.7,.86,.6,'#6b4a30','wood').box(0,.76,.95,1.86,.05,.74,'#7d5636','wood');for(const s of[-1,1])b.box(s*.45,.08,1.26,.62,.56,.02,'#7d5636','wood');
  person(b,0,.16,.45,0,{sit:1,coat:'#2a2d33',beard:'#c9c4b8',bald:1,hands:[[-.32,.68,.42],[.28,.86,.42]],nod:.15});b.box(0,0,.42,.5,.6,.36,'#4a3222','wood');b.box(0,.6,.23,.5,.75,.05,'#4a3222','wood');for(const s of[-1,1])b.at(s*.04,1.42,.56,0,()=>b.torus(0,0,0,.027,.004,'#c59a45','gold',12));
  b.at(.28,.88,.9,0,()=>b.cyl(0,-.06,0,.045,.045,.04,'#2b2b2b','matte',12).cyl(0,-.02,0,.014,.014,.09,'#8a5a32','wood',8).sphere(0,.09,0,.026,'#8a5a32','wood',8));
  const r=kit.rng('riesbach');for(const[x,n]of[[-.68,22],[.68,14],[-.42,7]])for(let i=0;i<n;i++)b.at(x,.812+i*.018,.86,(r()-.5)*.3,()=>b.box(0,0,0,.21,.014,.29,i%4===3?'#8ba0a8':i%3?'#eee5cd':'#e0d4b4'));
  b.box(.1,.811,1.08,.3,.006,.2,'#f4ecd6').cyl(-.13,.81,1.1,.03,.035,.05,'#1d2430','glass',10).tube([[-.13,.85,1.1],[-.07,1.08,1.06]],.005,'#f3efe2','matte',4);b.at(-.075,1.06,1.06,0,()=>ell(b,0,.06,0,.022,.09,.006,'#f3efe2'),1,0,-.3);
  b.cyl(.42,.81,1.12,.05,.045,.012,'#c59a45','gold',14).dome(.42,.822,1.12,.045,'#d9b155','gold',14).sphere(.42,.87,1.12,.009,'#2b2b2b','metal',6);
  b.text('GEMEINDE RIESBACH',0,.43,1.29,{size:.12,color:'#f1d9a0',bg:'#3a2719',font:'Georgia,serif'});b.text('Bitte warten',0,.24,1.29,{size:.06,color:'#3a2719',bg:'#efe6cc',font:'Georgia,serif'});
  cat(b,.68,1.07,.88,.4,'#5d5a57',{lie:1});b.box(1.45,.36,.7,.42,.05,1,'#7d5636','wood');for(const s of[-1,1])b.box(1.45,-.1,.7+s*.42,.36,.46,.05,'#6b4a30','wood');person(b,1.45,-.06,.7,-.5,{sit:1,coat:'#58708a',hat:'wool',hatCol:'#d8a02c',asleep:1,nod:.4,tilt:.12});b.text('Nr. 1894',1.42,.76,1.09,{size:.055,color:'#b8322c',bg:'#fff'});return b}},

{id:'seefeld-kunming',title:'Thanks for the water',caption:'The Chinese Garden down at the lake is a present from Kunming, for Zurich’s help with its drinking water and drains. Plumbers rarely get a pavilion.',hint:'On Höschgasse a plumber is taking his tea under a very small roof.',x:1192,z:1733.5,ry:.47,build(kit){const b=make(kit),R='#a8322a',G='#3f7d5a';
  b.at(-.35,0,.85,0,()=>{b.box(0,-.15,0,1.9,.27,1.3,'#bdb6a6','stone');for(const i of[-1,1])for(const j of[-1,1])b.cyl(i*.78,.12,j*.48,.05,.05,1.95,R,'paint',10);for(const j of[-1,1])b.box(0,1.95,j*.48,1.66,.12,.06,R,'paint').box(0,1.8,j*.48,1.5,.05,.04,'#d9b155','gold');for(const i of[-1,1])b.box(i*.78,1.95,0,.06,.12,1,R,'paint');
   // a roof with lifted corners
   const N=8,E=[];for(let k=0;k<4;k++)for(let i=0;i<N;i++){const t=i/N*2-1,c=[[t,1],[1,-t],[-t,-1],[-1,t]][k],u=Math.pow(Math.abs(t),3);E.push([c[0]*1.08*(1+u*.06),2.06+u*.2,c[1]*.78*(1+u*.06)])}
   for(let i=0;i<E.length;i++){const p=E[i],q=E[(i+1)%E.length],m=(a,s,y)=>[a[0]*s,y,a[2]*s],p1=m(p,.5,2.36),q1=m(q,.5,2.36),t=[0,2.78,0];b.face([p,q,q1,p1],G,'tile').face([p1,q1,t],G,'tile').face([q,p,p1,q1],'#7a2a22').tube([p,q],.022,'#d9b155','gold',5)}b.sphere(0,2.82,0,.075,'#d9b155','gold',10).cone(0,2.87,0,.03,.14,'#d9b155','gold',8);
   for(const s of[-1,1]){b.sphere(s*.72,1.6,.62,.1,'#d23a2c','glow',10).cyl(s*.72,1.69,.62,.04,.04,.025,'#d9b155','gold',8).cyl(s*.72,1.48,.62,.04,.04,.025,'#d9b155','gold',8).cyl(s*.72,1.33,.62,.008,.016,.15,'#d9b155','matte',5).tube([[s*.72,1.7,.62],[s*.76,1.95,.5]],.005,'#333','matte',4)}
   b.box(-.4,.12,-.1,.42,.42,.4,'#7a5233','wood');person(b,-.4,.05,-.1,.45,{sit:1,coat:'#2f5f93',legs:'#2f5f93',hat:'wool',hatCol:'#d8722c',hands:[[-.18,.72,.36],[.2,.98,.34]],nod:.1});cup(b,-.1,1.0,.12,.9,'#7fb09a');
   b.cyl(.35,.12,.1,.25,.25,.42,'#6b3a28','wood',16).cyl(.35,.54,.1,.29,.29,.03,'#8a4a32','wood',18);b.lathe(.35,.57,.1,[[0,0],[.07,.005],[.1,.06],[.08,.12],[.03,.14],[0,.16]],'#e9efe9','paint',14).tube([[.44,.62,.1],[.5,.66,.1],[.53,.72,.1]],.013,'#e9efe9','paint',6).at(.35,.67,.1,0,()=>b.torus(0,0,0,.09,.009,'#6b4a30','wood',12,PI));cup(b,.22,.57,.26,.8,'#7fb09a')});
  // the pipe, with its tap
  b.tube([[.95,-.1,.5],[.95,.75,.5],[1.4,.75,.5],[1.4,.62,.5]],.055,'#8f999d','metal',12);for(const p of[[.95,.75,.5],[1.4,.75,.5]])b.sphere(...p,.07,'#7d878b','metal',10);b.cyl(.95,.32,.5,.085,.085,.07,'#7d878b','metal',12).cyl(1.18,.8,.5,.015,.015,.08,'#7d878b','metal',6).at(1.18,.9,.5,0,()=>b.torus(0,0,0,.07,.012,'#c2322b','paint',14),1,PI/2);b.cyl(1.4,.28,.5,.012,.016,.33,'#a8d3e0','glass',7);
  b.cyl(1.4,-.08,.5,.24,.3,.36,'#3f6f94','paint',18).cyl(1.4,.27,.5,.275,.275,.015,'#8fc4d0','glass',18);for(const[a,c]of[[.5,'#e2622a'],[2.6,'#f1ece0'],[4.4,'#e2622a']])b.at(1.4+Math.sin(a)*.16,.29,.5+Math.cos(a)*.16,a+PI/2,()=>{ell(b,0,0,0,.025,.018,.06,c,'paint',7);b.at(0,0,-.05,0,()=>b.cone(0,0,0,.025,.05,c,'paint',5),1,-PI/2)});
  b.text('昆明 – ZÜRICH',-.35,1.86,1.37,{size:.13,color:'#f1d9a0',bg:'#7a1f1a',font:'serif'});b.at(1.0,.02,1.15,.4,()=>{b.box(0,0,0,.42,.2,.2,'#c2322b','metal').tube([[-.15,.2,0],[-.15,.28,0],[.15,.28,0],[.15,.2,0]],.012,'#2b2b2b','metal',5)});return b}},

{id:'seefeld-gfroerni',title:'Any year now',caption:'In the winter of 1963 the whole lake froze and Zurich walked across it: the Seegfrörni. He has kept his skates sharp ever since.',hint:'Near the lake end of Klausstrasse, somebody is dressed for a very cold day.',x:959.1,z:1549,ry:.16,build(kit){const b=make(kit);
  for(let i=0;i<3;i++)b.box(-.2,.43,.42+i*.13,1.7,.04,.11,'#8d683f','wood').box(-.2,.62+i*.13,.32,1.7,.1,.035,'#8d683f','wood');for(const s of[-1,1])b.box(-.2+s*.72,-.1,.55,.05,.54,.42,'#3a4348','metal').box(-.2+s*.72,.4,.3,.05,.6,.04,'#3a4348','metal');
  person(b,-.55,-.04,.56,.15,{sit:1,coat:'#7a3340',legs:'#3a4152',scarf:'#e6c25a',hat:'wool',hatCol:'#2f5d7c',beard:'#e8e4da',shoe:'#5a3a22',hands:[[-.22,.62,.36],[.26,.84,.38]]});for(const s of[-1,1])b.box(-.55+s*.11+.07,-.005,1.08,.012,.045,.34,'#d3d9dc','metal');
  // the thermometer he is watching
  b.at(-.27,.86,.95,.1,()=>b.box(0,-.05,0,.09,.34,.015,'#f3efe2','wood').cyl(0,-.02,.012,.006,.006,.27,'#d8dcdd','glass',5).cyl(0,-.02,.014,.008,.008,.2,'#c2322b','paint',5).sphere(0,-.02,.014,.014,'#c2322b','paint',7));
  // a Davos sledge with his supplies
  b.at(1.15,.0,.95,-.35,()=>{for(const s of[-1,1]){b.tube([[s*.17,.03,-.5],[s*.17,.03,.4],[s*.17,.12,.56],[s*.17,.25,.58]],.018,'#c89a5c','wood',6);for(const k of[-.32,0,.3])b.box(s*.17,.03,k,.03,.22,.03,'#c89a5c','wood')}for(let i=0;i<5;i++)b.box(-.14+i*.07,.25,-.02,.045,.018,.96,'#d8ad6c','wood');b.tube([[-.17,.25,.58],[.17,.25,.58]],.016,'#c89a5c','wood',6);b.tube([[-.17,.25,.58],[-.1,.05,.82],[.15,.02,.8],[.17,.25,.58]],.008,'#b8322c','matte',4);
   b.at(0,.27,-.15,.2,()=>{b.box(0,0,0,.36,.07,.4,'#b8322c','matte');for(const s of[-1,1])b.box(s*.1,.0,0,.03,.072,.41,'#f3efe2')});b.cyl(.04,.34,-.12,.05,.05,.24,'#3f6f5a','paint',12).cyl(.04,.58,-.12,.04,.04,.06,'#d3d9dc','metal',12);cat(b,-.02,.27,.22,.2,'#e6e0d2',{lie:1})});
  b.at(-1.4,0,.4,.15,()=>{b.box(0,-.1,0,.05,1.75,.05,'#7a5233','wood');b.box(0,1.12,.035,.86,.46,.025,'#f3efe2','wood').text('SEEGFRÖRNI\nletztmals 1963\nnächstes Mal: ?',0,1.35,.055,{size:.066,color:'#23407a'})});
  b.at(-1.4,.5,.47,0,()=>{for(const s of[-1,1])b.at(s*.09,-s*.05,0,s*.2,()=>{b.lathe(0,.08,0,[[.05,0],[.055,.14],[.06,.16]],'#f3efe2','matte',9);ell(b,.05,.07,0,.12,.045,.045,'#f3efe2','matte',8);b.box(.03,-.02,0,.3,.035,.01,'#d3d9dc','metal')});b.tube([[-.09,.2,0],[0,.62,-.03],[.09,.14,0]],.006,'#b8322c','matte',4)});return b}},

{id:'seefeld-heureka',title:'It works. Nobody asks what for',caption:'Tinguely built his Heureka for the 1964 Expo in Lausanne; it has been rattling at Zürichhorn since 1967. The neighbours’ daughter has had an idea.',hint:'Clanking, pans and bicycle wheels on Höschgasse.',x:1339.3,z:1680.1,ry:-2.74,build(kit){const b=make(kit),K='#2e2c2b',r=kit.rng('tinguely');
  const wheel=(x,y,z,R,n,col=K,t=.022)=>{b.torus(x,y,z,R,t,col,'metal',28);for(let i=0;i<n;i++)b.at(x,y,z,0,()=>b.box(0,0,0,.012,R,.012,'#9aa3a6','metal'),1,0,i/n*PI*2);b.at(x,y,z-.05,0,()=>b.cyl(0,0,0,.035,.035,.1,K,'metal',10),1,PI/2)};
  b.at(.35,0,.95,0,()=>{for(const s of[-1,1]){b.tube([[s*.75,-.05,-.3],[s*.35,1.5,0],[s*.75,-.05,.3]],.028,K,'metal',7)}b.tube([[-.7,.12,.24],[.7,.12,.24]],.025,K,'metal',7).tube([[-.35,1.5,0],[.35,1.5,0],[.8,2.05,0]],.028,K,'metal',7).tube([[-.35,1.5,0],[-.72,1.95,0]],.028,K,'metal',7);
   wheel(-.32,.72,.32,.42,16);wheel(.42,.95,.34,.28,12,'#8a4a32');wheel(.8,2.05,.06,.24,10);wheel(-.72,1.95,.06,.18,8,'#8a4a32');wheel(.12,1.5,.12,.15,6,'#b8963e',.03);
   for(const[p,q]of[[[-.32,1.15,.36],[.42,1.25,.36]],[[-.32,.29,.36],[.42,.66,.36]],[[.42,1.24,.34],[.8,2.29,.1]],[[.66,.9,.34],[1.03,2,.1]]])b.tube([p,q],.007,'#1a1a1a','matte',4);
   b.at(1.15,1.75,.06,0,()=>{b.lathe(0,0,0,[[0,0],[.15,.01],[.17,.09]],'#b9bdc0','metal',16);b.box(.27,.06,0,.24,.02,.04,K,'metal')},1,0,-.7);b.at(-1,1.62,.1,0,()=>{b.lathe(0,0,0,[[0,0],[.1,.01],[.12,.16]],'#c2322b','paint',14)},1,0,2.6);b.tube([[-.72,1.95,.06],[-1,1.75,.1]],.01,K,'metal',5);
   b.at(0,1.75,.05,.3,()=>{b.cyl(0,-.2,0,.012,.012,.22,K,'metal',6);b.lathe(0,0,0,[[.02,.0],[.05,.06],[.16,.12]],'#d9b155','gold',14)},1,.6);b.tube([[-.05,1.5,.1],[-.2,1.2,.2],[-.1,1,.3]],.014,K,'metal',5);b.sphere(-.1,.96,.3,.055,'#c2322b','paint',10);b.box(.05,.17,.05,.36,.26,.24,'#59645e','metal');for(let i=0;i<4;i++)b.box(-.07+i*.08,.22,.175,.03,.16,.012,'#2b2f2d','metal');});
  // the engineer, aged nine
  b.at(-1.05,0,1.15,0,()=>person(b,0,0,0,PI/2-.35,{coat:'#e0b030',legs:'#3f5f8a',hair:'#8a4a22',hands:[[-.14,1.3,.44],[.24,1.6,.2]],shoe:'#c2322b'}),.72);b.at(-.72,.94,1.0,.6,()=>b.box(0,-.02,0,.03,.03,.22,'#b9bdc0','metal').box(0,-.025,.12,.08,.035,.05,'#b9bdc0','metal'));
  b.at(-1.4,.0,.45,.3,()=>{b.box(0,-.04,0,.46,.24,.3,'#3f6f94','metal');for(let i=0;i<6;i++)b.tube([[-.17+i*.07,.18,0],[-.2+i*.08,.36+r()*.12,.02]],.014,i%2?'#b9bdc0':'#a5482f','metal',5)});cat(b,1.5,0,1.35,-1.1,'#2b2927',{white:'#f3efe2'});b.box(.4,.2,1.4,.66,.17,.02,'#e6c25a','wood');b.box(.4,-.05,1.38,.04,.3,.02,'#7a5233','wood');b.text('HEUREKA-LI',.4,.285,1.425,{size:.085,color:'#2b2b2b',bg:'#e6c25a'});return b}},

{id:'seefeld-muehle',title:'First the beer, then the bread',caption:'Mühle Tiefenbrunnen began as a brewery and became a flour mill in 1913. The two foremen still cannot agree on lunch. Today a mill museum lives there.',hint:'Barrels on one side, sacks on the other, at the Tiefenbrunnen end of Seefeldstrasse.',x:1640.2,z:2211.4,ry:2.16,build(kit){const b=make(kit);
  const keg=(x,y,z,s=1)=>b.at(x,y,z,0,()=>{b.lathe(0,0,0,[[0,0],[.2,0],[.25,.15],[.27,.3],[.25,.45],[.2,.6],[0,.6]],'#8d5f35','wood',18);for(const[h,q]of[[.06,.228],[.17,.26],[.41,.262],[.52,.23]])b.cyl(0,h,0,q,q,.035,'#4a4f52','metal',18)},s);
  keg(-1.45,-.04,.5);keg(-.92,-.04,.45);b.at(-1.2,.83,.17,0,()=>keg(0,0,0),1,PI/2);b.cyl(-1.2,.8,.83,.018,.018,.1,'#c59a45','gold',8);
  const sack=(x,y,z,ry,c='#e8dfc9')=>b.at(x,y,z,ry,()=>{b.lathe(0,-.04,0,[[0,0],[.2,.01],[.24,.12],[.23,.42],[.15,.56],[.05,.6],[.1,.7]],c,'matte',12);b.torus&&b.at(0,.56,0,0,()=>b.torus(0,0,0,.055,.014,'#a8793f','matte',10),1,PI/2);b.text('MEHL',0,.27,.235,{size:.1,color:'#7a3a28',font:'Georgia,serif'})});
  sack(.95,0,.42,.1);sack(1.45,0,.5,-.2,'#dfd4ba');b.at(1.22,.62,.42,0,()=>{b.at(-.3,.0,0,0,()=>b.lathe(0,0,0,[[0,0],[.19,.02],[.22,.15],[.21,.45],[.1,.6],[.05,.64]],'#ece4d0','matte',12),1,0,-PI/2)});
  person(b,-.55,0,1.15,.85,{coat:'#7a5a3a',apron:'#5a3a22',beard:'#a5582a',hair:'#a5582a',hands:[[-.25,1.02,.26],[.2,1.28,.36]]});b.at(-.13,1.24,1.26,0,()=>b.cyl(0,0,0,.055,.055,.17,'#d99a2c','glass',12).cyl(0,.17,0,.062,.058,.05,'#fbf6e8','matte',12).torus(.075,.09,0,.04,.01,'#cfd8da','paint',10));
  person(b,.55,0,1.15,-.85,{coat:'#f1ede2',legs:'#d8d2c2',apron:'#fffdf6',hair:'#f1ede2',hands:[[-.2,1.28,.36],[.25,1.02,.26]]});b.cyl(.55,1.72,1.15,.12,.13,.09,'#fffdf6','matte',14);b.at(.14,1.33,1.27,.4,()=>{ell(b,0,0,0,.15,.085,.1,'#a8682f','matte',12);for(let i=-1;i<2;i++)b.box(i*.08,.072,0,.015,.012,.1,'#ecd9b0')});
  for(let i=0;i<7;i++)b.cyl(.35+i*.17,-.01,1.0+Math.sin(i*2.3)*.3,.09,.07,.018,'#f6f1e4','matte',8);
  b.at(0,.0,.42,0,()=>{b.at(0,.42,0,0,()=>b.cyl(0,-.1,0,.42,.42,.2,'#a9a399','stone',24).cyl(0,.1,0,.09,.09,.012,'#3a3632','matte',12),1,PI/2-.12);for(let i=0;i<10;i++)b.at(0,.44,.12,0,()=>b.box(0,.12,0,.014,.26,.008,'#7d776d'),1,-.12,i*PI/5)});pigeon(b,.15,0,1.7,2.6);pigeon(b,.95,0,1.6,-1.9,'#a0a6ab');b.text('BRAUEREI',-1.18,2.02,.14,{size:.13,color:'#f1d9a0',bg:'#5a3a22',font:'Georgia,serif'});b.text('MÜHLE',1.2,2.02,.14,{size:.13,color:'#5a3a22',bg:'#efe6cc',font:'Georgia,serif'});b.box(-1.18,1.88,.08,1.05,.28,.1,'#3a2719','wood').box(1.2,1.88,.08,.8,.28,.1,'#cfc2a0','wood');for(const x of[-1.6,-.76,.9,1.5])b.box(x,-.1,.08,.05,1.98,.05,'#4a3222','wood');return b}},

{id:'seefeld-hund',title:'The usual, with oat milk',caption:'He has a table, an account and a view of the number 2. She is allowed to come along and pay.',hint:'A poodle in a good coat holds court on Seefeldstrasse.',x:1017.1,z:1212,ry:-1.02,build(kit){const b=make(kit);
  roundTable(b,0,1.0);chair(b,-.62,1.0,PI/2,'#2f5d50');chair(b,.72,.95,-PI/2,'#2f5d50');dog(b,-.6,.46,1,PI/2,'#f0ebe0',{sit:1,curl:1,coat:'#27406b',collar:'#d9b155'});for(let i=0;i<5;i++)b.sphere(-.66+Math.sin(i*1.3)*.09,1.02+(i%2)*.07,1+Math.cos(i*1.3)*.09,.055,'#f0ebe0','matte',7);
  person(b,.72,-.02,.95,-PI/2,{sit:1,coat:'#c9b18a',legs:'#23262b',hair:'#c9c6c0',scarf:'#b8322c',hands:[[-.24,.8,.32],[.2,.74,.36]]});b.sphere(.76,1.36,.95,.07,'#c9c6c0','matte',9);b.at(.38,.84,.8,-PI/2,()=>b.box(0,-.06,0,.07,.13,.01,'#1d1f22','paint'),1,-.4);
  cup(b,-.15,.75,1.05,1.5);cup(b,.16,.75,1.12,.7);b.at(-.05,.755,.82,.3,()=>{b.cyl(0,0,0,.1,.11,.012,'#f6f2e8','paint',16);b.box(-.02,.014,0,.12,.022,.03,'#c9925a').box(-.08,.014,0,.03,.022,.05,'#c9925a').box(.04,.014,0,.03,.022,.05,'#c9925a')});
  b.lathe(-.62,-.01,1.55,[[.0,0],[.13,0],[.11,.06],[.09,.065],[.08,.03],[0,.02]],'#d9b155','gold',16);b.tube([[-.52,1.0,1.05],[-.2,.5,1.4],[.35,.45,1.35],[.5,.72,1.18]],.007,'#b8322c','matte',4,true);
  b.cyl(-.05,-.05,.42,.03,.03,2.45,'#e9e6de','metal',8);b.cyl(-.05,-.05,.42,.24,.22,.1,'#8a8a86','stone',14);for(let i=0;i<8;i++){const p=a=>[-.05+Math.sin(a)*1.15,2.1,.95+Math.cos(a)*1.0-.35],a=i*PI/4,c=i%2?'#f3efe2':'#2f5d50';b.face([p(a),p(a+PI/4),[-.05,2.48,.6]],c).face([p(a+PI/4),p(a),[-.05,2.46,.6]],c)}
  board(b,'WASSER GRATIS\nBegleitig\nab 5.80',1.45,1.15,-.15);pot(b,-1.35,.5,'#e9e6de',.6);dog(b,-1.35,0,1.3,1.2,'#7a4a2a',{ear:'#4a2a18'});return b}},

{id:'seefeld-waschplan',title:'Tuesday is hers',caption:'In many Zurich houses the laundry room has a timetable. Wars have been avoided by it, and a few started.',hint:'Shirts, socks and a silent stand-off on Florastrasse.',x:1014.7,z:1288.5,ry:.34,build(kit){const b=make(kit);
  for(const s of[-1,1]){b.cyl(s*1.5,-.1,.75,.03,.03,2.05,'#7f898d','metal',8);b.box(s*1.5,1.85,.75,.05,.04,.7,'#7f898d','metal')}for(const k of[-.3,0,.3])b.tube([[-1.5,1.88,.75+k],[0,1.83,.75+k],[1.5,1.88,.75+k]],.005,'#e9e6de','matte',4);
  const shirt=(x,c,s=1)=>b.at(x,1.84,1.05,0,()=>b.slab([[-.2,-.6],[.2,-.6],[.19,-.2],[.32,-.36],[.4,-.28],[.2,-.01],[.07,0],[0,-.05],[-.07,0],[-.2,-.01],[-.4,-.28],[-.32,-.36],[-.19,-.2]],-.01,.02,c,'leaf'),s);
  shirt(-1.08,'#8fb4cf');shirt(-.25,'#f0ece2');for(let i=0;i<6;i++){const c=['#c2322b','#c2322b','#e0b030','#2f5d50','#7a4a8a','#7a4a8a'][i];b.at(.28+i*.15,1.83,1.05,0,()=>b.box(0,-.25,0,.07,.24,.02,c,'leaf').box(.03,-.29,0,.13,.06,.02,c,'leaf').box(0,-.03,.005,.02,.06,.03,'#d8ad6c','wood'))}
  b.box(.3,1.02,.45,1.5,.82,.012,'#e9c8c0','leaf');for(let i=0;i<5;i++)b.box(-.28+i*.29,1.021,.458,.09,.8,.006,'#f6e9e2','leaf');
  person(b,-.62,0,1.45,PI/2-.3,{coat:'#a8485a',legs:'#4a5160',hair:'#d8d4cc',apron:'#e9e6de',hands:[[-.32,1.12,.12],[.2,1.12,.24]]});b.sphere(-.66,1.76,1.45,.065,'#d8d4cc','matte',9);person(b,.75,0,1.45,-PI/2+.3,{coat:'#4f7a5c',legs:'#2f3a50',hair:'#3a2a1c',hands:[[-.22,.98,.32],[.22,.98,.32]]});
  b.at(.4,.86,1.52,-.3,()=>{b.lathe(0,0,0,[[0,0],[.19,0],[.25,.22]],'#3f8fae','paint',16);for(let i=0;i<7;i++)ell(b,Math.sin(i)*.11,.22+.03*(i%3),Math.cos(i*1.7)*.1,.1,.06,.08,['#f0ece2','#c2322b','#8fb4cf','#e0b030'][i%4])});
  b.box(1.28,1.05,.1,.66,.9,.05,'#8d683f','wood').box(1.28,1.09,.13,.58,.82,.01,'#f6f2e6');b.text('WASCHPLAN',1.28,1.8,.145,{size:.075,color:'#b8322c'});b.text('Mo  Meier\nDi  Frau Hug\nMi  Frau Hug\nDo  Frau Hug\nFr  leider nein',1.28,1.45,.145,{size:.07,color:'#2b3440',weight:500});
  b.at(-1.2,0,.5,0,()=>{b.box(0,-.1,0,.62,.93,.55,'#f1f1ee','paint').cyl(0,0,0,.001,.001,.001,'#222');b.at(0,.42,.28,0,()=>{b.torus(0,0,0,.19,.03,'#b9bdc0','metal',22);b.at(0,0,-.01,0,()=>b.cyl(0,0,0,.17,.17,.02,'#5d8290','glass',20),1,PI/2)});b.box(.0,.7,.285,.5,.07,.01,'#d5d8d8').cyl(.2,.7,.29,.01,.01,.01,'#444');cat(b,0,.83,0,.2,'#c98241',{lie:1})});return b}},

{id:'seefeld-schwan',title:'One scoop of perch, please',caption:'He walked up from the quay, crossed at the lights, and is now next. Do not discuss it with him.',hint:'Somebody large and white is standing in the ice cream queue on Färberstrasse.',x:865.4,z:1217.9,ry:.19,build(kit){const b=make(kit);
  b.at(.35,0,.85,0,()=>{b.box(0,.12,0,1.5,.8,.7,'#f0c9c4','paint').box(0,.92,0,1.6,.05,.8,'#f6f2e8','paint');for(const s of[-1,1])b.at(s*.55,.2,.38,0,()=>{b.torus(0,0,0,.2,.024,'#3a3f42','metal',20);for(let i=0;i<6;i++)b.at(0,0,0,0,()=>b.box(0,0,0,.012,.2,.012,'#b9bdc0','metal'),1,0,i*1.047)});
   for(let i=0;i<5;i++)b.box(-.6+i*.3,.4,.352,.15,.5,.012,'#f6f2e8','paint');['#f4e3b0','#8a5a3a','#e58a9a','#a9c98a','#9fc6d8'].forEach((c,i)=>{b.cyl(-.56+i*.28,.95,-.08,.11,.11,.03,'#b9bdc0','metal',12);ell(b,-.56+i*.28,.99,-.08,.1,.07,.1,c)});for(const s of[-1,1])b.cyl(s*.72,.95,-.3,.02,.02,1.2,'#f6f2e8','paint',7);
   for(let i=0;i<6;i++){const x=-.9+i*.3,c=i%2?'#f6f2e8':'#d9707c';b.face([[x,2.0,.55],[x+.3,2.0,.55],[x+.3,2.3,-.4],[x,2.3,-.4]],c).face([[x+.3,1.98,.55],[x,1.98,.55],[x,2.28,-.4],[x+.3,2.28,-.4]],c).box(x+.15,1.86,.55,.3,.15,.012,c)}for(const s of[-1,1])b.cyl(s*.72,.95,.3,.02,.02,1.13,'#f6f2e8','paint',7);
   for(let i=0;i<4;i++)b.at(.62,.97+i*.05,.24,0,()=>b.cone(0,.13,0,.045,-.13,'#d6a25c','matte',8))});
  person(b,.4,.06,.28,-.35,{coat:'#f6f2e8',hair:'#3a2418',apron:'#d9707c',hands:[[-.42,1.24,.5],[.3,1.06,.32]]});b.box(.4,1.77,.28,.23,.07,.23,'#d9707c');b.at(-.16,1.13,.88,0,()=>{b.cone(0,.17,0,.045,-.17,'#d6a25c','matte',9);b.sphere(0,.21,0,.06,'#9fc6d8','matte',10);b.at(.0,.27,0,0,()=>{ell(b,0,.05,0,.02,.07,.03,'#7f9aa5','paint',8);b.box(0,.1,0,.012,.05,.07,'#7f9aa5')})});
  swan(b,-1.05,0,1.25,PI/2-.2);b.at(-1.85,0,1.2,0,()=>person(b,0,0,0,PI/2-.2,{coat:'#d8a02c',legs:'#3f5f8a',hair:'#c99a4a',hands:[[-.2,1.0,.2],[.2,1.0,.2]]}),.68);
  b.text('GELATERIA CIGNO',.35,.65,1.23,{size:.12,color:'#a8323f',bg:'#f6f2e8',font:'Georgia,serif'});b.at(-1.25,0,.3,0,()=>{b.box(0,-.1,0,.04,1.5,.04,'#7a5233','wood').box(0,1.22,.03,.62,.32,.02,'#f6f2e8','wood').text('Bitte hinten\nanstehen',0,1.38,.05,{size:.066,color:'#a8323f'})});for(let i=0;i<4;i++)b.at(-1.0-i*.18,.0,1.75+(i%2)*.1,PI/2,()=>b.box(0,.003,0,.09,.004,.11,'#8fa3a8'));return b}},

{id:'seefeld-badi',title:'Back at one, still dripping',caption:'Lunch in Seefeld: twelve minutes to the lake, twenty in it, and a two o’clock meeting filmed strictly from the chest up.',hint:'On Dufourstrasse a very serious jacket is worn with very cheerful trunks.',x:895.3,z:1255.6,ry:2.07,build(kit){const b=make(kit),sk='#dba987';
  b.box(-.05,.4,.72,1.5,.06,.42,'#8d683f','wood');for(const s of[-1,1])b.box(-.05+s*.6,-.1,.72,.06,.5,.36,'#4a5054','metal');
  person(b,-.2,-.03,.72,0,{sit:1,coat:'#25324a',legs:sk,shoe:sk,hair:'#4a3018',hands:[[-.14,.79,.4],[.14,.79,.4]],nod:.12});for(const s of[-1,1])b.at(-.2+s*.1,.47,.88,0,()=>b.at(0,0,-.16,0,()=>b.cyl(0,0,0,.095,.105,.3,'#e2622a','matte',12),1,PI/2));for(const s of[-1,1])for(let i=0;i<3;i++)b.sphere(-.2+s*(.1+.06*(i%2)),.55,.8+i*.08,.018,'#f6e27a','matte',6);
  b.box(-.2,.86,.905,.1,.3,.012,'#f6f2e8').box(-.2,.8,.914,.045,.34,.012,'#b8322c');b.at(-.2,1.36,.7,0,()=>b.dome(0,.0,0,.118,'#3f8fd0','paint',14,.9));for(const s of[-1,1])b.at(-.2+s*.045,1.35,.835,0,()=>b.torus(0,0,0,.03,.009,'#1d1f22','paint',10));
  b.at(-.2,.68,1.14,PI,()=>{b.box(0,0,0,.36,.018,.24,'#b9bdc0','metal');b.at(0,.018,.12,0,()=>b.box(0,0,0,.36,.24,.012,'#b9bdc0','metal').box(0,.015,-.01,.33,.21,.006,'#8fc4e0','light'),1,.25)});
  for(const[x,z,q]of[[-.35,1.2,.13],[-.05,1.3,.18],[.2,1.1,.09]])b.cyl(x,-.01,z,q,q,.02,'#7f979f','glass',14);
  b.at(.52,.46,.72,.1,()=>{b.box(0,0,0,.36,.1,.3,'#e9c23a');for(let i=0;i<3;i++)b.box(-.1+i*.1,.0,0,.04,.103,.31,'#f6f2e8')});b.at(.52,.565,.72,0,()=>swanFloat(b));
  // bicycle clip and trousers on a hanger
  b.at(-1.35,0,.42,0,()=>{b.cyl(0,-.05,0,.03,.03,1.75,'#8d683f','wood',8).cyl(0,-.05,0,.2,.18,.06,'#8d683f','wood',14);b.tube([[-.22,1.52,.05],[0,1.64,.05],[.22,1.52,.05],[-.22,1.52,.05]],.012,'#c89a5c','wood',5);for(const s of[-1,1])b.box(s*.08,.72,.05,.14,.8,.04,'#25324a','leaf')});for(const s of[-1,1])ell(b,-1.35+s*.09,.05,.82,.05,.055,.14,'#3a2216','paint',9);
  b.at(1.2,.75,.32,.0,()=>{ell(b,0,.25,0,.29,1.05,.05,'#3fa9a5','paint',18);ell(b,0,.25,.02,.21,.92,.045,'#f3efe2','paint',16);b.box(0,-.55,.06,.03,1.6,.014,'#e2622a')},1,-.1);pigeon(b,.75,0,1.35,-2);b.text('Sitzung läuft',-.2,.76,1.285,{size:.045,color:'#fff',bg:'#b8322c'});return b}},

{id:'seefeld-spinning',title:'Kilometre 40, still opposite the cake',caption:'The gym promised a view that motivates. It has kept its word.',hint:'Two windows on Seefeldstrasse, one of them pedalling.',x:1084.8,z:1352.9,ry:2.12,build(kit){const b=make(kit);
  b.at(-.95,0,0,0,()=>bay(b,1.7,2.0,.45,.95,'#2b3136','#d5dadb',()=>{b.at(0,.02,.62,PI/2,()=>{b.box(0,0,0,.36,.05,.9,'#2b3136','metal').tube([[0,.05,-.2],[0,.72,-.24]],.03,'#c2322b','paint',8).tube([[0,.05,.25],[0,.92,.32]],.03,'#c2322b','paint',8).tube([[0,.35,-.2],[0,.35,.28]],.03,'#c2322b','paint',8).tube([[-.2,.95,.34],[.2,.95,.34]],.018,'#1a1a1a','matte',7);ell(b,0,.75,-.24,.09,.04,.14,'#1a1a1a');b.at(0,.33,.3,PI/2,()=>b.torus(0,0,0,.2,.035,'#b9bdc0','metal',20));
     b.lathe(0,.78,-.2,[[0,0],[.15,.02],[.17,.14],[.17,.36],[.19,.5],[.07,.62],[.05,.68]],'#3fa9a5','matte',12);for(const s of[-1,1]){limb(b,[[s*.08,.82,-.18],[s*.1,.68+s*.1,.16],[s*.1,.3+s*.12,.06]],.065,'#2b2f3a');limb(b,[[s*.18,1.26,-.18],[s*.22,1.08,.08],[s*.17,.98,.33]],.045,'#dba987')}
     b.at(0,1.46,-.18,-PI/2+.15,()=>{ell(b,0,.1,.01,.1,.12,.11,'#e09a80','matte',12);ell(b,0,.16,-.02,.105,.085,.108,'#5a3a22');b.cyl(0,.12,0,.108,.108,.035,'#f6f2e8','matte',14);for(const s of[-1,1])b.sphere(s*.04,.105,.105,.013,'#221a16','matte',6);b.box(0,.035,.103,.05,.01,.01,'#6a2a22')})})}));
  b.at(.95,0,0,0,()=>bay(b,1.7,2.0,.75,.95,'#8a3f4a','#f7e6dc',()=>{for(let j=0;j<3;j++)b.box(0,.02+j*.5,.62-j*.14,1.5,.03,.42,'#f6f2e8','paint');const L=['#e58a9a','#8a5a3a','#f1dc8a','#a9c98a','#c9a0c8','#f0ece2'];for(let i=0;i<12;i++){const x=-.63+i*.115;b.at(x,.05,.72,0,()=>{b.cyl(0,0,0,.045,.05,.025,L[i%6],'matte',9).cyl(0,.025,0,.042,.042,.012,'#fff5e6','matte',9).cyl(0,.037,0,.05,.04,.025,L[i%6],'matte',9)})}
     b.at(-.38,.55,.48,0,()=>{b.cyl(0,0,0,.2,.2,.12,'#f6e9d0','matte',20).cyl(0,.12,0,.2,.2,.03,'#7a4a2c','paint',20);b.ring(8,.15,()=>b.sphere(0,.17,0,.03,'#c2322b','paint',7))});b.at(.32,.55,.48,0,()=>{b.cyl(0,0,0,.21,.17,.16,'#f6f2e8','matte',20);b.ring(10,.16,i=>b.box(0,.16,0,.04,.05,.03,'#e9c98a'))});
     b.at(0,1.05,.34,0,()=>{for(let k=0;k<3;k++)b.cyl(0,k*.15,0,.24-k*.07,.24-k*.07,.15,k%2?'#fff8ee':'#f2c0c4','matte',20);b.sphere(0,.49,0,.045,'#c2322b','paint',9)})}));
  b.text('FITWERK 8008',-.95,2.87,.53,{size:.15,color:'#9fe0c0',bg:'#2b3136'});b.text('CONFISERIE HÜPPI',.95,2.87,.83,{size:.13,color:'#f7e6dc',bg:'#8a3f4a',font:'Georgia,serif'});b.text('Hüt: Schwarzwälder',.95,.5,.77,{size:.08,color:'#8a3f4a',bg:'#f7e6dc',font:'Georgia,serif'});dog(b,1.7,0,1.3,PI+.35,'#c99a5a',{sit:1,ear:'#8a5f38'});return b}},

{id:'seefeld-wohnung',title:'Charming, compact, lake view if you jump',caption:'Flat viewing in Seefeld. The snail has brought its own home and is first in line; it still needs three payslips.',hint:'A short queue for a very short house on Mainaustrasse.',x:1063.9,z:1339,ry:-2.66,build(kit){const b=make(kit);
  b.at(-.85,0,.75,0,()=>{b.box(0,-.15,0,1.05,.85,.7,'#e9dcc0','stone').gable(0,.7,0,1.05,.42,.7,'#9a4a32','tile',.08,'#e9dcc0');for(const x of[-.32,.32])b.window(x,.3,.36,.2,.26,{frame:'#fff',shutters:'#3f6f5a',depth:.03});b.box(0,-.02,.36,.24,.46,.03,'#3f6f5a','wood').sphere(.08,.2,.385,.014,'#d9b155','gold',6).box(0,-.02,.42,.34,.04,.12,'#bdb6a6','stone');b.box(.3,.86,-.05,.1,.36,.1,'#a5482f','brick');for(const x of[-.32,.32])for(let i=0;i<4;i++)b.sphere(x-.08+i*.053,.3,.42,.028,i%2?'#d23a4c':'#f0a0b0','leaf',6);b.text('8',.18,.36,.37,{size:.06,color:'#fff',bg:'#23407a'})});
  b.at(-.02,0,.3,0,()=>{b.box(0,-.1,0,.05,1.75,.05,'#e9e6de','wood');b.box(0,1.08,.035,.78,.56,.025,'#fff','paint').text('ZU VERMIETEN\n1/2 Zimmer\nCHF 3’480.–\nexkl. Dach',0,1.36,.055,{size:.066,color:'#b8322c'})});
  // applicant number one
  b.at(-.1,0,1.15,-1.2,()=>{b.tube([[0,.04,-.3],[0,.045,0],[0,.06,.2],[0,.18,.27]],.05,'#c9a878','matte',9,true);ell(b,0,.2,.28,.05,.055,.06,'#c9a878');for(const s of[-1,1]){b.tube([[s*.02,.23,.29],[s*.05,.36,.32]],.01,'#c9a878','matte',5);b.sphere(s*.05,.37,.325,.018,'#2b1d14','paint',7)}for(let i=0;i<16;i++){const a=i*.62,q=.155*(1-i/18);b.at(0,.2,-.08,PI/2,()=>ell(b,Math.cos(a)*q,Math.sin(a)*q,0,.075*(1-i/22),.075*(1-i/22),.085-.002*i+.004*i,i%2?'#8a5530':'#b87a48','matte',9))}b.at(0,.13,.36,0,()=>b.box(0,0,0,.12,.15,.006,'#f6f2e8').text('DOSSIER',0,.11,.006,{size:.02,color:'#333'}),1,-.2)},1.25);
  person(b,.55,0,.95,-PI/2+.15,{coat:'#4a5a78',legs:'#2b2f38',hands:[[-.16,1.1,.3],[.16,1.1,.3]],nod:.25});b.box(.24,1.0,.98,.02,.3,.22,'#d8a02c');person(b,1.12,0,1.05,-PI/2,{coat:'#b85a48',legs:'#4a4238',hair:'#8a4a22',hands:[[-.16,1.1,.3],[.24,.9,.1]],scarf:'#f3efe2'});b.box(.81,1.0,1.05,.02,.3,.22,'#3f8f7a');person(b,1.72,0,.95,-PI/2-.2,{coat:'#5a7a4a',hair:'#22201e',hands:[[-.16,1.1,.3],[.16,1.1,.3]],hat:'wool',hatCol:'#7a4a8a'});b.box(1.42,1,.9,.02,.3,.22,'#c2322b');
  person(b,-1.85,0,1.2,.75,{coat:'#1f2a3a',legs:'#1f2a3a',hair:'#d0a860',hands:[[-.35,1.28,.2],[.25,1.1,.28]]});return b}},
];
function swanFloat(b){b.at(0,.0,0,0,()=>b.torus(0,0,0,.13,.05,'#f39ab0','paint',18),1,PI/2);b.tube([[0,.02,.13],[0,.2,.18],[0,.27,.13],[0,.22,.2]],.028,'#f39ab0','paint',8,true);b.sphere(0,.21,.21,.022,'#1a1a1a','paint',7)}
const shops=[
 {x:799.1,z:896.0,name:"Kafi Zwöierli",kind:'cafe',color:'#5a3b2a',text:'#f7e9cf',awning:'#c9a36a'},
 {x:821.9,z:933.2,name:"Blumen Rosengarten",kind:'flowers',color:'#2f5d43',text:'#f6e6ea',blade:true},
 {x:898.4,z:1022.4,name:"Optik Klarblick",kind:'optician',color:'#1f3a56',text:'#ffffff'},
 {x:918.4,z:1055.4,name:"Trattoria Lago Mio",kind:'restaurant',color:'#7a2a22',text:'#f7ecd2',awning:'#a8443a'},
 {x:901.1,z:1063.6,name:"Buchhandlung Leselampe",kind:'books',color:'#24323f',text:'#f3d58a',blade:true},
 {x:942.3,z:1096.5,name:"Metzgerei Hürlibueb",kind:'butcher',color:'#8e2420',text:'#ffffff',awning:'#c8463e'},
 {x:944.5,z:1119.9,name:"Velo Speiche 8",kind:'bicycles',color:'#d9a21c',text:'#23262b'},
 {x:989.4,z:1173.8,name:"Coiffure Schnittpunkt",kind:'hairdresser',color:'#2b2b2e',text:'#f2c6cf',blade:true},
 {x:984.0,z:1184.3,name:"Apotheke zum Reiher",kind:'pharmacy',color:'#1f6b4c',text:'#ffffff'},
 {x:1006.9,z:1229.4,name:"Bäckerei Morgenstund",kind:'bakery',color:'#a5652c',text:'#fff3da',awning:'#d8a860'},
 {x:1013.8,z:1240.9,name:"Galerie Weissraum",kind:'gallery',color:'#efece4',text:'#23262b',blade:true},
 {x:1021.1,z:1252.8,name:"Papeterie Radiergummi",kind:'stationery',color:'#3d5f8c',text:'#fff2c9'},
 {x:1049.5,z:1266.8,name:"Chäs-Egge",kind:'cheese',color:'#e0b23c',text:'#4a2f16',awning:'#efd27e'},
 {x:1072.7,z:1310.6,name:"Boutique Mirabelle",kind:'fashion',color:'#6d3a5a',text:'#f8e6ee',blade:true},
 {x:1076.8,z:1341.0,name:"Sushi Kleine Welle",kind:'restaurant',color:'#1c2730',text:'#e9796a'},
 {x:1107.4,z:1387.0,name:"Schuhmacher Absatz",kind:'cobbler',color:'#4b3626',text:'#f0dcb4'},
 {x:1264.5,z:1625.2,name:"Weinhandlung Rebhang",kind:'wine',color:'#5b1f33',text:'#f0dcb4',blade:true},
 {x:1329.9,z:1718.8,name:"Hundesalon Pudelwohl",kind:'dog grooming',color:'#7fb0b5',text:'#1e2f36'},
 {x:1435.7,z:1907.7,name:"Yoga im Hinterhof",kind:'yoga',color:'#c9b8a0',text:'#3b3128'},
 {x:1477.0,z:1942.5,name:"Antiquitäten Truhe",kind:'antiques',color:'#2e4038',text:'#e2c27c',blade:true},
 {x:1531.2,z:2023.4,name:"Brocki Schatzchischte",kind:'second-hand',color:'#b5532d',text:'#fff1d6'},
 {x:1535.6,z:2053.3,name:"Reinigung Fleckenlos",kind:'dry cleaner',color:'#2d79a8',text:'#ffffff'},
 {x:1661.8,z:2242.4,name:"Quincaillerie Schrübli",kind:'hardware',color:'#a83a2a',text:'#fff',blade:true},
 {x:884.6,z:1234.3,name:"Atelier Zirkel & Zange",kind:'architects',color:'#2b3034',text:'#e9e4d8'},
 {x:1045.8,z:1524.4,name:"Musikschule Tonleiter",kind:'music school',color:'#7c2f3f',text:'#f6e4b8',blade:true},
 {x:1273.7,z:1936.1,name:"Praxis Dr. Zahn",kind:'dentist',color:'#e6eef0',text:'#23536b'},
 {x:1121.4,z:961.2,name:"Chinderlade Zottel",kind:'toys',color:'#d8662c',text:'#fff6de',awning:'#f0b45a'},
 {x:887.0,z:1108.5,name:"Bar Nachtfalter",kind:'bar',color:'#1d1b2e',text:'#e7b64c',blade:true},
 {x:1296.0,z:1204.6,name:"Pizzeria Quattro Passi",kind:'restaurant',color:'#2f6b41',text:'#fff4e0',awning:'#b83a2e'},
 {x:1071.5,z:1410.7,name:"Schneiderei Fadenlauf",kind:'tailor',color:'#39435c',text:'#f0e2c4',blade:true},
 {x:1380.9,z:1643.4,name:"Quartierlade Riesbach",kind:'grocer',color:'#3f7a3a',text:'#fff7dc',awning:'#7fae58'},
 {x:1223.1,z:1733.4,name:"Glace-Hüsli",kind:'ice cream',color:'#e79aa6',text:'#4a1f2a',awning:'#f6d3d8',blade:true},
 {x:1569.8,z:2040.0,name:"Töpferei Drehschiibe",kind:'pottery',color:'#8b5a3c',text:'#f6ead6'},
 {x:1442.5,z:2035.9,name:"Beiz zum Fröhliche",kind:'restaurant',color:'#33503a',text:'#f3d98f'},
];
export default{id:'q-seefeld',name:'Seefeld',x:1185,z:1552,finds,shops,lines:[
 "Exgüsi, isch dä Platz bim Hund no frei?",
 "Früener hets da no drü Beize gha und kei einzigs Yogastudio.",
 "Gömmer übere Mittag go schwümme? S Wasser hät zweiezwänzg Grad.",
 "Ich wohn im Seefeld. Also, fasch. Tiefebrunne. Guet, Zollikon.",
 "Mit em Zweier bisch i zäh Minute am Paradeplatz. Mit em Velo i sibe.",
 "Entschuldigung, wo geht es hier zum Chinagarten?",
 "Die Wohnung ist wunderschön. Wir teilen sie uns jetzt zu neunt.",
 "Am Zürichhorn rattert wieder die Heureka. Dann ist Sommer.",
 "Meine Grossmutter ist 1963 von hier zu Fuss über den See gegangen.",
 "Six francs for a coffee? Oh, that was just the oat milk.",
 "Is the swan with you?",
 "I came for a weekend in 2009. I still have not seen the inside of the laundry room."
]};
