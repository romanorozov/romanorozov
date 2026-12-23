// Alt-Wiedikon: the village that became a city quarter. Twelve small scenes, shop signs, and what people say.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
import{PI,ell,make,person,cat,pigeon,glass,table,crate,plaque,donkey,dachshund,foxCurl,snail,wheel}from'./q-altwiedikon-figures.js';
/** a spot `off` metres in front of a wall point, looking away from the wall */
const at=(x,z,ry,off=.4)=>({x:+(x+Math.sin(ry)*off).toFixed(2),z:+(z+Math.cos(ry)*off).toFixed(2),ry});
/** a board on two legs */
const board=(b,x,z,w,h,y,col,ry=0)=>b.at(x,0,z,ry,()=>{for(const s of[-1,1])b.box(s*(w/2-.05),-.3,-.03,.05,y+h+.32,.04,'#6b4a2e','wood');b.box(0,y,0,w,h,.04,col,'wood')});

const finds=[
{id:'altwiedikon-esel',title:'Eselsschrei, live',caption:'The local museum lives in the Haus zum Eselsschrei, the House of the Donkey’s Cry. The name is on record since around 1400.',hint:'Something loud stands outside the old farmhouse in Steinstrasse.',...at(-1353.3,559.1,1.78),build(kit){const b=make(kit);
  donkey(b,.1,0,.95,PI/2-.25);b.tube([[.55,1.18,.85],[.2,.75,1.35],[-.95,.95,1.1]],.012,'#b08a4a','matte',5,true);
  person(b,-1.35,0,.75,.75,{coat:'#3b5b52',legs:'#38332f',hair:'#8d8780',tilt:.12,nod:.12,hands:[[-.16,1.64,.05],[.16,1.64,.05]]});
  board(b,1.75,.25,.95,.62,.95,'#f2ead4',-.25);b.at(1.75,0,.25,-.25,()=>{b.text('I-A!',0,1.38,.035,{size:.26,color:'#8d2f24',weight:800});b.text('täglich, unangemeldet',0,1.08,.035,{size:.068,color:'#3a2c20'})});
  crate(b,-.45,0,.35,.5,.28,.34);for(let i=0;i<9;i++)b.at(-.62+(i%5)*.085,.2+(i>4?.07:0),.3+(i%2)*.1,i,()=>b.cone(0,0,0,.028,.17,'#e07a28','matte',7).box(0,-.05,0,.03,.07,.01,'#4c8a3c'),1,1.45);
  return b}},

{id:'altwiedikon-schmied',title:'Horseshoe, size 28 inch',caption:'Schmiede Wiedikon was a real smithy, built in 1808 and pulled down in 1933. The tram stop kept the name.',hint:'Hammering in Schlossgasse, just off Birmensdorferstrasse.',...at(-1323.6,421.1,1.12),build(kit){const b=make(kit),r=kit.rng('schmied');
  b.box(1.35,-.4,.45,1.1,1.15,.75,'#8f4a36','brick').box(1.35,.75,.45,1.2,.08,.85,'#5d5a57','stone').box(1.35,1.75,.3,1.0,.12,.5,'#4c4a49','stone');for(const s of[-1,1])b.box(1.35+s*.46,.83,.3,.1,.92,.45,'#8f4a36','brick');b.box(1.35,1.87,.28,.55,1.2,.42,'#8f4a36','brick').box(1.35,.83,.12,.84,.92,.06,'#231e1c');
  for(let i=0;i<26;i++)b.sphere(1.08+r()*.54,.85+r()*.06,.25+r()*.42,.045+r()*.02,i%3?'#ff7a1e':'#2b2624',i%3?'light':'matte',6);
  b.cyl(-.15,-.2,.95,.24,.22,.72,'#6d4c30','wood',14);b.box(-.15,.52,.95,.3,.07,.2,'#3a3d41','metal').box(-.15,.59,.95,.16,.1,.13,'#3a3d41','metal').box(-.15,.69,.95,.46,.1,.17,'#54585d','metal');b.at(.08,.74,.95,0,()=>b.cone(0,0,0,.06,.27,'#54585d','metal',10),1,0,-PI/2);
  person(b,-.7,0,.95,PI/2-.1,{coat:'#ddd3bf',legs:'#3a3430',apron:'#5b3b25',beard:'#5a3018',hair:'#4a2a18',nod:.2,hands:[[-.13,.98,.42],[.34,1.72,.12]]});
  b.at(-.6,1.72,.62,0,()=>{b.tube([[-.05,-.08,0],[.12,.22,0]],.014,'#8a6238','wood',6);b.at(.12,.22,0,0,()=>b.box(0,-.04,0,.2,.08,.08,'#3a3d41','metal'),1,0,.95)});
  const shoe=(x,y,z,s,col,mat)=>{const p=[];for(let i=0;i<=12;i++){const a=-.7+i/12*(PI+1.4);p.push([x+Math.cos(a)*.075*s,y+Math.sin(a)*.09*s,z])}b.tube(p,.013*s,col,mat,6)};
  b.at(-.15,.805,.95,0,()=>shoe(0,0,0,1,'#ff9a3c','light'),1,PI/2);
  // the customer brought a wheel
  person(b,.55,0,1.55,-PI+.75,{coat:'#d8432f',legs:'#22262c',hair:'#2c211b',nod:.15,hands:[[-.24,.85,.28],[.24,.85,.28]]});b.at(.22,.34,1.3,.55,()=>wheel(b,0,0,0,.34));
  b.box(-1.55,1.25,.03,1.1,.62,.05,'#7a5636','wood');for(let i=0;i<4;i++)shoe(-1.9+i*.23,1.43,.07,1,'#4a4d50','metal');b.text('HUFE & VELOS',-1.55,1.74,.065,{size:.1,color:'#f1d9a0',font:'Georgia,serif'});return b}},

{id:'altwiedikon-bethaus',title:'Full house on Sunday',caption:'This prayer house was opened in 1791 by Johann Caspar Lavater. Today’s congregation came mainly for the crumbs.',hint:'Someone is preaching beside the Bethaus, near the fountain.',...at(-1335.5,441.7,.81),build(kit){const b=make(kit);
  b.at(-1.2,0,.55,.5,()=>{b.cyl(0,-.2,0,.2,.14,.7,'#5c3f28','wood',8);b.cyl(0,.5,0,.36,.36,.55,'#7a5636','wood',8).cyl(0,1.05,0,.41,.41,.06,'#5c3f28','wood',8).cyl(0,.48,0,.4,.4,.06,'#5c3f28','wood',8);b.at(0,1.14,.24,0,()=>{b.box(0,0,0,.42,.03,.28,'#5c3f28','wood');for(const s of[-1,1])b.box(s*.09,.03,0,.17,.025,.22,'#f5efdf')},1,.35);pigeon(b,0,1.11,-.08,0,'#ece8e0');b.box(-.02,1.215,.03,.05,.04,.01,'#1d1d22')});
  b.box(-1.2,1.75,.02,.9,.34,.04,'#e9e0c8','wood');b.text('ANNO 1791',-1.2,1.92,.05,{size:.13,color:'#4a3423',font:'Georgia,serif'});
  b.at(.55,0,.95,-PI/2+.15,()=>{for(let k=0;k<3;k++){const z=-.65+k*.62;b.box(0,.2,z,1.05,.035,.16,'#7a5636','wood').box(0,.36,z-.1,1.05,.1,.03,'#7a5636','wood');for(const s of[-1,1])b.box(s*.45,-.15,z-.03,.04,.6,.18,'#5c3f28','wood');for(let i=0;i<4;i++)if(k*4+i!==5)pigeon(b,-.36+i*.24,.235,z+.02,(i*7+k*3)%5*.12-.24,['#7c8590','#8f979f','#6a727d','#a08c7c'][(i+k)%4])}});
  person(b,2.0,0,.55,-.95,{coat:'#26292f',legs:'#26292f',hair:'#b9b4aa',beard:'#d1ccc2',asleep:1,nod:.35,hands:[[-.05,1.02,.3],[.09,.98,.3]]});b.at(2,0,.55,-.95,()=>{b.cyl(.02,.1,.32,.013,.013,1.2,'#a9814f','wood',7);b.cone(.02,-.02,.32,.14,.26,'#c4a55c','matte',9)});return b}},

{id:'altwiedikon-ja',title:'1113 to 23',caption:'On 9 August 1891 the men of Wiedikon voted to join the city: 1113 yes, 23 no. The 23 are still not talking to anyone.',hint:'Two piles of paper on Birmensdorferstrasse. One is much smaller.',...at(-1288.8,356.5,.68),build(kit){const b=make(kit),r=kit.rng('ja');
  b.box(0,1.45,.02,2.5,.95,.05,'#26382f','wood').box(0,2.4,.04,2.62,.07,.09,'#6b4a2e','wood').box(0,1.38,.04,2.62,.07,.09,'#6b4a2e','wood');
  b.text('Vereinigung mit der Stadt Zürich',0,2.22,.06,{size:.12,color:'#f1ecdc',font:'Georgia,serif'});b.text('9. August 1891',0,2.05,.06,{size:.085,color:'#d9cfa8',font:'Georgia,serif'});b.text('JA 1113',-.6,1.73,.06,{size:.27,color:'#f4f1e6',weight:700});b.text('NEIN 23',.72,1.7,.06,{size:.15,color:'#f4f1e6',weight:700});
  table(b,-.05,.8,2.3,.7,.78);
  for(let i=0;i<230;i++){const a=r()*6.3,d=Math.sqrt(r())*.42,h=(.42-d)*1.0*r();b.at(-.65+Math.cos(a)*d,.79+h,.8+Math.sin(a)*d*.7,r()*3,()=>b.box(0,0,0,.09,.006,.06,i%4?'#f6f1e2':'#e6dcc2'),1,(r()-.5)*.7,(r()-.5)*.7)}b.at(-.65,.78,.8,0,()=>b.cone(0,0,0,.36,.34,'#efe8d4','matte',12),1);
  for(let i=0;i<23;i++)b.at(.86,.785+i*.008,.85,(r()-.5)*.15,()=>b.box(0,0,0,.1,.006,.07,'#f6f1e2'));
  b.box(.3,.78,.75,.34,.36,.28,'#7a4c2a','wood').box(.3,1.14,.75,.38,.03,.32,'#5b3820','wood').box(.3,1.171,.75,.16,.004,.025,'#120d0a').box(.3,.92,.9,.05,.07,.02,'#c9a13d','gold');
  person(b,-1.55,0,.75,.6,{coat:'#2b3442',legs:'#2a2a2e',hat:'felt',hatCol:'#23262b',beard:'#7a4a28',hands:[[-.32,1.75,.1],[.3,1.75,.1]]});
  person(b,1.65,0,.6,.95,{coat:'#5a4b38',legs:'#38332f',hat:'felt',hatCol:'#4a3b2a',beard:'#c9c3b8',hair:'#c9c3b8',nod:.15,hands:[[.12,1.14,.24],[-.12,1.18,.24]]});
  person(b,2.2,0,.95,1.5,{coat:'#3f4a3a',legs:'#2b2a28',hat:'felt',hatCol:'#2a2a2a',beard:'#3a2a20',nod:.1,hands:[[.12,1.14,.24],[-.12,1.18,.24]]});return b}},

{id:'altwiedikon-lehm',title:'Signed by the artist',caption:'Wiedikon dug clay and fired bricks for centuries. The Binz brickworks gave up in 1912. The paw print stays.',hint:'Fresh bricks are drying in Grubenstrasse, and somebody walked across them.',...at(-1597.3,1273.5,.16),build(kit){const b=make(kit),r=kit.rng('lehm');const brick=(x,y,z,ry,c)=>b.at(x,y,z,ry,()=>b.box(0,0,0,.25,.065,.12,c,'matte'));
  for(let s=0;s<3;s++){b.box(-1.4,.32+s*.42,.32,1.7,.035,.42,'#9a7548','wood');for(let i=0;i<9;i++)b.at(-2.12+i*.18,.355+s*.42,.32,PI/2,()=>b.box(0,0,0,.3,.13,.075,['#b8623f','#c17049','#a85537'][(i+s)%3]))}for(const x of[-2.2,-1.4,-.6])for(const z of[.14,.5])b.box(x,-.2,z,.06,1.62,.05,'#6d4c30','wood');b.at(-1.4,1.44,.32,0,()=>b.box(0,0,0,1.95,.04,.75,'#8a6a45','wood'),1,.14);
  table(b,.55,.75,1.35,.65,.72);ell(b,.98,.82,.66,.2,.16,.18,'#9c7a5c','matte',10);b.box(.38,.72,.86,.33,.09,.02,'#7a5636','wood').box(.38,.72,.7,.33,.09,.02,'#7a5636','wood').box(.23,.72,.78,.02,.09,.16,'#7a5636','wood').box(.54,.72,.78,.02,.09,.16,'#7a5636','wood').box(.38,.725,.78,.28,.075,.14,'#a78463');
  person(b,.45,0,.25,0,{coat:'#d9cdb4',legs:'#5a4a3a',apron:'#7a5c40',hat:'felt',hatCol:'#c8ad72',nod:.4,hands:[[-.16,.86,.42],[.16,.86,.42]]});
  for(let i=0;i<6;i++)brick(-1.05+i*.36,.01,1.55,.03*(i%3-1),'#a78463');
  for(let i=0;i<6;i++){const x=-1.05+i*.36,z=1.55+(i%2?.028:-.028);b.cyl(x,.073,z,.022,.022,.006,'#6e533b','matte',8);for(let k=0;k<3;k++)b.cyl(x+.03,.073,z-.02+k*.02,.009,.009,.006,'#6e533b','matte',6)}cat(b,1.12,0,1.55,.6,'#3d3a3a');
  b.at(1.95,-.02,.55,0,()=>{for(let i=0;i<7;i++)ell(b,(r()-.5)*.5,.1+r()*.16,(r()-.5)*.35,.26,.2,.22,i%2?'#9c7a5c':'#8d6c50','matte',8);b.at(.1,.2,.1,0,()=>{b.cyl(0,.1,0,.017,.017,1,'#a9814f','wood',7).box(0,-.12,0,.19,.26,.02,'#6b7075','metal').box(0,1.08,0,.14,.03,.03,'#a9814f','wood')},1,.12,-.18)});return b}},

{id:'altwiedikon-zunft',title:'Out of step',caption:'The Zunft zu Wiedikon was founded in 1897. The parade shoes feel older.',hint:'A guildsman has sat down on Birmensdorferstrasse. Listen for the sigh.',...at(-1409.8,358.5,2.77),build(kit){const b=make(kit);
  b.box(0,.42,.42,1.1,.05,.4,'#7a5636','wood').box(0,.62,.2,1.1,.3,.04,'#7a5636','wood');for(const s of[-1,1])b.box(s*.48,-.2,.4,.06,.63,.36,'#5c3f28','wood');
  person(b,0,-.0,.42,0,{sit:1,coat:'#7c2430',legs:'#efe8d6',hat:'felt',hatCol:'#1f2024',hair:'#8d8780',shoe:'#dba987',asleep:1,nod:-.12,hands:[[-.34,.62,.12],[.34,.62,.12]]});for(let i=0;i<4;i++)b.sphere(0,.62+i*.11,.6-.005*i,.017,'#d9b24a','gold',7);b.tube([[.1,1.36,.38],[.22,1.52,.3],[.36,1.5,.2]],.022,'#f3efe2','matte',6,true);
  b.cyl(0,0,.93,.33,.29,.24,'#9aa3a6','metal',18).cyl(0,.2,.93,.3,.3,.045,'#9fcbd6','glass',18);for(let i=0;i<7;i++)b.sphere(Math.cos(i*2.1)*.22,.25,.93+Math.sin(i*2.1)*.2,.03+i%3*.008,'#f7fbfb','paint',7);
  for(const s of[-1,1])b.at(.72+s*.1,0,.95,s*.15,()=>{ell(b,0,.05,.03,.05,.05,.13,'#17171a','paint',9);b.box(0,.08,.09,.07,.05,.015,'#d9b24a','gold').box(0,0,-.07,.07,.05,.06,'#17171a')});
  // flowers handed over along the route
  b.at(-1.0,0,.6,0,()=>{b.cyl(0,0,0,.14,.17,.3,'#c9ced1','metal',14);const c=['#d8322b','#f2c62e','#f4f1ea','#d87aa5','#7a5ab0'];for(let i=0;i<22;i++){const a=i*2.4,d=.045*Math.sqrt(i),h=.62-d*.5;b.tube([[Math.cos(a)*d*.4,.25,Math.sin(a)*d*.4],[Math.cos(a)*d,h,Math.sin(a)*d]],.006,'#4c8a3c','matte',4);ell(b,Math.cos(a)*d,h,Math.sin(a)*d,.045,.038,.045,c[i%5],'matte',7)}});
  b.at(1.35,0,.3,-.25,()=>{b.cyl(0,-.1,0,.025,.025,2.4,'#6b4a2e','wood',8).sphere(0,2.34,0,.05,'#d9b24a','gold',9).box(.42,1.5,0,.8,.75,.02,'#7c2430');b.box(.42,1.46,0,.8,.04,.03,'#d9b24a','gold');b.text('WIEDIKON',.42,2.0,.016,{size:.12,color:'#f1d9a0',font:'Georgia,serif'});b.text('1897',.42,1.75,.016,{size:.17,color:'#f1d9a0',font:'Georgia,serif'})});return b}},

{id:'altwiedikon-waschplan',title:'The laundry treaty',caption:'Monday is Frau Hugentobler’s washing day. So are the others, it turns out.',hint:'Sheets on a line in Zelgstrasse, and a negotiation behind them.',...at(-1216,542.4,-.88),build(kit){const b=make(kit);
  for(const s of[-1,1]){b.cyl(s*1.95,-.2,.65,.03,.03,2.25,'#7d8a86','metal',8);b.box(s*1.95,1.97,.65,.05,.05,.5,'#7d8a86','metal')}b.tube([[-1.95,2,.5],[0,1.93,.5],[1.95,2,.5]],.006,'#f1ece0','matte',4);
  const cloth=(x,w,h,c,z=.5)=>{b.box(x,1.95-h,z,w,h,.015,c);for(const s of[-1,1])b.box(x+s*(w/2-.05),1.9,z,.02,.09,.035,'#c9a06a','wood')};cloth(-1.35,.85,.95,'#f7f4ec');cloth(-.55,.5,.62,'#7fb0cf');for(let i=0;i<4;i++){const x=.78+i*.2;cloth(x,.1,.26,i===2?'#d8432f':'#4a5568');b.box(x+.03,1.66,.5,.16,.07,.016,i===2?'#d8432f':'#4a5568')}cloth(1.68,.3,.3,'#e8b23a');
  b.box(.15,1.1,.02,.8,.72,.04,'#f7f4ec','paint');b.text('WASCHPLAN',.15,1.74,.045,{size:.085,color:'#b8322c',weight:800});['Mo','Di','Mi','Do','Fr'].forEach((d,i)=>b.text(d+'  Hugentobler',.15,1.61-i*.105,.045,{size:.062,color:'#26303c'}));
  person(b,-.38,0,1.15,1.05,{coat:'#8a5a8f',legs:'#4a3f52',hair:'#d8d3ca',apron:'#efe3c8',hands:[[-.26,.98,.12],[.16,1.5,.36]]});b.at(.06,1.6,1.2,0,()=>{b.torus(0,.06,0,.035,.009,'#c9a13d','metal',10);b.box(0,-.1,0,.014,.13,.01,'#c9a13d','metal').box(.02,-.1,0,.04,.02,.01,'#c9a13d','metal');b.box(0,.09,.0,.11,.15,.015,'#b8322c','wood')});
  person(b,.95,0,1.2,-1.35,{coat:'#4d8a72',legs:'#35578a',hair:'#3a2618',nod:.25,hands:[[-.25,.95,.32],[.25,.95,.32]]});b.at(.6,.82,1.28,.2,()=>{b.lathe(0,0,0,[[.18,0],[.25,.24],[.26,.26],[.23,.25],[.16,.03]],'#e6ddc8','matte',14);['#d8432f','#e8b23a','#6a8fc0','#f1ece0','#7a5ab0'].forEach((c,i)=>ell(b,Math.cos(i*1.3)*.1,.25+i%2*.05,Math.sin(i*1.3)*.1,.12,.08,.1,c,'matte',7))});return b}},

{id:'altwiedikon-katzentreppe',title:'Priority from the right',caption:'Many Zurich cats have their own staircase. None of them has a passing place.',hint:'Look up at the wall in Kehlhofstrasse. There is a traffic jam.',...at(-1398.2,444.9,2.09,.15),build(kit){const b=make(kit);const P=[[1.75,.02],[-1.35,1.1],[1.35,2.1],[-.55,2.95]];
  for(let i=1;i<P.length;i++){const[x0,y0]=P[i-1],[x1,y1]=P[i],l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,.24,0,()=>{b.box(0,-.03,0,l,.035,.24,'#a9814f','wood');for(let k=0;k*.19<l-.15;k++)b.box(-l/2+.12+k*.19,.004,0,.03,.022,.24,'#7a5636','wood')},1,0,a);b.box(x1+(x1<x0?-.12:.12),y1-.045,.22,.5,.04,.34,'#8d683f','wood').box(x1+(x1<x0?-.12:.12),y1-.24,.06,.05,.2,.1,'#5c3f28','wood')}
  b.box(-1.15,2.95,.02,.95,1.05,.06,'#f1ece0','wood').box(-1.15,3.02,.05,.8,.9,.04,'#2a3640','paint').box(-1.15,3.02,.08,.04,.9,.03,'#f1ece0','wood').box(-1.15,2.88,.12,1.05,.07,.26,'#d6cfc0','stone');
  const on=(i,t)=>[P[i][0]+(P[i+1][0]-P[i][0])*t,P[i][1]+(P[i+1][1]-P[i][1])*t+.02];const[a,c]=[on(1,.42),on(1,.62)];cat(b,a[0],a[1]-.01,.26,PI/2-.25,'#c98241');cat(b,c[0]+.04,c[1]-.02,.26,-PI/2+.25,'#4b4744');cat(b,-1.47,1.1,.26,.6,'#d9d3c8');cat(b,...on(0,.45),.26,-PI/2+.4,'#8a7b6a');cat(b,-1.1,2.95,.2,.15,'#2a2a2c',{lie:1});cat(b,1.95,0,.55,-.9,'#b9834e');
  b.at(-.35,1.02,.05,0,()=>{b.at(0,.35,0,0,()=>b.cyl(0,-.01,0,.19,.19,.02,'#c2322b','paint',22).cyl(0,.012,0,.145,.145,.006,'#ffffff','paint',22),1,PI/2);cat(b,-.045,.29,.04,PI/2,'#1d1d22',{white:'#1d1d22'})},.9);return b}},

