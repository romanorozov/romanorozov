// Friesenberg: the garden city below the Uetliberg, with the fairground of Albisgüetli at its southern end.
// Twelve small scenes, invented shops along the real streets, and what people say there.
// Scenes stand with their back to a wall (z=0) and look to the street (+z); the two at Albisgüetli stand free on the square.
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate}from'./q-friesenberg-figures.js';
const P=(x,z,a,u=0,d=.12)=>({x:+(x+Math.sin(a)*d+Math.cos(a)*u).toFixed(2),z:+(z+Math.cos(a)*d-Math.sin(a)*u).toFixed(2)});
const sign=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.09,color:'#f4f1e6',bg:'#23407a',weight:600,...o});
/** a dark core under many small leaves, each turned outwards */
const bush=(b,x,y,z,r,col,n,rnd)=>{ell(b,x,y+r*.5,z,r*.62,r*.6,r*.5,'#2f5530','matte',7);for(let i=0;i<n;i++){const v=1-1.6*rnd(),a=-.35+rnd()*3.84,w=Math.sqrt(1-v*v),q=r*(.6+rnd()*.14),cx=x+Math.cos(a)*w*q,cy=y+r*.5+v*q*.95,cz=z+Math.sin(a)*w*q*.82,s=.05+rnd()*.035,t=rnd()*6.3,
  // tangent frame, tilted a little so that the leaves catch the light differently
  ux=-Math.sin(a),uz=Math.cos(a),vx=-Math.cos(a)*v,vy=w,vz=-Math.sin(a)*v,c=Math.cos(t)*s,d=Math.sin(t)*s,k=(rnd()-.3)*.05,nx=Math.cos(a)*w*k,ny=v*k,nz=Math.sin(a)*w*k,p=(e,f,g)=>[cx+ux*e+vx*f+nx*g,cy+vy*f+ny*g,cz+uz*e+vz*f+nz*g];
  b.face([p(c*1.3,d*1.3,1),p(d*.7,-c*.7,0),p(-c*1.3,-d*1.3,-1),p(-d*.7,c*.7,0)],col[i%col.length],'leaf')}};
const picket=(b,x0,x1,z,h,col)=>{for(let x=x0;x<=x1+.001;x+=.16)b.box(x,-.4,z,.09,h+.4,.025,col,'wood').at(x,h,z,PI/4,()=>b.cone(0,0,0,.055,.07,col,'wood',4));for(const y of[.2,h-.2])b.box((x0+x1)/2,y,z-.03,x1-x0+.1,.06,.03,col,'wood')};
const flame=(b,x,y,z,s=1)=>{b.cone(x,y,z,.035*s,.1*s,'#f28a2a','light',7).cone(x,y,z+.012*s,.018*s,.06*s,'#ffe08a','light',6)};
function fox(b,x,y,z,ry){const c='#c8652b',w='#f3ebdc',k='#2b211d';b.at(x,y,z,ry,()=>{ell(b,0,.2,-.08,.12,.19,.16,c);ell(b,0,.31,.03,.1,.17,.1,c);ell(b,0,.31,.095,.06,.12,.05,w);
  for(const s of[-1,1]){b.cyl(s*.05,0,.1,.024,.03,.24,k,'matte',7);ell(b,s*.05,.02,.13,.028,.02,.045,k,'matte',7);ell(b,s*.1,.1,-.04,.06,.1,.11,c)}
  ell(b,0,.54,.05,.1,.085,.095,c);ell(b,0,.51,.1,.07,.05,.07,w);b.at(0,.51,.13,0,()=>b.cone(0,0,0,.045,.15,c,'matte',9),1,PI/2);b.sphere(0,.51,.28,.018,k,'paint',7);
  for(const s of[-1,1]){b.at(s*.06,.59,.03,0,()=>b.cone(0,0,0,.038,.12,c,'matte',6).cone(0,.07,0,.018,.06,k,'matte',6),1,0,-s*.2);b.sphere(s*.045,.56,.13,.013,k,'paint',6)}
  b.tube([[0,.08,-.2],[.2,.08,-.3],[.36,.1,-.14]],.07,c,'matte',9,true);ell(b,.4,.1,-.06,.065,.06,.1,w)})}

