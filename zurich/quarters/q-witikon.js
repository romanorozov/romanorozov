// Witikon: the village on the hill that joined Zurich in 1934. Twelve small scenes, the shops of the centre and the old village, and what people say there.
// Scenes stand with their back to a wall (z=0) and look to the street (+z); the elephant and the stones stand free beside their paths.
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,bay}from'./q-witikon-figures.js';
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.06,color:'#f4f1e6',bg:'#23407a',weight:600,...o});
/** long robe over a person's legs */
const robe=(b,x,z,col,cord)=>{b.cyl(x,.03,z,.25,.17,.92,col,'matte',14).cyl(x,.9,z,.182,.182,.04,cord,'matte',12)};
function fox(b,x,y,z,ry){const c='#c8652b',w='#f3ebdc',k='#2b211d';b.at(x,y,z,ry,()=>{ell(b,0,.2,-.08,.12,.19,.16,c);ell(b,0,.31,.03,.1,.17,.1,c);ell(b,0,.31,.095,.06,.12,.05,w);
  for(const s of[-1,1]){b.cyl(s*.05,0,.1,.024,.03,.24,k,'matte',7);ell(b,s*.05,.02,.13,.028,.02,.045,k,'matte',7);ell(b,s*.1,.1,-.04,.06,.1,.11,c)}
  ell(b,0,.54,.05,.1,.085,.095,c);ell(b,0,.51,.1,.07,.05,.07,w);b.at(0,.51,.13,0,()=>b.cone(0,0,0,.045,.15,c,'matte',9),1,PI/2);b.sphere(0,.51,.28,.018,k,'paint',7);
  for(const s of[-1,1]){b.at(s*.06,.59,.03,0,()=>b.cone(0,0,0,.038,.12,c,'matte',6).cone(0,.07,0,.018,.06,k,'matte',6),1,0,-s*.2);b.sphere(s*.045,.56,.13,.013,k,'paint',6)}
  b.tube([[0,.08,-.2],[.2,.08,-.3],[.36,.1,-.14]],.07,c,'matte',9,true);ell(b,.4,.1,-.06,.065,.06,.1,w)})}
const P=(x,z,a,u=0,d=.1)=>({x:+(x+Math.sin(a)*d+Math.cos(a)*u).toFixed(2),z:+(z+Math.cos(a)*d-Math.sin(a)*u).toFixed(2)});