{id:'altwiedikon-sofa',title:'Gratis zum Mitnehmen',caption:'Free to take away, says the note. The sofa was gone within the hour. The fox came with it.',hint:'A living room has moved out into the Meiliweg.',...at(-1636.8,715.5,-2.76),build(kit){const b=make(kit),c='#3f7a68',d='#356858';
  b.box(0,.14,.5,1.95,.26,.75,d).box(0,.4,.2,1.95,.5,.22,c);for(const s of[-1,1]){b.box(s*.93,.14,.5,.2,.48,.8,c);b.at(s*.93,.62,.5,0,()=>b.cyl(0,-.4,0,.115,.115,.8,c,'matte',12),1,PI/2);b.box(s*.41,.4,.55,.8,.13,.62,c);for(const z of[.2,.8])b.cyl(s*.88,-.1,z,.025,.03,.25,'#5c3f28','wood',7)}
  for(let i=0;i<6;i++)b.sphere(-.7+i*.28,.68,.32,.017,'#2c5648','matte',6);b.at(-.55,.56,.42,.2,()=>b.box(0,0,0,.4,.38,.12,'#e8b23a'),1,-.3,.12);foxCurl(b,.32,.53,.6,.1);
  b.box(-.42,.2,.89,.62,.24,.012,'#f7f1de');b.text('GRATIS',-.42,.355,.9,{size:.12,color:'#b8322c',weight:800});b.text('(Fuchs nicht dabei)',-.42,.25,.9,{size:.05,color:'#333'});
  b.at(1.4,0,.45,0,()=>{b.cyl(0,-.02,0,.16,.16,.04,'#3a3d41','metal',16).cyl(0,0,0,.014,.014,1.5,'#b99a4c','metal',8).cyl(0,1.36,0,.24,.14,.3,'#f3d9a0','paint',18).sphere(0,1.42,0,.07,'#ffd79a','glow',10)});
  b.box(-1.5,0,.5,.55,.32,.42,'#b98f5c');for(let i=0;i<6;i++)b.at(-1.7+i*.075,.12,.5,0,()=>b.box(0,0,0,.05,.3+i%3*.04,.24,['#b8322c','#2f6f9c','#e8b23a','#4a6b45','#efe8d6','#6c3a66'][i]),1,0,(i-3)*.03);b.box(-.1,-.015,.98,2.1,.022,.75,'#a33c33').box(-.1,.008,.98,1.85,.004,.55,'#d8b06a').box(-.1,.013,.98,1.65,.004,.4,'#7d2b28');return b}},

