// Saatlen: garden-city rows, hedges, an old bridge in retirement and a tunnel tram. Twelve small scenes, shop signs, voices.
// Every scene stands with its back to a wall or lawn (z=0) and looks to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,sausage,glass,table,crate,bay,plaque,hen,hedgehog}from'./q-saatlen-figures.js';
const wheel=(b,x,y,z,r,col='#22252a')=>b.at(x,y,z,PI/2,()=>{b.torus(0,0,0,r,.022,col,'matte',20);b.torus(0,0,0,r-.03,.009,'#c9ced1','metal',18);for(let i=0;i<8;i++){const a=i*PI/4;b.tube([[0,0,0],[Math.cos(a)*(r-.03),Math.sin(a)*(r-.03),0]],.003,'#c9ced1','metal',3)}b.cyl(0,-.02,0,.02,.02,.04,'#8d9499','metal',7)});
/** a child's bicycle facing +z */
const bike=(b,x,y,z,ry,col)=>b.at(x,y,z,ry,()=>{const r=.25;wheel(b,0,r,.42,r);wheel(b,0,r,-.42,r);const t=(p,q=.016,c=col)=>b.tube(p,q,c,'paint',7);t([[0,.27,-.02],[0,.62,-.16]]);t([[0,.27,-.02],[0,.6,.28]]);t([[0,.56,-.14],[0,.62,.28]]);t([[0,.27,-.02],[0,.25,-.42],[0,.56,-.14]],.011);t([[0,.72,.25],[0,.6,.29],[0,.25,.42]]);t([[-.2,.78,.14],[-.17,.79,.22],[0,.76,.25],[.17,.79,.22],[.2,.78,.14]],.012,'#9aa1a6');ell(b,0,.66,-.18,.06,.03,.12,'#1f2226');b.sphere(0,.68,.34,.032,'#fff2c4','light',8);b.box(0,.45,-.6,.05,.05,.015,'#c8281f','paint');b.cyl(0,.265,-.02,.05,.05,.02,'#8d9499','metal',10)});
const shrub=(b,x,y,z,w,h,d,seed=3,col=['#3c6a34','#467a3b','#335c2e'])=>{b.box(x,y,z,w,h,d,col[0]);const r=(n=>()=>(n=n*16807%2147483647)/2147483647)(seed);const n=Math.min(70,Math.ceil((w*h+w*d)*14));for(let i=0;i<n;i++){const u=(r()-.5)*w*.96,top=r()<.35;ell(b,x+u,top?y+h:y+r()*h,top?z+(r()-.5)*d:z+d/2,.1+r()*.05,.07+r()*.03,.05+r()*.02,col[i%3],'matte',5)}};
/** follow the slope: tilts a scene so that its lawn or tarmac lies on the ground */
const onSlope=(b,ctx,f,fn)=>{const c=Math.cos(f.ry),s=Math.sin(f.ry),g=(u,v)=>ctx.world.ground(f.x+c*u+s*v,f.z-s*u+c*v),h=g(0,0),lim=a=>Math.max(-.2,Math.min(.2,a||0));b.at(0,0,0,0,fn,1,lim(Math.atan((h-g(0,2))/2)),lim(Math.atan((g(1.6,1)-g(-1.6,1))/3.2)))};
const lawn=(b,w,d,z)=>b.box(0,-.5,z,w,.53,d,'#5f8a45');

