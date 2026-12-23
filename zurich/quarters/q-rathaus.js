// Rathaus / Niederdorf: twelve small scenes, the shop signs of the old lanes, and what people say there.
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

const finds=[
{id:'rathaus-gemuesebruecke',title:'The leek has right of way',caption:'Officially the Rathausbrücke, but Zurich says Gemüsebrücke: vegetables were sold on this crossing for centuries.',hint:'A striped awning on the wide bridge by the town hall.',x:364,z:144.2,ry:0,build(kit){const b=make(kit),r=kit.rng('leek');
  for(const s of[-1,1]){b.cyl(s*1.25,-.1,-.45,.03,.03,2.6,'#4b5a50','metal',8).cyl(s*1.25,-.1,.5,.03,.03,2.25,'#4b5a50','metal',8)}
  for(let i=0;i<10;i++){const x=-1.35+i*.27,c=i%2?'#f3efe2':'#2f7a4a';b.face([[x,2.12,.85],[x+.27,2.12,.85],[x+.27,2.58,-.6],[x,2.58,-.6]],c).face([[x+.27,2.1,.85],[x,2.1,.85],[x,2.56,-.6],[x+.27,2.56,-.6]],c).box(x+.135,1.95,.86,.27,.18,.015,c)}
  b.box(0,.62,.1,2.5,.05,.95,'#8d683f','wood');for(const s of[-1,1])b.box(s*1.1,-.2,.1,.08,.84,.8,'#6f5030','wood');b.box(0,.16,.56,2.4,.5,.02,'#2f7a4a','wood');
  const veg=[['#c9392c',.05],['#e58a2a',.045],['#e9dfc4',.055],['#6c3a66',.06]];for(let k=0;k<4;k++){const x=-.93+k*.62;crate(b,x,.68,.3,.52,.16,.42);for(let i=0;i<14;i++)b.sphere(x-.18+(i%5)*.09,.8+(i>9?.07:0),.17+Math.floor(i/5)*.12+r()*.02,veg[k][1],veg[k][0],'paint',7)}
  crate(b,-.6,.68,-.15,.9,.2,.34);for(let i=0;i<9;i++){const x=-.95+i*.088;b.at(x,.84,.02,0,()=>{b.cyl(0,0,0,.022,.024,.26,'#f0f0df','matte',7);for(let j=-1;j<2;j++)b.at(0,.25,0,j*.8,()=>b.box(j*.03,0,0,.045,.28,.008,'#3f7f42'),1,-.12,-j*.22)},1,-.45)}
  crate(b,.55,.68,-.15,.9,.2,.34);for(let i=0;i<5;i++){ell(b,.2+i*.175,.9,-.14,.09,.085,.09,i%2?'#7fae5a':'#6b3f69','leaf',9)}
  person(b,.15,0,-.62,0,{coat:'#7a3b34',apron:'#2f6b45',hat:'wool',hatCol:'#d4a02c',hair:'#8d8a84',hands:[[-.25,1.05,.42],[.34,1.32,.34]]});b.at(.49,1.3,-.28,0,()=>{b.cyl(0,0,0,.024,.026,.3,'#f0f0df','matte',7);for(let j=-1;j<2;j++)b.at(0,.28,0,0,()=>b.box(0,0,j*.01,.05,.32,.008,'#3f7f42'),1,0,j*.25)});
  b.text('GMÜES VO DE BRUGG',0,.41,.58,{size:.13,color:'#fff8e4'});b.box(1.62,-.1,.5,.42,.62,.05,'#2b2f2c','wood');b.text('Lauch\n3.20',1.62,.24,.53,{size:.1,color:'#fff'});pigeon(b,-1.75,0,.6,.9);return b}},

{id:'rathaus-froschauer',title:'The sausages that started it',caption:'Printer Christoph Froschauer served sausage in Lent, 9 March 1522, and set off Zurich’s Reformation. The lane has his name, but the meal was at another address.',hint:'Look for the frog in Froschaugasse, and follow the smell of ink.',x:548.6,z:.55,ry:2.21,build(kit){const b=make(kit);
  // hand press
  b.at(-1.05,0,.55,0,()=>{for(const s of[-1,1])b.box(s*.36,-.4,0,.12,2.25,.16,'#5d3d25','wood');b.box(0,1.78,0,.98,.16,.22,'#5d3d25','wood').box(0,1.3,0,.7,.12,.16,'#6d4a2d','wood').cyl(0,1.0,0,.05,.05,.8,'#8b8578','metal',10).box(0,.98,0,.44,.07,.34,'#3a2a1d','wood').box(0,.68,.1,.6,.1,.85,'#6d4a2d','wood').box(0,.78,.12,.44,.05,.6,'#4a4a4c','metal').box(0,.832,.28,.34,.006,.3,'#f3ecd6').box(0,-.4,.1,.3,1.08,.5,'#4d331f','wood');b.tube([[0,1.2,.04],[.3,1.2,.28],[.55,1.22,.34]],.018,'#8b8578','metal',6);b.sphere(.56,1.22,.34,.035,'#3a2a1d','wood',8)});
  for(let i=0;i<4;i++)b.at(-1.7+i*.42,2.12-Math.sin((i+.5)/4*PI)*.06,.13,0,()=>b.box(0,-.4,0,.28,.38,.008,'#f3ecd6').box(0,-.09,.008,.18,.03,.004,'#8c2a22').box(-.06,-.32,.008,.09,.2,.004,'#6b655a').box(.06,-.32,.008,.09,.2,.004,'#6b655a'));b.tube([[-1.95,2.14,.13],[-1,2.07,.13],[0,2.14,.13]],.006,'#8d7a56','matte',4);
  table(b,.75,.6,1.25,.62,.76);b.cyl(.72,.76,.62,.2,.22,.025,'#b9a98a','metal',18);for(let i=0;i<3;i++)sausage(b,.7,.81+(i==2?.035:0),.56+i%2*.09,.1+i*.25,.27,'#8f3d25');for(let i=0;i<6;i++)b.at(.3+i*.05,.765,.75+Math.sin(i*2)*.03,i,()=>b.cyl(0,0,0,.021,.021,.012,'#b8603f','matte',9));
  ell(b,1.1,.82,.48,.13,.07,.1,'#b27a3c');b.cyl(1.2,.76,.74,.045,.035,.13,'#8d8f90','metal',10);b.cyl(.35,.76,.42,.045,.035,.13,'#8d8f90','metal',10);b.at(.95,.768,.8,.5,()=>b.box(0,0,0,.16,.006,.022,'#b9bdc0','metal').box(.12,0,0,.1,.018,.024,'#4a2f1c','wood'));
  // the frog, reading proofs on a stool of books
  b.at(1.72,0,.55,-.35,()=>{['#7b2d28','#2d4a5e','#8a6b32','#40573a'].forEach((c,i)=>b.at(0,i*.1,0,i*.3,()=>b.box(0,i?0:-.2,0,.36,i?.09:.29,.27,c).box(.01,.02,.01,.355,.05,.265,'#efe6cd')));const g='#5f9a3f',y=.39;ell(b,0,y+.12,0,.12,.12,.12,g);ell(b,0,y+.11,.06,.09,.09,.08,'#d5dc9c');ell(b,0,y+.27,.05,.115,.07,.09,g);for(const s of[-1,1]){b.sphere(s*.06,y+.335,.06,.034,g,'paint',8).sphere(s*.063,y+.34,.082,.022,'#efe08a','paint',8).sphere(s*.064,y+.34,.1,.011,'#111','paint',6);ell(b,s*.12,y+.05,.05,.05,.045,.11,g);ell(b,s*.13,y+.012,.15,.045,.012,.05,g);b.tube([[s*.09,y+.17,.06],[s*.12,y+.1,.14],[s*.05,y+.12,.19]],.018,g,'matte',6);b.at(s*.063,y+.34,.112,0,()=>b.torus(0,0,0,.032,.004,'#3a2a1d','metal',12))}b.at(0,y+.13,.2,0,()=>b.box(0,-.02,0,.2,.15,.006,'#f3ecd6'),1,-.4)});
  plaque(b,'9. MÄRZ 1522\nFASTENZEIT',.75,1.75,.06);return b}},

{id:'rathaus-dada',title:'jolifanto bambla ô falli bambla',caption:'Dada was born in this lane: Cabaret Voltaire opened at Spiegelgasse 1 on 5 February 1916. The cardboard costume is still waiting for a sensible word.',hint:'Where Spiegelgasse meets Münstergasse, something has a very tall hat.',x:480.2,z:163.5,ry:-1.17,build(kit){const b=make(kit);
  b.box(0,-.5,.62,2.7,.68,1.05,'#3a2824','wood').box(0,.18,.62,2.76,.03,1.1,'#7a5233','wood');b.box(0,.2,.06,2.6,2.6,.05,'#2a1c22');
  for(const s of[-1,1])for(let i=0;i<4;i++)b.cyl(s*(1.27-i*.1),.2,.16+(i%2)*.06,.06,.05,2.5,i%2?'#8e1f27':'#a92b32','matte',8);b.box(0,2.66,.2,2.75,.2,.26,'#8e1f27');
  const B='#3f6fc4',y=.21;b.at(0,y,.55,0,()=>{for(const s of[-1,1]){b.cyl(s*.12,0,0,.115,.105,.86,B,'paint',14);b.cyl(s*.12,.4,0,.114,.114,.02,'#2d4f92','paint',14)}b.cyl(0,.84,0,.24,.21,.5,B,'paint',16);
   // the winged collar: scarlet inside, gold outside
   for(const s of[-1,1]){b.face([[0,1.34,.14],[s*.62,.78,.3],[s*.72,1.12,.1]].sort(()=>0),'#d8a52e','paint');const q=[[0,1.42,.1],[s*.2,.92,.26],[s*.66,.72,.2],[s*.74,1.18,.02],[s*.3,1.46,-.04]];for(let i=1;i<4;i++){const t=[q[0],q[i],q[i+1]];b.face(s>0?t:[t[0],t[2],t[1]],'#e0ae35','paint').face((s>0?[t[0],t[2],t[1]]:t).map(p=>[p[0],p[1],p[2]-.012]),'#c2322b','paint')}b.at(s*.74,1.0,.16,0,()=>{b.cyl(0,-.28,0,.07,.06,.42,B,'paint',12);for(let i=-2;i<3;i++)b.at(0,-.27,0,0,()=>b.box(i*.028,-.14,0,.02,.15,.02,'#e0ae35','paint'),1,0,i*.12)},1,0,s*.25)}
   ell(b,0,1.56,.0,.1,.13,.1,'#d9c7a4','wood',12);b.cyl(0,1.34,0,.05,.05,.12,'#8b6b41','wood',8);for(let i=0;i<7;i++)b.cyl(0,1.63+i*.085,0,.135-i*.002,.133-i*.002,.085,i%2?'#f2efe6':'#2b57ad','paint',16);b.cyl(0,2.225,0,.12,.12,.012,'#f2efe6','paint',16)});
  for(const s of[-1,1])b.at(s*.92,y,.78,-s*.4,()=>{b.cyl(0,0,0,.012,.012,1.05,'#26282b','metal',6);for(let i=0;i<3;i++)b.at(0,.1,0,i*2.1,()=>b.tube([[0,.05,0],[0,-.09,.2]],.01,'#26282b','metal',5));b.at(0,1.05,0,0,()=>b.box(0,0,0,.42,.3,.015,'#26282b','metal').box(0,.02,.02,.34,.25,.008,'#f5efdc').text(s<0?'gadji beri\nbimba':'blago bung\nblago bung',0,.145,.03,{size:.04,color:'#1d1a18',font:'Georgia,serif'}),1,-.35)});
  for(let i=-3;i<4;i++)b.sphere(i*.36,.25,1.1,.035,'#ffd890','glow',8);b.text('KARAWANE',0,2.76,.35,{size:.13,color:'#f6e3b0',font:'Georgia,serif'});return b}},

{id:'rathaus-gruener-heinrich',title:'Airing the green coat',caption:'Gottfried Keller grew up in this street, at Rindermarkt 9, the Haus zur Sichel, and turned those years into his novel “Der grüne Heinrich”, Green Henry.',hint:'A golden sickle and somebody’s washing on Rindermarkt.',x:579.1,z:58.45,ry:.04,build(kit){const b=make(kit),G='#3f7a48',D='#2f5f39';
  b.tube([[0,2.35,.02],[0,2.35,.75]],.018,'#26282b','metal',6);b.tube([[0,2.0,.03],[0,2.12,.3],[0,2.33,.5]],.012,'#26282b','metal',6,true);b.at(0,2.02,.5,0,()=>{b.tube([[-.18,.0,0],[0,.12,0],[.18,0,0]],.014,'#8b6b41','wood',6);b.tube([[0,.12,0],[0,.3,0],[.03,.33,0]],.007,'#8b8578','metal',5);
   for(const s of[-1,1]){b.slab(s>0?[[.01,-.95],[.31,-1.0],[.24,-.35],[.22,0],[.08,.1],[.03,.02]]:[[-.31,-1.0],[-.01,-.95],[-.03,.02],[-.08,.1],[-.22,0],[-.24,-.35]],.05,.1,s>0?G:'#3b7344');limb(b,[[s*.2,-.02,0],[s*.29,-.32,.01],[s*.27,-.6,.03]],.06,G);b.cyl(s*.27,-.67,.03,.07,.07,.09,D,'matte',9);b.box(s*.17,-.62,.055,.15,.05,.02,D);for(let i=0;i<4;i++)b.sphere(s*.06,-.14-i*.17,.056,.018,'#d9b24a','gold',7);b.at(s*.09,.02,.05,0,()=>b.box(0,-.08,0,.1,.15,.025,D),1,0,s*.4)}});
  // the sickle
  b.at(-1.15,2.75,.55,0,()=>{b.tube([[0,.42,-.52],[0,.42,.05]],.018,'#26282b','metal',6);b.tube([[0,.42,0],[0,.25,0]],.008,'#26282b','metal',5);const o=[];for(let i=0;i<=12;i++){const a=-.5+i/12*3.7;o.push([Math.cos(a)*.27,Math.sin(a)*.27])}for(let i=12;i>=0;i--){const a=-.5+i/12*3.7,k=.27-.075*Math.sin((i/12)*PI)-.005;o.push([Math.cos(a)*k+.01,Math.sin(a)*k])}b.slab(o,.02,.035,'#e3b545','gold');b.at(.24,-.14,0,0,()=>b.cyl(0,-.3,0,.03,.024,.3,'#7a5233','wood',8),1,0,-.35)});
  // satchel, sketchbook, box of paints: he wanted to be a painter first
  b.box(1,-.4,.45,1.0,.82,.4,'#8a857a','stone');b.box(1,.42,.45,1.08,.05,.46,'#a39d90','stone');b.at(.8,.47,.45,.2,()=>b.box(0,0,0,.34,.25,.12,'#7d4e2b').box(0,.1,.065,.35,.16,.012,'#69401f').box(-.1,.06,.075,.03,.12,.01,'#d9b24a','gold').box(.1,.06,.075,.03,.12,.01,'#d9b24a','gold'));
  b.at(1.24,.47,.5,-.25,()=>{b.box(0,0,0,.36,.03,.24,'#4b3021','wood');['#c33a2d','#e2a72e','#3f7a48','#2f5d9c','#f0ead8'].forEach((c,i)=>b.cyl(-.13+i*.065,.03,-.04,.024,.024,.012,c,'paint',9));b.tube([[-.14,.045,.06],[.12,.045,.08]],.007,'#c9a25d','wood',5)});
  b.at(.35,0,.42,.15,()=>b.box(0,.05,0,.62,.46,.02,'#e9e0c8').box(0,.09,.014,.54,.38,.006,'#b9d0d6').slab([[-.27,.09],[.27,.09],[.27,.2],[.05,.32],[-.1,.24],[-.27,.3]],.026,.006,'#5b8a58').slab([[-.02,.12],[.06,.12],[.06,.3],[.02,.38],[-.02,.3]],.034,.006,'#a07a5a'),1,-.2);
  plaque(b,'HAUS ZUR SICHEL: NR. 9',1,1.6,.05);return b}},

{id:'rathaus-balkenprobe',title:'Upside down, bottoms up',caption:'In the old Oepfelchammer tavern on Rindermarkt, guests try to swing themselves over the ceiling beams and drink a glass of wine hanging head down.',hint:'There are boots where the lamp should be, on Rindermarkt.',x:593.1,z:63.15,ry:3.04,build(kit){const b=make(kit),W='#5a3a22';
  bay(b,2.9,2.45,1.25,.35,W,'#8a5c34',()=>{for(let i=0;i<7;i++)b.box(-1.26+i*.42,.02,.1,.4,2.3,.03,i%2?'#96673c':'#8a5c34','wood');
   for(const z of[.4,.86])b.box(0,1.98,z,2.8,.16,.15,'#3f2818','wood');for(let i=0;i<9;i++)b.box(-1.1+i*.27,2.03,.94,.03+(i%3)*.03,.012,.006,'#c49a62');
   // the drinker: knees over the front beam, head down
   b.at(-.15,2.16,.62,0,()=>{const c='#c9473a';for(const s of[-1,1]){limb(b,[[s*.1,-.22,.0],[s*.12,.06,.23],[s*.12,-.2,.44]],.068,'#33415c');ell(b,s*.12,-.27,.47,.05,.11,.05,'#2a211c');}
    b.at(0,-.18,0,0,()=>{b.cyl(0,-.56,0,.17,.165,.6,c,'matte',12);ell(b,0,-.56,0,.17,.07,.12,c);b.cyl(0,-.68,0,.05,.05,.1,'#e08f78','matte',8);ell(b,0,-.8,.02,.1,.125,.11,'#e58d77','matte',12);ell(b,0,-.85,-.02,.105,.1,.112,'#c9a055');b.at(0,-.95,0,0,()=>{for(let i=0;i<5;i++)b.at(-.06+i*.03,.03,0,0,()=>b.cone(0,-.1,0,.02,.1,'#c9a055','matte',5),1,PI*0)});for(const s of[-1,1])b.sphere(s*.04,-.82,.12,.014,'#221a16','matte',6);ell(b,0,-.785,.135,.018,.024,.024,'#e07a66','matte',6);limb(b,[[.18,-.5,0],[.36,-.66,.14],[.13,-.78,.24]],.05,c);b.sphere(.13,-.78,.24,.05,'#e08f78','matte',8);limb(b,[[-.18,-.5,0],[-.4,-.62,.08],[-.52,-.86,.1]],.05,c);b.sphere(-.52,-.87,.1,.05,'#e08f78','matte',8);glass(b,.08,-.82,.25,'#ecd98a')})});
   b.box(.95,.62,.62,.72,.05,.75,'#7a5233','wood').box(.95,0,.62,.1,.62,.1,'#5a3a22','wood');glass(b,.75,.67,.85);glass(b,1.08,.67,.88);b.lathe(.93,.67,.62,[[.05,0],[.075,.06],[.06,.16],[.035,.2],[.05,.24]],'#e9e4d5','paint',12);person(b,.92,.0,.28,-.35,{sit:1,coat:'#3d6a55',hair:'#5a2e1c',hands:[[-.22,1.22,.2],[.22,1.22,.2]]});
   person(b,-1.05,0,.45,.75,{coat:'#ece6d8',apron:'#2a2f38',hair:'#77736c',beard:'#8d8880',hands:[[-.12,1.02,.24],[.16,1.0,.25]]})});
  b.text('WY · ÖPFEL · MUET',0,3.1,1.33,{size:.13,color:'#f1d9a0',bg:'#3f2818',font:'Georgia,serif'});return b}},

{id:'rathaus-lenin',title:'One room to let, tenant leaving',caption:'Lenin lodged at Spiegelgasse 14 from February 1916 until April 1917, a short walk from the noise of Cabaret Voltaire. Then he caught a train.',hint:'A packed suitcase high up in narrow Spiegelgasse.',x:556,z:118.05,ry:-2.55,build(kit){const b=make(kit),r=kit.rng('zimmer');
  b.at(-.62,0,.42,.08,()=>{b.box(0,-.2,0,.72,.68,.26,'#7b4f2c').box(0,.0,.0,.735,.04,.275,'#5b3820').box(0,.4,0,.735,.03,.275,'#5b3820');for(const s of[-1,1])for(const y of[0,.42])b.box(s*.34,y,.12,.07,.07,.05,'#b98a3e','gold');for(const s of[-1,1])b.box(s*.2,-.2,.135,.045,.69,.012,'#4a2d18');b.tube([[-.09,.48,0],[-.08,.54,0],[.08,.54,0],[.09,.48,0]],.014,'#3a2414','matte',6);b.box(.03,.14,.142,.2,.13,.008,'#efe6cd').text('ZÜRICH HB\nEINFACH',.03,.205,.152,{size:.03,color:'#8c2a22'})});
  b.at(-.62,.5,.4,.3,()=>{b.cyl(0,0,0,.15,.15,.01,'#38342f','matte',14).lathe(0,.0,0,[[.12,0],[.13,.05],[.12,.08],[0,.1]],'#38342f','matte',14);b.at(0,.05,.1,0,()=>ell(b,0,0,.02,.1,.012,.07,'#231f1c'))});
  b.at(.12,0,.38,-.1,()=>{for(let i=0;i<8;i++)b.at((r()-.5)*.03,i*.055-(i?0:.2),0,(r()-.5)*.25,()=>b.box(0,0,0,.27,i?.05:.25,.2,['#7b2d28','#38495a','#6b5a35','#4a5b42','#8a7f6c'][i%5]).box(.01,.012,.006,.266,.03,.198,'#e6dcc2'));b.box(0,-.01,.0,.02,.46,.235,'#c9b27a').box(0,.44,0,.3,.008,.02,'#c9b27a')});
  // chess on a crate, black to move, nobody coming back
  crate(b,.92,-.1,.42,.5,.52,.4);b.box(.92,.42,.42,.46,.03,.42,'#5b3a20','wood');for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)b.box(.745+i*.05,.45,.245+j*.05,.05,.004,.05,'#ead7ae');const man=(i,j,c,h)=>b.lathe(.745+i*.05,.454,.245+j*.05,[[.018,0],[.016,.008],[.007,h*.5],[.012,h*.75],[0,h]],c,'paint',7);[[0,7,.07],[4,7,.085],[5,6,.04],[6,6,.04],[3,4,.04],[2,5,.055],[7,6,.04]].forEach(q=>man(q[0],q[1],'#efe3c6',q[2]));[[4,0,.085],[3,3,.04],[0,1,.04],[1,1,.04],[6,2,.055],[7,0,.07],[5,1,.04]].forEach(q=>man(q[0],q[1],'#2a1d16',q[2]));
  b.lathe(1.32,-.02,.36,[[.09,0],[.05,.05],[.06,.1],[.11,.18],[.11,.32],[.07,.38],[.04,.4],[0,.46]],'#c08a3a','gold',14);b.tube([[1.32,.16,.46],[1.32,.15,.52]],.012,'#c08a3a','gold',6);for(const s of[-1,1])b.tube([[1.32+s*.1,.3,.36],[1.32+s*.16,.27,.36],[1.32+s*.11,.2,.36]],.01,'#3a2414','matte',5,true);
  b.box(.12,1.25,.05,.62,.42,.03,'#e9e0c8').text('ZIMMER FREI\nab April 1917',.12,1.46,.075,{size:.075,color:'#2a211c',font:'Georgia,serif'});cat(b,-1.3,0,.4,.5,'#4a4744');return b}},

