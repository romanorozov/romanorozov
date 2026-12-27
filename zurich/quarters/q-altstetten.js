// Altstetten: the biggest quarter of the city. Twelve small scenes between station, Lindenplatz and the railwaymen's houses, the shops, and what people say.
// Scenes look to the street (+z) with their back to a wall.
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,plaque}from'./q-altstetten-figures.js';
/** a place d metres in front of a wall point with outward heading n */
const at=(x,z,n,d)=>({x:+(x+Math.sin(n)*d).toFixed(2),z:+(z+Math.cos(n)*d).toFixed(2),ry:n});
const wheel=(b,x,y,z,r,col='#a8322a')=>b.at(x,y,z,0,()=>{const n=14,rim=(q0,q1,zz,c,m)=>{for(let i=0;i<n;i++){const p=(q,k)=>[Math.cos(k/n*2*PI)*q,Math.sin(k/n*2*PI)*q],[a,c0,d,e]=[p(q0,i),p(q1,i),p(q1,i+1),p(q0,i+1)];b.face([[...a,zz],[...c0,zz],[...d,zz],[...e,zz]],c,m).face([[...e,-zz],[...d,-zz],[...c0,-zz],[...a,-zz]],c,m).face([[...c0,zz],[...c0,-zz],[...d,-zz],[...d,zz]],c,m)}};rim(r-.05,r,.03,'#2a2c2e','metal');rim(r-.085,r-.05,.02,col,'paint');for(let i=0;i<3;i++)b.at(0,0,0,0,()=>b.box(0,-r+.06,0,.025,2*r-.12,.02,col,'paint'),1,0,i*PI/3);b.sphere(0,0,.02,.04,col,'paint',5)});
const lie=(b,x,y,z,r,l,col,mat='paint',s=12)=>b.at(x,y,z,0,()=>b.cyl(0,-l/2,0,r,r,l,col,mat,s),1,0,PI/2);
const board=(b,s,x,y,z,w,h,o={})=>{b.box(x,y-h/2,z-.03,w,h,.03,o.bg||'#efe6cd','wood');b.text(s,x,y,z+.012,{size:.1,color:'#2a1c10',bg:'#efe6cd',weight:700,...o})};
const post=(b,x,z,h,col='#6d4a2d')=>b.box(x,-.5,z,.07,h+.5,.07,col,'wood');
function fox(b,x,y,z,ry){const R='#c8622a',W='#f3ead9',K='#33231c';b.at(x,y,z,ry,()=>{
  ell(b,0,.42,-.08,.12,.13,.3,R,'matte',12);ell(b,0,.4,.17,.11,.15,.13,R,'matte',10);ell(b,0,.37,.24,.07,.12,.08,W,'matte',9);
  for(const s of[-1,1])for(const q of[-.27,.17]){b.cyl(s*.065,0,q,.022,.03,.36,q<0?R:K,'matte',7);ell(b,s*.065,.02,q+.02,.028,.02,.045,K,'matte',6)}
  limb(b,[[0,.46,.18],[0,.6,.3]],.075,R);ell(b,0,.66,.33,.092,.082,.09,R,'matte',12);ell(b,0,.635,.42,.045,.036,.08,W,'matte',9);ell(b,0,.655,.41,.036,.03,.085,R,'matte',9);b.sphere(0,.655,.497,.017,'#17120f','paint',7);
  for(const s of[-1,1]){ell(b,s*.065,.63,.365,.035,.034,.04,W,'matte',7);b.at(s*.058,.72,.31,0,()=>{b.cone(0,0,0,.036,.11,R,'matte',6);b.cone(0,.07,0,.014,.045,K,'matte',6)},1,0,-s*.18);b.sphere(s*.042,.685,.405,.013,'#17120f','paint',7)}
  b.tube([[0,.45,-.34],[.05,.36,-.5],[.1,.24,-.66]],.075,R,'matte',8,true);ell(b,.1,.24,-.66,.08,.085,.1,R,'matte',8);ell(b,.115,.19,-.75,.055,.06,.075,W,'matte',8)})}
function gnome(b,x,y,z,ry,col,hat='#c22f28',o={}){b.at(x,y,z,ry,()=>{for(const s of[-1,1])ell(b,s*.06,.035,.05,.05,.04,.085,'#3a2a20','matte',7);
  b.lathe(0,.03,0,[[0,0],[.12,.01],[.135,.1],[.11,.22],[.06,.29]],col,'matte',7);b.cyl(0,.11,0,.139,.137,.03,'#2c2320','matte',7);b.box(0,.108,.135,.045,.036,.012,'#d9b04a','gold');
  ell(b,0,.35,.01,.075,.08,.075,'#e2ab8a','matte',6);b.sphere(0,.345,.09,.024,'#d98d72','matte',5);for(const s of[-1,1]){b.sphere(s*.03,.37,.077,.009,'#1c1512','paint',5);const q=o.up&&s>0?[.17,.5,.05]:[s*.1,.16,.12];b.tube([[s*.08,.27,0],q],.032,col,'matte',4);b.sphere(...q,.03,'#e2ab8a','matte',4)}
  b.lathe(0,.17,.055,[[0,0],[.045,.05],[.07,.12],[.045,.16]],'#f3efe4','matte',6);b.cyl(0,.4,0,.088,.084,.03,hat,'matte',7).cone(0,.43,-.005,.082,.24,hat,'matte',7)})}

