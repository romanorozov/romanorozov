// Oberstrass: the farming village that voted itself into the city, its funicular, its theatre on the hill, and the shops of Universitätstrasse.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,table,plaque}from'./q-oberstrass-figures.js';
const at=(x,z,r,o=.12)=>({x:+(x+Math.sin(r)*o).toFixed(2),z:+(z+Math.cos(r)*o).toFixed(2),ry:r});
/** height of the ground at a scene's own x,z, relative to its origin */
const floor=(f,ctx)=>(x,z)=>{const s=Math.sin(f.ry||0),c=Math.cos(f.ry||0),w=ctx?.world;return w?Math.max(-.6,Math.min(.6,w.ground(f.x+x*c+z*s,f.z-x*s+z*c)-w.ground(f.x,f.z))):0};
const wheel=(b,x,y,z,r,col='#7a5233',n=8)=>b.at(x,y,z,PI/2,()=>{b.torus(0,0,0,r,.028,col,'wood',20);b.sphere(0,0,0,.05,col,'wood',8);for(let i=0;i<n;i++){const a=i/n*PI*2;b.tube([[0,0,0],[Math.cos(a)*r,Math.sin(a)*r,0]],.014,col,'wood',5)}});
const pot=(b,x,z,col,s=1)=>b.at(x,0,z,0,()=>{b.lathe(0,-.02,0,[[.1,0],[.15,.24],[.17,.24],[.17,.28],[.13,.28],[.12,.24],[0,.24]],'#a9583a','matte',12);for(let i=0;i<9;i++){const a=i*2.4,r=.04+i*.012;ell(b,Math.cos(a)*r,.34+(i%3)*.05,Math.sin(a)*r,.07,.06,.07,'#4f7f3c','leaf',6);b.sphere(Math.cos(a+1)*r*1.3,.41+(i%3)*.05,Math.sin(a+1)*r*1.3,.03,col,'matte',6)}},s);
const lamp=(b,x,y,z)=>b.cyl(x,y+.12,z,.012,.012,.1,'#2a2a2c','metal',5).cone(x,y,z,.13,.13,'#2a2a2c','metal',12).sphere(x,y,z,.05,'#ffe0a0','light',8);
const cow=(b,x,z,ry,s=1)=>b.at(x,0,z,ry,()=>{const c='#8a6244',d='#6f4c34',w='#efe5d2';
  ell(b,0,1.02,-.1,.34,.38,.82,c,'matte',16);ell(b,0,1.12,.5,.27,.32,.32,c);ell(b,0,.98,-.72,.31,.36,.28,d);
  for(const s of[-1,1])for(const z of[.42,-.66]){limb(b,[[s*.2,.95,z],[s*.2,.5,z+.02],[s*.2,.12,z]],.075,d);b.cyl(s*.2,0,z,.075,.065,.12,'#2a211c','matte',8)}
  ell(b,0,.66,-.5,.15,.12,.17,'#e3b3a2');limb(b,[[0,1.2,.62],[0,1.4,.95]],.17,c);
  ell(b,0,1.46,1.08,.14,.16,.2,c);ell(b,0,1.38,1.27,.105,.1,.1,w);ell(b,0,1.385,1.35,.075,.055,.035,'#3a2c26','matte',8);
  for(const s of[-1,1]){b.sphere(s*.125,1.52,1.14,.022,'#17100c','paint',7);b.at(s*.2,1.55,.98,0,()=>ell(b,0,0,0,.12,.05,.035,d),1,0,-s*.3);b.tube([[s*.09,1.6,1],[s*.2,1.68,1.02],[s*.23,1.79,1.04]],.02,'#e6dcc2','matte',6,true)}
  b.at(0,1.22,.8,0,()=>b.torus(0,0,0,.21,.028,'#8c2f28','matte',18),1,.55);b.lathe(0,.8,.99,[[0,.02],[.12,0],[.125,.05],[.085,.2],[0,.22]],'#c79a3e','gold',14);b.sphere(0,.8,.99,.03,'#6d5421','metal',7);
  b.tube([[0,1.25,-.9],[.03,1.1,-1.0],[.05,.6,-.98]],.022,c,'matte',6,true);ell(b,.05,.52,-.98,.045,.11,.045,'#3d2b20')},s);
const fox=(b,x,z,ry)=>b.at(x,0,z,ry,()=>{const c='#c5622a',k='#2f2320',w='#f0e6d6';ell(b,0,.33,0,.1,.12,.26,c);ell(b,0,.38,.2,.085,.12,.1,c);
  for(const s of[-1,1])for(const z of[.18,-.18])b.cyl(s*.055,0,z,.022,.03,.28,k,'matte',7);b.at(0,.54,.31,0,()=>{ell(b,0,0,0,.088,.075,.085,c);ell(b,0,-.03,.05,.06,.04,.07,w,'matte',8);b.at(0,-.01,.05,0,()=>b.cone(0,0,0,.045,.13,c,'matte',9),1,PI/2);b.sphere(0,-.01,.18,.016,'#111','paint',6);for(const s of[-1,1]){b.at(s*.055,.05,-.01,0,()=>b.cone(0,0,0,.032,.1,k,'matte',5),1,0,-s*.15);b.sphere(s*.04,.02,.072,.012,'#e2b53a','paint',6)}});
  b.tube([[0,.35,-.22],[.05,.26,-.4],[.12,.2,-.52]],.065,c,'matte',9,true);ell(b,.16,.19,-.58,.055,.055,.09,w)});

