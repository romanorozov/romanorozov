// Mühlebach: eleven small scenes between Kreuzplatz and Höschgasse, invented shop signs, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,bay,plaque}from'./q-muehlebach-figures.js';
const rope=(b,p,q,r=.012,c='#c9b487')=>b.tube([p,q],r,c,'matte',5);
/** a horse looking along +x */
const horse=(b,x,z,c,m)=>b.at(x,0,z,0,()=>{
  ell(b,0,1.18,0,.72,.33,.29,c);ell(b,-.5,1.22,0,.34,.33,.29,c);ell(b,.48,1.2,0,.3,.34,.26,c);
  for(const[X,Z,k]of[[-.6,-.15,-.05],[-.6,.15,.04],[.55,-.14,0],[.55,.14,.03]]){limb(b,[[X,1.05,Z],[X-.03+k,.55,Z],[X+k,.1,Z]],.065,c);b.cyl(X+k,.12,Z,.065,.075,.16,'#efe6d6','matte',8).cyl(X+k,0,Z,.09,.075,.1,'#2a2420','matte',8)}
  b.tube([[.6,1.3,0],[.88,1.62,0],[1.02,1.86,0]],.155,c,'matte',9,true);b.at(1.12,1.82,0,0,()=>{ell(b,0,0,0,.26,.12,.105,c);ell(b,.2,-.01,0,.09,.085,.08,'#8d7a6a')},1,0,-.75);
  for(const s of[-1,1]){b.at(.98,1.93,s*.07,0,()=>b.cone(0,0,0,.035,.15,c,'matte',6));b.sphere(1.12,1.87,s*.098,.018,'#17110d','paint',6)}
  for(let i=0;i<8;i++)ell(b,.58+i*.055,1.52+i*.062,0,.07,.1,.045,m,'matte',6);b.tube([[-.8,1.35,0],[-.93,1.2,0],[-.95,.65,0]],.065,m,'matte',7,true)});
const duck=(b,x,z,ry,s,c,head)=>b.at(x,0,z,ry,()=>{ell(b,0,.17,0,.1,.09,.17,c);ell(b,0,.22,-.16,.05,.035,.07,c);b.cyl(0,.2,.12,.045,.035,.14,head,'matte',8);ell(b,0,.37,.13,.058,.055,.065,head);b.at(0,.35,.2,0,()=>ell(b,0,0,0,.032,.012,.05,'#e8a32e'));
  for(const k of[-1,1]){b.sphere(k*.045,.385,.165,.01,'#111','paint',5);b.cyl(k*.045,.02,0,.01,.01,.09,'#e08a22','matte',5).box(k*.045,0,.03,.055,.015,.08,'#e08a22');b.face([[k*.105,.25,.13],[k*.105,.25,-.02],[k*.112,.12,.05]],'#ff7a1a','light').face([[k*.112,.12,.05],[k*.105,.25,-.02],[k*.105,.25,.13]],'#ff7a1a','light')}
  b.torus&&b.at(0,.3,.12,0,()=>b.torus(0,0,0,.05,.014,'#ff7a1a','light',10),1,PI/2)},s);

