// Fluntern: farm village, villa hill, university and zoo. Twelve small scenes, the signs round Vorderberg and what people say there.
// Every scene stands on its own doorstep with its back to a wall (z=0) and looks to the street (+z).
import{PI,ell,make,person,cat,glass,table,crate,bay,plaque}from'./q-fluntern-figures.js';
/** a level doorstep, so that nothing floats on the slope */
const stage=(b,w,d,fn,col='#a39f95')=>{b.box(0,-.9,d/2,w,.96,d,col,'stone');b.at(0,.06,0,0,fn)};
const note=(b,x,y,z,w,h,lines,o={})=>{b.box(x,y,z,w,h,.03,o.bg||'#f3ecd8','matte');lines.forEach((l,i)=>b.text(l,x,y+h-(i+.6)*h/(lines.length+.2),z+.022,{size:Math.min(o.size||.085,(w-.05)/(l.length*.6)),color:o.color||'#2a2622',weight:600,font:o.font}))};
/** raise a scene to the highest ground under its doorstep, where the slope falls towards the house */
const lift=(b,f,ctx,w,d)=>{const g=ctx.world.ground.bind(ctx.world),s=Math.sin(f.ry),c=Math.cos(f.ry),y=g(f.x,f.z);let m=y;for(const u of[-w/2,0,w/2])for(const v of[d*.5,d])m=Math.max(m,g(f.x+s*v+c*u,f.z+c*v-s*u));const o=b.build();o.position.y=m-y;return o};
const spokes=(b,x,y,z,r,col='#23262a')=>{b.torus(x,y,z,r,.022,col,'matte',22);for(let i=0;i<5;i++)b.at(x,y,z,0,()=>b.box(0,-r,0,.008,2*r,.008,'#b9bec2','metal'),1,0,i*PI/5);b.sphere(x,y,z,.03,'#8d9398','metal',7)};
function fox(b,x,y,z,ry){const c='#c2622a',w='#f4ecdd',k='#2b211d';b.at(x,y,z,ry,()=>{ell(b,0,.17,-.06,.11,.17,.15,c);ell(b,0,.3,.03,.085,.17,.09,c);ell(b,0,.29,.08,.05,.13,.055,w,'matte',8);
  for(const s of[-1,1]){b.cyl(s*.045,0,.1,.022,.024,.24,k,'matte',7);ell(b,s*.045,.02,.125,.026,.02,.04,k,'matte',6)}
  b.tube([[0,.06,-.18],[.2,.05,-.2],[.27,.06,0],[.2,.06,.14]],.055,c,'matte',8,true);ell(b,.18,.06,.17,.055,.05,.07,w,'matte',8);
  ell(b,0,.52,.05,.095,.08,.085,c);b.at(0,.5,.11,0,()=>b.cone(0,0,0,.055,.15,c,'matte',9),1,PI/2);ell(b,0,.475,.13,.035,.02,.07,w,'matte',7);b.sphere(0,.502,.255,.016,k,'matte',7);
  for(const s of[-1,1]){b.at(s*.06,.57,.03,0,()=>{b.cone(0,0,0,.038,.11,c,'matte',6);b.cone(0,.075,0,.014,.04,k,'matte',6)},1,0,-s*.18);b.sphere(s*.04,.535,.122,.012,k,'paint',6);ell(b,s*.06,.49,.1,.035,.028,.035,w,'matte',7)}})}
function penguin(b,x,y,z,ry,s=1,scarf){const k='#20242b',w='#f3f1ea';b.at(x,y,z,ry,()=>{ell(b,0,.36,0,.17,.33,.15,k,'matte',12);ell(b,0,.34,.045,.13,.28,.12,w,'matte',12);ell(b,0,.76,.01,.095,.1,.1,k);
  for(const i of[-1,1]){ell(b,i*.07,.745,.005,.04,.055,.05,'#e9a53a','matte',8);b.at(i*.17,.55,0,0,()=>ell(b,0,-.14,0,.026,.17,.06,k,'matte',8),1,0,i*.28);ell(b,i*.07,.02,.09,.05,.022,.09,'#3b3a3e','matte',7);b.sphere(i*.045,.785,.085,.012,'#efe9da','paint',6)}
  ell(b,0,.58,.06,.08,.05,.09,'#efc263','matte',8);b.at(0,.755,.09,0,()=>b.cone(0,0,0,.022,.13,'#33302f','matte',6),1,PI/2+.15);if(scarf){b.at(0,.65,.01,0,()=>b.torus(0,0,0,.09,.035,scarf,'matte',14),1,PI/2);b.box(.06,.42,.155,.07,.24,.02,scarf)}},s)}
function dog(b,x,y,z,ry,c='#8a5a35'){b.at(x,y,z,ry,()=>{ell(b,0,.19,-.08,.13,.18,.17,c);ell(b,0,.33,.03,.1,.19,.1,c);ell(b,0,.31,.085,.06,.13,.055,'#eadfc9','matte',8);for(const s of[-1,1]){b.cyl(s*.06,0,.11,.028,.032,.26,c,'matte',7);ell(b,s*.06,.025,.14,.036,.026,.05,'#eadfc9','matte',7);ell(b,s*.12,.06,.02,.05,.05,.12,c,'matte',7)}
  ell(b,0,.56,.05,.105,.1,.1,c);ell(b,0,.525,.14,.055,.045,.075,'#eadfc9','matte',8);b.sphere(0,.55,.212,.022,'#231c19','matte',7);for(const s of[-1,1]){ell(b,s*.105,.53,.03,.03,.09,.05,'#5d3a22','matte',8);b.sphere(s*.042,.585,.138,.014,'#1b1512','paint',6)}
  b.tube([[0,.08,-.24],[.05,.16,-.32],[.06,.3,-.33]],.028,c,'matte',7,true);b.at(0,.44,.05,0,()=>b.torus(0,0,0,.09,.018,'#b3312b','matte',14),1,PI/2)})}