const finds=[
{id:'friesenberg-gartenstadt',title:'A courgette of the people',caption:'The Familienheim-Genossenschaft has built in Friesenberg since 1924: a garden city of some 2,300 affordable homes. The vegetables are not regulated by statute. Yet.',hint:'In Kleinalbis, two neighbours are weighing something enormous.',...P(-2308.6,1670.5,2.13,2.8),ry:2.13,build(kit){const b=make(kit),r=kit.rng('fgz');
  b.box(0,-.4,.45,3.8,.5,.8,'#5b4330');for(let i=0;i<7;i++){const x=-1.6+i*.53;if(i%2)for(let k=0;k<5;k++){const a=k*1.26;b.at(x,.1,.42,a,()=>ell(b,.1,.1,0,.13,.05,.09,k%2?'#5f9a4a':'#86b862','leaf',5))}else{b.cyl(x,.1,.35,.015,.015,1.25,'#8d683f','wood',5);bush(b,x,.55,.35,.3,['#3f7f42','#5b9a4c','#4f8f45'],16,r);for(let k=0;k<4;k++)b.sphere(x+(r()-.5)*.36,.35+k*.14,.58+r()*.05,.045,'#d23a2a','paint',6)}}
  
  // the scales
  b.box(0,-.4,1.35,.5,.5,.42,'#40514c','metal').cyl(0,.1,1.35,.05,.05,.62,'#40514c','metal',10).box(0,.7,1.35,.95,.04,.42,'#d9d4c4','metal');b.at(0,.42,1.42,0,()=>{b.at(0,0,0,0,()=>b.cyl(0,0,0,.16,.16,.05,'#f2eee0','paint',20),1,PI/2);b.box(.03,.01,.055,.012,.12,.01,'#b8322c','paint')});
  b.tube([[-.62,.92,1.35],[-.3,.87,1.37],[.15,.87,1.37],[.62,.95,1.33]],.145,'#3f7d38','paint',10,true);b.sphere(-.62,.92,1.35,.144,'#3f7d38','paint',9).sphere(.62,.95,1.33,.144,'#3f7d38','paint',9);b.cyl(.76,.96,1.33,.03,.045,.1,'#8a9a4c','matte',7);for(let i=0;i<9;i++)b.sphere(-.55+r()*1.1,.94+r()*.05,1.46+r()*.02,.012,'#a5c67b','paint',4);
  person(b,-1.05,0,1.35,1.2,{coat:'#8a3f55',legs:'#3d4a5e',hair:'#d8d4cb',apron:'#e6dfc9',hands:[[-.1,1.15,.42],[.2,1.05,.4]]});
  person(b,1.08,0,1.3,-1.2,{coat:'#4d6e4a',legs:'#6a5a43',bald:true,beard:'#cfcac0',hat:'felt',hatCol:'#c9b37a',hands:[[-.2,1.42,.22],[.16,1.32,.26]]});
  sign(b,'KLEINGEMÜSE',0,.2,1.575,{size:.075,bg:'#2f5d3a'});return b}},
{id:'friesenberg-knabenschiessen',title:'Best boy: a girl',caption:'The Knabenschiessen has been held at Albisgüetli since 1899. The name means “boys’ shooting”, but since 1991 girls take part too, and they have won it more than once.',hint:'By the tram loop at Albisgüetli, somebody wears a very large wreath.',x:-1951.7,z:2276.1,ry:-2.69,build(kit){const b=make(kit),r=kit.rng('schuss');
  // target
  for(const s of[-1,1])b.box(-1.25+s*.6,-.5,-.1,.07,2.45,.07,'#7a5a3a','wood');b.box(-1.25,.6,-.08,1.3,1.3,.05,'#efe9d6','paint');
  b.at(-1.25,1.25,-.05,0,()=>{for(let i=0;i<6;i++)b.at(0,0,i*.006,0,()=>b.cyl(0,0,0,.6-i*.1,.6-i*.1,.006,i<2?(i%2?'#f6f1e1':'#2b2b2b'):i%2?'#3c3c3a':'#191919','paint',20),1,PI/2);for(const[x,y]of[[.02,.03],[-.05,-.02],[.04,-.06],[-.01,.07],[.07,.01]])b.sphere(x,y,.04,.017,'#f7e9a0','paint',7)});
  sign(b,'35 PUNKTE',-1.25,2.0,-.04,{size:.15,bg:'#b8322c'});
  // podium and queen
  b.box(.35,-.5,.35,1.1,.85,.8,'#f0ede4','wood');b.box(.35,-.5,.76,1.12,.86,.02,'#2b5fa5','paint');b.text('1',.35,.12,.785,{size:.2,color:'#fff',weight:800});
  person(b,.35,.35,.35,0,{coat:'#d9a62e',legs:'#2b3d5e',hair:'#6b3f22',hands:[[-.42,1.62,.12],[.42,1.62,.12]]});
  for(const s of[-1,1])b.tube([[.35+s*.09,1.98,.24],[.35+s*.17,1.84,.26],[.35+s*.16,1.7,.3]],.035,'#6b3f22','matte',7,true);
  b.at(.35,1.42,.53,0,()=>{for(let i=0;i<16;i++){const a=i/16*PI*2;ell(b,Math.cos(a)*.27,Math.sin(a)*.29,0,.075,.075,.06,i%2?'#3f7a3a':'#5c9a48','leaf',5)}for(const s of[-1,1])b.box(s*.05,-.62,.04,.08,.34,.012,s<0?'#f4f4f0':'#2b5fa5')});
  // the proud brother with a consolation sausage
  person(b,1.5,0,.6,-.55,{coat:'#5a7fa0',legs:'#46423c',hair:'#caa25a',hands:[[-.05,1.12,.32],[.12,1.12,.3]]});b.tube([[1.18,1.13,.9],[1.32,1.16,.95],[1.45,1.13,.97]],.026,'#a4532f','matte',7,true);
  for(let i=0;i<26;i++)b.box(-1.8+r()*4,.0,.9+r()*1,.05,.006,.04,['#2b5fa5','#f4f4f0','#d9a62e','#b8322c'][i%4]);return b}},
{id:'friesenberg-chilbi',title:'Pink weather',caption:'With the shooting comes the Chilbi, one of the biggest fairs in Switzerland. By Monday noon the city is officially sticky.',hint:'On the square at Albisgüetli a small cloud is hanging far too low.',x:-1977,z:2283,ry:PI,build(kit){const b=make(kit),r=kit.rng('zucker');
  b.box(0,-.5,0,2.1,1.4,.9,'#f3ead8','wood');for(let i=0;i<9;i++)b.box(-.94+i*.235,-.02,.46,.115,.86,.02,i%2?'#d94f7a':'#f7f1e6','paint');b.box(0,.9,.05,2.3,.05,1.1,'#a9443f','wood');
  for(const s of[-1,1])for(const z of[-.42,.42])b.cyl(s*1.02,.9,z,.025,.025,1.35,'#e8e2d2','metal',7);
  for(let i=0;i<10;i++){const x=-1.25+i*.25,c=i%2?'#d94f7a':'#fbf4e6';b.face([[x,2.2,.85],[x+.25,2.2,.85],[x+.25,2.62,0],[x,2.62,0]],c).face([[x+.25,2.18,.85],[x,2.18,.85],[x,2.6,0],[x+.25,2.6,0]],c).face([[x,2.62,0],[x+.25,2.62,0],[x+.25,2.2,-.7],[x,2.2,-.7]],c).face([[x+.25,2.6,0],[x,2.6,0],[x,2.18,-.7],[x+.25,2.18,-.7]],c).box(x+.125,2.03,.86,.25,.17,.015,c);b.sphere(x+.125,2.0,.88,.029,i%3?'#ffd98a':'#ff8f7a','light',7)}
  sign(b,'ZUCKERWATTE',0,2.33,.93,{size:.19,bg:'#7a2348',color:'#ffe9b8'});
  b.cyl(-.45,.95,.1,.36,.4,.16,'#c9ced0','metal',20).cyl(-.45,1.1,.1,.07,.05,.1,'#8b9396','metal',10);
  const puff=(x,y,z,s,c)=>{b.cyl(x,y-.42*s,z,.012,.012,.42*s,'#f1e6cd','wood',5);for(let i=0;i<6;i++){const a=i*2.4;ell(b,x+Math.cos(a)*.1*s,y+((i%3)-.8)*.12*s,z+Math.sin(a)*.1*s,.15*s,.14*s,.16*s,c,'matte',8)}};
  puff(.35,1.48,.2,.8,'#f7a8c4');puff(.82,1.48,.15,.8,'#f9c9d9');
  person(b,-.1,.05,-.62,0,{coat:'#f4f0e6',legs:'#3a3f4a',hair:'#2f2620',hat:'felt',hatCol:'#d94f7a',hands:[[-.3,1.2,.42],[.3,1.15,.35]]});
  // the child is somewhere behind it
  b.at(1.15,0,1.15,-.35,()=>person(b,0,0,0,0,{coat:'#2f78a0',legs:'#7a3b34',hair:'#8a5a30',hands:[[-.08,1.1,.34],[.1,1.12,.34]]}),.72);puff(1.06,1.26,1.42,1.45,'#f48fb4');
  for(let i=0;i<8;i++){const x=-.98+i*.13;b.at(x,.98,.42,0,()=>b.box(0,0,0,.1,.05,.12,'#5b2f1d')),b.box(x,1.03,.42,.06,.006,.08,'#e9b5c2')}return b}},
{id:'friesenberg-uetlibergbahn',title:'Waiting for snow since 1875',caption:'The Uetlibergbahn has been climbing Zurich’s own mountain since 1875. In winter people carry sledges up in it. He is early. It is not clear for which winter.',hint:'On Friesenbergstrasse a man with a sledge looks at the sky.',...P(-2313.4,1096.8,-2.35,-7.5),ry:-2.35,build(kit){const b=make(kit);
  // bench
  for(const s of[-1,1])b.box(s*.75,-.4,.55,.08,.83,.42,'#4a5358','metal');for(let i=0;i<4;i++)b.box(0,.43,.4+i*.11,1.9,.04,.09,'#9b5a33','wood');for(let i=0;i<3;i++)b.box(0,.6+i*.13,.33,1.9,.1,.03,'#9b5a33','wood');for(const s of[-1,1])b.box(s*.75,.4,.3,.05,.6,.04,'#4a5358','metal');
  person(b,-.35,0,.58,.1,{sit:true,coat:'#b8322c',legs:'#33414f',hair:'#d9d5cc',beard:'#e8e5dc',hat:'wool',hatCol:'#2b5fa5',scarf:'#e4b84a',nod:-.35,hands:[[-.2,.72,.42],[.35,.95,.36]]});
  // Davos sledge standing upright
  b.at(.62,.02,.98,-.15,()=>{for(const s of[-1,1]){b.tube([[s*.17,0,.02],[s*.17,.9,.02],[s*.16,1.08,-.05],[s*.15,1.12,-.17]],.02,'#c08a4c','wood',6,true);b.box(s*.17,0,.045,.03,.95,.008,'#8b9396','metal');for(const y of[.2,.7])b.box(s*.15,y,-.08,.03,.035,.17,'#c08a4c','wood')}for(let i=0;i<5;i++)b.box(-.13+i*.065,.08,-.18,.045,.85,.018,'#d9a662','wood');b.tube([[-.15,1.1,-.17],[0,.95,-.2],[.15,1.1,-.17]],.01,'#b8322c','matte',5,true)},1,-.12);
  // station sign and thermos
  b.cyl(1.3,-.4,.35,.035,.035,2.75,'#5d666b','metal',8);b.box(1.3,1.95,.35,1.0,.4,.05,'#23407a','paint');b.text('Uetliberg',1.3,2.17,.38,{size:.15,color:'#fff',weight:700});b.text('bergwärts',1.3,2.02,.38,{size:.08,color:'#dfe7f2'});
  b.cyl(.14,.47,.62,.05,.05,.24,'#3f7a5a','metal',12).cyl(.14,.71,.62,.04,.045,.07,'#d9d4c4','metal',12);pigeon(b,-1.3,0,1.2,.8);
  // the only snowball in Friesenberg
  b.cyl(-.95,.47,.6,.13,.09,.05,'#8aa7b5','paint',14).sphere(-.95,.56,.6,.075,'#fbfdff','matte',12);return b}},
{id:'friesenberg-burg',title:'Ye olde nineteen-twenties',caption:'Friesenberg castle, first mentioned in 1218, stands in ruins in the wood above. The walls you see today are not medieval: they date from rebuilding in the 1920s. The ghost is checking his papers.',hint:'On Uetliberghalde, before the wood begins, somebody has been locked out of his own century.',...P(-2153.9,2172.4,1.99),ry:1.99,build(kit){const b=make(kit),r=kit.rng('burg'),C=['#a39c8b','#8f897a','#b3ab98','#99927f'];
  const H=[1.7,2.1,1.9,1.3,.85,.6];H.forEach((h,i)=>{for(let y=-.4,k=0;y<h;y+=.22,k++)for(let q=0;q<2;q++)b.box(-1.55+i*.52+q*.26+(k%2?.08:-.04),y,.35+(r()-.5)*.05,.245,.205,.42+r()*.05,C[Math.floor(r()*4)],'stone')});
  for(let i=0;i<8;i++)b.box(.9+r()*1,-.1,.8+r()*.5,.2+r()*.14,.2+r()*.1,.2+r()*.1,C[i%4],'stone');for(let i=0;i<9;i++)ell(b,-1.5+i*.3,H[Math.min(5,Math.floor(i*.6))]+.08,.4,.14,.07,.17,i%2?'#5c7a3c':'#71904a','leaf',7);
  sign(b,'ANNO 1218',-1.1,1.18,.63,{size:.13,bg:'#5a5344',color:'#efe6cc'});b.at(-1.0,.96,.64,0,()=>sign(b,'(renoviert 192…)',0,0,0,{size:.075,bg:'#efe6cc',color:'#5a2a20'}),1,0,.06);
  // ghost knight with a plan
  const G='#dfe9ec';b.at(.35,.12,1.15,.1,()=>{b.lathe(0,0,0,[[.36,.0],[.3,.12],[.33,.05],[.25,.5],[.21,.95],[.24,1.2],[.12,1.36],[.02,1.4]],G,'matte',16);for(let i=0;i<8;i++){const a=i/8*PI*2;ell(b,Math.cos(a)*.3,.02,Math.sin(a)*.3,.09,.11,.09,G,'matte',7)}
   b.cyl(0,1.34,0,.15,.14,.27,'#aeb8bd','metal',14).dome(0,1.61,0,.14,'#aeb8bd','metal',14,.7);b.box(0,1.49,.135,.22,.025,.03,'#1c2226').box(0,1.36,.145,.02,.22,.02,'#d9b65a','gold');b.tube([[0,1.7,0],[0,1.86,-.06],[0,1.8,-.22]],.04,'#a3302c','matte',7,true);
   for(const s of[-1,1]){limb(b,[[s*.2,1.18,0],[s*.33,.98,.15],[s*.24,1.05,.36]],.055,G);b.sphere(s*.24,1.05,.36,.055,'#aeb8bd','metal',8)}
   b.at(0,.98,.4,0,()=>{b.box(0,0,0,.46,.32,.012,'#7fa3c4','paint');for(let i=0;i<4;i++)b.box(0,.05+i*.07,-.01,.36,.008,.01,'#fff');b.box(0,.03,.01,.3,.2,.004,'#dfeaf5')},1,-.4)});
  b.at(-.65,.0,1.15,0,()=>{b.box(0,-.2,0,.36,.55,.3,'#c9bfa4','paint').box(0,.35,0,.39,.03,.33,'#8a7f64');b.text('CEMENT',0,.12,.155,{size:.07,color:'#5a2a20'})});return b}},
{id:'friesenberg-lehm',title:'The hill, slightly rearranged',caption:'Bricks were fired at the foot of the Uetliberg from the late Middle Ages. The Tiergarten brickworks closed in 1974; much of Zurich is this hill, only squarer. She is keeping one lump round.',hint:'On Töpferstrasse, Potter Street, listen for a wheel.',...P(-1615,1518.8,-3.13,0),ry:-3.13,build(kit){const b=make(kit),r=kit.rng('lehm');
  for(let y=0;y<6;y++)for(let i=0;i<5-(y>3?y-3:0);i++)b.box(-1.75+i*.27+(y%2?.06:0),y?y*.15-.0:-.3,.3,.25,y?.14:.44,.4,['#b4583a','#a34d33','#c26a48'][Math.floor(r()*3)],'brick');cat(b,-1.35,.9,.3,.25,'#5c5a57',{lie:true});
  // wheel
  b.box(.1,-.3,1,.75,.75,.7,'#6b7a78','wood').cyl(.1,.45,1,.27,.27,.05,'#3e4446','metal',22);b.lathe(.1,.5,1,[[.1,0],[.15,.06],[.19,.17],[.16,.29],[.1,.35],[.12,.41]],'#b9785a','matte',20);b.lathe(.1,.51,1,[[.105,.4],[.08,.36],[.001,.3]],'#8a5139','matte',16);
  person(b,.1,.02,.35,0,{sit:true,coat:'#3f6f78',legs:'#4a4038',hair:'#a5532f',apron:'#c9b08e',nod:.2,hands:[[-.2,.68,.62],[.2,.7,.62]]});b.cyl(.1,-.3,.32,.18,.2,.7,'#8a603d','wood',12);
  // shelf of pots
  for(const s of[-1,1])b.box(1.35+s*.52,-.4,.25,.05,1.95,.34,'#8a603d','wood');for(let k=0;k<3;k++){b.box(1.35,.35+k*.48,.25,1.05,.04,.36,'#9b6f48','wood');for(let i=0;i<4;i++){const s=.75+r()*.35,c=['#b9785a','#3f6f78','#e6dcc4','#7a8a4c'][(i+k)%4];b.lathe(.97+i*.25,.39+k*.48,.27,[[.05*s,0],[.09*s,.08*s],[.08*s,.17*s],[.045*s,.22*s],[.06*s,.27*s]],c,'paint',12)}}
  ell(b,-.55,.1,1.05,.24,.2,.2,'#a8694c','matte',10);b.cyl(.72,-.2,1.05,.13,.1,.4,'#8b9aa0','metal',14);sign(b,'BITTE NICHT DREHEN',.1,.13,1.36,{size:.052,bg:'#efe6cc',color:'#5a2a20'});return b}},
{id:'friesenberg-katzenleiter',title:'The residents’ entrance',caption:'Cat ladders are a Swiss speciality. This one has a landing, a doorbell and right of way from the left.',hint:'Look up at a house wall on Adolf-Lüchinger-Strasse.',...P(-2214.8,1886.5,-1.2),ry:-1.2,build(kit){const b=make(kit);
  const ramp=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at(x0,y0,.3,0,()=>{b.box(l/2,-.02,0,l,.03,.22,'#b98a55','wood');for(let i=1;i<l/.14;i++)b.box(i*.14,.01,0,.025,.022,.22,'#7a5233','wood')},1,0,a)};
  ramp(-1.6,.0,1.1,1.35);ramp(1.15,1.4,-.75,2.5);b.box(1.35,1.34,.26,.62,.05,.48,'#b98a55','wood');b.box(-1,2.46,.26,.6,.05,.48,'#b98a55','wood');
  for(const[x,y]of[[1.35,1.34],[-1,2.46],[-.2,.7],[.2,1.9]])b.box(x,y-.08,.08,.05,.06,.3,'#5d666b','metal');b.cyl(1.35,-.4,.4,.03,.03,1.74,'#5d666b','metal',7);
  // window with flap
  b.box(-1,2.5,.03,.85,1.0,.06,'#f4f1e6','wood').box(-1,2.95,.07,.7,.48,.03,'#7f9aa5','glass').box(-1,2.53,.07,.36,.36,.03,'#7a5233','wood').box(-1,2.56,.09,.28,.28,.02,'#2a2f33');for(const s of[-1,1])b.box(-1+s*.62,2.48,.04,.36,1.05,.05,'#3f7a5a','wood');
  cat(b,1.35,1.39,.28,.2,'#2f2c2b');cat(b,-.98,2.51,.32,.1,'#c98241');b.at(-.5,.55,.3,-PI/2+PI,()=>cat(b,0,.02,0,0,'#8d8a84'));cat(b,-1.75,0,.75,1.0,'#d8c7a5');
  sign(b,'BITTE LÄUTEN',1.35,1.2,.52,{size:.075});b.cyl(1.72,1.3,.4,.012,.012,.12,'#d9b65a','metal',6);b.dome(1.72,1.24,.4,.055,'#d9b65a','gold',12,1.1);
  b.cyl(-1.35,0,.95,.11,.08,.05,'#b8322c','paint',14).cyl(-1.35,.03,.95,.085,.085,.022,'#f4f1e6','matte',12);return b}},
{id:'friesenberg-fondue',title:'Whoever drops the bread',caption:'… does the washing-up. Fondue on the balcony, so the flat does not smell until Easter. Now the whole of Arbentalstrasse does.',hint:'On Arbentalstrasse, follow your nose to a low balcony.',...P(-2233.2,1426.2,-1.21),ry:-1.21,build(kit){const b=make(kit),y=.95;
  b.box(0,y-.14,.75,2.9,.14,1.5,'#d8d2c4','stone');for(const s of[-1,1])b.box(s*1.3,-.5,1.35,.14,y+.36,.14,'#c9c2b2','stone');b.box(0,-.5,.12,2.9,y+.4,.2,'#c9c2b2','stone');
  b.box(0,y+.02,.03,1.1,2.05,.06,'#f4f1e6','wood').box(0,y+.1,.07,.9,1.85,.02,'#ffd79a','glow');for(let i=0;i<11;i++)b.box(-1.4+i*.28,y,1.45,.03,.72,.03,'#5a4a3c','wood');b.box(0,y+.72,1.45,2.95,.06,.08,'#6b4d33','wood');for(const s of[-1,1]){b.box(s*1.42,y+.72,.75,.06,.06,1.4,'#6b4d33','wood');for(let i=0;i<4;i++)b.box(s*1.42,y,.25+i*.32,.03,.72,.03,'#5a4a3c','wood')}
  b.at(0,y,.75,0,()=>{b.cyl(0,0,0,.2,.22,.04,'#6b4d33','wood',14).cyl(0,.04,0,.04,.04,.66,'#6b4d33','wood',8).cyl(0,.7,0,.46,.46,.04,'#9b6f48','wood',16);
   b.cyl(0,.74,0,.1,.12,.03,'#40474a','metal',12);for(const s of[-1,1])b.box(s*.1,.76,0,.015,.1,.02,'#40474a','metal');flame(b,0,.76,.02,.8);b.lathe(0,.86,0,[[.1,0],[.17,.03],[.185,.12],[.17,.14]],'#b8322c','paint',12).cyl(0,.97,0,.165,.165,.012,'#f1cf6a','matte',12);b.at(-.1,.93,.2,-.4,()=>b.box(0,0,0,.05,.03,.2,'#b8322c','paint'));
   for(const[x,z]of[[.3,.15],[-.31,.12]])glass(b,x,.74,z);b.cyl(.28,.74,-.2,.13,.1,.06,'#a9814f','wood',12);for(let i=0;i<5;i++)b.box(.22+(i%3)*.06,.79+(i>5?.04:0),-.25+Math.floor(i/3)*.05,.045,.045,.045,'#d9a662')
   b.tube([[-.04,.98,.02],[-.25,1.2,.02]],.006,'#c9ced0','metal',4);b.tube([[.05,.98,0],[.3,1.24,.0]],.006,'#c9ced0','metal',4)});
  person(b,-.92,y,.72,PI/2,{sit:true,coat:'#2f5d5a',legs:'#3a3f4a',hair:'#3a2a20',scarf:'#d94f3a',hat:'wool',hands:[[-.05,1.13,.62],[.2,.75,.42]]});b.box(-1.0,y,.72,.4,.44,.42,'#8a603d','wood');
  person(b,.95,y,.72,-PI/2,{sit:true,coat:'#c98a2e',legs:'#4a4038',hair:'#c9a05a',hat:'wool',hatCol:'#3f7a5a',hands:[[-.2,.75,.42],[.05,1.17,.6]]});b.box(1.02,y,.72,.4,.44,.42,'#8a603d','wood');
  for(let i=0;i<6;i++)b.sphere(-1.3+i*.52,y+1.98-Math.sin(i/5*PI)*.14,.3,.035,['#ffd98a','#ff9f7a'][i%2],'light',7);
  // the bread, and the one who waited for it
  b.box(.3,0,1.78,.06,.06,.06,'#e3b36e');ell(b,.3,.065,1.78,.045,.02,.045,'#f1cf6a');cat(b,.05,0,1.9,.9,'#8d8a84');return b}},
{id:'friesenberg-fuchs',title:'Collection day, unofficial',caption:'City foxes live well in Zurich. This one separates glass, paper and Cervelat with great care.',hint:'By the bins on Borrweg, a quiet clinking.',...P(-2289.9,1305,-2.33),ry:-2.33,build(kit){const b=make(kit),r=kit.rng('fuchs');
  for(const[x,c]of[[-1.25,'#4a5a50'],[-.45,'#4a5054']]){b.box(x,-.3,.45,.66,1.28,.62,c,'paint');for(let i=0;i<4;i++)b.box(x-.24+i*.16,.15,.77,.03,.7,.02,'#38423d','paint');for(const s of[-1,1])b.at(x+s*.3,.12,.18,PI/2,()=>b.cyl(0,-.12,0,.12,.12,.02,'#1f2224','matte',14),1,PI/2)}
  b.box(-1.25,.98,.46,.72,.06,.7,'#38463e','paint');b.at(-.45,1.0,.14,0,()=>b.box(0,0,.33,.72,.05,.7,'#3a4044','paint'),1,-1.1);
  const sack=(x,z,s)=>{ell(b,x,.27*s,z,.3*s,.3*s,.27*s,'#e8ebee','paint',12);b.cone(x,.5*s,z,.1*s,.18*s,'#e8ebee','paint',9);b.cyl(x,.57*s,z,.035,.035,.03,'#2b5fa5','paint',8);b.box(x,.2*s,z+.265*s,.26*s,.07,.02,'#2b5fa5','paint')};sack(.32,.5,1);sack(.85,.42,1.1);
  fox(b,.35,0,1.25,-.35);b.at(-.45,.9,.5,.15,()=>{ell(b,0,.2,.05,.1,.085,.095,'#c8652b');ell(b,0,.17,.1,.07,.05,.07,'#f3ebdc');b.at(0,.17,.13,0,()=>b.cone(0,0,0,.045,.14,'#c8652b','matte',9),1,PI/2);b.sphere(0,.17,.27,.018,'#2b211d','paint',7);for(const s of[-1,1]){b.at(s*.06,.25,.03,0,()=>b.cone(0,0,0,.038,.12,'#c8652b','matte',6),1,0,-s*.2);b.sphere(s*.045,.22,.13,.013,'#2b211d','paint',6);ell(b,s*.12,.1,.17,.03,.025,.05,'#2b211d')}});
  // sorted
  const box=(x,s,f)=>{crate(b,x,0,1.35,.42,.2,.32,'#b98a55');b.text(s,x,.07,1.525,{size:.075,color:'#2a251b',bg:'#efe6cc'});f(x)};
  box(-1.35,'GLAS',x=>{for(let i=0;i<5;i++)b.cyl(x-.13+i*.065,.03,1.3+(i%2)*.1,.03,.03,.2,i%2?'#3f7a4a':'#7a4a24','glass',8).cyl(x-.13+i*.065,.23,1.3+(i%2)*.1,.012,.012,.08,i%2?'#3f7a4a':'#7a4a24','glass',6)});
  box(-.82,'PAPIER',x=>{for(let i=0;i<6;i++)b.at(x,.03+i*.035,1.35,(r()-.5)*.15,()=>b.box(0,0,0,.34,.028,.24,i%2?'#e8e4d8':'#cfd6da'))});
  box(-.29,'MIR',x=>{for(let i=0;i<4;i++)b.at(x-.12+i*.08,.2,1.35,.2*i,()=>b.tube([[0,0,-.09],[0,-.015,0],[0,0,.09]],.032,'#a4532f','matte',8,true))});return b}},
{id:'friesenberg-rossweidli',title:'The last horse of Rossweidli',caption:'Im Rossweidli: “in the little horse pasture”. The horses have gone, the name has stayed, and somebody has kept a representative.',hint:'In the row houses Im Rossweidli, something is eating the hedge.',...P(-2374.4,1755.2,2.13,-.9),ry:2.13,build(kit){const b=make(kit),r=kit.rng('ross'),D='#e7dcc8',M='#6b3f22',R='#b8322c';
  b.box(0,-.4,.95,3.5,.42,1.7,'#6d8f45');for(let i=0;i<34;i++)b.cone(-1.7+r()*3.4,.02,.2+r()*1.5,.02,.1+r()*.1,i%2?'#7fa552':'#5f8a3f','leaf',3);for(let i=0;i<8;i++){const x=-1.6+r()*3.2,z=.9+r()*.8;b.cyl(x,.02,z,.006,.006,.1,'#5f8a3f','matte',4).sphere(x,.13,z,.03,i%2?'#f4f1e6':'#e4b84a','matte',6)}
  b.at(-.15,.04,.95,PI/2,()=>{for(const s of[-1,1]){b.tube([[s*.22,.2,-.85],[s*.22,.05,-.5],[s*.22,.02,0],[s*.22,.05,.5],[s*.22,.2,.85]],.035,R,'paint',7,true);limb(b,[[s*.16,.75,.32],[s*.2,.4,.42],[s*.22,.07,.45]],.055,D);limb(b,[[s*.16,.75,-.32],[s*.2,.42,-.38],[s*.22,.07,-.47]],.06,D)}for(const z of[-.6,.6])b.box(0,.09,z,.44,.04,.06,R,'paint');
   ell(b,0,.85,0,.21,.21,.48,D,'paint',14);b.tube([[0,.92,.36],[0,1.15,.55],[0,1.32,.66]],.12,D,'paint',11,true);b.at(0,1.33,.7,0,()=>{ell(b,0,0,.1,.095,.11,.23,D,'paint',12);ell(b,0,-.03,.28,.075,.075,.08,'#d9b9a5','paint',10);for(const s of[-1,1]){b.sphere(s*.085,.04,.12,.02,'#221a16','paint',7);b.cone(s*.05,.08,-.05,.03,.12,D,'paint',6);b.sphere(s*.035,-.02,.35,.012,'#6b3f22','matte',5)}b.at(0,0,.2,0,()=>b.torus(0,0,0,.097,.012,R,'paint',14))},1,.35);
   for(let i=0;i<9;i++)ell(b,0,1.42-i*.06,.58-i*.045,.035,.075,.07,M,'matte',7);b.tube([[0,.95,-.45],[0,1.0,-.62],[0,.7,-.72],[0,.45,-.68]],.055,M,'matte',8,true);
   b.box(0,1.03,-.03,.34,.05,.38,'#2b5fa5','paint');ell(b,0,1.09,-.17,.15,.06,.06,'#2b5fa5','paint');for(const s of[-1,1])b.box(s*.212,.72,-.03,.02,.32,.03,'#4a3026')});
  for(const[x,y,z]of[[1.3,0,.6],[1.35,0,1.15],[1.28,.55,.85]])bush(b,x,y,z,.62,['#3f6f3a','#4d8044','#5f9450'],38,r);
  for(let i=0;i<6;i++)b.at(.86,1.08+i*.02,.92+i*.03,i,()=>ell(b,.02,0,0,.05,.012,.03,'#5c9a48','leaf',6));
  sign(b,'PFERD FRISST SELBER',-1.05,.42,1.78,{size:.07,bg:'#efe6cc',color:'#5a2a20'});b.cyl(-1.05,-.4,1.755,.02,.02,.85,'#7a5233','wood',6);b.cyl(-1.35,0,1.3,.16,.13,.24,'#8b9aa0','metal',14).cyl(-1.35,.2,1.3,.145,.145,.015,'#6fa3b5','paint',14);return b}},
{id:'friesenberg-brombeeri',title:'Not one eaten, she swears',caption:'Brombeeriweg is Swiss German for Blackberry Lane. The basket is empty, the season was poor, and please do not look at her hands.',hint:'On Brombeeriweg, a hedge, a ladder and a guilty expression.',...P(-1967.8,1697,1.98,1.25),ry:1.98,build(kit){const b=make(kit),r=kit.rng('beeri');
  for(const s of[-1.7,-.1,1.5])b.box(s,-.4,.3,.07,2.1,.07,'#7a5a3a','wood');for(const y of[.6,1.1,1.6])b.box(-.1,y,.3,3.3,.02,.02,'#8b9396','metal');
  for(let i=0;i<6;i++)bush(b,-1.55+i*.6,(i%3)*.08,.42,.68,['#3c6a36','#4c7d40','#5b8c49','#6d9a55'],32,r);for(let i=0;i<5;i++)bush(b,-1.3+i*.6,.72,.4,.6,['#4c7d40','#5b8c49','#3f7038'],26,r);
  const beere=(x,y,z,c)=>{for(let k=0;k<2;k++)b.sphere(x+(k-.5)*.02,y+k*.02,z,.027,c,'paint',5)};for(let i=0;i<14;i++)beere(-1.7+r()*3.3,.3+r()*1.15,.8+r()*.08,i%4?'#2a1730':'#a52c3a');
  const c='#5b2352';person(b,.35,0,1.25,.25,{coat:'#7d8f5a',legs:'#4a4560',hair:'#dcd8cf',apron:'#ece4d2',hands:[[-.33,1.25,.28],[.33,1.25,.28]]});ell(b,.35-.24,1.25,1.6,.066,.07,.066,c);ell(b,.35+.39,1.25,1.44,.066,.07,.066,c);ell(b,.385,1.6,1.39,.05,.026,.03,c);for(let i=0;i<7;i++)b.sphere(.3+r()*.22,.85+r()*.3,1.48,.022,c,'matte',5);
  crate(b,-.6,0,1.35,.5,.22,.36,'#b98a55');beere(-.5,.03,1.35,'#2a1730');sign(b,'5 KG BESTELLT',-.6,.07,1.55,{size:.06,bg:'#efe6cc',color:'#5a2a20'});
  // the witness
  b.at(-1.3,0,1.3,.7,()=>{for(const s of[-1,1])ell(b,s*.14,.04,.1,.07,.04,.12,'#4a3a2e')});for(let i=0;i<18;i++){const a=i*2.4,h=.1+(i/22)*.17;b.at(-1.3+Math.cos(a)*.1,h,1.3+Math.sin(a)*.12,0,()=>b.cone(0,0,0,.022,.1,'#5a4634','matte',3),1,Math.sin(a)*.8,-Math.cos(a)*.8)}ell(b,-1.3,.13,1.3,.13,.13,.17,'#6b5540');ell(b,-1.3,.1,1.45,.07,.065,.09,'#c9a982');b.sphere(-1.3,.11,1.545,.018,'#221a16','paint',6);for(const s of[-1,1])b.sphere(-1.3+s*.035,.14,1.51,.012,'#221a16','paint',5);return b}},
{id:'friesenberg-imker',title:'Thirty thousand on night shift',caption:'There are hives all around the garden city. The beekeeper rests after lunch; his staff do not.',hint:'Im Hagacker, a gentle hum, and a gentle snore.',...P(-2263.7,1562.8,.55),ry:.55,build(kit){const b=make(kit),r=kit.rng('imker');
  for(const[i,c]of[[0,'#e4b84a'],[1,'#5b8fb0'],[2,'#c9563f']]){const x=-1.5+i*.72;for(const s of[-1,1])b.box(x+s*.2,-.4,.45,.07,.72,.42,'#7a5233','wood');b.box(x,.32,.45,.54,.42,.5,c,'wood').box(x,.75,.45,.54,.3,.5,c,'wood').box(x,1.06,.45,.62,.05,.6,'#8b9396','metal').box(x,.37,.71,.3,.035,.02,'#1f1a16').box(x,.32,.76,.42,.025,.14,'#8a603d','wood').box(x,.85,.71,.14,.03,.03,'#4a3026','wood')}
  // deckchair
  b.at(1.05,0,.95,.0,()=>{person(b,0,.0,-.05,0,{sit:true,asleep:true,coat:'#f1ede0',legs:'#d9d2be',hair:'#b9b4a8',beard:'#cfcac0',nod:.3,tilt:.2,hat:'felt',hatCol:'#d9bd7a',hands:[[-.1,.68,.24],[.1,.68,.25]]});b.box(0,.38,.12,.6,.05,.55,'#3f7a5a','paint');b.at(0,.4,-.18,0,()=>{for(let i=0;i<5;i++)b.box(-.24+i*.12,0,0,.12,.85,.03,i%2?'#f4f1e6':'#3f7a5a')},1,-.22);for(const s of[-1,1]){b.tube([[s*.32,-.3,.42],[s*.32,.42,-.05],[s*.32,1.2,-.4]],.025,'#a9814f','wood',6);b.tube([[s*.32,-.3,-.4],[s*.32,.6,.35]],.025,'#a9814f','wood',6)}});
  // bees, politely keeping their distance
  for(let i=0;i<22;i++){const a=r()*PI*2,x=i<15?-.8+Math.cos(a)*1.1:.9+Math.cos(a)*.55,y=i<15?.6+r()*1.3:1.45+r()*.5,z=.95+Math.sin(a)*.3;b.at(x,y,z,a,()=>{ell(b,0,0,0,.014,.014,.024,'#e4a52e','paint',5);ell(b,0,0,-.012,.0145,.0145,.007,'#2a1f14','paint',5);ell(b,.018,.014,0,.016,.003,.009,'#e8f0f2','paint',4);ell(b,-.018,.014,0,.016,.003,.009,'#e8f0f2','paint',4)})}
  table(b,.25,1.25,.5,.4,.5);for(let i=0;i<3;i++)b.cyl(.1+i*.14,.5,1.25,.055,.055,.12,'#d98a1e','paint',12).cyl(.1+i*.14,.62,1.25,.058,.058,.025,i%2?'#f4f1e6':'#b8322c','paint',12);sign(b,'HONIG · PSST',.25,.36,1.47,{size:.07,bg:'#efe6cc',color:'#5a2a20'});return b}},
];