const finds=[
{id:'oberstrass-abstimmung',title:'All those in favour',caption:'In 1891 more than nine in ten voters of Oberstrass said yes to joining the city. In 1893 the village became Zurich.',hint:'By the Scherr schoolhouse, democracy is still open for one more vote.',...at(670.6,-1252.3,2.01),build(kit){const b=make(kit);
  table(b,0,.62,1.9,.7,.78);b.box(0,.3,.98,1.86,.46,.02,'#23407a').box(0,.72,.985,1.88,.06,.02,'#f4f1e6');
  b.at(-.35,.78,.64,0,()=>{b.box(0,0,0,.42,.34,.3,'#6b4526','wood').box(0,.34,0,.46,.03,.34,'#7f5530','wood').box(0,.372,0,.2,.006,.03,'#120d0a');b.text('JA / NEIN',0,.18,.155,{size:.07,color:'#f1d9a0'});b.box(.02,.36,0,.13,.13,.006,'#f7f2e4')});
  const heap=(x,n,s)=>{for(let i=0;i<n;i++)b.at(x+(i%2)*.012,.785+i*.011,.68,i*.17,()=>b.box(0,0,0,.17,.008,.12,'#f7f2e4'));b.text(s,x,.9+n*.011,.68,{size:.09,color:'#f4f1e6',bg:s==='JA'?'#2f6b45':'#8c2f28'})};heap(.22,27,'JA');heap(.62,3,'NEIN');
  person(b,.25,0,.12,0,{coat:'#26282f',legs:'#26282f',beard:'#d8d2c6',hair:'#cfc8ba',hat:'felt',hatCol:'#1f2022',hands:[[-.16,1,.42],[.2,1,.42]],nod:.25});
  person(b,-.75,0,1.45,2.8,{coat:'#6d5a3a',legs:'#40382e',hat:'felt',hatCol:'#5a4a30',beard:'#5a3c24',hands:[[-.25,1.32,.45],[.3,.9,.05]]});
  b.box(0,1.95,.05,2,.5,.05,'#3a2a1e','wood');b.text('OBERSTRASS',0,2.29,.09,{size:.2,color:'#f1d9a0',font:'Georgia,serif'}).text('kommt zur Stadt?',0,2.06,.09,{size:.13,color:'#f1ece0',font:'Georgia,serif'});
  b.at(1.35,0,1.05,-.5,()=>{b.lathe(0,-.05,0,[[.1,.05],[.16,.2],[.16,.38],[.1,.5],[.105,.54]],'#b9bec2','metal',14);b.tube([[-.13,.42,0],[0,.66,0],[.13,.42,0]],.012,'#8c9296','metal',5,true)});cat(b,1.35,0,1.6,-.3,'#d9d2c4');return b}},

{id:'oberstrass-tram',title:'Next tram: 1895',caption:'The Zentrale Zürichbergbahn ran up to Rigiplatz from 1895. This gentleman has heard there may be delays.',hint:'Somebody at Rigiplatz has been waiting longer than you.',...at(773,-1333.1,-1.63),build(kit){const b=make(kit);
  b.cyl(1.05,-.4,.7,.035,.035,2.9,'#2c3a33','metal',9).sphere(1.05,2.54,.7,.06,'#c9a24a','gold',9);b.at(1.05,2.08,.75,0,()=>{b.box(0,-.18,0,.78,.46,.03,'#23407a','paint').box(0,-.2,-.012,.82,.5,.02,'#f4f1e6','paint');b.text('RIGIPLATZ',0,.13,.022,{size:.12,color:'#fff'}).text('ab 1895',0,-.05,.022,{size:.09,color:'#f1d9a0'})});
  b.box(-.1,.42,.45,1.7,.05,.42,'#7a5233','wood').box(-.1,.62,.24,1.7,.12,.035,'#7a5233','wood').box(-.1,.8,.22,1.7,.12,.035,'#7a5233','wood');for(const x of[-.8,.6])b.box(x,-.4,.45,.05,.82,.38,'#26302b','metal').box(x,.4,.22,.05,.55,.04,'#26302b','metal');
  person(b,-.45,-.03,.45,.08,{sit:1,coat:'#2b2d35',legs:'#4a463e',hat:'felt',hatCol:'#17181b',beard:'#eee9dd',hair:'#e6e0d2',nod:.35,asleep:1,hands:[[-.06,.72,.34],[.08,.72,.34]]});
  // the beard has reached the ground, the pigeons have settled in
  b.tube([[-.43,1.14,.56],[-.43,.86,.62],[-.41,.6,.86],[-.4,.14,1.0],[-.3,.035,1.25],[-.02,.03,1.32]],.055,'#eee9dd','matte',9,true);
  pigeon(b,-.44,1.41,.48,.6,'#8b929b');pigeon(b,.42,.47,.45,-.6);pigeon(b,.15,0,1.45,2.6,'#6c7480');
  b.at(.1,.47,.45,0,()=>{b.cyl(0,.15,0,.1,.1,.02,'#c9a24a','gold',16);for(const s of[-1,1])b.cyl(s*.05,.17,0,.03,.03,.03,'#c9a24a','gold',8)});b.at(.1,.57,.45,0,()=>{b.sphere(0,0,0,.09,'#c9a24a','gold',12).cyl(0,-.1,0,.07,.07,.02,'#c9a24a','gold',12);b.clock(0,0,.088,.07)});
  return b}},

{id:'oberstrass-seilbahn',title:'One goes up, so one comes down',caption:'The Rigiblick funicular opened on 4 April 1901 and was made 80 metres longer in 1979. Its two cars still split the work.',hint:'In Goldauerstrasse, close to the real rails, there is a very short railway.',...at(933.5-2.6*Math.cos(-.88),-1515.8+2.6*Math.sin(-.88),-.88),build(kit,ctx){const b=make(kit),g=floor(this,ctx);
  const a=Math.atan2(1.1,2.5),yy=x=>.72+x*Math.tan(a),L=2.75;
  // the hill: a high back, a low front, and the line on the slope between them
  b.slab([[-1.75,-.7],[1.75,-.7],[1.75,1.5],[1.3,1.5],[-1.35,.36],[-1.75,.36]],.3,.25,'#4f7f3c');b.slab([[-1.75,-.7],[1.75,-.7],[1.75,.95],[1.3,.95],[-1.35,-.05],[-1.75,-.05]],1.15,.05,'#6d8a4a');
  b.face([[-1.35,-.05,1.15],[1.3,.95,1.15],[1.3,1.5,.3],[-1.35,.36,.3]],'#5f8f45').face([[-1.75,-.05,1.15],[-1.35,-.05,1.15],[-1.35,.36,.3],[-1.75,.36,.3]],'#5f8f45').face([[1.3,.95,1.15],[1.75,.95,1.15],[1.75,1.5,.3],[1.3,1.5,.3]],'#5f8f45');for(const s of[-1,1])b.box(s*1.74,-.7,.7,.03,s>0?1.6:.62,.86,'#6d8a4a');
  b.at(0,yy(0)-.03,.75,0,()=>{b.box(0,-.06,0,L,.08,.62,'#a89f8c','stone');for(let i=0;i<17;i++)b.box(-L/2+.08+i*.162,.02,0,.05,.025,.56,'#5a4632','wood');for(const z of[-.22,-.07,.07,.22])b.box(0,.045,z,L,.025,.016,'#b9bec2','metal')},1,.33,a);
  const car=(x,z,y)=>b.at(x,yy(x)+y,z,0,()=>{b.box(0,.02,0,.62,.13,.22,'#2a5da8','paint').box(0,.15,0,.6,.17,.2,'#26343c','glass').box(0,.32,0,.66,.035,.24,'#f1ece0','paint');for(let i=-2;i<3;i++)b.box(i*.145,.15,0,.022,.17,.215,'#f1ece0','paint');for(const i of[-1,0,1])b.sphere(i*.18,.23,.1,.034,['#dba987','#8a5a3c','#e6bb9a'][i+1],'matte',7);b.box(0,.085,.112,.58,.022,.006,'#f1ece0')},1,0,a);car(-.55,.92,0);car(.5,.6,.1);
  const hut=(x,y,s)=>b.at(x,y,.72,0,()=>{b.box(0,-.4,0,.4,.72,.5,'#efe3c4').gable(0,.32,0,.46,.2,.56,'#9c4a34','tile',.03,'#efe3c4');b.window(0,.06,.252,.13,.14);b.text(s,0,.265,.27,{size:.052,color:'#fff',bg:'#23407a'})});hut(-1.52,.22,'RIGIPLATZ');hut(1.52,1.24,'RIGIBLICK');
  for(const[x,z]of[[-.95,1.08],[-.1,1.1],[.35,1.08],[.95,1.1],[-.5,.36],[.9,.36]]){const y=yy(x)+(z>.7?-.24:.26);b.cyl(x,y-.06,z,.014,.018,.14,'#5a4632','wood',5).cone(x,y+.06,z,.08,.22,'#35603a','leaf',7)}
  b.box(.45,.02,1.18,1.7,.26,.04,'#f4f1e6','paint');plaque(b,'Seilbahn Rigiblick · seit 1901',.45,.15,1.21,{size:.09});
  b.at(-2.2,g(-2.2,1),1.0,PI/2+.5,()=>person(b,0,0,0,0,{coat:'#c2322b',legs:'#35578a',hat:'wool',hatCol:'#e8b52e',hands:[[-.12,1.25,.42],[.12,1.25,.42]]}),.68);
  person(b,2.15,g(2.15,.75),.75,-PI/2+.4,{coat:'#23407a',legs:'#23262f',hat:'felt',hatCol:'#23407a',beard:'#a9a294',hair:'#8f887a',hands:[[-.22,1.45,.35],[.28,.9,.08]]});return b}},

{id:'oberstrass-theater',title:'A full house, both of them',caption:'The Rigiblick restaurant was built in 1901. Since 1984 its old dining hall has been a theatre, with a view for the interval.',hint:'At the top of the funicular the curtain is up.',x:1185,z:-1622,ry:.4,build(kit){const b=make(kit),red='#8f1f2b';
  b.box(0,-1.2,.1,3.2,1.6,1.7,'#5a3a26','wood').box(0,.4,.1,3.3,.05,1.8,'#8d683f','wood').box(0,.4,-.74,3.1,2.5,.06,'#1c2f55');for(const s of[-1,1]){b.box(s*1.55,.4,.82,.2,2.5,.14,'#c9a24a','paint').box(s*1.6,.4,0,.06,2.5,1.5,'#5a3a26','wood');for(let i=0;i<6;i++)b.cyl(s*(1.42-i*.075),.45,.72+(i%2)*.04,.06,.05,2.25,red,'matte',8);b.at(s*1.42,1.3,.79,0,()=>b.torus(-s*.18,0,0,.05,.02,'#e3b545','gold',8))}
  b.box(0,2.72,.82,3.4,.42,.18,'#c9a24a','paint').text('THEATER',0,2.93,.93,{size:.27,color:'#5b1f2a',font:'Georgia,serif',weight:700});for(let i=0;i<9;i++)ell(b,-1.2+i*.3,2.68,.74,.17,.16,.06,red);
  b.sphere(.85,2.25,-.66,.2,'#f6efcf','light',14);b.slab([[-1.5,.46],[1.5,.46],[1.5,.95],[.7,1.45],[.15,1.05],[-.45,1.3],[-1.5,.8]],-.68,.02,'#4b6b8a');
  person(b,-.55,.45,-.05,.5,{coat:'#d8b24a',legs:'#7a2f46',hair:'#2a1c14',hands:[[-.5,1.35,.25],[.35,1.45,.3]]});person(b,.6,.45,-.1,-.4,{coat:'#2f6b6b',legs:'#1f3f4a',hair:'#a5482f',hands:[[-.12,1.12,.24],[.1,1.18,.24]]});
  for(let i=0;i<8;i++){const x=-1.3+i*.37;b.lathe(x,.45,.92,[[.05,0],[.07,.06],[0,.08]],'#c9a24a','gold',8).sphere(x,.52,.9,.03,'#ffe0a0','glow',7)}
  // two rows of chairs, one listener and a dog who wrote a review
  for(const[x,z]of[[-1,2],[-.35,2],[.35,2],[1,2]]){b.box(x,.42,z,.44,.07,.42,red).box(x,.45,z+.21,.44,.5,.06,red);for(const s of[-1,1])b.box(x+s*.19,-.4,z,.04,.84,.38,'#3a2a1e','wood')}
  person(b,-.35,0,2,PI,{sit:1,coat:'#4b5a50',hair:'#cfc8ba',hands:[[-.08,1.05,.32],[.08,1.05,.32]]});b.at(.35,.49,2,PI,()=>{ell(b,0,.2,-.03,.12,.2,.14,'#e8dfcd');ell(b,0,.45,.05,.095,.09,.1,'#e8dfcd');ell(b,0,.42,.14,.05,.045,.06,'#f4eee0');b.sphere(0,.435,.2,.02,'#17100c','paint',7);for(const s of[-1,1]){ell(b,s*.1,.43,.02,.03,.08,.045,'#7a5233');b.sphere(s*.04,.48,.135,.013,'#17100c','paint',6);b.cyl(s*.05,0,.08,.025,.025,.2,'#e8dfcd','matte',7)}});return b}},

{id:'oberstrass-landstrasse',title:'Straight on since before the tram',caption:'Frohburgstrasse follows the old country road out of the village. He is on his way to market and will not be overtaken.',hint:'A handcart in Frohburgstrasse, loaded for a Zurich that ate a lot of cabbage.',...at(811.4,-1610.5,-1.59),build(kit){const b=make(kit),r=kit.rng('chabis');
  b.at(.25,0,.95,PI/2,()=>{b.box(0,.56,0,.8,.06,1.5,'#8d683f','wood');for(const s of[-1,1]){for(let i=0;i<2;i++)b.box(s*.4,.66+i*.14,0,.03,.1,1.5,'#a9814f','wood');for(const z of[-.7,0,.7])b.box(s*.42,.56,z,.04,.38,.05,'#7a5233','wood');wheel(b,s*.5,.42,0,.4);b.tube([[s*.3,.58,.7],[s*.27,.85,1.55]],.022,'#7a5233','wood',6)}b.box(0,.62,-.74,.8,.24,.03,'#a9814f','wood');b.tube([[-.27,.85,1.55],[.27,.85,1.55]],.022,'#7a5233','wood',6);b.cyl(0,-.02,-.62,.025,.025,.58,'#7a5233','wood',6);
   for(let i=0;i<17;i++){const lay=i>11?1:0,j=lay?i-12:i,x=lay?-.15+(j%2)*.3:-.25+(j%3)*.25,z=lay?-.35+Math.floor(j/2)*.32:-.52+Math.floor(j/3)*.33;ell(b,x,.75+lay*.2,z,.14,.125,.14,['#8fb06a','#7ea05a','#7a4468'][Math.floor(r()*2.6)],'matte',9);ell(b,x+.02,.79+lay*.2,z+.02,.11,.11,.11,'#a9c787','matte',7)}});
  person(b,-1.62,0,.95,-PI/2,{coat:'#e9e0c8',legs:'#4a4a52',hat:'felt',hatCol:'#c8a860',beard:'#8a6a48',hands:[[-.27,.87,-.28],[.27,.87,-.28]],scarf:'#a92b32',nod:.05});
  b.cyl(1.5,-.6,.45,.06,.07,2.9,'#5a4632','wood',8);b.sphere(1.5,2.32,.45,.08,'#5a4632','wood',8);const arm=(y,s,d)=>b.slab(d>0?[[-.3,0],[.55,0],[.7,.11],[.55,.22],[-.3,.22]]:[[.3,0],[-.55,0],[-.7,.11],[-.55,.22],[.3,.22]],0,.04,'#f1e6cc','wood');b.at(1.5,1.92,.56,0,()=>{arm(0,'',1);b.text('Winterthur',.12,.11,.012,{size:.11,color:'#2a211c',font:'Georgia,serif'})});b.at(1.5,1.62,.56,0,()=>{arm(0,'',-1);b.text('Zürich',-.12,.11,.012,{size:.12,color:'#2a211c',font:'Georgia,serif'})});
  for(let i=0;i<3;i++)ell(b,1.0+i*.17,.1,1.5-i*.1,.11,.1,.11,'#8fb06a','matte',8);return b}},

{id:'oberstrass-kuh',title:'Moo know the way?',caption:'When it joined the city in 1893, Oberstrass was still very much a farming village. One resident missed the memo.',hint:'A deep bell on Winterthurerstrasse that belongs to no church.',...at(687.8,-1663.5,-1.2),build(kit){const b=make(kit);
  cow(b,-.55,1.0,PI/2-.25);
  b.at(1.35,0,.85,-PI/2+.3,()=>person(b,0,0,0,0,{coat:'#d06a2a',legs:'#23262f',hat:'wool',hatCol:'#23407a',hair:'#3a2a1e',hands:[[-.2,1.05,.38],[.16,1.18,.36]],nod:.2}));b.at(1.0,1.12,.96,-PI/2+.3,()=>{b.box(0,0,0,.5,.34,.012,'#f4f1e6').box(-.1,.08,.008,.03,.2,.006,'#d0622a').box(.05,.05,.008,.3,.03,.006,'#7ea05a').box(.1,.2,.008,.03,.12,.006,'#3f86b8').box(-.1,.04,-.012,.03,.2,.006,'#d0622a').box(.05,.16,-.012,.36,.03,.006,'#7ea05a')},1,-.35);
  for(let i=0;i<14;i++){const a=i*2.4,r=.05+i*.016;b.tube([[.75+Math.cos(a)*r,0,1.45+Math.sin(a)*r],[.75+Math.cos(a)*r*1.6,.09+i%3*.03,1.45+Math.sin(a)*r*1.5]],.006,'#cdb562','matte',3)}
  b.box(-1.9,1.35,.03,.8,.5,.04,'#f4f1e6','paint');b.text('ZUGELAUFEN',-1.9,1.7,.06,{size:.11,color:'#8c2f28'}).text('1 Kuh, braun, höflich',-1.9,1.52,.06,{size:.065,color:'#26282b'});return b}},

{id:'oberstrass-hadlaub',title:'Seven hundred years of rejection',caption:'Hadlaubstrasse is named after Johannes Hadlaub, a Zurich minnesinger of around 1300. He sang of love that went unanswered. Still no buzzer.',hint:'A fiddle under a window, up the hill in Hadlaubstrasse.',...at(1041.4,-1429.3,1.77),build(kit,ctx){const b=make(kit),g=floor(this,ctx),q=g(-1.35,1.35);
  b.box(0,1.45,.42,1.8,.1,.84,'#b9ab90','stone');for(const s of[-1,1]){b.slab([[0,0],[.12,0],[.12,.45],[0,.45]].map(([x,y])=>[x+s*.6-.06,1+y]),.5,.45,'#a89a80','stone');b.box(s*.52,1.55,.03,.08,1.75,.08,'#efe6d2')}b.box(0,3.25,.04,1.2,.1,.12,'#efe6d2').box(0,1.55,.02,1,1.7,.03,'#e6b86a','pane');b.railing([[-.86,1.55,.06],[-.86,1.55,.8],[.86,1.55,.8],[.86,1.55,.06]],.85,'#26302b');b.at(0,1.55,0,0,()=>{person(b,-.05,0,.45,-.5,{coat:'#7a9a8a',hair:'#b9793f',hands:[[-.2,1.0,.36],[.17,1.5,.12]]});b.box(.42,.62,.9,.62,.14,.16,'#a9583a');for(let i=0;i<8;i++)b.sphere(.17+i*.072,.79+i%3*.03,.91,.06,i%2?'#d43a3a':'#4f7f3c','leaf',7)});
  person(b,-1.35,q,1.35,2.45,{coat:'#8c2f4a',legs:'#c9a24a',hair:'#8a5a2c',hands:[[-.12,1.38,.42],[.34,1.22,.26]],nod:-.35});b.at(-1.35,q,1.35,2.45,()=>{b.lathe(0,.1,0,[[.34,.45],[.3,.52],[.19,.85]],'#8c2f4a','matte',12);b.torus(0,0,0,.001,.001,'#c9a24a','gold',4);b.cyl(0,.94,0,.185,.185,.05,'#c9a24a','gold',12);
   b.at(.02,1.36,.24,0,()=>{ell(b,.02,0,0,.13,.04,.1,'#a8652c','wood',12);b.tube([[-.08,.01,.05],[-.24,.03,.22]],.016,'#5a3420','wood',6);b.tube([[.3,-.1,.05],[.02,.05,.02],[-.2,.18,.06]],.007,'#e6dcc2','wood',4)},1.2);
   ell(b,0,1.8,-.01,.15,.05,.15,'#23407a');ell(b,.05,1.85,-.02,.11,.05,.11,'#23407a');b.tube([[.08,1.86,-.04],[.2,2.0,-.15],[.3,1.9,-.26]],.018,'#f1ece0','matte',6,true)});
  for(const[x,y]of[[-.98,1.95],[-.82,2.2],[-1.05,2.45]]){ell(b,x,y,.95,.045,.034,.02,'#c9a24a','gold',8);b.cyl(x+.04,y,.95,.007,.007,.2,'#c9a24a','gold',4)}
  b.at(1.2,1.25,.02,0,()=>{b.box(0,0,.02,.22,.36,.04,'#b9bec2','metal');for(let i=0;i<4;i++)b.box(-.03,.05+i*.075,.045,.1,.035,.008,'#f4f1e6').sphere(.07,.067+i*.075,.045,.014,i===2?'#d43a3a':'#5a6064','metal',7)});
  cat(b,-.35,g(-.35,1.2),1.2,.3,'#d9d2c4');b.at(-.95,g(-.95,1.9),1.9,0,()=>{b.lathe(0,0,0,[[.12,0],[.13,.08],[.11,.08],[.1,.02],[0,.02]],'#23407a','matte',12);b.cyl(.02,.03,0,.02,.02,.005,'#c9a24a','gold',8)});return b}},

{id:'oberstrass-rigi',title:'You can see the Rigi from here',caption:'The hill is called Rigiblick. On clear days the promise is kept. On the other two hundred, there is a cushion and a flask.',hint:'A telescope in Hadlaubstrasse, aimed with great confidence.',...at(1010.6,-1598.1,1.9),build(kit){const b=make(kit);
  b.at(-.35,0,1.15,.35,()=>{for(let i=0;i<3;i++){const a=i*2.09+.5;b.tube([[0,1.2,0],[Math.sin(a)*.42,-.15,Math.cos(a)*.42]],.02,'#8d683f','wood',6)}b.sphere(0,1.24,0,.05,'#c9a24a','gold',8);b.tube([[0,1.2,-.42],[0,1.36,.12]],.045,'#23407a','paint',12);b.tube([[0,1.35,.08],[0,1.47,.5]],.065,'#c9a24a','gold',12)});
  person(b,-.52,0,.42,.35,{coat:'#5a6e4a',legs:'#6b5a42',hat:'wool',hair:'#cfc8ba',beard:'#cfc8ba',nod:.12,hands:[[-.08,1.24,.36],[.2,1.24,.4]],scarf:'#c2322b'});
  // the promised mountain, on a postcard as tall as a door
  b.at(1.05,0,.35,-.1,()=>{b.box(0,.45,0,1.3,.95,.04,'#f7f2e4').box(0,.52,.025,1.18,.8,.01,'#a8cbe0');b.face([[-.59,.53,.036],[.59,.53,.036],[.59,.72,.036],[-.59,.76,.036]],'#4f7f3c');b.slab([[-.55,.74],[-.2,.98],[-.02,1.18],[.1,1.1],[.3,.92],[.56,.75]],.046,.008,'#5d7690');b.slab([[-.12,1.07],[-.02,1.18],[.1,1.1],[.02,1.08],[-.04,1.03]],.054,.008,'#f7f7f4');b.text('RIGI (Symbolbild)',0,.61,.05,{size:.085,color:'#fff'});for(const s of[-1,1])b.tube([[s*.5,-.2,.1],[s*.45,1.35,-.03]],.018,'#7a5233','wood',5)});
  b.box(.55,-.3,1.2,.5,.72,.36,'#8d683f','wood');b.cyl(.45,.42,1.2,.045,.045,.24,'#2f6b45','paint',12).cyl(.45,.66,1.2,.032,.035,.05,'#c9ced1','metal',10).cyl(.65,.42,1.22,.035,.03,.07,'#f1ece0','paint',10);
  pigeon(b,-.18,1.52,1.55,.35);return b}},

{id:'oberstrass-fuchs',title:'Waste not',caption:'In Zurich the bag costs money, so nobody throws away anything good. The fox has filed a complaint.',hint:'A rustle by the grey containers in Ottikerstrasse.',...at(695,-1403.9,-.93),build(kit){const b=make(kit);
  for(const[x,open]of[[-.95,0],[-.1,1]]){b.at(x,0,.45,0,()=>{b.box(0,.1,0,.68,.85,.62,'#4d5659','paint').box(0,.88,0,.74,.07,.68,'#3f474a','paint');for(const s of[-1,1])b.at(s*.3,.09,.22,PI/2,()=>b.cyl(0,-.03,0,.08,.08,.06,'#17181a','matte',10),1,PI/2);b.at(0,open?1.1:.95,open?-.33:0,0,()=>b.box(0,0,0,.72,.05,.66,'#3f474a','paint'),1,open?-1.25:0);b.text(open?'5':'3',0,.6,.32,{size:.18,color:'#e6e9ea'})})}
  const bag=(x,y,z,s)=>b.at(x,y,z,x,()=>{ell(b,0,.24,0,.22,.25,.2,'#e9edf0','paint',12);b.cone(0,.42,0,.09,.14,'#e9edf0','paint',8);b.torus(0,.47,0,.045,.012,'#2a5da8','paint',9);b.box(0,.17,.195,.2,.12,.015,'#2a5da8');b.text('Züri-Sack',0,.23,.215,{size:.045,color:'#fff'})},s);bag(-.1,.78,.4,1);bag(.62,0,.55,1.15);bag(.98,0,.42,.95);
  fox(b,.45,1.4,.5);b.at(.95,0,1.6,-.6,()=>{b.box(0,0,0,.34,.012,.24,'#f7f2e4');b.text('Beschwerde',0,.03,.06,{size:.045,color:'#26282b'});b.tube([[-.1,.03,.1],[.12,.06,.02]],.01,'#c9a24a','wood',5)});
  b.tube([[-.3,.02,1.35],[-.05,.02,1.42]],.012,'#e9dfc4','matte',5);for(let i=0;i<4;i++)b.box(-.26+i*.05,.012,1.37+i*.012,.008,.01,.1,'#e9dfc4');for(const x of[-.34,.0])ell(b,x,.03,x<-.1?1.34:1.44,.05,.02,.045,'#e9dfc4','matte',7);return b}},

{id:'oberstrass-katzenleiter',title:'Second floor, no lift',caption:'Zurich cats have their own staircases. This one has reached the landing and forgotten why.',hint:'Look up in Culmannstrasse. Something is looking down.',...at(728.5,-1111.8,3.13),build(kit,ctx){const b=make(kit),g=floor(this,ctx),P=[[-1.4,g(-1.4,.75),.75],[1.15,1.3,.35],[-.75,2.5,.35]];
  for(let k=0;k<2;k++){const[a,c]=[P[k],P[k+1]],dx=c[0]-a[0],dy=c[1]-a[1],L=Math.hypot(dx,dy),n=Math.round(L/.2);for(const s of[-.13,.13])b.tube([[a[0],a[1],a[2]+s],[c[0],c[1],c[2]+s]],.018,'#8d683f','wood',6);for(let i=1;i<n;i++){const t=i/n;b.at(a[0]+dx*t,a[1]+dy*t,a[2]+(c[2]-a[2])*t,0,()=>b.box(0,0,0,.09,.02,.28,'#c89a5c','wood'),1,0,Math.atan2(dy,dx))}}
  b.box(1.3,1.27,.3,.5,.04,.55,'#8d683f','wood').box(1.3,.95,.05,.05,.32,.05,'#5a4632','wood').box(-1.02,2.47,.28,.62,.04,.5,'#8d683f','wood');for(const x of[1.12,1.48])b.tube([[x,1.0,.03],[x,1.27,.45]],.014,'#5a4632','wood',5);
  b.box(-1.05,2.5,.05,.55,.62,.06,'#f1ece0','wood').box(-1.05,2.55,.085,.4,.5,.02,'#2a3338','glass');b.torus&&b.at(-1.05,2.78,.1,0,()=>b.torus(0,0,0,.13,.014,'#c2322b','paint',14));b.box(-1.05,2.5,.12,.6,.03,.14,'#d8d0be');
  cat(b,1.3,1.31,.34,-.25,'#c98241');cat(b,-1.1,g(-1.1,1.3),1.3,.9,'#3d3a3a',{});
  b.at(-.05,g(-.05,.85),.85,0,()=>{b.lathe(0,0,0,[[.12,0],[.1,.07],[.085,.07],[.075,.02],[0,.02]],'#3f86b8','paint',14);b.cyl(0,.03,0,.075,.08,.02,'#7a4a2c','matte',10);b.text('MINOUCHE',0,.035,.122,{size:.025,color:'#fff'})});
  b.box(.5,1.95,.02,.7,.3,.03,'#23407a','paint');b.text('Privatweg',.5,2.14,.045,{size:.11,color:'#fff'}).text('für Katzen',.5,2.02,.045,{size:.08,color:'#fff'});b.at(0,g(.7,.45),0,0,()=>{pot(b,.55,.4,'#d43a3a');pot(b,.92,.5,'#e8b52e',.85)});return b}},

{id:'oberstrass-schlitten',title:'Ready since February',caption:'He waxed the sledge, he read the forecast, he sat down. The Zürichberg is right there. The snow is a matter of opinion.',hint:'In Germaniastrasse a man is ahead of the season, or behind it.',...at(1010.8,-1882.5,1.51),build(kit,ctx){const b=make(kit),w='#c89a5c',g=floor(this,ctx);
  b.at(0,Math.max(g(-.6,1),g(.7,1.1),g(0,1.3))+.02,1.05,PI/2-.35,()=>{for(const s of[-1,1]){b.tube([[s*.2,.03,-.6],[s*.2,.025,.4],[s*.2,.1,.6],[s*.2,.3,.7],[s*.19,.38,.62]],.02,w,'wood',7,true);for(const z of[-.4,.3])b.tube([[s*.2,.03,z],[s*.15,.31,z]],.017,w,'wood',6);b.box(s*.2,.0,-.1,.03,.012,1,'#8c9296','metal')}for(let i=0;i<5;i++)b.box(-.16+i*.08,.31,-.03,.055,.022,1.02,w,'wood');for(const z of[-.4,.3])b.box(0,.285,z,.36,.03,.05,w,'wood');b.tube([[-.18,.36,.62],[-.1,.5,.85],[.1,.62,.62],[.12,.72,.35]],.009,'#c2322b','matte',5,true);
   b.at(0,-.17,-.15,0,()=>person(b,0,0,0,0,{sit:1,coat:'#2a5da8',legs:'#8c2f28',hat:'wool',scarf:'#e8b52e',beard:'#b9b4aa',hair:'#b9b4aa',hands:[[-.16,.8,.42],[.14,.86,.44]]}))});
  b.at(0,Math.max(g(1,1.6),g(1,1.1))+.03,0,0,()=>{for(let i=0;i<8;i++)ell(b,1.0+Math.cos(i*2.4)*.2,.02,1.35+Math.sin(i*2.4)*.16,.13,.035,.11,'#f3f6f8','matte',8);ell(b,1.02,.13,1.32,.12,.12,.12,'#f3f6f8');ell(b,1.02,.29,1.32,.085,.085,.085,'#f3f6f8');b.at(1.02,.3,1.4,0,()=>b.cone(0,0,0,.017,.09,'#e58a2a','matte',6),1,PI/2);for(const s of[-1,1])b.sphere(1.02+s*.03,.32,1.395,.011,'#17100c','matte',5);b.box(1.02,-.05,1.32,.7,.055,.6,'#b9bec2','metal')});
  b.box(-1.25,1.2,.05,.62,.62,.05,'#7a5233','wood').box(-1.25,1.24,.08,.54,.54,.02,'#24332c');b.text('Schneehöhe',-1.25,1.64,.1,{size:.085,color:'#f1ece0'}).text('0,0 cm',-1.25,1.45,.1,{size:.13,color:'#f1ece0'}).text('Tendenz: Hoffnung',-1.25,1.31,.1,{size:.05,color:'#e8b52e'});return b}},

{id:'oberstrass-schach',title:'White to move, since Tuesday',caption:'Universitätstrasse is full of quick minds. These two are thinking it over.',hint:'Two hats, one board and a cold coffee on Universitätstrasse.',...at(796,-1192.3,-1.64),build(kit,ctx){const b=make(kit),g=floor(this,ctx),D='#4a2d1c',W='#efe0bd';
  table(b,0,.85,.72,.62,.74);b.box(0,.74,.85,.5,.03,.5,D,'wood');for(let i=0;i<64;i++){const x=i%8,z=i>>3;if((x+z)%2===0)b.box(-.21+x*.06,.768,.64+z*.06,.058,.006,.058,W,'wood')}
  const pc=(x,z,c,h)=>b.lathe(-.21+x*.06,.773,.64+z*.06,[[.022,0],[.02,.012],[.009,.025],[.008,h*.7],[.016,h*.78],[.011,h],[0,h+.008]],c,'paint',8);for(const[x,z,h]of[[0,0,.06],[0,2,.05],[1,3,.05],[1,5,.09],[0,6,.06],[2,4,.05],[1,1,.05]])pc(x,z,W,h);for(const[x,z,h]of[[7,0,.06],[6,2,.05],[5,3,.05],[7,4,.1],[6,6,.05],[7,7,.06],[4,4,.05]])pc(x,z,'#2a1a12',h);
  for(const s of[-1,1]){b.box(s*.72,.4,.85,.42,.05,.42,'#7a5233','wood').box(s*.92,.42,.85,.04,.5,.42,'#7a5233','wood');for(const i of[-1,1])for(const j of[-1,1])b.box(s*.72+i*.18,-.35,.85+j*.18,.04,.76,.04,'#5a3a26','wood')}
  person(b,-.72,-.05,.85,PI/2,{sit:1,coat:'#8c6a3a',legs:'#3a3f4a',hat:'felt',hatCol:'#5a3a26',beard:'#e6e0d2',hair:'#e6e0d2',nod:.42,hands:[[-.16,.76,.36],[.06,1.0,.2]]});person(b,.72,-.05,.85,-PI/2,{sit:1,coat:'#4b3a6b',legs:'#2c3038',hair:'#e6e0d2',scarf:'#e3b545',hat:'felt',hatCol:'#4b3a6b',nod:.36,hands:[[-.05,1.0,.21],[.16,.76,.36]]});
  for(const[x,z]of[[-.3,1.1],[.3,.6]]){b.cyl(x,.742,z,.05,.05,.008,'#f4f1e6','paint',12).cyl(x,.75,z,.03,.036,.05,'#f4f1e6','paint',12).cyl(x,.795,z,.03,.03,.004,'#4a2d1c','matte',10)}
  pigeon(b,.1,g(.1,1.55),1.55,-2.4);b.at(1.45,g(1.45,1.35),1.35,-1.0,()=>{cat(b,0,0,0,0,'#8d8f92',{lie:1})});return b}},
];

// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]
const C='#f7f0dc',S=[
[775.3,-1031.7,1.59,'Copy & Kafi','Copyshop','#26282b','#ffd23c'],[774.9,-1050,1.58,'Mensa Nummer Zwei','Imbiss','#d4622a',C,'#f0d9b8'],[774.9,-1062,1.58,'Zur Fussnote','Buchhandlung','#2d4a3e',C],[793.6,-1067.2,-1.57,'Brillenschlange','Optiker','#e9eef0','#23407a'],
[774.6,-1083.9,1.55,'Pide Palas','Türkische Spezialitäten','#a92b32',C],[792.9,-1091,-1.56,'Beck Gipfelstürmer','Bäckerei','#e8c98a','#4a2d18','#e8c98a'],[792.9,-1103,-1.56,'Coiffeur Spaltbreit','Coiffeur','#d9d2e4','#4a2f5c'],[774.6,-1094,1.58,'Ramen Rigi','Japanische Küche','#1d1d22','#f3efe2'],
[774.4,-1113,1.57,'Velo Bergziege','Velowerkstatt','#1f6f8a',C],[793.2,-1122.3,-1.56,'Osteria Salita','Ristorante','#2f6b45',C,'#b8392c'],[774.4,-1123.3,1.58,'Papeterie Eselsbrücke','Papeterie','#e9e0c8','#23407a'],[793,-1141.8,-1.57,'Blumen Ackermannli','Blumen','#6d8fb5',C,'#e6eef4'],
[774.6,-1139.8,1.67,'Second Semester','Secondhand','#b5663f',C],[793.4,-1184,-1.64,'Dal & Damals','Indische Spezialitäten','#c98a1f','#3a1f14'],[796,-1201,-1.64,'Kafi Denkpause','Café','#7c2f28',C,'#f0e6d8'],[798.6,-1224.6,-1.65,'Chäs Obersträssler','Käserei','#e3b545','#3a2414','#f3e2a8'],
[782.2,-1263.8,1.48,'Libreria Punto e Basta','Libreria','#3f5a34','#f1d9a0'],[760.9,-1265.8,-1.66,'Atelier Schräubli','Reparaturen','#3a4a55','#ffd23c'],[745.7,-1250.3,1.63,'Weinkeller Trockenbeere','Weinhandlung','#5b1f33','#f1d9a0'],[747.9,-1223,1.67,'Boulangerie Mie Câline','Boulangerie','#2b3f55',C,'#cfd9e6'],
[806.5,-1321,-1.65,'Rigi-Lädeli','Quartierladen','#2f7a4a',C,'#e9f0e0'],[790,-1357,1.49,'Drogerie Kamillentau','Drogerie','#dfe9dc','#2f5f39'],[790,-1372,1.49,'Beiz zur Bergstation','Restaurant','#5a3a22','#f1d9a0'],[811.8,-1374.9,-1.66,'Haarspalterei','Coiffeur','#1d1d22','#e8a0b4'],
[812.8,-1385.7,-1.66,'Gelateria Zerogradi','Gelateria','#f2d5d8','#7a2f46','#f2d5d8'],[772.3,-1356,-1.66,'Schuhmacher Sohlenfroh','Schuhmacher','#4a3020','#e3b545'],[748,-1532.3,-.98,'Reinigung Fleckenlos','Textilreinigung','#cfe0ea','#23407a'],[704.8,-1562.7,1.94,'Musikhaus Halbton','Musikalien','#3b2750','#f1d9a0'],
[696.3,-1641.7,-1.2,'Take a Bao','Take-away','#c2322b','#ffffff'],[682.1,-1619.8,1.95,'Kiosk Zwischenhalt','Kiosk','#23407a','#ffd23c'],[665.3,-1411.8,2.29,'Nähstube Fadenrain','Schneiderei','#8c4a6a',C]];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-oberstrass',name:'Oberstrass',x:915,z:-1557,finds,shops,lines:[
'Mir sind nöd am Züriberg. Mir sind en Teil devo.',
'S Seilbähnli isch gschwinder, aber s Velo git meh Hunger.',
'Obe hät’s Sunne, une hät’s Näbel, und ich ha s Billett vergässe.',
'Gahsch is Theater oder nume ufe go luege?',
'Hüt gseht mer d Rigi! Also, ich gseh si. Du muesch echli links.',
'Mir händ 1891 Ja gseit. Ich frög mich mängisch, öb öpper s Protokoll no hät.',
'Ich schreibe an meiner Doktorarbeit. Nein, fragen Sie bitte nicht, seit wann.',
'Unterstrass liegt unten, Oberstrass liegt oben. Mehr Geografie braucht es nicht.',
'Dieses Haus hat keinen Lift, aber sehr gesunde Mieter.',
'I came for one semester. The hill has done more for my legs than for my degree.',
'Is it uphill all the way? Only in this direction.',
'My landlord says it has a lake view. You need the ladder.']};