{id:'rathaus-katzenleiter',title:'Lift out of order, stairs fine',caption:'Cat ladders like this one climb house walls all over Zurich. The rent for the top step is one sardine.',hint:'Look up in Leuengasse. Somebody is looking down.',x:484.8,z:109.25,ry:-3.03,build(kit){const b=make(kit),w='#a77b4b';
  const ramp=(x0,y0,x1,y1,z)=>{const l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>{b.box(0,0,0,l,.025,.2,w,'wood');const n=Math.round(l/.16);for(let i=0;i<=n;i++)b.box(-l/2+i*l/n,.025,0,.025,.018,.2,'#7d5932','wood')},1,0,a)};
  const land=(x,y)=>{b.box(x,y-.01,.2,.34,.03,.3,w,'wood');b.tube([[x,y-.28,.02],[x,y-.02,.3]],.012,'#3a4348','metal',5)};
  ramp(1.35,.0,-.85,1.12,.22);land(-1,1.13);ramp(-.85,1.14,.85,2.1,.22);land(1,2.11);ramp(.85,2.13,-.35,2.86,.22);
  b.window(-.85,2.85,.02,.8,1.1,{frame:'#eee7d6',shutters:'#4b6b52'});b.box(-.62,2.84,.2,.95,.04,.36,'#cfc6b2','stone');
  cat(b,-.72,2.88,.24,.35,'#c98241');cat(b,.1,1.68,.22,-PI/2+.2,'#3b3835',{lie:0});cat(b,-.45,0,.55,.7,'#d8d2c4',{lie:1});
  b.box(1.5,-.2,.32,.3,.42,.26,'#b05f3a','brick');for(let i=0;i<7;i++)b.at(1.5,.2,.32,i*.9,()=>b.box(.05,0,0,.03,.3+.04*(i%3),.012,'#5e8f4c','leaf'),1,.1,-.28);
  b.cyl(-.95,0,.6,.09,.1,.045,'#4f7fa8','paint',14).cyl(-.95,.03,.6,.075,.075,.012,'#8a4f35','matte',12);b.text('NUR FÜR KATZEN',.35,.98,.05,{size:.07,color:'#fff',bg:'#8c2f28'});return b}},

