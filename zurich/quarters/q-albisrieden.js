// Albisrieden: the farming village that joined the city. Twelve small scenes, shop signs for the village street, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
// Facts from Quartierspiegel Albisrieden (Statistik Stadt Zürich), the Historical Lexicon of Switzerland and the ISOS inventory.
import{PI,ell,make,limb,person,cat,pigeon,table,crate,bay,plaque,cow,hen,fox,bucket,sack,glass}from'./q-albisrieden-figures.js';
const finds=[
{id:'albisrieden-eingemeindung',title:'Yesterday a cow, today a city cow',caption:'Albisrieden joined the city on 1 January 1934. In 1931, 92 per cent had voted yes. The hens had already packed.',hint:'In the old village street, someone with a bell is waiting for the tram.',x:-4127.1,z:-83.6,ry:-2.35,build(kit){const b=make(kit);
  cow(b,-.35,0,.95,PI/2-.25);
  b.at(.56,1.5,1.16,PI/2-.25,()=>b.cyl(0,.05,0,.14,.14,.014,'#23407a','matte',16).cyl(0,.06,0,.1,.105,.07,'#23407a','matte',16).box(0,.05,.13,.14,.012,.08,'#1b1b1f','paint'),1,0,-.12);
  for(const[x,w,h,c]of[[1.35,.55,.36,'#7a4a2a'],[1.38,.44,.26,'#a33a2c']]){const y=c==='#7a4a2a'?0:.37;b.box(x,y-(y?0:.25),.5,w,h+(y?0:.25),.22,c);b.box(x,y+h/2,.62,.1,.04,.02,'#d5b04a','metal');for(const s of[-1,1])b.box(x+s*w*.33,y,.5,.035,h+.01,.235,'#4a2d1a');b.tube([[x-.07,y+h,.5],[x-.05,y+h+.06,.5],[x+.05,y+h+.06,.5],[x+.07,y+h,.5]],.012,'#4a2d1a','matte',5)}
  hen(b,1.36,.64,.5,.2);hen(b,1.9,0,.9,-.6,'#efe6d4');hen(b,.95,0,1.75,-2.6,'#6b3b22');
  b.cyl(-1.75,-.3,.5,.035,.035,3.1,'#59636a','metal',8);b.box(-1.75,2.25,.5,1.35,.56,.04,'#23407a','paint');b.text('STADT ZÜRICH\nab 1.1.1934',-1.75,2.53,.53,{size:.13,color:'#ffffff',weight:700});
  b.at(-1.75,1.92,.52,0,()=>b.box(0,0,0,.95,.22,.03,'#c8b183','wood').text('ALBISRIEDEN',0,.11,.03,{size:.11,color:'#5b3b22'}),1,0,-.16);
  person(b,-1.35,0,1.2,.45,{coat:'#3f5f8f',hat:'felt',beard:'#a7a39a',hair:'#a7a39a',legs:'#4a4238',hands:[[-.3,.9,.12],[.32,1.18,.3]]});return b}},

{id:'albisrieden-dorfbach',title:'Back after seventy years',caption:'The village stream vanished into the sewers for seventy years. In 1991 it was let out again, and has not stopped talking since.',hint:'Bachwiesenstrasse: a small harbour, a very small fleet.',x:-4005.3,z:-319,ry:1.7,build(kit){const b=make(kit),r=kit.rng('bach');
  // raised trough of a stream bed, coming out of its old pipe
  b.box(0,-.5,.95,3.9,.6,1.15,'#6f7a52');b.box(0,.1,.95,3.9,.05,.62,'#7e7566','stone');b.box(0,.15,.95,3.86,.03,.56,'#5f9db0','glass');
  for(let i=0;i<34;i++){const s=i%2?1:-1;ell(b,-1.9+i*.115,.14,.95+s*(.36+r()*.1),.08+r()*.07,.06+r()*.07,.07+r()*.05,['#9a958a','#807b70','#b3ada0'][i%3],'stone',7)}
  for(let i=0;i<16;i++){const x=-1.7+r()*3.5,z=.42+r()*.12;for(let k=0;k<4;k++)b.at(x+k*.03,.1,z,0,()=>b.cone(0,0,0,.014,.3+r()*.25,'#5c8a3c','leaf',4),1,0,(k-1.5)*.16);if(i%4===0)b.sphere(x+.04,.47,z,.035,'#e9c63a','leaf',7)}
  b.at(-1.95,.42,.95,PI/2,()=>{b.torus(0,0,0,.36,.06,'#8d8c86','stone',20);b.cyl(0,-.02,0,.01,.01,.01,'#333');b.at(0,0,-.03,0,()=>b.cyl(0,-.02,0,.34,.34,.02,'#14181a','matte',20),1,PI/2)});
  b.cyl(-1.15,.1,.44,.02,.02,.75,'#8a6b45','wood',6);b.at(-1.15,.8,.47,.1,()=>b.box(0,0,0,.85,.3,.03,'#d9c79c','wood').text('BIN WIEDER DA\nder Bach, 1991',0,.15,.03,{size:.075,color:'#28566b'}),1,0,.06);
  [[-.75,.86,'#f7f4ea'],[-.1,1.03,'#f3d2c6'],[.62,.9,'#dbe8ef']].forEach(([x,z,c],i)=>b.at(x,.18,z,.25-i*.3,()=>{b.face([[-.18,.1,0],[-.09,0,.05],[.09,0,.05],[.18,.1,0]],c).face([[.18,.1,0],[.09,0,-.05],[-.09,0,-.05],[-.18,.1,0]],c).face([[-.09,.03,.045],[.09,.03,.045],[0,.2,0]],c).face([[.09,.03,-.045],[-.09,.03,-.045],[0,.2,0]],c)}));
  // a girl sending off the next one, a duck as harbour master
  b.at(1.25,.0,1.75,PI+.5,()=>person(b,0,0,0,0,{coat:'#e2b12e',legs:'#35578a',hair:'#6b3f22',shoe:'#c2322b',nod:.25,hands:[[-.12,.95,.42],[.12,.95,.42]]}),.68);
  b.at(1.65,.1,.72,-1.1,()=>{ell(b,0,.13,0,.11,.1,.17,'#8d8f8c');ell(b,0,.17,-.17,.05,.04,.08,'#efefea');ell(b,0,.17,.12,.075,.08,.07,'#6e4632');b.cyl(0,.2,.14,.032,.036,.12,'#246b45','paint',9).cyl(0,.225,.14,.037,.037,.015,'#fff','matte',9);ell(b,0,.34,.155,.05,.048,.06,'#246b45','paint',9);ell(b,0,.33,.225,.026,.011,.045,'#e0a92c');for(const s of[-1,1])b.sphere(s*.04,.355,.18,.009,'#111','paint',5);b.cyl(0,.385,.15,.05,.05,.03,'#f7f7f4','matte',12).cyl(0,.38,.17,.058,.058,.01,'#1b2a44','matte',12)});return b}},

{id:'albisrieden-muehle',title:'The miller’s night shift',caption:'Albisrieden’s old mill stands on Wydlerweg and can be visited. The mice have never needed a ticket.',hint:'Something big and wooden wants to turn on Wydlerweg.',x:-3974,z:-248,ry:.44,build(kit){const b=make(kit),W='#6f4e30',D='#543820',cy=1.32;
  b.box(-.75,-.6,.62,2.9,.72,1,'#8b867a','stone');b.box(-.75,.12,.62,2.6,.03,.6,'#5f9db0','glass');for(const s of[-1,1])b.box(-.75,.1,.62+s*.42,2.9,.16,.14,'#a19c90','stone');
  for(const z of[.4,.84]){b.at(-.75,cy,z,0,()=>{b.torus(0,0,0,1.02,.055,W,'wood',28).torus(0,0,0,.8,.03,D,'wood',24)});for(let i=0;i<4;i++)b.at(-.75,cy,z,0,()=>b.box(0,-1,0,.085,2,.05,W,'wood'),1,0,i*PI/4+.1)}
  for(let i=0;i<16;i++)b.at(-.75,cy,.62,0,()=>b.box(0,.82,0,.035,.32,.44,i%3?W:D,'wood').box(.09,.82,0,.18,.025,.42,D,'wood'),1,0,i*PI/8+.1);
  b.at(-.75,cy,.62,0,()=>b.cyl(0,-.45,0,.11,.11,.95,D,'wood',12),1,PI/2);
  for(const s of[-1,1])b.at(-.75+s*.55,.05,1.14,0,()=>b.box(0,0,0,.13,1.42,.1,D,'wood'),1,0,s*.42);b.box(-.75,cy-.22,1.14,.42,.14,.14,D,'wood');
  // flume from the left with water
  b.box(-1.85,2.42,.62,1.5,.04,.5,W,'wood');for(const s of[-1,1])b.box(-1.85,2.42,.62+s*.25,1.5,.2,.04,W,'wood');b.box(-1.85,2.5,.62,1.5,.03,.44,'#7fb6c6','glass');b.box(-2.45,-.4,.62,.12,2.84,.12,D,'wood');b.face([[-1.1,2.52,.84],[-1.02,2.25,.84],[-1.02,2.25,.4],[-1.1,2.52,.4]],'#cfe6ec','glass').face([[-1.1,2.52,.4],[-1.02,2.25,.4],[-1.02,2.25,.84],[-1.1,2.52,.84]],'#cfe6ec','glass');
  // millstone, sacks, miller asleep, mice at work
  b.at(.78,.44,.2,0,()=>b.at(0,0,0,0,()=>{b.cyl(0,-.09,0,.46,.46,.18,'#b0aa9b','stone',26);b.cyl(0,.092,0,.09,.09,.012,'#26221e','matte',12);for(let i=0;i<8;i++)b.at(0,.09,0,i*PI/4,()=>b.box(.27,0,0,.32,.012,.018,'#7f7a6d'))},1,PI/2),1,-.14);
  sack(b,1.55,0,.4,'MEHL');sack(b,1.98,0,.5,'Ruch');b.box(1.5,-.3,.98,.5,.76,.4,W,'wood');b.at(1.5,-.04,.95,-.1,()=>person(b,0,0,0,0,{sit:1,coat:'#e9e4d6',apron:'#f6f2e8',legs:'#7f8790',hat:'wool',hatCol:'#f3efe4',hair:'#b9b3a6',asleep:1,nod:.35,tilt:.25,hands:[[-.12,.72,.24],[.12,.72,.24]]}));
  for(const[x,y,z,a]of[[.45,0,1.05,.9],[.72,0,1.3,-2.2],[1.98,.63,.5,.1]])b.at(x,y,z,a,()=>{ell(b,0,.05,0,.04,.045,.065,'#8b8078');ell(b,0,.075,.07,.03,.03,.04,'#8b8078');for(const s of[-1,1]){b.sphere(s*.03,.11,.055,.022,'#c99a94','matte',7).sphere(s*.014,.085,.1,.006,'#111','paint',4)}b.tube([[0,.03,-.06],[.03,.02,-.13],[-.02,.02,-.19]],.006,'#c99a94','matte',4,true)});
  b.at(.58,0,1.18,.4,()=>ell(b,0,.06,0,.08,.05,.06,'#d9a550'));return b}},

{id:'albisrieden-quellwasser',title:'Notes of moss, a long finish',caption:'Albisrieden has 38 fountains, and 13 of them run with spring water. Someone is tasting all of them in order.',hint:'A connoisseur is at work on Altstetterstrasse. The menu has one drink.',x:-4033.2,z:-271.6,ry:-1.17,build(kit){const b=make(kit);
  b.box(-.75,-.5,.75,1.9,1.1,.85,'#a8a498','stone');b.box(-.75,.6,.75,1.98,.09,.93,'#bbb7aa','stone');b.box(-.75,.692,.75,1.68,.012,.62,'#6aa5b6','glass');b.box(-.75,-.4,.18,.36,2.1,.3,'#a8a498','stone').box(-.75,1.7,.18,.46,.1,.4,'#bbb7aa','stone');b.sphere(-.75,1.95,.18,.17,'#bbb7aa','stone',14);
  b.tube([[-.75,1.3,.3],[-.75,1.33,.55],[-.75,1.24,.66]],.03,'#a5762f','copper',9,true);b.tube([[-.75,1.24,.66],[-.75,1.05,.72],[-.75,.7,.74]],.016,'#cfe8ee','glass',7,true);b.text('38 BRUNNEN',-.75,.36,1.19,{size:.17,color:'#5d5a50',weight:700});
  for(const[x,z,g]of[[-1.55,1.06,1],[-1.4,.36,.8],[.05,1.1,.9]])ell(b,x,.69,z,.12*g,.035,.07*g,'#66803f','leaf',8);
  table(b,1.05,.62,1.15,.6,.76);b.box(1.05,.765,.62,1.18,.01,.63,'#f5f2ea');b.box(1.05,.5,.94,1.18,.27,.012,'#f5f2ea');b.text('QUELLWASSER\nJahrgang: hüt',1.05,.63,.955,{size:.085,color:'#23607a',weight:600});
  for(let i=0;i<5;i++)glass(b,.62+i*.17,.775,.8,'#bfe0ea');for(let i=0;i<3;i++){const x=.75+i*.26;b.lathe(x,.775,.5,[[.045,0],[.045,.18],[.018,.24],[.018,.31]],'#7fb39c','paint',12);b.text(['No 7','No 12','No 31'][i],x,.87,.55,{size:.04,color:'#333',bg:'#f8f4e6'})}
  person(b,.15,0,.95,.25,{coat:'#26282f',legs:'#26282f',hair:'#5a4a3e',scarf:'#8e1f2f',nod:-.15,tilt:.1,hands:[[-.24,.96,.2],[.14,1.42,.36]]});glass(b,.27,1.4,1.33,'#bfe0ea');b.at(-.09,.93,1.18,.2,()=>b.box(0,0,0,.18,.02,.24,'#f7f3e4').box(0,-.012,0,.2,.012,.26,'#1f3a5c'),1,-.5);
  cat(b,-1.35,.69,.44,.5,'#8b8d90');pigeon(b,1.95,0,1.2,-.9);return b}},

{id:'albisrieden-wappen',title:'A little higher on the left',caption:'The arms are a gold cross on blue, taken from the canons of the Grossmünster, who owned land here in the ninth century.',hint:'Wet paint on Albisriederstrasse, near the old village.',x:-4053.1,z:-150.4,ry:-2.47,build(kit){const b=make(kit),Y='#e8b92e';
  const sh=(w,k,f)=>{const p=[];for(let i=0;i<=10;i++){const t=i/10*PI/2;p.push([w*Math.cos(t)**.8,-w*1.25*Math.sin(t)+f])}const L=p.map(([x,y])=>[-x,y]).reverse();return[[-w,w*.85+f],[w,w*.85+f],...p,...L.slice(1)]};
  b.at(-.55,1.72,.08,0,()=>{b.slab(sh(.86,0,0),.0,.05,'#d6c8a2','wood');b.slab(sh(.8,0,0),.05,.05,'#2459a8','paint');
   for(let i=0;i<4;i++)b.at(0,-.08,.075,0,()=>b.slab(i===3?[[-.07,.05],[.07,.05],[.11,.3],[-.11,.3]]:[[-.07,.05],[.07,.05],[.2,.6],[-.2,.6]],0,.04,Y,'paint'),1,0,i*PI/2);b.box(0,-.16,.055,.16,.16,.04,Y,'paint')},1,0,-.05);
  // ladder with the painter, his foreman below
  b.at(.62,-.05,.62,0,()=>{for(const s of[-1,1]){b.at(s*.25,0,.25,0,()=>b.box(0,0,0,.05,1.75,.05,'#c29a5c','wood'),1,-.2);b.at(s*.25,0,-.5,0,()=>b.box(0,0,0,.05,1.75,.05,'#a8834c','wood'),1,.22)}for(let i=1;i<6;i++)b.box(0,i*.27,.25-i*.055,.5,.035,.1,'#c29a5c','wood')});
  b.at(.56,.84,.5,-2.3,()=>person(b,0,0,0,0,{coat:'#f1eee4',legs:'#e8e4d8',hat:'wool',hatCol:'#c9d2d6',hair:'#3a2a1e',hands:[[-.25,.95,.2],[.3,1.12,.42]]}));
  b.at(.98,1.02,.95,0,()=>{b.cyl(0,.55,0,.07,.07,.14,'#cfd4d6','metal',12).cyl(0,.66,0,.062,.062,.035,Y,'paint',12)});
  person(b,-1.45,0,1.35,PI-.65,{coat:'#5b6b4a',hat:'felt',hair:'#8d8a84',legs:'#3c3a36',tilt:-.2,hands:[[-.28,.9,.1],[.38,1.45,.35]]});
  b.box(.15,-.2,1.25,1.1,.206,.7,'#e9e5da');for(const[x,z,c]of[[-.15,1.2,Y],[.15,1.35,'#2459a8'],[.42,1.15,'#efece2']]){b.cyl(x,.006,z,.1,.1,.17,'#c5cacc','metal',14).cyl(x,.17,z,.088,.088,.012,c,'paint',14)}
  // blue paw marks lead to the culprit
  for(let i=0;i<7;i++)b.cyl(.5+i*.17,i<1?.012:.004,1.42+(i%2)*.1,.028,.028,.008,'#2459a8','paint',7);cat(b,1.85,0,1.35,-.4,'#e9e4d8',{white:'#2459a8'});return b}},

{id:'albisrieden-kirche',title:'Some assembly required',caption:'The village church went up from 1816 to 1818, to plans by Hans Conrad Stadler. This is how we imagine the first model.',hint:'Within sight of the old church stands a much smaller one.',x:-4062.7,z:-119.5,ry:.74,build(kit){const b=make(kit),w='#f1ecdf',st='#b9b3a4',rf='#9a5238';
  table(b,-.2,.75,2.3,1.05,.72);
  b.at(-.35,.72,.72,.35,()=>{b.box(0,0,0,1.25,.03,.72,'#7f9a58');b.box(.1,.03,0,.85,.4,.42,w);b.box(.1,.03,0,.88,.04,.45,st,'stone');b.hip(.1,.43,0,.85,.2,.42,rf,'tile',.04);for(let i=0;i<4;i++)for(const s of[-1,1]){b.box(-.18+i*.19,.13,s*.212,.075,.2,.01,'#54687a','pane');b.at(-.18+i*.19,.33,s*.212,0,()=>b.cyl(0,-.005,0,.0375,.0375,.01,'#54687a','pane',12),1,PI/2)}
   b.box(-.42,.03,0,.24,.78,.24,w).box(-.42,.8,0,.27,.03,.27,st,'stone');b.clock(-.42,.68,.125,.075);b.at(-.42,0,0,-PI/2,()=>b.clock(0,.68,.125,.075));b.box(-.42,.45,.122,.07,.13,.01,'#4a4038');b.spire(-.42,.83,0,.17,.52,rf,'tile',4);b.sphere(-.42,1.37,0,.022,'#d9b24a','gold',8)});
  // plan, glue pot, spare bits
  b.at(.55,.725,.95,-.2,()=>{b.box(0,0,0,.5,.006,.34,'#efe4c4');for(let i=0;i<3;i++)b.box(0,.007,-.1+i*.1,.36,.003,.008,'#6b4a2a');b.box(-.12,.007,0,.008,.003,.24,'#6b4a2a').box(.14,.007,0,.008,.003,.24,'#6b4a2a')});b.cyl(.72,.72,.4,.055,.05,.09,'#6b4a2a','wood',12);b.at(.73,.76,.4,0,()=>b.cyl(0,0,0,.008,.008,.17,'#d9c08c','wood',6),1,0,-.3);
  b.at(-1.15,.725,1.05,0,()=>b.spire(0,0,0,.06,.16,'#9a5238','tile',4).box(.13,0,.02,.07,.05,.05,w));b.text('ÜBRIG?',-1.1,.63,1.285,{size:.08,color:'#5b3b22',bg:'#efe4c4'});
  person(b,1.35,0,.75,-.95,{coat:'#33415c',legs:'#d9d0ba',hair:'#5b3a24',scarf:'#f2eee2',nod:.2,shoe:'#15120f',hands:[[-.22,1.02,.4],[.12,1.42,.18]]});
  person(b,-1.75,0,.55,.95,{coat:'#1e1e22',legs:'#1e1e22',hair:'#b4afa4',scarf:'#f6f3ea',nod:.15,hands:[[-.09,1.02,.22],[.09,1.02,.22]]});
  pigeon(b,-.62,1.18,.92,.8,'#d9d6cc');return b}},

{id:'albisrieden-fondue',title:'Nur no es Rüehrli',caption:'Whoever loses their bread in the pot pays for the next round. The cat has lost nothing yet.',hint:'Follow the smell of cheese up Triemlistrasse.',x:-3981.4,z:30.3,ry:-.74,build(kit){const b=make(kit),y=.75;
  b.box(0,y-.14,.85,3.1,.14,1.6,'#c9c5ba','stone');for(const s of[-1,1])b.box(s*1.3,-.6,1.45,.16,y+.47,.16,'#8c6a45','wood');b.box(0,-.6,.8,3.0,y+.47,1.44,'#b7b2a5','stone');
  b.at(0,y,0,0,()=>{b.railing([[-1.5,0,.1],[-1.5,0,1.6],[1.5,0,1.6],[1.5,0,.1]],.85,'#4c5a50');
   for(let i=0;i<4;i++){const x=-1.1+i*.74;b.box(x,.5,1.72,.62,.17,.18,'#8a5a38','wood');for(let k=0;k<6;k++)ell(b,x-.25+k*.1,.72+(k%2)*.04,1.74,.065,.06,.065,k%3?'#c92f36':'#4f7d3a','leaf',7)}
   b.cyl(0,.02,.8,.05,.05,.7,'#4a3423','wood',8).cyl(0,.02,.8,.25,.25,.03,'#4a3423','wood',16).cyl(0,.72,.8,.46,.46,.04,'#8c6238','wood',24);
   b.cyl(0,.76,.8,.1,.1,.05,'#2b2b2e','metal',14).lathe(0,.83,.8,[[.02,0],[.17,.02],[.19,.13],[.175,.13],[.16,.1]],'#b8392c','paint',20).cyl(0,.93,.8,.17,.17,.012,'#f0cf6a','paint',20);b.sphere(0,.8,.8,.035,'#ff9d3a','light',8);b.box(.24,.9,.8,.2,.035,.035,'#b8392c','paint');
   for(let i=0;i<9;i++)b.box(-.3+i%3*.06,.765+(i>5?.045:0),.98+(i%2)*.05,.045,.045,.045,'#d9a95c');glass(b,.3,.76,1.0);glass(b,-.32,.76,.62);
   for(const s of[-1,1]){b.box(s*.92,-.0,.8,.42,.46,.42,'#6f5030','wood');person(b,s*.92,0,.8,-s*PI/2,{sit:1,coat:s>0?'#7a3b34':'#2f5f7a',hair:s>0?'#d5c9b0':'#4b3524',hat:s>0?undefined:'wool',scarf:s>0?'#e3b545':undefined,beard:s<0?'#4b3524':undefined,nod:.1,hands:s>0?[[-.2,1.0,.45],[.24,.75,.3]]:[[-.2,.8,.3],[.2,1.02,.45]]});b.tube([[s*.46,1.03,s>0?.62:.98],[s*.08,.95,.8]],.007,'#b9bdc0','metal',5)}
   b.at(0,2.05,.25,0,()=>{for(let i=0;i<13;i++){const x=-1.4+i*.233;b.sphere(x,-Math.sin(i/12*PI)*.22,0,.032,['#ffd27a','#ff9a6a','#ffe7b0'][i%3],'light',7)}b.tube(Array.from({length:9},(_,i)=>[-1.4+i*.35,.035-Math.sin(i/8*PI)*.22,0]),.006,'#333','matte',4)});for(const s of[-1,1])b.cyl(s*1.42,0,.25,.018,.018,2.1,'#4c5a50','metal',6);
   cat(b,.05,0,1.35,PI-.4,'#c98241')});return b}},

{id:'albisrieden-fuchs',title:'Table for one, by the bins',caption:'Foxes know Zurich’s bin days better than most tenants. This one has brought a napkin.',hint:'Hallerweg, between the bins: a guest in a red coat.',x:-4126.9,z:-228.2,ry:.49,build(kit){const b=make(kit);
  for(const[x,c,l]of[[-1.35,'#3b4144','KEHRICHT'],[1.35,'#3f6b45','BIO']])b.at(x,0,.5,0,()=>{b.box(0,.1,0,.6,.85,.58,c,'paint').box(0,-.2,0,.45,.3,.45,'#24282a');b.at(0,.95,-.28,0,()=>b.box(0,0,.3,.66,.06,.64,c,'paint').box(0,.03,.62,.4,.05,.05,c,'paint'),1,x<0?-.5:0);for(const s of[-1,1])b.at(s*.27,.1,-.24,0,()=>b.at(0,0,0,0,()=>b.cyl(0,-.035,0,.1,.1,.07,'#1a1c1d','matte',14),1,0,PI/2));b.text(l,0,.6,.31,{size:.1,color:'#f4f1e6',weight:700})});
  ell(b,-1.4,1.1,.52,.2,.16,.18,'#e9ebea','paint');b.at(1.95,0,.65,.3,()=>{ell(b,0,.22,0,.23,.25,.2,'#f1f2ef','paint',12);b.cyl(0,.43,0,.03,.08,.1,'#f1f2ef','paint',9);b.text('Züri-Sack',0,.24,.205,{size:.07,color:'#2459a8',weight:700})});
  crate(b,0,0,1.05,.72,.42,.5);b.box(0,.42,1.05,.95,.012,.72,'#f3efe4');for(let i=0;i<8;i++)for(const s of[-1,1])b.box(-.42+i*.12,.434,1.05+s*.3,.06,.004,.06,'#c2322b');b.cyl(0,.435,1.08,.16,.13,.018,'#ffffff','paint',20);ell(b,0,.48,1.08,.085,.04,.05,'#c98a4a');b.tube([[.06,.48,1.08],[.13,.49,1.1]],.014,'#f1ead8','matte',6);
  b.cyl(-.33,.435,.98,.03,.03,.17,'#f3ead0','matte',9).sphere(-.33,.63,.98,.018,'#ffb347','light',7);glass(b,.31,.435,1.0,'#7a1f33');for(const s of[-1,1])b.box(s*.21,.436,1.1,.018,.006,.17,'#c5c9cc','metal');
  b.box(0,-.2,.47,.42,.4,.32,'#7a5233','wood');fox(b,0,.2,.5,0);b.face([[-.075,.63,.64],[0,.45,.67],[.075,.63,.64]],'#ffffff').box(0,.62,.61,.17,.03,.07,'#ffffff');
  b.at(-.75,0,1.35,.9,()=>{for(let i=0;i<9;i++)b.at(0,.07,0,0,()=>b.cone(0,.05,0,.02,.09,'#5b4a3a','matte',4),1,-.8+(i%3)*.5,-.8+Math.floor(i/3)*.8);ell(b,0,.07,0,.1,.08,.12,'#6b5846');b.at(0,.06,.1,0,()=>b.cone(0,0,0,.05,.09,'#c9ab86','matte',8),1,PI/2);b.sphere(0,.062,.195,.014,'#111','paint',6);for(const s of[-1,1])b.sphere(s*.03,.09,.13,.008,'#111','paint',5)});return b}},

{id:'albisrieden-coiffeur',title:'Next customer, please whisper',caption:'Only the wall clock is still working. The customer went home in 45 minutes, half done.',hint:'A window on Albisriederstrasse where the scissors have gone quiet.',x:-3875.3,z:-197.7,ry:-2.91,build(kit){const b=make(kit);
  bay(b,2.7,1.95,1.25,.35,'#e9e4d6','#8fb0a6',()=>{b.box(0,.0,.62,2.6,.03,1.1,'#d6cdb8','wood');
   b.box(-.75,.75,.1,.75,.85,.03,'#c9a55c','gold').box(-.75,.79,.12,.67,.77,.02,'#c8dbe0','glass');b.box(-.75,.62,.22,.8,.04,.24,'#7a5233','wood');for(let i=0;i<5;i++)b.cyl(-1.05+i*.14,.66,.22,.03,.028,.11+i%2*.06,['#5b8fb0','#c2573f','#e3c25a','#6b8f5a','#e8e4da'][i],'paint',9);b.clock(.85,1.38,.1,.17);
   b.cyl(.05,.03,.62,.24,.26,.04,'#b9bdc0','metal',18).cyl(.05,.05,.62,.05,.05,.35,'#b9bdc0','metal',10);b.box(.05,.36,.62,.55,.12,.5,'#a3302b','paint').box(.05,.42,.38,.52,.72,.1,'#a3302b','paint').box(.05,1.12,.36,.26,.17,.09,'#a3302b','paint');for(const s of[-1,1])b.box(s*.29+.05,.62,.6,.07,.05,.42,'#b9bdc0','metal');
   b.at(.05,-.03,.58,0,()=>person(b,0,0,0,0,{sit:1,coat:'#f4f2ec',legs:'#2c3a4a',hair:'#2a1d16',beard:'#2a1d16',asleep:1,nod:.22,tilt:.3,hands:[[-.26,.66,.28],[.26,.66,.28]]}));
   b.at(.36,.66,.93,.4,()=>{b.torus(-.03,0,0,.025,.007,'#222','matte',10).torus(.03,0,0,.025,.007,'#222','matte',10);b.box(0,.03,0,.012,.13,.006,'#d5d8da','metal')});
   for(let i=0;i<14;i++)b.at(-.9+i*.13,.032,.85+Math.sin(i*3)*.16,i,()=>b.torus(0,.012,0,.03,.008,i%2?'#a5642d':'#5b3a24','matte',7));cat(b,-.72,.03,.85,.4,'#3b3734',{lie:1})});
  b.at(1.62,1.25,.22,0,()=>{b.cyl(0,0,0,.085,.085,.75,'#f7f5ef','paint',16);for(let k=0;k<2;k++)b.tube(Array.from({length:19},(_,i)=>{const a=i/18*PI*4+k*PI;return[Math.cos(a)*.082,.03+i/18*.69,Math.sin(a)*.082]}),.018,k?'#2459a8':'#c2322b','paint',6,true);for(const y of[-.06,.75])b.cyl(0,y,0,.1,.1,.06,'#b9bdc0','metal',16)});
  b.text('SALON SILBERLOCKE',0,2.66,.86,{size:.17,color:'#7a2f2a',bg:'#f1e6cc',weight:700});b.at(-.95,.75,.98,0,()=>b.text('PSSST',0,0,0,{size:.12,color:'#fff',bg:'#7a2f2a'}),1,0,.1);return b}},

{id:'albisrieden-zucchetti',title:'It was only two weeks’ holiday',caption:'Every garden plot keeps one zucchetti that nobody dares to pick any more. Neighbours have stopped opening the door.',hint:'In der Wässeri, something green has outgrown its bed.',x:-3947.4,z:43.9,ry:.84,build(kit){const b=make(kit),r=kit.rng('zucchetti');
  b.box(0,-.5,.95,3.7,.72,1.4,'#7d5a3a','wood');b.box(0,.2,.95,3.56,.06,1.26,'#4b3526');
  b.tube([[-1.35,.5,.85],[-.6,.53,.95],[.2,.56,.98],[.95,.66,.85]],.27,'#3f6f33','paint',16,true);b.sphere(-1.35,.5,.85,.27,'#3f6f33','paint',14);ell(b,.98,.67,.845,.27,.26,.26,'#3f6f33','paint',14);b.tube([[1.15,.7,.82],[1.4,.82,.76],[1.5,.95,.7]],.075,'#7c9a4c','matte',8,true);
  for(let i=0;i<40;i++){const t=r(),a=-.6+r()*2.4,x=-1.4+t*2.3;b.sphere(x,.515+t*.09+Math.sin(a)*.262,.9+Math.sin(t*PI)*.07+Math.cos(a)*.262,.018,'#a9c27a','paint',5)}
  for(const[x,z,s]of[[-1.5,.45,1],[-.8,.4,1.2],[1.5,.6,1.3],[1.3,1.35,.9],[-1.5,1.4,.8],[.3,.4,1]]){b.tube([[x,.25,z],[x+.03,.6*s,z-.03]],.018,'#7c9a4c','matte',5);for(let k=0;k<5;k++)b.at(x+.03,.6*s,z,k*1.257,()=>ell(b,0,.02,.13*s,.1*s,.02,.15*s,k%2?'#4f8038':'#5d9142','leaf',8))}
  for(const[x,z]of[[1.1,1.4],[-1.1,.4]])b.at(x,.45,z,0,()=>{for(let k=0;k<5;k++)b.at(0,0,0,k*1.257,()=>b.at(0,0,0,0,()=>b.cone(0,.02,0,.045,.2,'#f0b32e','leaf',5),1,.75))});
  person(b,-.35,.2,.42,.1,{coat:'#5b7f9f',hat:'felt',hatCol:'#d9bf7a',legs:'#4a5a3a',hair:'#8d8a84',shoe:'#2f6b45',hands:[[-.55,1.3,.12],[.55,1.3,.12]]});
  b.at(2.2,0,1.35,-1.25,()=>person(b,0,0,0,0,{coat:'#c9573f',legs:'#35578a',hair:'#d9b36a',tilt:.2,hands:[[-.1,1.36,.16],[.24,.9,.08]]}),.94);
  b.box(-1.72,.2,1.5,.05,.75,.05,'#8a6b45','wood');b.at(-1.72,.85,1.54,.1,()=>b.text('GRATIS\nBITTE!!',0,.05,0,{size:.13,color:'#7a2f2a',bg:'#f1e6cc',weight:700}));bucket(b,-1.3,0,1.95);return b}},

{id:'albisrieden-chatzeleitere',title:'Second floor, please use the stairs',caption:'The Chatzeleitere is Swiss architecture at its most serious: planned, screwed on, and mostly used for sitting in the way.',hint:'On Bockhornstrasse the smallest staircase has a traffic jam.',x:-4067.7,z:-289.3,ry:-2.74,build(kit){const b=make(kit),W='#b38a56';
  const ramp=(x0,y0,x1,y1,z)=>{const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),n=Math.round(L/.17);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>{b.box(0,-.03,0,L,.035,.24,W,'wood');for(let i=0;i<n;i++)b.box(-L/2+(i+.5)*L/n,.005,0,.025,.025,.24,'#7d5a34','wood')},1,0,a)};
  ramp(-1.55,.02,1.15,1.25,.62);ramp(1.15,1.28,-1.0,2.5,.3);b.box(1.4,1.22,.42,.62,.05,.66,W,'wood');b.box(-1.25,2.47,.3,.62,.05,.5,W,'wood');for(const[x,y,z]of[[.1,.72,.62],[1.4,1.2,.42],[0,1.85,.3],[-1.25,2.45,.3]])b.box(x,y-.06,z/2,.05,.06,z,'#59636a','metal');
  b.box(-1.25,2.52,.05,.62,.74,.1,'#efe9dc','wood');b.box(-1.25,2.57,.09,.46,.6,.03,'#2a2f33');b.text('WELCOME-MÜÜSLI',-1.25,3.36,.12,{size:.08,color:'#fff',bg:'#7a2f2a'});
  const on=(x0,y0,x1,y1,t)=>[x0+(x1-x0)*t,y0+(y1-y0)*t+.015];let p=on(-1.55,.02,1.15,1.25,.33);cat(b,p[0],p[1],.62,.7,'#c98241');p=on(-1.55,.02,1.15,1.25,.6);cat(b,p[0],p[1],.62,-.8,'#5b5650');cat(b,1.42,1.27,.42,.1,'#efe6d6',{lie:1});p=on(1.15,1.28,-1,2.5,.6);cat(b,p[0],p[1],.3,.5,'#2d2a2a');cat(b,-1.25,2.57,.27,.1,'#a58a6b');
  b.at(-.62,.98,.05,0,()=>b.text('BITTE\nRECHTS GEHEN',0,.4,0,{size:.085,color:'#ffffff',bg:'#23407a',weight:700}));
  // the kitten taking the lift
  b.at(.3,3.1,.05,0,()=>b.box(0,0,.35,.06,.06,.75,'#59636a','metal').torus(0,-.02,.7,.07,.015,'#59636a','metal',14));b.tube([[.23,3.08,.75],[.23,.95,.75]],.008,'#d9c79c','matte',4);b.tube([[.37,3.08,.75],[.37,2.1,.75]],.008,'#d9c79c','matte',4);
  b.at(.72,0,1.3,PI+.25,()=>person(b,0,0,0,0,{coat:'#6b4a7a',legs:'#33383f',hair:'#c9c3b6',nod:-.2,hands:[[-.1,1.35,.35],[.12,1.55,.4]]}));
  b.at(.3,2.0,.75,0,()=>{b.lathe(0,-.12,0,[[.1,0],[.16,.16],[.165,.17],[.14,.15],[.08,.02]],'#c29a5c','wood',14);b.at(0,-.07,0,.2,()=>cat(b,0,0,0,0,'#e0a35c'),.62)});return b}},