const finds=[
{id:'muehlebach-kreuz',title:'Crossed purposes',caption:'Kreuzplatz is named after a cross that once stood here. This pilgrim has come a few centuries late and is asking for the tram.',hint:'A scallop shell and a stone cross by Kreuzplatz.',x:1329.5,z:950.1,ry:2.73,build(kit){const b=make(kit),S='#b8b0a0';
  b.box(-.6,-.6,.5,1,.75,.8,S,'stone').box(-.6,.15,.5,.72,.2,.56,'#aaa292','stone').box(-.6,.35,.5,.24,1.95,.2,S,'stone').box(-.6,1.62,.5,.98,.24,.19,S,'stone');for(const s of[-1,1])b.box(-.6+s*.5,1.58,.5,.06,.32,.24,'#aaa292','stone');b.box(-.6,2.28,.5,.32,.06,.24,'#aaa292','stone');
  b.text('KREUZPLATZ',-.6,.2,.79,{size:.09,color:'#4b453a'});for(let i=0;i<9;i++)ell(b,-1+i*.1,.0,.93+(i%2)*.04,.06,.05,.05,i%3?'#5e7f45':'#83955a','leaf',6);
  person(b,.55,0,.75,.25,{coat:'#7a5a3c',legs:'#5b4836',beard:'#c9c2b4',hair:'#c9c2b4',hat:'felt',hatCol:'#6b4d33',hands:[[-.34,1.2,.28],[.22,1.18,.38]]});
  b.lathe(.55,.42,.75,[[.27,0],[.22,.35],[.19,.62]],'#7a5a3c','matte',12);b.cyl(.27,0,1.09,.018,.02,1.85,'#5a3f28','wood',7).sphere(.27,1.88,1.09,.045,'#5a3f28','wood',8);ell(b,.27,1.5,1.05,.05,.075,.05,'#c98d3c','matte',8);
  b.at(.62,1.71,.9,.25,()=>{for(let i=-2;i<3;i++)b.at(0,0,0,0,()=>b.cone(0,0,0,.013,.07,'#f6ead2','matte',5),1,0,i*.35)});
  b.at(.84,1.14,1.05,.25,()=>b.box(0,0,0,.3,.22,.012,'#fbfaf4').box(-.05,.05,.01,.012,.14,.006,'#d8432e').box(.03,.03,.01,.012,.16,.006,'#2d6fb5').box(0,.1,.012,.24,.012,.006,'#3f9a4d'),1,-.5);
  pigeon(b,-.6,2.34,.5,.6);return b}},

{id:'muehlebach-patumbah',title:'Hand luggage from Sumatra',caption:'Karl Grob came home from Sumatra rich from tobacco and built a villa in Zollikerstrasse, 1883 to 1885. He named it Patumbah, after his plantation.',hint:'Someone on Zollikerstrasse has packed far too much.',x:1425.6,z:1247.6,ry:-.92,build(kit){const b=make(kit),r=kit.rng('patumbah');
  const trunk=(x,y,z,w,h,d,c)=>{b.box(x,y,z,w,h,d,c,'wood');for(const s of[-1,1])b.box(x+s*w*.3,y-.005,z,.06,h+.015,d+.02,'#c49a52','metal').box(x+s*w*.3,y+h*.6,z+d/2+.015,.09,.09,.02,'#e0bd6a','gold');b.box(x,y+h*.7,z+d/2+.006,w+.01,.02,.01,'#2b1d14')};
  trunk(-.75,0,.5,1.25,.55,.7,'#6e3b2a');trunk(-.85,.56,.48,1,.42,.58,'#2f5a53');trunk(-.65,.99,.46,.72,.32,.46,'#8c6a35');
  b.text('K. GROB',-.75,.16,.88,{size:.11,color:'#f0d9a2'}).text('ZÜRICH',-.85,.68,.8,{size:.09,color:'#f0d9a2'}).text('SUMATRA',-.65,1.06,.71,{size:.07,color:'#3b2412'});
  // an open chest with tobacco leaves
  b.box(.75,0,.55,1,.42,.62,'#7b4c2c','wood').box(.75,.4,.55,.9,.03,.52,'#3b2516');b.at(.75,.42,.24,0,()=>b.box(0,0,0,1,.6,.06,'#7b4c2c','wood').box(0,.05,.04,.88,.48,.02,'#c9a45c'),1,-.25);b.text('PATUMBAH',.75,.14,.88,{size:.11,color:'#f3dfae'});
  for(let i=0;i<16;i++)b.at(.38+(i%8)*.105,.46+r()*.05,.42+(i>7?.26:0),r()*2-1,()=>ell(b,0,0,.05,.06,.018,.17,['#a8783a','#8b5f2c','#bd8d49','#7a6a32'][i%4],'leaf',7),1,-.25-r()*.4);
  b.lathe(-.62,1.31,.46,[[0,0],[.24,.0],[.25,.02],[.13,.04],[.12,.15],[.08,.19],[0,.2]],'#f0ead8','matte',16).cyl(-.62,1.35,.46,.135,.13,.035,'#8c2f28','matte',14);
  // a small gecko who was not on the passenger list
  b.at(1.12,.425,.86,.8,()=>{ell(b,0,.03,0,.03,.022,.09,'#6fa84b');ell(b,0,.045,.11,.03,.022,.04,'#7dbb55');b.tube([[0,.03,-.08],[.04,.025,-.17],[.02,.025,-.24]],.012,'#6fa84b','matte',5,true);for(const s of[-1,1]){b.sphere(s*.02,.063,.12,.01,'#111','paint',5);for(const k of[-1,1])b.tube([[0,.03,k*.05],[s*.06,.01,k*.06+.02]],.008,'#6fa84b')}});return b}},

{id:'muehlebach-kunst',title:'Attributed to somebody',caption:'The Swiss Institute for Art Research has worked in Villa Bleuler since 1993. The expert dates this cow to shortly after breakfast.',hint:'Near Villa Bleuler someone has their nose in a picture.',x:1342.3,z:1133.8,ry:1.93,build(kit){const b=make(kit),W='#8b5e36';
  for(const s of[-1,1])rope(b,[-.3+s*.55,-.1,.75],[-.3+s*.12,2.1,.45],.028,W);rope(b,[-.3,-.1,.1],[-.3,2.1,.45],.028,W);b.box(-.3,.72,.66,1.35,.05,.14,W,'wood');
  b.at(-.3,.78,.62,0,()=>{b.box(0,0,0,1.34,1.02,.06,'#c99b3b','gold').box(0,.08,.035,1.18,.86,.02,'#9cc3dc');const F=(p,c,z)=>b.slab(p,z,.012,c);
   F([[-.59,.45],[-.35,.78],[-.15,.55],[.12,.86],[.35,.58],[.59,.74],[.59,.3],[-.59,.3]],'#7f94ad',.06);F([[-.05,.72],[.12,.86],[.24,.72],[.13,.76]],'#f4f6f6',.074);F([[-.59,.08],[.59,.08],[.59,.38],[.1,.46],[-.59,.36]],'#6f9a48',.09);
   b.box(-.05,.3,.1,.42,.2,.05,'#8a5230').box(.2,.42,.105,.17,.13,.055,'#8a5230').box(.24,.41,.115,.12,.06,.06,'#e9c9b0');for(const x of[-.22,-.12,.04,.12])b.box(x,.16,.1,.04,.15,.04,'#8a5230');b.box(-.1,.34,.13,.14,.1,.02,'#f2ead9').box(.14,.55,.1,.02,.06,.02,'#eee0b8').box(.27,.55,.1,.02,.06,.02,'#eee0b8').sphere(.24,.5,.14,.014,'#111','paint',5)},1,-.12);
  person(b,.72,0,.98,-2.2,{coat:'#54466b',legs:'#2c3038',hair:'#d5d0c6',scarf:'#d9a441',nod:.3,hands:[[-.2,1.05,.2],[.05,1.45,.42]]});
  b.at(.35,1.5,.75,-2.2,()=>{b.torus(0,.05,0,.1,.014,'#c49a52','metal',16).cyl(0,-.17,0,.016,.016,.13,'#3a2a20','wood',7)});
  b.box(-1.2,0,.6,.5,.05,.4,'#7a5233','wood');for(let i=0;i<5;i++)b.box(-1.2+(i%2)*.03,.05+i*.065,.6,.42,.06,.3,['#8c2f28','#2f5a53','#d8cfb8','#23407a','#b98a3a'][i],'matte');cat(b,-1.2,.375,.6,.5,'#6d6a66');
  plaque(b,'Kuh, vermutlich',-.3,.62,.74,{size:.075,bg:'#f4f1e6',color:'#333'});return b}},

{id:'muehlebach-roesslitram',title:'One horsepower, no timetable app',caption:'From 1882 until 1900 a horse tram joined Riesbach with the main station. Delays were blamed on oats.',hint:'Hooves, not wheels, on Seefeldstrasse.',x:1136.6,z:1435.1,ry:2.16,build(kit){const b=make(kit),L='#3a2418';
  horse(b,-.2,.85,'#9a5a32','#2c1c14');b.torus&&b.at(.62,1.3,.85,PI/2,()=>b.torus(0,0,0,.33,.055,L,'matte',14),1,.45);
  b.box(-.2,1.49,.85,.5,.05,.5,'#23407a').box(-.2,1.2,1.15,.46,.32,.02,'#23407a').text('TRAM',-.2,1.26,1.18,{size:.13,color:'#f4f1e6',weight:700});rope(b,[.6,1.2,1.16],[-1.05,1.05,1.16],.02,L);
  b.at(1.12,1.44,.85,0,()=>b.cyl(0,0,0,.12,.15,.26,'#c9ae7c','matte',10),1,0,-.3);rope(b,[1.08,1.66,.95],[.8,1.96,.92],.012,L);
  person(b,-1.45,0,.8,.5,{coat:'#25365c',legs:'#25365c',beard:'#8a6a4a',hands:[[-.25,.95,.1],[.18,1.35,.32]]});b.at(-1.45,1.72,.8,.5,()=>b.cyl(0,0,0,.125,.13,.09,'#25365c','matte',14).box(0,0,.14,.18,.015,.1,'#111','paint').box(0,.03,.128,.05,.04,.01,'#e0bd6a','gold'));
  b.sphere(-1.2,1.4,1.04,.045,'#e0bd6a','gold',10);
  b.cyl(1.72,-.2,.35,.04,.04,2.6,'#3a4348','metal',8).box(1.72,1.95,.38,.8,.42,.03,'#23407a','paint').text('Rösslitram',1.72,2.18,.41,{size:.1,color:'#fff'}).text('Haltestelle · 1882',1.72,2.04,.41,{size:.055,color:'#fff'});
  for(let i=0;i<4;i++)b.sphere(-1.08+(i%2)*.09,.03,.75+Math.floor(i/2)*.09,.055,'#6b4f2a','matte',7);return b}},

{id:'muehlebach-1893',title:'Under new management',caption:'Riesbach was its own municipality until 1893, when it joined the city of Zurich. The clerk is still handing over the keys.',hint:'A ladder and a changed sign on Mühlebachstrasse.',x:1187.1,z:1147.5,ry:2.29,build(kit){const b=make(kit);
  b.box(-.15,1.95,.05,2.1,.5,.05,'#23407a','paint').text('Stadt Zürich',-.15,2.1,.09,{size:.2,color:'#fff',weight:700});for(const s of[-1,1])b.sphere(-.15+s*.98,2.2,.09,.025,'#d9dde0','metal',7);
  for(const s of[-1,1])rope(b,[1.2+s*.22,-.1,.9],[1.2+s*.2,2.1,.14],.026,'#a9814f');for(let i=0;i<7;i++)b.box(1.2,.16+i*.28,.8-i*.097,.42,.035,.05,'#a9814f','wood');
  b.at(-.95,.0,.42,.12,()=>{b.box(0,.0,0,1.5,.44,.05,'#e9e2cf','wood').box(0,.03,.012,1.42,.38,.05,'#f4eedd').text('Gemeinde Riesbach',0,.14,.045,{size:.115,color:'#3b2a1a',font:'serif'})},1,-.18);
  person(b,1.2,.73,.68,PI,{coat:'#4a5a44',legs:'#3b3a35',hat:'felt',hands:[[-.24,1.3,.3],[.3,1.38,.45]]});
  person(b,-1.95,0,.85,.35,{coat:'#26262a',legs:'#26262a',beard:'#6b5136',hands:[[-.25,.9,.1],[.2,1.2,.4]]});b.cyl(-1.95,1.77,.85,.17,.17,.015,'#1a1a1c','paint',16).cyl(-1.95,1.78,.85,.11,.115,.25,'#1a1a1c','paint',16);
  b.at(-1.63,1.02,1.2,.35,()=>{b.torus(0,.1,0,.07,.01,'#c9a045','gold',14);for(let i=-2;i<3;i++)b.at(i*.03,.04,0,0,()=>b.box(0,-.15,0,.014,.15,.012,'#c9a045','gold').box(.018,-.15,0,.035,.035,.01,'#c9a045','gold'),1,0,i*.18)});
  crate(b,1.85,0,.6,.55,.4,.42);for(let i=0;i<5;i++)b.box(1.65+i*.1,.06,.6,.075,.48-(i%2)*.06,.3,['#7a2d28','#3b4a63','#7d6a3a','#36543f','#5a3a55'][i]);b.text('1257–1893',1.85,.12,.84,{size:.065,color:'#3b2412'});return b}},

{id:'muehlebach-luechtzgi',title:'Two by two, please',caption:'Kindergarten children in Zurich walk to school in bright reflective bibs, so that nobody overlooks them. The ducks consider it sensible.',hint:'Something small and orange waits near Schulhaus Mühlebach.',x:1241.8,z:1204.8,ry:-.96,build(kit){const b=make(kit);
  duck(b,1.15,.95,PI/2-.3,1.35,'#8a6a45','#7a5a3a');for(let i=0;i<4;i++)for(const s of[-1,1])duck(b,.55-i*.36,.95+s*.13,PI/2+(i===2&&s>0?-1.4:s*.08),.72,i%2?'#e9cf62':'#d9bb4d',i%2?'#efd873':'#e3c95c');duck(b,-1.35,.75,-.9,.72,'#e9cf62','#efd873');
  b.cyl(1.55,-.2,.35,.035,.035,2.7,'#8d979b','metal',8);b.at(1.55,2,.4,0,()=>b.slab([[-.36,0],[.36,0],[0,.63]],.0,.02,'#c9302c','paint').slab([[-.26,.055],[.26,.055],[0,.51]],.012,.02,'#fbfbf8','paint'));ell(b,1.55,2.12,.425,.08,.055,.012,'#1a1a1a');b.sphere(1.6,2.2,.425,.04,'#1a1a1a','matte',7).box(1.65,2.185,.42,.05,.015,.01,'#1a1a1a');
  b.box(-.35,1.35,.05,1.35,.62,.04,'#6d4a2f','wood').box(-.35,1.39,.065,1.27,.54,.04,'#2c4a3c').text('Zweierreihe!',-.35,1.68,.095,{size:.125,color:'#f4f1e6'}).text('Luege · Lose · Laufe',-.35,1.48,.095,{size:.075,color:'#ffe08a'});
  b.at(-1.35,0,.42,.3,()=>{b.box(0,0,0,.34,.36,.2,'#d8432e').box(0,.18,.105,.35,.2,.02,'#a82e20').box(0,.16,.12,.05,.06,.02,'#e0bd6a','gold').sphere(.23,.06,.05,.06,'#79a63c','paint',8)});return b}},

{id:'muehlebach-alphorn',title:'Three and a half metres of neighbour',caption:'House rules say no loud music after ten at night. They say nothing about a window that is too small for an alphorn.',hint:'Follow the long wooden tube in Florastrasse.',x:1198,z:1221,ry:.36,build(kit){const b=make(kit),y=1.55;
  bay(b,1.5,1.55,.5,y,'#e9e2cf','#d9b98a',()=>{person(b,-.05,-.75,.3,.25,{coat:'#1f2b4d',hair:'#8a6a4a',hands:[[-.14,1.42,.3],[.2,1.34,.42]],nod:.1});b.box(-.05,.32,.47,.09,.25,.02,'#c9302c')});
  for(const s of[-1,1])b.box(s*1.03,y,.06,.5,1.5,.05,'#4b6b52','wood').box(s*1.03,y+.2,.09,.38,.04,.02,'#3c5843').box(s*1.03,y+.75,.09,.38,.04,.02,'#3c5843').box(s*1.03,y+1.25,.09,.38,.04,.02,'#3c5843');
  const P=[[.08,y+.86,.52],[.5,1.6,.75],[1.05,.75,1],[1.5,.22,1.12],[1.82,.14,1.17],[2.02,.3,1.2]],R=[.022,.035,.052,.075,.1,.15];
  for(let i=1;i<P.length;i++){const a=P[i-1],q=P[i],T=b.kitT,A=new T.Vector3(...a),Q=new T.Vector3(...q),d=Q.clone().sub(A),l=d.length();b.geo(new T.CylinderGeometry(R[i],R[i-1],l,12),i===5?'#e2bd7c':'#c79a5a','wood',new T.Matrix4().compose(A.clone().add(Q).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)));if(i<5)b.sphere(...q,R[i]*1.06,'#8a5a30','wood',9)}
  b.box(1.5,-.05,1.12,.2,.2,.1,'#8a5a30','wood');
  pigeon(b,2.45,0,1.35,-1.8);cat(b,.35,0,1.05,.9,'#3b3835',{lie:1});for(const s of[-1,1])b.sphere(.35+s*.05+.12,.2,1.18,.03,'#f1ece0','matte',6);
  plaque(b,'Hausordnung: Musik 8–12, 14–20 Uhr',-1.0,1.2,.05,{size:.055,bg:'#f4f1e6',color:'#333'});return b}},