{id:'rathaus-fondue',title:'Man overboard',caption:'Fondue rule: whoever loses their bread in the pot pays a forfeit. Losing it over the balcony is a matter for the pigeons.',hint:'Follow the smell of Gruyère near Hirschenplatz, one floor up.',x:457.35,z:-37.9,ry:1.69,build(kit){const b=make(kit),y=2.75;
  b.box(0,y-.14,.65,2.7,.14,1.3,'#bdb5a3','stone');for(const s of[-1,1])b.slab([[0,0],[.75,.6],[0,.6]].map(p=>p),0,.0001,'#a59d8c').at(s*1,y-.74,.05,s*0-PI/2,()=>b.slab([[0,0],[.85,.6],[0,.6]],.07,.14,'#a59d8c','stone'));
  b.railing([[-1.3,y,.05],[-1.3,y,1.24],[1.3,y,1.24],[1.3,y,.05]],.92,'#2c3236',.16,2);
  b.cyl(0,y,.62,.03,.04,.68,'#3a3f42','metal',8).cyl(0,y+.68,.62,.38,.38,.035,'#efe9da','matte',20).cyl(0,y,.62,.2,.18,.03,'#3a3f42','metal',12);
  b.at(0,y+.715,.62,0,()=>{b.cyl(0,0,0,.08,.08,.05,'#33363a','metal',10).cyl(0,.05,0,.03,.02,.03,'#ff9a3c','light',7);for(let i=0;i<3;i++)b.at(0,0,0,i*2.1,()=>b.box(0,0,.1,.015,.1,.015,'#33363a','metal'));b.lathe(0,.1,0,[[.0,0],[.12,.005],[.145,.05],[.14,.1]],'#b8392c','paint',16).cyl(0,.17,0,.132,.132,.015,'#f0cf6a','paint',16).tube([[.13,.15,0],[.26,.18,.05]],.02,'#b8392c','paint',7);b.at(-.22,.02,.14,0,()=>{b.cyl(0,-.02,0,.08,.1,.05,'#a9814f','wood',10);for(let i=0;i<6;i++)b.box(Math.cos(i)*.045,.03,Math.sin(i)*.045,.035,.035,.035,'#d6a25c')});glass(b,.22,0,-.16);glass(b,-.18,0,-.18)});
  person(b,-.78,y,.55,PI/2,{sit:1,coat:'#b8483a',scarf:'#e9dfc6',hat:'wool',hatCol:'#2f5d7c',hands:[[-.2,.92,.42],[.1,1.02,.48]]});
  person(b,.8,y,.6,-PI/2+.55,{sit:1,coat:'#3a5f86',scarf:'#d99a2c',hat:'wool',hatCol:'#8c2f4a',hair:'#8a5a2a',nod:.45,hands:[[-.1,1.12,.5],[.3,1.12,.35]]});
  for(const s of[-1,1])b.box(s*.8,y,.58,.4,.42,.4,'#7a5233','wood');b.tube([[-.32,y+1.02,.5],[-.03,y+.9,.62]],.006,'#c9ced1','metal',4);b.tube([[.62,y+1.12,1.05],[.7,y+1.03,1.38]],.006,'#c9ced1','metal',4);
  for(let i=0;i<9;i++)b.sphere(-1.2+i*.3,y+.86-Math.sin(i*PI/2)*.03,1.29,.03,'#ffcf7a','glow',6);
  // the evidence below
  b.box(.75,.0,1.45,.06,.055,.06,'#d6a25c');b.cyl(.75,-.01,1.45,.09,.08,.02,'#f0cf6a','paint',9);pigeon(b,.45,0,1.6,2.0);pigeon(b,1.05,0,1.65,-2.2,'#9aa0a6');pigeon(b,.8,0,1.12,0,'#5f6872');return b}},