{id:'altwiedikon-altpapier',title:'The perfect knot',caption:'Waste paper goes out bundled, tied crosswise, with string. In this house they own a ruler for it.',hint:'Suspiciously neat towers on Goldbrunnenstrasse.',...at(-1563.5,756.4,1.95),build(kit){const b=make(kit),r=kit.rng('papier');
  const bundle=(x,y,z,ry,h=.2,neat=1)=>b.at(x,y,z,ry,()=>{const n=Math.round(h/.025);for(let i=0;i<n;i++)b.at(neat?0:(r()-.5)*.09,i*.025,neat?0:(r()-.5)*.09,neat?0:(r()-.5)*.5,()=>b.box(0,0,0,.4,.022,.29,['#efeadd','#ddd8cb','#e6d9c0','#c9d3da','#e9e4d6'][Math.floor(r()*5)]));const t=n*.025;b.box(0,t-.002,0,.41,.008,.012,'#a87b3e').box(0,t-.002,0,.012,.008,.3,'#a87b3e');for(const s of[-1,1])b.box(s*.203,0,0,.008,t,.012,'#a87b3e').box(0,0,s*.148,.012,t,.008,'#a87b3e');for(const s of[-1,1])b.at(s*.04,t+.014,0,0,()=>b.torus(0,0,0,.032,.006,'#a87b3e','matte',9),1,PI/2-.3)});
  [5,7,4,6].forEach((n,k)=>{for(let i=0;i<n;i++)bundle(-1.65+k*.52,i*.215,.42,0,.2)});cat(b,-1.13,7*.215+.01,.42,.2,'#8a8580');
  person(b,.75,0,.75,-.95,{coat:'#5c6f86',legs:'#6b5a45',hair:'#a39d94',nod:.35,hands:[[-.12,1.1,.42],[.2,1.02,.42]]});b.tube([[.12,.0,.86],[.12,1.35,.86]],.012,'#e8c23a','paint',5);for(let i=1;i<14;i++)b.box(.12,i*.095,.874,.02,.006,.004,'#222');
  bundle(1.6,0,.55,.5,.28,0);for(let i=0;i<8;i++)b.at(1.35+r()*.8,.005+i*.003,.8+r()*.5,r()*3,()=>b.box(0,0,0,.21,.003,.29,i%2?'#efeadd':'#dfe5e8'));b.at(1.62,.29,.62,-.2,()=>{b.box(0,0,0,.36,.2,.012,'#ffe45c');b.text('So nöd!',0,.1,.012,{size:.09,color:'#1f2a44',weight:700})},1,-.2);return b}},