{id:'muehlebach-zuegeltag',title:'He did say he would move',caption:'Traditional moving days in Zurich fall at the end of March and the end of September. The sofa is leaving; its owner has not been informed.',hint:'Look up in Wiesenstrasse, and do not stop underneath.',x:1119,z:1182.9,ry:.28,build(kit){const b=make(kit),y=2.15;
  b.box(0,5.3,.7,.14,.16,1.6,'#6d4a2f','wood').at(0,5.02,1.15,PI/2,()=>b.cyl(0,0,0,.13,.13,.07,'#3a4348','metal',14),1,PI/2);rope(b,[0,5,1.15],[0,4.05,1.15],.02);
  for(const s of[-1,1])for(const z of[.8,1.5])rope(b,[0,4.05,1.15],[s*.85,y+.08,z],.016);
  b.at(0,y,1.15,0,()=>{const C='#b5483a',D='#9c3b30';b.box(0,.08,0,1.9,.3,.8,D).box(0,.36,-.32,1.9,.55,.2,C);for(const s of[-1,1])b.box(s*.88,.3,0,.2,.35,.82,C).box(s*.4,.37,.08,.76,.13,.6,'#c65a4a');for(const s of[-1,1])for(const k of[-1,1])b.cyl(s*.82,-.02,k*.3,.02,.03,.1,'#3a2418','wood',6);
   person(b,-.32,.0,-.02,.1,{sit:1,coat:'#5d7f97',legs:'#8a8272',shoe:'#c9a06a',asleep:1,nod:.35,hands:[[-.16,.72,.3],[.16,.72,.3]]});cat(b,.42,.5,.06,-.4,'#c98241',{lie:1});b.at(-.32,.71,.3,0,()=>b.box(0,0,0,.42,.01,.3,'#efece2').text('NACHRICHTEN',0,.02,.16,{size:.03,color:'#222'}),1,.5)},1,0,.05);
  rope(b,[.02,5.05,1.02],[1.35,1.2,1.3],.014);person(b,1.5,0,1.25,-1.0,{coat:'#e07a2a',legs:'#3b4a63',hat:'wool',hands:[[-.05,1.25,.25],[.08,1.0,.2]]});rope(b,[1.35,1.2,1.3],[1.3,.02,1.05],.014);
  const box=(x,Y,z,w,h,t)=>{b.box(x,Y,z,w,h,.45,'#b98d57').box(x,Y+h-.004,z,.07,.01,.456,'#e3cf9f').text(t,x,Y+h*.35,z+.24,{size:.075,color:'#3b2412'})};box(-1.5,0,.45,.62,.45,'KÜCHE');box(-1.42,.46,.45,.5,.36,'DIVERSES');box(-.82,0,.45,.55,.4,'KABEL');b.cyl(-.82,.4,.45,.1,.13,.16,'#b5653f','matte',10);for(let i=0;i<6;i++)b.at(-.82,.55,.45,i*1.05,()=>ell(b,0,.13,.08,.03,.15,.05,'#4f8a46','leaf',6),1,.35);return b}},