{id:'rathaus-fuchs',title:'He read the collection calendar',caption:'Foxes really do live all over Zurich. This one knows the night the white Züri-Säcke are put out, and which bag had the cervelat.',hint:'Something orange is sorting the rubbish in Preyergasse.',x:480,z:-99.15,ry:3.06,build(kit){const b=make(kit),O='#c8622a',K='#2f2522',W='#f1e8da';
  for(const[x,c]of[[-1.25,'#4a5054'],[-.6,'#3f5a4a']])b.at(x,0,.36,0,()=>{b.cyl(0,.05,0,.32,.38,.92,c,'paint',4);b.at(0,.97,0,0,()=>b.box(0,0,0,.58,.06,.58,c,'paint').box(0,.02,.31,.4,.04,.05,c,'paint'));for(const s of[-1,1])b.at(s*.22,.08,-.2,PI/2,()=>b.cyl(0,-.08,0,.08,.08,.1,'#1c1c1c','matte',10))});
  const bag=(x,z,s,ry)=>b.at(x,0,z,ry,()=>{b.lathe(0,-.03,0,[[.0,0],[.2,.02],[.25,.14],[.22,.32],[.1,.44],[.03,.48],[.08,.58]],'#eef0ee','paint',11);b.text('Züri-Sack',0,.2,.262,{size:.055,color:'#2456a6'})},s);bag(.1,.38,1,.1);bag(1.42,.34,.92,-.25);bag(.45,.27,.8,.3);
  // paper tied with string, as it must be
  b.at(-.6,1.05,.36,.2,()=>{for(let i=0;i<7;i++)b.box((i%2)*.012,i*.028,0,.3,.026,.22,i%2?'#d9d4c6':'#c5bfae');b.box(0,-.002,0,.015,.205,.228,'#a8793f').box(0,-.002,0,.32,.205,.012,'#a8793f')});
  // the fox
  b.at(.85,0,.85,-.95,()=>{ell(b,0,.36,0,.11,.12,.27,O,'matte',12);ell(b,0,.4,.2,.095,.12,.12,O);ell(b,0,.33,.25,.07,.1,.08,W);for(const s of[-1,1]){b.tube([[s*.06,.32,.2],[s*.065,.17,.22],[s*.065,.02,.21]],.026,K,'matte',6);b.tube([[s*.065,.32,-.17],[s*.075,.18,-.24],[s*.07,.02,-.2]],.028,K,'matte',6);ell(b,s*.065,.02,.235,.026,.02,.04,K,'matte',6);ell(b,s*.07,.02,-.175,.026,.02,.04,K,'matte',6)}
   ell(b,0,.55,.32,.08,.072,.085,O);b.at(0,.53,.37,0,()=>b.cone(0,0,0,.052,.15,O,'matte',9),1,PI/2);ell(b,0,.505,.4,.042,.03,.075,W);b.sphere(0,.535,.52,.016,'#1a1512','paint',7);for(const s of[-1,1]){b.at(s*.052,.59,.3,0,()=>b.cone(0,0,0,.032,.11,O,'matte',5).cone(0,.07,0,.014,.05,K,'matte',5),1,0,-s*.2);b.sphere(s*.036,.57,.388,.012,'#e2a72e','paint',6).sphere(s*.037,.571,.397,.006,'#111','paint',5);ell(b,s*.05,.525,.36,.03,.03,.04,W,'matte',7)}
   b.tube([[0,.38,-.25],[0,.3,-.42]],.045,O,'matte',7);b.at(0,.27,-.5,0,()=>ell(b,0,0,0,.07,.07,.2,O),1,-.3);ell(b,0,.21,-.69,.045,.045,.075,W);sausage(b,0,.49,.47,0,.2,'#a8512f')});
  sausage(b,.35,.02,.95,.7,.16,'#a8512f');b.at(.05,.0,.85,.4,()=>ell(b,0,.03,0,.05,.03,.04,'#c33a2d','paint',8));return b}},