const finds=[
{id:'altstetten-goldschale',title:'Mind the bowl',caption:'In October 1906 a track worker’s pickaxe hit something hard in Altstetten: a Bronze Age bowl of 907 grams of gold. It is in the Landesmuseum now.',hint:'Near the station somebody is digging, and something in the hole is much too shiny.',...at(-3834.4,-1885.5,1.16,2.6),r:9,build(kit){const b=make(kit),r=kit.rng('gold');
  // spoil heap with a ring of earth around the hole
  for(let i=0;i<26;i++){const a=i/26*PI*2,q=.95+r()*.16;ell(b,Math.cos(a)*q*1.15,.02+r()*.04,.55+Math.sin(a)*q*.72,.2+r()*.09,.11+r()*.09,.17+r()*.06,['#6d4f35','#7b5b3d','#5d432d'][i%3],'matte',6)}
  b.cyl(0,.015,.55,1.0,1.0,.03,'#3f2d1f','matte',20);ell(b,-1.6,.05,-.3,.75,.62,.55,'#6d4f35','matte',9);
  // the bowl, tipped towards the street: bosses in rows, plain moons and animals left out
  b.at(.05,.2,.6,0,()=>{b.lathe(0,0,0,[[0,0],[.12,.012],[.22,.07],[.285,.17],[.3,.27],[.31,.28],[.29,.27],[.27,.17],[.2,.085],[0,.03]],'#f0bb3a','gold',28);for(const[y,q,n]of[[.09,.243,18],[.15,.278,20],[.21,.296,20]])for(let i=0;i<n;i++){const a=(i+(y*50%2)/2)/n*PI*2;b.sphere(Math.cos(a)*q,y,Math.sin(a)*q,.0135,'#ffd765','gold',4)}},1,-.5);
  person(b,-.72,0,-.35,.75,{coat:'#e8e1cf',legs:'#4a4336',hat:'felt',hatCol:'#3d3529',beard:'#54381f',nod:.35,hands:[[-.3,1.62,.05],[.12,1.02,.32]]});b.box(-.72,1.05,-.13,.09,.34,.02,'#5b4028');
  b.at(1.0,.0,-.2,-.5,()=>{b.at(0,0,0,0,()=>{b.cyl(0,0,0,.022,.026,1.05,'#a9814f','wood',8);b.tube([[-.36,.92,0],[-.17,1.02,0],[0,1.05,0],[.17,1.02,0],[.36,.92,0]],.03,'#6c7276','metal',7,true)},1,-.18)});
  for(const z of[-.75,-.95])b.box(0,.12,z,4,.08,.05,'#8b8f91','metal');for(let i=0;i<7;i++)b.box(-1.8+i*.6,0,-.85,.2,.12,.62,'#5a402b','wood');
  post(b,1.75,.25,1.1);board(b,'1906\nVORSICHT\nGOLD',1.75,1.12,.32,.62,.5,{size:.125});return b}},

{id:'altstetten-broetlibahn',title:'Last call for buns',caption:'On 7 August 1847 Switzerland’s first railway line opened from Zurich to Baden, right through Altstetten. It is still named after Baden’s pastries, the Spanisch Brötli.',hint:'A very small locomotive has stopped on Altstetterstrasse. It smells of butter.',...at(-3852.7,-1769.7,-1.66,4.6),r:9,build(kit){const b=make(kit),G='#2f5f46',K='#26282a',B='#c9a049';
  for(const z of[-.42,.42])b.box(0,.1,z,4.6,.07,.05,'#8b8f91','metal');for(let i=0;i<8;i++)b.box(-2.1+i*.6,-.12,0,.2,.22,1.25,'#5a402b','wood');
  b.at(-.75,.17,0,0,()=>{b.box(0,.4,0,1.95,.12,.7,K,'paint');lie(b,-.1,.86,0,.31,1.4,G);for(const x of[-.75,-.35,.1,.5])lie(b,x,.86,0,.318,.035,B,'gold');lie(b,-.86,.86,0,.3,.13,K);b.cyl(-.72,1.1,0,.085,.1,.72,K,'paint',14).lathe(-.72,1.8,0,[[.085,0],[.15,.1],[.16,.14],[.1,.15]],B,'gold',14);
   b.dome(-.05,1.14,0,.16,B,'gold',14,1.3).box(.78,.5,0,.5,.62,.66,G,'paint').dome(.78,1.12,0,.26,B,'gold',14,1);
   for(const s of[-1,1]){wheel(b,.28,.41,s*.44,.41);wheel(b,-.35,.25,s*.44,.25);wheel(b,-.88,.25,s*.44,.25);b.at(0,0,s*.52,0,()=>b.box(-.33,.38,0,1.2,.05,.03,'#b9bec0','metal'));lie(b,-.82,.46,s*.45,.09,.3,K)}
   for(const s of[-1,1])lie(b,-1.08,.5,s*.22,.07,.14,'#6d4a2d','wood',10);[[-.68,2.15,.1],[-.5,2.36,.15],[-.2,2.56,.19],[.18,2.72,.22]].forEach(p=>ell(b,p[0],p[1],0,p[2]*1.25,p[2],p[2],'#eceae4','matte',9))});
  b.at(1.45,.17,0,0,()=>{b.box(0,.38,0,1.15,.1,.78,'#8c2f26','paint');for(const s of[-1,1]){b.box(0,.48,s*.37,1.15,.22,.04,'#a63a2e','paint').box(s*.56,.48,0,.04,.22,.74,'#a63a2e','paint');for(const x of[-.34,.34])wheel(b,x,.22,s*.44,.22,'#e6dcc4')}
   for(let i=0;i<12;i++)b.at(-.42+(i%6)*.168,.66+Math.floor(i/12)*.09,-.2+(Math.floor(i/6)%2)*.36+(i>11?.03:0),i*.7,()=>{b.box(0,0,0,.15,.085,.15,i%3?'#d9984a':'#c98238');b.box(0,.085,0,.09,.012,.09,'#f0c47c')})});
  board(b,'Spanisch Brötli',1.45,.79,.42,1.0,.18,{size:.115,color:'#8c1a12'});
  person(b,.35,0,1.15,.1,{coat:'#26384f',legs:'#26384f',hat:'felt',hatCol:'#26384f',beard:'#6a4a30',hands:[[-.3,1.6,.12],[.3,1.02,.16]]});b.cyl(-.3,1.62,1.27,.016,.016,.3,'#a9814f','wood',7).at(-.3,2.0,1.29,0,()=>b.at(0,0,0,0,()=>b.cyl(0,0,0,.14,.14,.02,'#c8322a','paint',16),1,PI/2));
  pigeon(b,1.0,0,1.05,2.4);pigeon(b,1.5,0,1.25,-2.2,'#9a8d84');return b}},

{id:'altstetten-bahnhofstrasse',title:'The other Bahnhofstrasse',caption:'Altstetterstrasse used to be called Bahnhofstrasse. Zurich already had one of those, with better watches.',hint:'On Altstetterstrasse a man on a ladder is changing his address.',...at(-3873.1,-1680.5,1.63,.06),r:9,build(kit){const b=make(kit);
  const sign=(t,x,y,z,rz=0)=>b.at(x,y,z,0,()=>{b.box(0,-.17,0,1.95,.34,.03,'#f4f1e6','paint').box(0,-.15,.012,1.9,.3,.03,'#1d4a94','paint');b.text(t,0,0,.034,{size:.2,color:'#ffffff',bg:'#1d4a94',weight:700})},1,0,rz);
  sign('Altstetterstrasse',.72,2.75,.05);b.at(-.72,0,.75,0,()=>{for(const s of[-1,1])b.box(s*.22,-.3,0,.05,3.25,.07,'#b08a55','wood');for(let i=0;i<9;i++)b.box(0,.2+i*.3,0,.42,.035,.045,'#c49d63','wood')},1,-.2);
  // he stands on the fourth rung, looking down at the street
  person(b,-.72,1.12,.82,.35,{coat:'#d9702a',legs:'#33465c',hat:'wool',hatCol:'#1d4a94',beard:'#8a6a48',nod:.18,hands:[[-.28,.95,.16],[.42,1.52,-.38]]});b.box(-.98,1.98,1.05,.05,.24,.05,'#a9814f','wood').box(-.98,2.2,1.05,.2,.08,.08,'#55595c','metal');
  sign('Bahnhofstrasse',1.05,.62,.5,.22);b.at(1.9,0,.95,-.6,()=>{b.box(0,0,0,.52,.24,.26,'#b8322c','paint').box(0,.24,0,.54,.03,.28,'#8d2620','paint');b.tube([[-.16,.26,0],[-.14,.38,0],[.14,.38,0],[.16,.26,0]],.014,'#d9dcdc','metal',6)});cat(b,.55,0,1.05,.35,'#4c4744');return b}},

{id:'altstetten-abstimmung',title:'1,730 to 185',caption:'Altstetten voted to join the city by 1,730 to 185, and has belonged to Zurich since 1 January 1934. One of the 185 would like a recount.',hint:'On Pfarrhausstrasse two ballot boxes are still open.',...at(-3911,-1505.6,-.28,1.5),r:8,build(kit){const b=make(kit),r=kit.rng('urne');table(b,0,.45,2.3,.75,.78);b.box(0,.05,.84,2.24,.68,.02,'#1d4a94').box(0,.05,.856,2.24,.3,.012,'#f4f1e6');
  for(const[x,t,n]of[[-.62,'JA',1],[.62,'NEIN',0]]){b.box(x,.78,.45,.62,.46,.42,'#7a5233','wood').box(x,1.24,.45,.66,.035,.46,'#5d3d25','wood').box(x,1.276,.45,.3,.006,.05,'#17120f');b.text(t,x,1.02,.665,{size:.2,color:'#f4f1e6',bg:'#7a5233',weight:700});if(n)for(let i=0;i<34;i++)b.at(x-.5+r()*1.0,.0+(i<18?.785:1.278)+i%6*.006,.24+r()*.44,r()*3,()=>b.box(0,0,0,.13,.006,.09,'#f6f2e8'));for(let i=0;i<(n?22:2);i++)b.at(x+(r()-.5)*1.2,.01+i*.002,1.1+r()*.35,r()*3,()=>b.box(0,0,0,.13,.006,.09,'#f6f2e8'))}
  person(b,1.42,0,.75,-.5,{coat:'#4b4f45',legs:'#3a3632',hat:'felt',hatCol:'#30382c',beard:'#e9e5da',hair:'#e9e5da',hands:[[-.32,1.36,.3],[.24,1.12,.2]]});b.at(1.0,1.42,1.15,-.3,()=>{b.box(0,0,0,.2,.14,.008,'#f6f2e8');b.text('NEIN!',0,.07,.008,{size:.062,color:'#a81e28',bg:'#f6f2e8',weight:700})});
  person(b,-.05,0,-.15,0,{coat:'#5d3b4a',hair:'#6a4426',nod:.1,hands:[[-.42,.86,.4],[.2,.86,.4]]});for(const s of[-1,1])post(b,s*1.2,-.3,2.5);board(b,'Altstetten zu Zürich?',0,2.28,-.24,2.5,.42,{size:.23,color:'#1d4a94'});return b}},

{id:'altstetten-vermesser',title:'747 hectares and one tape measure',caption:'Altstetten is the largest quarter of Zurich, and its western end. The surveyor began in good spirits.',hint:'South of Lindenplatz, a yellow tape is going nowhere fast.',...at(-3888.7,-1473,-1.98,4),r:8,build(kit){const b=make(kit),Y='#f0c52e',O='#ee7422';
  // the tape: loops and loops of it
  const P=[];for(let i=0;i<=64;i++){const a=i*.42,q=.75-.007*i;P.push([.35+Math.cos(a)*q*(1+.15*Math.sin(i)),.03+i*.0045+.03*Math.sin(i*1.7),1.0+Math.sin(a)*q*.62])}for(let i=0;i<64;i++){const p=P[i],q=P[i+1],u=[p[0],p[1]+.05,p[2]],v=[q[0],q[1]+.05,q[2]];b.face([p,q,v,u],Y).face([q,p,u,v],'#f7d95c')}
  person(b,.35,.1,.85,.1,{sit:true,coat:O,legs:'#33465c',hair:'#6a4426',nod:.42,hands:[[-.09,.98,.25],[.09,.98,.25]]});b.box(.35,0,.82,.42,.52,.36,'#e8e1cf','wood');b.at(.35,.1,.85,.1,()=>{for(const y of[.66,.84])b.cyl(0,y,0,.196,.188,.045,'#e6ecd0','paint',10)});ell(b,.36,1.42,.87,.16,.12,.15,'#f4f1e6','paint',10);
  // tripod and theodolite
  b.at(-1.0,0,.5,0,()=>{for(let i=0;i<3;i++){const a=i/3*PI*2+.5;b.tube([[Math.cos(a)*.42,0,Math.sin(a)*.42],[Math.cos(a)*.05,1.3,Math.sin(a)*.05]],.024,Y,'wood',6)}b.cyl(0,1.28,0,.1,.1,.05,'#55595c','metal',12).box(0,1.33,0,.22,.09,.16,'#2f5f46','paint');for(const s of[-1,1])b.box(s*.1,1.42,0,.03,.22,.1,'#2f5f46','paint');b.at(0,1.55,0,.3,()=>b.at(0,0,0,0,()=>b.cyl(0,-.15,0,.045,.055,.32,'#26282a','paint',12),1,PI/2))});
  for(let i=0;i<8;i++)b.box(1.45,i*.28,.3,.07,.28,.03,i%2?'#f4f1e6':'#c8322a','paint');post(b,-2.35,.15,1.3);board(b,'Gemessen: 3 ha\nFehlt noch: 744 ha',-2.35,1.36,.22,1.32,.42,{size:.12});pigeon(b,1.15,0,1.45,-.6);return b}},

{id:'altstetten-samstagsmarkt',title:'Saturday on Lindenplatz',caption:'Every Saturday there is a market on Lindenplatz, the quarter’s own village square. The dog is in charge of the cheese.',hint:'A green and white awning on the square where tram and gossip stop.',x:-3917,z:-1541,ry:1.0,r:10,build(kit){const b=make(kit),r=kit.rng('markt');
  for(const s of[-1,1])b.cyl(s*1.45,-.3,-.5,.03,.03,2.85,'#4b5a50','metal',8).cyl(s*1.45,-.3,.62,.03,.03,2.45,'#4b5a50','metal',8);
  for(let i=0;i<12;i++){const x=-1.62+i*.27,c=i%2?'#f3efe2':'#2f7a4a';b.face([[x,2.12,1.0],[x+.27,2.12,1.0],[x+.27,2.6,-.65],[x,2.6,-.65]],c).face([[x+.27,2.1,1.0],[x,2.1,1.0],[x,2.58,-.65],[x+.27,2.58,-.65]],c).box(x+.135,1.94,1.01,.27,.19,.015,c)}
  b.box(0,.7,.15,2.9,.05,.95,'#8d683f','wood').box(0,.05,.6,2.86,.65,.02,'#2f7a4a').box(0,.7,-.6,2.9,.04,.02,'#5d3d25');for(const s of[-1,1])b.box(s*1.35,-.2,.15,.08,.9,.85,'#6f5030','wood');
  [['#c9392c',.05],['#e58a2a',.045],['#7fa83a',.055],['#e9d24c',.05]].forEach(([c,q],k)=>{const x=-1.12+k*.52;b.at(x,.78,.3,0,()=>{crate(b,0,0,0,.47,.17,.5);for(let i=0;i<16;i++)ell(b,-.165+(i%4)*.11,.12+r()*.025,-.17+Math.floor(i/4)*.115,q*1.2,q,q*1.1,c,'matte',5)},1,.25)});
  // the cheese end, with half an Emmentaler
  b.box(1.08,.75,.3,.6,.03,.5,'#c49d63','wood');b.cyl(1.0,.78,.2,.18,.18,.14,'#e0b34e','matte',18).cyl(1.24,.78,.36,.1,.1,.09,'#efe2b8','matte',14);for(let i=0;i<5;i++)b.sphere(1.0+Math.sin(i*1.1-1.4)*.176,.82+(i%3)*.035,.2+Math.cos(i*1.1-1.4)*.176,.017,'#9c6c22','matte',5);
  person(b,-.3,0,-.42,.1,{coat:'#8c2f3a',apron:'#e8e4d4',hair:'#b9b2a6',scarf:'#d9b04a',hands:[[-.38,.98,.36],[.32,1.35,.25]]});b.at(.02,1.4,-.18,0,()=>{for(let i=0;i<3;i++)b.at(0,0,0,0,()=>b.lathe(0,-.2,0,[[.002,0],[.022,.12],[.026,.18]],'#e58a2a','matte',7),1,.1,(i-1)*.3);ell(b,0,.05,0,.07,.09,.05,'#4f8a35','leaf',7)});
  // the dog and the cheese
  b.at(1.22,0,1.22,PI*.88,()=>{const D='#e8ddc8',N='#8a5a34';ell(b,0,.2,-.06,.12,.17,.17,D,'matte',10);ell(b,0,.33,.05,.1,.17,.1,D,'matte',9);for(const s of[-1,1]){b.cyl(s*.055,0,.1,.024,.028,.26,D,'matte',7);ell(b,s*.055,.02,.13,.032,.022,.05,D,'matte',6)}ell(b,0,.56,.09,.085,.08,.09,D,'matte',10);ell(b,0,.535,.18,.045,.04,.065,D,'matte',8);b.sphere(0,.555,.243,.018,'#1c1512','paint',7);for(const s of[-1,1]){ell(b,s*.085,.54,.06,.025,.075,.04,N,'matte',7);b.sphere(s*.036,.59,.163,.012,'#1c1512','paint',5)}b.cyl(0,.43,.06,.082,.088,.03,'#c8322a','paint',10);b.tube([[0,.12,-.2],[.05,.16,-.34],[.09,.3,-.4]],.025,N,'matte',6,true)});
  board(b,'Rüebli  2.80\nÖpfel  3.60\nHund  nöd z ha',-.6,.36,.65,1.0,.5,{size:.115,color:'#f4f1e6',bg:'#26352c'});return b}},

{id:'altstetten-pfandhaus',title:'One village, slightly used',caption:'The Habsburgs got Altstetten in 1173 and later pawned it, being short of cash. In 1432 it came to Zurich.',hint:'In a shop window on Badenerstrasse: a church, six houses and a price tag.',...at(-3912.9,-1600.1,-.24,.05),r:8,build(kit){const b=make(kit),W='#31493d',G='#c9a049';b.box(0,-.6,.4,2.7,1.4,.8,W,'wood').box(0,.8,.06,2.5,1.55,.06,'#e9d9b0');for(const s of[-1,1])b.box(s*1.3,.8,.4,.1,1.55,.8,W,'wood');b.box(0,2.35,.42,2.86,.44,.92,W,'wood').box(0,2.3,.4,1.8,.03,.12,'#ffd79a','light');b.text('PFANDHAUS HABSBURG',0,2.57,.895,{size:.2,color:'#ecc96a',bg:W,font:'Georgia',weight:700});
  // the village on its green cushion
  b.box(0,.8,.42,2.3,.08,.62,'#8c2230').box(0,.88,.42,1.95,.05,.5,'#6d9a48');const house=(x,z,ry,w,c,t='#9a4630')=>b.at(x,.93,z,ry,()=>{b.box(0,0,0,w,.17,.15,c).gable(0,.17,0,w,.11,.15,t,'tile',.02,c);for(const s of[-1,0,1])b.box(s*w*.28,.07,.077,.026,.04,.006,'#33424c')});
  house(-.75,.38,.2,.26,'#efe4c8');house(-.42,.52,-.15,.24,'#e2c79a');house(-.4,.28,.1,.22,'#f1ead8');house(.38,.3,-.2,.26,'#d9b98a');house(.42,.55,.15,.22,'#efe4c8');house(.76,.4,-.3,.25,'#e8d3b0');
  b.box(-.03,.93,.38,.34,.2,.17,'#f6f1e3').gable(-.03,1.13,.38,.34,.14,.17,'#8a4632','tile',.02,'#f6f1e3').box(.2,.93,.38,.13,.4,.13,'#f6f1e3').cone(.2,1.33,.38,.1,.34,'#8a4632','tile',4).sphere(.2,1.69,.38,.016,G,'gold',7);b.tube([[-.95,.936,.6],[-.3,.936,.64],[.1,.936,.58],[.95,.936,.62]],.018,'#d9c79a','matte',5,true);for(let i=0;i<9;i++){const x=-.9+i*.225,z=.22+(i%2)*.02;b.cyl(x,.93,z,.006,.008,.06,'#5d3d25').at(x,1.03,z,0,()=>ell(b,0,0,0,.042,.055,.042,'#4a7a35','leaf',6))}
  b.tube([[.26,1.2,.46],[.4,1.12,.7],[.42,1.04,.8]],.006,'#e8e1cf','matte',4);b.at(.45,.86,.835,.0,()=>{b.box(0,0,0,.58,.2,.012,'#f6f2e2');b.text('Altstetten\nguter Zustand',0,.1,.012,{size:.068,color:'#8c1a12',bg:'#f6f2e2',font:'Georgia',weight:700})});
  // three golden balls, and a duke counting on his fingers
  b.tube([[1.36,2.95,.05],[1.36,2.95,1.0]],.022,'#26282a','metal',6);for(const[z,y]of[[.45,2.68],[.95,2.68],[.7,2.45]]){b.cyl(1.36,y,z,.006,.006,2.95-y,'#26282a','metal',4).sphere(1.36,y,z,.11,G,'gold',14)}
  person(b,-1.75,0,1.0,.65,{coat:'#a3262c',legs:'#3a2a3a',beard:'#7a5230',hair:'#7a5230',nod:.25,hands:[[-.1,1.08,.28],[.12,1.06,.3]]});b.at(-1.75,1.76,1.0,.65,()=>{b.cyl(0,0,0,.112,.118,.06,G,'gold',14);for(let i=0;i<7;i++){const a=i/7*PI*2;b.cone(Math.sin(a)*.105,.05,Math.cos(a)*.105,.028,.09,G,'gold',5)}});b.at(-1.75,0,1.0,.65,()=>b.lathe(0,.3,-.05,[[.27,0],[.22,.55],[.2,1.02]],'#f0ead8','matte',12));cat(b,1.75,0,.6,-.3,'#d8d2c6');return b}},

{id:'altstetten-katzenleiter',title:'Third floor, no lift',caption:'Half of Altstetten’s cats have their own staircase. This one has forgotten why she came down.',hint:'Eisenbahnerstrasse: look for the smallest stairs in the street.',...at(-3601.5,-1803.7,1.33,.06),r:8,build(kit){const b=make(kit),W='#b08a55';
  const run=(x0,y0,x1,y1,z)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0)/.16),a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>{b.box(0,-.02,0,L,.03,.24,W,'wood');for(let i=1;i<n;i++)b.box(-L/2+i*L/n,.01,0,.025,.025,.23,'#7a5233','wood')},1,0,a)};
  const land=(x,y,z)=>{b.box(x,y-.04,z,.5,.04,.36,'#8d683f','wood');b.tube([[x,y-.04,z+.12],[x,y-.34,z-.2]],.016,'#4b5a50','metal',6)};
  run(-1.5,.02,1.2,1.2,.26);land(1.45,1.2,.24);run(1.2,1.25,-1.1,2.35,.26);land(-1.35,2.35,.24);run(-1.1,2.4,.75,3.3,.26);land(1.0,3.3,.24);
  b.box(1.0,3.3,.02,.42,.5,.05,'#f4f1e6','paint').box(1.0,3.34,.045,.32,.4,.02,'#33302c');b.at(1.0,3.7,.07,0,()=>b.box(0,-.4,0,.3,.38,.015,'#c9cfd0','paint'),1,-.5);
  b.at(.35,.79,.26,-PI/2+.3,()=>cat(b,0,.03,0,0,'#c98241'));cat(b,1.45,1.2,.28,.2,'#4c4744',{lie:true});cat(b,-1.35,2.35,.28,.4,'#e6ded0');cat(b,-1.95,0,.7,.5,'#8d8172');
  b.box(-1.95,-.2,.22,.5,.42,.34,'#a5563c','stone');for(let i=0;i<9;i++)ell(b,-2.12+(i%3)*.17,.3+(i%2)*.07,.14+Math.floor(i/3)*.09,.08,.1,.07,i%2?'#4a7a35':'#5f9042','leaf',6);for(let i=0;i<5;i++)b.sphere(-2.12+i*.085,.42+(i%2)*.05,.3,.032,'#d5394a','matte',6);
  plaque(b,'Treppenhaus K. Büsi\nBitte Pfoten abputzen',-2.85,1.45,.03,{size:.085});return b}},