{id:'albisrieden-schlitten',title:'Waiting for the season',caption:'He took his sledge out of the cellar at the first cool breeze. That was in August.',hint:'On Hagenbuchrain, a man in a woolly hat believes in winter.',x:-4057.6,z:58.2,ry:.79,build(kit,ctx){const b=make(kit),W='#c08d4e',snow=ctx?.time?.season==='winter';
  b.box(.1,-.5,.95,2.6,.53,1.3,snow?'#f3f6f8':'#7f9a58');
  b.at(-.2,.03,.95,PI/2-.25,()=>{for(const s of[-1,1]){b.tube([[s*.2,.03,-.62],[s*.2,.03,.45],[s*.2,.1,.62],[s*.19,.28,.68],[s*.18,.36,.58]],.022,W,'wood',7,true);b.box(s*.2,0,-.05,.03,.012,1.1,'#a9adb0','metal');for(const z of[-.42,0,.36])b.tube([[s*.2,.03,z],[s*.15,.33,z]],.017,W,'wood',6)}for(let i=0;i<5;i++)b.box(-.15+i*.075,.33,-.03,.05,.022,1.12,i%2?W:'#d2a468','wood');b.tube([[-.18,.36,.58],[.18,.36,.58]],.018,W,'wood',6);
   b.at(0,-.13,-.12,0,()=>person(b,0,0,0,0,{sit:1,coat:'#b8322c',legs:'#2c3a55',hat:'wool',hatCol:'#23407a',scarf:'#e3b545',beard:'#e8e4da',hair:'#e8e4da',nod:-.12,hands:[[-.16,.82,.42],[.16,.82,.42]]}));b.tube([[-.16,.71,.3],[-.17,.5,.55],[-.18,.37,.62]],.009,'#d9c79c','matte',5,true);b.tube([[.16,.71,.3],[.17,.5,.55],[.18,.37,.62]],.009,'#d9c79c','matte',5,true)});
  // thermos, snow globe, optimistic signpost
  b.box(-1.55,-.3,.75,.5,.72,.4,'#7a5233','wood');b.cyl(-1.65,.42,.72,.05,.05,.24,'#2f6b45','paint',12).cyl(-1.65,.66,.72,.042,.045,.07,'#cfd4d6','metal',12);b.cyl(-1.44,.42,.8,.075,.085,.05,'#4a2f1c','wood',14).sphere(-1.44,.53,.8,.08,'#cfe6ee','glass',14).cone(-1.44,.47,.8,.035,.09,'#2f6b45','matte',7);
  b.cyl(1.55,-.3,.55,.04,.04,2.65,'#7a5233','wood',8);b.at(1.55,1.95,.6,0,()=>b.box(.06,0,0,.95,.24,.03,'#d2a468','wood').text('UETLIBERG',.06,.12,.03,{size:.12,color:'#4a2f1c',weight:700}),1,0,.06);b.at(1.55,1.62,.6,0,()=>b.box(.02,0,0,.95,.24,.03,'#d2a468','wood').text('SCHNEE: BALD',.02,.12,.03,{size:.1,color:'#28566b',weight:700}),1,0,-.05);
  b.at(1.05,.03,1.25,-.3,()=>{ell(b,0,.17,0,.2,.17,.2,'#f4f7f9','matte',12);ell(b,0,.4,0,.13,.12,.13,'#f4f7f9','matte',12);b.at(0,.4,.12,0,()=>b.cone(0,0,0,.022,.13,'#e07b2a','matte',7),1,PI/2);for(const s of[-1,1])b.sphere(s*.045,.44,.115,.013,'#222','matte',6);b.cyl(0,-.03,0,.33,.33,.035,snow?'#f4f7f9':'#a9d0dc','glass',18);b.cyl(0,.5,0,.09,.09,.09,'#22252b','matte',12).cyl(0,.5,0,.14,.14,.012,'#22252b','matte',12)});return b}},
];
// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
// Albisriederstrasse, from the city end up to the old village
[-3687.6,-258.3,-2.48,'Kiosk am Rank','Kiosk','#e3b545','#23262b'],[-3807,-213,-2.92,'Velo Chettespanner','Velowerkstatt','#1f6f8a',C],[-3847.6,-203.4,-2.91,'Beck Vollmond','Bäckerei','#7a4a24','#f6dfae','#e8c98a'],[-3888.3,-218.5,.29,'Fahrschule Halbgas','Fahrschule','#2459a8','#ffffff'],[-3900.6,-216.9,.44,'Apotheke zur Linde','Apotheke','#2f7a4a','#ffffff'],
[-3960.7,-208.6,-.1,'Blueme Morgetau','Blumen','#7a3f6b','#fbe9f2','#e9d3e2'],[-3982.9,-189.2,-2.67,'Pizzeria Zio Peperone','Ristorante','#2f6b45',C,'#b8392c'],[-4026.4,-174.3,-2.42,'Dorfchäsi Löchli','Käserei','#e8c04a','#3a2414','#f3e2a8'],[-4041.3,-162.3,-2.43,'Metzgerei Wursthimmel','Metzgerei','#a92b32','#ffffff','#f1e6e2'],[-4071.1,-133.8,-2.4,'Papeterie Eselsohr','Papeterie','#e9e0c8','#23407a'],
[-4125.9,-103.8,.7,'Zum gstillte Durscht','Beiz','#4a3020','#f1d9a0'],[-4134.9,-72.8,-2.33,'Brocki Estrich','Brockenhaus','#7a5233',C],[-4151.2,-88.7,.81,'Schreinerei Spanfroh','Schreinerei','#8a6238','#fff3d9'],[-4167.4,-70.6,.65,'Sattlerei Rossgnuss','Sattlerei','#5b2f1c','#e8c98a'],[-4175.1,-65.8,.49,'Hofladen Rüebli','Hofladen','#5d7f35','#fff6d8','#d9e2c0'],[-4185.8,-29.3,-2.34,'Töpferei Schiefer Krug','Töpferei','#b5663f',C],
// Altstetterstrasse
[-4032.4,-235.8,2.09,'Kafi Zwüschehalt','Café','#7c2f28',C,'#f0e6d8'],[-4026.2,-255.3,-1.16,'Buchhandlung Leseratte','Buchhandlung','#2d4a3e',C],[-4053,-272.3,1.98,'Anadolu Sofrası','Restaurant','#1f5f6b','#ffe9b8','#e9e3cf'],[-4041.4,-290.6,-1.15,'Näh-Atelier Fadegrad','Schneiderei','#d9d2e4','#4a2f5c'],[-4073.3,-316.2,1.94,'Mercearia Saudade','Portugiesische Spezialitäten','#23568a','#ffe08a'],[-4058.7,-326.6,-1.16,'Quartierlade Chrüsimüsi','Lebensmittel','#d4622a',C],[-4087.2,-348.4,1.93,'Schuhmacher Absatz','Schuhmacherei','#4a3a2c','#f1d9a0'],
// Triemlistrasse
[-4105.4,-69.1,2.29,'Antiquitäten Ziitlos','Antiquitäten','#3d4a3a','#e8d9a8'],[-4006.4,10,-.73,'Tierpraxis Pfötli','Tierarztpraxis','#4b8a8f','#ffffff'],[-3994.9,49.5,2.45,'Sport Schlittelhang','Sportgeschäft','#b8322c','#ffffff'],[-3958.9,46.2,-.74,'Musikschule Blockflöte','Musikschule','#e6d3a0','#5b2f1c'],[-3924.4,65.3,-.46,'Coiffure Wirbelwind','Coiffeur','#d9b8c0','#4a2430'],
// around Bachwiesen and Wydlerweg
[-3999.4,-244.1,-2.23,'Teigwaren Al Dente','Pastificio','#e9d9a6','#8c2f22','#e9d9a6'],[-3955.9,-238.8,-2.65,'Mühlilädeli Korn & Co.','Mehl und Müesli','#c9ab78','#3d2a18'],[-4007.6,-337.4,1.7,'Ludothek Würfelglück','Spielverleih','#e2b12e','#23407a'],[-4053.7,-104.5,-2.14,'Kerzen Wachsmal','Kerzenmacher','#efe6cf','#7a3b2a']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-albisrieden',name:'Albisrieden',x:-3975,z:-156,finds,shops,lines:[
'Mir gönd id Stadt. Also ja, mir sind d Stadt, aber du weisch scho.',
'Bi eus im Dorf grüesst me no. Grüezi!',
'Hesch de Bach ghört? Sit 1991 plauderet er wieder.',
'S Drüü chunnt grad. Pressier nöd, es wändet da eh.',
'Zucchetti? Nei danke, mir händ sälber. Sibe Stuck.',
'Entschuldigung, geht es hier zum Uetliberg? Nur bergauf? Aha.',
'38 Brunnen im Quartier, und du kaufst Wasser in der Flasche.',
'Früher war das hier alles Wiese. Die Kuh dort kann es bestätigen.',
'Am Sunntig uf de Üetzgi, am Mäntig Muskelkater.',
'Is this still Zurich? It smells of hay and fresh bread.',
'I came for the tram loop and stayed for the church bells.',
'You go up to the woods by bike? In that gear? Respect.']};