{id:'rathaus-coiffeur',title:'A little off the afternoon',caption:'The barber is testing the chair. He has been testing it since lunch.',hint:'A turning pole, and no scissors to be heard, on Marktgasse.',x:473.7,z:99.3,ry:-1.69,build(kit){const b=make(kit);
  bay(b,2.7,2.25,1.2,.4,'#27434a','#e6d9bd',()=>{for(let i=0;i<12;i++)for(let j=0;j<2;j++)b.box(-1.21+i*.22,.002,.35+j*.42,.21,.012,.4,(i+j)%2?'#efeade':'#3b4448');
   b.box(.75,.72,.2,.95,.05,.26,'#6b4a30','wood');b.at(.75,.95,.11,0,()=>{b.torus(0,.42,.02,.36,.03,'#c59a45','gold',22);b.cyl(0,0,0,.001,.001,.001,'#9fb4b8');b.at(0,.42,.01,0,()=>b.cyl(0,-.005,0,.35,.35,.01,'#a9bfc4','metal',22),1,PI/2)});['#4c8a6a','#b8502f','#d8c06a','#5a7fae'].forEach((c,i)=>b.cyl(.42+i*.15,.77,.22,.028,.028,.13,c,'paint',9).cyl(.42+i*.15,.9,.22,.01,.014,.05,'#d8d8d2','metal',7));
   // chair, tipped back; he faces +x
   b.at(-.38,0,.62,0,()=>{b.cyl(0,0,0,.24,.2,.05,'#b9bdc0','metal',16).cyl(0,.05,0,.05,.05,.3,'#b9bdc0','metal',10).box(.04,.34,0,.52,.12,.48,'#8c2f28','paint');b.at(-.22,.42,0,0,()=>b.box(0,0,0,.12,.68,.46,'#8c2f28','paint').box(0,.7,0,.1,.18,.26,'#8c2f28','paint'),1,0,.5);for(const s of[-1,1])b.box(.02,.62,s*.27,.44,.05,.07,'#d8d8d2','metal').box(.16,.42,s*.27,.03,.2,.03,'#d8d8d2','metal');b.box(.66,.2,0,.06,.05,.4,'#b9bdc0','metal');b.tube([[.2,.34,0],[.66,.2,0]],.02,'#b9bdc0','metal',6);
    const s0='#dba987';for(const s of[-1,1]){limb(b,[[-.05,.55,s*.09],[.34,.56,s*.1],[.66,.3,s*.1]],.07,'#38414d');ell(b,.71,.33,s*.1,.055,.12,.05,'#5a3a22')}
    b.at(-.05,.5,0,0,()=>{b.lathe(0,0,0,[[0,0],[.18,.03],[.2,.18],[.18,.42],[.08,.56],[.05,.62]],'#f4f1ea','matte',12);b.at(0,.62,0,PI/2,()=>{ell(b,0,.12,0,.1,.125,.112,s0,'matte',12);ell(b,0,.17,-.03,.106,.1,.105,'#5a5148');ell(b,0,.11,.125,.02,.026,.028,s0,'matte',6);b.sphere(0,.05,.1,.022,'#5a2620','matte',7);for(const s of[-1,1]){b.box(s*.04,.14,.107,.036,.008,.012,'#4a3026');b.tube([[0,.08,.12],[s*.05,.085,.115],[s*.085,.115,.09]],.013,'#5a5148','matte',5)}})},1,0,.5);
    for(const s of[-1,1]){limb(b,[[-.28,.92,s*.19],[-.02,.74,s*.25],[.12,.82,s*.05]],.05,'#f4f1ea');b.sphere(.12,.82,s*.05,.05,s0,'matte',8)}b.at(.1,.88,.0,.3,()=>b.box(0,0,0,.24,.01,.32,'#e9e3d2').box(-.05,.012,0,.02,.002,.24,'#444'),1,0,-.15)});
   cat(b,.85,.0,.8,-.6,'#8b8680',{lie:1})});
  b.at(1.5,1.25,.32,0,()=>{b.cyl(0,-.08,0,.09,.09,.08,'#c9ced1','metal',14).cyl(0,0,0,.075,.075,.72,'#f4f1ea','paint',16).cyl(0,.72,0,.09,.09,.08,'#c9ced1','metal',14).sphere(0,.84,0,.07,'#ffe9bd','glow',10);for(let k=0;k<2;k++){const p=[];for(let i=0;i<=14;i++){const a=i/14*PI*3+k*PI;p.push([Math.sin(a)*.077,.03+i/14*.66,Math.cos(a)*.077])}b.tube(p,.02,k?'#2456a6':'#c2322b','paint',5,true)}b.box(0,.3,-.18,.05,.05,.24,'#3a4348','metal')});
  b.text('SALON FIGARO-LI',0,2.93,1.29,{size:.15,color:'#f1d9a0',bg:'#27434a',font:'Georgia,serif'});b.text('BIN GRAD CHO',.85,1.05,1.22,{size:.06,color:'#27434a',bg:'#f6efdc'});return b}},