{id:'muehlebach-katzenlift',title:'Lift out of order',caption:'Cat ladders are a Zurich speciality. The tenant on the first floor has asked the management for a lift, in writing, twice.',hint:'A zigzag of little planks in Ottenweg.',x:1225.1,z:1069.8,ry:-2.13,build(kit){const b=make(kit),w='#b08a58';
  const ramp=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,.24,0,()=>{b.box(0,-.015,0,l,.03,.22,w,'wood');for(let i=0;i<l/.17-1;i++)b.box(-l/2+.12+i*.17,.015,0,.025,.02,.2,'#7a5a36','wood')},1,0,a)},land=(x,y)=>{b.box(x,y-.03,.22,.4,.035,.36,w,'wood');rope(b,[x,y-.3,.02],[x,y-.03,.34],.014,'#3a4348')};
  ramp(-1.35,0,.75,1.1);land(.93,1.12);ramp(.75,1.14,-.8,2.02);land(-.98,2.04);ramp(-.8,2.06,.35,2.7);land(.5,2.72);
  b.window(.95,2.7,.03,.8,1.1,{frame:'#eee7d6'});b.box(.95,2.66,.17,1,.04,.3,'#cfc6b2','stone');
  cat(b,.93,1.125,.24,.2,'#6d6a66');cat(b,-.98,2.045,.24,.4,'#c98241',{lie:1});b.box(.95,2.7,.2,.3,.06,.2,'#c33a2d');
  // the lift that never worked: a basket, a rope and one very patient passenger
  b.cyl(1.5,3.3,.0,.03,.03,.02,'#3a4348');b.box(1.5,3.25,.3,.05,.06,.6,'#3a4348','metal');rope(b,[1.5,3.25,.55],[1.5,.7,.55],.012);for(const s of[-1,1])rope(b,[1.5,.7,.55],[1.5+s*.2,.28,.55],.01);b.lathe(1.5,.03,.55,[[0,0],[.18,0],[.23,.22],[.21,.22],[.17,.03],[0,.03]],'#c49a5c','matte',14);cat(b,1.5,.06,.54,.1,'#eee6d6');
  b.box(1.5,1.55,.03,.42,.3,.03,'#f4f1e6').text('LIFT',1.5,1.71,.06,{size:.1,color:'#8c2f28',weight:700}).text('ausser Betrieb',1.5,1.6,.06,{size:.036,color:'#333'});b.box(-.35,0,.55,.32,.05,.16,'#4f7fa8','paint').box(-.35,.045,.55,.26,.015,.11,'#8a4f35');return b}},

