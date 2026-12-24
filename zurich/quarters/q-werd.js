// Werd: a river island without a river, two office towers, and a lot of housemates. Twelve scenes, 34 signs, 12 voices.
// Scenes stand with their back to a wall (z=0) and look to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,sausage,glass,table,crate,bay,plaque}from'./q-werd-figures.js';
/** place a scene on a wall point: wall x, wall z, wall heading */
const on=(x,z,ry,d=.25)=>({x:+(x+Math.sin(ry)*d).toFixed(2),z:+(z+Math.cos(ry)*d).toFixed(2),r:8,ry});
const board=(b,lines,x,y,z,w,h,o={})=>{b.box(x,y-h/2,z-.03,w,h,.04,o.bg||'#f4f0e2','wood');lines.forEach((s,i)=>b.text(s,x,y+h/2-(i+.5)*h/lines.length,z+.012,{size:o.size||.09,color:o.color||'#27323a',weight:600}))};
const gnome=(b,x,z,ry,hat,coat,sign,hold)=>b.at(x,0,z,ry,()=>{for(const s of[-1,1])ell(b,s*.06,.05,.03,.055,.05,.09,'#3a2a20');b.lathe(0,.06,0,[[.06,0],[.14,.03],[.145,.14],[.1,.28],[.05,.32]],coat,'paint',12).cyl(0,.17,0,.148,.148,.03,'#33261c','paint',12);
  ell(b,0,.42,0,.085,.085,.08,'#e2ad8c');ell(b,0,.34,.06,.08,.12,.05,'#f4f1ea');b.sphere(0,.41,.09,.022,'#d98a72','matte',7);for(const s of[-1,1])b.sphere(s*.035,.445,.073,.01,'#1c1a18','paint',5);b.cone(0,.46,-.01,.1,.27,hat,'paint',12);
  limb(b,[[-.12,.32,0],[-.17,.25,.06],[-.1,.22,.12]],.035,coat);limb(b,[[.12,.32,0],[.2,.34,.05],[.21,.42,.07]],.035,coat);b.sphere(.21,.43,.07,.035,'#e2ad8c','matte',7);
  if(sign){b.cyl(.21,.1,.08,.01,.01,.78,'#8a6a45','wood',6);b.box(.21,.8,.09,.56,.24,.015,'#f6f1e0');b.text(sign,.21,.92,.105,{size:.075,color:'#b3242b',weight:700})}if(hold)hold()});
const shield=(b,x,y,z,col,mark)=>b.slab([[x-.16,y+.4],[x+.16,y+.4],[x+.16,y+.16],[x+.09,y+.05],[x,y],[x-.09,y+.05],[x-.16,y+.16]],z,.03,col,'paint').box(x,y+.12,z+.04,.05,.22,.012,mark).box(x,y+.2,z+.042,.18,.05,.012,mark);
const wheel=(b,x,y,z,r)=>b.at(x,y,z,PI/2,()=>{b.torus(0,0,0,r,.022,'#1d1f21','matte',20).torus(0,0,0,r-.03,.008,'#c4c9cc','metal',18);for(let i=0;i<6;i++){const a=i*PI/6;b.tube([[Math.cos(a)*(r-.03),Math.sin(a)*(r-.03),0],[-Math.cos(a)*(r-.03),-Math.sin(a)*(r-.03),0]],.004,'#c4c9cc','metal',3)}});