function snail(b,x,y,z,ry,s=1){b.at(x,y,z,ry,()=>{ell(b,0,.05,.03,.055,.05,.25,'#c9b48c');ell(b,0,.13,.22,.045,.1,.05,'#c9b48c','matte',8);for(let i=0;i<5;i++)b.at(0,.2,-.04,PI/2,()=>b.torus(0,0,0,.145-i*.03,.03+i*.004,i%2?'#d9a45c':'#8e5a31','matte',16));ell(b,0,.2,-.04,.065,.15,.15,'#a8703d');for(const i of[-1,1]){b.tube([[i*.02,.2,.24],[i*.045,.32,.29]],.009,'#c9b48c','matte',5);b.sphere(i*.045,.33,.295,.016,'#2a2320','matte',6)}},s)}
const brolly=(b,x,y,z,r,col,col2)=>{for(let i=0;i<8;i++){const a=i*PI/4,c=a+PI/4,p=[Math.sin(a)*r,0,Math.cos(a)*r],q=[Math.sin(c)*r,0,Math.cos(c)*r],m=k=>[k[0]*.6,r*.3,k[2]*.6],C=i%2?col2:col;b.at(x,y,z,0,()=>{b.face([p,q,m(q),m(p)],C).face([q,p,m(p),m(q)],C).face([m(p),m(q),[0,r*.42,0]],C).face([m(q),m(p),[0,r*.42,0]],C)})}b.cyl(x,y-.8,z,.01,.01,.8+r*.45,'#4a3a2c','wood',6)};
const book=(b,x,y,z,ry,col,o)=>b.at(x,y,z,ry,()=>{if(o){for(const s of[-1,1])b.at(0,.012,0,0,()=>{b.box(s*.085,-.012,0,.17,.01,.23,col);b.box(s*.08,0,0,.155,.022,.21,'#f5efdc')},1,0,s*.14)}else{b.box(0,0,0,.17,.045,.24,col);b.box(.006,.008,.003,.17,.03,.23,'#f1e8d0')}});
const bench=(b,w=1.6)=>{for(let i=0;i<3;i++)b.box(0,.42,.32+i*.13,w,.04,.11,'#8a5f38','wood').box(0,.58+i*.13,.22-i*.02,w,.11,.035,'#8a5f38','wood');for(const s of[-1,1]){b.box(s*(w/2-.15),0,.44,.05,.42,.38,'#39433f','metal').box(s*(w/2-.15),.4,.19,.05,.56,.04,'#39433f','metal')}};
const pole=(b,x,z,h,col='#6b7277')=>b.cyl(x,-.6,z,.028,.028,h+.6,col,'metal',8);

