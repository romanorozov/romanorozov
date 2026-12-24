// Unterstrass: the "lower road" to Schaffhausen. Twelve small scenes, the shop signs along the slope, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z), except the Beckenhof one, which stands free.
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,plaque}from'./q-unterstrass-figures.js';
const disc=(b,x,y,z,r,d,col,mat='paint',s=18)=>b.at(x,y,z,0,()=>b.cyl(0,-d/2,0,r,r,d,col,mat,s),1,PI/2);
const rose=(b,x,y,z,r,col)=>{ell(b,x,y,z,r,r*.85,r,col,'matte',7);b.torus(x,y,z+r*.62,r*.42,r*.2,'#f4b8c0','matte',8)};
const pot=(b,x,z,r,h,col='#b5633f')=>b.lathe(x,0,z,[[0,0],[r*.7,0],[r*.95,h*.85],[r*1.08,h*.86],[r*1.08,h],[r*.9,h],[r*.88,h*.9],[0,h*.9]],col,'matte',14);
const toycar=(b,x,y,z,ry,col)=>b.at(x,y,z,ry,()=>{b.box(0,.05,0,.2,.08,.42,col,'paint').box(0,.13,-.02,.17,.08,.22,'#2b3a44','paint').box(0,.2,-.02,.16,.015,.18,col,'paint');for(const s of[-1,1])for(const k of[-1,1])b.at(s*.1,.05,k*.13,0,()=>b.cyl(0,-.015,0,.045,.045,.03,'#1d1d1f','matte',9),1,0,PI/2);for(const s of[-1,1])b.box(s*.06,.075,.212,.035,.03,.01,'#fff3c4','light')});
function fox(b,x,y,z,ry){b.at(x,y,z,ry,()=>{const c='#c4622a',w='#f3ebdc',k='#2b211d';ell(b,0,.24,-.12,.13,.17,.19,c);ell(b,0,.38,.03,.1,.19,.1,c);ell(b,0,.36,.09,.065,.15,.06,w);for(const s of[-1,1]){b.cyl(s*.055,0,.1,.022,.03,.3,k,'matte',7);ell(b,s*.055,.02,.13,.028,.022,.045,k,'matte',6)}
  ell(b,0,.62,.07,.1,.085,.095,c);ell(b,0,.59,.15,.055,.045,.09,w);b.at(0,.605,.14,0,()=>b.cone(0,0,0,.05,.16,c,'matte',9),1,PI/2);b.sphere(0,.61,.3,.018,k,'matte',7);for(const s of[-1,1]){b.at(s*.06,.68,.05,0,()=>{b.cone(0,0,0,.04,.12,c,'matte',6).cone(0,.07,.001,.022,.056,k,'matte',6)},1,0,-s*.2);b.sphere(s*.045,.645,.152,.012,k,'paint',6)}
  b.tube([[0,.1,-.28],[.18,.08,-.32],[.32,.08,-.16],[.34,.09,.02]],.065,c,'matte',9,true);ell(b,.34,.09,.06,.062,.062,.08,w)})}
const snail=(b,x,y,z,ry,s=1)=>b.at(x,y,z,ry,()=>{b.tube([[0,.03,-.2],[0,.03,0],[0,.04,.14],[0,.12,.2],[0,.16,.21]],.032,'#b79c78','matte',8,true);b.sphere(0,.17,.215,.035,'#b79c78','matte',8);for(const k of[-1,1]){b.tube([[k*.015,.19,.22],[k*.04,.28,.25]],.007,'#b79c78','matte',5);b.sphere(k*.04,.285,.25,.014,'#2a211c','matte',6)}
  for(const k of[-1,1])b.at(k*.045,.17,-.04,PI/2,()=>{b.torus(0,0,0,.09,.035,'#8a5a34','matte',16).torus(0,0,k*.02,.045,.03,'#c08a52','matte',12)});ell(b,0,.17,-.04,.06,.125,.125,'#a06c40','matte',12)},s);

