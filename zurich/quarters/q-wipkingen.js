// Wipkingen: twelve small scenes between Röschibachplatz and the Limmat, the shop signs, and what people say here.
// Scenes stand with their back to a wall (z=0) and look to the street (+z).
import{PI,ell,make,person,cat,pigeon,glass,table,crate,bay,plaque}from'./q-wipkingen-figures.js';
const at=(x,z,r,out=.12,side=0)=>({x:+(x+Math.sin(r)*out+Math.cos(r)*side).toFixed(2),z:+(z+Math.cos(r)*out-Math.sin(r)*side).toFixed(2),ry:r});
const duck=(b,x,y,z,ry,col='#e8c23a',o={})=>b.at(x,y,z,ry,()=>{ell(b,0,.1,0,.085,.08,.14,col);b.at(0,.13,-.13,0,()=>b.cone(0,0,0,.045,.09,col,'matte',7),1,-.9);b.cyl(0,.14,.08,.035,.03,.1,o.neck||col,'matte',8);ell(b,0,.26,.1,.05,.052,.055,o.head||col);b.box(0,.235,.165,.045,.015,.06,'#d98a2b');for(const s of[-1,1]){b.sphere(s*.036,.275,.135,.009,'#15110f','paint',6);ell(b,s*.08,.11,-.01,.02,.05,.1,o.wing||col)}});
const ring=(b,x,y,z,r,t,col,rx=PI/2,rz=0)=>b.at(x,y,z,0,()=>b.torus(0,0,0,r,t,col,'paint',20),1,rx,rz);
const ladder=(b,x,z,h,lean)=>b.at(x,0,z,0,()=>{for(const s of[-1,1])b.box(s*.2,-.3,0,.045,h+.3,.05,'#b08a55','wood');for(let y=.25;y<h;y+=.28)b.box(0,y,0,.38,.035,.04,'#c49b62','wood')},1,-lean);