const finds=[
{id:'fluntern-joyce',title:'Finnegan is awake',caption:'James Joyce lies in Fluntern cemetery, near the zoo. His widow Nora liked to think of him listening to the lions roar.',hint:'High on Zürichbergstrasse, where on a quiet evening you hear a lion.',x:2078.9,z:-782.6,ry:-2.88,build(kit){const b=make(kit);stage(b,2.7,1.5,()=>{bench(b);
  book(b,-.32,.47,.44,.25,'#1f6f86',1);b.at(.02,.5,.52,.3,()=>{for(const s of[-1,1])b.torus(s*.045,.02,0,.034,.006,'#2a2422','metal',14);b.box(0,.022,0,.03,.006,.006,'#2a2422','metal');for(const s of[-1,1])b.box(s*.08,.02,-.06,.005,.006,.12,'#2a2422','metal')});
  b.cyl(.3,.46,.44,.17,.17,.014,'#4a453f','matte',18).cyl(.3,.47,.44,.105,.09,.11,'#4a453f','matte',16).cyl(.3,.472,.44,.108,.107,.03,'#1e1b19','matte',16);b.tube([[.62,.02,.72],[.6,.86,.42],[.6,.94,.42],[.66,.95,.44],[.7,.88,.45]],.014,'#5b3a20','wood',7);
  // the ear trumpet, turned to the lions
  pole(b,-1.05,.5,1.05);b.at(-1.05,1.08,.5,2.6,()=>{b.at(0,0,0,0,()=>b.lathe(0,-.1,0,[[.02,0],[.03,.2],[.06,.36],[.17,.52],[.2,.55]],'#c79a3c','gold',16),1,PI/2-.25)});
  // a cat who thinks it is one of them
  b.at(1.05,0,.75,-.4,()=>{b.cyl(0,0,0,.2,.2,.3,'#8f8a80','stone',12);for(let i=0;i<11;i++){const a=i/11*2*PI;ell(b,Math.sin(a)*.085,.67+Math.cos(a)*.08,.035,.038,.045,.03,'#8a4a22','matte',6)}cat(b,0,.3,0,0,'#d39a4e')});
  note(b,-.32,.99,.17,.62,.22,['Bitte leise.','Er hört Löwen.'],{size:.075,bg:'#e9e2cd'})});return b}},
{id:'fluntern-abstimmung',title:'Two thirds said yes',caption:'In 1893 the village of Fluntern joined the city of Zurich, after a two-thirds majority had voted for it. The third third is still thinking.',hint:'Vorderberg: the ballot box has never been put away.',x:1637.1,z:-400.4,ry:1.01,build(kit){const b=make(kit);stage(b,2.8,1.4,()=>{table(b,.15,.72,1.5,.55,.78);
  b.box(.05,.78,.72,.42,.36,.34,'#7a2f28','wood').box(.05,1.14,.72,.46,.03,.38,'#5c211c','wood').box(.05,1.171,.72,.2,.006,.03,'#120d0b').text('1893',.05,.96,.895,{size:.14,color:'#f0dfb0',weight:700});b.at(.05,1.17,.72,0,()=>b.box(0,0,0,.14,.15,.006,'#f7f1e0'),1,0,.12);
  for(const[x,n,c,t]of[[.48,14,'#dcd0a6','JA'],[.75,7,'#6b3b2b','NEIN']]){b.cyl(x,.78,.72,.09,.09,.3,'#dfe8e6','glass',14);for(let i=0;i<n;i++)ell(b,x+Math.sin(i*2.4)*.045,.805+Math.floor(i/4)*.05,.72+Math.cos(i*2.4)*.045,.03,.024,.038,c,'matte',6);b.box(x,.85,.815,.13,.07,.006,'#f5efdc').text(t,x,.885,.822,{size:.05,color:'#222',weight:700})}
  person(b,-.85,0,.6,.35,{coat:'#4d5b6e',legs:'#53402e',hat:'felt',hatCol:'#6a5535',beard:'#cfc8bb',hair:'#cfc8bb',nod:.16,hands:[[-.16,1.33,.22],[.24,.98,.2]]});b.box(-.95,1.18,.92,.1,.13,.006,'#f7f1e0');
  b.at(-.35,0,1.05,.8,()=>{ell(b,0,.2,0,.12,.12,.17,'#f1eadb');ell(b,0,.36,.12,.055,.1,.055,'#f1eadb');b.box(0,.45,.12,.018,.06,.09,'#c23a2b');b.at(0,.39,.17,0,()=>b.cone(0,0,0,.02,.06,'#e0a030','matte',5),1,PI/2);for(const s of[-1,1]){b.cyl(s*.05,0,.02,.01,.01,.12,'#e0a030','matte',5);b.sphere(s*.04,.39,.155,.009,'#1c1614','paint',5)}for(let i=-1;i<2;i++)b.at(0,.24,-.13,0,()=>ell(b,i*.035,.09,-.03,.025,.13,.04,'#e4dbc6','matte',7),1,-.5)})});return b}},
{id:'fluntern-bergbahn',title:'All change for 1895',caption:'The Zentrale Zürichbergbahn, an electric tramway, climbed this hill from 1895. The city took it over in 1905; this crew was not informed.',hint:'Lower Zürichbergstrasse: a very small tram on a very steep wall.',x:1529.6,z:-191.9,ry:-2.74,build(kit){const b=make(kit);stage(b,3.3,1.25,()=>{
  b.prism&&b.slab([[-1.5,0],[1.5,0],[1.5,.72],[-1.5,.22]],.95,.7,'#7d8a55','matte');b.at(0,.49,.62,0,()=>{for(const s of[-1,1])b.box(0,0,s*.13,3,.025,.02,'#8c9196','metal');for(let i=-9;i<10;i++)b.box(i*.155,-.012,0,.05,.02,.36,'#5c4630','wood');
   b.at(.1,.03,0,0,()=>{for(const s of[-1,1])for(const t of[-1,1])b.torus(s*.26,.06,t*.13,.05,.018,'#33373a','metal',12);b.box(0,.1,0,1.1,.06,.36,'#2d3236','metal').box(0,.16,0,.72,.2,.36,'#2a5b9c','paint').box(0,.36,0,.72,.03,.37,'#f2efe4','paint');for(const x of[-.35,-.12,.12,.35])for(const t of[-1,1])b.box(x,.39,t*.165,.03,.27,.02,'#f2efe4','paint');b.box(0,.4,0,.66,.24,.26,'#ffdf9a','pane');b.box(0,.66,0,1.14,.045,.42,'#f2efe4','paint').box(0,.705,0,.7,.05,.24,'#d8d3c4','paint');
    for(const s of[-1,1]){b.box(s*.54,.16,0,.02,.2,.34,'#2a5b9c','paint').cyl(s*.53,.36,.15,.008,.008,.3,'#c9a24a','gold',5).cyl(s*.53,.36,-.15,.008,.008,.3,'#c9a24a','gold',5);b.sphere(s*.56,.27,0,.03,'#ffe9a8','light',8)}b.text('Z.Z.B.',0,.26,.185,{size:.1,color:'#f3dc9a',weight:700});b.tube([[0,.75,0],[-.24,1.05,0]],.01,'#33373a','metal',5);
    b.at(.45,.16,0,PI/2,()=>person(b,0,0,0,0,{coat:'#27364f',legs:'#27364f',hat:'felt',hatCol:'#27364f',beard:'#8a8178',hands:[[-.2,1.1,.25],[.2,1.1,.25]]}),.29)})},1,0,.165);
  for(const s of[-1.3,1.3])b.cyl(s,.2,.36,.014,.014,1.45+s*.17,'#5e6a5e','metal',6);b.tube([[-1.3,1.38,.6],[1.3,1.82,.6]],.006,'#33373a','metal',4);for(const s of[-1.3,1.3])b.box(s,1.6+s*.17,.48,.014,.014,.26,'#5e6a5e','metal');
  note(b,-1.12,.75,.8,.6,.34,['Zürichberg','bitte schieben'],{size:.085,bg:'#23407a',color:'#fff'});b.cyl(-1.12,.2,.78,.012,.012,.56,'#6b7277','metal',6);cat(b,1.35,.66,.75,-.5,'#5a5a60')});return b}},
{id:'fluntern-wetterfrosch',title:'The institute disagrees with the frog',caption:'From 1949 the Swiss Meteorological Institute kept its instruments here on the Zürichberg. The frog had applied, too.',hint:'Krähbühlstrasse: one of them carries an umbrella.',x:2017.0,z:-638.7,ry:2.94,build(kit){const b=make(kit);stage(b,3,1.6,()=>{
  // louvred screen on its stand
  b.at(-.8,0,.65,0,()=>{for(const i of[-1,1])for(const j of[-1,1])b.box(i*.27,0,j*.2,.05,.95,.05,'#e9e6dc','wood');b.box(0,.95,0,.7,.05,.52,'#f4f2ea','wood').box(0,1,-.1,.6,.5,.3,'#dedace','wood');for(let i=0;i<8;i++)b.at(0,1.02+i*.063,.22,0,()=>b.box(0,0,0,.6,.055,.012,'#f7f5ee','wood'),1,-.5);for(const s of[-1,1])b.box(s*.32,1,0,.04,.53,.48,'#f7f5ee','wood');b.box(0,1.53,0,.8,.05,.62,'#f4f2ea','wood');b.tube([[.15,1.58,0],[.15,1.95,0]],.012,'#6b7277','metal',5);for(let i=0;i<3;i++){const a=i*2.1;b.tube([[.15,1.93,0],[.15+Math.cos(a)*.16,1.93,Math.sin(a)*.16]],.007,'#6b7277','metal',4);b.sphere(.15+Math.cos(a)*.17,1.93,Math.sin(a)*.17,.035,'#b3312b','paint',8)}});
  // the frog in his jar
  b.cyl(.1,0,.75,.2,.17,.62,'#8c6a45','wood',14);b.cyl(.1,.62,.75,.17,.17,.5,'#d4e6e2','glass',18).cyl(.1,.62,.75,.165,.165,.09,'#5f9db0','paint',18);for(const s of[-1,1])b.tube([[.1+s*.04,.66,.78],[.1+s*.04,1.2,.7]],.008,'#b98d4e','wood',5);for(let i=0;i<6;i++)b.box(.1,.72+i*.08,.77-i*.012,.09,.01,.014,'#b98d4e','wood');
  b.at(.1,1.17,.72,0,()=>{const g='#5fa03a';ell(b,0,.07,0,.075,.065,.08,g);ell(b,0,.14,.04,.07,.045,.055,g);ell(b,0,.055,.05,.05,.045,.045,'#d9dc9a','matte',8);for(const s of[-1,1]){b.sphere(s*.042,.185,.045,.026,g,'matte',8);b.sphere(s*.044,.19,.064,.014,'#17150f','paint',6);b.tube([[s*.06,.05,.02],[s*.12,.09,.03],[s*.1,.0,.07]],.018,g,'matte',6)}b.tube([[-.045,.125,.085],[0,.115,.1],[.045,.125,.085]],.005,'#2e4a1c','matte',5)});
  person(b,.95,0,.6,-.35,{coat:'#c9b27c',legs:'#444a55',hair:'#7a746c',nod:-.22,hands:[[-.42,1.24,.32],[.2,1.22,.2]]});b.at(.95,0,.6,-.35,()=>brolly(b,.2,2.02,.2,.55,'#c23a3a','#f3ecdc'));
  note(b,.1,.2,.955,.34,.22,['Frosch: Sonne','Amt: Regen'],{size:.045})});return b}},
{id:'fluntern-schroedinger',title:'Please do not open the box',caption:'Erwin Schrödinger was professor at the University of Zurich when he published his wave equation in 1926. His famous cat came later, and has opinions.',hint:'Gloriastrasse, by the physicists: listen for a cardboard purr.',x:1228.4,z:-434.4,ry:2.34,build(kit,ctx){const b=make(kit);stage(b,2.3,1.4,()=>{const c='#b58a58',w=.8,h=.5,d=.6;
  b.at(-.2,0,.7,.15,()=>{b.box(0,0,-d/2,w,h,.02,c).box(0,0,d/2,w,h,.02,c);for(const s of[-1,1])b.box(s*w/2,0,0,.02,h,d,c);b.box(0,.02,0,w-.04,.02,d-.04,'#7d5c38');b.at(0,h,d/2,0,()=>b.box(0,-.17,.0,w,.17,.015,'#c89c68'),1,-.5);b.at(0,h,-d/2,0,()=>b.box(0,0,0,w,.27,.015,'#c89c68'),1,-.3);for(const s of[-1,1])b.at(s*w/2,h,0,0,()=>b.box(0,-.2,0,.015,.2,d,'#c89c68'),1,0,s*.8);
   b.box(0,.09,d/2+.013,.075,.4,.004,'#e6d6ae');b.text('iħ ∂ψ/∂t = Ĥψ',0,.15,d/2+.02,{size:.1,color:'#2b211a',weight:700});cat(b,-.02,.14,.04,.05,'#4d4a4f',{white:'#f4f0e8'});b.box(0,.14,.0,.5,.02,.4,'#8aa0b5')});
  b.at(.72,0,.62,-.3,()=>{for(const s of[-1,1])b.box(s*.24,0,0,.035,1.25,.04,'#80582f','wood');b.box(0,.62,.03,.62,.56,.03,'#80582f','wood').box(0,.655,.05,.55,.49,.01,'#27463a');b.text('lebendig  IIII',0,1.03,.06,{size:.062,color:'#f0eee4'});b.text('tot',-.1,.9,.06,{size:.07,color:'#f0eee4'});b.text('beleidigt  IIII IIII',0,.76,.06,{size:.05,color:'#f3d98a'})});
  b.lathe(-.85,0,.95,[[.1,0],[.12,.02],[.1,.07],[.085,.07],[.08,.03]],'#c14f3a','paint',14).cyl(-.85,.03,.95,.08,.08,.02,'#f4f1e8','paint',12)});return lift(b,this,ctx,2.3,1.4)}},
{id:'fluntern-name',title:'Third time lucky',caption:'Fluntern was written “Fluentrin” around 1150, and an even older “Flobotisreine” may mean the same place. The sign painter charges by the letter.',hint:'Hochstrasse: a man on a ladder with an ancient spelling mistake.',x:1389.1,z:-614.4,ry:-.31,build(kit){const b=make(kit);stage(b,3.4,1.4,()=>{b.box(-.35,1.12,.05,1.9,1.35,.06,'#efe6cd','wood');for(const s of[-1,1]){b.box(-.35,1.79+s*.7,.075,2,.06,.09,'#5b4630','wood');b.box(-.35+s*.97,1.12,.075,.06,1.4,.09,'#5b4630','wood')}
  b.text('Flobotisreine ?',-.35,2.2,.09,{size:.19,color:'#8d7f66'}).text('Fluentrin',-.35,1.84,.09,{size:.21,color:'#6d5d45'}).text('Fluntern',-.35,1.4,.09,{size:.31,color:'#9b2f26',weight:700});b.at(-.35,2.19,.1,0,()=>b.box(0,0,0,1.45,.022,.008,'#9b2f26'),1,0,.05);b.at(-.35,1.83,.1,0,()=>b.box(0,0,0,.98,.022,.008,'#9b2f26'),1,0,-.05);
  b.at(1.2,0,.5,0,()=>{for(const s of[-1,1]){b.at(s*.2,0,.3,0,()=>b.box(0,0,0,.045,1.35,.05,'#c39a5c','wood'),1,-.21);b.at(s*.2,0,-.3,0,()=>b.box(0,0,0,.045,1.35,.05,'#c39a5c','wood'),1,.21)}for(let i=1;i<5;i++)b.box(0,i*.24,.3-i*.052,.4,.03,.07,'#c39a5c','wood');b.box(0,1.28,0,.5,.03,.16,'#a97f45','wood')});
  person(b,1.02,.72,.62,-2.15,{coat:'#f1efe6',legs:'#e6e2d5',hat:'felt',hatCol:'#f1efe6',hair:'#6a4630',hands:[[-.2,.75,.12],[.3,1.12,.38]]});b.tube([[.65,1.86,.72],[.53,1.62,.3],[.49,1.5,.15]],.012,'#80582f','wood',5);
  for(const[x,c]of[[-.95,'#9b2f26'],[-.65,'#2d5f8a'],[.2,'#d9a62e']])b.cyl(x,0,.95,.085,.09,.17,'#aab0b2','metal',12).cyl(x,.165,.95,.08,.08,.012,c,'paint',12);cat(b,-.3,0,1.02,.3,'#f0ebdf',{white:'#9b2f26'})});return b}},
{id:'fluntern-zunft',title:'Flowers first, history later',caption:'The guild here, the Zunft Fluntern, dates from 1895. At Sechseläuten, guildsmen are handed so many flowers that marching becomes gardening.',hint:'Vorderberg: a proud man behind a great many bouquets.',x:1629.7,z:-390.2,ry:1.18,build(kit){const b=make(kit),r=kit.rng('zunft');stage(b,2.6,1.4,()=>{
  const posy=(x,y,z,s,c)=>b.at(x,y,z,0,()=>{b.cone(0,-.2,0,.02,.01,c,'matte',5);b.cyl(0,-.22,0,.02,.09,.22,'#f3efe2','matte',9);for(let i=0;i<9;i++){const a=i*2.4,q=.03*Math.sqrt(i);b.sphere(Math.sin(a)*q,.02+r()*.03,Math.cos(a)*q,.038,i%3?c:'#f4ead0','matte',6)}for(let i=0;i<4;i++)ell(b,Math.sin(i*1.6)*.1,0,Math.cos(i*1.6)*.1,.03,.035,.03,'#4d7a3a','matte',5)},s);
  person(b,0,0,.6,0,{coat:'#8f2a2a',legs:'#e8e0cb',hat:'felt',hatCol:'#1d1c20',hair:'#5a4030',beard:'#5a4030',hands:[[-.2,1.18,.28],[.2,1.18,.28]]});for(let i=0;i<4;i++)b.sphere(0,1.02+i*.09,.78-Math.abs(i-2)*.006,.016,'#d9b24a','gold',6);
  const C=['#d43c4c','#f0b429','#e87a9a','#8a5bb0','#f4f0e4'];for(let i=0;i<7;i++)posy(-.3+i*.1,1.3+(i%2)*.1,.93+(i%3)*.05,1,C[i%5]);
  for(const s of[-1,1])b.at(s*.85,0,.7,0,()=>{b.cyl(0,0,0,.17,.21,.36,'#9aa2a5','metal',16).torus(0,.2,0,.0,.0,'#9aa2a5','metal',4);for(let i=0;i<8;i++)posy(Math.sin(i*2.4)*.12,.46+(i%3)*.08,Math.cos(i*2.4)*.12,1,C[(i+(s>0?2:0))%5])});
  posy(0,2.02,.6,1.1,'#d43c4c');b.box(0,2.3,.15,1.9,.32,.04,'#1f4a37','paint').text('ZUNFT FLUNTERN 1895',0,2.46,.175,{size:.108,color:'#ecd48c',weight:700});for(const s of[-1,1])b.box(s*.9,0,.13,.05,2.62,.05,'#5b4630','wood')});return b}},
{id:'fluntern-schnecke',title:'Mountain stage, final kilometre',caption:'Every road in Fluntern goes uphill. Some even do it in both directions.',hint:'Toblerplatz: a cyclist, a finish line and an unexpected winner.',x:1642,z:-711.5,ry:.89,build(kit){const b=make(kit);stage(b,3.4,1.6,()=>{for(const s of[-1,1])pole(b,-1.05+(s>0?2.45:0),.45,1.95,'#c23a2b');b.box(.18,1.72,.45,2.5,.34,.04,'#c23a2b','paint').text('ZIEL · BERGPREIS',.18,1.89,.475,{size:.2,color:'#fff',weight:700});
  // bicycle leaning on the wall
  b.at(-.55,0,.3,0,()=>{spokes(b,-.5,.34,0,.32);spokes(b,.5,.34,0,.32);const p=(a,c)=>b.tube([a,c],.018,'#2b8f7c','paint',7);p([-.5,.34,0],[-.05,.32,0]);p([-.5,.34,0],[-.16,.78,0]);p([-.05,.32,0],[-.18,.84,0]);p([-.05,.32,0],[.36,.76,0]);p([-.16,.78,0],[.34,.82,0]);p([.5,.34,0],[.33,.9,0]);b.box(-.2,.85,0,.24,.04,.09,'#2a211c').tube([[.32,.93,-.18],[.36,.95,0],[.32,.93,.18]],.014,'#2a211c','matte',6)});
  // the rider, flat out
  b.at(-.35,.12,1,PI/2,()=>person(b,0,0,0,0,{coat:'#e8b72c',legs:'#23262c',hair:'#6b4a2f',asleep:1,hands:[[-.45,1.35,-.05],[.45,1.3,-.05]]}),1,-PI/2+.03);
  b.at(1.05,0,.95,.35,()=>{b.box(0,0,0,.62,.34,.44,'#f3efe4','wood').text('1',0,.17,.225,{size:.24,color:'#c23a2b',weight:700});snail(b,0,.34,0,.55,1.25);b.at(.13,.67,.17,.55,()=>b.torus(0,0,.0,.075,.02,'#4d8a3a','matte',12),1,PI/2)});b.cyl(1.05,.34,1.1,.05,.03,.02,'#d9b24a','gold',8)});return b}},
{id:'fluntern-pinguine',title:'Two singles to the zoo, please',caption:'Tram 6 climbs through Fluntern to the zoo. Two of its passengers insist they only stepped out for the paper.',hint:'Halfway up Zürichbergstrasse: evening dress, no umbrella.',x:1813.8,z:-504.1,ry:-2.65,build(kit){const b=make(kit);stage(b,2.8,1.35,()=>{pole(b,-1.05,.5,2.3);b.box(-1.05,1.75,.5,.5,.5,.04,'#1f4fa0','paint').text('Zoo',-1.05,2.08,.525,{size:.17,color:'#fff',weight:700}).text('5 Fische',-1.05,1.87,.525,{size:.08,color:'#fff'});
  penguin(b,-.3,0,.7,.25,1.15,'#c8323a');penguin(b,.3,0,.62,-.3,1);b.at(-.3,0,.7,.25,()=>{b.box(.0,.36,.24,.34,.25,.012,'#efeade');b.text('MÖWENPOST',0,.565,.25,{size:.037,color:'#222',weight:700});for(let i=0;i<4;i++)b.box(-.07+(i%2)*.15,.4+Math.floor(i/2)*.06,.249,.12,.04,.003,'#a7a294')});
  b.at(.88,0,.72,-.25,()=>{b.box(0,.03,0,.52,.38,.2,'#8a5230','wood');for(const s of[-1,1])b.box(s*.17,.03,0,.045,.385,.21,'#d9b98a');b.tube([[-.08,.41,0],[-.06,.47,0],[.06,.47,0],[.08,.41,0]],.013,'#3a2618','matte',6);b.box(-.02,.16,.106,.14,.09,.004,'#e8e2d0').text('Südpol',-.02,.205,.112,{size:.04,color:'#1f4fa0',weight:700});b.at(.1,.42,.0,.9,()=>{ell(b,0,.035,0,.14,.04,.03,'#8fa9b8','paint',9);b.at(-.14,.035,0,0,()=>b.cone(0,-.05,0,.045,.08,'#8fa9b8','paint',4),1,0,-PI/2)})})});return b}},
{id:'fluntern-kant',title:'The categorical dog',caption:'Kantstrasse. Act only as you would wish every other dog in Zurich to act, and always carry the little bag yourself.',hint:'Kantstrasse: moral philosophy at knee height.',x:1453.5,z:-447.5,ry:.89,build(kit){const b=make(kit);stage(b,2.3,1.15,()=>{dog(b,.05,0,.62,.15);b.at(.05,0,.62,.15,()=>{b.tube([[-.04,.505,.19],[-.07,.44,.23]],.006,'#3c7a45','matte',5);ell(b,-.07,.38,.235,.045,.065,.04,'#3c7a45','matte',8)});
  b.at(.72,0,.45,0,()=>{pole(b,0,0,.9,'#2e6b3f');b.box(0,.6,.05,.32,.52,.2,'#2e6b3f','paint').box(0,.98,.155,.2,.05,.01,'#16301d').text('SÄCKLI',0,.84,.155,{size:.055,color:'#fff',weight:700}).text('DEINE PFLICHT',0,.73,.155,{size:.026,color:'#e6f0dc',weight:600});b.box(0,.86,.16,.09,.13,.004,'#5fa56a')});
  b.at(-.65,0,.45,.2,()=>{b.box(0,0,0,.4,.3,.32,'#8d877b','stone');book(b,0,.3,0,.2,'#7a2f28');book(b,.01,.347,0,-.15,'#25425f');book(b,0,.394,0,.1,'#3c5a36',0);b.at(0,.52,.03,0,()=>{for(const s of[-1,1])b.torus(s*.04,-.05,.05,.03,.005,'#c9a24a','gold',12)});b.cyl(0,.44,-.02,.06,.06,.018,'#d9b24a','gold',16).text('K. d. r. V.',0,.15,.165,{size:.07,color:'#2f2b26',weight:700})})});return b}},
{id:'fluntern-fuchs',title:'Waiting for the snow',caption:'Foxes have lived among the houses of Zurich for decades. This one was here first and has the good sledge.',hint:'Freudenbergstrasse: a red tail and two wooden runners.',x:1628.6,z:-881.7,ry:-1.28,build(kit){const b=make(kit);stage(b,2.6,1.4,()=>{b.at(-.15,0,.7,.5,()=>{for(const s of[-1,1]){b.tube([[s*.17,.03,-.5],[s*.17,.03,.42],[s*.17,.1,.56],[s*.17,.27,.6]],.016,'#a5743c','wood',7,true);for(const z of[-.34,0,.32])b.box(s*.16,.03,z,.03,.2,.04,'#a5743c','wood')}for(const z of[-.34,0,.32])b.box(0,.2,z,.36,.03,.04,'#a5743c','wood');for(let i=-2;i<3;i++)b.box(i*.078,.23,-.02,.055,.022,1.02,'#c8965a','wood');b.tube([[-.17,.27,.6],[.17,.27,.6]],.014,'#a5743c','wood',6);b.tube([[0,.27,.6],[.05,.05,.72],[.3,.02,.72],[.38,.02,.5]],.01,'#b3312b','matte',5,true);
   fox(b,0,.252,.08,0);b.at(0,.62,.12,0,()=>{b.torus(0,0,0,.085,.032,'#2f6fa3','matte',14)},1,PI/2-.1);b.box(-.05,.4,.215,.065,.22,.022,'#2f6fa3')});
  b.at(.85,0,.5,-.15,()=>{b.cyl(0,0,0,.21,.23,.62,'#7c8488','metal',16);for(let i=0;i<12;i++){const a=i*PI/6;b.at(Math.sin(a)*.222,.05,Math.cos(a)*.222,a,()=>b.box(0,0,0,.018,.52,.018,'#8f979b','metal'))}b.at(.03,.64,.0,0,()=>{b.cyl(0,0,0,.25,.25,.03,'#8f979b','metal',16).dome(0,.03,0,.23,'#8f979b','metal',16,.25).box(0,.09,0,.12,.03,.03,'#5e666a','metal')},1,0,.13);b.tube([[-.18,.62,.12],[-.24,.56,.2],[-.23,.48,.22]],.02,'#e8dfc8','matte',6)});
  note(b,.05,1.2,.02,.95,.36,['Schlittelweg','sobald Schnee'],{size:.13,bg:'#e3b52c'})});return b}},
{id:'fluntern-professor',title:'Office hours',caption:'Up here people correct examinations with the window open. The cat has just passed organic chemistry.',hint:'Hochstrasse near Vorderberg: look through the open window.',x:1566.9,z:-371,ry:2.65,build(kit){const b=make(kit);bay(b,1.9,1.35,.85,.95,'#6e4a30','#d9c39a',()=>{for(let j=0;j<2;j++){b.box(0,.62+j*.33,.17,1.7,.025,.2,'#5b3c26','wood');for(let i=0;i<17;i++){const h=.17+((i*7+j*5)%5)*.02;b.box(-.78+i*.094,.645+j*.33,.17,.07,h,.15,['#7a2f28','#25425f','#3c5a36','#b98a34','#5a3a5c'][(i*3+j)%5])}}
  b.box(0,.26,.6,1.76,.05,.44,'#8a5f38','wood');b.at(-.3,-.52,.36,.12,()=>person(b,0,0,0,0,{coat:'#5a5f4a',hair:'#d8d4cb',beard:'#d8d4cb',asleep:1,nod:.32,tilt:.14,hands:[[-.2,.88,.25],[.2,.88,.25]]}));
  for(let i=0;i<9;i++)b.at(.18,.31+i*.017,.6,(i%3-1)*.12,()=>b.box(0,0,0,.2,.013,.27,i%2?'#f6f1e2':'#e9e2cf'));b.at(.18,.465,.6,0,()=>b.text('6 –',0,.0,.0,{size:.1,color:'#c23a2b',weight:700}),1,-PI/2);cat(b,.56,.31,.6,-.35,'#c98241');b.at(.56,.31,.6,-.35,()=>{b.box(0,.43,.05,.2,.012,.2,'#1d1c20').tube([[0,.44,.05],[.1,.44,.12],[.11,.36,.14]],.006,'#d9b24a','gold',4)});glass(b,-.68,.31,.68,'#7a2030')});
  b.box(0,.52,.89,.62,.17,.025,'#23407a','paint').text('Sprechstunde: morgen',0,.605,.905,{size:.055,color:'#fff',weight:600});return b}}
];