{id:'rathaus-koffer',title:'Cobblestones 1, suitcase 0',caption:'“Five minutes from the station,” said the hotel. It did not mention the paving.',hint:'A small wheel lies alone in Münstergasse. Its owner is not far off.',x:487.4,z:174.1,ry:-1.02,build(kit){const b=make(kit);
  b.at(-.35,0,.62,.12,()=>{b.at(0,.06,0,0,()=>{b.box(0,0,0,.72,.42,.3,'#e8b52e','paint');for(let i=0;i<6;i++)b.box(-.28+i*.112,.02,.152,.03,.38,.012,'#cf9d1f','paint');b.box(0,.2,0,.735,.02,.31,'#4a4a48');for(const x of[-.2,.12])b.at(x,.2,.165,x,()=>b.cyl(0,0,0,.05,.05,.004,x<0?'#c2322b':'#2f6f9c','paint',14),1,PI/2)},1,0,-.05);for(const[x,z]of[[-.36,.1],[-.36,-.1],[.38,-.1]])b.at(x,.1,z,0,()=>b.cyl(0,-.02,0,.04,.04,.03,'#26282b','matte',10),1,PI/2);b.tube([[.36,.4,-.08],[.8,.36,-.08],[.8,.36,.08],[.36,.4,.08]],.012,'#b9bdc0','metal',6)});
  person(b,-.4,-.0,.6,.15,{sit:1,coat:'#4a8a86',legs:'#7a6a52',hair:'#7b3f22',hat:'felt',hatCol:'#d8c394',nod:.35,hands:[[-.2,.82,.4],[.2,.82,.4]],shoe:'#e9e3d2'});
  b.at(-.4,.86,1.02,.15,()=>{for(let i=0;i<4;i++){const x=-.24+i*.12,z0=i%2?.03:0,z1=i%2?0:.03;b.face([[x,-.12,z0],[x+.12,-.12,z1],[x+.12,.16,z1-.06],[x,.16,z0-.06]],'#f3ecd6').face([[x+.12,-.12,z1+.006],[x,-.12,z0+.006],[x,.16,z0-.054],[x+.12,.16,z1-.054]],'#f3ecd6')}b.tube([[-.2,-.08,-.012],[-.05,.02,-.03],[.06,.0,-.03],[.2,.12,-.06]],.008,'#3f86b8','matte',4)},1,-.35);
  b.at(1.05,.045,1.0,0,()=>{b.cyl(0,-.02,0,.045,.045,.035,'#26282b','matte',12).cyl(0,.012,0,.02,.02,.008,'#b9bdc0','metal',8)},1,.25);for(let i=0;i<4;i++)b.box(.45+i*.13,.004,.95+Math.sin(i*2)*.02,.06,.006,.012,'#efe9da');
  b.at(-1.15,0,.5,.3,()=>{b.lathe(0,-.02,0,[[.12,0],[.17,.08],[.17,.32],[.1,.44],[0,.47]],'#a5482f','matte',12);ell(b,0,.17,.14,.1,.09,.05,'#8a3a25');b.tube([[-.05,.42,0],[0,.53,0],[.05,.42,0]],.012,'#5a2a1c','matte',5);b.cyl(.2,.0,.05,.035,.035,.22,'#5a9ab8','paint',10).cyl(.2,.22,.05,.02,.02,.03,'#f1ece0','paint',8)});
  pigeon(b,1.38,0,.95,-1.6);return b}},