{id:'altwiedikon-dackel',title:'Short coffee, long dog',caption:'He ordered an espresso forty minutes ago. The dachshund has measured the table twice.',hint:'A lead is wound round a café table in Zurlindenstrasse.',...at(-1231.2,477,2.36),build(kit){const b=make(kit);
  b.at(0,0,.85,0,()=>{b.cyl(0,.7,0,.36,.36,.03,'#d9d5cc','stone',22).cyl(0,0,0,.03,.03,.7,'#2b2d30','metal',10).cyl(0,-.02,0,.23,.2,.05,'#2b2d30','metal',16);b.cyl(.12,.735,.08,.065,.065,.01,'#f6f4ee','paint',14).cyl(.12,.745,.08,.024,.036,.05,'#f6f4ee','paint',12).cyl(.12,.788,.08,.031,.031,.004,'#3a1f12','matte',12);b.cyl(-.1,.73,.14,.03,.034,.1,'#dbe8ea','glass',10)});
  const chair=(x,z,ry)=>b.at(x,0,z,ry,()=>{b.cyl(0,.44,0,.2,.2,.03,'#b58a55','wood',16);for(const s of[-1,1]){b.tube([[s*.14,.44,.13],[s*.17,-.1,.17]],.014,'#5c3f28','wood',6);b.tube([[s*.17,-.1,-.17],[s*.15,.44,-.15],[s*.14,.85,-.19],[0,.93,-.2]],.014,'#5c3f28','wood',6,true)}});chair(-.72,.75,PI/2-.2);chair(.8,.6,-PI/2+.3);
  person(b,-.72,-.02,.75,PI/2-.2,{sit:1,coat:'#2f4258',legs:'#7a6a52',hair:'#2c211b',scarf:'#d99a2b',nod:.2,hands:[[-.26,.98,.4],[.26,.98,.4]]});b.at(-.3,1.02,.85,PI/2-.2,()=>{for(const s of[-1,1])b.at(s*.15,0,0,s*.3,()=>{b.box(0,-.2,0,.31,.44,.006,'#f1eee4');for(let i=0;i<6;i++)b.box(0,-.15+i*.05,.005,.24,.014,.003,'#8b8a86');b.box(0,.16,.005,.25,.035,.003,'#22262c')})});
  dachshund(b,.35,0,1.55,.75);const p=[];for(let i=0;i<=26;i++){const a=.8-i*.52,k=.1+.18*(1-i/26);p.push([Math.sin(a)*k,.1+i*.004,.85+Math.cos(a)*k])}b.tube([[.54,.25,1.76],[.45,.1,1.4],...p,[-.2,.4,.7],[-.62,.46,.6]],.007,'#c2322b','matte',5,true);
  board(b,1.65,.35,.7,.85,.35,'#22302b',-.3);b.at(1.65,0,.35,-.3,()=>{b.text('Espresso',0,1.02,.03,{size:.11,color:'#f1ecdc'});b.text('kurz',0,.84,.03,{size:.1,color:'#e8b23a'});b.text('Dackel: lang',0,.6,.03,{size:.08,color:'#f1ecdc'})});return b}},