{id:'altstetten-waschplan',title:'The laundry treaty',caption:'Tuesday is Frau Keller’s washing day. It has been since 1974. These are not Frau Keller’s socks.',hint:'On Eisenbahnerstrasse a washing line has become a border.',...at(-3614.1,-1753.7,1.33,3),r:8,build(kit){const b=make(kit),r=kit.rng('wasch');for(const s of[-1,1]){b.cyl(s*1.9,-.4,0,.035,.035,2.5,'#5c6f68','metal',8).box(s*1.9,2.05,0,.05,.05,.7,'#5c6f68','metal')}for(const z of[-.3,.3])b.tube([[-1.9,2.08,z],[-.9,2.0,z],[0,1.97,z],[.9,2.0,z],[1.9,2.08,z]],.007,'#e8e4d8','matte',4);
  const peg=(x,y,z)=>b.box(x,y-.03,z+.012,.018,.075,.03,'#d9b04a','wood'),cloth=(pts,z,c)=>{b.slab(pts,z,.014,c,'matte')};
  // the sheet, shirts in the back, socks in front
  cloth([[-1.75,2.03],[-.55,1.97],[-.52,1.0],[-1.78,1.05]],-.3,'#dfe9f0');for(const x of[-1.7,-1.15,-.6])peg(x,2.0,-.3);
  for(const[x,c]of[[.0,'#c9574a'],[.95,'#4f7fa8']]){cloth([[x-.2,1.98],[x-.44,1.76],[x-.34,1.64],[x-.22,1.74],[x-.23,1.25],[x+.23,1.25],[x+.22,1.74],[x+.34,1.64],[x+.44,1.76],[x+.2,1.98],[x+.07,1.93],[x-.07,1.93]],-.3,c);for(let i=0;i<4;i++)b.sphere(x,1.85-i*.14,-.285+.01,.012,'#f4f1e6','paint',5);peg(x-.17,1.98,-.3);peg(x+.17,1.98,-.3)}
  ['#e58a2a','#2f7a4a','#d5394a','#5a4d9a','#e9d24c','#2f8f9a','#e58a2a'].forEach((c,i)=>{const x=.12+i*.26,y=1.98+(i>3?.02:0);cloth([[x-.045,y],[x+.045,y],[x+.045,y-.22],[x+.12,y-.27],[x+.11,y-.32],[x-.03,y-.32],[x-.045,y-.27]],.3,c);b.box(x,y-.07,.303,.092,.025,.018,'#f4f1e6');peg(x,y,.3)});
  person(b,-1.0,0,.75,.9,{coat:'#7a4a7c',legs:'#7a6a5a',apron:'#e9e0c8',hair:'#d8d3c8',hands:[[-.25,1.05,.12],[.2,1.45,.38]]});ell(b,-1.03,1.77,.69,.07,.065,.07,'#d8d3c8','matte',8);
  person(b,1.0,0,.85,-.9,{coat:'#3f8f7a',legs:'#33465c',hair:'#2a1c14',beard:'#2a1c14',nod:.2,hands:[[-.3,1.38,.18],[.3,1.38,.18]]});
  b.at(.0,0,1.05,.2,()=>{b.lathe(0,0,0,[[.0,0],[.22,.01],[.29,.28],[.3,.29],[.27,.28],[.2,.04],[0,.04]],'#e2d3a8','wood',14);for(let i=0;i<9;i++)ell(b,-.13+(i%3)*.13,.24+r()*.05,-.12+Math.floor(i/3)*.12,.09,.06,.08,['#f4f1e6','#c9574a','#4f7fa8','#e9d24c'][i%4],'matte',6)});
  b.at(-1.9,1.2,.05,0,()=>board(b,'WASCHPLAN\nDi: Keller\nMi: Keller\nDo: Keller',0,.05,.02,.62,.56,{size:.1,color:'#1d3a6a',bg:'#f6f2e2'}));return b}},