const finds=[
{id:'saatlen-velopruefung',title:'Left arm out, tongue out',caption:'Zurich’s fifth-graders ride their bicycle test at the Aubrugg traffic school. The official told the snail to indicate, too.',hint:'Traffic signs far too small for traffic, along Aubruggweg.',x:2271.00,z:-4428.00,ry:-2.36,build(kit,ctx){const b=make(kit);onSlope(b,ctx,this,()=>{
  b.box(0,-.4,1.1,4.6,.43,2.3,'#5a5e63');for(let i=0;i<7;i++)b.box(-1.9+i*.63,.03,1.1,.34,.012,.07,'#f1efe6');for(let i=0;i<5;i++)b.box(1.25,.03,.28+i*.4,.5,.013,.2,'#f0c63d');
  b.at(-.45,.03,1.55,PI/2,()=>{bike(b,0,0,0,0,'#2f7fc2');person(b,0,.32,-.17,0,{sit:1,coat:'#e8a82c',legs:'#39506e',hair:'#7b3f22',hands:[[-.2,.68,.44],[.72,.98,.05]]},.8)});
  person(b,1.75,.03,.55,-.75,{coat:'#26477f',legs:'#1d2636',hair:'#a9a298',hat:'felt',hatCol:'#1d2f55',hands:[[-.12,1.15,.32],[.1,1.2,.33]]});b.at(1.75,1.13,.55,-.75,()=>{b.at(0,0,.36,0,()=>{b.box(0,0,0,.25,.34,.015,'#9b7442','wood').box(0,.02,.012,.21,.28,.006,'#faf7ec')},1,-.4)});
  const post=(x,z,f)=>b.at(x,0,z,0,()=>{b.cyl(0,0,0,.022,.022,1.25,'#b9bfc2','metal',8).cyl(0,0,0,.14,.16,.07,'#3a3d41','matte',12);b.at(0,1.2,.03,0,f)});
  post(-1.9,.35,()=>{b.at(0,0,0,0,()=>b.cyl(0,0,0,.24,.24,.02,'#c8281f','paint',8),1,PI/2);b.text('STOP',0,0,.03,{size:.13,color:'#ffffff',weight:800})});
  post(.65,.25,()=>{b.at(0,0,0,0,()=>b.cyl(0,0,0,.23,.23,.02,'#23589e','paint',20),1,PI/2);b.torus(-.08,-.05,.03,.055,.01,'#fff','matte',12).torus(.08,-.05,.03,.055,.01,'#fff','matte',12).tube([[-.08,-.05,.03],[-.03,.05,.03],[.05,.05,.03],[.08,-.05,.03]],.009,'#fff','matte',4)});
  for(const[x,z]of[[-1.3,2.05],[-.1,2.1],[.6,2.05]])b.box(x,.03,z,.2,.02,.2,'#33363a').cone(x,.05,z,.08,.32,'#e8641f','matte',12).cyl(x,.17,z,.056,.045,.05,'#f4f1e6','matte',12);
  b.at(1.3,.04,1.95,-PI/2,()=>{ell(b,0,.03,0,.035,.03,.15,'#c8a878');for(let i=0;i<3;i++)b.sphere(0,.1+i*.012,-.03,.085-i*.02,['#8a5a34','#a87446','#6e4526'][i],'matte',9);for(const s of[-1,1])b.tube([[s*.012,.04,.13],[s*.03,.11,.17]],.005,'#c8a878','matte',4);b.at(0,.18,-.03,0,()=>b.box(.0,0,0,.1,.07,.01,'#f0c63d').text('5b',0,.035,.008,{size:.05,color:'#222'}))});
  b.at(-1.0,0,.12,0,()=>{b.box(0,.0,0,1.1,.95,.05,'#f4f1e6','paint').text('VELOPRÜFUNG',0,.75,.03,{size:.13,color:'#23589e',weight:800}).text('1. Helm  2. Handzeichen',0,.53,.03,{size:.07,color:'#333'}).text('3. Zunge rein',0,.38,.03,{size:.07,color:'#c8281f'})});});return b}},

{id:'saatlen-aubrugg',title:'Aubrugg, second attempt',caption:'The covered wooden Aubrugg of 1810 got a new place across the Glatt in 1977, and was destroyed by arson in 2009. The beaver remembers it well and is rebuilding.',hint:'A very small covered bridge near the Glatt, and a surveyor with a flat tail.',x:2203.00,z:-4347.20,ry:-2.3,build(kit,ctx){const b=make(kit),W='#8a6a48',D='#6b4f34';onSlope(b,ctx,this,()=>{
  lawn(b,4.6,2.2,1);b.box(0,.03,1.05,3.4,.012,.62,'#5b8fa0','paint');for(let i=0;i<6;i++)b.box(-1.4+i*.55,.043,.95+.2*(i%2),.24,.006,.025,'#b8d6dc');
  for(const s of[-1,1])b.box(s*1.35,-.1,1.05,.4,.58,1,'#a5a196','stone');
  b.box(0,.48,1.05,3.1,.07,.8,D,'wood');for(const z of[.68,1.42]){for(let i=0;i<21;i++)b.box(-1.4+i*.14,.5,z,.13,.34,.03,i%3?W:'#7d5e3f','wood');for(let i=0;i<7;i++)b.box(-1.44+i*.48,.8,z,.06,.42,.06,D,'wood');for(const s of[-1,1])b.tube([[s*1.4,.55,z+.03*Math.sign(z-1)],[s*.48,1.14,z+.03*Math.sign(z-1)]],.028,D,'wood',5)}
  b.gable(0,1.2,1.05,3.3,.48,1.0,'#8f4a34','tile',.14,W);
  for(let i=0;i<9;i++)b.at(-1.4+i*.35,1.13-.05*Math.sin(i*PI/2)**2,1.6,0,()=>b.face([[-.07,0,0],[0,-.13,0],[.07,0,0]],['#c8281f','#f0c63d','#2f7fc2','#f4f1e6'][i%4]).face([[.07,0,-.004],[0,-.13,-.004],[-.07,0,-.004]],'#eee'));b.tube([[-1.5,1.13,1.59],[0,1.12,1.6],[1.5,1.13,1.59]],.006,'#eee','matte',4);
  b.text('1810 – FÜR IMMER',0,.68,1.45,{size:.13,color:'#f7f0dc',bg:'#4a3524',weight:700});
  // the beaver, helmet and folding rule
  b.at(1.85,.03,1.75,-.7,()=>{const f='#7a4e2c';ell(b,0,.26,0,.18,.25,.17,f,'matte',14);ell(b,0,.22,.08,.12,.18,.11,'#a27649','matte',12);ell(b,0,.55,.04,.125,.115,.125,f,'matte',14);ell(b,0,.51,.14,.075,.055,.06,'#b48a5c','matte',10);b.sphere(0,.545,.195,.026,'#1f1713','paint',8);for(const s of[-1,1]){b.sphere(s*.055,.59,.145,.014,'#15100d','paint',7);b.sphere(s*.11,.62,.0,.03,f,'matte',7);b.box(s*.013,.435,.18,.023,.05,.012,'#f0b04a');ell(b,s*.1,.02,.1,.06,.025,.1,'#3b2a20');limb(b,[[s*.14,.38,.04],[s*.2,.3,.14],[s*.13,.3,.24]],.035,f)}
   b.dome(0,.62,.02,.13,'#f0c63d','paint',14,.85).cyl(0,.615,.04,.15,.15,.014,'#f0c63d','paint',16);b.at(0,.05,-.2,0,()=>{ell(b,0,0,-.17,.11,.025,.23,'#3b2a20','matte',12)});b.tube([[-.35,.3,.27],[0,.32,.27],[.2,.44,.27],[.4,.32,.27]],.014,'#f0c63d','paint',4)});
  for(let i=0;i<7;i++)b.box(1.35+i*.06,.045,1.95+(i%3)*.05,.06,.015,.03,'#d9b27a');
  b.at(-1.85,.03,1.8,.5,()=>{b.cyl(0,0,0,.16,.18,.3,'#8a6a48','wood',12).cyl(0,.3,0,.15,.15,.015,'#d9b27a','wood',12).cyl(0,.315,0,.09,.09,.09,'#f7f0dc','matte',14).cyl(0,.405,0,.093,.093,.02,'#c25a78','matte',14).cyl(0,.42,0,.008,.008,.09,'#fff','matte',5);b.sphere(0,.525,0,.014,'#ffc04a','light',6)});});return b}},

{id:'saatlen-kirche',title:'One parish, two slices',caption:'In 1966 Saatlen became a Reformed parish of its own, split off from Schwamendingen. At the church coffee they still cut the Zopf exactly in half.',hint:'Coffee, a plaited loaf and a very precise knife by the Saatlen church.',x:1974.00,z:-4149.99,ry:0.75,build(kit){const b=make(kit);
  b.box(0,.72,.95,2.1,.05,.8,'#f4f1e6').box(0,.45,1.352,2.1,.29,.012,'#f4f1e6');for(const i of[-1,1])for(const j of[-1,1])b.box(i*.95,-.3,.95+j*.32,.05,1.02,.05,'#8a6a48','wood');for(let i=0;i<9;i++)b.box(-.96+i*.24,.45,1.36,.1,.05,.008,'#c8452e');
  for(const s of[-1,1])for(let i=0;i<5;i++)b.at(s*(.12+i*.115),.82,.95,0,()=>{ell(b,0,0,.045*(i%2?1:-1),.085-.004*i,.07-.006*i,.09-.008*i,i%2?'#c9812f':'#d9973f','matte',9);ell(b,0,.02,-.05*(i%2?1:-1),.075-.004*i,.055-.006*i,.07-.008*i,'#b86f25','matte',8)});
  b.box(0,.77,.95,1.35,.018,.34,'#8d683f','wood');for(const s of[-1,1])b.box(s*.052,.8,.95,.01,.09,.13,'#f7ecc9');
  b.box(0,.84,.98,.006,.05,.34,'#d5dadd','metal').box(0,.845,.76,.022,.03,.12,'#2a211c');b.box(.0,.79,1.24,.9,.006,.03,'#f0c63d');for(let i=0;i<19;i++)b.box(-.43+i*.0478,.797,1.24,.004,.002,.03,'#222');
  person(b,-.02,0,.32,0,{coat:'#4c5a4a',legs:'#33363c',hair:'#b8b2a6',scarf:'#c8a13a',hands:[[-.2,.9,.42],[.02,.9,.4]],nod:.35});
  person(b,-1.45,0,.75,1.1,{coat:'#8c3f5a',legs:'#3a3f4c',hair:'#d8d4cb',hands:[[-.12,1.12,.3],[.12,1.12,.3]]});person(b,1.45,0,.75,-1.1,{coat:'#35608a',legs:'#4a4034',bald:1,beard:'#8f8a82',hands:[[-.12,1.12,.3],[.12,1.12,.3]]});
  for(const s of[-1,1]){b.at(s*1.45+-s*.27,1.13,.75+.14,0,()=>b.cyl(0,0,0,.04,.032,.08,'#f7f5ef','paint',12).cyl(0,.07,0,.034,.034,.012,'#3b2214','matte',10));b.cyl(s*.8,.77,.8,.04,.032,.08,'#f7f5ef','paint',12)}
  b.lathe(.8,.77,1.12,[[.07,0],[.085,.1],[.05,.2],[.06,.23]],'#c9ced1','metal',14);b.tube([[.88,.85,1.12],[.95,.95,1.12]],.012,'#c9ced1','metal',5);
  plaque(b,'CHILEKAFI',0,.6,1.366,{size:.13,bg:'#4c5a4a'});pigeon(b,-.75,0,1.75,2.6);b.sphere(-.78,.012,1.62,.012,'#d9973f','matte',5);return b}},

{id:'saatlen-kuerbis',title:'Too big to be a member',caption:'The co-operative rows on Burriweg date from 1948, when a garden meant dinner. This pumpkin has applied for a house of its own.',hint:'Something orange is outgrowing a front garden on Burriweg.',x:1755.99,z:-4059.80,ry:-3.07,build(kit){const b=make(kit);
  b.box(0,-.4,.75,3.6,.44,1.5,'#4b3626');for(let i=0;i<13;i++)for(const z of[1.5])b.box(-1.8+i*.3,0,z,.1,.36,.025,'#f4f1e6','wood').cone(-1.8+i*.3,.36,z,.06,.07,'#f4f1e6','wood',4);b.box(0,.1,1.48,3.7,.05,.02,'#e6e1d2','wood').box(0,.27,1.48,3.7,.05,.02,'#e6e1d2','wood');
  b.at(-.35,.04,.72,.3,()=>{for(let i=0;i<14;i++){const a=i*PI/7;ell(b,Math.cos(a)*.42,.52,Math.sin(a)*.42,.27,.5,.27,i%2?'#e0761d':'#ea8a2a','matte',12)}b.tube([[0,.92,0],[.03,1.12,.02],[.14,1.2,.05]],.055,'#6b7a35','matte',7,true)});
  b.at(-.35,.04,.72,0,()=>{b.box(.06,.14,.66,.28,.48,.05,'#2f6b45','wood').box(.06,.62,.655,.32,.05,.07,'#f4f1e6','wood').sphere(.15,.36,.695,.016,'#d9b13c','gold',6).text('17b',.06,.52,.69,{size:.08,color:'#f4f1e6'});b.at(.44,.52,.55,.62,()=>b.box(0,0,.03,.22,.22,.06,'#f4f1e6','wood').box(0,.02,.045,.18,.18,.05,'#ffd98a','light').box(0,.02,.075,.015,.18,.01,'#f4f1e6').box(0,.1,.075,.18,.015,.01,'#f4f1e6').box(0,-.05,.09,.26,.06,.08,'#8f4a34'));
   for(let i=0;i<4;i++)b.sphere(.38+i*.045,.53,.68-i*.03,.028,'#d83a34','matte',6)});
  b.tube([[-.2,1.18,.76],[.5,.9,.9],[.8,.12,.7],[1.5,.1,.9]],.018,'#5c7a35','matte',5,true);for(const[x,y,z]of[[.55,.75,.95],[.9,.2,.75],[1.25,.2,1.05],[-1.3,.2,.95],[-1.55,.25,.6]])b.at(x,y,z,x*3,()=>{ell(b,0,0,0,.18,.02,.15,'#4f7d33','matte',8);ell(b,.09,.01,.08,.09,.018,.08,'#5c8c3b','matte',7)},1,.35);
  person(b,1.3,.02,.42,-1.0,{coat:'#c9b27a',legs:'#3f5676',hair:'#e3e0d8',hat:'felt',hatCol:'#d8c394',apron:'#3f6b3a',hands:[[-.25,1.05,.25],[.12,1.42,.17]]});
  b.at(1.02,0,1.05,.3,()=>{b.lathe(0,.04,0,[[.1,0],[.12,.22],[.11,.24]],'#7f9aa0','metal',14);b.tube([[.11,.08,0],[.25,.18,0],[.3,.3,0]],.018,'#7f9aa0','metal',6);b.tube([[-.1,.08,0],[-.2,.2,0],[-.08,.3,0],[.06,.27,0]],.012,'#7f9aa0','metal',5,true)});
  b.at(-1.5,0,1.54,0,()=>b.box(0,.42,0,.72,.22,.02,'#e6d3a4','wood').text('Bitte nöd chlopfe',0,.53,.014,{size:.065,color:'#4a2c17'}));return b}},

{id:'saatlen-maulwurf',title:'Underground, keep left',caption:'Schörlistrasse station lies in the tram tunnel opened in 1986. Down there trams run on the left, because of the platforms in the middle. The mole was not told.',hint:'Fresh earth and a tiny blue tram on Schörlistrasse.',x:1804.62,z:-3815.58,ry:2.16,build(kit,ctx){const b=make(kit);onSlope(b,ctx,this,()=>{
  lawn(b,3.8,2,1);const hill=(x,z,r,h)=>{b.lathe(x,.0,z,[[r,0],[r*.85,h*.35],[r*.5,h*.85],[r*.22,h],[0,h*.93]],'#5a3f2a','matte',14);for(let i=0;i<11;i++){const a=i*2.4;b.sphere(x+Math.cos(a)*r*(.7+.35*(i%3)/2),.05+h*.2*(i%2),z+Math.sin(a)*r*(.7+.3*(i%3)/2),.05+.02*(i%3),i%2?'#6b4c33':'#4b3322','matte',6)}};
  hill(-1.0,.85,.62,.42);hill(1.1,.75,.72,.5);hill(1.55,1.7,.2,.15);
  // the mole in uniform
  b.at(-1.0,.3,.9,.35,()=>{const f='#2f2c33';ell(b,0,.2,0,.2,.32,.18,f,'matte',14);ell(b,0,.52,.03,.15,.14,.15,f,'matte',14);b.at(0,.5,.13,0,()=>b.cone(0,0,0,.075,.17,'#4a4048','matte',10),1,PI/2);b.sphere(0,.5,.3,.036,'#e38b8b','matte',8);for(const s of[-1,1]){b.torus(s*.062,.58,.15,.042,.008,'#d9b13c','gold',12);b.sphere(s*.062,.58,.145,.013,'#111','paint',5);limb(b,[[s*.16,.34,.03],[s*.28,.36,.14],[s*.26,s>0?.62:.3,.22]],.045,'#23407a');ell(b,s*.26,s>0?.68:.27,.24,.065,.07,.025,'#e8a6a0','matte',8)}
   b.lathe(0,.02,0,[[.2,0],[.225,.12],[.2,.3],[.1,.4]],'#23407a','matte',14);b.cyl(0,.62,.0,.15,.17,.09,'#23407a','matte',16).cyl(0,.61,.1,.12,.12,.015,'#14181f','paint',14).box(0,.65,.16,.05,.04,.012,'#d9b13c','gold')});
  b.at(-.75,1.0,1.17,.35,()=>{b.cyl(0,-.22,0,.012,.012,.3,'#e8e4d8','matte',6);b.at(0,.14,0,0,()=>b.cyl(0,0,0,.11,.11,.015,'#2e9a55','paint',18),1,PI/2)});
  // the small tram out of the hill, on its left-hand rail
  for(const z of[.98,1.22])b.box(.05,.035,z,2.0,.02,.025,'#9aa1a6','metal');for(let i=0;i<9;i++)b.box(-.85+i*.23,.028,1.1,.07,.015,.38,'#6b4c33','wood');
  b.at(.35,.06,1.1,0,()=>{b.box(0,.05,0,1.25,.2,.34,'#1f5fae','paint').box(0,.25,0,1.21,.17,.325,'#22303b','paint').box(0,.42,0,1.25,.05,.35,'#f4f1e6','paint').box(0,.47,0,.8,.03,.22,'#9aa1a6');for(let i=0;i<5;i++)b.box(-.5+i*.25,.25,0,.035,.17,.34,'#f4f1e6','paint');for(const x of[-.4,.4])for(const z of[-.12,.12])b.at(x,.05,z,0,()=>b.cyl(0,-.015,0,.06,.06,.03,'#2a2d31','metal',12),1,PI/2);
   b.box(0,.12,.171,1.25,.025,.006,'#f4f1e6');b.at(-.626,.0,0,-PI/2,()=>{b.box(0,.28,.005,.26,.13,.012,'#2b3d49','paint').text('7',0,.445,.008,{size:.06,color:'#111',bg:'#fff',weight:700});for(const s of[-1,1])b.sphere(s*.11,.14,.0,.022,'#fff2c4','light',7)});b.tube([[-.1,.5,0],[.1,.62,0],[-.05,.74,0]],.008,'#3a3d41','metal',4);b.box(-.05,.735,0,.02,.012,.22,'#3a3d41')});
  b.at(-.05,.03,.35,0,()=>{b.cyl(0,0,0,.018,.018,.95,'#9aa1a6','metal',7);b.box(0,.78,.02,.8,.3,.02,'#23407a','paint').text('LINKS, IMFALL',0,.93,.035,{size:.08,color:'#fff',weight:700})});});return b}},

{id:'saatlen-kreis12',title:'The divorce of 1971',caption:'Until 1971 Schwamendingen, Saatlen included, belonged to district 11. Then it moved out and became Kreis 12. It took the cactus.',hint:'A man, a ladder and a very large number on Saatlenstrasse.',x:2011.65,z:-3988.47,ry:-1.04,build(kit){const b=make(kit);
  b.box(.35,1.3,.05,1.5,1.05,.08,'#23407a','paint').text('KREIS',.35,2.14,.1,{size:.2,color:'#fff',weight:700}).text('1',.13,1.68,.1,{size:.62,color:'#fff',weight:800});b.at(.62,1.42,.11,0,()=>b.text('2',0,.26,0,{size:.62,color:'#f0c63d',weight:800}),1,0,-.16);
  for(const s of[-1,1])b.tube([[1.42+s*.2,0,1.05],[1.42+s*.17,1.75,.4]],.025,'#c9973f','wood',5);for(let i=0;i<6;i++){const t=(i+.6)/6.4;b.box(1.42,1.75*t,1.05-.65*t,.38,.03,.07,'#c9973f','wood')}for(const s of[-1,1])b.tube([[1.42+s*.17,1.72,.4],[1.42+s*.2,0,.12]],.018,'#a87a30','wood',5);
  person(b,1.42,.6,.78,PI+.25,{coat:'#5f7f9c',legs:'#3b4a5e',hair:'#3a2a1c',hands:[[-.1,1.5,.3],[.27,1.05,.36]]});
  // handcart with the household
  b.at(-1.25,0,1.0,.25,()=>{b.box(0,.38,0,1.1,.05,.62,'#8a5a34','wood');for(const s of[-1,1])b.box(0,.43,s*.3,1.1,.14,.025,'#a06a3c','wood');for(const s of[-1,1])b.at(0,0,s*.36,PI/2,()=>wheel(b,0,.34,0,.33,'#5a3c22'));b.tube([[.5,.4,0],[.95,.18,0]],.022,'#8a5a34','wood',6);
   b.at(-.32,.43,0,0,()=>b.lathe(0,0,0,[[.1,0],[.13,.17],[.14,.17]],'#a8522e','matte',12).lathe(0,.16,0,[[.09,0],[.11,.2],[.1,.42],[.0,.5]],'#4a7d42','matte',10).tube([[.08,.36,0],[.21,.38,0],[.22,.55,0]],.04,'#4a7d42','matte',7).sphere(0,.67,0,.045,'#d84f7e','matte',7));
   b.at(.02,.43,.02,.4,()=>b.cyl(0,0,0,.09,.09,.02,'#a88a3a','gold',10).cyl(0,.02,0,.015,.015,.4,'#a88a3a','gold',6).cyl(0,.36,0,.2,.11,.24,'#e0b98a','matte',14));b.box(.33,.43,0,.3,.28,.36,'#c9a06a').text('Chuchi',.33,.57,.19,{size:.07,color:'#3a2414'});b.at(.33,.71,0,.2,()=>b.box(0,0,0,.26,.24,.1,'#e8641f','paint').box(-.03,.05,.052,.16,.14,.01,'#3b4a4c','paint').sphere(.09,.16,.055,.014,'#f4f1e6','matte',6))});
  b.at(-.35,.02,.45,0,()=>b.text('11',0,.26,.0,{size:.5,color:'#fff',bg:'#23407a',weight:800}),1,-.2);cat(b,.15,0,1.55,.4,'#6b655f');return b}},

{id:'saatlen-tramhecke',title:'Next departure: spring',caption:'The old tram to Schwamendingen last ran in 1931. One hedge on Tramstrasse refuses to accept it.',hint:'On Tramstrasse, listen for shears. The rolling stock needs watering.',x:1871.99,z:-4051.48,ry:0.68,build(kit,ctx){const b=make(kit);onSlope(b,ctx,this,()=>{
  lawn(b,4.4,1.9,.9);b.at(-.25,.03,.72,0,()=>{shrub(b,0,.28,0,2.9,.55,.75,11);shrub(b,0,1.32,0,3.0,.24,.8,29);for(let i=0;i<6;i++)shrub(b,-1.35+i*.54,.83,0,.17,.49,.72,40+i);b.box(0,.83,0,2.6,.49,.3,'#24421f');for(const x of[-.95,.95])for(const s of[-1,1])b.at(x+s*.24,.24,.36,0,()=>{b.cyl(0,-.05,0,.23,.23,.1,'#2f5429','matte',14).torus&&b.at(0,.06,0,0,()=>b.cyl(0,0,0,.08,.08,.03,'#8bab4a','matte',8))},1,PI/2);
   b.tube([[-.1,1.56,0],[.2,1.85,0],[.05,2.1,0]],.03,'#5a4630','wood',5);shrub(b,.05,2.08,0,.14,.07,.6,9);ell(b,-1.56,.58,0,.06,.1,.1,'#f0d34a');for(let i=0;i<8;i++)b.sphere(-1.15+i*.33,.6,.42,.035,i%2?'#f4f1e6':'#e88aa0','matte',6);
   b.box(0,1.37,.62,1.35,.2,.02,'#f4f1e6','wood').text('SCHWAMENDINGEN',0,1.47,.636,{size:.09,color:'#1d2a3a',weight:700})});
  person(b,1.72,.03,1.1,-1.35,{coat:'#6a8f5a',legs:'#4d4236',hair:'#cfcac0',hat:'felt',hatCol:'#23407a',hands:[[-.09,1.22,.42],[.09,1.22,.42]]});b.at(1.72,1.25,1.1,-1.35,()=>{for(const s of[-1,1]){b.tube([[s*.09,0,.42],[0,.03,.6]],.016,'#b5562c','wood',5);b.tube([[0,.03,.6],[s*-.06,.08,.88]],.012,'#c9ced1','metal',4)}});
  for(let i=0;i<16;i++)b.box(-1.5+i*.2+.07*(i%3),.035,1.35+.12*(i%4),.06,.008,.03,i%2?'#5c8c3b':'#467a3b');
  person(b,-1.95,.02,1.3,.5,{coat:'#c8452e',legs:'#2c3038',hair:'#7b3f22',hands:[[-.26,.9,.06],[.18,1.2,.3]]});b.at(-1.8,1.23,1.58,.5,()=>b.box(0,0,0,.09,.05,.005,'#fff6d8'));});return b}},

{id:'saatlen-igel',title:'Patrol on four paws',caption:'By the Saatlen school, every second-grader has learned it: stop, look, listen, walk. The hedgehogs were top of the class.',hint:'Someone 40 centimetres tall is holding up the traffic on Heideggerweg.',x:1932.10,z:-3910.59,ry:0.76,build(kit,ctx){const b=make(kit);onSlope(b,ctx,this,()=>{
  b.box(0,-.4,1.35,3.6,.425,1.5,'#606469');for(let i=0;i<7;i++)b.box(-1.5+i*.5,.025,1.35,.25,.012,1.4,'#f0c63d');
  hedgehog(b,1.0,.04,1.55,-.4,1.35);b.at(1.0,.04,1.55,-.4,()=>{b.lathe(0,.08,0,[[.175,0],[.19,.12],[.165,.28],[.12,.32]],'#f28a1c','matte',14);b.cyl(0,.2,0,.196,.193,.035,'#f4f1e6','matte',14);limb(b,[[.15,.35,.05],[.25,.42,.12],[.27,.52,.18]],.028,'#b98f68');b.cyl(.27,.15,.18,.013,.013,.72,'#e8e4d8','matte',6);b.at(.27,1.0,.18,0,()=>{b.at(0,0,-.012,0,()=>b.cyl(0,0,0,.17,.17,.024,'#c8281f','paint',20),1,PI/2);b.text('STOP',0,0,.016,{size:.1,color:'#fff',weight:800})})});
  for(let i=0;i<4;i++){const x=.42-i*.5;hedgehog(b,x,.04,1.3+.06*(i%2),PI/2-.2,.85-.07*i);b.at(x,.04,1.3+.06*(i%2),PI/2-.2,()=>{b.box(0,.14,-.15,.17,.17,.08,['#d83a34','#2f7fc2','#e8a82c','#8a4f9a'][i],'paint').box(0,.2,-.193,.1,.05,.006,'#f7f0dc');b.at(0,.28,.0,0,()=>b.face([[-.1,0,.09],[.1,0,.09],[0,-.12,.11]],'#f0d34a'))},.85-.07*i)}
  b.at(-1.55,0,.35,.1,()=>{b.cyl(0,0,0,.03,.03,1.75,'#b9bfc2','metal',8);b.at(0,1.55,.03,0,()=>{b.face([[-.33,-.25,0],[.33,-.25,0],[0,.32,0]],'#c8281f','paint').face([[-.23,-.19,.008],[.23,-.19,.008],[0,.21,.008]],'#f7f5ef','paint');b.at(0,-.15,.02,0,()=>{ell(b,0,.08,0,.11,.075,.008,'#1b1b1b','matte',10);b.at(.1,.05,0,0,()=>b.cone(0,0,0,.035,.08,'#1b1b1b','matte',6),1,0,-PI/2)})})});
  b.at(-.1,.0,.32,0,()=>{shrub(b,.4,-.1,0,1.8,.6,.4,6);});});return b}},

{id:'saatlen-jass',title:'The fox has the Nell',caption:'Thursday is Jass night behind the henhouse. The stakes are eggs, and nobody asks where the fifth player went.',hint:'Quiet clucking over cards on Heideggerweg. One of them is not a hen.',x:1865.01,z:-3832.62,ry:-2.47,build(kit,ctx){const b=make(kit);onSlope(b,ctx,this,()=>{
  lawn(b,3.8,2.1,1);b.at(-1.15,.03,.55,.15,()=>{for(const i of[-1,1])for(const j of[-1,1])b.box(i*.42,0,j*.28,.06,.45,.06,'#6b4c33','wood');b.box(0,.42,0,1.05,.68,.72,'#b5452e','wood');for(let i=0;i<6;i++)b.box(-.44+i*.176,.42,.366,.02,.68,.012,'#93351f','wood');b.gable(0,1.1,0,1.2,.36,.85,'#4a4f54','tile',.08,'#b5452e');b.box(.12,.46,.368,.28,.36,.02,'#1c1512').box(-.27,.72,.37,.24,.2,.02,'#ffd98a','light').box(-.27,.72,.385,.02,.2,.012,'#f4f1e6');b.at(.12,.44,.36,0,()=>{b.box(0,-.02,.35,.24,.025,.75,'#a87a4a','wood');for(let i=0;i<5;i++)b.box(0,.005,.1+i*.13,.22,.015,.025,'#6b4c33','wood')},1,.6);b.text('CHEZ BERTA',0,.98,.38,{size:.09,color:'#f7f0dc'})});
  b.cyl(.6,.0,1.1,.13,.16,.42,'#8a6a48','wood',12).cyl(.6,.42,1.1,.42,.42,.04,'#a87a4a','wood',22).cyl(.6,.46,1.1,.33,.33,.008,'#2f6b45','matte',22);
  for(const[a,c]of[[2.6,'#a5532c'],[-1.45,'#efe8d8'],[.1,'#3a3230']]){const x=.6+Math.sin(a)*.68,z=1.1+Math.cos(a)*.68;b.cyl(x,.03,z,.15,.16,.2,'#8a6a48','wood',10);hen(b,x,.23,z,a+PI,c);b.at(x-Math.sin(a)*.22,.58,z-Math.cos(a)*.22,a,()=>{for(let i=-1;i<2;i++)b.at(i*.035,0,0,0,()=>b.box(0,0,0,.055,.085,.004,'#fdfaf0').box(0,.008,.003,.043,.068,.003,['#c8281f','#2f7a4a','#e0a030'][i+1]),1,0,-i*.25)})}
  b.at(1.28,.03,.95,-1.35,()=>{const f='#d2662a';b.cyl(0,0,-.02,.16,.17,.22,'#8a6a48','wood',10);ell(b,0,.42,0,.13,.24,.13,f,'matte',12);ell(b,0,.42,.07,.085,.19,.075,'#f4ead8','matte',10);ell(b,0,.74,.03,.12,.1,.11,f,'matte',12);b.at(0,.71,.1,0,()=>b.cone(0,0,0,.065,.17,f,'matte',10),1,PI/2);b.sphere(0,.712,.27,.022,'#17120f','paint',7);for(const s of[-1,1]){ell(b,s*.06,.69,.09,.05,.045,.06,'#f4ead8','matte',8);b.at(s*.075,.8,.02,0,()=>b.cone(0,0,0,.045,.13,f,'matte',6).cone(0,.07,0,.022,.062,'#2a1c16','matte',6),1,0,-s*.2);b.sphere(s*.048,.765,.12,.013,'#17120f','paint',6);limb(b,[[s*.1,.52,.03],[s*.17,.42,.14],[s*.08,.47,.28]],.032,f);b.sphere(s*.08,.47,.29,.035,'#2a1c16','matte',7);limb(b,[[s*.08,.26,.05],[s*.1,.24,.2],[s*.1,.05,.22]],.04,'#2a1c16')}b.tube([[0,.25,-.12],[.18,.12,-.3],[.42,.14,-.28]],.065,f,'matte',8,true);ell(b,.46,.15,-.27,.1,.06,.06,'#f4ead8');for(let i=-1;i<2;i++)b.at(i*.05,.5,.33,0,()=>b.box(0,0,0,.065,.1,.004,'#c8281f'),1,0,-i*.25);b.box(.16,.33,-.02,.05,.08,.004,'#fdfaf0')});
  for(const[x,z]of[[.52,1.1],[.6,1.02],[.67,1.13]])b.at(x,.47,z,x*9,()=>b.box(0,0,0,.055,.004,.085,'#fdfaf0').box(0,.004,0,.03,.003,.05,'#c8281f'));for(let i=0;i<4;i++)ell(b,.42+(i%2)*.055,.495,1.24+(i>1?.06:0),.022,.028,.022,'#e8c9a4','matte',7);b.at(.78,.47,1.27,.5,()=>b.box(0,0,0,.13,.006,.18,'#22262a'));});return b}},

{id:'saatlen-waschplan',title:'Tuesday is hers',caption:'The most binding document in any Zurich house is not the lease. It is the laundry timetable.',hint:'Sheets on a line at Herbstweg, and two people not quite talking.',x:1932.22,z:-3781.23,ry:-2.56,build(kit){const b=make(kit);
  for(const s of[-1,1]){b.cyl(s*1.7,-.3,.75,.035,.035,2.4,'#8d9499','metal',8);b.box(s*1.7,2.04,.75,.05,.05,.7,'#8d9499','metal')}for(const z of[.45,1.05])b.tube([[-1.7,2.08,z],[0,2.0,z],[1.7,2.08,z]],.006,'#f4f1e6','matte',4);
  const cloth=(x,w,h,z,c,c2)=>{for(let i=0;i<5;i++){const x0=x-w/2+i*w/5,f=k=>z+.035*Math.sin(k*1.9+x);b.face([[x0,2-h,f(i)+.03],[x0+w/5,2-h,f(i+1)+.03],[x0+w/5,2.02,z+.004],[x0,2.02,z+.004]],i%2&&c2?c2:c).face([[x0+w/5,2-h,f(i+1)+.026],[x0,2-h,f(i)+.026],[x0,2.02,z],[x0+w/5,2.02,z]],i%2&&c2?c2:c)}for(const s of[-1,1])b.box(x+s*w*.42,1.98,z+.005,.018,.08,.03,'#c9973f','wood')};
  cloth(-.95,1.1,1.25,.45,'#f4f1ea');cloth(.45,1.3,1.1,.45,'#7fa8c9','#f4f1ea');cloth(-1.25,.4,.45,1.05,'#e8a82c');
  // a set of long johns and lonely socks
  b.at(-.62,2.0,1.05,0,()=>{b.box(0,-.2,0,.36,.2,.03,'#c8452e');for(const s of[-1,1])b.box(s*.1,-.78,0,.14,.6,.028,'#c8452e');b.box(0,-.02,.0,.38,.035,.036,'#f4f1e6')});for(let i=0;i<4;i++)b.at(-.15+i*.2,1.78,1.05,0,()=>b.box(0,0,0,.08,.22,.02,['#2f7a4a','#8a4f9a','#f0c63d','#2f7fc2'][i]).box(.035,-.06,0,.15,.07,.02,['#2f7a4a','#8a4f9a','#f0c63d','#2f7fc2'][i]));
  person(b,.55,0,1.5,.95,{coat:'#8a5f9a',legs:'#3a3f4c',hair:'#d8d4cb',apron:'#f0e6d8',hands:[[-.3,1.1,.05],[.12,1.25,.42]]});person(b,1.75,0,1.6,-1.15,{coat:'#4f7f8c',legs:'#5b5144',hair:'#3a2a1c',beard:'#3a2a1c',hands:[[-.2,.92,.3],[.2,.92,.3]],nod:.25});
  b.at(1.46,.78,1.73,-1.15,()=>{b.lathe(0,0,0,[[.17,0],[.25,.24],[.26,.24]],'#f0e6d0','paint',14);for(let i=0;i<6;i++)b.sphere(Math.cos(i*2)*.12,.25,Math.sin(i*2)*.1,.09,['#d83a34','#f4f1e6','#2f7fc2'][i%3],'matte',7)});
  b.at(-1.72,0,1.15,.1,()=>{b.box(0,1.05,.04,.62,.78,.03,'#f7f5ef','paint').text('WASCHPLAN',0,1.73,.06,{size:.085,color:'#c8281f',weight:800});['Mo  Huber','Di  Frau Keller','Mi  Frau Keller','Do  Frau Keller','Fr  (frei?) NEIN'].forEach((t,i)=>b.text(t,0,1.58-i*.105,.06,{size:.055,color:'#23314a'}))});
  b.at(-.55,0,1.45,.3,()=>{b.lathe(0,0,0,[[.2,0],[.27,.22],[.28,.22]],'#c9a06a','wood',14);cat(b,0,.1,0,.1,'#e9e3d6',{lie:1,white:'#fff'})});return b}},

{id:'saatlen-fondue',title:'Dropped bread, first floor',caption:'Whoever loses the bread in the fondue does the washing-up. On Wallisellenstrasse the pigeon keeps the score.',hint:'Look up: a balcony on Wallisellenstrasse smells of Kirsch.',x:1925.20,z:-4215.33,ry:-3.11,build(kit){const b=make(kit);
  b.at(0,2.75,0,0,()=>{b.box(0,-.16,.62,2.7,.16,1.3,'#cfcabd','stone');for(let i=0;i<19;i++){b.box(-1.31+i*.1455,0,1.23,.02,.86,.02,'#3d5a4c','metal')}for(const s of[-1,1])for(let i=0;i<8;i++)b.box(s*1.31,0,.1+i*.15,.02,.86,.02,'#3d5a4c','metal');b.box(0,.86,1.23,2.68,.04,.05,'#3d5a4c','metal');for(const s of[-1,1])b.box(s*1.31,.86,.62,.05,.04,1.24,'#3d5a4c','metal');
   for(const s of[-1,1])b.tube([[s*1.1,-.16,1.1],[s*1.1,-.75,.03]],.04,'#3d5a4c','metal',6);
   table(b,0,.62,.75,.6,.72+.02);b.lathe(0,.75,.62,[[.05,0],[.09,.02],[.03,.03]],'#22262a','metal',12).sphere(0,.79,.62,.03,'#ffb347','light',7);for(const a of[0,2.1,4.2])b.cyl(Math.cos(a)*.11,.75,.62+Math.sin(a)*.11,.008,.008,.12,'#22262a','metal',5);b.lathe(0,.86,.62,[[.12,0],[.17,.05],[.18,.13],[.165,.13],[.15,.1],[0,.1]],'#c8452e','paint',18).cyl(0,.955,.62,.155,.155,.014,'#f3d77a','paint',18);b.tube([[.17,.95,.62],[.33,.98,.62]],.018,'#c8452e','paint',6);
   person(b,-.8,0,.6,PI/2,{sit:1,coat:'#c8452e',legs:'#2c3038',hair:'#d9b36a',hat:'wool',hatCol:'#2f7fc2',scarf:'#f4f1e6',hands:[[-.12,1.02,.52],[.2,.85,.3]]});person(b,.8,0,.6,-PI/2,{sit:1,coat:'#3f6b8a',legs:'#4a4034',hair:'#3a2a1c',beard:'#3a2a1c',scarf:'#e8a82c',hands:[[-.2,1.2,.36],[.2,1.2,.36]],nod:.2});for(const s of[-1,1])b.box(s*.86,0,.6,.4,.42,.4,'#8a5a34','wood');
   b.tube([[-.28,1.02,.48],[-.06,.98,.6]],.006,'#c9ced1','metal',4);b.tube([[-.28,1.02,.48],[-.42,1.05,.42]],.012,'#2a211c','wood',5);glass(b,.24,.75,.42);glass(b,-.25,.75,.82);for(let i=0;i<7;i++)b.box(.14+(i%3)*.05,.75+(i>4?.035:0),.8+(i%2)*.05,.04,.035,.04,'#d9a95f');pigeon(b,.5,.9,1.23,.4);
   for(let k=0;k<2;k++){b.box(-.65+k*1.3,.55,1.36,.9,.17,.2,'#7a4a2c','wood');for(let i=0;i<9;i++){b.sphere(-1.02+k*1.3+i*.092,.75+.03*(i%2),1.37+.03*(i%3),.055,i%3?'#d8323a':'#4a7d42','matte',6)}}});
  // the lost bread and what became of it
  b.box(.35,.004,1.55,.045,.04,.045,'#d9a95f');b.tube([[.35,.03,1.5],[.36,1.2,1.42],[.35,2.6,1.41]],.006,'#f3d77a','paint',4);cat(b,.0,0,1.75,1.2,'#c98241');pigeon(b,.75,0,1.7,-1.4);return b}},

{id:'saatlen-goalie',title:'Nothing gets past Nonna',caption:'Final score in the inner courtyard league, Luegislandstrasse: grandchildren 0, Nonna 14.',hint:'A chalk goal and a flying cardigan on Luegislandstrasse.',x:2315.67,z:-3898.22,ry:-2.14,build(kit){const b=make(kit);
  b.box(-1.5,0,.05,.09,2.0,.03,'#f7f5ef').box(1.5,0,.05,.09,2.0,.03,'#f7f5ef').box(0,1.95,.05,3.09,.09,.032,'#f7f5ef');for(let i=1;i<10;i++)b.box(-1.5+i*.3,0,.04,.012,1.95,.012,'#d8d6cd');for(let i=1;i<7;i++)b.box(0,i*.28,.04,3,.012,.013,'#d8d6cd');
  b.at(-.55,1.0,.75,0,()=>{b.at(0,0,0,0,()=>person(b,0,-.95,0,0,{coat:'#b5527a',legs:'#d8b89a',hair:'#e8e5de',shoe:'#7a5a8a',apron:'#f0e6d8',hands:[[-.16,1.98,.12],[.2,1.95,.14]]}),1,0,-1.02)});
  b.at(.65,1.72,.92,.4,()=>{b.sphere(0,0,0,.125,'#f7f5ef','matte',14);for(let i=0;i<10;i++){const y=1-2*(i+.5)/10,r=Math.sqrt(1-y*y),a=i*2.4;ell(b,Math.cos(a)*r*.098,y*.098,Math.sin(a)*r*.098,.036,.036,.036,'#1f2226','matte',6)}});
  b.at(1.85,0,1.7,-2.3,()=>person(b,0,0,0,0,{coat:'#d83a34',legs:'#f4f1e6',hair:'#2a1d14',hands:[[-.13,1.62,.05],[.13,1.62,.05]]}),.7);b.at(1.05,0,2.0,PI-.2,()=>person(b,0,0,0,0,{coat:'#2f7fc2',legs:'#23314a',hair:'#d9b36a',hands:[[-.4,1.1,.1],[.4,1.1,.1]]}),.62);
  b.at(-1.95,0,.45,.4,()=>{b.box(0,.42,0,.45,.04,.42,'#a87a4a','wood');for(const i of[-1,1])for(const j of[-1,1])b.box(i*.19,0,j*.17,.04,.42,.04,'#a87a4a','wood');b.box(0,.46,-.19,.45,.5,.03,'#a87a4a','wood');b.sphere(-.05,.55,.03,.09,'#6fa38a','matte',10);b.tube([[-.16,.5,.1],[.12,.68,-.02]],.007,'#d9b27a','wood',4);b.box(.1,.46,.08,.16,.13,.02,'#6fa38a')});
  b.at(-1.95,1.35,.06,0,()=>b.box(0,0,0,.66,.5,.03,'#2b3630').text('NONNA 14',0,.34,.025,{size:.085,color:'#f7f5ef'}).text('ENKEL 0',0,.16,.025,{size:.1,color:'#f0d34a'}));return b}},
];
// shop signs: [x, z (a metre before the wall), name, trade, board, letters, awning]
const S=[
[1796.1,-4214.1,'Beck Früehuuf','Bäckerei','#e8c98a','#4a2c17','#e8c98a'],
[1786.1,-4213.7,'Salon Dauerwelle','Coiffeur','#d9d2e4','#4a2f5c'],
[1764.5,-4212.4,'Velo Chettebluescht','Velowerkstatt','#c8452e','#fff3dc'],
[1754.5,-4212.0,'Quartierlade Saatguet','Lebensmittel','#3f6b3a','#f6efd8','#dfe8cf'],
[1828.0,-4215.1,'Pizzeria Mezza Porzione','Ristorante','#2f6b45','#f7f0dc','#b8392c'],
[1818.0,-4214.7,'Blueme Geranie-Gritli','Blumen','#c25a78','#fff5ee','#f3d3da'],
[1942.3,-4216.9,'Ćevapi Kod Mire','Grill','#8c2f2a','#ffe9bf'],
[1908.0,-4215.6,'Apotheke Zum Salbeiblatt','Apotheke','#2e7d5b','#ffffff'],
[1852.2,-4305.2,'Zentrum-Kafi Gipfeli','Café','#7c4a2a','#f7e8cc','#ecd9b8'],
[1838.2,-4304.6,'Waschsalon Einzelsocke','Waschsalon','#3a7ea6','#ffffff'],
[1854.8,-4322.1,'Änderungsatelier Nadelöhr','Schneiderei','#5b3a63','#f3e4c6'],
[1807.4,-4240.5,'Brocki Zweitfrüehlig','Brockenhaus','#7a5233','#f7f0dc'],
[1821.3,-4241.1,'Papeterie Eselsöhrli','Papeterie','#f0c63d','#23314a'],
[1835.3,-4241.7,'Mercearia Saudade','Alimentação','#1f5a8a','#ffe9a8','#dce8f0'],
[1899.3,-4243.1,'Fahrschule Zweiter Gang','Fahrschule','#d83a34','#ffffff'],
[1913.3,-4243.7,'Gärtnerei Schnäggetod','Gartenbedarf','#4a6b2f','#f5ecc8'],
[1957.3,-4245.1,'Metzgerei Wurstzipfel','Metzgerei','#a92b32','#fff3e4','#f0e6d8'],
[1886.0,-4277.3,'Eritrea Injera-Huus','Restaurant','#c98a22','#2c1a10'],
[1886.5,-4263.0,'Kiosk Am Egge','Kiosk','#f2b632','#1f2a3a'],
[1995.5,-4158.9,'Schuhmacher Sohlenheil','Schuhmacher','#4a3020','#e9c98f'],
[2018.2,-4161.3,'Thai Take-away Zitronengras','Imbiss','#6f8f2c','#fffbe0'],
[2295.5,-3874.3,'Optik Brillenbär','Optiker','#22343c','#cfe6ee'],
[2264.2,-3831.7,'Bosphorus Bakkal','Lebensmittel','#1f7a78','#ffffff','#d7ecea'],
[2238.0,-3796.6,'Tierarzt Dr. Pfötli','Tierarztpraxis','#5c86a8','#ffffff'],
[2223.8,-3809.6,'Beiz Zum Gartenzwerg','Restaurant','#35552f','#f4d64a'],
[2230.0,-3817.4,'Handy-Doktor Akku','Reparaturen','#22262e','#7fe0c2'],
[2211.8,-3794.6,'Schlosserei Schlüsselbart','Schlüsselservice','#59626b','#f2f2ea'],
[2217.7,-3802.0,'Yogaraum Hund abwärts','Yoga','#c7b7d6','#3a2a4c'],
[1888.4,-3685.6,'Getränke Durstlöscher','Getränkehandel','#2b5f9a','#fff2c4'],
[1881.0,-3696.7,'Comestibles Dolce Vita','Delikatessen','#f0e6d0','#7a2230'],
[1873.6,-3707.7,'Tamil Stores Curryblatt','Lebensmittel','#b5491f','#ffe9b0'],
[1894.8,-3714.7,'Musikschule Falscher Ton','Musikschule','#33305c','#f0e3ff']];
const shops=S.map(([x,z,name,kind,color,text,awning],i)=>({x,z,name,kind,color,text,...(awning&&{awning}),...(i%4===0&&{blade:true})}));
export default{id:'q-saatlen',name:'Saatlen',x:2163,z:-4021,finds,shops,lines:[
'Grüezi! Mir säged da na allne Grüezi. Au de Velo.',
'S Rüebli isch us em eigene Garte. De Schnägg leider au.',
'Wer hät am Ziischtig i minere Wöschchuchi gwäsche?',
'Früener hämmer d Autobahn ghört, hüt ghöred mir d Nachbere.',
'Bisch du d Veloprüefig am mache? Dänn Arm use!',
'I de Genosseschaft ghört de Rase allne. Mäje tuet en de Kari.',
'Achtung, Igel von rechts!',
'Die Hecke ist genau einen Meter zwanzig. Ich habe nachgemessen.',
'Zwanzig Minuten bis an den See, und trotzdem fährt nie jemand hin.',
'Der Kompost ist kein Abfall, der Kompost ist eine Haltung.',
'I came for the airport hotel and stayed for the front gardens.',
'Is every hedge here this straight, or only on Sundays?']};