const finds=[
{id:'unterstrass-krone',title:'Uneasy lies the head',caption:'The stop here is still called Krone, the crown. Somebody has to keep it shiny.',hint:'Where the climb to Schaffhauserplatz begins, look for gold.',x:113.9,z:-1618.7,ry:1.97,build(kit){const b=make(kit);
  table(b,0,.75,1.3,.7,.78,'#6d4a2f');b.box(0,.78,.75,.7,.09,.5,'#7b1f35','matte');
  b.cyl(0,.88,.75,.19,.21,.11,'#d9a92f','gold',20).cyl(0,.875,.75,.2,.22,.03,'#f3efe6','matte',20);
  for(let i=0;i<8;i++){const a=i/8*PI*2,x=Math.sin(a)*.2,z=.75+Math.cos(a)*.2;b.cone(x,.98,z,.05,.16,'#d9a92f','gold',5).sphere(x,1.15,z,.024,i%2?'#b8263a':'#2f62a8','paint',7).sphere(x,.935,z+.0,.022,i%2?'#2f8f5a':'#b8263a','paint',7)}
  person(b,-.05,0,.1,0,{coat:'#f3efe6',legs:'#24262b',hair:'#8d8a86',hands:[[-.24,1.08,.52],[.25,1.17,.6]],apron:'#24262b',nod:.25});ell(b,.23,1.13,.66,.08,.05,.06,'#e6c84a','matte',8);
  b.cyl(.5,.78,.62,.045,.045,.13,'#36588a','paint',12).cyl(.5,.91,.62,.046,.046,.012,'#d8d8d4','metal',12);
  b.tube([[-1.3,3.35,0],[-1.3,3.35,.95]],.025,'#23262a','metal').tube([[-1.3,2.8,.02],[-1.3,3.3,.6]],.018,'#23262a','metal');b.torus(-1.3,2.92,.8,.33,.03,'#d9a92f','gold',24);
  b.tube([[-1.3,3.35,.8],[-1.3,3.25,.8]],.012,'#23262a','metal');b.slab([[-.19,2.78],[.19,2.78],[.24,3.06],[.1,2.93],[0,3.1],[-.1,2.93],[-.24,3.06]].map(p=>[p[0]-1.3,p[1]]),.82,.04,'#d9a92f','gold');
  plaque(b,'Bitte nicht aufsetzen',0,.62,1.115,{bg:'#f3efe6',color:'#7b1f35',size:.07});return b}},
{id:'unterstrass-nidere-strass',title:'Lower road, higher effort',caption:'In 1408 this was the “nidere Strass”, the lower road out of Zurich to Schaffhausen. The hill was never told.',hint:'On Beckenhofstrasse, a walker studies a stone.',x:166.6,z:-1556.5,ry:-1.15,build(kit){const b=make(kit);
  b.slab([[-.3,-.3],[.3,-.3],[.3,.95],[.22,1.12],[0,1.2],[-.22,1.12],[-.3,.95]],1.0,.24,'#b7b0a0','stone');
  b.text('SCHAFF-',0,.92,1.015,{size:.115,color:'#3a352d',weight:700}).text('HAUSEN',0,.77,1.015,{size:.115,color:'#3a352d',weight:700}).text('obsi →',0,.55,1.015,{size:.12,color:'#7c2a22',weight:700});
  for(let i=0;i<7;i++)ell(b,-.32+i*.11,.02,1.03+(i%2)*.05,.06,.07,.05,'#5d7a3b','leaf',6);
  person(b,-.95,0,.85,.75,{coat:'#6f5638',legs:'#4a4438',hat:'felt',hatCol:'#3d3a2c',beard:'#b9b2a6',hair:'#b9b2a6',hands:[[-.32,1.0,.3],[.3,1.35,.22]],nod:.12});
  b.at(-.95,0,.85,.75,()=>{b.tube([[-.33,0,.34],[-.31,1.42,.28]],.018,'#7d5a35','wood');ell(b,0,1.22,-.24,.2,.24,.13,'#59653f');b.box(0,1.45,-.24,.34,.1,.14,'#a33d2e','matte')});
  b.at(.95,0,.8,-.35,()=>{ell(b,0,.42,0,.17,.17,.34,'#8d8172');for(const s of[-1,1])for(const k of[-1,1])b.cyl(s*.1,0,k*.23,.026,.035,.35,'#7a6f62','matte',7);ell(b,0,.66,.36,.085,.09,.14,'#8d8172');ell(b,0,.62,.48,.04,.04,.06,'#3a332d');for(const s of[-1,1]){b.at(s*.045,.73,.28,0,()=>b.cone(0,0,0,.03,.2,'#7a6f62','matte',6),1,0,-s*.2);b.sphere(s*.055,.69,.44,.012,'#1d1916','paint',6)}b.tube([[0,.45,-.33],[.05,.3,-.42]],.02,'#4b423a','matte');for(const s of[-1,1])ell(b,s*.2,.45,-.02,.08,.15,.2,'#b98d4d')});
  return b}},
{id:'unterstrass-beckenhof',title:'The garden that shrank in the wash',caption:'The Beckenhof estate once reached down to the Limmat. About a fifth of its land is left, and the gardener has measured twice.',hint:'In the park of the old country house, between two streets.',x:189.5,z:-1382,ry:.4,build(kit){const b=make(kit);
  person(b,-.75,0,0,.6,{coat:'#4f6f4a',legs:'#5a4a36',hat:'felt',hatCol:'#d8bf83',apron:'#8a7448',hands:[[-.2,1.05,.36],[.18,1.0,.38]],nod:.3,beard:'#6b5138'});
  b.at(-.52,1.03,.3,.6,()=>{disc(b,0,0,.08,.085,.05,'#e8b92e');disc(b,0,0,.11,.03,.02,'#2a2a2a')});b.face([[-.42,1.0,.36],[1.25,.16,.7],[1.25,.2,.7],[-.42,1.04,.36]],'#f0d23c','paint').face([[-.42,1.04,.36],[1.25,.2,.7],[1.25,.16,.7],[-.42,1.0,.36]],'#f0d23c','paint');
  b.cyl(1.27,-.1,.7,.018,.02,.5,'#8a6238','wood',6);
  // the baroque garden, as much of it as is left
  b.box(.35,-.15,1.25,1.7,.24,1.1,'#a5a094','stone').box(.35,.05,1.25,1.58,.06,.98,'#d5c39c','matte');
  for(const s of[-1,1])for(const k of[-1,1]){const X=.35+s*.4,Z=1.25+k*.25;b.box(X,.1,Z-.17,.62,.1,.05,'#3f6636','matte').box(X,.1,Z+.17,.62,.1,.05,'#3f6636','matte').box(X-.29,.1,Z,.05,.1,.3,'#3f6636','matte').box(X+.29,.1,Z,.05,.1,.3,'#3f6636','matte');for(let i=0;i<5;i++)ell(b,X-.2+i*.1,.14,Z+(i%2?.05:-.05),.035,.035,.035,['#d8486a','#f0c93e','#e9e4f2'][(i+s+k+4)%3],'matte',6);b.cone(X+s*.29,.12,Z+k*.17,.06,.3,'#355c30','matte',8)}
  b.cyl(.35,.1,1.25,.13,.13,.07,'#cfc8b8','stone',16).cyl(.35,.165,1.25,.11,.11,.012,'#5f94a6','glass',16).cyl(.35,.16,1.25,.015,.025,.16,'#cfc8b8','stone',8);
  b.tube([[-.75,0,1.45],[-.75,.75,1.45]],.02,'#8a6238','wood');b.at(-.75,.62,1.47,0,()=>{b.box(0,0,0,.7,.3,.03,'#f3efe2','wood').text('Limmat: früher hier',0,.2,.02,{size:.066,color:'#28495c',weight:700}).text('jetzt: weiter unten',0,.09,.02,{size:.06,color:'#7c2a22'})});return b}},
{id:'unterstrass-1893',title:'One village, slightly used',caption:'Until 1893 Unterstrass was a municipality of its own. Then it was packed up and handed to the city.',hint:'On Schaffhauserstrasse, somebody is moving a whole council.',x:91.8,z:-1669.4,ry:1.94,build(kit){const b=make(kit);
  crate(b,-.95,0,.75,.75,.5,.6);crate(b,-.9,.52,.72,.6,.4,.5,'#b98f5c');crate(b,1.0,0,.8,.8,.55,.6,'#96703f');
  b.box(-.95,.16,1.07,.6,.18,.012,'#f3efe2').text('PROTOKOLLE',-.95,.25,1.08,{size:.085,color:'#33291d',weight:700}).box(-.9,.64,.99,.5,.16,.012,'#f3efe2').text('STEMPEL',-.9,.72,1.0,{size:.085,color:'#33291d',weight:700}).box(1,.2,1.12,.64,.18,.012,'#f3efe2').text('AN: ZÜRICH',1,.29,1.13,{size:.09,color:'#7c2a22',weight:700});
  for(let i=0;i<6;i++)b.at(1-.3+i*.12,.3,.8,0,()=>b.box(0,0,0,.09,.36,.36,['#6e2b2b','#2f4a3a','#2b3f5c','#7a5a2a'][i%4]).box(0,.1,.185,.08,.07,.01,'#eadfc4'),1,0,(i-2.5)*.03);
  person(b,.02,0,.5,0,{coat:'#26282d',legs:'#3a3d44',hair:'#6b625a',beard:'#6b625a',hands:[[-.2,1.12,.36],[.2,1.12,.36]],nod:.1});
  b.cyl(0,1.67,.5,.19,.19,.02,'#17181b','matte',18).cyl(0,1.68,.5,.12,.125,.26,'#17181b','matte',18).cyl(0,1.7,.5,.127,.127,.04,'#5a5d64','matte',18);
  b.box(0,1.04,.88,.42,.3,.03,'#8d6a3c','wood').box(0,1.06,.9,.36,.26,.01,'#f6f1e2').text('1893',0,1.21,.91,{size:.12,color:'#33291d',weight:700}).text('Alles muss mit',0,1.11,.91,{size:.045,color:'#33291d'});
  cat(b,-.9,.93,.72,.3,'#6e6a66');return b}},
{id:'unterstrass-tram-1897',title:'Next stop, the kitchen',caption:'The tramway from Zurich to Oerlikon and Seebach opened in 1897. This model of it is still running late.',hint:'Up on Schaffhauserstrasse, a very short tram line.',x:97.1,z:-1799.7,ry:-1.62,build(kit){const b=make(kit);
  return tramScene(b)}},
{id:'unterstrass-schaffhauserplatz',title:'Right of way, eventually',caption:'In 1971 Schaffhauserplatz was rebuilt to suit the car. One local never accepted the new timetable.',hint:'By the square with the tram shelter, a queue that is not moving.',x:79.7,z:-2098.9,ry:-1.72,build(kit){const b=make(kit);
  b.box(0,-.2,1.0,2.9,.24,1.3,'#4b4d50','matte').box(0,-.2,.28,2.9,.29,.14,'#b9b5aa','stone');for(let i=0;i<5;i++)b.box(.25,.045,.5+i*.25,.5,.012,.13,'#f0c62f','paint');
  snail(b,.25,.06,.85,.25,1.5);
  [['#b3312b',-.35],['#e8e4d8',-.8],['#2e6a9e',-1.23]].forEach(([c,x])=>toycar(b,x,.045,1.25,PI/2,c));[['#d98a2b',.85],['#3e7a4c',1.28]].forEach(([c,x])=>toycar(b,x,.045,.72,-PI/2,c));
  b.cyl(.68,.04,1.45,.012,.012,.5,'#8a8f92','metal',8);b.at(.68,.44,1.465,0,()=>{b.box(0,0,0,.24,.24,.015,'#1f56a0','paint').slab([[-.08,.035],[.08,.035],[0,.2]],.012,.004,'#fff').text('1971',0,-.055,.012,{size:.075,color:'#222',bg:'#f4f1e6',weight:700})});
  person(b,-1.05,0,.18,.5,{coat:'#e07a28',legs:'#31405a',hands:[[-.28,.95,.15],[.33,1.6,.3]],hair:'#7a4a25'});b.at(-1.05,0,.18,.5,()=>{b.cyl(.33,1.55,.32,.012,.012,.28,'#d8d8d8','metal',6);disc(b,.33,1.92,.32,.12,.02,'#c2281f');disc(b,.33,1.92,.335,.085,.01,'#fff');b.box(0,1.12,.19,.32,.05,.015,'#f5f0b8','light')});return b}},
{id:'unterstrass-roeslischuer',title:'A barn, a rose, an accordion',caption:'The neighbourhood association meets in the Röslischüür, the little rose barn on Röslistrasse. Rehearsal is whenever he feels like it.',hint:'Follow Röslistrasse and listen for a waltz.',x:133.7,z:-1650.6,ry:.34,build(kit){const b=make(kit),r=kit.rng('roesli');
  b.box(-.0,-.3,.05,2.1,2.55,.08,'#7a5334','wood');for(let i=0;i<9;i++)b.box(-.92+i*.23,-.3,.1,.2,2.5,.03,i%2?'#8a6040':'#805838','wood');for(const y of[.35,1.75])b.box(0,y,.13,1.9,.13,.03,'#5d3e26','wood');b.tube([[-.85,.45,.145],[.85,1.78,.145]],.045,'#5d3e26','wood',4);b.box(0,2.24,.12,2.3,.14,.18,'#5d3e26','wood');
  const P=[];for(const s of[-1,1]){pot(b,s*1.28,.38,.2,.34);const p=[[s*1.28,.3,.38],[s*1.22,1.0,.26],[s*1.16,1.7,.24],[s*.95,2.36,.26],[s*.45,2.5,.26],[0,2.46,.26]];b.tube(p,.018,'#4d6b34','matte',6,true);for(let i=0;i<46;i++){const k=.3+r()*4.6,j=Math.floor(k),f=k-j,q=[0,1,2].map(n=>p[j][n]+(p[j+1][n]-p[j][n])*f);ell(b,q[0]+(r()-.5)*.24,q[1]+(r()-.5)*.24,q[2]+(r()-.4)*.16,.06,.045,.035,i%3?'#3f6b33':'#557f3d','leaf',5);if(i%4===0)P.push(q)}}
  P.forEach((q,i)=>rose(b,q[0]+(r()-.5)*.18,q[1]+(r()-.5)*.18,.38,.05+r()*.02,i%3?'#c92f4a':'#dd5a75'));
  crate(b,-.25,0,.75,.5,.42,.42);b.box(-.25,.42,.75,.5,.03,.42,'#a9814f','wood');person(b,-.25,-.04,.72,.1,{sit:1,coat:'#2f4b72',legs:'#3b342d',hat:'felt',hatCol:'#7c2a22',beard:'#d8d2c6',hair:'#d8d2c6',hands:[[-.33,.82,.3],[.33,.82,.3]],tilt:.12});
  b.at(-.25,-.04,.72,.1,()=>{for(let i=0;i<9;i++)b.box(-.2+i*.05,.68,.3,.03,.3,.17,i%2?'#a3222b':'#e9dfc8');for(const s of[-1,1])b.box(s*.26,.66,.3,.07,.34,.2,'#1f1f23','paint');for(let i=0;i<7;i++)b.box(.28,.69+i*.042,.405,.06,.03,.012,'#f4efe2')});
  b.at(.72,0,.95,-.6,()=>cat(b,0,0,0,0,'#d9a05a'));plaque(b,'Probe: immer',.55,1.95,.16,{bg:'#f3efe2',color:'#7c2a22',size:.085});return b}},
{id:'unterstrass-weinberg',title:'Grand cru, one bottle',caption:'Weinbergstrasse means vineyard hill street. He is keeping the name honest, one pot at a time.',hint:'On Weinbergstrasse, the smallest harvest in town.',x:147.7,z:-1844,ry:1.89,build(kit){const b=make(kit),r=kit.rng('rebe');
  pot(b,-.5,.55,.28,.42);b.cyl(-.5,.3,.55,.02,.02,1.75,'#8a6238','wood',6);b.tube([[-.5,.36,.55],[-.44,.8,.58],[-.56,1.2,.58],[-.48,1.6,.57]],.03,'#5a4029','matte',7,true);b.tube([[-1.15,1.45,.55],[.15,1.45,.55]],.008,'#8d9296','metal');
  for(let i=0;i<34;i++){const x=-1.1+r()*1.2,y=1.5+r()*.42-Math.abs(x+.5)*.25;b.at(x,y,.55+(r()-.5)*.26,r()*2-1,()=>b.slab([[0,-.08],[.07,-.04],[.09,.04],[.03,.05],[0,.1],[-.03,.05],[-.09,.04],[-.07,-.04]],0,.008,i%4?'#5f8a3a':'#87a043','leaf'),1,-.4)}
  for(const[x,y]of[[-.82,1.36],[-.25,1.32],[-.55,1.4]])for(let j=0;j<4;j++)for(let i=0;i<5-j;i++)ell(b,x+(i-(4-j)/2)*.036,y-j*.042,.66+(i%2)*.022,.025,.027,.025,'#4a2a55','paint',6);
  person(b,.42,0,.6,-.6,{coat:'#5b2f3c',legs:'#3f4a3a',hat:'felt',hatCol:'#c9b27a',beard:'#8b6a48',apron:'#3f5f49',hands:[[-.22,1.0,.32],[.12,1.5,.24]],nod:-.12});b.at(.42,0,.6,-.6,()=>glass(b,.12,1.53,.28,'#7a1f3a'));
  crate(b,1.15,0,.7,.5,.3,.4);b.at(1.15,.3,.7,0,()=>{b.box(0,0,0,.48,.03,.38,'#a9814f','wood');b.lathe(0,.03,0,[[0,0],[.045,0],[.045,.2],[.018,.27],[.018,.34],[0,.34]],'#24402c','paint',12);b.cyl(0,.1,0,.047,.047,.09,'#f3eedd','matte',12)});plaque(b,'Jahrgang ausverkauft',1.15,.17,.93,{bg:'#f3efe2',color:'#5b2f3c',size:.045});
  pigeon(b,1.65,0,1.0,-.8);return b}},
{id:'unterstrass-fuchs',title:'He read the recycling calendar',caption:'City foxes know the rule too: rubbish goes out in the official Züri-Sack, and not the night before.',hint:'Higher up Schaffhauserstrasse, something red behind the bags.',x:62.3,z:-1934.3,ry:1.76,build(kit){const b=make(kit);
  const bag=(x,z,s,ry)=>b.at(x,0,z,ry,()=>{b.lathe(0,0,0,[[0,0],[.2,.01],[.27,.12],[.25,.32],[.14,.47],[.045,.54],[.04,.57],[.1,.66],[.0,.63]],'#e9eef0','paint',11);b.torus&&b.at(0,.555,0,0,()=>b.torus(0,0,0,.045,.012,'#1f5fa8','matte',10),1,PI/2);b.text('Züri-Sack',0,.24,.272,{size:.085,color:'#1f5fa8',weight:700})},s);
  bag(-.85,.55,1.1,.15);bag(-.35,.42,1.25,-.1);bag(-.6,.95,.9,.3);fox(b,.35,0,.85,-.15);
  b.at(.62,0,1.2,-.35,()=>{b.box(0,.02,0,.42,.012,.3,'#f6f1e2')});
  b.box(1.05,.95,.05,.62,.85,.04,'#f6f1e2','paint').box(1.05,1.65,.08,.62,.15,.012,'#1f5fa8').text('ABFUHR',1.05,1.725,.09,{size:.09,color:'#fff',weight:700});for(let i=0;i<5;i++)for(let j=0;j<4;j++)b.box(.83+i*.11,1.02+j*.14,.078,.085,.1,.008,(i+j*2)%7===3?'#d8662a':'#dcd7c8');b.torus(1.05,1.35,.09,.07,.01,'#c2281f','paint',14);
  b.lathe(.95,0,.75,[[0,0],[.1,0],[.17,.03],[.18,.035]],'#eef0ee','paint',14);for(let i=0;i<4;i++)b.at(.87+i*.045,.04,.75,0,()=>b.box(0,0,0,.012,.02,.12,'#efe8d6'));b.box(.95,.04,.75,.2,.02,.014,'#efe8d6');return b}},
{id:'unterstrass-chatzeleitere',title:'Mind the gap, Minka',caption:'A cat ladder, that very Swiss piece of public transport. The upstairs passenger has not validated her ticket.',hint:'In the Riedtli streets, look for a very narrow staircase.',x:240.5,z:-1850.1,ry:-.81,build(kit){const b=make(kit);
  const L=[[-1.3,.06,.35],[1.0,1.02,.35]],M=[[1.0,1.08,.35],[-.7,1.95,.35]];for(const[a,c]of[L,M]){const n=9;for(const k of[-.09,.09])b.tube([[a[0],a[1],a[2]+k],[c[0],c[1],c[2]+k]],.016,'#a47a4a','wood');for(let i=0;i<=n;i++){const f=i/n;b.box(a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f,.35,.07,.022,.25,'#b88d58','wood')}}
  b.box(1.12,.98,.24,.42,.05,.46,'#8f683d','wood').box(-.85,1.93,.24,.5,.05,.46,'#8f683d','wood');for(const[x,y]of[[1.12,.75],[-.85,1.7]])b.tube([[x,y-.1,0],[x,y+.24,.4]],.018,'#3b3f42','metal');
  b.box(-.85,1.98,.03,.5,.6,.06,'#ece6d8','wood').box(-.85,2.03,.065,.36,.46,.02,'#2b2723');b.box(-.85,2.52,.12,.62,.06,.24,'#7b4a38','wood');
  cat(b,-.85,1.98,.3,.2,'#3b3634');b.at(-.02,.62,.35,PI/2,()=>cat(b,0,0,0,0,'#d58a3f',{lie:1}),1,0,0);cat(b,1.12,1.03,.28,-.5,'#b9b4aa');
  b.tube([[-1.55,0,.6],[-1.55,1.35,.6]],.02,'#9aa0a4','metal');b.at(-1.55,1.02,.63,0,()=>{b.box(0,0,0,.42,.34,.03,'#1d4f9c','paint').text('Chatzelei-',0,.23,.02,{size:.075,color:'#fff',weight:700}).text('tere',0,.13,.02,{size:.075,color:'#fff',weight:700}).text('alle 7 Min.',0,.05,.02,{size:.05,color:'#ffe07a'})});
  b.lathe(-1.0,0,.85,[[0,0],[.1,0],[.13,.06],[.115,.06],[.09,.02],[0,.02]],'#b8322c','paint',14);ell(b,-1.0,.045,.85,.09,.03,.09,'#6b4326','matte',8);return b}},
{id:'unterstrass-waschplan',title:'The Tuesday war',caption:'The laundry-room timetable: a Swiss constitution on one sheet of A4. She has Tuesday. She has always had Tuesday.',hint:'On Rötelstrasse, eleven socks and one clear conscience.',x:57.7,z:-1830.2,ry:-.85,build(kit){const b=make(kit);
  b.box(-.75,0,.42,.66,.88,.62,'#f1f1ee','paint');disc(b,-.75,.42,.735,.22,.03,'#b9bec2','metal',24);disc(b,-.75,.42,.755,.17,.02,'#40525e','glass',24);b.box(-.75,.75,.736,.6,.1,.012,'#d9dcdc','paint');
  for(let i=0;i<4;i++)disc(b,-.95+i*.13,.8,.745,.022,.02,i?'#8f979b':'#c2281f');
  person(b,.12,0,.6,0,{coat:'#b9577d',legs:'#4a5570',hair:'#c9c3ba',apron:'#e9e2f0',hands:[[-.26,.98,.12],[.12,1.18,.32]],nod:.05});b.sphere(.12,1.74,.52,.07,'#c9c3ba','matte',9);b.tube([[.12,1.18,.95],[.12,1.02,.96]],.012,'#d2a83a','gold');b.torus(.12,1.2,.95,.03,.01,'#d2a83a','gold',10);
  b.box(.8,1.12,.05,.62,.8,.03,'#fbfaf4','paint').text('WASCHPLAN',.8,1.83,.07,{size:.085,color:'#1c3f6e',weight:700});['Mo','Di','Mi','Do','Fr'].forEach((d,i)=>{const y=1.69-i*.12;b.text(d,.57,y,.07,{size:.065,color:'#333'}).box(.86,y-.04,.068,.4,.085,.008,i===1?'#c2281f':'#e1e4e2');if(i===1)b.text('ICH',.86,y,.078,{size:.075,color:'#fff',weight:700})});
  b.tube([[-1.4,2.12,.4],[-.2,2.03,.4],[1.4,2.12,.4]],.008,'#e9e9e4','matte',5,true);for(const s of[-1,1])b.tube([[s*1.4,2.12,0],[s*1.4,2.12,.44]],.016,'#5a6064','metal');
  const C=['#c2412f','#2e6a9e','#e3b83c','#3e7a4c','#e9e4da','#7b4a8c'];for(let i=0;i<11;i++){const x=-1.25+i*.25,y=2.02-(1-Math.abs(x)/1.4)*.06,c=C[i%6];b.box(x,y-.24,.4,.08,.27,.03,c).box(x+.035,y-.28,.4,.15,.075,.03,c).box(x,y+.0,.4,.082,.03,.034,'#f5f1e6').box(x,y+.03,.4,.018,.07,.03,'#b88d58','wood')}
  b.lathe(1.15,0,.7,[[0,0],[.2,0],[.26,.3],[.24,.3],[.19,.03]],'#c79a5c','wood',14);for(let i=0;i<6;i++)ell(b,1.05+(i%3)*.1,.28+(i>2?.06:0),.65+(i%2)*.1,.09,.06,.08,C[(i*5+1)%6],'matte',7);return b}},
{id:'unterstrass-schneemaa',title:'Out of season',caption:'He took a job in ice cream. The working conditions are excellent; the queue is cold.',hint:'On Hotzestrasse, someone who should not be out in July.',x:231,z:-1949.6,ry:2.31,build(kit){const b=make(kit);
  b.at(-.35,0,.55,.1,()=>{ell(b,0,.36,0,.4,.4,.38,'#f4f8fa','matte',16);ell(b,0,.95,0,.3,.29,.28,'#f4f8fa','matte',14);ell(b,0,1.38,0,.21,.21,.2,'#f4f8fa','matte',14);b.at(0,1.37,.19,0,()=>b.cone(0,0,0,.035,.24,'#e07a28','matte',8),1,PI/2);for(const s of[-1,1])b.sphere(s*.075,1.45,.17,.022,'#1c1c1e','matte',7);for(let i=0;i<5;i++){const a=(i-2)*.32;b.sphere(Math.sin(a)*.11,1.31-Math.cos(a)*.05,.185,.012,'#1c1c1e','matte',5)}for(let i=0;i<3;i++)b.sphere(0,.8+i*.13,.275,.022,'#b8322c','paint',7);
   b.cyl(0,1.53,0,.2,.21,.03,'#f7e8c3','matte',16).cyl(0,1.55,0,.13,.14,.13,'#f7e8c3','matte',16).cyl(0,1.56,0,.143,.143,.04,'#c2412f','matte',16);b.tube([[-.26,1.05,0],[-.5,1.2,.1],[-.66,1.45,.14]],.018,'#5a4029','matte');b.tube([[.26,1.05,.05],[.5,1.08,.25],[.72,1.18,.32]],.018,'#5a4029','matte');b.torus&&b.at(0,1.2,0,0,()=>b.torus(0,0,0,.17,.05,'#2e7f86','matte',16),1,PI/2);
   b.at(.72,1.32,.32,0,()=>b.cone(0,0,0,.05,.17,'#d6a458','matte',10),1,PI);ell(b,.72,1.36,.32,.062,.06,.062,'#f0a7b8','matte',9);ell(b,.72,1.44,.32,.05,.05,.05,'#8fc9a0','matte',9)});
  b.at(.72,0,.62,0,()=>{b.box(0,.28,0,1.0,.62,.56,'#8fc6cf','paint').box(0,.9,0,1.06,.05,.62,'#f7f3e8','paint').box(0,.42,.285,.86,.34,.01,'#f7f3e8').text('Glacé Schmelz',0,.64,.295,{size:.115,color:'#c2412f',weight:700}).text('bitte rasch wählen',0,.5,.295,{size:.06,color:'#28495c'});for(const s of[-1,1])b.at(s*.36,.2,.31,0,()=>{b.torus(0,0,0,.18,.02,'#22262a','matte',18);for(let i=0;i<3;i++)b.at(0,0,0,0,()=>b.box(0,-.17,0,.012,.34,.012,'#9aa0a4','metal'),1,0,i*PI/3)});
   ['#f0a7b8','#8fc9a0','#5a3826','#f4e3a5'].forEach((c,i)=>{b.cyl(-.34+i*.22,.95,0,.09,.08,.06,'#c9ced0','metal',14);ell(b,-.34+i*.22,1.0,0,.08,.05,.08,c,'matte',10)});b.cyl(.44,.95,-.2,.018,.018,1.25,'#d8d8d4','metal',8);for(let i=0;i<8;i++){const a=i/8*PI*2,c=(i+1)/8*PI*2,p=q=>[.2+Math.sin(q)*.85,2.02,-.05+Math.cos(q)*.62];const t=[.2,2.32,-.05];b.face([p(a),p(c),t],i%2?'#f7f3e8':'#c2412f').face([p(c),p(a),t.map((v,k)=>k===1?v-.015:v)],i%2?'#f7f3e8':'#c2412f')}b.tube([[.44,2.18,-.2],[.2,2.32,-.05]],.016,'#d8d8d4','metal')});
  b.at(-1.15,0,.5,.5,()=>{for(const s of[-1,1]){b.tube([[s*.17,.03,-.45],[s*.17,.03,.35],[s*.17,.12,.5],[s*.17,.28,.52]],.018,'#8f6a3f','wood',6,true);for(const k of[-.3,.2])b.box(s*.17,.03,k,.03,.2,.03,'#8f6a3f','wood')}for(let i=-2;i<3;i++)b.box(i*.08,.23,-.05,.055,.02,.85,'#b88d58','wood');b.tube([[-.17,.26,.52],[.17,.26,.52]],.014,'#8f6a3f','wood')});
  pigeon(b,-.75,0,1.3,2.6);return b}},
];
/** a clockwork tram on a small oval of track, with its proud owner */
function tramScene(b){const oval=(rx,rz,n=36)=>Array.from({length:n+1},(_,i)=>[Math.sin(i/n*PI*2)*rx,.03,1.05+Math.cos(i/n*PI*2)*rz]);
  b.tube(oval(1.12,.72),.011,'#a5abb0','metal',5).tube(oval(.96,.56),.011,'#a5abb0','metal',5);
  for(let i=0;i<30;i++){const a=i/30*PI*2;b.at(Math.sin(a)*1.04,0,1.05+Math.cos(a)*.64,Math.atan2(Math.sin(a)*.64,Math.cos(a)*1.04),()=>b.box(0,.004,0,.04,.016,.26,'#6d4a2f','wood'))}
  b.at(.1,.04,1.69,PI/2,()=>{for(const s of[-1,1])for(const k of[-.13,.13])b.at(s*.08,.045,k,0,()=>b.cyl(0,-.01,0,.045,.045,.02,'#2a2c30','metal',10),1,0,PI/2);
   b.box(0,.06,0,.21,.05,.66,'#3a3d42','paint').box(0,.11,0,.22,.14,.46,'#2a5ea8','paint').box(0,.24,0,.225,.02,.47,'#e0c36a','paint').box(0,.26,0,.19,.13,.44,'#2b3a44','glass');
   for(const s of[-1,1])for(let i=0;i<5;i++)b.box(s*.1,.26,-.22+i*.11,.022,.13,.022,'#f3efe2','paint');
   for(const k of[-1,1]){b.box(0,.11,k*.32,.2,.11,.02,'#2a5ea8','paint');for(const s of[-1,1])b.box(s*.095,.11,k*.32,.014,.28,.014,'#d9b24a','gold');b.sphere(0,.17,k*.335,.022,'#fff3c4','light',8)}
   b.box(0,.39,0,.25,.025,.7,'#e9e4d6','paint').box(0,.415,0,.13,.04,.42,'#e9e4d6','paint');b.tube([[0,.45,0],[0,.62,-.2]],.007,'#2a2c30','metal');
   b.at(.113,.18,0,PI/2,()=>b.text('OERLIKON',0,0,0,{size:.07,color:'#fff',weight:700}));b.at(-.113,.18,0,-PI/2,()=>b.text('OERLIKON',0,0,0,{size:.07,color:'#fff',weight:700}))});
  person(b,-.1,-.32,.62,.15,{sit:1,coat:'#33506b',legs:'#4a4036',beard:'#e4dfd4',hair:'#e4dfd4',hands:[[-.25,.7,.25],[.3,1.05,.25]],nod:.2});b.at(-.1,-.32,.62,.15,()=>{b.cyl(0,1.32,0,.115,.12,.07,'#1f2c40','matte',16).cyl(0,1.39,0,.135,.13,.03,'#1f2c40','matte',16).box(0,1.32,.12,.17,.015,.09,'#15181d','paint')});
  b.cyl(-.1,0,.58,.2,.2,.16,'#7b1f35','matte',16);
  b.at(.98,0,.3,-.2,()=>{b.cyl(0,0,0,.02,.02,1.25,'#8a8f92','metal',8).box(0,1.12,.01,.42,.26,.03,'#1d4f9c','paint').text('Stube',0,1.3,.03,{size:.085,color:'#fff',weight:700}).text('Chuchi',0,1.19,.03,{size:.075,color:'#ffe07a',weight:700})});
  cat(b,-1.0,0,.35,.6,'#8a7f74');return b}