{id:'altstetten-fuchs',title:'Paper goes out on Tuesdays',caption:'City foxes know the collection calendar better than their neighbours do.',hint:'By the bins on Saumackerstrasse, late guests are reading the label.',...at(-3698.7,-1742.6,1.32,1.4),r:8,build(kit){const b=make(kit);
  const box=(x,c,t,open)=>b.at(x,0,-.2,0,()=>{b.prism([[-.24,-.24],[.24,-.24],[.24,.24],[-.24,.24]],.1,.88,c,'paint');b.box(0,.94,0,.55,.05,.55,c,'paint');b.at(0,1.0,-.27,0,()=>b.box(0,0,.28,.57,.05,.58,c,'paint'),1,open?-1.2:0);for(const s of[-1,1])b.at(s*.2,.1,-.24,0,()=>b.at(0,0,0,0,()=>b.cyl(0,-.03,0,.1,.1,.06,'#26282a','matte',12),1,0,PI/2));b.box(0,.45,.245,.36,.3,.01,'#f4f1e6');b.text(t,0,.6,.254,{size:.082,color:'#26282a',bg:'#f4f1e6',weight:700})});
  box(-1.15,'#4b5257','Kehricht',false);box(-.45,'#4f8a3c','Bio',true);b.box(-.45,.985,-.2,.4,.01,.4,'#3a2a1e');ell(b,-.5,1.02,-.2,.12,.07,.1,'#e58a2a','matte',7);b.at(-.35,1.04,-.12,.4,()=>b.box(0,0,0,.16,.03,.1,'#e9d9a0'));
  // the neat Swiss paper bundles
  for(const[x,z,ry,h]of[[.35,-.2,.08,.3],[.4,-.18,-.1,.27]])b.at(x,h===.27?.305:0,z,ry,()=>{for(let i=0;i<7;i++)b.box((i%2)*.008,i*h/7,0,.42,h/7-.004,.32,i%2?'#e6e0d2':'#d6cfbf');b.box(0,-.002,0,.434,h+.006,.012,'#b3563c').box(0,-.002,0,.012,h+.006,.334,'#b3563c')});
  fox(b,.1,0,.75,-.9);b.at(1.15,0,.35,-.7,()=>{fox(b,0,0,0,0)},.72);
  post(b,1.6,-.35,1.4);board(b,'ALTPAPIER\nDienstag, 7 Uhr\nBitte gebündelt',1.6,1.35,-.28,.92,.5,{size:.105,color:'#f4f1e6',bg:'#23407a'});
  for(let i=0;i<4;i++)b.at(-.75+i*.12,.01,.55+i%2*.14,i,()=>b.box(0,0,0,.09,.012,.05,['#e9d24c','#f4f1e6','#c98241','#e9d24c'][i]));return b}},