{id:'muehlebach-schlitten',title:'Waiting since the last proper winter',caption:'A Davos sledge, parked in Mainaustrasse in hope. The geraniums have moved in on a temporary lease.',hint:'Two curved runners by a wall in Mainaustrasse.',x:1206.4,z:1324.2,ry:-1.41,build(kit){const b=make(kit),W='#c79a5a';
  b.at(-.25,.0,.7,.12,()=>{for(const s of[-1,1]){b.tube([[-.75,.02,s*.2],[.55,.02,s*.2],[.78,.12,s*.2],[.84,.3,s*.2],[.72,.38,s*.2]],.022,W,'wood',6,true);b.box(-.05,-.005,s*.2,1.2,.012,.03,'#8d979b','metal');for(const x of[-.55,0,.5])b.box(x,.02,s*.2,.04,.3,.035,W,'wood')}for(const x of[-.55,0,.5])b.box(x,.29,0,.05,.035,.46,W,'wood');for(let i=0;i<5;i++)b.box(-.05,.325,-.18+i*.09,1.35,.022,.06,'#d8b274','wood');
   b.text('DAVOS',.1,.35,.215,{size:.05,color:'#7a2d28'});for(const[x,c]of[[-.45,'#d8322c'],[-.05,'#e8577a'],[.35,'#d8322c']]){b.lathe(x,.35,0,[[0,0],[.09,0],[.13,.2],[.14,.2],[.12,.22],[0,.2]],'#b5653f','matte',12);for(let i=0;i<9;i++){const a=i*2.4,q=.03+.013*i;ell(b,x+Math.cos(a)*q,.6+(i%3)*.05,Math.sin(a)*q,.06,.05,.06,'#4f8a46','leaf',6);if(i%2)b.sphere(x+Math.cos(a)*q*1.2,.7+(i%3)*.04,Math.sin(a)*q*1.2,.045,c,'matte',6)}}
   b.tube([[.8,.25,-.2],[1.05,.06,0],[1.3,.02,.15],[1.2,.02,.35]],.012,'#c9302c','matte',5,true)});
  // the snowman's belongings, kept for him
  b.cyl(1.25,-.005,.55,.32,.34,.015,'#a9c3d2','glass',18);b.cyl(1.2,.01,.5,.17,.17,.015,'#1a1a1c','matte',14).cyl(1.2,.02,.5,.1,.11,.19,'#1a1a1c','matte',14);b.at(1.42,.04,.68,.8,()=>b.cone(0,0,0,.025,.17,'#e8782a','matte',8),1,PI/2);for(let i=0;i<4;i++)b.sphere(1.1+i*.09,.025,.76-(i%2)*.05,.02,'#1a1a1c','matte',6);
  b.box(-1.55,-.1,.35,.06,1.15,.06,'#7a5a36','wood').box(-1.45,.85,.39,.7,.26,.03,'#f4eedd','wood').text('Bin gleich zurück.',-1.45,1.0,.42,{size:.062,color:'#23407a'}).text('Der Schneemann',-1.45,.9,.42,{size:.045,color:'#23407a'});cat(b,-1.1,0,.75,.5,'#d8d2c4');return b}},