export default{id:'q-unterstrass',name:'Unterstrass',x:160,z:-1547,finds,
shops:[
[111.2,-1627.4,'Bäckerei Obsi','bakery','#7a4a22','#fff3d6','#e8c98a'],[105.6,-1639.3,'Café Steigung','cafe','#2f5d50','#fff','#2f5d50',1],[117.4,-1665,'Coiffeur Scheitel','hairdresser','#1f2a44','#f4e9d0'],[107.9,-1690,'Velo Rückewind','bicycle','#c2412f','#fff',0,1],[83.8,-1708.1,'Kiosk Halbi','kiosk','#e0b62d','#222'],[101.3,-1715.2,'Trattoria Da Salita','restaurant','#7b1f2a','#fff','#2f6b43'],
[78,-1737.5,'Apotheke zum Fingerhut','pharmacy','#1f7a4a','#fff',0,'+'],[78.7,-1753.3,'Buchhandlung Eselsohr','books','#28364f','#f3e6c4','#28364f'],[97.2,-1753.8,'Schuhmacher Absatz','shoes','#4b3423','#f3e6c4'],[96.8,-1765.7,'Blumen Ringelblueme','florist','#4d7a3a','#fff','#8fb36a'],[95.8,-1784.8,'Uhren Fünf vor Zwölf','watches','#23262b','#e0c070'],
[76.6,-1837.7,'Metzgerei Cervelat & Sohn','butcher','#a3272b','#fff','#b8443e'],[97,-1838.8,'Istanbul Çay Evi','cafe','#b5452c','#fff'],[73.9,-1868.7,'Papeterie Eselbrugg','stationery','#e2a72e','#262626','#e2a72e'],[95.4,-1871.4,'Nähatelier Fadegrad','tailor','#6c3a66','#fff'],[93.7,-1894.2,'Quartierlade Unterstrass','grocery','#3b6b43','#fff','#cfdcae',1],[68,-1909.8,'Pho Hügel','restaurant','#1f5b5a','#ffe7a8','#c2412f'],[89,-1916.3,'Optik Durchblick','optician','#0f4a66','#fff'],
[85.6,-1933.8,'Käserei Loch an Loch','cheese','#e6bd42','#3a2a18','#f2dc8c',1],[80.6,-1961,'Confiserie Zuckerguss','confectionery','#d98a9c','#3a1f28','#f0c3cd'],[56.8,-1966.8,'Schallplatten Rille 33','music','#1d1d20','#f0c62f'],[54.3,-1979.1,'Weinhandlung Zapfezieher','wine','#5b2036','#f3e6c4'],[52.8,-1993.8,'Reinigung Fleckenlos','dry_cleaning','#2e6a9e','#fff'],[77.2,-2064.6,'Bistro Platzhirsch','restaurant','#2f3f2f','#f3e6c4','#2f3f2f'],[38.8,-2053.9,'Gelateria Due Palline','ice_cream','#e8f0ea','#b8324a','#f0b8c0'],
[61.9,-2174.1,'Kebab Nordlicht','fast_food','#c2412f','#fff'],[65.3,-2197.5,'Brocki Allerhand','second_hand','#4a5a6a','#ffd98a'],[68.2,-2216.3,'Musikhaus Halbton','instruments','#3a2a48','#fff'],
[125.2,-1567.5,'Drogerie Kamille','chemist','#3e7a6a','#fff','#dfe8c8'],[123.6,-1582.8,'Spielwaren Eile mit Weile','toys','#d8662a','#fff'],[143.2,-1403.8,'Take-away Zum Löffel','fast_food','#8a5a2a','#fff'],[151.6,-1328.2,'Schreinerei Spanlos','carpenter','#6d4a2f','#fff'],[172.4,-1234,'Bar Zur Haltestelle','bar','#1f2a44','#ffcf70',0,1],
[102.1,-1968.9,'Tierlilade Schnurrli','pets','#5a7a9a','#fff'],[27.7,-1837.9,'Tee & Teig','cafe','#7a8a5a','#fff'],
].map(([x,z,name,kind,color,text,awning,blade])=>({x,z,name,kind,color,text,...(awning?{awning}:{}),...(blade?{blade:blade===1?true:blade}:{})})),
lines:[
'S goht nume no chli obsi. Das säg i sit em Beckehof.',
'Understrass, nöd Oberstrass! Das isch en Unterschied, gäll.',
'Häsch de Wöschchuchi-Schlüssel gseh? Hüt isch Ziischtig!',
'De Fuchs isch scho wider vor de Müllabfuehr da gsi.',
'Am Schaffhuuserplatz stiig ich immer us, eifach us Gwohnet.',
'Früher war das ein eigenes Dorf. Meine Grossmutter hat es nie verziehen.',
'Bergab bin ich in fünf Minuten im Büro. Über den Heimweg sprechen wir nicht.',
'Entschuldigung, ist das hier noch Kreis 6 oder schon ein Ausflug?',
'Der Beckenhof ist mein Garten. Ich teile ihn nur mit der ganzen Stadt.',
'They call it the lower road. Lower than what?',
'I came for one year. That was three washing schedules ago.',
'Is it uphill both ways, or is that just my bike?']};