// every sign hangs on a real house wall along the shopping streets round Vorderberg, Toblerplatz and Hochstrasse
const S=(x,z,name,kind,color,text='#fff',o={})=>({x,z,name,kind,color,text,...o});
const shops=[
S(1633.7,-362.7,'Bäckerei Rebhalde','bakery','#7a4526','#fbe9c6',{awning:'#c98a4a',blade:'Brot'}),
S(1624,-378.5,'Café Flobot','café','#23433c','#f4e2b0',{awning:'#2f6b5c'}),
S(1612.5,-367.4,'Apotheke am Vorderberg','pharmacy','#1f7a4c','#fff',{blade:'+'}),
S(1643.1,-412.5,'Chäs-Egge','cheese shop','#d9a62e','#3a2412'),
S(1648,-424.7,'Blumen Tausendschön','florist','#4c7a3f','#fff',{awning:'#8fb46a'}),
S(1634.8,-352.3,'Metzgerei Hornsteiner','butcher','#9b2f26'),
S(1642.7,-349.8,'Weinkeller Rebmann','wine merchant','#5a1f30','#f0d9a8'),
S(1585.1,-358.3,'Buchhandlung Leselampe','bookshop','#23364f','#f3e6c4',{blade:'B'}),
S(1577.8,-364.1,'Papeterie Tintenklecks','stationer','#2d5f8a'),
S(1600.9,-352.1,'Coiffeur Scherenschnitt','hairdresser','#2c2a2e','#f2d6d0'),
S(1645.7,-317.6,'Veloklinik Steilhang','bicycle shop','#e07b2a','#20201f',{blade:'Velo'}),
S(1637.5,-334.1,'Gelateria Salita','ice cream','#e9b7bd','#5a2230',{awning:'#f3d9dc'}),
S(1623,-264.4,'Reformhaus Haferstroh','health food','#6c8a3a'),
S(1626,-271,'Schuhmacherei Leisten','cobbler','#4a3626','#f0dfb8'),
S(1618.3,-248.6,'Optik Weitblick','optician','#1f5a78'),
S(1535.3,-211.4,'Antiquariat Eselsohr','second-hand books','#5b3f2a','#f2e3bd'),
S(1499.8,-195.2,'Copy & Kaffee','copy shop','#f0c02f','#222'),
S(1580.4,-498.4,'Trattoria Pendenza','restaurant','#2f6b3c','#fff',{awning:'#c23a2b'}),
S(1543.1,-534.6,'Yoga im dritten Stock','yoga studio','#8a7fae'),
S(1515.9,-561.9,'Schneiderei Nadelöhr','tailor','#3d3550','#f0e4d0'),
S(1498,-580.9,'Spezereien Gladbach','grocer','#7a2f28','#f7e6bd',{awning:'#a8443a'}),
S(1451.8,-649.5,'Uhrmacher Unruh','watchmaker','#20303c','#e6c878',{blade:'Uhr'}),
S(1356.8,-697.5,'Kinderbuch & Kreisel','toys and books','#d9582f'),
S(1415.4,-607.4,'Quartierlädeli Hochstrass','corner shop','#2c6e8f','#fff',{awning:'#f1ead8'}),
S(1439,-591.3,'Musikhaus Halbton','music shop','#1e1d22','#efe6d2'),
S(1338.7,-628,'Waschsalon Schleudergang','launderette','#3a8fb0'),
S(1298.6,-632.6,'Teehaus Zweiter Aufguss','tea shop','#5d6b3a','#f4ecd0'),
S(1183,-722.7,'Fahrschule Handbremse','driving school','#c8323a'),
S(1108.2,-795.3,'Crêperie du Coteau','crêperie','#27457a','#fff',{awning:'#e9e2d0'}),
S(1098.5,-804.4,'Schreibwaren Radiergummi','stationer','#b8506a'),
S(1635.2,-708.3,'Tobler Take-away','snack bar','#e0a030','#2a1d12',{awning:'#e9c06a'}),
S(1644.5,-715.2,'Hofladen am Platz','farm shop','#4d6a34','#fbf2d4'),
S(1271.9,-428,'Pizza Planck','pizzeria','#a8322a','#fff',{blade:'ħ'}),
S(1203.4,-443.4,'Mensa-Flucht','lunch bar','#2f3f4a','#f3d98a')
];
const lines=[
'Obe uf em Züriberg isch d Luft besser. D Miete leider au.',
'Ghöred Sie? Das isch kei Töff, das isch de Leu.',
'S Sächsi isch voll, aber abe gaht’s ja vo sälber.',
'Mir sind nöd arrogant, mir wohned eifach höcher.',
'Entschuldigung, geht es hier irgendwo auch flach weiter?',
'Zum Zoo? Immer bergauf, bis jemand trompetet.',
'Früher waren hier Reben. Heute ist hier Parkverbot.',
'Mein Professor wohnt hier. Ich fahre lieber leise.',
'Bis 1893 simmer es eigets Dorf gsi. Ich säg ja nur.',
'Is this the way to Joyce? Straight up, then follow the lions.',
'I came for one term. I have changed my subject three times since, but never the view.',
'With an e-bike it is a hill. Without, it is a philosophy.'];
export default{id:'q-fluntern',name:'Fluntern',x:1756,z:-791,finds,shops,lines};