{id:'altwiedikon-schnecken',title:'Grand Prix of Wiedikon',caption:'Three snails, two judges, one lap. The favourite left on Tuesday.',hint:'Chalk lines on the pavement in Steinstrasse, close to the ground.',...at(-1207.3,809,-.86),build(kit){const b=make(kit);
  b.box(0,-.05,1.15,3.1,.058,.95,'#5f6266','stone');for(let i=0;i<4;i++)b.box(0,.01,.75+i*.27,2.9,.004,.02,'#f4f1ea');for(let i=0;i<10;i++)b.box(1.25+(i%2)*.06,.011,.79+i*.081,.06,.004,.08,'#f4f1ea');b.box(-1.3,.011,1.155,.03,.004,.8,'#f4f1ea');
  snail(b,-.2,.015,.89,'#c2322b','1');snail(b,.62,.015,1.16,'#e8b23a','2');snail(b,-1.05,.015,1.43,'#3f7a9c','3');b.tube([[-1.3,.017,1.16],[.45,.017,1.16]],.008,'#cfe0dc','paint',4);
  for(const s of[-1,1])b.cyl(s*1.7,-.1,.5,.02,.02,1.75,'#6b4a2e','wood',7);b.box(0,1.3,.5,3.4,.3,.015,'#f7f1de');b.text('GROSSER PREIS VON WIEDIKON',0,1.45,.515,{size:.15,color:'#b8322c',weight:800});
  b.at(-.75,0,.42,.2,()=>person(b,0,-.18,0,0,{sit:1,coat:'#e8b23a',legs:'#35578a',hair:'#7b3f22',shoe:'#c2322b',nod:.45,hands:[[-.14,.72,.36],[.14,.72,.36]]}),.66);b.box(-.75,-.05,.4,.3,.23,.25,'#a9814f','wood');
  b.at(1.68,0,1.05,-PI/2,()=>{person(b,0,0,0,0,{coat:'#d8432f',legs:'#3a4a3a',hair:'#1d1815',skin:'#9c6a48',shoe:'#f1ece0',nod:.35,hands:[[-.26,.95,.1],[.32,1.75,.12]]});b.cyl(.32,1.7,.12,.01,.01,.55,'#8a6238','wood',6);for(let i=0;i<12;i++)b.box(.38+(i%4)*.09,2.0+Math.floor(i/4)*.08,.12,.09,.08,.012,(i+Math.floor(i/4))%2?'#1d1d22':'#ffffff')},.68);
  b.at(-1.75,0,1.2,.5,()=>{ell(b,0,.13,0,.15,.14,.15,'#9cc067','matte',12);for(let i=0;i<7;i++)b.at(0,.11,0,i*.9,()=>ell(b,0,.02,.11,.1,.12,.035,i%2?'#7fae4e':'#b3cf80','matte',7));b.text('1. Preis',0,.36,.05,{size:.07,color:'#222',bg:'#fff'})});return b}},
];

// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
// Birmensdorferstrasse
[-1184.2,316.3,-2.67,'Beck Chruschtechnoche','Bäckerei','#d9a860','#3a2414','#f0dcae'],[-1197.8,322.9,-2.71,'Schlüssel Bäni','Schlüsselservice','#23407a','#ffd23c'],[-1211.7,309.1,.49,'Lahmacun Lale','Imbiss','#a92b32',C],[-1225,316.1,.49,'Nähatelier Fadegrad','Änderungsschneiderei','#4a2f5c',C],[-1270.7,342.4,.53,'Zum Goldige Amboss','Restaurant','#2b2624','#e3b545'],
[-1379.9,351.4,-.37,'Apéro & Söhne','Weinhandlung','#5b1f33','#f1d9a0'],[-1371.1,362.4,2.76,'Drogerie Salbei','Drogerie','#3f6b4a',C,'#e4ead8'],[-1460.2,332,2.76,'Brocki Zweitläbe','Brockenhaus','#7a5233',C],[-1501.9,315.5,2.76,'Spezerei Tamarinde','Lebensmittel','#c4622a','#fff3cf','#f2d9a0'],[-1529.2,286,-.37,'Coiffeur Scheitelpunkt','Coiffeur','#e9e3d6','#27434a'],
[-1572.6,306.4,-2.91,'Pizzeria Quattro Zii','Pizzeria','#2f6b45',C,'#b8392c'],[-1603.2,288.8,.22,'Gipfeli-Garage','Café','#e3b545','#2b2624'],[-1627.3,316.1,-2.96,'Samen Chresse','Gartenbedarf','#466b2f',C],
// Zweierstrasse and Zurlindenstrasse
[-1364.5,271,.64,'Plattform 33⅓','Schallplatten','#1d1d22','#f08a3c'],[-1340.1,274,-2.52,'Koscher Delikat Mandelbaum','Delikatessen','#1f3a5c','#f1d9a0','#e9e3cf'],[-1356.2,307.9,-1.02,'Challe & Zopf','Bäckerei','#f0e6d8','#6b3f1f','#d9b27a'],[-1361.3,323.6,2.38,'Buchhandlung Zwüschezile','Buchhandlung','#2d4a3e',C],[-1479,390.5,-2.27,'Velo Kettenreaktion','Velowerkstatt','#1f6f8a',C],
[-1503.8,423.2,-2.19,'Keramik Lehmgrueb','Keramik','#b5663f',C],[-1528.8,467.8,-2.03,'Tante Trudis Knöpfe','Mercerie','#c9849a','#ffffff'],[-1289,419.3,2.37,'Uhren Tick & Takt','Uhrmacher','#26282b','#e3b545'],[-1257.1,451.3,2.36,'Glace Schmelzpunkt','Gelateria','#f2d5d8','#7a2f46','#f2d5d8'],[-1213.7,494.3,2.33,'Kafi Dackelblick','Café','#6b3f1f','#f1d9a0','#e9dcc0'],
// Schlossgasse, Steinstrasse
[-1302.1,418.4,-2.03,'Schirm & Scharm','Schirme','#2b3f55','#cfe0ea'],[-1304.9,685.8,-1.35,'Injera Haus Abeba','Restaurant','#3c7a45','#ffd23c'],[-1298.4,700,-.93,'Papeterie Eselsohr','Papeterie','#e9e0c8','#23407a'],[-1267.1,766.6,2.28,'Quartierlade Rüebli','Bioladen','#e07a28','#ffffff','#f6e2c4'],
// Goldbrunnenstrasse, Manessestrasse, Uetlibergstrasse
[-1652.3,574,2.3,'Goldbrünneli','Quartierbeiz','#8a6a1f','#fff3cf'],[-1623,584.8,-.87,'Blueme Klatschmohn','Blumen','#b8322c',C,'#e6eee0'],[-1690.3,532.4,2.3,'Tierisch Guet','Zoofachgeschäft','#4d8a72',C],[-1139,754.6,1.08,'Pho Drache Sieben','Restaurant','#8c1f28','#ffd23c'],[-1157.1,820,-2.06,'Waschsalon Schleudergang','Waschsalon','#2f7fa8','#ffffff'],
[-1245.3,997.2,-2.21,'Bäckerei Mürbteig','Bäckerei','#7c2f28',C,'#f0e6d8'],[-1266.5,996.8,.93,'Gitarre Saitesprung','Musikhaus','#3a2414','#f08a3c'],[-1324,1072.7,.94,'Taverna Papagalos','Restaurant','#2f6f9c','#ffffff','#dfe9ef'],[-1288.5,1055.4,-2.21,'Schuhmacher Absatzweise','Schuhmacher','#5a3a22','#f1d9a0']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));

export default{id:'q-altwiedikon',name:'Alt-Wiedikon',x:-1545,z:812,finds,shops,lines:[
'Mir sind es Dorf gsi. Mir säged’s nur nüme so luut.',
'Bi de Schmiedi umstiige. Nei, es git kei Ross meh.',
'Tüend Sie s Altpapier rächt binde, Herr Nachber, d Nachbere lueged.',
'De Wöschchuchischlüssel git’s am Mäntig zrugg. Am Mäntig!',
'Uf em Bühl obe ghörsch d Glogge und gsehsch de Üetli. Meh bruuchsch nöd.',
'Isch das Sofa gratis oder sitzt da öpper?',
'Tausendeinhundertdreizehn Ja, dreiundzwanzig Nein. Mein Urgrossvater war einer der dreiundzwanzig.',
'Entschuldigung, wo hat hier der Esel geschrien?',
'Der Dackel zahlt.',
'I came for the smithy. They showed me a tram stop.',
'Is it one Wiedikon or two? Alt-Wiedikon, please. The other one is Sihlfeld.',
'Mind the snail, it is winning.']};