{id:'muehlebach-raebeliechtli',title:'A light vegetable',caption:'In November Zurich children carve turnips into lanterns and carry them through the dark: the Räbeliechtli parade. Come back at night.',hint:'Violet turnips glimmer in Feldeggstrasse.',x:1304.1,z:1098.7,ry:1.59,build(kit){const b=make(kit);
  const raebe=(x,y,z,s,k)=>b.at(x,y,z,k*.3,()=>{b.lathe(0,-.15,0,[[0,0],[.03,.02],[.1,.07],[.145,.15],[.14,.22],[.09,.27]],'#f3e6ea','matte',12).lathe(0,.045,0,[[.147,-.04],[.15,0],[.142,.045],[.092,.085],[0,.08]],'#8c3f7c','matte',12);
    const T=(X,Y)=>[X,Y,Math.sqrt(Math.max(0,.156*.156-X*X))+.004];if(k%2)for(const X of[-.055,.055])b.face([T(X-.025,-.0),T(X+.025,-.0),T(X,.05)],'#ffb84a','light');else{const c=[0,.02];for(let i=0;i<5;i++){const a=i*PI*.4+PI/2,h=.55;b.face([T(c[0]+Math.cos(a-h)*.022,c[1]+Math.sin(a-h)*.022),T(c[0]+Math.cos(a+h)*.022,c[1]+Math.sin(a+h)*.022),T(c[0]+Math.cos(a)*.055,c[1]+Math.sin(a)*.055)],'#ffb84a','light')}}
    for(let i=0;i<3;i++)rope(b,[Math.sin(i*2.1)*.1,.1,Math.cos(i*2.1)*.1],[0,.34,0],.004,'#eee');b.sphere(0,.0,.0,.1,'#ffcf7a','glow',8)},s);
  const kid=(x,z,ry,c,h,k)=>{b.at(x,0,z,ry,()=>{person(b,0,0,0,0,{coat:c,legs:'#3b4a63',hat:'wool',hatCol:h,scarf:'#f1ece0',hands:[[-.26,.88,.06],[.16,1.32,.4]]});rope(b,[.16,1.2,.3],[.2,1.5,.78],.014,'#a9814f');raebe(.2,1.13,.78,1.15,k)},.68)};
  kid(-.75,.6,.35,'#d8432e','#2f5d7c',1);kid(.05,.65,.05,'#2f7a8c','#d99a2c',2);kid(.85,.55,-.3,'#e0a32e','#8c2f4a',3);
  table(b,-1.75,.45,.75,.5,.62);raebe(-1.92,.77,.45,1,4);raebe(-1.58,.77,.5,.95,5);b.box(-1.72,.62,.62,.03,.012,.16,'#c9ced1','metal');
  rope(b,[-2,2.35,.12],[1.4,2.35,.12],.01,'#333');for(let i=0;i<5;i++)raebe(-1.7+i*.72,1.98,.16,.85,i+1);
  // the hedgehog came for the peelings
  b.at(1.45,0,.95,-.7,()=>{ell(b,0,.09,0,.1,.09,.14,'#5b4636');b.at(0,.07,.12,0,()=>b.cone(0,0,0,.05,.11,'#c9a27a','matte',8),1,PI/2);b.sphere(0,.07,.235,.014,'#111','paint',6);for(const s of[-1,1])b.sphere(s*.03,.1,.16,.009,'#111','paint',5);for(let i=0;i<26;i++){const a=(i*2.4)%PI,t=-.12+i*.0085;b.at(Math.cos(a)*.08,.09+Math.sin(a)*.08,t,0,()=>b.cone(0,0,0,.01,.06,'#8a6e52','matte',4),1,-.5,-(PI/2-a))}});for(let i=0;i<4;i++)ell(b,1.2+i*.06,.01,1.1+(i%2)*.06,.035,.012,.02,'#a85a96','matte',6);return b}},
];