const finds=[
{id:'werd-insel',title:'Werd, population 1',caption:'“Werd” is an old word for a river island. One resident is still waiting for the tide.',hint:'A palm tree on Werdstrasse. Yes, a palm tree.',...on(-891.7,193.1,.95),build(kit){const b=make(kit);
  b.at(0,0,1.0,0,()=>{b.cyl(0,-.1,0,1.2,1.2,.16,'#2f86b5','paint',28).torus&&b.at(0,.1,0,0,()=>b.torus(0,0,0,1.2,.1,'#f2c53a','paint',28),1,PI/2);b.at(0,.27,0,0,()=>b.torus(0,0,0,1.19,.09,'#f3efe2','paint',28),1,PI/2);b.cyl(0,.1,0,1.14,1.14,.1,'#5fb4d6','paint',28);
   ell(b,-.12,.18,-.1,.82,.24,.62,'#e6cf97','matte',14);
   const P=[[-.55,.3,-.3],[-.58,.9,-.32],[-.48,1.5,-.3],[-.3,2.05,-.26]];b.tube(P,.065,'#8a6540','wood',9,true);for(let i=0;i<8;i++){const a=i*PI/4+.2,c=Math.cos(a),s=Math.sin(a);const p=[[-.3,2.05,-.26],[-.3+c*.4,2.25,-.26+s*.3],[-.3+c*.85,2.02,-.26+s*.55]];for(let k=0;k<2;k++){const u=p[k],v=p[k+1],w0=k?.13:.03,w1=k?.01:.13;b.face([[u[0]-s*w0,u[1]-.03,u[2]+c*w0],[u[0],u[1]+.03,u[2]],[v[0],v[1]+.03,v[2]],[v[0]-s*w1,v[1]-.03,v[2]+c*w1]],'#3f8a45').face([[u[0],u[1]+.03,u[2]],[u[0]+s*w0,u[1]-.03,u[2]-c*w0],[v[0]+s*w1,v[1]-.03,v[2]-c*w1],[v[0],v[1]+.03,v[2]]],'#57a052').face([[v[0]-s*w1,v[1]-.03,v[2]+c*w1],[v[0],v[1]+.03,v[2]],[u[0],u[1]+.03,u[2]],[u[0]-s*w0,u[1]-.03,u[2]+c*w0]],'#357a3c').face([[v[0],v[1]+.03,v[2]],[v[0]+s*w1,v[1]-.03,v[2]-c*w1],[u[0]+s*w0,u[1]-.03,u[2]-c*w0],[u[0],u[1]+.03,u[2]]],'#357a3c')}}
   for(const[x,z]of[[-.24,-.16],[-.38,-.18],[-.28,-.36]])b.sphere(x,1.96,z,.07,'#6b4527','matte',9);
   person(b,.05,-.1,.02,.25,{sit:1,coat:'#f0ead8',legs:'#7b6a4c',beard:'#8a5a34',hair:'#8a5a34',skin:'#d99a72',shoe:'#d99a72',hands:[[-.12,1.12,.3],[.2,.66,.36]]});b.at(-.02,1.04,.4,.25,()=>b.cyl(0,0,0,.024,.03,.3,'#c49a3a','metal',10),1,PI/2-.1);
   b.at(.62,.24,.3,.4,()=>{b.at(0,0,0,0,()=>{b.lathe(0,-.12,0,[[.0,0],[.05,.01],[.05,.15],[.02,.2],[.02,.26]],'#7fb59a','glass',10).cyl(0,.0,0,.03,.03,.1,'#f3ecd6','matte',8)},1,0,PI/2)});
   // a rubber duck: the coastguard
   b.at(.62,.24,.75,.7,()=>{ell(b,0,0,0,.09,.07,.12,'#f4c51f','paint');ell(b,0,.11,.07,.06,.06,.06,'#f4c51f','paint');ell(b,0,.1,.13,.03,.012,.03,'#e2701f','paint',6);for(const s of[-1,1])b.sphere(s*.03,.13,.115,.01,'#111','paint',5)})});
  b.at(-1.35,0,.75,.25,()=>{b.box(0,-.3,0,.07,1.75,.07,'#8a6a45','wood');b.at(.06,1.18,.05,0,()=>board(b,['SIHL 200 m','(use a boat)'],0,0,0,.78,.34),1,0,.07)});return b}},

{id:'werd-turm',title:'Now serving: number 12',caption:'The two Werd towers have housed the city’s finance and social departments since 2004. Please take a number.',hint:'By the towers on Morgartenstrasse, someone has become part of the queue.',...on(-766.4,188.6,-.68),build(kit){const b=make(kit);
  b.box(0,.42,.42,1.9,.06,.42,'#9a6b3f','wood');for(const s of[-1,1])b.box(s*.8,-.4,.42,.06,.82,.38,'#3c4247','metal');
  person(b,-.45,0,.42,0,{sit:1,coat:'#6a6f76',legs:'#3b3f46',hair:'#d8d5cc',beard:'#dcd9d0',asleep:1,nod:.35,tilt:.12,hands:[[-.16,.7,.36],[.12,.7,.38]]});ell(b,-.45,.86,.66,.12,.34,.05,'#dcd9d0');b.at(-.33,.72,.82,.1,()=>{b.box(0,0,0,.16,.1,.004,'#ffffff');b.text('4893',0,.05,.006,{size:.06,color:'#1d1d22',weight:700})});
  // a spider has moved in between hat and wall
  b.at(-.98,1.5,.12,0,()=>{for(let i=0;i<6;i++){const a=-i*.32;b.tube([[0,0,0],[Math.cos(a)*.6,Math.sin(a)*.6,.1]],.004,'#e8ebec','matte',3)}for(const r of[.2,.35,.5]){const p=[];for(let i=0;i<6;i++){const a=-i*.32;p.push([Math.cos(a)*r,Math.sin(a)*r,r*.17])}b.tube(p,.004,'#e8ebec','matte',3)}b.sphere(.28,-.24,.07,.03,'#2a211c','matte',7)});
  cat(b,.4,.48,.45,.15,'#8b8f93',{lie:1});pigeon(b,-.95,0,1.0,.9);
  b.at(1.15,0,.5,-.2,()=>{b.cyl(0,-.3,0,.03,.03,1.35,'#8d969b','metal',10).cyl(0,-.02,0,.18,.2,.04,'#5b6368','metal',14);ell(b,0,1.18,0,.15,.16,.09,'#c9302c','paint',14);b.box(0,1.03,.09,.09,.02,.03,'#26282b').box(0,.92,.1,.07,.12,.004,'#ffffff');b.text('4894',0,.98,.106,{size:.032,color:'#1d1d22',weight:700})});
  b.box(0,2.15,.06,1.25,.5,.09,'#1d2226','metal');b.text('SCHALTER 1',-.27,2.4,.12,{size:.095,color:'#e6e9ea'});b.text('0012',.35,2.4,.12,{size:.24,color:'#ff5a3c',glow:true,weight:700});
  b.lathe(1.65,-.05,.3,[[.14,0],[.18,.34],[.16,.34]],'#a5552f','matte',14);for(let i=0;i<5;i++){const a=i*1.26;b.tube([[1.65,.28,.3],[1.65+Math.cos(a)*.14,.62,.3+Math.sin(a)*.12],[1.65+Math.cos(a)*.26,.36,.3+Math.sin(a)*.2]],.014,'#9a8646','matte',4,true)}return b}},

{id:'werd-morgarten',title:'Morgarten, second leg',caption:'In 1315 the Confederates surprised the Habsburg knights at Morgarten with rocks and logs. The rematch is over at supper time.',hint:'Something is about to roll on Morgartenstrasse.',...on(-823.8,190.2,2.81),build(kit){const b=make(kit);
  // the mountain: a ramp of crates and planks
  for(const[x,y]of[[-1.55,0],[-1.05,0],[-1.55,.42]])crate(b,x,y,.75,.46,.4,.7);b.at(-.62,.6,.75,0,()=>b.box(0,-.02,0,1.85,.04,.72,'#b98d55','wood'),1,0,-.42);b.box(-1.52,.82,.75,.6,.04,.74,'#5f9a4c');b.cone(-1.72,.86,.5,.13,.5,'#2f6b3f','matte',8);
  for(const[x,y,r]of[[-.95,.86,.085],[-.45,.63,.085],[.02,.43,.085],[.55,.1,.09]])b.at(x,y,.75,0,()=>{b.cyl(0,-.3,0,r,r,.6,'#8a6038','wood',10).cyl(0,-.306,0,r*.8,r*.8,.612,'#e3c08a','wood',10)},1,PI/2);
  b.at(-1.5,.86,.86,.9,()=>person(b,0,0,0,0,{coat:'#c2322b',legs:'#3a4d6b',hair:'#c79a55',hands:[[-.34,1.62,.1],[.34,1.62,.1]]}),.6);
  b.at(-1.98,0,.5,.1,()=>{b.cyl(0,-.1,0,.015,.015,1.9,'#8a6038','wood',6);b.box(.2,1.42,0,.38,.36,.012,'#c9302c').box(.2,1.57,.008,.22,.07,.012,'#fff').box(.2,1.49,.009,.07,.22,.013,'#fff')});
  // a very small knight on a hobby horse who has read the ending
  b.at(1.2,0,.85,-1.1,()=>{person(b,0,0,0,0,{coat:'#aab2b8',legs:'#8d969c',shoe:'#7c858b',hair:'#6b4b2c',hands:[[-.12,1.1,.28],[.22,1.45,.22]]});b.sphere(0,1.665,0,.15,'#b4bcc2','metal',14).box(0,1.62,.1,.2,.055,.075,'#15181a').cone(0,1.79,0,.03,.09,'#b4bcc2','metal',6);b.tube([[0,1.86,0],[0,1.98,-.06],[0,1.9,-.2]],.03,'#d4a22a','matte',6,true);
   b.tube([[0,.45,-.35],[-.03,1.08,.32]],.02,'#9a6b3f','wood',6);b.at(-.03,1.1,.34,0,()=>{ell(b,0,.06,.02,.07,.13,.09,'#7a4f2d');ell(b,0,.06,.14,.05,.055,.1,'#8a5d38');for(const s of[-1,1]){b.cone(s*.04,.16,0,.02,.07,'#7a4f2d','matte',5);b.sphere(s*.06,.09,.09,.012,'#111','paint',5)}});shield(b,.24,1.02,.3,'#c9302c','#f3efe2')},.72);
  b.at(1.75,1.62,.1,0,()=>board(b,['Habsburg 0 : 1 Schwyz','Rückspiel nach em Zvieri'],-.7,0,0,1.5,.32,{bg:'#2f4438',color:'#f1efe2',size:.085}));return b}},

{id:'werd-stauffacher',title:'He only wanted to swear an oath',caption:'Stauffacherstrasse was named in 1893 after Werner Stauffacher, one of the three men of the Rütli legend. Raise a hand here and a tram will stop.',hint:'On Stauffacherstrasse a man in a tunic has three fingers in the air.',...on(-648.2,15.9,1.81),build(kit){const b=make(kit);
  b.at(-.1,0,1.0,0,()=>{person(b,0,0,0,-.1,{coat:'#6d4a2a',legs:'#c9b58a',hair:'#6b4a2e',beard:'#6b4a2e',shoe:'#4a2f1c',hands:[[-.34,1.83,.12],[.3,1.05,.2]]});b.lathe(0,.62,0,[[.25,0],[.2,.22],[.17,.3]],'#6d4a2a','matte',14).cyl(0,.9,0,.182,.182,.05,'#2f2118','matte',14);for(let i=-1;i<2;i++)b.tube([[-.35+i*.018,1.86,.09],[-.37+i*.04,1.98,.085]],.012,'#dba987','matte',5);
   ell(b,0,1.8,-.02,.16,.06,.15,'#3f5636');b.tube([[.1,1.82,0],[.2,1.98,-.1],[.26,1.95,-.2]],.014,'#f1ece0','matte',5,true);
   // halberd in the other hand
   b.cyl(.33,0,.18,.018,.018,2.15,'#8a6038','wood',7);b.slab([[.35,1.9],[.55,1.84],[.6,2.0],[.54,2.14],[.35,2.08]],.17,.016,'#c3cbd0','metal').cone(.33,2.13,.18,.03,.35,'#c3cbd0','metal',6)});
  // the stop he has invented by accident
  b.at(1.15,0,.75,-.15,()=>{b.cyl(0,-.3,0,.03,.03,2.7,'#5e676c','metal',10);b.box(0,2.05,.03,.62,.34,.03,'#1f4f9c','paint');b.text('Rütli',0,2.27,.05,{size:.13,color:'#fff',weight:700});b.text('1291 · alle 7 Min.',0,2.12,.05,{size:.055,color:'#fff'});b.box(0,1.15,.03,.34,.5,.02,'#f2f3f1');for(let i=0;i<6;i++)b.box(0,1.22+i*.065,.045,.26,.012,.004,'#8d979c');b.text('Fahrplan',0,1.6,.045,{size:.04,color:'#1f4f9c',weight:700})});
  person(b,-1.15,0,.7,.5,{coat:'#d9a62c',legs:'#33405a',hair:'#2f2622',hands:[[-.25,.88,.08],[.14,1.28,.3]]});b.at(-1.0,1.25,1.05,.5,()=>b.box(0,0,0,.075,.15,.012,'#1b1e21','paint').box(0,.01,-.008,.066,.13,.004,'#a9d4ee','light'));
  b.at(-1.55,0,1.0,.4,()=>{b.lathe(0,0,0,[[.16,0],[.2,.05],[.21,.34],[.17,.36]],'#dcd3bd','matte',10);b.tube([[-.1,.33,0],[-.07,.55,0],[.07,.55,0],[.1,.33,0]],.012,'#b5a98d','matte',5);b.cyl(.05,.28,0,.035,.035,.32,'#d9a05a','matte',8)});return b}},

{id:'werd-kirche',title:'Gargoyle, self-portrait',caption:'St. Peter und Paul, finished in 1874, was the first Catholic church built in Zurich since the Reformation. The mason had waited a while.',hint:'Tap, tap, tap across from the pointed windows in Werdstrasse.',...on(-780.6,75.3,.30),build(kit){const b=make(kit),s='#cfc4a8';
  b.at(.35,0,.85,-.35,()=>{b.box(0,-.2,0,.7,.75,.6,'#8d683f','wood');b.box(0,.55,0,.5,.16,.46,s,'stone');ell(b,0,.9,0,.19,.24,.18,s,'stone',14);ell(b,0,.86,.17,.12,.08,.1,s,'stone');ell(b,0,.77,.15,.1,.05,.09,'#a99c80','stone');for(const k of[-1,1]){b.at(k*.15,1.05,0,0,()=>b.cone(0,0,0,.06,.2,s,'stone',6),1,0,-k*.7);ell(b,k*.075,.97,.15,.035,.035,.02,'#8e8268','stone',8);b.face([[k*.12,.8,-.1],[k*.5,1.2,-.2],[k*.52,.9,-.16],[k*.36,.72,-.12]],'#bfb394','stone').face([[k*.36,.72,-.13],[k*.52,.9,-.17],[k*.5,1.2,-.21],[k*.12,.8,-.11]],'#bfb394','stone')}ell(b,0,.9,.27,.035,.045,.035,s,'stone',8);b.tube([[0,.76,.22],[.0,.7,.31]],.022,'#b98f86','matte',6)});
  person(b,-.62,0,.72,.95,{coat:'#e6dfcc',legs:'#5a5346',hair:'#b7afa2',beard:'#b7afa2',apron:'#8a6a45',hat:'felt',hatCol:'#e9e3d2',hands:[[-.05,1.18,.5],[.32,1.35,.32]]});
  b.at(-.18,1.1,1.02,0,()=>{b.tube([[-.05,.06,-.05],[.16,-.06,-.02]],.013,'#7d868c','metal',6)});b.at(-.26,1.36,.62,.6,()=>{b.tube([[0,-.1,0],[.05,.16,.02]],.014,'#8a6038','wood',6);b.lathe(.06,.14,.02,[[.045,0],[.065,.03],[.06,.13],[.04,.15]],'#a5763f','wood',9)});
  // the plan: a gothic front pinned to the wall
  b.at(1.35,1.0,.05,0,()=>{b.box(0,0,0,.8,1.2,.03,'#e9dfc2');const L=(p,r=.008)=>b.tube(p.map(q=>[q[0],q[1],.026]),r,'#3a5470','matte',4);L([[-.3,.08],[-.3,.55],[-.12,.72],[-.12,.86],[0,1.14],[.12,.86],[.12,.72],[.3,.55],[.3,.08],[-.3,.08]]);L([[-.07,.08],[-.07,.26],[0,.36],[.07,.26],[.07,.08]]);for(const x of[-.2,.2])L([[x-.04,.2],[x-.04,.4],[x,.47],[x+.04,.4],[x+.04,.2],[x-.04,.2]],.006);L([[0,1.14],[0,1.19]]);b.text('1874',.27,1.08,.022,{size:.07,color:'#8c3a2c',font:'Georgia,serif'})});
  const r=kit.rng('chips');for(let i=0;i<22;i++)b.at(-.2+r()*1.1,.0,1.1+r()*.6,r()*3,()=>b.box(0,0,0,.03+r()*.05,.03,.04,s,'stone'));
  b.lathe(-1.3,0,.7,[[.13,0],[.17,.27],[.15,.27],[.12,.05]],'#8d969b','metal',14);cat(b,-1.3,.22,.68,.5,'#e9e2d2',{white:'#ffffff'});return b}},

{id:'werd-bahn',title:'The last train was in 1927',caption:'Trains once ran through here at street level. They were sunk into the cutting, opened in 1927. Nobody told the gatekeeper.',hint:'A red-and-white barrier with no railway, near the Zweierstrasse bridge.',...on(-1064.6,110.1,-2.47),build(kit){const b=make(kit);
  b.at(-.2,0,1.75,0,()=>{b.box(1.35,-.3,0,.22,1.35,.24,'#4c5459','metal');b.at(1.35,.95,0,0,()=>{for(let i=0;i<10;i++)b.box(-.18-i*.28,-.045,.0,.28,.09,.07,i%2?'#f3efe6':'#c9302c','paint');b.box(.32,-.12,0,.32,.26,.2,'#3b4145','metal')},1,0,-.06);b.box(-1.5,-.3,0,.09,1.38,.09,'#c9ced1','metal')});
  person(b,-.75,0,1.0,.1,{coat:'#24344f',legs:'#24344f',hair:'#c9c5bb',beard:'#d6d2c8',hands:[[-.42,1.42,.22],[.24,1.12,.27]]});b.cyl(-.75,1.72,1.0,.115,.125,.09,'#24344f','matte',14).box(-.75,1.72,1.13,.18,.015,.1,'#15181a').cyl(-.75,1.755,1.0,.127,.127,.025,'#c9302c','matte',14);for(let i=0;i<4;i++)b.sphere(-.735,1.0+i*.11,1.19-i*.004,.014,'#d9b24a','metal',6);
  b.cyl(-1.19,1.28,1.2,.012,.012,.62,'#8a6038','wood',6);b.face([[-1.19,1.6,1.2],[-1.62,1.55,1.24],[-1.6,1.86,1.2],[-1.19,1.9,1.2]],'#c9302c').face([[-1.19,1.9,1.19],[-1.6,1.86,1.19],[-1.62,1.55,1.23],[-1.19,1.6,1.19]],'#c9302c');b.cyl(-.5,1.08,1.29,.045,.045,.02,'#d9b24a','metal',14);
  // his hut, his geraniums and his long coffee
  b.at(.75,0,.55,0,()=>{b.box(0,-.4,0,1.15,2.35,.8,'#7a5836','wood');for(let i=0;i<7;i++)b.box(-.5+i*.166,-.4,.405,.02,2.3,.02,'#64472b','wood');b.gable(0,1.95,0,1.15,.4,.8,'#6b3a2c','tile',.14,'#7a5836');b.window(.22,1.0,.42,.42,.5,{frame:'#efe9da'});b.box(-.28,-.1,.42,.42,1.75,.03,'#3f5a44','wood').sphere(-.13,.85,.45,.022,'#d9b24a','metal',7);b.box(.22,.84,.5,.5,.1,.14,'#6b4a2c','wood');for(let i=0;i<9;i++)b.sphere(.02+i*.05,.98+(i%3)*.03,.52,.04,i%3?'#d2353a':'#3f7f42','matte',6);b.text('POSTEN 1',0,1.78,.425,{size:.13,color:'#f1ead6',bg:'#23407a'})});
  b.at(-1.75,1.55,.05,0,()=>board(b,['Nächster Zug:','bald'],0,0,0,.85,.4,{size:.12}));b.at(-1.75,0,.6,.3,()=>{b.cyl(0,0,0,.13,.15,.05,'#26282b','metal',12).cyl(0,.05,0,.09,.09,.17,'#ffd27a','light',10).cone(0,.22,0,.13,.1,'#26282b','metal',12);b.torus(0,.34,0,.06,.009,'#26282b','metal',12)});return b}},

{id:'werd-conzett',title:'Proof read by the cat',caption:'Verena-Conzett-Strasse honours a paper-mill supervisor’s daughter who led Swiss women workers, then rescued a failing print shop.',hint:'Fresh ink on Verena-Conzett-Strasse, and paw prints.',...on(-807,269.9,-2.25),build(kit){const b=make(kit),c='#2d3a38',r=kit.rng('ink');
  // hand press
  b.at(-.35,0,.65,0,()=>{for(const s of[-1,1]){b.box(s*.42,-.3,0,.1,2.0,.14,c,'metal');b.sphere(s*.42,1.76,0,.07,'#c9a03a','gold',10);b.box(s*.42,-.05,.1,.16,.1,.7,c,'metal')}b.box(0,1.5,0,.94,.16,.16,c,'metal').box(0,.72,.15,.7,.07,1.0,c,'metal').cyl(0,1.18,0,.05,.05,.35,'#b9bfc2','metal',10).box(0,1.1,0,.56,.08,.46,c,'metal');b.tube([[0,1.32,.02],[.3,1.32,.3],[.62,1.3,.34]],.02,'#b9bfc2','metal',7);b.at(.66,1.3,.34,0,()=>b.cyl(0,-.06,0,.028,.028,.14,'#8a6038','wood',8));b.box(0,.79,.32,.5,.02,.52,'#f6f1e0');for(let i=0;i<7;i++)b.box(0,.813,.5-i*.055,.38-(i%3)*.06,.003,.018,'#33302c');b.text('ANNO 1898',0,1.58,.09,{size:.07,color:'#e3b545',font:'Georgia,serif'})});
  person(b,.55,0,.6,-.45,{coat:'#5a3f55',legs:'#2b2a33',hair:'#4a3a30',apron:'#e9e3d2',hands:[[-.3,1.28,.22],[.24,1.1,.3]]});b.lathe(.55,0,.6,[[.3,.03],[.24,.5],[.165,.92]],'#463248','matte',14);b.sphere(.55,1.79,.52,.07,'#4a3a30','matte',9);
  // the washing line of drying pages
  b.tube([[-1.9,2.15,.12],[0,2.06,.12],[1.9,2.15,.12]],.006,'#e9e3d2','matte',4);for(let i=0;i<6;i++){const x=-1.6+i*.6;b.box(x,1.62,.13,.34,.46,.006,'#f6f1e0');b.box(x,2.05,.14,.02,.06,.03,'#b98d55','wood');if(i===2||i===4){for(let k=0;k<4;k++){const px=x-.09+(k%2)*.13,py=1.7+k*.09;ell(b,px,py,.135,.022,.018,.004,'#1d1d22');for(let j=-1;j<2;j++)b.sphere(px+j*.017,py+.026,.136,.007,'#1d1d22','matte',5)}}else{b.box(x,1.95,.135,.24,.05,.004,'#a92b32');for(let k=0;k<5;k++)b.box(x-(k%2)*.02,1.68+k*.05,.135,.26-(k%2)*.04,.014,.004,'#6b665d')}}
  for(let i=0;i<9;i++)b.box(1.35+(r()-.5)*.03,i*.055,.55,.5,.05,.36,i%3?'#f3ecd9':'#e4dac0');b.box(1.35,.5,.55,.52,.008,.05,'#a5763f').box(1.35,.5,.55,.05,.009,.38,'#a5763f');cat(b,1.35,.51,.55,-.35,'#26282c',{white:'#f4f4f0'});
  for(let i=0;i<7;i++)b.sphere(.9-i*.17+(i%2)*.04,.004,1.25+(i%2)*.09,.022,'#1d1d22','matte',5);return b}},

{id:'werd-gnome',title:'Eight-hour garden!',caption:'The garden gnomes of Gartenhofstrasse demand shorter shifts, softer lawns and an end to the wheelbarrow.',hint:'Look down on Gartenhofstrasse. The crowd is forty centimetres tall, but loud.',...on(-904.8,87.9,-1.18),build(kit){const b=make(kit);
  gnome(b,-1.0,1.0,.15,'#c9302c','#2f5f9c','STREIK!');gnome(b,-.35,.75,-.1,'#e0a52a','#3f7a44','8 STUND');gnome(b,.35,1.05,.1,'#2f7a4a','#a92b32','MEH MOOS');gnome(b,1.0,.72,-.2,'#c9302c','#6b4a82','RASE = PAUSE');
  gnome(b,-.68,1.38,.3,'#c9302c','#d4722c',0,()=>{b.at(-.02,.34,.17,0,()=>b.cone(0,0,0,.075,.2,'#f3efe2','paint',12),1,-PI/2)});gnome(b,.75,1.42,-.25,'#2456a6','#c9a03a',0,()=>{b.cyl(0,.16,.16,.1,.1,.12,'#c9302c','paint',14).cyl(0,.28,.16,.103,.103,.015,'#f3efe2','matte',14)});gnome(b,0,1.5,0,'#c9302c','#4a8a86');
  b.at(1.55,0,1.1,-.6,()=>{b.at(0,.16,0,0,()=>{b.box(0,0,0,.4,.03,.3,'#3f7a44');for(const s of[-1,1]){b.box(s*.2,.0,0,.02,.16,.3,'#3f7a44').box(0,0,s*.15,.4,.16,.02,'#3f7a44');b.tube([[-.15,.02,s*.13],[-.55,.12,s*.13]],.014,'#8a6038','wood',5)}b.at(.27,-.06,0,PI/2*0,()=>b.torus(0,0,0,.08,.022,'#1d1f21','matte',14))},1,0,-.5)});
  b.lathe(-1.6,0,.8,[[.1,0],[.13,.03],[.12,.12],[.07,.2],[0,.23]],'#6e8a4f','matte',12);ell(b,-1.6,.11,.95,.05,.045,.06,'#8aa35f');for(const s of[-1,1])b.sphere(-1.6+s*.03,.13,1.0,.008,'#111','paint',5); // the hedgehog's cousin: a tortoise as strike steward
  b.at(0,1.25,.05,0,()=>{b.box(0,0,0,2.5,.42,.025,'#b3242b');b.text('ZWERGE ALLER GÄRTEN,',0,.3,.03,{size:.13,color:'#fff3cf',weight:700});b.text('VEREINIGT EUCH!',0,.12,.03,{size:.13,color:'#fff3cf',weight:700})});return b}},

{id:'werd-waschtag',title:'Laundry day is Thursday',caption:'In a Swiss block the washing plan is law. It is Wednesday.',hint:'A small domestic crisis in Grüngasse, spinning at 1400.',...on(-858.9,62.1,-.71),build(kit){const b=make(kit);
  b.at(-.5,0,.42,0,()=>{b.box(0,0,0,.66,.92,.62,'#f2f4f3','paint');b.torus(0,.44,.315,.2,.035,'#b9c0c4','metal',24);b.at(0,.44,.312,0,()=>b.cyl(0,0,0,.18,.18,.012,'#6fa9c4','paint',24),1,PI/2);for(const[x,y,c]of[[-.06,.4,'#c9302c'],[.07,.42,'#e3b545'],[0,.52,'#3f7a44']])ell(b,x,y,.33,.06,.05,.02,c);b.box(0,.78,.315,.6,.1,.012,'#d5dadc');b.sphere(.2,.83,.33,.03,'#6b7378','metal',10).box(-.15,.8,.325,.16,.05,.006,'#ff7a3c','light');
   const r=kit.rng('foam');for(let i=0;i<34;i++){const a=r()*6.3,q=r()*.6;b.sphere(Math.cos(a)*q,.02+r()*.12*(1-q),.5+Math.abs(Math.sin(a))*q,.05+r()*.07,'#f7fbfd','matte',7)}});
  cat(b,-.5,.92,.42,.2,'#d08a3e');
  person(b,.45,0,.75,.35,{coat:'#d98aa0',legs:'#d98aa0',hair:'#8a5a7a',shoe:'#e9d5da',hands:[[-.36,1.0,.1],[.36,1.0,.1]]});b.lathe(.45,.25,.75,[[.24,0],[.2,.4],[.17,.7]],'#d98aa0','matte',14);for(let i=0;i<9;i++)b.at(.45+Math.cos(i*.7)*.09,1.72+(i%3)*.035,.73+Math.sin(i*.7)*.08,0,()=>b.cyl(-.0,-.03,0,.028,.028,.06,i%2?'#6bb0c9':'#e8c24a','paint',8),1,0,PI/2);
  person(b,1.35,0,.85,-.7,{coat:'#4d6a52',legs:'#4a4038',bald:1,hands:[[-.18,1.35,.36],[.26,.92,.06]]});for(const s of[-1,1])b.torus(1.26+s*.04,1.665,.95,.026,.006,'#26282b','metal',10);
  b.at(-.5,1.85,.06,0,()=>{board(b,['WASCHPLAN','Mo Frau Hug','Di Familie Keller','Mi Herr Frei','Do Frau Lang','So NIE!'],0,0,0,.85,.78,{size:.085});b.torus(.0,-.065,.03,.27,.008,'#c9302c','paint',24)});
  b.tube([[.35,2.25,.1],[1.1,2.18,.1],[1.9,2.25,.1]],.006,'#d9d4c6','matte',4);[['#c9302c',.5],['#3f7a9c',.8],['#e3b545',1.1],['#7a9a5a',1.4],['#6b4a82',1.7]].forEach(([c,x],i)=>{b.box(x,1.98,.11,.09,.22,.02,c);b.box(x+.035,1.92,.11,.16,.08,.021,c);b.box(x,2.17,.115,.02,.07,.03,'#b98d55','wood')});return b}},

{id:'werd-jass',title:'Four players, one tail',caption:'Jass needs four. Bello follows suit, but his face gives everything away.',hint:'A card table in Freyastrasse. Nobody will look up.',...on(-979.4,180.9,2.24),build(kit){const b=make(kit);
  b.at(0,0,1.05,0,()=>{b.cyl(0,-.1,0,.05,.05,.8,'#3c4247','metal',10).cyl(0,-.03,0,.26,.28,.04,'#3c4247','metal',16).cyl(0,.7,0,.52,.52,.04,'#8d683f','wood',24);b.box(0,.742,0,.62,.012,.62,'#3f7a55');
   const S=['#c9302c','#e3b545','#3f7a44','#8a6038'];for(let i=0;i<4;i++)b.at(Math.sin(i*1.57)*.1,.756+i*.003,Math.cos(i*1.57)*.1,i*1.5+.2,()=>{b.box(0,0,0,.09,.003,.14,'#f8f4e6');b.cyl(0,.003,.02,.022,.022,.002,S[i],'paint',10);b.cyl(0,.003,-.03,.016,.016,.002,S[i],'paint',10)});
   glass(b,.36,.742,.16);glass(b,-.34,.742,-.2,'#a92b45');b.at(-.3,.76,.24,.4,()=>{b.box(0,0,0,.2,.012,.14,'#26302d').box(0,.012,.0,.13,.002,.008,'#eee').box(-.02,.012,.03,.08,.002,.008,'#eee')})});
  const fan=(x,y,z,ry)=>b.at(x,y,z,ry,()=>{for(let i=-2;i<3;i++)b.at(i*.028,0,i*.003,0,()=>{b.box(0,0,0,.075,.12,.004,'#f8f4e6');b.box(0,.01,-.004,.064,.1,.003,'#2f5f9c')},1,0,-i*.2)});
  const stool=(x,z)=>b.cyl(x,.4,z,.18,.18,.05,'#a5763f','wood',14).cyl(x,-.1,z,.03,.05,.5,'#3c4247','metal',8);
  stool(-.95,1.05);person(b,-.95,0,1.05,PI/2,{sit:1,coat:'#7a3f4a',legs:'#4a4a52',hair:'#e0ddd4',hands:[[-.12,1.0,.4],[.1,1.0,.4]],scarf:'#d9c27a'});fan(-.53,1.0,1.05,-PI/2);
  stool(.95,1.05);person(b,.95,0,1.05,-PI/2,{sit:1,coat:'#3f5a73',legs:'#3a352e',hair:'#777',beard:'#8a857c',hat:'felt',hands:[[-.12,1.0,.4],[.1,1.0,.4]]});fan(.53,1.0,1.05,PI/2);
  stool(0,.2);person(b,0,0,.2,0,{sit:1,coat:'#c98a2c',legs:'#2f3a4a',hair:'#2a2220',hands:[[-.12,1.02,.38],[.1,1.02,.38]]});fan(0,1.02,.62,PI);
  // Bello, on the fourth stool, seen from behind
  b.at(.0,0,1.95,PI,()=>{b.cyl(0,.4,0,.2,.2,.05,'#a5763f','wood',14).cyl(0,-.1,0,.03,.05,.5,'#3c4247','metal',8);const c='#a8713c';ell(b,0,.62,-.04,.15,.19,.16,c);ell(b,0,.78,.06,.12,.18,.11,c);ell(b,0,1.02,.09,.11,.105,.11,c,'matte',12);ell(b,0,.99,.2,.055,.05,.08,'#ecdcc0');b.sphere(0,1.015,.275,.02,'#1d1a18','paint',7);for(const s of[-1,1]){ell(b,s*.115,.99,.06,.03,.1,.05,'#6b4322');b.sphere(s*.045,1.06,.18,.013,'#1a1614','paint',6);limb(b,[[s*.08,.78,.12],[s*.1,.74,.26],[s*.06,.84,.36]],.035,c)}b.tube([[0,.52,-.16],[.12,.55,-.34],[.2,.78,-.38]],.028,c,'matte',6,true);b.at(0,.91,.07,0,()=>b.torus(0,0,0,.1,.018,'#c9302c','paint',14),1,PI/2)});fan(0,.9,1.52,0);
  b.at(1.65,1.55,.06,0,()=>board(b,['STÖCK, WIIS, STICH','Füdlibürger 157','Bello 1203'],0,0,0,.95,.5,{bg:'#26302d',color:'#eceadf',size:.09}));return b}},

{id:'werd-chatzeleiterli',title:'Third floor, no lift',caption:'Cat ladders zigzag up house fronts all over Swiss cities. This tenant is stuck behind slower traffic.',hint:'Look up a wall in Hallwylstrasse: rush hour on eight centimetres.',...on(-667.9,185.8,.91),build(kit){const b=make(kit),w='#b98d55';
  const P=[[1.25,.05],[-1.15,1.25],[1.15,2.45],[-.35,3.2]];for(let i=1;i<P.length;i++){const[a,c]=[P[i-1],P[i]],l=Math.hypot(c[0]-a[0],c[1]-a[1]),an=Math.atan2(c[1]-a[1],c[0]-a[0]);b.at((a[0]+c[0])/2,(a[1]+c[1])/2,.3,0,()=>{b.box(0,-.015,0,l,.03,.2,w,'wood');const n=Math.floor(l/.16);for(let k=0;k<n;k++)b.box(-l/2+.1+k*.16,.015,0,.025,.018,.2,'#8d683f','wood')},1,0,an)}
  for(const[x,y]of P.slice(1)){b.box(x,y-.03,.26,.5,.04,.4,w,'wood');b.tube([[x,y-.05,.42],[x,y-.32,.06]],.014,'#4c5459','metal',5)}
  // the open window at the top with somebody calling
  b.at(-.75,2.95,.03,0,()=>{b.box(0,0,0,.95,1.15,.05,'#40312a');b.box(0,.02,.03,.8,1.08,.03,'#ffd79a','glow');for(const s of[-1,1])b.box(s*.44,0,.06,.07,1.15,.08,'#f1ece0','wood');b.box(0,1.1,.06,.95,.07,.08,'#f1ece0','wood').box(0,-.06,.12,1.05,.07,.24,'#d9d2c0','stone');b.at(0,-.72,.1,0,()=>person(b,.0,0,0,.35,{coat:'#7fa8a0',hair:'#e6e2d8',legs:'#40312a',hands:[[-.2,.83,.17],[.3,1.2,.28]]}));b.box(.32,.45,.42,.09,.05,.09,'#d5dadc','metal')});
  const slope=an=>an;cat(b,-.35,3.2,.36,PI/2,'#26282c',{white:'#f4f4f0'});
  const at=(i,t,ry,col)=>{const a=P[i],c=P[i+1];b.at(a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t+.03,.32,0,()=>cat(b,0,0,0,ry,col),1,0,0)};at(1,.55,1.1,'#c98241');at(0,.62,-1.1,'#8b8f93');at(0,.3,-1.0,'#e6dcc6');
  // and the snail that is holding everybody up
  b.at(P[1][0]+(P[2][0]-P[1][0])*.78,P[1][1]+(P[2][1]-P[1][1])*.78+.03,.34,0,()=>{ell(b,0,.025,0,.13,.028,.035,'#c9b48a');b.at(-.02,.09,0,0,()=>b.torus(0,0,0,.04,.028,'#9a5f3a','matte',14).sphere(0,0,0,.035,'#c98a52','matte',8));for(const s of[-1,1])b.tube([[.11,.03,s*.012],[.14,.09,s*.025]],.005,'#c9b48a','matte',4)},1.35,0,.46);
  b.at(1.75,1.2,.05,0,()=>board(b,['Bitte rechts','sitzen,','links gehen'],0,0,0,.6,.42,{size:.08}));return b}},

{id:'werd-zuegle',title:'Grandmother rides free',caption:'The usual moving days are the first of April and October. By cargo bike you save on the van, though not on the chiropractor.',hint:'In Zweierstrasse a living room is waiting for green.',...on(-960.5,60.9,.32),build(kit){const b=make(kit),f='#2f6f8a';
  b.at(-.1,0,1.0,PI/2,()=>{wheel(b,0,.33,-1.15,.33);wheel(b,0,.25,1.35,.25);b.tube([[0,.33,-1.15],[0,.42,-.6],[0,.32,-.1],[0,.3,1.05],[0,.25,1.35]],.03,f,'paint',7);b.tube([[0,.42,-.6],[0,.95,-.82]],.025,f,'paint',7);b.tube([[0,.32,-.1],[0,1.15,-.15]],.025,f,'paint',7);b.tube([[0,.85,-.8],[0,.8,-.13]],.025,f,'paint',7);ell(b,0,.98,-.84,.09,.04,.14,'#26282b');b.tube([[-.3,1.16,-.28],[0,1.18,-.14],[.3,1.16,-.28]],.014,'#26282b','metal',6);
   b.box(0,.38,.6,.72,.05,1.25,'#a5763f','wood');
   // the sofa, across the load bed, facing the pavement
   b.at(0,.43,.6,-PI/2,()=>{b.box(0,0,0,1.25,.28,.62,'#a23b3f');b.box(0,.26,-.26,1.25,.45,.16,'#a23b3f');for(const s of[-1,1]){b.box(s*.6,.1,0,.16,.42,.64,'#8c3034');b.box(s*.24,.28,.06,.46,.09,.44,'#b8494c')}
    b.at(.18,-.12,.02,0,()=>person(b,0,0,0,0,{sit:1,coat:'#7d6a96',legs:'#4a4456',hair:'#e6e3da',hands:[[-.09,.86,.3],[.09,.86,.3]],shoe:'#5a3a2c'}));ell(b,.18,.75,.32,.09,.05,.05,'#e3b545');for(const s of[-1,1])b.tube([[.18+s*.02,.76,.32],[.18+s*.13,.86,.38]],.006,'#c3cbd0','metal',4);b.tube([[.18,.71,.33],[.24,.45,.38],[.27,.2,.37]],.045,'#e3b545','matte',7,true);
    cat(b,-.28,.37,.06,.2,'#8b8f93',{lie:1});
    b.at(-.52,.52,-.05,.2,()=>{b.cyl(0,0,0,.1,.12,.03,'#c9a03a','metal',12).cyl(0,.03,0,.013,.013,.6,'#c9a03a','metal',7);b.lathe(0,.55,0,[[.2,0],[.12,.24]],'#f0dba6','glow',14);b.lathe(0,.55,0,[[.201,0],[.121,.24]],'#f0dba6','matte',14)});
    b.at(.62,.52,-.08,0,()=>{b.lathe(0,0,0,[[.08,0],[.11,.16],[.09,.16]],'#b5663f','matte',10);for(let i=0;i<6;i++)b.tube([[0,.14,0],[Math.cos(i)*.09,.42,Math.sin(i)*.09],[Math.cos(i)*.24,.52,Math.sin(i)*.2]],.018,'#3f7f42','matte',5,true)})});
   // the grandson does the work
   b.at(0,.44,-.8,0,()=>{person(b,0,.0,0,0,{sit:1,coat:'#e0a52a',legs:'#33405a',hair:'#5a3a22',skin:'#e09a80',nod:.2,hands:[[-.28,.76,.52],[.28,.76,.52]]});ell(b,0,1.29,-.02,.135,.09,.15,'#e9ecec','paint',12)},.98)});
  person(b,-1.9,0,.55,.7,{coat:'#4a7a5a',legs:'#5a4a3a',hair:'#a5532c',hands:[[-.25,1.0,.3],[.25,1.0,.3]]});b.at(-1.72,.92,.8,.7,()=>{b.box(0,0,0,.5,.36,.34,'#c49a62');b.box(0,.362,0,.08,.004,.345,'#e9dcb8').box(0,.0,.172,.08,.36,.004,'#e9dcb8');b.text('FRAGILE?',0,.2,.18,{size:.08,color:'#7a2f22',weight:700})});return b}},
];
// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]
const C='#f7f0dc',S=[
[-629.5,-2.4,-1.34,'Confiserie Eidgenüssli','Confiserie','#7a2f46','#f4dfc0','#f2d5d8'],[-650.3,2.7,1.81,'Optik Adlerauge','Optiker','#1f4f6b',C],[-642.9,37.2,1.81,'Beck Gipfelstürmer','Bäckerei','#e3b86a','#4a2d18','#f0d8a0'],[-622.1,32,-1.36,'Apotheke zum Salbei','Apotheke','#2f6b45','#ffffff'],[-624.1,22.1,-1.36,'Schuhhaus Doppelknopf','Schuhe','#2a2a2e','#e3b545'],
[-661.1,-12.5,-2.85,'Tigrillo','Taquería','#d4622a','#fff3cf','#e9a63a'],[-677.5,-26.8,.23,'Kino Augenschmaus','Kino','#1d1d22','#ffd23c'],[-692.6,-2.4,-2.85,'Zum lauten Lesen','Buchhandlung','#2d4a3e',C],
[-752.5,-27.9,-.46,'Anatolien Gemüse-Paradies','Lebensmittel','#3f7a44','#ffffff','#cfe3c2'],[-806.5,-35.6,2.68,'Pho Sihl','Vietnamesische Küche','#a92b32','#ffe7a8','#a92b32'],[-819.1,-59.6,-.46,'Handy Doktor Klick','Handy-Reparatur','#1f6f8a','#ffffff'],[-826.3,-45,2.69,'Coiffeur Scheitelpunkt','Coiffeur','#d9d2e4','#4a2f5c'],[-896.2,-79.3,2.7,'Bar Feierobig','Bar','#26282b','#f08a3c'],[-925.5,-93.3,2.69,'Plattfuess','Schallplatten','#ffd23c','#1d1d22'],
[-738.1,23.1,-2.56,'Trattoria Zia Pina','Ristorante','#2f6b45',C,'#b8392c'],[-761.7,23.7,.39,'Kafi Zwüschehalt','Café','#7c2f28',C,'#f0e6d8'],[-777.8,48.9,-2.56,'Reisebüro Fernweh','Reisebüro','#2f6f9c','#ffffff'],[-799.5,64.8,-2.29,'Schlüssel Haudegen','Schlüsseldienst','#4c5459','#ffd23c'],[-821.9,65.9,1.06,'Blueme Gänsebluemli','Blumen','#e6eef4','#3f7a44','#f3f0e2'],
[-865.5,132.3,.54,'Bäckerei Mehlwurm','Bäckerei','#efe2c4','#6b3f1f','#d9b27a'],[-903,154.4,.49,'Velo Kettenreaktion','Velowerkstatt','#1f6f6a',C],[-922.6,164.4,.49,'Damaskus Express','Imbiss','#8c2f4a','#ffe7a8','#e9e3cf'],[-913,183,-2.65,'Nähatelier Fadenschein','Änderungsschneiderei','#cbb7d6','#3b2750'],[-932.5,192.8,-2.65,'Brocki Wiedersehen','Brockenhaus','#7a5233',C],
[-810.9,28.9,-2.88,'Tibet Stübli Momo','Restaurant','#b5532c','#ffe7a8','#e3b545'],[-845.7,27,.26,'Papeterie Eselsohr','Papeterie','#e9e0c8','#23407a'],[-903.3,42.5,.29,'Weinladen Rebellion','Weinhandlung','#5b1f33','#f1d9a0'],[-946.6,68.1,-2.83,'Spielwaren Würfelglück','Spielwaren','#d4472f','#fff3cf'],[-997.2,83.9,-2.82,'Padaria Saudade','Pastelaria','#2456a6','#ffffff','#e9eef2'],
[-878.8,202.2,-2.19,'Käse Lochmeister','Käserei','#e3b545','#3a2414','#f3e2a8'],[-914.4,225.6,.96,'Buchbinderei Falz & Leim','Buchbinderei','#3f4f5a','#f1e3bd'],[-707.6,200.1,-.1,'Uhren Fünfvoracht','Uhrmacher','#1f3a5c','#e3b545'],[-656.9,194.5,-2.3,'Beiz zum Sihlhecht','Beiz','#3f5a34','#f4d64a'],[-747.7,289.5,.91,'Keramik Scherbengericht','Töpferei','#b5663f',C]];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-werd',name:'Werd',x:-912,z:158,finds,shops,lines:[
'Werd isch e Insle. Fröged Sie de Maa mit em Palme.',
'Ich ha am Donnschtig Wöschtag. Nöd am Mittwuch. Am Donnschtig!',
'Triffsch mi am Stauffacher? Ja, uf dere Siite. Nei, uf dr andere.',
'Bim Stauffacher umstiige isch au en Sport.',
'Mir händ e Wonig gfunde! Im Traum halt.',
'Stöck, Wiis, Stich. Und de Hund zellt nöd.',
'Vom Büro im Turm sieht man die Alpen. Vom Pult aus den Drucker.',
'Ich warte nicht, ich habe die Nummer 4893.',
'Das Sofa passt durchs Treppenhaus. Das hat der Verkäufer geschworen.',
'My street is named after a battle. So is my washing plan.',
'They hid the railway in a ditch. I still hear it say good morning.',
'Two towers, one coffee machine. Guess where the queue is.']};