const finds=[
{id:'witikon-elefant',title:'The one that stayed',caption:'In 1898 the Verschönerungsverein put an elephant, a crocodile and two seals into this stream. Only the elephant is left. Why the brook was called Elefantenbach, nobody knows.',hint:'Down in the Stöckentobel, by the footbridge, somebody is blowing water.',x:3449,z:1135,ry:PI,build(kit){const b=make(kit),r=kit.rng('elefant'),S='#99958a',M='#7e8468';
  b.cyl(0,-.5,.1,1.75,1.75,.56,'#6d8f8c','paint',26);for(let i=0;i<30;i++){const a=i/30*PI*2,q=1.72+r()*.18;ell(b,Math.cos(a)*q,.02,.1+Math.sin(a)*q,.17+r()*.12,.13+r()*.09,.17+r()*.1,['#8b887e','#a19c90','#77776d',M][i%4],'stone',7)}
  b.at(-.15,.02,-.05,.75,()=>{ell(b,0,.95,-.1,.46,.47,.68,S,'stone',16);ell(b,0,1.05,-.42,.41,.41,.36,S,'stone',12);
   for(const s of[-1,1])for(const z of[-.45,.3]){b.cyl(s*.25,-.1,z,.17,.18,.85,S,'stone',12);for(let i=-1;i<2;i++)ell(b,s*.25+i*.07,.09,z+.155,.034,.04,.025,'#b9b4a6','stone',6)}
   ell(b,0,1.3,.62,.31,.34,.31,S,'stone',14);ell(b,0,1.52,.58,.22,.17,.22,S,'stone',12);
   for(const s of[-1,1]){b.at(s*.3,1.3,.46,s*.55,()=>{ell(b,s*.17,-.05,0,.25,.35,.04,'#8f8b80','stone',12);ell(b,s*.17,-.04,.03,.18,.27,.025,'#a7a297','stone',10)});b.sphere(s*.19,1.4,.85,.035,'#23211e','paint',8);b.tube([[s*.15,1.13,.84],[s*.19,1.06,1.0],[s*.17,1.12,1.14]],.032,'#d8d2c0','stone',7,true)}
   b.tube([[0,1.25,.85],[0,.98,1.05],[0,.92,1.25],[0,1.1,1.42],[0,1.3,1.46]],.092,S,'stone',10,true);
   for(let i=0;i<5;i++){const a=(i-2)*.13;b.tube([[0,1.3,1.46],[a,1.68,1.6],[a*2,1.55,1.85],[a*3,.06,2.1]],.013,'#d7ecef','paint',5,true)}
   b.tube([[0,1.1,-.74],[.04,.8,-.86],[0,.5,-.82]],.028,S,'stone',6,true);ell(b,.04,1.43,-.15,.22,.03,.36,M,'leaf',9)});
  // post from those who left
  b.box(1.55,-.4,1.35,.09,1.42,.09,'#6b4d33','wood').box(1.55,1.02,1.35,.42,.3,.3,'#d9b234','paint').box(1.55,1.32,1.35,.48,.04,.36,'#b18f20','paint');b.text('ELEFANT',1.55,1.14,1.52,{size:.07,color:'#2a251b'});
  b.box(1.55,.52,1.42,.82,.4,.03,'#efe6cc');b.text('Schöne Grüsse vom Nil\nKrokodil & 2 Seehunde',1.55,.72,1.45,{size:.058,color:'#3b3a55',font:'Georgia,serif'});return b}},

{id:'witikon-nein',title:'Twenty said no',caption:'In 1931 Witikon voted on joining Zurich: 85.5 per cent said yes and only 20 voters said no. The marriage took place in 1934.',hint:'A ballot box in the old upper village, on Loorenstrasse.',...P(4370.1,1538.5,1.87),ry:1.87,build(kit){const b=make(kit);
  table(b,-.3,.75,1.7,.7,.78);b.box(-.75,.78,.72,.42,.4,.34,'#7a5233','wood').box(-.75,1.18,.72,.46,.03,.38,'#5c3c25','wood').box(-.75,1.212,.72,.22,.004,.03,'#1d1511');b.text('URNE',-.75,.98,.9,{size:.1,color:'#f3e6c4',font:'Georgia,serif'});
  for(let i=0;i<14;i++)b.at(-.2,.78+i*.017,.8,Math.sin(i*4)*.13,()=>b.box(0,0,0,.24,.014,.17,i%2?'#f4efe0':'#e6dfcb'));b.text('JA',-.2,.92,.905,{size:.09,color:'#2f6b45'});
  b.box(.25,.78,.8,.24,.045,.17,'#efe3d2');b.text('NEIN',.25,.95,.8,{size:.07,color:'#a02a24',bg:'#f6f1e4'});
  person(b,-.35,0,.22,0,{coat:'#3a3f47',hat:'felt',beard:'#a9a49a',hands:[[-.32,1.0,.32],[.3,1.0,.32]]});
  person(b,1.2,0,.75,-.5,{coat:'#5b6b48',legs:'#4a3b2d',hat:'felt',hatCol:'#5a4632',hair:'#8d8a84',beard:'#8d8a84',nod:.12,hands:[[-.13,1.18,.24],[.13,1.14,.26]]});b.at(1.2,0,.75,-.5,()=>{b.box(0,1.2,.31,.3,.2,.012,'#f6f1e4');b.text('NEIN!',0,1.3,.325,{size:.09,color:'#a02a24'})});
  b.box(-.3,1.86,.05,1.75,.62,.05,'#24332c','wood');b.text('Eingemeindig 1931\nJA 85,5 %   NEIN 20 Stimme',-.3,2.17,.09,{size:.115,color:'#f1efe4',font:'Georgia,serif'});cat(b,-1.5,0,.7,.4,'#5d5a55');return b}},

{id:'witikon-chileli',title:'Thirteen chapels, one tired pen',caption:'S’alt Chileli first turns up in a document of 1270, listed with twelve other chapels of the Grossmünster. Somebody had to write them all down.',hint:'By the wall of the old church on the hill, a monk is counting.',x:4326.8,z:1670.3,ry:-.45,build(kit){const b=make(kit);
  const ch=(x,y,z,w,roof,t)=>b.at(x,y,z,0,()=>{b.box(0,0,0,.24,.15,.16,w).gable(0,.15,0,.24,.11,.16,roof,'tile',.02,w).box(-.14,0,0,.09,.27,.09,w).spire(-.14,.27,0,.065,.17,roof,'tile',4).box(.02,.05,.083,.03,.07,.006,'#33312c').box(.075,.05,.083,.03,.07,.006,'#33312c').box(-.14,.17,.047,.03,.05,.006,'#33312c')},t);
  b.box(.75,-.5,.32,2.2,.85,.5,'#7a5233','wood').box(.75,.35,.22,2.2,.33,.28,'#8a603d','wood').box(.75,.68,.13,2.2,.3,.16,'#7a5233','wood');
  for(let i=0;i<6;i++)ch(-.15+i*.36,.35,.47,'#ece5d4',i%2?'#8a4632':'#6d5140',1);for(let i=0;i<6;i++)ch(-.15+i*.36,.68,.28,i%2?'#ddd3bd':'#ece5d4',i%2?'#6d5140':'#8a4632',1);ch(.78,.98,.14,'#fbf7ec','#a14a30',1.45);b.text('WITIKON',.76,.82,.225,{size:.075,color:'#f7e3a6',font:'Georgia,serif'});
  b.at(-1.05,0,.35,.3,()=>{b.box(0,0,-.05,.5,.46,.36,'#5c3c25','wood');robe(b,0,.0,'#5a4334','#d8c89c');person(b,0,0,0,0,{sit:1,coat:'#5a4334',legs:'#5a4334',bald:1,nod:.35,asleep:1,hands:[[-.2,.92,.42],[.2,.92,.42]]});b.torus&&b.at(0,1.29,-.02,0,()=>b.torus(0,0,0,.098,.022,'#4b3524','matte',14),1,PI/2);
   b.at(0,.86,.52,0,()=>b.box(0,0,0,.8,.035,.42,'#7a5233','wood').box(.02,.04,0,.5,.008,.34,'#f0e5c6'),1,.18);b.box(0,-.3,.55,.1,1.15,.1,'#5c3c25','wood');b.tube([[.2,.94,.44],[.27,1.16,.38]],.008,'#f6f3ea','matte',5);b.cyl(.33,.87,.5,.03,.03,.06,'#1f1c1a','paint',9)});
  b.at(-1.05,0,.35,.3,()=>b.box(0,.12,.74,.44,.72,.008,'#f0e5c6').text('Anno 1270\nI  II  III  IV\nV  VI  VII\nVIII  IX  X\nXI  XII  ...',0,.5,.752,{size:.058,color:'#54301f',font:'Georgia,serif'}));return b}},

{id:'witikon-zehnten',title:'A tug-of-war over the tenth',caption:'Witikon is first mentioned on 28 April 946, in a quarrel over its tithes between the Grossmünster canons and the parish of St. Peter.',hint:'Two men of God and one sheaf of wheat, at the lower end of Berghaldenstrasse.',...P(4271.6,1743.3,2.86),ry:2.86,build(kit){const b=make(kit);
  for(const s of[-1,1]){const x=s*.86,c=s<0?'#40464f':'#7c3b32';b.at(x,0,.7,0,()=>{robe(b,0,0,c,'#d8c89c');person(b,0,0,0,-s*PI/2,{coat:c,legs:c,bald:1,beard:s<0?'#b9b3a6':undefined,skin:s<0?'#d39b7c':'#dba987',hands:[[-.1,1.0,.52],[.1,1.08,.5]]});b.at(0,1.7,0,0,()=>b.torus(0,0,0,.1,.024,s<0?'#b9b3a6':'#5d3d25','matte',14),1,PI/2)},1,0,-s*.13)}
  b.at(0,1.12,.7,0,()=>{for(let i=0;i<22;i++){const a=i*2.4,q=.02+.018*Math.sqrt(i);b.tube([[-.42,Math.cos(a)*q*1.8,Math.sin(a)*q*1.8],[0,Math.cos(a)*q*.7,Math.sin(a)*q*.7],[.36,Math.cos(a)*q*2,Math.sin(a)*q*2]],.009,i%3?'#d9b45a':'#c69a3f','matte',4,true);b.at(.36,Math.cos(a)*q*2,Math.sin(a)*q*2,0,()=>b.cyl(0,0,0,.021,.008,.13,'#e3c069','matte',5),1,0,-PI/2)}b.at(0,0,0,0,()=>b.cyl(0,-.03,0,.075,.075,.06,'#8a5a2c','matte',10),1,0,PI/2)});
  for(let i=0;i<10;i++)b.at(-1.55+(i%5)*.13,i>4?.3:0,.35,0,()=>ell(b,0,.13,0,.09,.15,.13,'#d2ad58','matte',7));crate(b,1.6,0,.45,.5,.26,.4);for(let i=0;i<9;i++)ell(b,1.44+(i%3)*.15,.27,.33+Math.floor(i/3)*.12,.045,.055,.045,'#f1e5d1','paint',8);
  // the hen has an opinion
  b.at(0,0,1.15,2.6,()=>{ell(b,0,.2,0,.11,.12,.16,'#a85c32');ell(b,0,.33,.12,.05,.09,.05,'#a85c32');b.at(0,.36,.16,0,()=>b.cone(0,0,0,.018,.05,'#e0a63a','matte',5),1,PI/2);ell(b,0,.43,.12,.012,.035,.04,'#c3322b');ell(b,0,.31,-.15,.03,.12,.07,'#5b3423');for(const s of[-1,1])b.cyl(s*.04,0,.01,.009,.009,.12,'#d99a34','matte',5).sphere(s*.04,.37,.145,.009,'#111','paint',5)});
  plaque(b,'28. APRIL 946',0,2.15,.05,{size:.1});return b}},

{id:'witikon-direkt',title:'Still waiting for the direct bus',caption:'For decades Witikon asked for a bus straight into the city centre without changing. It came in December 2017. Nobody has told him.',hint:'Someone very patient near the stops in the centre of Witikon.',...P(3766,1584,-.02),ry:-.02,build(kit){const b=make(kit),W='#c9352c';
  b.box(0,.42,.55,1.7,.05,.42,'#8a603d','wood').box(0,.7,.34,1.7,.28,.04,'#8a603d','wood');for(const s of[-1,1])b.box(s*.7,-.5,.52,.06,.92,.36,'#3a4348','metal');
  person(b,-.25,0,.48,0,{sit:1,coat:'#54697a',beard:'#eeeae0',hair:'#eeeae0',hat:'wool',hatCol:'#2b57ad',nod:.12,hands:[[-.13,.84,.34],[.13,.84,.34]]});ell(b,-.25,.98,.66,.1,.26,.05,'#eeeae0');
  for(const s of[-1,1])b.at(-.25+s*.07,.84,.86,0,()=>b.cyl(0,-.05,0,.008,.008,.34,'#d9c9a2','wood',5),1,0,s*.7);
  const sc=[[-.25,.8,.9],[-.25,.5,1.06],[-.1,.06,1.15],[.7,.05,1.2],[1.35,.05,1.05],[1.45,.05,.7],[1.1,.12,.5],[1.0,.46,.5]];for(let i=1;i<sc.length;i++){const p=sc[i-1],q=sc[i];for(let k=0;k<5;k++){const t=(k+.5)/5,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t,z=p[2]+(q[2]-p[2])*t;ell(b,x,y,z,.115,i>2&&i<6?.035:.07,.1,(i*5+k)%4<2?W:'#f3eee2','matte',7)}}
  b.sphere(.3,.55,.62,.09,W,'matte',10);cat(b,.62,.47,.55,.2,'#4c4743',{lie:1});b.cyl(-.8,.47,.55,.045,.045,.22,'#3f7a48','metal',10).cyl(-.8,.69,.55,.035,.035,.05,'#d9dad6','metal',10);
  b.cyl(-1.35,-.4,.6,.035,.035,2.7,'#8b9094','metal',9).box(-1.35,1.85,.6,.62,.42,.05,'#1f4fa0','paint');b.text('DIREKT\nIN D STADT',-1.35,2.06,.64,{size:.1});b.box(-1.35,1.15,.63,.4,.55,.03,'#f7f5ee');b.text('Dezember 2017\nFahrplan neu\n(bitte lesen)',-1.35,1.43,.655,{size:.045,color:'#22262b'});
  for(let i=0;i<4;i++)b.tube([[-1.32,1.84,.62],[-1.05+i*.05,1.5-i*.12,.6]],.003,'#dfe3e4','matte',3);pigeon(b,.95,0,1.0,-2.6);return b}},

{id:'witikon-spitteler',title:'Olympian spring cleaning',caption:'Carl Spitteler, who gave this street its name, won the 1919 Nobel Prize in Literature for his epic “Olympian Spring”. The cat prefers prose.',hint:'A writing desk in bloom on Carl-Spitteler-Strasse.',...P(3861.1,1633.8,-1.01),ry:-1.01,build(kit){const b=make(kit),r=kit.rng('olymp');
  table(b,0,.75,1.5,.75,.78,'#6b432b');b.box(-.5,.55,1.125,.42,.16,.02,'#8a5a38','wood').sphere(-.5,.63,1.145,.02,'#d9b24a','gold',7).box(.5,.55,1.125,.42,.16,.02,'#8a5a38','wood').sphere(.5,.63,1.145,.02,'#d9b24a','gold',7);
  for(let i=0;i<9;i++)b.at(.1,.78+i*.012,.72,Math.sin(i*3)*.12,()=>b.box(0,0,0,.36,.01,.46,i%2?'#f4efe0':'#e9e1cb'));cat(b,.1,.885,.7,.5,'#c98241',{lie:1});b.box(.1,.6,1.15,.34,.02,.01,'#6b432b');
  b.cyl(-.42,.78,.62,.045,.045,.07,'#1c2433','paint',10).tube([[-.42,.84,.62],[-.36,1.04,.55],[-.27,1.18,.52]],.011,'#f6f3ea','matte',5,true);
  b.at(-.52,.93,.92,.25,()=>{b.at(0,0,0,0,()=>b.cyl(0,-.012,0,.12,.12,.024,'#e3b545','gold',22).cyl(0,.012,0,.1,.1,.006,'#c9962f','gold',22),1,PI/2-.2);b.box(0,-.15,-.03,.16,.03,.08,'#4a2f1c','wood')});b.text('1919',-.52,.93,.965,{size:.055,color:'#6a4a12',font:'Georgia,serif'});
  // a lamp, a column and the laurels
  b.cyl(1.25,-.4,.55,.24,.22,.5,'#d9d2c1','stone',14);b.cyl(1.25,.1,.55,.16,.145,1.0,'#e8e2d3','stone',14);for(let i=0;i<10;i++){const a=i/10*PI*2;b.cyl(1.25+Math.cos(a)*.155,.12,.55+Math.sin(a)*.155,.014,.013,.96,'#cfc7b4','stone',5)}b.box(1.25,1.1,.55,.42,.08,.42,'#e8e2d3','stone');
  for(let i=0;i<22;i++){const a=i/22*PI*2;b.at(1.25+Math.cos(a)*.15,1.22+.02*(i%2),.55+Math.sin(a)*.15,-a,()=>ell(b,0,0,0,.03,.022,.065,i%2?'#4f7a3a':'#6b9148','leaf',6))}
  for(let i=0;i<26;i++){const x=-1.65+i*.125,z=1.28+r()*.28,h=.24+r()*.16,c=['#d0332d','#e9b52f','#e87aa0','#f4efe2'][i%4];b.cyl(x,-.1,z,.009,.008,h+.1,'#4b7d3a','leaf',4);ell(b,x,h+.03,z,.034,.05,.034,c,'paint',7);b.at(x,.02,z,r()*6,()=>ell(b,.03,.08,0,.012,.1,.03,'#5a8f45','leaf',6))}
  for(let i=0;i<6;i++)b.at(-1.3+i*.25,1.35+Math.sin(i*1.7)*.22+i*.05,.55,i,()=>b.box(0,0,0,.2,.006,.27,'#f7f3e6'),1,.5+i*.2,.3);b.box(0,.42,.2,.46,.05,.42,'#7a5233','wood').box(0,.47,.02,.46,.55,.04,'#7a5233','wood').box(0,-.4,.2,.38,.82,.34,'#5c3c25','wood');
  plaque(b,'Carl-Spitteler-Strasse',0,2.1,.05,{size:.1});return b}},

{id:'witikon-katzenschwanz',title:'Nine cats, eight tails',caption:'Witikon really has a Katzenschwanzstrasse, a Cat’s Tail Street. The ninth cat would rather not talk about it.',hint:'Tails in a row on the street that is named after one.',...P(4567.9,1101.5,1.26),ry:1.26,build(kit){const b=make(kit);
  b.box(0,-.8,.5,3.5,1.8,.28,'#a39c8d','stone').box(0,1.0,.5,3.6,.07,.36,'#8b8477','stone');for(let i=0;i<12;i++)for(let j=0;j<4;j++)b.box(-1.6+i*.29+(j%2)*.12-.03,.06+j*.235,.645,.25,.19,.02,['#b2aa99','#968f81','#a8a193'][(i*2+j)%3],'stone');
  const C=['#c98241','#3a3735','#8f8a83','#e9e2d3','#7a5a42','#c7a878','#55524e','#d59a58','#2d2b2a'];C.forEach((c,i)=>{const x=-1.44+i*.36;b.at(x,1.07,.47,PI,()=>{ell(b,0,.14,.02,.1,.15,.12,c);ell(b,0,.24,-.03,.075,.12,.08,c);ell(b,0,.37,-.07,.075,.066,.066,c);for(const s of[-1,1])b.at(s*.045,.41,-.07,0,()=>b.cone(0,0,0,.026,.065,c,'matte',5),1,0,-s*.2)});
   if(i===6){b.sphere(x,1.13,.6,.035,c,'matte',8);return}const w=Math.sin(i*2.1)*.09,l=.45+.08*Math.sin(i*5);b.tube([[x,1.13,.58],[x,1.1,.71],[x+w*.3,1.07-l*.5,.72],[x+w,1.07-l,.73],[x+w*2.2,1.07-l-.02,.76]],.025,c,'matte',7,true);b.sphere(x+w*2.2,1.07-l-.02,.76,.026,i%3?c:'#f2ead9','matte',7)});
  // what they are all looking at
  b.box(0,1.85,.13,.26,.27,.2,'#9a6b42','wood').gable(0,2.12,.13,.28,.12,.2,'#7b3a2c','tile',.04,'#9a6b42').cyl(0,1.92,.3,.008,.008,.01,'#333').sphere(0,2.0,.215,.036,'#1b1512','matte',9);b.at(0,1.88,.3,0,()=>b.box(0,0,0,.02,.015,.14,'#5c3c25','wood'));ell(b,0,1.955,.34,.035,.045,.05,'#e3c23c');ell(b,0,2.01,.365,.03,.028,.03,'#2d6da8');b.sphere(.018,2.015,.392,.006,'#111','paint',5).sphere(-.018,2.015,.392,.006,'#111','paint',5);
  plaque(b,'Katzenschwanzstrasse',0,.5,.67,{size:.12});return b}},

{id:'witikon-kuh',title:'Head of the only industry',caption:'As late as 1923 the count found not one industrial worker in Witikon. The village lived from its fields and its forest.',hint:'Near the Meyerhof barn, somebody is being milked.',...P(4251.4,1452.2,-2.56),ry:-2.56,build(kit){const b=make(kit),r=kit.rng('kuh'),c='#8d7663',d='#6f5a4b',w='#e6dccb';
  b.at(-.1,0,.85,0,()=>{ell(b,0,.98,0,.72,.36,.33,c,'matte',16);ell(b,-.5,1.02,0,.3,.35,.31,c);ell(b,.52,1.05,0,.3,.34,.27,d);for(const x of[-.55,.55])for(const s of[-1,1]){b.cyl(x,.05,s*.17,.055,.095,.75,d,'matte',9);b.cyl(x,0,s*.17,.068,.06,.09,'#2b2522','matte',9)}
   ell(b,-.32,.66,.03,.17,.13,.15,'#d9a493');for(const s of[-1,1])b.cyl(-.32+s*.06,.5,.1,.018,.022,.08,'#cf9180','matte',6);b.tube([[-.78,1.15,0],[-.9,.95,.02],[-.88,.5,.03]],.022,d,'matte',6,true);ell(b,-.88,.42,.03,.045,.12,.045,'#3a2f28');
   limb(b,[[.62,1.12,0],[.95,1.32,.08]],.17,d);b.at(1.05,1.38,.12,.95,()=>{ell(b,0,0,.02,.15,.17,.18,d);ell(b,0,-.09,.2,.1,.1,.17,c);ell(b,0,-.12,.33,.095,.08,.07,w);for(const s of[-1,1]){b.sphere(s*.035,-.1,.395,.013,'#2b2020','matte',6).sphere(s*.12,.04,.13,.024,'#15110f','paint',8);ell(b,s*.23,.04,-.02,.12,.055,.03,c);b.tube([[s*.1,.14,-.02],[s*.2,.22,0],[s*.2,.33,.05]],.022,'#e8dfc8','matte',6,true)}});
   b.at(.86,1.27,.06,0,()=>b.torus(0,0,0,.215,.022,'#7b2d28','matte',16),1,0,0);b.lathe(.86,.86,.12,[[.1,0],[.085,.08],[.06,.17],[.02,.19]],'#d9a93f','gold',12)});
  b.cyl(-.5,0,1.72,.02,.02,.3,'#7a5233','wood',6).cyl(-.5,.3,1.72,.15,.15,.04,'#8a603d','wood',12);b.at(-.5,-.14,1.72,PI,()=>person(b,0,0,0,0,{sit:1,coat:'#3f5f86',legs:'#4a3b2d',hat:'felt',hatCol:'#6a5136',hands:[[-.09,.72,.46],[.09,.72,.46]]}));b.cyl(-.42,0,1.12,.12,.15,.26,'#b9bdc0','metal',14).cyl(-.42,.24,1.12,.135,.135,.012,'#fbf8ee','matte',14);
  for(let i=0;i<46;i++){const a=r()*6,q=r()*.36;b.at(1.35+Math.cos(a)*q,.02+(.38-q)*.6*r(),.95+Math.sin(a)*q,r()*6,()=>b.box(0,0,0,.36,.02,.02,i%3?'#cdb45f':'#a8a850'),1,r()*.8,r()*.8)}
  b.box(-.1,1.75,.05,1.75,.5,.04,'#5c3c25','wood');b.text('Volkszählung 1923\nFabrikarbeiter: 0   Chüe: jede Menge',-.1,2.0,.08,{size:.085,color:'#f3e6c4',font:'Georgia,serif'});cat(b,.25,0,1.65,-1.4,'#3a3735');return b}},

{id:'witikon-steine',title:'Solid neighbourhood',caption:'Verrucanoweg, Diabasweg, Glimmerweg: a corner of Witikon has its paths named after rocks. He is testing whether they live up to it.',hint:'Listen for a small hammer on the Glimmerweg.',x:3683.9,z:1750.3,ry:.59,build(kit){const b=make(kit),r=kit.rng('stein');
  const rock=(x,z,s,c,c2,spark,n)=>{for(let i=0;i<4;i++)b.at(x+(r()-.5)*s*.8,s*(i==3?.55:.2),z+(r()-.5)*s*.5,r()*6,()=>ell(b,0,0,0,s*(.6-.07*i),s*(.52-.06*i),s*.48,i%2?c2:c,'stone',6),1,r()*.5,r()*.5);for(let i=0;i<(spark?34:14);i++){const a=(i/(spark?34:14)-.5)*2.6,h=.1+r()*.75;b.at(x+Math.sin(a)*s*.62*(1.1-h*.5),s*h,z+Math.cos(a)*s*.56*(1.1-h*.4),a,()=>b.box(0,0,0,.035,.03,.012,spark||'#c9b8ae',spark?'gold':'stone'),1,r(),r()*3)}
   b.box(x,-.3,z+s*.75,.03,.55,.03,'#6b4d33','wood').box(x,.2,z+s*.75+.02,.62,.17,.02,'#f4efe0','wood');b.text(n,x,.285,z+s*.75+.04,{size:.085,color:'#2b2a28'})};
  rock(-1.25,.2,.62,'#7b4a4c','#8d5a58',0,'VERRUCANO');rock(-.1,0,.6,'#47584d','#394a42',0,'DIABAS');rock(1.6,.1,.5,'#a9a79f','#c0bcae','#efe2b0','GLIMMER');
  person(b,.75,-.1,.62,-.95,{sit:1,coat:'#b0793a',legs:'#5b5a48',hat:'felt',hatCol:'#c7b48a',beard:'#8d8a84',nod:.2,hands:[[-.18,.85,.42],[.24,1.05,.36]]});b.box(.8,-.3,.58,.4,.65,.34,'#7a5233','wood');b.at(.75,-.1,.62,-.95,()=>b.at(.24,1.02,.38,0,()=>b.cyl(0,-.08,0,.014,.014,.34,'#8a603d','wood',6).box(0,.24,.02,.05,.05,.2,'#8b9094','metal'),1,.5));
  b.at(.65,.0,1.35,.3,()=>{b.box(0,-.2,0,.55,.22,.34,'#a9814f','wood');ell(b,-.05,.09,0,.17,.1,.11,'#a86b34');for(let i=-1;i<2;i++)b.at(-.05+i*.08,.17,0,0,()=>b.box(0,0,0,.02,.02,.13,'#d9a865'),1,0,.2)});b.text('ZNÜNI',.68,-.02+.03,1.55,{size:.07,color:'#2b2a28',bg:'#f4efe0'});return b}},

{id:'witikon-coiffeur',title:'Short back and sleep',caption:'Two o’clock, no customers. The dog has taken the next appointment.',hint:'Look into the hairdresser’s window at the centre.',...P(3750.5,1584,-.02),ry:-.02,build(kit){const b=make(kit);bay(b,2.5,1.75,1.15,.55,'#2f5d5a','#e9e2d0',()=>{
  b.cyl(-.5,.02,.5,.22,.18,.05,'#b9bdc0','metal',14).cyl(-.5,.05,.5,.05,.05,.3,'#b9bdc0','metal',9).box(-.5,.33,.5,.54,.1,.5,'#8e1f27','paint').box(-.5,.42,.24,.52,.62,.09,'#8e1f27','paint');for(const s of[-1,1])b.box(-.5+s*.28,.52,.5,.05,.05,.42,'#d9dad6','metal');
  b.at(-.5,-.08,.44,0,()=>person(b,0,0,0,0,{sit:1,coat:'#f3f1ea',legs:'#2c3038',asleep:1,nod:.3,tilt:.22,hair:'#2b2320',beard:'#2b2320',hands:[[-.28,.68,.28],[.28,.68,.28]]}));
  // the dog, caped, on a stool
  b.cyl(.55,0,.6,.16,.18,.42,'#7a5233','wood',12);b.at(.55,.42,.6,-.1,()=>{b.cyl(0,0,0,.24,.09,.4,'#dfe9ee','matte',16);ell(b,0,.5,.0,.13,.13,.13,'#c9a677','matte',12);ell(b,0,.46,.12,.065,.055,.09,'#e4d2b1');b.sphere(0,.48,.21,.022,'#1d1715','paint',7);for(const s of[-1,1]){b.sphere(s*.05,.54,.115,.016,'#1d1715','paint',7);ell(b,s*.14,.46,0,.04,.12,.06,'#8d6a43')}for(let i=0;i<7;i++)b.sphere(-.09+i*.03,.63+Math.sin(i/6*PI)*.04,.02,.04,'#d8b98a','matte',7)});
  b.cyl(.55,.98,.095,.28,.28,.01,'#fff');b.box(.55,.85,.1,.6,.62,.03,'#8a603d','wood').box(.55,.89,.12,.52,.54,.012,'#a8c3cc','paint');for(let i=0;i<5;i++)b.cyl(1.0,.62,.14+i*.09,.022,.022,.1+.03*(i%3),['#c9352c','#2b57ad','#d9b234','#3f7a48','#e8e4d8'][i],'paint',7);b.box(1.03,.58,.32,.22,.03,.5,'#8a603d','wood')});
  b.cyl(-1.48,1.2,.35,.075,.075,.7,'#f6f3ea','paint',12);for(let i=0;i<7;i++)b.at(-1.48,1.27+i*.095,.35,0,()=>b.cyl(0,0,0,.079,.079,.035,i%2?'#2b57ad':'#c9352c','paint',12),1,0,.35);b.sphere(-1.48,1.95,.35,.08,'#d9dad6','metal',10).box(-1.48,1.5,.15,.03,.03,.34,'#8b9094','metal');b.text('Bin gleich wieder wach',0,.38,1.18,{size:.12,color:'#f6f3ea'});return b}},

{id:'witikon-fuchs',title:'He knows it is not cardboard day',caption:'Zurich’s foxes come to town at night. This one has read the collection calendar and is appalled.',hint:'Rustling behind the bins on Buchzelgstrasse.',...P(3997.4,1382.3,.15),ry:.15,build(kit){const b=make(kit);
  for(const[x,c]of[[-1.25,'#4b5358'],[-.55,'#3f6b45']]){b.box(x,.1,.45,.56,.9,.58,c,'paint').box(x,1.0,.47,.6,.07,.64,'#33393c','paint').box(x,.9,.77,.4,.05,.05,'#33393c','paint').box(x,-.3,.45,.5,.42,.5,'#2a2d2f');for(const s of[-1,1])b.at(x+s*.2,.09,.2,0,()=>b.cyl(0,-.03,0,.09,.09,.06,'#1c1e20','matte',12),1,0,PI/2)}b.text('Bioabfall',-.55,.6,.755,{size:.09});b.text('Kehricht',-1.25,.6,.755,{size:.09});
  for(const[x,z,s]of[[.05,.4,1],[.42,.5,.85]]){ell(b,x,.22*s,z,.24*s,.26*s,.21*s,'#eef1f2','paint',12);b.cyl(x,.44*s,z,.035,.075,.12,'#eef1f2','paint',8).cyl(x,.45*s,z,.045,.045,.025,'#2b57ad','paint',8)}
  for(let i=0;i<5;i++)b.at(1.2,.0+i*.085,.45,Math.sin(i*3)*.1,()=>b.box(0,0,0,.62,.08,.42,i%2?'#b98d58':'#a87c4a'));b.tube([[.88,.0,.67],[.88,.44,.67]],.008,'#e8e1cc','matte',4);b.tube([[1.2,.02,.69],[1.2,.44,.69]],.01,'#e8e1cc','matte',4);
  fox(b,.35,0,1.05,.15);b.at(.98,0,1.12,-.35,()=>{b.box(0,0,0,.42,.55,.012,'#f7f5ee').box(0,.44,.01,.42,.1,.008,'#1f4fa0').text('Entsorgung',0,.49,.022,{size:.055});for(let i=0;i<20;i++)b.box(-.15+(i%5)*.075,.36-Math.floor(i/5)*.09,.01,.055,.065,.006,i===13?'#c9352c':i%6==2?'#b98d58':'#d9e0e4')},1,-.18);
  ell(b,-.2,.03,1.1,.09,.03,.05,'#d9c23c');b.tube([[-.28,.02,1.1],[-.2,.06,1.12],[-.1,.02,1.16]],.018,'#e0c53a','matte',6,true);return b}},

{id:'witikon-fondue',title:'Table for three, above the fog',caption:'Witikon sits some 200 metres higher than the lake. When the town below disappears in fog, there is sun up here with a little luck, and fondue without any.',hint:'It smells of cheese and kirsch on Trichtenhausenstrasse.',...P(4598.6,1714,-1.04),ry:-1.04,build(kit){const b=make(kit);
  b.box(0,-.8,.85,3.2,.98,1.6,'#8a8f92','stone');for(let i=0;i<13;i++)b.box(-1.5+i*.25,.18,.85,.22,.03,1.62,i%2?'#93683f':'#a0744a','wood');b.at(0,.21,0,0,()=>{b.railing([[-1.55,0,1.6],[-1.55,0,.1]],.85,'#3a4348').railing([[1.55,0,1.6],[1.55,0,.1]],.85,'#3a4348');
   b.cyl(0,0,.8,.24,.05,.05,'#3a4348','metal',14).cyl(0,0,.8,.04,.04,.7,'#3a4348','metal',8).cyl(0,.7,.8,.5,.5,.04,'#a0744a','wood',24).cyl(0,.742,.8,.47,.47,.006,'#c9352c','matte',24);
   b.cyl(0,.75,.8,.09,.09,.03,'#2a2a2a','metal',12).sphere(0,.8,.8,.03,'#ffb545','light',7);for(let i=0;i<3;i++){const a=i*2.1;b.cyl(Math.cos(a)*.11,.75,.8+Math.sin(a)*.11,.008,.008,.11,'#2a2a2a','metal',5)}b.lathe(0,.86,.8,[[.09,0],[.16,.03],[.17,.11],[.155,.11],[.14,.09],[0,.09]],'#b5472f','paint',18).cyl(0,.93,.8,.15,.15,.025,'#f0d47c','paint',16);b.at(.16,.93,.8,0,()=>b.cyl(0,0,0,.02,.025,.17,'#b5472f','paint',8),1,0,-PI/2);
   for(const s of[-1,1]){b.box(s*.95,.4,.72,.44,.05,.44,'#5c3c25','wood').box(s*1.15,.42,.72,.04,.55,.44,'#5c3c25','wood');for(const j of[-1,1])b.box(s*.95+j*.18,0,.72,.05,.4,.36,'#5c3c25','wood');person(b,s*.95,-.03,.72,-s*(PI/2-.3),{sit:1,coat:s<0?'#8e2f3a':'#2f5d7c',hat:'wool',hatCol:s<0?'#d9b234':'#b8322c',scarf:s<0?'#f1ece0':'#3f7a48',hair:s<0?'#8a5a2c':'#4b3524',hands:[[-.16,.92,.5],[.2,.9,.42]]});b.tube([[s*.42,.95,.82],[s*.06,.96,.8]],.006,'#d9dad6','metal',5);glass(b,s*.33,.75,.98)}
   for(let i=0;i<8;i++)b.at(-.1+(i%4)*.07,.76+(i>3?.04:0),1.08,i,()=>b.box(0,0,0,.055,.045,.05,'#d9a865'));
   // the third guest melts a little
   b.sphere(0,.28,.28,.27,'#f7f9fa','matte',14).sphere(0,.68,.3,.2,'#f7f9fa','matte',14).sphere(0,.98,.3,.145,'#f7f9fa','matte',14);b.at(0,.98,.44,0,()=>b.cone(0,0,0,.025,.16,'#e07a2a','matte',7),1,PI/2);for(const s of[-1,1]){b.sphere(s*.05,1.02,.43,.016,'#1b1b1b','matte',6);b.tube([[s*.17,.75,.32],[s*.38,.95,.42],[s*.44,1.08,.44]],.013,'#5c3c25','wood',5)}for(let i=-2;i<3;i++)b.sphere(i*.025,.925+Math.abs(i)*.007,.435,.009,'#1b1b1b','matte',5);b.cyl(0,1.09,.3,.17,.17,.015,'#24262a','matte',14).cyl(0,1.1,.3,.11,.1,.17,'#24262a','matte',14).cyl(0,1.115,.3,.113,.111,.035,'#c9352c','matte',14)});
  for(let i=0;i<9;i++)b.sphere(-1.5+i*.375,2.45-Math.sin(i/8*PI)*.14,.12,.035,'#ffd890','glow',7);b.tube([[-1.6,2.52,.1],[0,2.36,.12],[1.6,2.52,.1]],.006,'#33393c','matte',4,true);b.text('NEBELGRENZE',0,-.02+.02,1.67,{size:.12,color:'#23407a',bg:'#eef1f2'});return b}},
];