{id:'altstetten-fondue',title:'He who loses his bread',caption:'… buys the next bottle. House rules, whatever the weather. The bread has been in there since quarter past seven.',hint:'On Baslerstrasse somebody is stirring a pot on a very low balcony.',...at(-3805.7,-1783.5,-.48,.06),r:8,build(kit){const b=make(kit);b.box(0,.62,.75,3.0,.14,1.5,'#cfc8b8','stone');for(const s of[-1,1])b.box(s*1.2,-.8,.7,.18,1.42,1.2,'#bdb5a4','stone');
  b.at(0,.76,0,0,()=>{for(let i=0;i<=14;i++)b.cyl(-1.45+i*2.9/14,0,1.44,.011,.011,.62,'#3a5a4c','metal',5);b.box(0,.62,1.44,2.98,.04,.06,'#3a5a4c','metal');for(const s of[-1,1]){b.box(s*1.46,.62,.75,.05,.04,1.4,'#3a5a4c','metal');for(let i=0;i<5;i++)b.cyl(s*1.46,0,.15+i*.28,.011,.011,.62,'#3a5a4c','metal',5)}
   b.cyl(0,0,.72,.045,.06,.74,'#5d3d25','wood',10).cyl(0,.72,.72,.46,.46,.045,'#7a5233','wood',22).cyl(0,.766,.72,.36,.36,.006,'#c8322a','matte',20);
   b.cyl(0,.77,.72,.05,.06,.05,'#26282a','metal',10).cone(0,.82,.72,.026,.06,'#ffb545','light',7);for(let i=0;i<3;i++){const a=i*PI*2/3;b.cyl(Math.cos(a)*.12,.77,.72+Math.sin(a)*.12,.008,.008,.13,'#26282a','metal',5)}b.lathe(0,.9,.72,[[0,0],[.13,.0],[.18,.06],[.175,.14],[.155,.14],[.15,.1],[0,.1]],'#b8452f','paint',18).cyl(0,1.0,.72,.15,.15,.012,'#f2d67a','matte',16);b.tube([[.16,.98,.72],[.3,1.02,.72],[.4,1.04,.72]],.018,'#b8452f','paint',6);
   for(const s of[-1,1]){b.box(s*.88,0,.6,.42,.46,.42,'#8d683f','wood');glass(b,s*.33,.77,.95)}
   person(b,-.88,0,.6,PI/2-.25,{sit:true,coat:'#b8322c',legs:'#33465c',hat:'wool',scarf:'#f1ece0',hands:[[-.2,.9,.3],[.12,1.12,.5]]});person(b,.88,0,.6,-PI/2+.25,{sit:true,coat:'#2f5f7a',legs:'#4a4038',hair:'#a5602c',scarf:'#d9b04a',nod:.35,hands:[[-.12,1.12,.5],[.2,.9,.3]]});
   for(const s of[-1,1])b.tube([[s*.4,1.2,.62],[s*.08,1.0,.72]],.006,'#d9dcdc','metal',4);b.box(-.09,1.0,.74,.045,.045,.045,'#d9a65a');for(const[x,y]of[[.02,1.24],[-.05,1.42],[.05,1.62]])ell(b,x,y,.7,.05,.07,.04,'#f4f2ec','matte',6);
   b.lathe(.12,.77,.98,[[.04,0],[.04,.2],[.014,.27],[.014,.33]],'#3f6b3a','paint',10).box(.12,.84,1.02,.055,.07,.006,'#f4f1e6');b.at(-.2,.77,1.0,.4,()=>{b.lathe(0,0,0,[[.06,0],[.13,.05],[.125,.05],[0,.02]],'#c49d63','wood',12);for(let i=0;i<7;i++)b.box(-.06+(i%3)*.055,.03+(i>4?.035:0),-.04+(i%2)*.06,.045,.045,.045,'#d9a65a')});
   for(let i=0;i<9;i++)ell(b,-1.2+i*.3,.68,1.44,.12,.075,.09,i%2?'#4a7a35':'#3d6a30','leaf',6);for(let i=0;i<12;i++)b.sphere(-1.28+i*.23,.72+(i%3)*.018,1.5,.034,i%4?'#d5394a':'#f3d9dc','matte',6);b.tube([[-1.4,2.0,.1],[-.7,1.85,.12],[0,1.8,.12],[.7,1.85,.12],[1.4,2.0,.1]],.006,'#26282a','matte',4);for(let i=0;i<9;i++)b.sphere(-1.2+i*.3,1.78+Math.pow((i-4)/4,2)*.13,.12,.03,'#ffd27a','light',7)});return b}},

