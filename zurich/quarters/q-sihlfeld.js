// Sihlfeld: the great cemetery, Bullingerplatz, and the streets that got their quiet back when the Westtangente closed.
// Twelve small scenes, the shop signs of the quarter, and what people say there. Scenes stand with their back to a wall (z=0) and look to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,plaque,dachshund,foxCurl,wheel}from'./q-sihlfeld-figures.js';
const kid=(b,x,z,ry,o,s=.66)=>b.at(x,0,z,ry,()=>person(b,0,0,0,0,o),s);
const flower=(b,x,y,z,h,c)=>{b.cyl(x,y,z,.006,.006,h,'#4b8a3f','matte',4);b.sphere(x,y+h,z,.032,c,'paint',6).sphere(x,y+h+.012,z+.02,.013,'#f3cf4a','paint',5)};
const bench=(b,x,z,w=1.7)=>{for(let i=0;i<4;i++)b.box(x,.44,z-.15+i*.12,w,.04,.1,'#9a6b3c','wood');for(let i=0;i<3;i++)b.box(x,.6+i*.13,z-.24-i*.02,w,.1,.035,'#9a6b3c','wood');for(const s of[-1,1])b.box(x+s*(w/2-.2),-.2,z-.2,.05,1.12,.05,'#30363a','metal').box(x+s*(w/2-.2),-.2,z+.2,.05,.63,.05,'#30363a','metal').box(x+s*(w/2-.2),.4,z,.05,.04,.44,'#30363a','metal')};
/** a goat facing +z, a nosegay in its mouth */
function goat(b,x,z,ry){const c='#efe9dc',d='#8a6a4c',h='#5c4c3d';b.at(x,0,z,ry,()=>{ell(b,0,.62,0,.17,.2,.38,c,'matte',14);ell(b,0,.64,-.2,.175,.19,.2,d,'matte',12);
  for(const s of[-1,1])for(const f of[-.26,.26]){b.tube([[s*.09,.56,f],[s*.1,.3,f+(f<0?-.05:.02)],[s*.1,.04,f]],.035,f<0?d:c,'matte',7);b.cyl(s*.1,-.04,f+.01,.038,.03,.1,h,'matte',7)}
  b.tube([[0,.68,.28],[0,.84,.42],[0,.98,.48]],.085,c,'matte',9,true);b.at(0,.86,.43,0,()=>b.torus(0,0,0,.1,.018,'#b0322a','matte',14),1,PI/2-.6);b.cyl(0,.66,.53,.055,.03,.09,'#c99a3e','gold',10);
  b.at(0,1.03,.5,0,()=>{ell(b,0,0,.02,.075,.08,.1,c,'matte',10);ell(b,0,-.03,.13,.05,.05,.1,c,'matte',10);ell(b,0,-.03,.215,.034,.03,.02,'#c99a90','matte',7);b.cone(0,-.2,.1,.03,-.001,c,'matte',5);b.tube([[0,-.06,.14],[0,-.14,.15],[0,-.2,.13]],.02,c,'matte',5);
   for(const s of[-1,1]){b.tube([[s*.035,.07,0],[s*.06,.19,-.05],[s*.08,.25,-.15],[s*.09,.23,-.23]],.018,h,'matte',7,true);b.at(s*.075,.02,-.02,0,()=>ell(b,s*.06,0,0,.07,.022,.03,d,'matte',7),1,0,-s*.25);b.sphere(s*.058,.02,.085,.015,'#d8a93a','paint',7);b.sphere(s*.066,.02,.09,.008,'#15100c','paint',5)}
   b.at(0,-.05,.2,0,()=>{for(let i=0;i<7;i++)b.at(0,0,0,0,()=>flower(b,0,0,0,.2+.03*(i%3),['#4a63c0','#e2544a','#f4f1e6','#e7b43c'][i%4]),1,.9,-.75+i*.25);b.tube([[-.1,0,0],[.1,0,0]],.014,'#4b8a3f','matte',5)})});
  b.tube([[0,.72,-.36],[0,.84,-.43]],.03,d,'matte',6)})}
function squirrel(b,x,y,z,ry,s=1.5){const c='#9c4a26',w='#f1e6d6';b.at(x,y,z,ry,()=>{ell(b,0,.1,0,.055,.09,.06,c);ell(b,0,.1,.03,.038,.065,.035,w,'matte',8);ell(b,0,.21,.03,.04,.038,.046,c);b.sphere(0,.203,.076,.007,'#241712','paint',5);for(const k of[-1,1]){b.sphere(k*.026,.22,.058,.008,'#15100c','paint',6);b.cone(k*.022,.235,.015,.012,.055,c,'matte',5);ell(b,k*.045,.025,.03,.022,.02,.045,c,'matte',7);limb(b,[[k*.04,.14,.03],[k*.045,.1,.08],[k*.014,.12,.1]],.012,c)}ell(b,0,.13,.105,.022,.028,.022,'#b9854f','matte',7);b.cone(0,.15,.105,.01,.03,'#e9ddc3','matte',5);b.tube([[0,.04,-.05],[0,.1,-.13],[0,.22,-.14],[0,.3,-.1],[0,.3,-.16]],.042,c,'matte',9,true)},s)}
const chalk=(b,pts,col)=>b.tube(pts.map(p=>[p[0],.022,p[1]]),.013,col,'matte',4);
const sack=(b,x,z,s=1)=>{b.lathe(x,-.02,z,[[0,0],[.2*s,.02],[.25*s,.18*s],[.23*s,.4*s],[.11*s,.55*s],[.035,.6*s]],'#f3f4f2','paint',12);b.cyl(x,.57*s,z,.04,.04,.035,'#2e62a6','paint',8);b.cone(x,.6*s,z,.075,-.001,'#f3f4f2','paint',6);b.lathe(x,.6*s,z,[[.03,0],[.08,.1]],'#f3f4f2','paint',8);b.text('Züri-Sack',x,.25*s,z+.252*s,{size:.075,color:'#2e62a6',weight:700})};
/** a carved turnip lantern on its strings */
const raebe=(b,x,y,z,s=1)=>{b.at(x,y,z,0,()=>{b.lathe(0,-.11,0,[[0,-.03],[.02,0],[.1,.06],[.115,.12],[.09,.18],[.06,.2]],'#f4e4b8','light',12);b.lathe(0,-.11,0,[[.106,.128],[.117,.13],[.094,.183],[.063,.203]],'#8a3f78','matte',12);for(let i=0;i<5;i++)b.at(0,0,0,i*1.257,()=>{b.box(0,-.03,.112,.028,.045,.012,'#ffb13d','light');b.sphere(.05,-.01,.1,.012,'#ffb13d','light',5)});for(const k of[-1,0,1])b.tube([[k*.07,.08,k?-.02:.07],[0,.36,0]],.004,'#e8e2d0','matte',4)},s)};