const S=(x,z,a,u,name,kind,color,text='#fff',o={})=>({...P(x,z,a,u,1.6),name,kind,color,text,...o});
const shops=[
S(3762.7,1584,-.02,-5,'Zentrum-Beck','bakery','#8a4b24','#fff3da',{awning:'#c9843e',blade:'Brot'}),
S(3762.7,1584,-.02,-13,'Coiffure Schnittpunkt','hairdresser','#2f5d5a','#f6f3ea'),
S(3762.7,1584,-.02,4,'Öpfel & Nuss','grocer','#3f7a48','#fff8e4',{awning:'#4c8a55'}),
S(3762.7,1584,-.02,13,'Papeterie Federstrich','stationery','#23407a','#f4f1e6'),
S(3683.9,1579.6,.36,-4,'Optik Weitsicht','optician','#1f3d4d','#dff1f4'),
S(3683.9,1579.6,.36,4,'Café Höhenluft','cafe','#7b2d28','#fbeed3',{awning:'#a5423a'}),
S(3695.3,1609.4,3.14,0,'Blumen Morgentau','flowers','#5a7f3c','#fff',{awning:'#87a95c'}),
S(3722.3,1585.9,-.03,0,'Chäs-Egge','cheese','#d9a62e','#33240f'),
S(3609.8,1607,3.13,0,'Velo Bergauf','bicycles','#c9352c','#fff',{blade:'Velo'}),
S(3602.9,1606.6,3.13,0,'Atelier Nadelöhr','tailor','#5a3d63','#f5e9f7'),
S(3578.5,1605.8,3.11,0,'Buchhandlung Eselsohr','books','#7a3b34','#f6ead2'),
S(3453.1,1572.7,2.56,0,'Trattoria Collina','restaurant','#2f6b45','#fff8e4',{awning:'#c23b30'}),
S(3428.3,1557.5,2.56,0,'Musikschule Taktvoll','music','#22343c','#f3e6c4'),
S(3857.5,1601.8,-2.87,0,'Physio Rückenwind','physiotherapy','#e8e4d8','#23617a'),
S(3847.8,1606,-2.58,0,'Zahnarzt Dr. Biss','dentist','#f2f3f1','#2b5d8c'),
S(3865.4,1572,.29,0,'Tierpraxis Pfotenweh','vet','#3b6f77','#fff'),
S(3914.1,1556.5,.26,0,'Weinkeller Südhang','wine','#6a2338','#f3dfc0'),
S(3940.7,1548.7,.32,0,'Fahrschule Handbremse','driving school','#1f4fa0','#fff'),
S(3826.9,1621.3,2.13,-5,'Apotheke Salbei','pharmacy','#2f7a55','#fff',{blade:'+'}),
S(3826.9,1621.3,2.13,5,'Haushalt Pfannestiel','hardware','#a5542a','#fff1dd'),
S(3847.4,1614.9,-1.01,0,'Spielwaren Purzel','toys','#e0a52e','#3a2414'),
S(4031.9,1522.4,.13,0,'Yoga Sunnesiite','yoga','#e6c9b0','#6b3f2c'),
S(4097.6,1499.2,.31,-7,'Pizzeria Belvedere','restaurant','#b8322c','#fff8e4'),
S(4097.6,1499.2,.31,7,'Uhren Unruh','watchmaker','#2a2d33','#e4b84a'),
S(4134.1,1485.1,.48,0,'Schreinerei Astloch','carpenter','#8a603d','#fff3da'),
S(4370.1,1538.5,1.87,-8,'Hofladen Oberdorf','grocer','#4d6b33','#f7efd8',{awning:'#6d8a4c'}),
S(4370.1,1538.5,1.87,8,'Töpferei Lehm & Laune','pottery','#a4552f','#fff0dc'),
S(4393,1544.5,-1.26,0,'Wirtschaft zum Zehnten','restaurant','#3b2a20','#e4b84a'),
S(4458.1,1380.1,-2.71,-9,'Sattlerei Hüst & Hott','saddler','#5c3c25','#f3e6c4'),
S(4458.1,1380.1,-2.71,9,'Brocki Estrich','second-hand','#c98a2e','#2b1d10'),
];

const lines=[
'Mir gönd i d Stadt. Ja, ich weiss, mir sind d Stadt.',
'Bi eus obe schiint d Sunne. Und dunde? Suppe.',
'De Bus fahrt direkt! Das het mis Grosi no erläbe wele.',
'Ufe isch s Training, abe isch d Belohnig.',
'Grüezi! Händ Sie das Velo würkli ohni Motor do ufe brocht?',
'Der Elefant? Immer dem Bach nach, er läuft nicht weg.',
'Früher war das alles Wiese. Heute ist es alles Wiese mit Tiefgarage.',
'Seit 1934 gehören wir zu Zürich. Man gewöhnt sich daran.',
'Am Sonntag gehen wir auf den Loorenkopf, von dort sieht man die Alpen und die Nachbarn.',
'Is this still Zurich? The cows seem unsure.',
'You cycled up from Klusplatz? Sit down. Water? Medal?',
'I moved here for the quiet. Then I met the church bells.'];

export default{id:'q-witikon',name:'Witikon',x:4133,z:1621,finds,shops,lines};