// x, z, r = a point on the wall and the way it faces; one shop per line
const S=[
[1376,952.7,-.37,'Bäckerei Gipfelchrüz','bakery','#8a4b2a','#fff3da',1],
[1389.2,957.5,-.36,'Apotheke zum Kreuzweg','pharmacy','#1f6b4a','#ffffff'],
[1411.6,965.3,-.36,'Velo Föhrlibuck','bike','#d9632a','#ffffff'],
[1412.8,987.8,2.65,'Buchhandlung Zwischenzeile','books','#23407a','#f6ecd2',1],
[1426.2,995.6,2.55,'Optik Klarblick','optician','#20343c','#e9f3f4'],
[1439.4,1005,2.47,'Trattoria Nonno Gino','restaurant','#7d2a2a','#f7e8c8',1],
[1456.6,998.6,-.79,'Schlüsselservice Türli','locksmith','#c9a02c','#20201c'],
[1465.6,1003.9,-.8,'Blumen Vergissmeinnicht','flowers','#5a7f52','#fff8ea',1],
[1477.4,1041.9,2.36,'Copy & Kaffi','cafe','#46332a','#f3dfb4'],
[1490.1,1028.8,-.8,'Coiffeur Haargenau','hairdresser','#2c2c34','#f2c7cf'],
[1509,1047.5,-.71,'Quincaillerie Schrübli','hardware','#a83a2c','#fff3e0'],
[1555.5,1119.8,2.41,'Forch-Beck','bakery','#b9772c','#fff8e6',1],
[1569.2,1132.2,2.41,'Musikhaus Halbton','music','#3a2f55','#f2e7c8'],
[1599.4,1157.6,2.32,'Teppiche Karawane','carpets','#7a2f3f','#f3d9a0'],
[1622.9,1175.5,2.5,'Tibet Küche Yakpost','restaurant','#a5422b','#ffe2a0',1],
[1653.1,1197.2,2.55,'Tierpraxis Wau & Miau','vet','#2f6f86','#ffffff'],
[1682.1,1215,2.63,'Brockenstube Zweites Leben','thrift','#5c6b3a','#f6efd8'],
[1292.2,996.1,1.94,'Galerie Leerraum','gallery','#f0eee8','#222222'],
[1299.4,1020.7,1.72,'Atelier Rahmenlos','framing','#37474f','#f3efe4'],
[1321.8,1078.4,1.92,'Antiquariat Staubfänger','antiques','#4c3a2a','#ead9b0'],
[1398.5,1211.6,-.86,'Praxis für ruhiges Atmen','health','#7e9b8e','#ffffff'],
[1313.7,1107.7,-1.56,'Café Plauderi','cafe','#c25a3c','#fff2dc',1],
[1304.1,1125.7,1.58,'Vinothek Traubenzucker','wine','#5a1f33','#f3dcb0',1],
[1301.8,1171.2,1.51,'Schneiderei Zwirnli','tailor','#2d3e5e','#f4e9cf'],
[1296.3,1201.6,1.26,'Käse Löchli','cheese','#e0b23a','#3a2a14',1],
[1288.3,1228,1.26,'Papeterie Tintenklecks','stationery','#2c4f8a','#ffffff'],
[1271.7,1272.3,.61,'Pasticceria Nuvola','pastry','#e6b8b4','#5a2430',1],
[1219.3,1344.7,.6,'Osteria del Fico','restaurant','#4b5a34','#f6e9c4',1],
[1186.4,1364.6,.43,'Concept Store Überfluss','fashion','#1c1c1e','#f1ede4'],
[1156.7,1377.2,.36,'Chocolaterie Schmelzpunkt','chocolate','#4a2418','#f0cf98',1],
[1148.5,1381,.42,'Yoga Hund Abe','yoga','#6b8f86','#ffffff'],
[1168,1130.9,2.3,'Schuhmacher Sohlenheil','shoemaker','#6d3b22','#f6e3bd'],
[1229.2,1202.6,2.18,'Quartierlädeli Mühlirad','grocery','#2f6b45','#fff6d8',1],
[1178.5,1175.4,-2.82,'Nähatelier Chnopf','sewing','#8c3f5c','#ffe9ef'],
[1441.6,1509.1,2.26,'Töpferei Schärbe','pottery','#9a5a3a','#fbeedb'],
];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning:true}),...(i%3===0&&{blade:true})}));

export default{id:'q-muehlebach',name:'Mühlebach',x:1408,z:1271,finds,shops,lines:[
'Am Chrüzplatz umstiige, gäll, nöd schlafe.',
'Mir wohned im Mühlebach. S Seefäld isch vorne, det wos tüür isch. Bi eus isch es au tüür.',
'Häsch de Wöschchuchischlüssel gseh? D Frau vom Zweite suecht en scho wider.',
'Exgüsi, das isch kein Veloständer, das isch Kunscht.',
'Ich gang schnäll go poschte und chume mit eme Chäs und drei Neuigkeite zrugg.',
'Riesbach war einmal eine eigene Gemeinde. Meine Nachbarin erwähnt es an jeder Hausversammlung.',
'Die Wohnung hat Seesicht. Man muss sich nur weit genug aus dem Badezimmerfenster lehnen.',
'Um sechs läutet die Kirche Neumünster, dann weiss auch der Hund, dass Znacht ist.',
'Bitte die Kartons bündeln. Mit Schnur. Nein, nicht mit dieser Schnur.',
'We came for one year. That was eleven years and three cat ladders ago.',
'Is it uphill to the Neumünster? Only on the way there.',
'The villa is named after a tobacco plantation. The garden is free, and nobody smokes.',
]};