{id:'altstetten-zwerge',title:'Annual general meeting',caption:'Item 4: the hedge. Item 5: who moved Ruedi? Allotment gnomes meet once a year, and the minutes run to forty pages.',hint:'On Saumackerstrasse eleven red hats are in session. Do not raise your hand.',...at(-3749,-1550.9,1.32,3.2),r:7,build(kit){const b=make(kit),C=['#2f5f7a','#4f8a3c','#7a4a7c','#c98a2a','#3f8f7a','#8c4a3a'];
  b.box(0,-.2,.35,3.4,.26,2.3,'#6d4f35').box(0,.06,.35,3.32,.025,2.22,'#6f9d46');for(let i=0;i<17;i++){const x=-1.68+i*.21;b.box(x,.02,-.78,.1,.62,.025,'#f1ece0','wood').cone(x,.64,-.78,.07,.07,'#f1ece0','wood',4)}for(const y of[.18,.48])b.box(0,y,-.8,3.45,.05,.02,'#e2dccb','wood');
  b.at(0,.085,0,0,()=>{// chair's table: half a log, with a bell made of a flowerpot
   b.box(0,.14,-.38,1.3,.05,.26,'#a9814f','wood');for(const s of[-1,1])b.cyl(s*.5,0,-.38,.06,.07,.14,'#7a5233','wood',8);gnome(b,0,.06,-.58,0,'#a3262c');gnome(b,-.42,.03,-.58,.1,C[0],'#2f5f7a');gnome(b,.42,.03,-.58,-.1,C[1]);b.box(-.4,.19,-.36,.2,.05,.14,'#f6f2e2').lathe(.12,.19,-.34,[[.05,0],[.045,.02],[.03,.08],[0,.09]],'#c9a049','gold',10).box(.42,.19,-.35,.16,.012,.12,'#f6f2e2');
   for(let i=0;i<8;i++){const d=i%2?1:-1,k=i>>1;gnome(b,d*(1.22-k*.2-(k%2)*.12),0,-.22+k*.37,-d*(1.15-k*.12),C[(i*5+2)%6],i===6?'#3d7a42':'#c22f28',{up:i===1||i===4||i===7})}
   for(const x of[-1.5,1.5]){b.cyl(x,0,1.1,.035,.045,.16,'#f1ead8','matte',9).dome(x,.15,1.1,.13,'#c8322a','paint',12,.75);for(let i=0;i<5;i++)b.sphere(x+Math.cos(i*1.3)*.09,.2+(i%2)*.015,1.1+Math.sin(i*1.3)*.09,.018,'#f4f1e6','matte',5)}
   for(let i=0;i<10;i++){const x=-1.55+i*.34;b.cyl(x,0,-.7,.007,.009,.3+(i%3)*.08,'#4a7a35','leaf',5).sphere(x,.32+(i%3)*.08,-.7,.05,['#e9d24c','#d5394a','#f4f1e6'][i%3],'matte',7)}});
  for(const s of[-1,1])post(b,s*.78,-.86,1.3);board(b,'Generalversammlung\nTraktandum 4: Hecke',0,1.12,-.8,1.75,.46,{size:.15,color:'#2f5f3a'});cat(b,.05,.085,1.0,-1.2,'#8d8172',{lie:true});return b}}
];