const S=(x,z,a,u,name,kind,color,text='#fff',o={})=>({...P(x,z,a,u,1.6),name,kind,color,text,...o});
const shops=[
// Schweighofstrasse
S(-2260.7,1509,-1.02,-4,'Beck Morgenrot','bakery','#8a4b24','#fff3da',{awning:'#c9843e',blade:'Brot'}),
S(-2260.7,1509,-1.02,4,'Quartierlädeli Rüebli','grocer','#3f7a48','#fff8e4',{awning:'#e08a35'}),
S(-2269.5,1494.7,-1.02,0,'Café Znünipause','cafe','#7b2d28','#fbeed3',{awning:'#a5423a'}),
S(-2277.8,1481.2,-1.02,0,'Apotheke Arnika','pharmacy','#2f7a55','#fff',{blade:'+'}),
S(-2286.3,1467.4,-1.01,0,'Coiffure Spitzenreiter','hairdresser','#3d5a73','#f6f3ea'),
S(-2250.8,1525,-1.02,0,'Buchhandlung Leseratte','books','#7a3b34','#f6ead2'),
S(-2208.9,1590.9,-1.01,0,'Blumen Gartenzaun','flowers','#5a7f3c','#fff',{awning:'#87a95c'}),
S(-2337.6,1383.7,-1.02,-14,'Velo Gegenhang','bicycles','#c9352c','#fff',{blade:'Velo'}),
S(-2337.6,1383.7,-1.02,0,'Brocki Dachboden','second-hand','#c98a2e','#2b1d10'),
S(-2337.6,1383.7,-1.02,14,'Spielwaren Gigampfi','toys','#e0a52e','#3a2414'),
S(-2643.7,831.9,-1.31,-6,'Pizzeria Bella Salita','restaurant','#b8322c','#fff8e4',{awning:'#2f6b45'}),
S(-2643.7,831.9,-1.31,6,'Physio Wadenbein','physiotherapy','#e8e4d8','#23617a'),
S(-2658.9,868,1.83,0,'Kiosk Nachtschicht','kiosk','#23407a','#f4f1e6'),
// Friesenbergstrasse and Borrweg
S(-2051,825,-2.34,0,'Chäs-Loch','cheese','#d9a62e','#33240f'),
S(-2015.2,642.2,1.39,-5,'Lavanderia Bucato','laundry','#5b8fb0','#fff'),
S(-2015.2,642.2,1.39,5,'Schneiderei Fadegrad','tailor','#5a3d63','#f5e9f7'),
S(-2141.9,889.2,.8,0,'Bäckerei Gipfelbuch','bakery','#a5662c','#fff3da',{awning:'#d9a662'}),
S(-2289.9,1305,-2.33,7,'Gartenbedarf Regenwurm','garden','#4d6b33','#f7efd8'),
// Töpferstrasse, Grubenstrasse and Uetlibergstrasse
S(-1593.2,1519,3.11,-5,'Keramik Scherbenglück','pottery','#a4552f','#fff0dc'),
S(-1593.2,1519,3.11,5,'Taverna Oliveto','restaurant','#2b5fa5','#fff',{awning:'#e8ecef'}),
S(-1656.5,1518,3.11,0,'Atelier Farbtopf','art supplies','#3b6f77','#fff'),
S(-1710,1296.4,.21,-12,'Schreinerei Hobelspan','carpenter','#8a603d','#fff3da'),
S(-1710,1296.4,.21,0,'Boulderhalle Griffig','climbing','#22343c','#f3c64a'),
S(-1710,1296.4,.21,12,'Rösterei Schwarzmaler','coffee','#2a1c16','#e4b84a',{blade:'Kaffee'}),
S(-1787.2,1331.7,-2.93,-6,'Lichtwerk Glimmer','lighting','#2a2d33','#ffe08a'),
S(-1787.2,1331.7,-2.93,6,'Mittagstisch Kantinchen','lunch','#c9563f','#fff8e4'),
S(-1818.5,1320,.22,0,'Klavierbau Halbton','piano maker','#1d1f24','#f3e6c4'),
S(-1551.6,1443.8,-1.82,0,'Bar Feierabend','bar','#4a2038','#f6d9a0'),
S(-1562.3,1504,-1.68,-4,'Uhren Fünfvorzwölf','watchmaker','#2f4a44','#e4c87a'),
S(-1562.3,1504,-1.68,4,'Kebap Yildiz','takeaway','#b8322c','#fff'),
S(-1625.2,1624.3,.74,0,'Fahrschule Rückspiegel','driving school','#1f4fa0','#fff'),
S(-1890,2173.4,.92,0,'Magenbrot Zuckerhuet','confectioner','#c24a74','#fff3e0',{awning:'#f1b8cb'}),
];

const lines=[
'Mir sind Gnosseschafter. Mir händ sogar för d Schnäggebekämpfig e Kommission.',
'Am Knabeschüüsse isch frei. Wer am Mäntig schaffet, isch nöd vo da.',
'S Drizähni fahrt bis Albisgüetli. Nachher muesch sälber.',
'Hüt gsehsch d Alpe. Das heisst, morn rägnet’s.',
'Min Garte isch chlii, aber d Zucchetti wüssed das nöd.',
'Grüezi! Ufe zum Üetli? Alles gradus, bis es weh tuet.',
'Unsere Warteliste ist länger als die Schweighofstrasse.',
'Bitte nicht klingeln, der Kater hat gerade Mittagsruhe.',
'Das Schloss Friesenberg? Oben im Wald. Es ist etwas renovationsbedürftig.',
'Everyone here owns a wheelbarrow. I think it comes with the flat.',
'I came for the fair, ate one Magenbrot, and that was three kilos ago.',
'The mountain is right behind the house. So is the excuse not to climb it.'];

export default{id:'q-friesenberg',name:'Friesenberg',x:-2746,z:1384,finds,shops,lines};