const finds=[
{id:'wipkingen-letten',title:'A small correction',caption:'When the railway came in 1894, the station was named Letten, after a field. All Wipkingen was furious. One man still has paint left.',hint:'Where Wasserwerkstrasse runs above the old railway line, someone is up a ladder.',...at(-703,-1878,2.53),r:7,build(kit){const b=make(kit);
  for(const s of[-1,1])b.box(s*1.35,-1,.3,.12,3.35,.12,'#4a4f52','metal');
  b.box(0,1.62,.3,3,.62,.06,'#23407a','paint').box(0,1.58,.3,3.08,.04,.09,'#e9e6da','paint').box(0,2.24,.3,3.08,.04,.09,'#e9e6da','paint');
  b.text('LETTEN',-.05,1.93,.335,{size:.34,color:'#f4f1e6',weight:700});b.at(-.05,1.9,.35,0,()=>b.box(0,0,0,1.75,.06,.012,'#c2322b','paint'),1,0,.09);
  b.at(.1,2.42,.32,0,()=>{b.box(0,0,0,2.1,.4,.035,'#c49b62','wood');b.text('WIPKINGEN!',0,.2,.022,{size:.27,color:'#a3241f',weight:700})},1,0,-.05);
  ladder(b,1.02,.95,2.15,.22);person(b,1.02,.82,.95,PI,{coat:'#e9e2d0',legs:'#e9e2d0',hat:'felt',hatCol:'#7a5a34',hair:'#7a4a2a',hands:[[-.24,1.05,.32],[.42,1.42,.42]]});
  b.at(.56,2.18,.5,0,()=>b.cyl(0,0,0,.015,.015,.2,'#8a6038','wood',6).box(0,.19,0,.09,.07,.03,'#a3241f'),1,-.7);
  b.cyl(1.55,0,1.2,.12,.1,.22,'#8f9498','metal',14).cyl(1.55,.2,1.2,.105,.105,.025,'#a3241f','paint',14);for(let i=0;i<6;i++)b.cyl(1.1+Math.cos(i*2.1)*.28,.0,1.4+Math.sin(i*2.1)*.2,.03+.01*(i%3),.03,.012,'#a3241f','paint',8);
  person(b,-1,0,1.15,2.7,{coat:'#2d3b52',legs:'#2d3b52',hat:'felt',hatCol:'#1d2433',beard:'#d8d3c8',hair:'#d8d3c8',hands:[[-.2,1.22,.26],[.2,1.22,.26]]});b.text('1. OKTOBER 1894',-.95,1.45,.34,{size:.09,color:'#f4f1e6',bg:'#23407a'});
  b.box(-1.75,-.3,.75,.6,.75,.4,'#6b4527','wood').box(-1.75,.45,.75,.64,.04,.44,'#8d5a30','wood').box(-1.75,.53,.75,.22,.03,.05,'#2a1c14');return b}},

{id:'wipkingen-tramschlaufe',title:'Terminus. All children change here',caption:'Röschibachplatz began as a turning loop: from 1908 the tram came up Röschibachstrasse to the Nordbrücke. The new line is shorter.',hint:'On Röschibachplatz between the benches, listen for a very small bell.',x:-674.2,z:-2230.6,ry:.5,r:7,build(kit){const b=make(kit),R=1.15;
  b.cyl(0,-.4,0,1.5,1.5,.44,'#8d8579','stone',40).cyl(0,.03,0,.78,.8,.06,'#5f8a45','leaf',28);
  for(const r of[R-.09,R+.09])b.at(0,.062,0,0,()=>b.torus(0,0,0,r,.013,'#8d9499','metal',56),1,PI/2);
  for(let i=0;i<40;i++){const a=i/40*PI*2;b.at(Math.sin(a)*R,.035,Math.cos(a)*R,a,()=>b.box(0,0,0,.05,.02,.27,'#5d4028','wood'))}
  const car=(a,motor)=>b.at(Math.sin(a)*R,.075,Math.cos(a)*R,a+PI/2,()=>{b.box(0,.05,0,.24,.13,.54,'#2461a8','paint').box(0,.18,0,.235,.14,.5,'#cfdde2','glass').box(0,.18,0,.245,.02,.55,'#f3f0e4','paint').box(0,.32,0,.27,.03,.6,'#ece7d8','paint').box(0,.35,0,.16,.03,.42,'#d8d2c0','paint');
   for(const s of[-1,1]){for(let j=-2;j<3;j++)b.box(s*.12,.19,j*.12,.012,.13,.022,'#f3f0e4','paint');for(const t of[-1,1]){b.box(s*.115,.18,t*.262,.02,.15,.02,'#f3f0e4');b.at(s*.09,.035,t*.15,0,()=>b.cyl(0,-.015,0,.04,.04,.03,'#33373a','metal',12),1,0,PI/2)}b.box(0,.02,s*.29,.2,.05,.03,'#33373a','metal')}
   if(motor){b.sphere(0,.12,.28,.025,'#ffe2a0','light',8);b.tube([[-.07,.38,0],[-.05,.52,-.06],[.05,.52,-.06],[.07,.38,0]],.008,'#33373a','metal',5);b.text('RÖSCHIBACHPLATZ',0,.335,.31,{size:.035,color:'#fff',bg:'#1d2430'})}});
  car(.35,true);car(-.2,false);
  b.cyl(-.25,.07,-.1,.02,.02,.85,'#4b5358','metal',8).box(-.25,.74,-.1,.36,.2,.02,'#2461a8','paint');b.text('Endstation\nseit 1908',-.25,.84,-.085,{size:.062,color:'#fff'});
  // the driver, on the island, and one very serious passenger with a ticket
  b.at(.22,.08,.05,.3,()=>person(b,0,0,0,0,{sit:true,coat:'#2d3b66',legs:'#2d3b66',hat:'felt',hatCol:'#1d2743',hair:'#8a5a2c',hands:[[-.2,.62,.3],[.25,.95,.25]]}),.62);b.cyl(.22,.05,.05,.14,.16,.24,'#a9814f','wood',12);b.at(.4,.68,.17,0,()=>b.cone(0,0,0,.05,.07,'#d8a52e','gold',10));
  b.at(1.6,0,.95,-2.2,()=>person(b,0,0,0,0,{coat:'#d4472f',legs:'#35578a',hat:'wool',hatCol:'#2f7a4a',hands:[[-.25,.8,.08],[.2,1.35,.3]]}),.64);b.box(1.35,.9,.93,.05,.09,.006,'#f6e9b8');duck(b,-1.45,0,.95,2.2,'#8a7a66',{head:'#2f6b45',wing:'#b7ada0'});return b}},

{id:'wipkingen-roeschibach',title:'They are biting on Line 0',caption:'The Röschibach still runs under this quarter, in a pipe. Its name comes from Middle High German “rösch”: quick. Too quick, says the angler.',hint:'A lid is missing on Röschibachstrasse. Somebody has brought a folding stool.',...at(-814.8,-2257.4,-.25,4.2),r:7,build(kit){const b=make(kit);
  b.lathe(.55,.0,.75,[[.52,-.2],[.52,.05],[.4,.05],[.4,.012],[0,.012]],'#6d7073','metal',28).cyl(.55,.018,.75,.385,.385,.012,'#16313a','paint',28);for(const r of[.14,.27])b.at(.55,.034,.75,0,()=>b.torus(0,0,0,r,.008,'#7fb0b8','paint',24),1,PI/2);
  b.at(1.35,.07,.35,0,()=>{b.cyl(0,0,0,.4,.4,.05,'#565a5d','metal',24);for(let i=-3;i<4;i++)b.box(i*.1,.045,0,.03,.02,Math.sqrt(.14-i*i*.01)*1.8,'#777c80','metal')},1,0,.13);
  b.box(-.75,.38,0,.44,.03,.36,'#c2622b');for(const s of[-1,1])for(const t of[-1,1])b.at(-.75+s*.18,-.05,t*.14,0,()=>b.box(0,0,0,.025,.45,.025,'#7b8286','metal'),1,-t*.12);
  person(b,-.75,-.02,0,.75,{sit:true,coat:'#5b6b3c',legs:'#6b5a3f',hat:'felt',hatCol:'#59603a',beard:'#a9a196',hair:'#a9a196',nod:.12,hands:[[-.05,.72,.36],[.13,.78,.42]]});
  b.tube([[-.5,.72,.25],[0,1.25,.5],[.38,1.62,.68],[.56,1.66,.76]],.012,'#7a4a22','wood',6,true).tube([[.56,1.66,.76],[.55,.03,.75]],.004,'#e9eef0','matte',4);b.sphere(.55,.09,.75,.035,'#c2322b','paint',8).sphere(.55,.125,.75,.025,'#f3f0e4','paint',8);
  b.lathe(-.15,0,-.25,[[.13,0],[.16,.3],[.15,.3],[.12,.03]],'#3f6fa4','paint',16);b.at(-.13,.3,-.25,0,()=>{ell(b,0,.02,0,.035,.12,.055,'#9fb4b8','paint');b.at(0,.13,0,0,()=>b.cone(0,0,0,.055,.1,'#7d959b','paint',5))},1,.15,.25);
  b.box(-1.55,-.2,.1,.05,1.5,.05,'#7a5233','wood').box(-1.55,.92,.14,.62,.4,.03,'#efe6cd','wood');b.text('BITTE RUHE\ner schloft nöd,\ner fischet',-1.55,1.12,.16,{size:.075,color:'#3a2a1d'});cat(b,.0,0,1.15,.7,'#5b5650');return b}},

{id:'wipkingen-faehre',title:'Next crossing: 1872',caption:'From 1844 a ferry carried Wipkingen over the Limmat. Then came the bridge, in 1872. Nobody has told the ferryman.',hint:'Down by the river near Wipkingerbrücke, a man waits with one oar and a bell.',x:-1076,z:-2144,ry:.6,r:9,build(kit){const b=make(kit),W='#7a5233';
  b.at(-.35,.02,.35,1.25,()=>{const L=1.55,sec=[-1,-.72,-.3,.2,.65,1].map(t=>{const w=.52*Math.pow(1-Math.pow(Math.abs(t),2.6),.6)+.03,h=.48+.2*t*t,y=.1*t*t;return[[-w,h,t*L],[-w*.74,y+.06,t*L],[w*.74,y+.06,t*L],[w,h,t*L]]});
   for(let i=0;i<sec.length-1;i++)for(let k=0;k<3;k++){const p=sec[i],q=sec[i+1],c=k===1?'#5d3d25':'#8a5c36';b.face([p[k],q[k],q[k+1],p[k+1]],c,'wood').face([p[k+1],q[k+1],q[k],p[k]].map(v=>[v[0]*.95,v[1]+.02,v[2]]),'#a67a4b','wood')}
   for(const s of[0,3])b.tube(sec.map(v=>v[s]),.03,'#2f6b45','paint',6);for(const z of[-.75,.1,.85])b.box(0,.34,z,.92,.04,.22,W,'wood');b.box(0,-.25,-.6,.7,.3,.12,'#5d4028','wood').box(0,-.25,.7,.7,.3,.12,'#5d4028','wood');
   b.at(-.15,.42,.1,.12,()=>{b.box(0,0,0,.04,.035,2.1,'#b08a55','wood').box(0,0,1.25,.15,.025,.5,'#b08a55','wood')});b.at(.15,.38,-.75,-PI/2,()=>cat(b,0,0,0,0,'#c98241',{lie:true}))});
  person(b,1.15,0,.75,.15,{coat:'#2b4358',legs:'#4a3f33',hat:'felt',hatCol:'#3a3128',beard:'#e4dfd2',hair:'#e4dfd2',hands:[[-.3,.92,.12],[.34,1.28,.14]]});b.box(1.49,0,.89,.04,2.1,.04,'#b08a55','wood').box(1.49,2.05,.89,.16,.48,.03,'#b08a55','wood');
  b.box(-1.55,-.4,-.5,.12,2.5,.12,W,'wood').box(-1.15,1.98,-.5,.9,.09,.1,W,'wood');b.box(-1.0,1.35,-.5,.88,.5,.04,'#efe6cd','wood');b.text('FÄHRE\nWIPKINGEN\n1844–1872',-1.0,1.6,-.475,{size:.115,color:'#2b4358',weight:700});b.lathe(-.75,1.72,-.5,[[.0,.2],[.05,.19],[.07,.1],[.11,.02]].reverse(),'#c79a3a','gold',14).tube([[-.75,1.78,-.45],[-.72,1.3,-.38]],.008,'#d9cfb4','matte',4);
  b.at(1.9,0,-.2,-.5,()=>{b.cyl(0,-.2,0,.17,.19,.62,'#6b4c30','wood',12);b.at(0,.44,0,0,()=>b.torus(0,0,0,.13,.03,'#cbb586','matte',16),1,PI/2);b.at(0,.49,0,0,()=>b.torus(0,0,0,.11,.03,'#cbb586','matte',16),1,PI/2)});duck(b,.55,0,1.65,1.1,'#8a7a66',{head:'#2f6b45',wing:'#b7ada0'});return b}},

{id:'wipkingen-881',title:'Wibi… Wibichi… how many G’s?',caption:'Wipkingen first turns up in writing in 881, as “Wibichinga”. Spelling has improved slightly since.',hint:'On Dorfstrasse a monk is running out of parchment.',...at(-1022.9,-2290.1,-.52,2.4),r:7,build(kit){const b=make(kit);
  b.box(0,-.3,.75,1.15,.95,.5,'#5d3d25','wood').box(0,.62,.75,1.25,.05,.62,'#6d4a2d','wood');b.at(0,.68,.75,0,()=>{b.box(0,0,0,1.05,.04,.6,'#7a5233','wood').box(0,.045,0,.62,.008,.48,'#efe0b8')},1,-.3);
  person(b,0,0,.2,0,{coat:'#5a4030',legs:'#5a4030',shoe:'#7a5233',skin:'#e2b493',bald:true,nod:.28,hands:[[-.25,.88,.42],[.2,.94,.42]]});b.lathe(0,.03,.2,[[.27,0],[.22,.5],[.17,.92]],'#5a4030','matte',16);b.at(0,1.67,.17,0,()=>b.torus(0,0,0,.1,.03,'#6b4a30','matte',14),1,PI/2+.28);b.torus&&ring(b,0,.92,.2,.172,.016,'#e6dcc4');
  b.at(.22,.98,.62,0,()=>b.cyl(0,0,0,.004,.006,.12,'#efe9dc').box(.0,.1,0,.05,.24,.008,'#f6f2e8'),1,.3,-.35);b.cyl(.45,.67,.72,.04,.05,.08,'#1c1a22','paint',10);
  b.cyl(-.5,.67,.72,.035,.04,.16,'#efe6cd','matte',10).cyl(-.5,.83,.72,.008,.004,.04,'#ffce62','light',6);
  // the attempts, hung up to dry
  for(const s of[-1,1])b.box(s*1.75,-.6,.05,.07,2.75,.07,'#6d4a2d','wood');b.tube([[-1.75,2.05,.05],[-.9,1.98,.05],[0,1.96,.05],[.9,1.98,.05],[1.75,2.05,.05]],.008,'#8d7a56','matte',4);
  ['Wipchinka','Wibikinna','Wippgingen','Wibichinga'].forEach((t,i)=>b.at(-1.26+i*.84,1.6+(i%2)*.02,.07,(i-1.5)*.04,()=>{b.box(0,0,0,.76,.36,.01,'#efe0b8');b.text(t,0,.19,.012,{size:.115,color:i===3?'#8c2a22':'#4a3a2a',font:'Georgia',weight:700});if(i<3)b.at(0,.18,.018,0,()=>b.box(0,0,0,.66,.018,.006,'#8c2a22'),1,0,.12*(i%2?-1:1))}));
  for(let i=0;i<9;i++)ell(b,-.95+Math.sin(i*2.3)*.32,.05,.95+Math.cos(i*1.7)*.35,.06,.05,.055,i%2?'#e9d9ae':'#efe0b8','matte',5);b.text('881',0,.25,1.012,{size:.3,color:'#e3c98a',font:'Georgia',weight:700});cat(b,1.15,0,.85,-.35,'#3d3a3a');return b}},

{id:'wipkingen-eingemeindung',title:'Yes, yes, yes and Uncle Heiri',caption:'In 1891 Wipkingen voted to join the city of Zurich: 88 per cent said yes. The union came in 1893. The rest is still thinking about it.',hint:'At Wipkingerplatz a slate, an urn, and somebody with his arms down and his mind made up.',...at(-1085.8,-2174.1,-.33,1.4),r:7,build(kit){const b=make(kit);
  table(b,-.2,.75,1.7,.7,.76);b.box(-.2,.62,1.11,1.72,.14,.02,'#f3f0e4').box(-.2,.4,1.105,1.7,.24,.02,'#2461a8');
  b.box(-.2,.76,.75,.42,.4,.34,'#8a5c36','wood').box(-.2,1.16,.75,.46,.035,.38,'#6d4a2d','wood').box(-.2,1.196,.75,.18,.008,.03,'#15110f');b.text('URNE',-.2,.96,.925,{size:.11,color:'#f3e3b8',weight:700});b.at(-.2,1.2,.75,0,()=>b.box(0,0,0,.13,.12,.006,'#f6f1e2'),1,0,.12);
  for(let i=0;i<22;i++)b.at(-.82+Math.sin(i)*.012,.765+i*.011,.75,Math.sin(i*3)*.12,()=>b.box(0,0,0,.2,.009,.15,i%2?'#f6f1e2':'#e8e0c8'));for(let i=0;i<3;i++)b.box(.43,.765+i*.011,.75,.2,.009,.15,'#e8e0c8');b.text('JA',-.82,1.1,.75,{size:.14,color:'#2f7a4a',weight:700}).text('NEI',.43,.92,.75,{size:.12,color:'#a3241f',weight:700});
  b.at(1.35,0,.25,-.2,()=>{for(const s of[-1,1])b.box(s*.42,-.3,0,.05,2.05,.05,'#8a5c36','wood');b.box(0,.85,.03,.95,.85,.04,'#8a5c36','wood').box(0,.89,.052,.87,.77,.01,'#26332d');b.text('Zu Züri?\nJA  88 %\nNEI  12 %',0,1.28,.062,{size:.17,color:'#eef0e6'})});
  person(b,-.65,0,.2,.1,{coat:'#22262e',legs:'#22262e',hat:'felt',hatCol:'#15171c',beard:'#6b4a30',hands:[[-.22,.92,.42],[.24,1.45,.3]]});b.box(-.4,1.43,.52,.13,.12,.006,'#f6f1e2');person(b,.12,0,.18,-.1,{coat:'#6b3a32',legs:'#3a3128',hair:'#caa15c',hands:[[-.2,.9,.42],[.2,.9,.42]]});
  b.box(-2,-.3,1.15,.42,.72,.4,'#a9814f','wood');person(b,-2,-.04,1.1,.9,{sit:true,coat:'#5b6b3c',legs:'#4a3f33',hat:'felt',hatCol:'#4a3f33',beard:'#c9c3b6',hair:'#c9c3b6',nod:.32,hands:[[-.08,.72,.2],[.08,.78,.2]]});
  for(let i=0;i<11;i++){const x=-1.75+i*.36,y=2.2-Math.sin((i+.5)/11*PI)*.16;b.face([[x,y,.12],[x+.15,y-.24,.12],[x+.3,y,.12]],i%2?'#2461a8':'#f3f0e4').face([[x+.3,y,.115],[x+.15,y-.24,.115],[x,y,.115]],i%2?'#2461a8':'#f3f0e4')}return b}},

{id:'wipkingen-wasserwerk',title:'One percent inspiration',caption:'The Letten waterworks of 1879 began making electricity in 1892. The inventor on this corner is at one bulb and rising.',hint:'On Wasserwerkstrasse, follow the splashing to the smallest power station in town.',...at(-541.6,-1735.3,2.39,1.2),r:7,build(kit){const b=make(kit);
  b.box(-.5,-.4,.6,2.1,.62,.62,'#8a8e8c','stone').box(-.5,.2,.6,1.95,.03,.48,'#4f97a8','paint');
  b.at(-.5,.72,.6,0,()=>{for(const s of[-1,1])b.at(0,0,s*.15,0,()=>b.torus(0,0,0,.52,.03,'#7a5233','wood',30));for(let i=0;i<12;i++)b.at(0,0,0,0,()=>b.box(0,.4,0,.03,.2,.3,'#a67a4b','wood'),1,0,i*PI/6);for(let i=0;i<4;i++)b.at(0,0,0,0,()=>b.box(0,-.5,.15,.035,1,.03,'#6d4a2d','wood'),1,0,i*PI/4);b.at(0,0,-.3,0,()=>b.cyl(0,0,0,.035,.035,.66,'#6d7073','metal',10),1,PI/2)});
  for(const s of[-1,1])b.box(-.5,.18,.6+s*.27,.09,.58,.05,'#5d3d25','wood');
  b.box(-1.25,1.36,.6,1.1,.03,.24,'#8d9499','metal').box(-1.25,1.39,.49,1.1,.07,.02,'#8d9499','metal').box(-1.25,1.39,.71,1.1,.07,.02,'#8d9499','metal').box(-1.25,1.392,.6,1.08,.02,.2,'#7fc0cf','paint').box(-1.62,-.4,.6,.08,1.76,.08,'#6d4a2d','wood');b.tube([[-.7,1.4,.6],[-.6,1.37,.6],[-.57,1.1,.6]],.06,'#9fd2dc','paint',7,true);
  const r=kit.rng('letten');for(let i=0;i<16;i++)b.sphere(-.5+(r()-.5)*1.5,.24+r()*.22,.86+r()*.12,.012+r()*.016,'#d6eff3','paint',5);
  // belt, dynamo, bulb
  b.box(.95,-.3,.6,.7,1.0,.5,'#6d4a2d','wood');b.at(.95,.9,.35,0,()=>b.cyl(0,0,0,.17,.17,.4,'#2f5a48','paint',20),1,PI/2);b.at(.95,.9,.74,0,()=>b.cyl(0,0,0,.09,.09,.06,'#c79a3a','gold',14),1,PI/2);b.tube([[-.5,.79,.82],[.95,.99,.8]],.012,'#2a211c','matte',5).tube([[-.5,.65,.82],[.95,.81,.8]],.012,'#2a211c','matte',5);
  b.tube([[1.05,1.05,.5],[1.2,1.5,.45],[1.12,1.95,.42]],.01,'#b8622b','paint',5,true).cyl(1.12,1.9,.42,.05,.05,.1,'#c79a3a','gold',12);ell(b,1.12,2.1,.42,.12,.14,.12,'#ffe9a8','light',12);
  person(b,1.85,0,.75,-.7,{coat:'#e9e6da',legs:'#3a3f48',hair:'#d8d3c8',hands:[[-.3,1.5,.2],[.3,1.5,.2]]});for(const s of[-1,1])ell(b,1.85+s*.1,1.71,.7,.07,.09,.08,'#d8d3c8');
  b.text('WERK II\n1 %',.95,.4,.86,{size:.13,color:'#f3e3b8',weight:700});duck(b,-1.15,.2,.6,1.2,'#e8c23a');plaque(b,'WASSERWERK 1879 · STROM 1892',-.5,.0,.93,{size:.08});return b}},

{id:'wipkingen-badi',title:'Towels down at half past six',caption:'The Limmat has two river baths here, Unterer and Oberer Letten. The regulars reserve early and pay in bread.',hint:'By the footbridge down to the river, three towels are taken.',...at(-777.3,-1925.3,2.56,2.6),r:7,build(kit){const b=make(kit);
  b.box(0,-.4,.6,3.5,.5,1.9,'#9a7046','wood');for(let i=0;i<13;i++)b.box(0,.1,-.27+i*.145,3.5,.025,.13,i%3?'#b98c5b':'#a67a4b','wood');
  [['#d4472f','#f6efe0'],['#2461a8','#f6efe0'],['#e8b93a','#2f7a4a']].forEach(([c,d],i)=>{const x=-1.1+i*1.0;b.box(x,.13,.62,.62,.018,1.35,c);for(let j=0;j<4;j++)b.box(x,.15,.14+j*.33,.625,.006,.1,d)});
  duck(b,-1.1,.15,.6,.3,'#8a7a66',{head:'#2f6b45',wing:'#b7ada0'});b.box(-1.1,.42,.76,.12,.035,.02,'#15110f','paint');
  duck(b,-.1,.15,.55,-.2,'#a98a5e',{wing:'#8a6c44'});b.lathe(-.1,.44,.65,[[.13,0],[.06,.015],[.05,.07],[0,.08]],'#ecd9a0','matte',14);
  b.at(.9,.15,.75,-.35,()=>{duck(b,0,0,0,0,'#f3f0e4');b.box(.03,.06,.24,.24,.16,.008,'#f6f1e2').box(.03,.18,.246,.2,.02,.006,'#2a2a2e')});
  b.cyl(-1.62,.1,-.05,.025,.025,2.1,'#e9e6da','metal',8);for(let i=0;i<8;i++){const a=i/8*PI*2,c=(i+1)/8*PI*2,P=t=>[-1.62+Math.cos(t)*1.0,1.92,-.05+Math.sin(t)*1.0],col=i%2?'#f6efe0':'#2461a8';b.face([[-1.62,2.3,-.05],P(c),P(a)],col).face([[-1.62,2.28,-.05],P(a),P(c)],col)}
  ring(b,1.55,.55,-.12,.33,.085,'#d4472f',.15);for(let i=0;i<4;i++)b.at(1.55,.55,-.12,0,()=>b.box(0,.235,0,.12,.19,.19,'#f6efe0'),1,.15,i*PI/2+.4);
  b.box(.45,.1,-.22,.05,1.25,.05,'#7a5233','wood').box(.45,1.05,-.18,.95,.42,.03,'#f6efe0','wood');b.text('WASSER 21°\nENTEN 38°',.45,1.26,-.16,{size:.125,color:'#2461a8',weight:700});b.lathe(.4,.15,.95,[[.09,0],[.12,.1],[.11,.1],[.08,.02],[0,.02]],'#c79a3a','paint',12);for(let i=0;i<5;i++)b.box(.36+i%3*.04,.19+i*.012,.93+i%2*.05,.05,.04,.05,'#d9ab6a');return b}},

{id:'wipkingen-katzenleiter',title:'Lift out of order',caption:'The Zurich cat ladder: engineered by a tenant, approved by a landlord, inspected by the cat.',hint:'Look up on Nordstrasse, just before the bridge: rush hour on a very narrow staircase.',...at(-715.1,-2280.3,2.69),r:7,build(kit){const b=make(kit),W='#a9814f';
  const run=(x0,y0,x1,y1,z)=>{const n=Math.round(Math.abs(x1-x0)/.13);b.tube([[x0,y0,z],[x1,y1,z]],.018,'#6d4a2d','wood',5);b.tube([[x0,y0,z+.2],[x1,y1,z+.2]],.018,'#6d4a2d','wood',5);for(let i=0;i<=n;i++)b.box(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n+.01,z+.1,.07,.02,.26,i%2?W:'#b98c5b','wood')};
  run(1.7,.05,-1.3,1.45,.12);run(-1.3,1.45,1.25,2.75,.12);for(const[x,y]of[[-1.45,1.42],[1.4,2.74]]){b.box(x,y,.24,.42,.035,.42,'#6d4a2d','wood');b.at(x,y-.2,.12,0,()=>b.box(0,0,0,.04,.28,.04,'#4b5358','metal'),1,.7)}
  b.window(1.4,2.95,.04,.85,1.05,{shutters:'#3f6b4c',sill:'#d8d2c0'});b.at(1.4,2.775,.24,-.2,()=>cat(b,0,0,0,0,'#3d3a3a'));b.at(-1.45,1.455,.24,.35,()=>cat(b,0,0,0,0,'#c98241'));cat(b,1.85,0,.45,-.9,'#8f8a82');
  b.box(-.75,-.3,.22,.5,.62,.3,'#b5663f','brick').box(-.75,.32,.22,.44,.02,.24,'#3a2a1d');for(let i=0;i<7;i++)ell(b,-.93+i*.06,.42+(i%2)*.05,.22+(i%3-1)*.06,.06,.08,.06,i%2?'#5f8a45':'#c2322b','leaf',6);
  b.text('Mäxli bitte\nnicht füttern.\nEr lügt.',.35,.62,.03,{size:.1,color:'#3a2a1d',bg:'#f3ecd6'});return b}},

{id:'wipkingen-fondue',title:'Minus two, plus Gruyère',caption:'Whoever loses the bread buys the next bottle. The balcony has four rules and this is all of them.',hint:'On Nordstrasse, warm light and a cloud of cheese one floor up.',...at(-748.5,-2295.4,2.69),r:8,build(kit){const b=make(kit),y=2.55;
  b.box(0,y-.14,.75,3.1,.14,1.5,'#cfc8b8','stone');for(const s of[-1,1])b.at(s*1.2,y-.62,.12,0,()=>b.box(0,0,0,.09,.8,.08,'#4b5358','metal'),1,.75);
  b.box(0,y,.04,1.0,2.05,.04,'#ffd79a','light');for(const s of[-1,0,1])b.box(s*.5,y,.07,.07,2.08,.06,'#f3f0e4','wood');
  for(let i=0;i<=22;i++)b.box(-1.5+i*3/22,y,1.44,.018,.92,.018,'#2f3a3f','metal');for(const s of[-1,1]){for(let i=0;i<9;i++)b.box(s*1.5,y,.1+i*.16,.018,.92,.018,'#2f3a3f','metal');b.box(s*1.5,y+.92,.72,.05,.04,1.46,'#2f3a3f','metal')}b.box(0,y+.92,1.44,3.05,.04,.05,'#2f3a3f','metal');
  b.cyl(0,y,.82,.34,.34,.03,'#4b5358','metal',16).cyl(0,y,.82,.03,.03,.9,'#4b5358','metal',8).cyl(0,y+.9,.82,.48,.48,.035,'#8a5c36','wood',24);
  b.cyl(0,y+.935,.82,.07,.09,.07,'#33373a','metal',12).cyl(0,y+.96,.82,.035,.03,.05,'#ffb23c','light',8).lathe(0,y+1.02,.82,[[.1,0],[.16,.05],[.17,.13],[.155,.13],[.14,.06]],'#b8322c','paint',20).cyl(0,y+1.1,.82,.15,.15,.02,'#f2cf62','paint',18);b.tube([[.16,y+1.1,.82],[.3,y+1.13,.82]],.02,'#b8322c','paint',6);
  person(b,-.85,y,.75,PI/2,{coat:'#a92b32',hat:'wool',hatCol:'#2461a8',scarf:'#f3f0e4',hands:[[-.18,1.12,.42],[.18,1.2,.5]]});person(b,.85,y,.75,-PI/2,{coat:'#2f6b45',hat:'wool',hatCol:'#e8b93a',scarf:'#a92b32',hair:'#caa15c',hands:[[-.18,1.12,.42],[.18,1.2,.5]]});
  for(const s of[-1,1]){b.tube([[s*.34,y+1.21,.82+s*.17],[s*.05,y+1.12,.82]],.007,'#c9ced0','metal',4);glass(b,s*.28,y+.935,.98)}b.box(.06,y+1.12,.8,.05,.05,.05,'#d9ab6a');b.box(-.22,y+.935,.62,.2,.1,.13,'#b27a3c');
  [[.02,1.45,.1],[.09,1.68,.075],[0,1.88,.05]].forEach(([x,h,r])=>ell(b,x,y+h-.06,.8,r,r*.8,r,'#e9eae6','matte',7));
  for(let i=0;i<12;i++)b.sphere(-1.45+i*.264,y+.86-Math.sin(i*PI/2.2)**2*.09,1.485,.026,['#ffd27a','#ff9d5c','#ffe9b8'][i%3],'light',6);
  // the lost bread, and who found it
  pigeon(b,.45,0,1.75,-1.9);pigeon(b,-.1,0,1.9,1.4,'#9a948c');b.box(.2,.0,1.82,.07,.06,.07,'#d9ab6a').box(.2,.055,1.82,.075,.02,.075,'#f2cf62','paint');return b}},

{id:'wipkingen-coiffeur',title:'He will be with you shortly',caption:'Salon Schlummer: walk-ins welcome, tiptoeing preferred. The customer left in autumn.',hint:'A red-white-blue pole on Landenbergstrasse, and somebody snoring under it.',...at(-706.1,-2185.6,-2.17),r:7,build(kit){const b=make(kit);
  bay(b,2.5,1.9,1.35,.35,'#3f5a66','#e9dcc0',()=>{
   b.box(0,0,.65,2.36,.02,1.2,'#c9c2b2');for(let i=0;i<8;i++)for(let j=0;j<4;j++)if((i+j)%2)b.box(-1.03+i*.295,.022,.2+j*.29,.29,.008,.285,'#4a4f55');
   b.at(.25,.03,.6,-.35,()=>{b.cyl(0,0,0,.22,.24,.05,'#b9bdc0','metal',18).cyl(0,.05,0,.05,.05,.24,'#b9bdc0','metal',10).box(0,.28,.03,.52,.12,.5,'#a92b32','paint').box(0,.36,-.2,.48,.72,.1,'#a92b32','paint');for(const s of[-1,1])b.box(s*.27,.52,.02,.07,.05,.42,'#ece7d8','paint').box(s*.27,.38,.18,.03,.15,.03,'#b9bdc0','metal');
    b.at(0,-.1,-.02,0,()=>person(b,0,0,0,0,{sit:true,asleep:true,coat:'#f3f0e4',legs:'#2c3038',hair:'#3a2a1d',beard:'#3a2a1d',nod:.3,tilt:.28,hands:[[-.26,.66,.2],[.26,.66,.2]]}))});
   b.box(-.75,.75,.1,.62,.85,.03,'#c79a3a','gold').box(-.75,.8,.118,.52,.75,.012,'#bcd3d8','glass').box(-.75,.58,.18,.75,.04,.22,'#8a5c36','wood');['#2f7a4a','#d4a02c','#7fb0b8','#a92b32'].forEach((c,i)=>b.cyl(-1+i*.16,.62,.18,.03,.03,.11+i%2*.04,c,'paint',8).cyl(-1+i*.16,.73+i%2*.04,.18,.012,.012,.04,'#e9e6da','paint',6));
   cat(b,-.7,.03,.95,.4,'#c98241',{lie:true})});
  b.text('SALON SCHLUMMER',0,2.42,1.43,{size:.17,color:'#f3e3b8',bg:'#2c4048',weight:700});b.text('Bin grad zrugg',-.68,.62,1.37,{size:.075,color:'#3a2a1d',bg:'#f3ecd6'});
  b.box(1.45,1.25,.1,.05,.05,.2,'#4b5358','metal').cyl(1.45,.8,.22,.085,.085,.8,'#f3f0e4','paint',18).dome(1.45,1.6,.22,.1,'#c79a3a','gold',14).cyl(1.45,.74,.22,.1,.09,.07,'#c79a3a','gold',14);
  for(const[c,o]of[['#c2322b',0],['#2461a8',PI]])b.tube(Array.from({length:25},(_,i)=>[1.45+Math.cos(o+i*.52)*.078,.84+i*.031,.22+Math.sin(o+i*.52)*.078]),.024,c,'paint',5,true);
  [['z',.95,2.62,.16],['Z',1.12,2.8,.22],['Z',1.34,3.02,.3]].forEach(([t,x,y,s])=>b.text(t,x,y,1.2,{size:s,color:'#3f5a66',weight:700}));return b}},

{id:'wipkingen-fuchs',title:'Collection night',caption:'Zurich’s white Züri-Säcke cost money, so foxes read the date on the calendar and arrive the evening before.',hint:'On Hönggerstrasse, somebody orange is checking the rubbish for errors.',...at(-799.9,-1938.4,2.64,.8),r:7,build(kit){const b=make(kit),F='#c8622a',w='#f3ece0';
  const bag=(x,y,z,s,t)=>b.at(x,y,z,t,()=>{b.lathe(0,0,0,[[.0,0],[.2,.02],[.27,.14],[.26,.3],[.17,.44],[.05,.52],[.09,.6],[.04,.6]],'#f1f2f0','paint',12);b.at(0,.515,0,0,()=>b.torus(0,0,0,.05,.016,'#2461a8','paint',10),1,PI/2);b.text('Züri-Sack',0,.25,.275,{size:.09,color:'#2461a8',weight:700})},s);
  bag(-.95,0,.35,1.05,.2);bag(-.4,0,.25,1,-.2);bag(-.68,.42,.3,.88,.05);b.at(.12,.24,.55,.4,()=>{b.at(0,0,0,0,()=>bag(0,0,0,.95,0),1,1.25)});
  b.box(1.35,.06,.2,.62,.95,.62,'#3f6b4c','paint');b.at(1.35,1.02,-.06,0,()=>b.box(0,0,.3,.68,.05,.7,'#345a40','paint'),1,-.55);for(const s of[-1,1])b.at(1.35+s*.27,.1,-.1,0,()=>b.cyl(0,-.03,0,.1,.1,.06,'#22262a','matte',14),1,0,PI/2);b.text('BIO',1.35,.6,.515,{size:.17,color:'#f3ece0',weight:700});
  // fox, standing, nose in business
  b.at(.35,0,1.25,-1.15,()=>{ell(b,0,.38,0,.115,.125,.29,F);ell(b,0,.33,.1,.09,.1,.17,w);ell(b,0,.45,.27,.075,.1,.1,F);ell(b,0,.55,.37,.085,.075,.09,F);ell(b,0,.52,.4,.075,.045,.08,w);b.at(0,.525,.43,0,()=>b.cone(0,0,0,.045,.15,F,'matte',8),1,PI/2+.1);b.sphere(0,.515,.575,.018,'#15110f','paint',7);
   for(const s of[-1,1]){b.at(s*.055,.6,.34,0,()=>b.cone(0,0,0,.036,.11,'#2a1c18','matte',6),1,0,-s*.2);b.sphere(s*.04,.575,.44,.012,'#e8b93a','light',6);for(const z of[-.18,.19])b.cyl(s*.065,.0,z,.022,.032,.34,'#2a1c18','matte',7)}
   b.tube([[0,.4,-.25],[.03,.33,-.42],[.05,.25,-.55]],.05,F,'matte',8,true);ell(b,.05,.25,-.55,.075,.075,.17,F);ell(b,.06,.21,-.7,.05,.05,.09,w)});
  b.box(-.2,0,1.3,.24,.05,.2,'#d8c08a').box(-.2,.05,1.3,.2,.02,.16,'#c79a3a');b.tube([[-.45,.03,1.05],[-.4,.05,1.1],[-.33,.03,1.08]],.03,'#e8c23a','matte',6);b.tube([[.8,.02,1.05],[.92,.03,1.1]],.008,'#e9e6da','matte',4);ell(b,.79,.035,1.04,.03,.02,.025,'#e9e6da');
  // the calendar he works from
  b.box(-.7,1.25,-.72,.72,.62,.03,'#f3ecd6');b.box(-.7,1.75,-.7,.72,.12,.02,'#2461a8');b.text('ABFUHR',-.7,1.81,-.685,{size:.09,color:'#fff',weight:700});for(let i=0;i<7;i++)for(let j=0;j<4;j++)b.box(-.97+i*.09,1.3+j*.105,-.7,.07,.08,.012,i===3?(j===1?'#c8622a':'#e8b93a'):'#d8d2c0');return b}},
];

// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
[-651.3,-2237.3,-1.87,'Kafi Schlaufe','Café','#2461a8',C,'#e6ecf4'],[-654.7,-2226.3,-1.87,'Prellbock','Beiz','#7a2f2a',C],[-659.4,-2212.2,-1.88,'Velo Röschi','Velowerkstatt','#e8b93a','#22262e'],
[-687.7,-2204.7,2.89,'Beck Gipfeltreffen','Bäckerei','#8a5426','#fbe9c2','#f1dfb4'],[-713.4,-2211.2,2.9,'Blueme Chrut & Rüebli','Blumen','#3f6b4c',C,'#dfe9d6'],[-728.3,-2215,2.9,'Läseratte','Buchhandlung','#2d3b52','#f1d9a0'],[-745.5,-2240,-.25,'Nonna Pinuccia','Pastificio','#2f6b45',C,'#c2322b'],[-786.3,-2229.6,2.9,'Zum goldige Chnopf','Schneiderei','#5b2f4a','#e9c15c'],[-770.4,-2246.3,-.24,'Chinderchischte','Kinderkleider','#d98a4a','#fff'],
[-680.5,-2262.6,2.69,'Nordlicht','Bar','#16283a','#9fe0d0'],[-684.9,-2284.8,-.45,'Chäs Loch','Käserei','#e9c15c','#3a2414','#f6e7b0'],[-669.3,-2277.3,-.45,'Kiosk Letschti Minute','Kiosk','#c2322b','#fff'],[-700.3,-2272.3,2.69,'Addis Stübli','Äthiopische Küche','#2f7a4a','#f4d64a'],[-725.2,-2284.2,2.69,'Vinyl Kratzer','Schallplatten','#1d1d22','#e8622a'],[-735.5,-2309.2,-.45,'Optik Durchblick','Optiker','#f3f0e4','#23407a'],
[-760,-2301,2.69,'Tierpraxis Pfötli','Tierarzt','#6f9a8a','#fff'],[-814.5,-2327.3,2.69,'Coiffeur Scheitel','Coiffeur','#d9d2e4','#4a2f5c'],[-832.6,-2336.1,2.69,'Drogerie Salbei','Drogerie','#7f9a6a','#fff'],[-960.9,-2418.5,-.41,'Schuhmacher Absatz','Schuhmacher','#4a3020','#e9c15c'],[-988.8,-2430.4,-.4,'Istanbul Market','Lebensmittel','#a92b32','#fff','#f3f0e4'],[-1041.4,-2430.2,2.77,'Quartierlädeli Tante Emmi','Lebensmittel','#2f6b45','#fbe9c2','#e8e0c4'],[-1067.6,-2440.1,2.78,'Waschsalon Schleudertrauma','Waschsalon','#5fa3c4','#fff'],
[-673.6,-2195,1.86,'Glacé Chugelrund','Gelateria','#f2c9cf','#7a2f46','#f8e6e8'],[-679.4,-2134.8,1.23,'Atelier Lehmpfote','Keramik','#b5663f',C],[-703.2,-2067.9,1.24,'Brocki Schatzchäller','Brockenhaus','#7a5233',C],[-746.5,-1969,1.14,'Yoga Limmatruhe','Yoga','#dfe6dc','#3f5a50'],
[-573.5,-2241.5,-.19,'Brezelwerk','Bäckerei','#5d3d25','#f1d9a0'],[-537.8,-2234.9,-.19,'Tasca do Zé','Portugiesische Küche','#23507a','#f4d64a','#e6ecf4'],[-537.5,-2210.4,2.95,'Papeterie Eselsohr','Papeterie','#c2622b','#fff'],[-503.9,-2228.3,-.24,'Pho Mittag','Vietnamesisch','#8c2a22','#f1d9a0'],
[-880.8,-2005,-.5,'Metzgerei Wurstzipfel','Metzgerei','#a3241f','#fff'],[-942.2,-2023.4,2.63,'Ruderclub-Stübli','Beiz','#2b4358',C],[-971.6,-2046,2.42,'Gitarren Saitensprung','Musikhaus','#3a2a1d','#e9a23c'],
[-1132.1,-2191.3,-.8,'Zum letschte Fährmaa','Restaurant','#2b4358','#f1d9a0','#d9cfb4'],[-1097.4,-2124.8,2.7,'Brugg-Imbiss','Imbiss','#e8622a','#fff'],[-1141.1,-2155,2.7,'Apotheke am Wasser','Apotheke','#2f7a4a','#fff'],[-1183.9,-2174,2.75,'Schlüssel Zwicky','Schlüsseldienst','#4b5358','#ffd23c'],[-1034.5,-2279,2.62,'Dorfbeiz Wibi','Beiz','#6b3a32','#f1d9a0']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-wipkingen',name:'Wipkingen',x:-984,z:-2309,finds,shops,lines:[
'Mir träffed eus am Röschi, wie immer.',
'Ich wohn nöd a de Rosegartestrass. Ich wohn dehinder, das isch öppis ganz anders.',
'Wotsch no abe a Letten? Ich ha s Badtuech scho aa.',
'Uf Züri? Mir sind doch scho Züri. Sit 1893!',
'Das isch kei Stutz, das isch Wipkinge.',
'Entschuldigung, ist das hier noch Wipkingen oder schon Höngg?',
'Die S-Bahn hält hier kürzer, als ich zum Einsteigen brauche.',
'Unter uns fliesst ein Bach. Hören Sie? Nein? Er ist sehr diskret.',
'Wir haben die Wohnung! Nur 214 andere waren an der Besichtigung.',
'You said it was a flat ride. You said Limmat, you said flat.',
'I came to see one apartment in 2016. I am still in the queue, but I like the bakery.',
'Is that a cat on a staircase? On the outside of the house?']};