// wall x, z, outward heading; name, trade, board, letters, awning
const S=[
[-3862.6,-1820.6,1.16,'Gleis Null','cafe','#23313c','#f4d27a','#c8553a'],
[-3830.8,-1833.1,-2.04,'Velo Güggel','bike','#e9b93a','#23211d'],
[-3872.6,-1790.4,1.26,'Bäckerei Brosmeli','bakery','#7a4a28','#fbeed2','#d9a65a'],
[-3874.6,-1781.9,1.26,'Dönerstern','takeaway','#a3262c','#ffe28a'],
[-3852.4,-1740.2,-1.57,'Apotheke zur Letzten Pille','pharmacy','#1f6b46','#ffffff'],
[-3876.4,-1752.3,1.48,'Papeterie Bleistift','stationer','#2f5f8a','#fff6dc'],
[-3852.3,-1750.5,-1.57,'Coiffeur Hoorig','hairdresser','#33302e','#f2c7cf'],
[-3852.4,-1729.9,-1.57,'Nagelstudio Dieci','beauty','#d06a8a','#ffffff'],
[-3872.4,-1663.5,1.53,'Schuhmacherei Absatz','cobbler','#4a3426','#f0d9a8'],
[-3850.7,-1661,-1.58,'Brocki Tante Erna','secondhand','#c9622a','#fff3d8'],
[-3873.5,-1639.8,1.5,'Blumen Vergissmi','florist','#3d6b45','#ffe3ea','#e8a0b0'],
[-3852.4,-1623.8,-1.8,'Metzgerei Säuli & Sohn','butcher','#8c2230','#ffffff','#c9474a'],
[-3875.4,-1618.2,1.47,'Optik Scharfblick','optician','#1f3f5c','#dff0f5'],
[-3884.2,-1551.7,1.27,'Café Lindeblüete','cafe','#4f6b3a','#fdf3d0','#7f9d55'],
[-3888,-1539.2,1.27,'Käserei Löchli','cheese','#e3b23c','#3a2712'],
[-3891.3,-1528.2,1.28,'Buchhandlung Eseleck','books','#5b2f4a','#f6e6c8'],
[-3897.4,-1511,1.29,'Gelateria Due Palline','icecream','#2f8f8a','#fff2e0','#f0a8a0'],
[-3820,-1537.7,2.67,'Trattoria Zia Pina','restaurant','#2f6b3f','#fff3dc','#b8322c'],
[-3835.6,-1545.5,2.69,'Uhren Tickmann','watchmaker','#20242c','#e3c47a'],
[-3846.1,-1550.4,2.73,'Reisebüro Fernweh','travel','#1f7aa8','#ffffff'],
[-3800,-1528.4,2.79,'Bijou Sevdah','cafe','#6a2f3a','#f7dfa8'],
[-3764,-1517.8,2.92,'Pizza Vulkano','takeaway','#c23a24','#fff0c8'],
[-3730.2,-1510.7,2.94,'Balkan Market Lipa','grocer','#2a5a9a','#ffffff','#3f7ac0'],
[-3709,-1506.4,2.94,'Schlüssel Bund','locksmith','#d9a52c','#231f1a'],
[-3685.3,-1501.5,2.94,'Musikhaus Halbton','music','#3a2f55','#f2e4c0'],
[-3929.3,-1604.1,-.24,'Waschsalon Drehwurm','laundry','#2f8fb0','#ffffff'],
[-3945,-1607.8,-.24,'Sri Murugan Spices','grocer','#d06a1f','#fff4cf','#e3a23a'],
[-3893.9,-1595.5,-.24,'Tabak Rauchzeichen','kiosk','#3b4a3a','#e9d7a0'],
[-3959.7,-1583.3,2.88,'Pho Nudle','restaurant','#a82a2a','#ffe9a8'],
[-3905.9,-1562.6,2.85,'Spielwaren Purzel','toys','#e0532f','#fff7d6','#f0c52e'],
[-3992.8,-1621.5,-.38,'Tierhandlung Wuff','pets','#4f7a3a','#fff8e0'],
[-4010.7,-1599,2.75,'Näherei Zickzack','tailor','#7a3f6a','#fbe9f2'],
[-4055.8,-1653,-.56,'Restaurant Endstation','restaurant','#1d4a94','#ffffff'],
[-4129.1,-1675.3,2.44,'Padaria Saudade','bakery','#1f6b5a','#ffe49a','#d9b04a']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));

export default{id:'q-altstetten',name:'Altstetten',x:-3920,z:-1713,finds,shops,lines:[
'Mir sind s gröschte Quartier vo Züri. Nur seit eus das niemert.',
'Am Samschtig uf em Lindeplatz triffsch eifach alli.',
'Ich gang schnäll i d Stadt. Ja, ich weiss, mir sind scho i de Stadt.',
'Wänn’s Zmittag lüütet, isch d Suppe scho uf em Tisch.',
'Mein Urgrossvater hat gegen Zürich gestimmt. Er sagt es heute noch, vom Foto herab.',
'Grab im Garte ja nöd z tüüf, susch chunnt s Landesmuseum.',
'Von hier ist man in ein paar Minuten am Hauptbahnhof. Aber warum sollte man?',
'Wer hat am Dienstag meine Wäsche abgehängt?',
'Häsch gseh, scho wider en Chran!',
'They found a golden bowl here. I found two francs once.',
'I only got off at Altstetten by mistake. That was nine years ago.',
'Is the next street still Altstetten? And the one after that?']};