{id:'rathaus-alphorn',title:'Too long for the lane',caption:'An alphorn measures about three and a half metres. Stüssihofstatt is one of the few places in the Niederdorf where you can turn round with one.',hint:'A low, slow note on Stüssihofstatt, and a cat with an opinion.',x:457.6,z:78,ry:3.07,build(kit){const b=make(kit),w='#c89a5c';
  b.at(0,0,1.1,0,()=>{person(b,-1.95,0,0,PI/2,{coat:'#20242c',legs:'#2b2f38',hat:'felt',hatCol:'#23262b',beard:'#b9b4aa',hair:'#aaa59b',hands:[[-.1,1.33,.34],[.1,1.2,.62]]});for(const s of[-1,1])b.tube([[-1.93+.12,1.38,s*.09],[-1.93+.17,1.05,s*.09]],.018,'#c2322b','matte',5);for(let i=0;i<3;i++)ell(b,-1.96+i*.02,1.76,.1,.02,.03,.02,'#f1ece0','matte',6);
   const P=[[-1.76,1.58],[-1.1,1.24],[-.4,.88],[.3,.53],[.85,.29],[1.2,.19],[1.45,.2],[1.62,.29]],R=[.014,.02,.028,.038,.05,.064,.08,.1];for(let i=1;i<P.length;i++){b.tube([[...P[i-1],0],[...P[i],0]],(R[i-1]+R[i])/2,w,'wood',11);b.sphere(...P[i-0],0,(R[i-1]+R[i])/2,w,'wood',11)}for(const i of[1,2,3,4])b.sphere(P[i][0],P[i][1],0,R[i]+.012,'#7d5932','wood',10);
   b.at(1.6,.27,0,0,()=>{b.lathe(0,0,0,[[.09,0],[.105,.1],[.13,.2],[.19,.29],[.2,.3],[.185,.295],[.12,.2],[.02,.12]],w,'wood',18);b.torus&&b.at(0,.3,0,0,()=>b.torus(0,0,0,.195,.012,'#7d5932','wood',18),1,PI/2);for(let i=0;i<6;i++)b.at(0,.18,0,i*1.05,()=>ell(b,0,0,.125,.03,.03,.012,i%2?'#c2322b':'#f3efe2','paint',7))},1,0,-.62);b.box(1.36,-.05,0,.12,.14,.2,'#7d5932','wood');
   cat(b,2.25,0,.12,-PI/2+.35,'#5b5650');});
  // hat for coins, stool with a bun, small admirer
  b.at(-.7,0,1.75,0,()=>{b.cyl(0,.0,0,.19,.19,.014,'#4a3b2a','matte',16).lathe(0,.01,0,[[.12,0],[.13,.09],[.11,.09],[.1,.03],[0,.025]],'#4a3b2a','matte',14);for(let i=0;i<7;i++)b.cyl(Math.cos(i*2)*.05,.035+i*.004,Math.sin(i*2)*.05,.018,.018,.004,i%3?'#d5d8da':'#d9b24a','metal',8)});
  b.at(.55,0,1.95,PI-.35,()=>person(b,0,0,0,0,{coat:'#e2b12e',legs:'#35578a',hair:'#d9b36a',shoe:'#c2322b',hands:[[-.15,1.52,.02],[.15,1.52,.02]]}),.62);return b}},
];
// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
[460.6,1.6,1.65,'Zum blauen Kater','Bar','#1f3a5c',C],[461.5,14.1,1.65,'Falafel Zedernhof','Imbiss','#2f6b45',C,'#e9e3cf'],[470.5,13.9,-1.52,'Käse Chuchichäschtli','Käserei','#e3b545','#3a2414','#f3e2a8'],[461.7,26.4,1.72,'Rillentreu','Schallplatten','#1d1d22','#f08a3c'],
[464.1,40.6,1.77,'Bosporus-Stübli','Kebab','#a92b32',C],[468.3,40.1,-1.45,'Tabak Rauchfang','Tabakladen','#4a3020','#e3b545'],[471.7,53.1,-1.44,'Zur Chrottepösche','Beiz','#3f5a34','#f4d64a'],[474.1,67.3,-1.38,'Chez Colette','Crêperie','#f0e6d8','#8c2f4a','#8c2f4a'],
[462.6,-82.2,-1.63,'Brocki Fundgrueb','Brockenhaus','#7a5233',C],[462.1,-70.6,-1.59,'Salon Lockenfall','Coiffeur','#d9d2e4','#4a2f5c'],[456.7,-45.6,1.59,'Tre Gatti','Ristorante','#2f6b45',C,'#b8392c'],[468.2,-48.8,-1.61,'Beck Mutschli','Bäckerei','#e8c98a','#4a2d18','#e8c98a'],
[459.3,-96.9,1.48,'Flimmerkiste','Kino','#1d1d22','#ffd23c'],[463.7,-96.5,-1.65,'Sprechblase','Comics','#ffd23c','#1d1d22'],[464.3,-177.6,1.53,'Hostel Rucksack','Hostel','#d4622a',C],[472.5,-170.3,-1.47,'Rösti & Ruhm','Restaurant','#5a3a22','#f1d9a0'],[463.7,-162.3,1.53,'Velo Speichenzauber','Velowerkstatt','#1f6f8a',C],
[462,78.4,3.07,'Kafi Züpfe','Café','#7c2f28',C,'#f0e6d8'],[476.5,80.2,-1.38,'Zuckermeier','Confiserie','#f2d5d8','#7a2f46','#f2d5d8'],[470.2,86,1.49,'Schirme Regenreich','Schirmmacher','#2b3f55','#cfe0ea'],[466.5,112.2,1.55,'Ringelreihe','Goldschmied','#26282b','#e3b545'],
[421,141.2,-2.89,'Zum Rebstöckli','Weinhandlung','#5b1f33','#f1d9a0'],[433,135.1,.07,'Chapeau Zylinderli','Hutmacher','#2a2a2e',C],[446,138,-3,'Silberkanne','Teehaus','#4b6b62',C],[445.5,133.6,.16,'Papeterie Löschblatt','Papeterie','#e9e0c8','#23407a'],
[475.9,153.8,-1.25,'Espresso Dada-doppio','Café','#c2322b','#ffffff'],[476.3,165.3,2.02,'Zimt & Zeit','Kolonialwaren','#6b3f1f','#f1d9a0','#d9b27a'],[482.9,177.3,2.14,'Zum Eselsohr','Buchhandlung','#2d4a3e',C],[489.7,187.3,2.23,'Galerie Schräglage','Kunstgalerie','#f4f4f0','#1d1d22'],[509.2,207.4,-1.04,'Nasenweis','Parfumerie','#cbb7d6','#3b2750'],
[521,70.2,.29,'Antiquariat Staubfang','Antiquariat','#5a4630','#f1e3bd'],[548.3,62.1,.27,'Saitenstill','Geigenbau','#7a3f1f','#f1d9a0'],[510,79.8,-2.88,'Holzwurm','Spielwaren','#d4472f','#fff3cf'],[563.4,59.4,.15,'Zum Tintenfässli','Weinstube','#2f5f39','#f1d9a0'],
[566.2,25.4,1.93,'Druckerei Froschkönig','Buchdruckerei','#3c6b35',C],[650.2,18.6,.7,'Blueme Vergissmi','Blumen','#6d8fb5',C,'#e6eef4'],[629.6,36.8,.79,'Scherbenglück','Keramik','#b5663f',C],[681.4,13.8,-2.84,'Rampenlicht','Kostümverleih','#7a1f2b','#ffd98a']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-rathaus',name:'Rathaus / Niederdorf',x:499,z:28,finds,shops,lines:[
'Exgüsi, isch das no s Dörfli oder scho s Oberdorf?',
'Uf de Gmüesbrugg git’s hüt meh Selfies als Rüebli.',
'S Niederdorf schlaft nie. Ich scho, im dritte Stock.',
'Stiig doch ab, uf dene Pflaschterstei schüttlet’s dir ja d Plombe use!',
'Hämmer no Platz für zwei? Nei? Guet, mir stönd.',
'Mir händ di chliinschti Chuchi vom Quartier und di gröscht Fondue-Pfanne.',
'Jolifanto bambla! Entschuldigung, das passiert mir in der Spiegelgasse immer.',
'Früher war hier alles besser. Das hat schon mein Grossvater gesagt.',
'Nach zweiundzwanzig Uhr bitte nur noch leise lachen.',
'Is this lane on the map, or did you make it up?',
'My suitcase had four wheels at the station.',
'The hotel said “quiet, central”. It is certainly central.']};