const finds=[
{id:'sihlfeld-lastwagen',title:'The last lorry on Weststrasse',caption:'For decades transit traffic roared through here. On 2 August 2010 it was shut out for good. Only this one still gets through.',hint:'On Weststrasse, look for something on a string.',x:-1478.2,z:-72.2,ry:2.28,build(kit){const b=make(kit);
  kid(b,-1.25,1.5,1.35,{coat:'#e2b23a',legs:'#35507a',hair:'#7a4a25',hands:[[-.27,.88,.06],[.3,1.02,.3]],hat:'wool',hatCol:'#c43d36'});
  b.tube([[-.98,.66,1.28],[-.5,.42,1.32],[.12,.2,1.4]],.008,'#d9d2c0','matte',4,true);
  b.at(.85,0,1.42,0,()=>{for(const[x,z]of[[-.52,.2],[-.52,-.2],[.18,.2],[.18,-.2],[.5,.2],[.5,-.2]])b.at(x,.11,z,0,()=>b.cyl(0,-.035,0,.11,.11,.07,'#26282a','matte',14).cyl(0,-.04,0,.045,.045,.08,'#e3c04a','paint',8),1,PI/2);
   b.box(0,.14,0,1.4,.07,.34,'#6b4a2c','wood').box(-.5,.21,0,.34,.38,.38,'#c8382f','paint').box(-.63,.38,0,.1,.15,.34,'#a9cfdc','paint').box(.2,.21,0,.94,.5,.42,'#ede7d6','paint');for(const s of[-1,1]){b.box(-.49,.38,s*.192,.17,.14,.012,'#a9cfdc','paint');b.sphere(-.675,.27,s*.12,.028,'#ffe9a8','light',7)}
   b.text('TRANSIT',.2,.43,.216,{size:.13,color:'#c8382f',weight:700}).text('Lyon – Zürich – überall',.2,.33,.216,{size:.05,color:'#333333'});
   cat(b,.3,.71,0,0,'#8d8f92',{lie:true})});
  // hopscotch across the pavement
  const c=['#f2f0e6','#f0a6b8','#9fd0e8','#f0dc7c'];for(let i=0;i<6;i++){const x=-1.4+i*.52,z=2.75;for(const k of i%3===2?[-.26,.26]:[0])chalk(b,[[x,z+k-.24],[x+.48,z+k-.24],[x+.48,z+k+.24],[x,z+k+.24],[x,z+k-.24]],c[(i+(k>0?1:0))%4])}
  b.box(-2.05,-.3,.12,.07,2.4,.07,'#8a9094','metal');b.at(-2.05,1.72,.17,0,()=>{b.at(0,0,0,0,()=>b.cyl(0,-.02,0,.3,.3,.03,'#f4f3ee','paint',24),1,PI/2);b.torus(0,0,.02,.27,.035,'#c4281f','paint',28);b.box(.02,-.06,.012,.2,.13,.02,'#1c1c1c').box(-.13,-.06,.012,.08,.09,.02,'#1c1c1c')});b.text('ausgenommen Schnüerli',-2.05,1.33,.165,{size:.055,color:'#222222',bg:'#f4f3ee'});return b}},

{id:'sihlfeld-brupbacher',title:'Yours, mine, our square',caption:'Brupbacherplatz comes in two halves: one for the workers’ doctor Fritz Brupbacher, one for Paulette, his wife and comrade. The table took it literally.',hint:'Where Weststrasse meets Sihlfeldstrasse: a table that can’t agree with itself.',x:-1572.8,z:-157.8,ry:1.78,build(kit){const b=make(kit);
  for(const s of[-1,1]){const cloth=s<0?'#b8372e':'#f0e8d6',ch='#33505e';b.at(s*.16,0,1.25,0,()=>{const n=14,p=[];for(let i=0;i<=n;i++){const a=-PI/2+i*PI/n;p.push([s*Math.cos(a)*.58,Math.sin(a)*.58])}if(s<0)p.reverse();b.prism(p,.7,.04,cloth,'matte');b.box(s*.04,-.2,0,.06,.92,.08,'#5b4128','wood').box(s*.17,0,0,.34,.05,.3,'#5b4128','wood');b.cyl(s*.3,.74,.08,.075,.05,.015,'#ffffff','paint',12).cyl(s*.3,.755,.08,.045,.03,.06,'#ffffff','paint',10).cyl(s*.3,.805,.08,.04,.04,.008,'#4a2c18','matte',10)});
   b.box(s*1.2,.42,1.25,.42,.04,.42,ch,'wood').box(s*1.39,.44,1.25,.04,.5,.42,ch,'wood');for(const i of[-1,1])for(const j of[-1,1])b.box(s*1.2+i*.18,-.2,1.25+j*.18,.035,.64,.035,ch,'wood')}
  person(b,-1.18,0,1.25,PI/2,{sit:true,coat:'#4a4f57',legs:'#2b2d33',hair:'#d8d5cc',beard:'#d8d5cc',hat:'felt',hatCol:'#2c2c2c',hands:[[-.2,.76,.42],[.16,.78,.5]]});
  person(b,1.18,0,1.25,-PI/2,{sit:true,coat:'#7d3146',legs:'#3a3440',hair:'#5a3a26',scarf:'#e6c15c',hands:[[-.16,.78,.5],[.2,1.02,.5]]});
  b.cyl(-.42,.74,1.02,.045,.045,.16,'#2f5a3d','glass',10).cyl(-.42,.9,1.02,.045,.015,.07,'#2f5a3d','glass',10).cyl(-.42,.97,1.02,.015,.015,.06,'#2f5a3d','glass',8);b.lathe(.45,.74,1.0,[[.05,0],[.07,.06],[.045,.13],[.055,.15]],'#d9e4e2','paint',10);for(let i=0;i<5;i++)flower(b,.45+Math.cos(i*1.3)*.035,.84,1+Math.sin(i*1.3)*.035,.16+.02*i,i%2?'#e2544a':'#e98ab0');
  chalk(b,[[0,.3],[.015,1.2],[-.015,2.1],[0,2.9]],'#f4f1e6');b.at(-.7,.03,2.5,0,()=>b.text('SEINE',0,0,0,{size:.24,color:'#f4f1e6',weight:700}),1,-PI/2);b.at(.7,.03,2.5,0,()=>b.text('IHRE',0,0,0,{size:.24,color:'#f4f1e6',weight:700}),1,-PI/2);
  pigeon(b,0,0,2.05,.2,'#98a0a8');return b}},

{id:'sihlfeld-geiss',title:'A visit from the Alp',caption:'Johanna Spyri, who invented Heidi, is buried in Friedhof Sihlfeld. Some of her characters still bring flowers.',hint:'By the pavilion at the cemetery gate. Listen for a small bell.',x:-2025.2,z:-249.7,ry:.81,build(kit){const b=make(kit);goat(b,.15,1.45,.5);
  b.box(-1.15,-.3,.8,.62,.72,.42,'#8b8478','stone').box(-1.15,.42,.8,.7,.05,.5,'#a39b8d','stone');b.box(-1.15,.47,.8,.34,.05,.25,'#a8322c').box(-1.15,.475,.806,.33,.035,.25,'#f3ecd8').box(-1.12,.525,.79,.3,.045,.22,'#2f6a5a').at(-1.1,.575,.8,.3,()=>b.box(0,0,0,.27,.04,.2,'#d9a441'));
  b.at(-1.5,0,1.35,.5,()=>{for(const s of[-1,1]){ell(b,s*.07,.045,.03,.045,.04,.1,'#7a5233','matte',9);b.cyl(s*.07,.05,-.02,.045,.045,.09,'#b8322c','matte',10)}});
  b.at(1.35,0,.75,0,()=>{b.cyl(0,-.1,0,.17,.22,.42,'#b06a42','brick',14).cyl(0,.29,0,.2,.2,.02,'#4a3626','matte',14);const c=['#e2544a','#f4f1e6','#4a63c0','#e7b43c'];for(let i=0;i<12;i++){const a=i*2.4,r=.04+.011*i;flower(b,Math.cos(a)*r,.29,Math.sin(a)*r,.18+.05*(i%4),c[i%4])}});
  for(let i=0;i<5;i++)ell(b,-.1-i*.13,.012,.72-.05*(i%2),.016,.014,.02,'#3a2c20','matte',6);return b}},

{id:'sihlfeld-lazarett',title:'Field hospital, teddy ward',caption:'Henry Dunant, founder of the Red Cross and first winner of the Nobel Peace Prize, rests across the road. The idea still catches on young.',hint:'On Aemtlerstrasse, somebody small is wearing bandages.',x:-1902.2,z:-165.5,ry:-.84,build(kit){const b=make(kit);
  b.box(0,.02,1.25,2.3,.02,1.3,'#5e84a8').box(0,.041,1.25,2.1,.008,1.1,'#dfe6ea');
  kid(b,-.95,1.15,1.2,{sit:true,coat:'#f4f3ee',legs:'#4a6a90',hair:'#2f221a',hands:[[-.2,.78,.45],[.15,.74,.5]]},.62);kid(b,1.05,1.05,-1.15,{coat:'#5a9a6b',legs:'#7a4a6a',hair:'#c98f4a',hands:[[-.16,.98,.4],[.2,.9,.34]]},.6);b.box(-.95,.02,1.1,.34,.28,.34,'#b98a55','wood');
  b.at(0,.05,1.2,0,()=>{b.box(0,0,0,.8,.14,.46,'#c9b088','wood').box(0,.14,0,.76,.06,.42,'#ffffff').box(-.28,.19,0,.2,.06,.34,'#eaf0f4');const f='#a8713f';ell(b,.02,.29,0,.16,.11,.13,f);ell(b,-.23,.33,0,.11,.11,.11,f);ell(b,-.23,.31,.095,.045,.04,.04,'#e0c196','matte',8);b.sphere(-.23,.325,.135,.014,'#17100c','paint',6);for(const s of[-1,1]){ell(b,-.23+s*.085,.42,-.01,.038,.038,.022,f,'matte',8);b.sphere(-.23+s*.04,.36,.095,.012,'#17100c','paint',6)}ell(b,.2,.27,.11,.1,.05,.05,f);ell(b,.22,.3,-.08,.12,.06,.06,'#fbfaf5');ell(b,.05,.3,.13,.05,.05,.07,f,'matte',8);b.at(-.23,.4,0,0,()=>b.torus(0,0,0,.1,.022,'#fbfaf5','matte',16),1,PI/2-.25,.2)});
  // the next patient waits
  b.at(.62,.02,2.05,.2,()=>{const g='#b9bcc4';ell(b,0,.13,0,.09,.12,.08,g);ell(b,0,.3,.01,.075,.075,.07,g);for(const s of[-1,1]){ell(b,s*.035,.44,-.01,.024,.09,.016,s>0?'#fbfaf5':g,'matte',8);b.sphere(s*.028,.32,.07,.01,'#17100c','paint',6);ell(b,s*.05,.03,.09,.035,.03,.06,g,'matte',8)}b.sphere(0,.295,.082,.01,'#d98a94','paint',5)});
  b.box(-1.55,-.3,.35,.05,1.3,.05,'#8d683f','wood');b.box(-1.55,.78,.38,.72,.34,.02,'#f4f1e6','wood');b.text('Bäre-Spital',-1.55,.97,.394,{size:.1,color:'#2c5b86',weight:700}).text('ohni Aamäldig',-1.55,.84,.394,{size:.065,color:'#444444'});
  b.cyl(.55,.05,1.55,.05,.05,.07,'#ffffff','matte',10);b.tube([[.55,.06,1.6],[.7,.056,1.72],[.9,.056,1.62]],.012,'#ffffff','matte',4,true);return b}},

{id:'sihlfeld-eichhoernli',title:'Withdrawal of deposits',caption:'Opened in 1877, this was Zurich’s first cemetery for every faith and none, and in 1889 it built Switzerland’s first crematorium. Bulbs planted: many. Bulbs left: ask the squirrel.',hint:'Near the cemetery entrance on Aemtlerstrasse, beside a wheelbarrow.',x:-2028,z:-262.1,ry:2.39,build(kit){const b=make(kit);
  person(b,-1.1,0,1.1,.95,{coat:'#3f6b4a',legs:'#4a4438',hair:'#8a7a68',hat:'felt',hatCol:'#c9b27a',beard:'#8a7a68',hands:[[-.3,1.2,.2],[.16,1.45,.17]]});
  b.at(-1.4,0,1.32,0,()=>{b.cyl(0,.25,0,.016,.016,1.05,'#a9814f','wood',7).box(0,1.28,0,.13,.03,.03,'#a9814f','wood').box(0,-.02,0,.17,.28,.02,'#8b9296','metal')});
  b.at(.45,0,1.15,.25,()=>{b.face([[-.42,.62,.33],[.42,.62,.33],[.28,.32,.2],[-.28,.32,.2]].reverse(),'#3e7b58','paint');b.lathe&&b.box(0,.3,0,.6,.04,.4,'#3e7b58','paint');for(const s of[-1,1])b.box(0,.33,s*.24,.76,.3,.03,'#3e7b58','paint').box(s*.38,.33,0,.03,.3,.48,'#3e7b58','paint').tube([[.55,.12,s*.05],[.3,.3,s*.2],[-.75,.56,s*.26]],.02,'#6e7579','metal',7).box(-.3,-.05,s*.2,.035,.36,.035,'#6e7579','metal');b.at(.58,.16,0,0,()=>b.torus(0,0,0,.14,.04,'#26282a','matte',18));b.box(0,.56,0,.72,.03,.44,'#4b3626');
   const c=['#a64f93','#c878b4','#e8dfe8'];for(let i=0;i<34;i++){const x=-.3+(i%9)*.075,z=-.17+Math.floor(i/9)*.11;b.cone(x,.58,z,.04,.13+.03*(i%3),c[i%3],'matte',5)}});
  crate(b,1.65,0,1.35,.6,.22,.4);for(let i=0;i<9;i++){const x=1.44+(i%5)*.1,z=1.27+Math.floor(i/5)*.13;ell(b,x,.2,z,.04,.04,.04,'#b9854f','matte',7);b.cone(x,.23,z,.014,.04,'#e9ddc3','matte',5)}squirrel(b,1.65,.23,1.5,-.2,1.6);squirrel(b,.95,0,2.15,.3,1.45);
  b.at(1.25,0,.55,0,()=>{b.box(0,-.2,0,.04,.75,.04,'#8d683f','wood');b.box(0,.5,.03,.6,.2,.02,'#f4f1e6','wood');b.text('Tulpen: 300 Stück',0,.61,.044,{size:.06,color:'#333333'}).text('noch 14',0,.53,.044,{size:.05,color:'#b8322c',weight:700})});return b}},

{id:'sihlfeld-raebeliechtli',title:'Turnips, lit',caption:'In November Zurich’s children carve turnips into lanterns and sing them through dark streets. The Räbeliechtli smells of cabbage and wonder.',hint:'On Bertastrasse towards Idaplatz. Loveliest after dusk.',x:-1704.9,z:-146.2,ry:-2.43,build(kit){const b=make(kit),K=[['#c43d36','#35507a','#5a3a26','#e2b23a'],['#3f7fa8','#4a4438','#c98f4a','#c43d36'],['#e2a03a','#3a5a4a','#2f221a','#3f7fa8']];
  K.forEach(([coat,legs,hair,hatCol],i)=>{const x=-1.35+i*1.05,s=.68-.05*i;kid(b,x,1.25+.1*(i%2),.5,{coat,legs,hair,hat:'wool',hatCol,scarf:hatCol,hands:[[-.27,.88,.06],[.26,1.22,.42]]},s);b.at(x,0,1.25+.1*(i%2),.5,()=>{b.tube([[.26,1.17,.32],[.26,1.42,.86]],.013,'#a9814f','wood',5);raebe(b,.26,1.05,.86,1.25)},s)});
  dachshund(b,1.6,0,1.35,.35);b.at(1.6,0,1.35,.35,()=>raebe(b,0,.23,.5,.62));
  table(b,-2.35,.45,.8,.5,.62);b.sphere(-2.55,.7,.45,.09,'#8a3f78','matte',10).sphere(-2.55,.66,.46,.085,'#f4e4b8','matte',10);raebe(b,-2.25,.74,.5,.9);b.box(-2.05,.62,.6,.16,.012,.02,'#b9c0c3','metal');b.text('Räbeliechtli-Umzug',-2.35,1.45,.03,{size:.1,color:'#ffe9a8',bg:'#33204a',weight:700}).text('Bsammlig am sächsi',-2.35,1.28,.03,{size:.07,color:'#ffe9a8',bg:'#33204a'});return b}},

{id:'sihlfeld-zuerisack',title:'Certified by the fox',caption:'Zurich pays for rubbish by the bag, so every Züri-Sack is packed like a suitcase. Quality control works nights.',hint:'On Gertrudstrasse, somebody is asleep on the job.',x:-1770,z:62,ry:-2.42,build(kit){const b=make(kit);for(const[x,z,s]of[[-1.25,.75,1],[-.68,.68,.95],[-.1,.8,1.05],[-.95,1.25,.85]])sack(b,x,z,s);
  b.box(.95,0,.85,.95,.34,.6,'#b88a56','wood').box(.95,.341,.85,.06,.006,.6,'#d8c08a');for(const s of[-1,1])b.box(.95+s*.62,.28,.85,.28,.015,.6,'#c79a66','wood');foxCurl(b,.95,.35,.86,.25);
  b.at(.0,0,1.6,.3,()=>{b.box(0,.01,0,.24,.02,.34,'#7a5233','wood').box(0,.031,.0,.21,.006,.3,'#f8f7f1').box(0,.033,-.14,.09,.015,.04,'#a9b0b3','metal');for(let i=0;i<4;i++)b.box(.02,.038,-.07+i*.055,.13,.003,.01,'#555555').box(-.075,.038,-.07+i*.055,.02,.003,.02,'#2f8a4a')});
  b.at(1.95,0,.65,-.15,()=>{b.box(0,-.05,0,.36,.3,.26,'#d6d0c0');for(let i=0;i<6;i++)b.box(0,.25+i*.025,0,.33-.01*(i%2),.022,.24,['#efece0','#dcd8ca'][i%2]);b.box(0,.05,.0,.04,.36,.265,'#a0703a').box(0,.05,0,.365,.36,.04,'#a0703a')});
  b.at(-1.9,.95,.03,0,()=>{b.box(0,0,0,.62,.42,.02,'#f8f7f1');b.text('Kontrolle 03.40 Uhr',0,.3,.015,{size:.05,color:'#333333',weight:700}).text('Alles i. O.',0,.2,.015,{size:.055,color:'#2f8a4a'}).text('Mehr Poulet wäre schön.',0,.1,.015,{size:.042,color:'#333333'})});return b}},

{id:'sihlfeld-boules',title:'The jack has gone to sleep',caption:'House rule at Idaplatz: if the cat lies on the Cochonnet, the round goes to the cat.',hint:'Idaplatz. Four steel balls and one that purrs.',x:-1700.1,z:-84.9,ry:2.386,build(kit){const b=make(kit);b.box(0,.005,1.9,3.8,.012,2.3,'#d3bd95');for(const s of[-1,1])b.box(0,0,1.9+s*1.17,3.9,.09,.06,'#7a5233','wood').box(s*1.93,0,1.9,.06,.09,2.4,'#7a5233','wood');
  cat(b,.75,.015,1.9,.35,'#d98a3e',{lie:true});b.sphere(.98,.05,2.05,.035,'#e8c23a','paint',8);for(const[x,z]of[[.35,2.35],[1.35,1.6],[.2,1.5],[1.3,2.45],[-.1,2.1]])b.sphere(x,.07,z,.055,'#aeb6ba','metal',10);
  person(b,-1.25,0,1.75,1.45,{coat:'#c9d4dc',legs:'#8a7a5c',hair:'#dcd8cf',hat:'felt',hatCol:'#2f4a66',nod:.2,hands:[[-.24,1.0,.2],[.24,.98,.28]]});b.at(-1.25,0,1.75,1.45,()=>b.sphere(.24,.93,.33,.055,'#aeb6ba','metal',10));
  person(b,-.35,0,.55,.7,{coat:'#8a3f4a',legs:'#33404c',hair:'#3b2a20',beard:'#3b2a20',nod:.15,hands:[[-.12,1.12,.24],[.12,1.16,.26]]});
  bench(b,1.35,.4,1.3);glass(b,1.1,.48,.42,'#f0dc9a');glass(b,1.3,.48,.36,'#f0dc9a');b.cyl(1.6,.48,.4,.04,.04,.22,'#e9d98a','glass',9).cyl(1.6,.7,.4,.016,.016,.07,'#e9d98a','glass',7);
  b.at(-1.7,1.05,.04,0,()=>{b.box(0,0,0,.6,.5,.03,'#26352e','wood');b.text('Bruno  7',0,.36,.02,{size:.075,color:'#f4f1e6'}).text('Heiri  9',0,.24,.02,{size:.075,color:'#f4f1e6'}).text('Büsi  12',0,.1,.02,{size:.085,color:'#ffd978',weight:700})});return b}},

{id:'sihlfeld-schach',title:'His move. Since Tuesday',caption:'The opponent hasn’t blinked in three days. He suspects a trap.',hint:'By Bullingerplatz, one of the players is rather short.',x:-1636.7,z:-408.7,ry:-2.186,build(kit){const b=make(kit);table(b,0,1.15,.8,.72,.72);for(let i=0;i<8;i++)for(let j=0;j<8;j++)b.box(-.245+i*.07,.722,.905+j*.07,.069,.012,.069,(i+j)%2?'#5a3a24':'#ecdcb8','wood');b.box(0,.715,1.15,.62,.012,.62,'#3a2718','wood');
  const pc=(i,j,h,c)=>{const x=-.245+i*.07,z=.905+j*.07;b.cyl(x,.734,z,.024,.013,h,c,'wood',7).sphere(x,.734+h,z,.016+h*.06,c,'wood',7)};for(const[i,j,h]of[[0,0,.09],[1,1,.05],[0,3,.1],[1,5,.05],[2,4,.05],[0,7,.07],[3,2,.05]])pc(i,j,h,'#f2e6c8');for(const[i,j,h]of[[7,0,.07],[6,1,.05],[7,4,.12],[5,3,.08],[6,6,.05],[4,4,.05]])pc(i,j,h,'#2a1a12');
  for(const s of[-1,1]){b.box(s*.95,.42,1.15,.42,.04,.42,'#a3472f','wood').box(s*1.14,.44,1.15,.04,.46,.42,'#a3472f','wood');for(const i of[-1,1])for(const j of[-1,1])b.box(s*.95+i*.18,-.2,1.15+j*.18,.035,.64,.035,'#a3472f','wood')}
  person(b,-.95,0,1.15,PI/2,{sit:true,coat:'#6b6248',legs:'#3b3f48',bald:true,beard:'#c9c5bb',nod:.3,scarf:'#4a6a90',hands:[[-.05,1.13,.27],[.18,.78,.36]]});
  b.at(.93,.46,1.15,-PI/2,()=>{b.cyl(0,0,0,.15,.17,.05,'#6f9a52','matte',12);ell(b,0,.22,0,.15,.18,.13,'#3465a4','paint',12);b.at(0,.17,0,0,()=>b.cyl(0,0,0,.15,.15,.035,'#2a1c14','paint',12));b.box(0,.165,.14,.06,.045,.02,'#e3c04a','gold');for(const s of[-1,1]){ell(b,s*.07,.06,.09,.05,.045,.09,'#4a2f1c','paint',8);limb(b,[[s*.13,.3,0],[s*.17,.2,.06],[s*.07,.2,.14]],.035,'#3465a4');b.sphere(s*.07,.2,.15,.035,'#e8b48f','paint',8);b.sphere(s*.04,.47,.095,.013,'#17100c','paint',6);ell(b,s*.055,.43,.08,.026,.02,.02,'#e58d7a','paint',7)}ell(b,0,.45,0,.105,.1,.1,'#e8b48f','paint',12);b.sphere(0,.44,.11,.026,'#e07f6a','paint',8);ell(b,0,.33,.075,.09,.12,.05,'#f8f6ee','paint',10);b.cone(0,.5,0,.125,.34,'#c8302a','paint',14)});
  cat(b,.15,0,2,.2,'#2c2b2d');glass(b,-.33,.72,1.42,'#7a2230');return b}},

{id:'sihlfeld-velo',title:'Ready by Tuesday',caption:'He didn’t say which Tuesday. Sihlfeldstrasse is a cycle route now, and business is lying down.',hint:'On Sihlfeldstrasse, a bicycle stands on its head.',x:-1615.6,z:-380.6,ry:1.7,build(kit){const b=make(kit);
  b.at(-.25,0,.95,0,()=>{const c='#2f8a7a',w=[[-.55,.95],[.55,.95]];wheel(b,-.55,.98,0);wheel(b,.55,.98,0);const T=(p,q,r=.018,m=c)=>b.tube([p,q],r,m,m===c?'paint':'metal',7);T([-.12,.92,0],[-.28,.36,0]);T([-.12,.92,0],[.4,.5,0],.021);T([-.26,.42,0],[.37,.42,0]);for(const s of[-1,1]){T([-.12,.92,s*.03],[-.55,.98,s*.06],.01);T([-.27,.4,s*.03],[-.55,.98,s*.06],.01);T([.4,.48,s*.05],[.55,.98,s*.06],.012)}T([.41,.52,0],[.35,.28,0]);T([-.28,.38,0],[-.33,.1,0],.012,'#b9c0c3');b.box(-.33,.03,0,.27,.06,.13,'#2a211c');b.tube([[.33,.04,-.28],[.4,.07,-.22],[.35,.28,0],[.4,.07,.22],[.33,.04,.28]],.014,'#b9c0c3','metal',6);b.at(-.12,.92,.05,0,()=>b.torus(0,0,0,.085,.012,'#9aa1a4','metal',18));b.box(-.12,.76,.08,.02,.17,.015,'#9aa1a4','metal').box(-.12,.74,.13,.09,.025,.06,'#26282a')});
  // the mechanic, flat out
  b.at(-.15,.17,1.72,PI/2,()=>b.at(0,0,0,0,()=>person(b,0,-.85,0,0,{coat:'#35507a',legs:'#35507a',hair:'#6a3f22',asleep:true,beard:'#6a3f22',hands:[[-.1,1.12,.2],[.1,1.12,.2]]}),1,-PI/2));b.box(-.95,.0,1.72,.4,.08,.34,'#c9a24a');
  b.at(1.15,0,1.1,-.3,()=>{b.box(0,0,0,.5,.22,.26,'#c8382f','paint').box(0,.3,-.13,.5,.02,.24,'#c8382f','paint');b.tube([[-.18,.22,0],[-.1,.3,.02],[.1,.3,.02],[.18,.22,0]],.012,'#9aa1a4','metal',5);b.box(-.1,.225,.04,.22,.015,.025,'#b9c0c3','metal').box(.08,.225,-.04,.2,.015,.03,'#b9c0c3','metal')});
  b.at(1.5,0,.35,0,()=>{for(let i=0;i<3;i++)b.torus(0,.36+i*.0,.05+i*.09,.32,.024,'#1d1d1f','matte',24)});b.cyl(.55,0,1.75,.045,.035,.09,'#f4f3ee','paint',10);pigeon(b,-.4,1.31,.95,PI/2);
  b.at(-1.75,.8,.04,0,()=>{b.box(0,0,0,.72,.5,.03,'#26352e','wood');b.text('Velo flicke',0,.34,.02,{size:.1,color:'#ffd978',weight:700}).text('parat am Ziischtig',0,.21,.02,{size:.065,color:'#f4f1e6'}).text('(öppe)',0,.09,.02,{size:.06,color:'#f4f1e6'})});return b}},

{id:'sihlfeld-planschbecken',title:'Lake view, by appointment',caption:'The lake is three kilometres away. The hose reaches exactly this far.',hint:'On Zurlindenstrasse, look for a straw hat at pavement level.',x:-1842.6,z:-219.9,ry:2.38,build(kit){const b=make(kit);b.at(0,0,1.45,0,()=>{for(let i=0;i<3;i++)b.at(0,.07+i*.12,0,0,()=>b.torus(0,0,0,.92,.07,['#3f9fcf','#f4f3ee','#f08a4a'][i],'paint',30),1,PI/2);b.cyl(0,.27,0,.88,.88,.012,'#6fc3dc','glass',28).cyl(0,.01,0,.88,.88,.02,'#3f9fcf','paint',28);
   b.at(0,-.32,-.35,0,()=>person(b,0,0,0,0,{sit:true,coat:'#e0ad8a',legs:'#e0ad8a',shoe:'#e0ad8a',skin:'#e0ad8a',bald:true,hat:'felt',hatCol:'#e6cc82',beard:'#e9e5da',asleep:true,hands:[[-.82,.82,.15],[.42,.92,.4]]}));
   b.at(.42,.6,.05,0,()=>{b.lathe(0,0,0,[[.02,0],[.045,.02],[.05,.15],[.046,.15]],'#f08a4a','paint',10);b.cyl(0,.1,0,.004,.004,.14,'#f4f3ee','paint',4)});b.at(-.45,.28,.4,.9,()=>{ell(b,0,.05,0,.075,.055,.1,'#f3cf3a','paint',10);b.sphere(0,.13,.05,.05,'#f3cf3a','paint',9);ell(b,0,.125,.105,.024,.012,.025,'#e8742c','paint',7);for(const s of[-1,1])b.sphere(s*.028,.145,.088,.007,'#17100c','paint',5)});b.at(.35,.3,.45,-.6,()=>{b.prism([[-.05,-.12],[.05,-.12],[.05,.05],[0,.14],[-.05,.05]],0,.05,'#c8382f','paint');b.cyl(0,.04,0,.005,.005,.26,'#a9814f','wood',4);b.face([[0,.29,0],[0,.08,0],[0,.08,-.12]],'#f8f7f1').face([[0,.29,0],[0,.08,-.12],[0,.08,0]],'#f8f7f1')})});
  b.tube([[1.7,.6,.04],[1.72,.15,.15],[1.6,.03,.6],[1.35,.03,1],[1.1,.2,1.3],[.88,.42,1.4],[.75,.3,1.42]],.018,'#4b9a4a','matte',6,true);b.box(1.7,.58,.04,.05,.09,.07,'#c9a24a','gold');
  b.at(-1.55,0,1.15,.4,()=>{for(const s of[-1,1])b.at(s*.09,0,0,s*.1,()=>{ell(b,0,.015,0,.05,.012,.12,'#3465a4','paint',9);b.tube([[-.04,.02,.0],[0,.05,.04],[.04,.02,0]],.01,'#f4f3ee','paint',5)})});
  b.at(-1.75,0,.4,0,()=>{b.box(0,-.2,0,.05,1.5,.05,'#a9814f','wood').box(0,.92,.035,.86,.34,.025,'#3f9fcf','wood');b.text('Badi Zurlinde',0,1.11,.055,{size:.11,color:'#ffffff',weight:700}).text('Tüüfi 28 cm · nöd gumpe',0,.98,.055,{size:.055,color:'#ffffff'})});return b}},

{id:'sihlfeld-schuelerlotse',title:'Seven legs in single file',caption:'On the way to kindergarten, Swiss children wear a bright orange triangle. The dog insisted.',hint:'Near the Aemtler school, follow the orange triangles.',x:-1919,z:31.1,ry:-2.458,build(kit){const b=make(kit),tri=(z,s=1)=>{const q=[[-.19*s,.52*s],[.19*s,.52*s],[0,.12*s]];b.slab([...q].reverse(),z,.02,'#ff6a1a','light');b.slab([[-.09*s,.47*s],[0,.24*s],[.09*s,.47*s]],z+.012,.015,'#f3f6d0','light')};
  [['#4f8fb8','#3a4a60','#c98f4a'],['#c65a7a','#35404c','#2f221a']].forEach(([coat,legs,hair],i)=>{const s=.62-.05*i;b.at(-1.2+i*1.15,0,1.35,.55,()=>{person(b,0,0,0,0,{coat,legs,hair,hat:i?0:'wool',hatCol:'#e2b23a',hands:[[-.3,.98,.12],[.3,.98,.12]]});b.at(0,.82,.2,0,()=>tri(0,1.05));b.box(0,1,-.24,.34,.42,.18,i?'#e8a33a':'#5a9a6b','matte')},s)});
  b.tube([[-1.5,.62,1.42],[-.6,.53,1.5],[.2,.56,1.45],[.85,.36,1.45],[1.25,.3,1.5]],.013,'#e2544a','matte',5,true);
  dachshund(b,1.3,0,1.3,.55,'#4a2c1c');b.at(1.3,0,1.3,.55,()=>{b.at(0,.08,.345,0,()=>tri(0,.36));b.at(0,.28,-.02,0,()=>tri(0,.0001))});
  b.box(-2.2,-.3,.45,.06,2.2,.06,'#8a9094','metal');b.at(-2.2,1.65,.5,0,()=>{b.at(0,0,0,0,()=>b.cyl(0,-.015,0,.24,.24,.03,'#2a5caa','paint',22),1,PI/2);b.text('Chindsgi',0,.02,.03,{size:.095,color:'#ffffff',weight:700}).text('und Dackel',0,-.09,.03,{size:.06,color:'#ffffff'})});return b}},
];

// shops: [x,z of the wall's middle, its direction, name, trade, colour, lettering, extra]
const S=(x,z,ry,name,kind,color,text,o={})=>({x:+(x+Math.sin(ry)*2.2).toFixed(1),z:+(z+Math.cos(ry)*2.2).toFixed(1),name,kind,color,text,...o});
const shops=[
S(-1611.8,-354,1.70,'Velowerk Sihlfeld','bicycles','#1f6f66','#f4f1e6',{blade:'Velo'}),
S(-1618,-404,1.67,'Beck Rüeblihorn','bakery','#7a3f22','#ffe9c4',{awning:'#c98a4a'}),
S(-1630,-443.6,.95,'Quartierkiosk Martha','kiosk','#e0b32e','#22262a'),
S(-1582.6,-384,-1.88,'Café Rote Falke','café','#a82f2a','#fff4e0',{awning:'#a82f2a'}),
S(-1612,-320.9,2.54,'Trattoria Zia Pina','restaurant','#2f5a3d','#f7ecd2',{awning:'#2f5a3d'}),
S(-1586.1,-215.1,1.78,'Brocki Tante Ju','second-hand','#5b3f73','#f6e6b4',{blade:'Brocki'}),
S(-1563.3,-194.8,-1.36,'Plattenladen Rille 33','records','#1d1f24','#f0c93a',{blade:'33'}),
S(-1576.2,-170.8,1.79,'Gelateria Due Palline','ice cream','#e98aa2','#ffffff',{awning:'#f4c4d0'}),
S(-1542.3,-131.9,-2.44,'Bistro Tempo 30','bistro','#c8382f','#ffffff',{awning:'#c8382f',blade:'30'}),
S(-1564.3,-46.9,2.18,'Papeterie Tintenklecks','stationery','#28487a','#ffffff'),
S(-1517.5,38.8,-1.36,'Schlosserei Dietrich & Bart','locksmith','#4a5258','#ffcf5a'),
S(-1539,-167.3,.70,'Buchhandlung Eselsohr','books','#26453c','#f3e7c6',{blade:'Buch'}),
S(-1522,-122,2.28,'Weinhandlung Zapfezieher','wine','#5a1f2e','#f0dcb0'),
S(-1510.6,-125.3,-.84,'Atelier Nadelöhr','tailor','#d9c9b0','#4a2c3a'),
S(-1452.9,-41,2.28,'Töpferei Schärbe','pottery','#a65a3a','#fff2df'),
S(-1411.9,-11.8,-.86,'Pho Weststern','Vietnamese kitchen','#0f6a6f','#ffe27a',{blade:'Phở'}),
S(-1393.6,32.5,2.28,'Coiffeur Schnittpunkt','hairdresser','#222222','#f4f4f4'),
S(-1717.6,-9.1,1.79,'Chäs-Egge','cheese','#e6bd45','#4a2f12',{awning:'#f0d88a'}),
S(-1728.1,-57.1,1.78,'Bar Sorgenbrecher','bar','#2a1f3a','#ff9a6a',{blade:'Bar'}),
S(-1689.1,12.7,-.92,'Bioladen Grüne Bohne','grocer','#4f8a3a','#ffffff',{awning:'#7db35a'}),
S(-1706,15.8,2.22,'Blumen Idalia','florist','#c4577a','#fff4f6',{awning:'#e8a0b8'}),
S(-1654.3,58.9,-.92,'Papiertiger','toys','#e8832e','#222222'),
S(-1613.2,111.8,-.92,'Tierpraxis Pfote hoch','vet','#3b7fae','#ffffff'),
S(-1662.9,-207.3,.70,'Mercearia Saudade','Portuguese grocer','#1f5a9a','#ffe27a',{awning:'#1f5a9a'}),
S(-1628.9,-236.1,.71,'Änderungsatelier Saumselig','alterations','#7a6a8a','#ffffff'),
S(-1717.2,-135.9,-2.47,'Dolci di Berta','pastry','#8a3f4f','#ffe6d0'),
S(-1863.2,-97.7,2.29,'Metzg Wiederkäuer','butcher','#9a2a2a','#ffffff'),
S(-1839,-96.8,-.84,'Injera Haus Asmara','Eritrean kitchen','#2f7a4a','#ffd24a'),
S(-1939,-204.2,-.76,'Blumen Vergissmeinnicht','florist','#4a63a8','#ffffff',{awning:'#8fa3d8'}),
S(-2078.9,-336.8,-.76,'Steinbildhauerei Granit & Söhne','stonemason','#6a6c6a','#f4f1e6'),
S(-1831.6,-414.5,-.65,'Musikhaus Halbton','music','#2b3648','#f0c96a',{blade:'♪'}),
S(-1874.9,-458.6,.84,'Döner Morgenstern','kebab','#c23a22','#fff3b0'),
S(-1927.8,-438.4,-2.33,'Pfandleihe Gestern & Morgen','pawnbroker','#3a4a3f','#e8c35a'),
S(-1996,-491.9,2.62,'Bakkal Anadolu','Turkish grocer','#127a6a','#ffffff',{awning:'#e0523a'}),
S(-2017.1,-377.9,2.47,'Waschsalon Schleudergang','launderette','#2f8fc0','#ffffff'),
S(-1901.2,-260.4,-2.30,'Uhrenmacher Tick & Zögg','watchmaker','#3a2c22','#e8c98a'),
];

export default{id:'q-sihlfeld',name:'Sihlfeld',x:-1934,z:-17,finds,shops,lines:[
'Früener isch da d Transitachse dure. Jetzt ghörsch d Amsle.',
'Träffed mer eus am Bullingerplatz? Ich bring s Znacht, du s Bier.',
'Di beschte Bänkli vo de Stadt? Uf em Friedhof. Und d Nachbere sind ruhig.',
'Pass uf, s Büsi ghört zum Spielfeld.',
'Entschuldigung, ist die Hälfte vom Platz noch frei?',
'Auf dem Friedhof bitte absteigen. Heidi wartet schon.',
'Bis 2010 haben wir hier die Fenster nie aufgemacht. Heute macht sie keiner mehr zu.',
'Der Züri-Sack ist erst voll, wenn er nicht mehr zugeht.',
'You can hear the birds on Weststrasse. My mother still doesn’t believe it.',
'Heidi’s author lives just over the wall. Well, not lives.',
'I came for a flat viewing. There are two hundred people in front of me.',
'Hoi zäme! Isch da no frei, oder isch das em Hund sin Platz?',
]};
