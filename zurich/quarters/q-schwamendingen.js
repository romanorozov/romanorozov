// Schwamendingen-Mitte: the farming village that became a garden city. Twelve small scenes, the shops and the voices.
// Scenes at a wall stand with their back to it (z=0) and look to the street (+z).
import{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,bay,plaque,beast,fox,gnome,mini}from'./q-schwamendingen-figures.js';
const bench=(b,x,z,w=1.5,col='#7a5233')=>{for(const s of[-1,1])b.box(x+s*(w/2-.15),-.2,z,.07,.62,.36,'#3b4144','metal').box(x+s*(w/2-.15),.42,z-.2,.06,.45,.05,'#3b4144','metal');for(let i=0;i<3;i++)b.box(x,.42,z-.13+i*.13,w,.04,.11,col,'wood');for(let i=0;i<2;i++)b.box(x,.6+i*.15,z-.17,w,.11,.035,col,'wood')};
/** a blade of text on two posts */
const board=(b,s,x,z,w,h,y=.9,o={})=>{for(const k of[-1,1])b.box(x+k*(w/2-.05),-.4,z-.03,.06,y+h+.4,.05,'#6f5030','wood');b.box(x,y,z,w,h,.04,o.bg||'#f0e7cf','wood').text(s,x,y+h/2,z+.03,{size:o.size||.11,color:o.color||'#2b2420',weight:700,font:o.font})};

const finds=[
{id:'schwamendingen-vorspann',title:'Two horsepower, eight hooves',caption:'Schwamendingen’s farmers hired out horses and oxen to help carts over the Zürichberg. The original breakdown service.',hint:'Somebody is parked in front of the old inn without a permit, chewing.',x:2539.6,z:-3467.6,ry:.9,build(kit){const b=make(kit);
  b.at(.45,0,-.1,.95,()=>{beast(b,-.48,0,0,0,'#a8743f',{horns:1,dark:'#6d4726',muzzle:'#e3cdb4'});beast(b,.48,0,.05,0,'#d9c3a0',{horns:1,dark:'#a58a66',low:1,muzzle:'#c99a8a'});
   b.at(0,1.48,.72,PI/2,()=>b.cyl(0,-.75,0,.06,.06,1.5,'#6f4a2a','wood',10),1,0,0);b.tube([[-.85,1.55,.72],[-.48,1.62,.72],[0,1.52,.72],[.48,1.62,.72],[.85,1.55,.72]],.055,'#6f4a2a','wood',8,true);for(const s of[-.48,.48])for(const k of[-1,1])b.tube([[s+k*.3,1.57,.72],[s+k*.3,1.1,.8],[s,.82,.83]],.018,'#7c4c2a','matte',6,true);
   b.tube([[0,1.48,.7],[0,1.0,-.6],[0,.75,-1.35]],.04,'#6f4a2a','wood',8)});
  // the tail of the cart, with a load of milk
  b.at(-1.65,0,-1.55,.95,()=>{b.box(0,.72,0,1.1,.08,1.3,'#8d683f','wood');for(const s of[-1,1]){b.box(s*.55,.8,0,.05,.32,1.3,'#8d683f','wood');b.at(s*.68,.5,0,PI/2,()=>{b.torus(0,0,0,.46,.045,'#5d3d25','wood',22);b.sphere(0,0,0,.08,'#3b4144','metal',8);for(let i=0;i<4;i++)b.at(0,0,0,0,()=>b.box(0,-.44,0,.045,.88,.035,'#7a5233','wood'),1,0,i*PI/4)})}
   for(let i=0;i<4;i++){const x=i%2?.24:-.24,z=i<2?.32:-.25;b.lathe(x,.8,z,[[0,0],[.17,0],[.17,.42],[.09,.55],[.11,.6],[.11,.65],[0,.67]],'#aeb6ba','metal',12)}});
  person(b,2.35,0,.35,-.1,{coat:'#4a6fa3',hat:'felt',hatCol:'#6b5638',beard:'#8d8a84',hair:'#8d8a84',legs:'#5a4632',hands:[[-.32,.85,.12],[.36,1.15,.3]]});b.at(2.7,0,.65,0,()=>b.cyl(0,0,0,.016,.02,1.9,'#8b6b41','wood',6));
  board(b,'VORSPANN\nÜBERE BERG',-1.35,.95,1.2,.46,.5,{size:.13});return b}},

{id:'schwamendingen-hirschen',title:'Off duty',caption:'The Hirschen on Schwamendingerplatz dates from 1738. After all those years on the sign, the stag has come down for one himself.',hint:'The old inn by the square. Look for antlers at table height.',x:2536.5,z:-3485.4,ry:2.47,build(kit){const b=make(kit),G='#dba93c',g='gold';
  b.tube([[1.55,2.6,0],[1.55,2.6,1]],.022,'#26282b','metal',6);b.tube([[1.55,2.2,0],[1.55,2.3,.45],[1.55,2.58,.8]],.014,'#26282b','metal',6,true);for(const z of[.3,.85])b.tube([[1.55,2.6,z],[1.55,2.36,z]],.006,'#26282b','metal',4);b.at(1.55,2.02,.58,PI/2,()=>b.box(0,0,0,.78,.34,.03,'#2b4a34').text('BIN GLI\nWIDER DA',0,.17,.02,{size:.1,color:'#f3dd9b'}).text('',0,0,0));
  table(b,0,.95,1.35,.62,.74);b.box(-.05,-.2,.32,1.3,.65,.3,'#6f5030','wood');
  // the golden stag, sitting
  b.at(-.15,0,.36,.12,()=>{b.lathe(0,.44,0,[[0,0],[.2,.02],[.21,.16],[.17,.42],[.19,.58],[.1,.7]],G,g,14);for(const s of[-1,1]){b.tube([[s*.11,.52,.02],[s*.15,.52,.42],[s*.15,.1,.5]],.06,G,g,8);b.cyl(s*.15,0,.52,.07,.05,.12,'#5a3d1c','paint',8)}
   b.tube([[-.17,1.05,0],[-.33,.85,.2],[-.2,.82,.5]],.045,G,g,8);b.tube([[.17,1.05,0],[.38,.9,.2],[.3,1.1,.46]],.045,G,g,8);b.tube([[0,1.05,0],[0,1.25,.03],[0,1.4,.08]],.095,G,g,10);ell(b,0,1.46,.1,.095,.105,.12,G,g,12);ell(b,0,1.41,.24,.06,.06,.12,G,g,10);b.sphere(0,1.42,.355,.026,'#2a1a10','paint',7);
   for(const s of[-1,1]){b.sphere(s*.075,1.49,.17,.017,'#1c120b','paint',6);b.at(s*.15,1.51,.03,0,()=>ell(b,0,0,0,.08,.033,.02,G,g,8),1,0,s*.35);b.tube([[s*.05,1.55,.06],[s*.2,1.72,.02],[s*.33,1.95,.04],[s*.26,2.15,.08]],.02,G,g,7,true);b.tube([[s*.1,1.61,.05],[s*.12,1.72,.2]],.015,G,g,6);b.tube([[s*.24,1.77,.02],[s*.42,1.82,.12]],.015,G,g,6);b.tube([[s*.33,1.95,.04],[s*.46,2.08,.04]],.014,G,g,6)}});
  const beer=(x,y,z)=>{b.cyl(x,y,z,.048,.055,.17,'#e2a02c','paint',12).cyl(x,y+.17,z,.06,.058,.045,'#fbf6e8','matte',12);b.at(x+.075,y+.09,z,0,()=>b.torus(0,0,0,.042,.01,'#cfd8da','paint',10))};beer(.17,1.0,.83);beer(.45,.74,1.0);b.cyl(-.42,.74,1.02,.14,.11,.025,'#f0ead8','paint',14);for(let i=0;i<7;i++)b.at(-.42+Math.cos(i*2)*.06,.765+i*.004,1.02+Math.sin(i*2)*.06,i,()=>b.box(0,0,0,.1,.018,.018,'#dba23f'));
  person(b,.95,0,.42,-.5,{sit:1,coat:'#7a3b34',bald:1,beard:'#a9a49a',legs:'#40382f',hands:[[-.3,.78,.4],[.22,.72,.42]]});b.box(.95,-.2,.36,.4,.65,.36,'#6f5030','wood');cat(b,-1.15,0,.75,.6,'#6b6660',{lie:1});return b}},

{id:'schwamendingen-tram',title:'It’ll be along any minute',caption:'Schwamendingen got a tram in 1906 and lost it to the bus in 1931. The next one came in 1986. He kept his place.',hint:'A very patient gentleman on Schwamendingerplatz.',x:2580,z:-3536,ry:1.4,build(kit){const b=make(kit);
  bench(b,0,0,1.7,'#5f7a52');person(b,-.3,0,.02,.1,{sit:1,coat:'#4b4a52',legs:'#3a3a40',hat:'felt',hatCol:'#3a352f',hair:'#eeeae0',beard:'#eeeae0',nod:.12,hands:[[-.2,.72,.38],[.18,.72,.38]]});
  {const q=[[-.27,1.11,.13],[-.27,.98,.21],[-.27,.84,.26],[-.26,.7,.34],[-.25,.56,.5],[-.24,.42,.58],[-.22,.28,.61],[-.18,.14,.64],[-.1,.05,.7],[.03,.035,.76],[.16,.03,.8],[.28,.03,.82]];for(let i=0;i<=44;i++){const t=i/4,k=Math.min(10,Math.floor(t)),f=t-k,c=q[k].map((v,n)=>v+(q[k+1][n]-v)*f);ell(b,...c,.09-t*.0055,t>7?.035:.06,.05,i%2?'#eeeae0':'#e8e3d7','matte',8)}}
  b.at(-.3,1.42,.03,0,()=>{b.torus&&b.at(0,0,0,0,()=>b.torus(0,0,0,.09,.03,'#8a6b45','matte',10),1,PI/2);pigeon(b,0,-.03,0,.5)});
  b.box(.45,.46,.05,.5,.34,.18,'#8a5a34').box(.45,.56,.145,.51,.03,.01,'#5b3a20').tube([[.36,.8,.05],[.4,.86,.05],[.5,.86,.05],[.54,.8,.05]],.013,'#5b3a20','matte',6);
  b.cyl(1.25,-.3,0,.04,.04,2.95,'#2f4a6b','metal',10);b.box(1.25,2.2,0,.62,.42,.05,'#23407a','paint');for(const s of[1,-1])b.at(1.25,2.41,s*.03,s>0?0:PI,()=>b.text('TRAM\nHALTESTELLE',0,0,0,{size:.06,color:'#fff'}));b.box(1.25,1.02,.055,.62,.86,.03,'#f6f2e4').text('FAHRPLAN\n1906  ab\n1931  fällt aus\n1986  ab',1.25,1.45,.075,{size:.074,color:'#23261f'});
  // cobweb between post and bench
  const c=[1.02,.72,0],a=[];for(let i=0;i<8;i++){const t=i/8*2*PI,p=[c[0]+Math.cos(t)*.25,c[1]+Math.sin(t)*.25,0];a.push(t);b.tube([c,p],.0035,'#f4f4f0','matte',3)}for(const r of[.09,.16,.23])b.tube([...a,a[0]].map(t=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r,.002]),.003,'#f4f4f0','matte',3);b.sphere(1.05,.75,.02,.024,'#2b211d','paint',7);
  pigeon(b,-1.15,0,.5,.7,'#8d949c');return b}},

{id:'schwamendingen-gartenstadt',title:'Water twice a week',caption:'City architect A. H. Steiner’s 1948 plan made Schwamendingen a garden city: rows of houses with green in between. It seems to be taking.',hint:'Between the long houses on Saatlenstrasse, someone is watering a whole quarter.',x:2523.3,z:-3530.1,ry:2.44,build(kit){const b=make(kit),r=kit.rng('steiner');
  b.at(.3,0,.95,0,()=>{for(const s of[-1,1])b.box(s*.95,-.4,0,.09,.95,.9,'#6f5030','wood');b.box(0,.55,0,2.2,.16,1.15,'#7d5a38','wood').box(0,.71,0,2.12,.02,1.07,'#6fa04e');
   b.box(0,.73,.0,2.1,.008,.07,'#b9b4a8').box(.2,.732,0,.07,.008,1.05,'#b9b4a8');
   const C=['#ecdcb8','#e6c9a8','#dfe0d2','#f0e6cf'];let n=0;for(let i=0;i<5;i++)for(const s of[-1,1]){const x=-.86+i*.42,z=s*.29;if(Math.abs(x-.2)<.12)continue;b.at(x,.73,z,s*.12,()=>{b.box(0,0,0,.13,.12,.36,C[n++%4]);b.at(0,.12,0,PI/2,()=>b.gable(0,0,0,.36,.07,.13,'#b0573a','tile',.015,C[n%4]));for(let k=0;k<4;k++)for(const y of[.02,.07])b.box(.066,y,-.13+k*.087,.004,.03,.035,'#46606c').box(-.066,y,-.13+k*.087,.004,.03,.035,'#46606c')})}
   for(let i=0;i<20;i++){const x=-.65+Math.floor(i/4)*.42+(r()-.5)*.08,z=[-.42,-.18,.17,.42][i%4];if(Math.abs(x-.2)>.09&&x<1.02)mini(b,x,.73,z,.8+r()*.6,['#4e8a3e','#6ba04a','#3f7440'][i%3])}});
  person(b,-1.35,0,.95,PI/2-.35,{coat:'#5d7f4a',apron:'#3c5a86',legs:'#5a4632',hat:'felt',hatCol:'#d9bf83',hands:[[-.18,1.12,.42],[.2,1.2,.36]]});
  b.at(-.82,1.12,.98,0,()=>{b.cyl(0,0,0,.12,.11,.22,'#4d8a86','metal',14);b.tube([[.1,.05,0],[.32,.2,0]],.022,'#4d8a86','metal',7);b.at(.32,.2,0,0,()=>b.cyl(0,0,0,.03,.055,.05,'#4d8a86','metal',10),1,0,-1.1);b.tube([[-.1,.03,0],[-.24,.14,0],[-.1,.24,0],[.08,.22,0]],.013,'#4d8a86','metal',6,true)},1,0,-.3);
  for(let i=0;i<7;i++)b.tube([[-.47,1.21,.98+(i-3)*.012],[-.36,1.1,.98+(i-3)*.03],[-.3+i%3*.03,.86,.98+(i-3)*.05]],.004,'#a9d3e6','paint',3);
  b.box(.45,1.42,.05,1.5,.9,.04,'#f0ead8').box(.45,1.38,.05,1.6,.04,.07,'#6f5030','wood').box(.45,2.32,.05,1.6,.04,.07,'#6f5030','wood').text('BEBAUUNGSPLAN\n1948',.45,2.12,.08,{size:.105,color:'#2f4a6b'});for(let i=0;i<9;i++)for(const y of[1.5,1.72])b.box(-.12+i*.145,y,.075,.045,.15,.006,i%3?'#b0573a':'#6fa04e');return b}},

{id:'schwamendingen-ueberlandpark',title:'Put a lid on it',caption:'Since May 2025 the Ueberlandpark runs along the roof of the motorway tunnel: about 950 metres long, 30 wide and 8 up in the air.',hint:'On Saatlenstrasse a child has solved the traffic, in cardboard.',x:2473.9,z:-3571,ry:2.44,build(kit){const b=make(kit),r=kit.rng('deckel'),W=2.7,c='#b9b6ad';
  for(const s of[-1,1])b.box(s*1.1,-.4,.75,.08,.85,.7,'#6f5030','wood');b.box(0,.42,.75,W+.2,.05,.95,'#8d683f','wood');
  b.box(0,.47,.75,W,.03,.8,'#4b4e52').box(0,.5,.37,W,.42,.05,c,'stone').box(0,.92,.75,W,.07,.84,c,'stone').box(0,.99,.75,W,.03,.8,'#6fa04e');for(let i=0;i<6;i++)b.box(-1.3+i*.52,.5,1.12,.05,.42,.05,c,'stone');b.box(0,.5,.75,W,.09,.03,c,'stone');for(let i=0;i<10;i++)for(const z of[.56,.94])b.box(-1.2+i*.265,.501,z,.12,.003,.012,'#f2efe6');for(let i=0;i<7;i++)b.box(-1.1+i*.37,.9,.75,.16,.016,.03,'#ffe6b0','light');
  const K=['#c2322b','#2b57ad','#f2efe6','#e0ae35','#3f7a48','#30343a'];for(let i=0;i<11;i++){const z=[.47,.65,.85,1.03][i%4],x=-1.15+i*.225,k=K[i%6];b.box(x,.515,z,.17,.045,.085,k,'paint').box(x-.005,.56,z,.095,.035,.075,'#2b3a42','paint');for(const s of[-1,1])for(const t of[-1,1])b.at(x+s*.05,.52,z+t*.04,0,()=>b.sphere(0,0,0,.017,'#17181a','matte',6))}
  b.tube([[-1.3,1.022,.8],[-.8,1.022,.66],[-.2,1.022,.86],[.4,1.022,.66],[1.3,1.022,.82]],.028,'#d9cba6','matte',5,true);for(let i=0;i<15;i++)mini(b,-1.25+i*.18,1.02,i%2?.47+r()*.05:1.02+r()*.06,1.2+r()*.9,['#4e8a3e','#7aa84a','#3f7440'][i%3]);
  for(let i=0;i<6;i++){const x=-1+i*.38,z=.74+.05*(i%2);b.cyl(x,1.03,z,.014,.017,.06,K[(i*2+1)%6],'paint',6).sphere(x,1.105,z,.016,'#dba987','matte',6)}
  // the slide
  b.tube([[1.3,1.03,.95],[1.5,.98,.98],[1.62,.72,1.05],[1.7,.5,1.12],[1.92,.42,1.2]],.05,'#d8452e','paint',9,true);b.cyl(1.9,-.1,1.2,.02,.02,.5,'#8d8f90','metal',6);
  person(b,-1.75,0,1.15,1.1,{coat:'#e0ae35',legs:'#2b57ad',hair:'#5a3a22',hands:[[-.18,1.12,.42],[.2,1.15,.44]]});b.box(-1.33,1.12,1.37,.2,.05,.1,'#c2322b','paint').box(-1.33,1.17,1.37,.11,.04,.085,'#2b3a42','paint');
  plaque(b,'OBE PARK, UNDE AUTOBAHN',0,1.85,.05,{size:.13});return b}},

{id:'schwamendingen-1934',title:'Citizen Cow',caption:'On 1 January 1934 the village of Schwamendingen joined the city of Zurich. Farming went on into the 1940s, now with an address.',hint:'West along Winterthurerstrasse, the city’s newest resident is being registered.',x:2431.4,z:-3459.4,ry:.1,build(kit){const b=make(kit);
  b.at(-.35,0,.95,PI/2-.25,()=>{beast(b,0,0,0,0,'#e9e1d2',{horns:1,patch:'#6b3f28',udder:1,head:'#6b3f28',muzzle:'#e6b3a5'});
   b.tube([[-.24,1.25,.72],[0,1.52,.74],[.24,1.25,.72],[.22,.95,.8],[0,.78,.84],[-.22,.95,.8],[-.24,1.25,.72]],.03,'#7c4c2a','matte',7,true);b.lathe(0,.55,.9,[[.13,0],[.115,.08],[.085,.2],[.03,.24]],'#d9b24a','gold',12);b.sphere(0,.55,.9,.03,'#8b6b41','metal',7);
   for(const s of[1])b.at(.37,1.05,-.05,PI/2,()=>b.box(0,-.17,0,.86,.34,.02,'#f6f2e4').box(0,.18,.0,.86,.045,.024,'#2f6db5').box(0,-.21,0,.86,.045,.024,'#2f6db5').text('ZÜRCHERIN',0,0,.02,{size:.15,color:'#23407a'}))});
  table(b,1.6,.7,.85,.6,.95,'#6f5030');b.box(1.6,.3,.99,.8,.6,.03,'#8d683f','wood');b.text('ANMELDUNG',1.6,.68,1.015,{size:.08,color:'#f6e3b0'});b.box(1.45,.95,.72,.26,.01,.34,'#f6f2e4').cyl(1.78,.95,.7,.05,.05,.03,'#3a2420','wood',10).cyl(1.78,.98,.7,.018,.018,.09,'#3a2420','wood',8).box(1.45,.962,.8,.12,.004,.05,'#b3261e');
  person(b,1.6,0,.3,-.25,{coat:'#30343a',bald:1,hands:[[-.26,1.0,.34],[.25,1.05,.35]]});person(b,-1.75,0,.75,.4,{coat:'#5d6f86',legs:'#5a4632',hat:'felt',hatCol:'#7b6038',beard:'#5a4030',hands:[[-.34,1.2,.22],[.27,.88,.1]]});
  // the flag of the city, divided slantwise: white above, blue below
  b.cyl(-2.08,-.1,.95,.018,.018,2.75,'#8b6b41','wood',7);b.slab([[0,.75],[.75,0],[.75,.75]].map(([x,y])=>[x-2.06,y+1.85]),.96,.012,'#f6f4ee').slab([[0,0],[.75,0],[0,.75]].map(([x,y])=>[x-2.06,y+1.85]),.96,.012,'#2f6db5');plaque(b,'1. JANUAR 1934',1.55,1.85,.05,{size:.11});return b}},

{id:'schwamendingen-samichlaus',title:'Home for his feet',caption:'Schwamendingen’s old church is first named as Saint Nicholas’s in 1481. The saint drops by out of season, for the footbath.',hint:'By the old church: a donkey, a red coat and one bucket.',x:2706.6,z:-3426.8,ry:-.57,build(kit){const b=make(kit),R='#b0272c';
  bench(b,-.55,0,1.5);person(b,-.55,0,.04,.12,{sit:1,coat:R,legs:'#dba987',shoe:'#dba987',hair:'#f3efe6',beard:'#f3efe6',nod:-.08,hands:[[-.42,.75,.2],[.42,.75,.2]]});
  b.at(-.55,0,.04,.12,()=>{ell(b,0,1.0,.17,.1,.19,.06,'#f3efe6');b.lathe(0,.42,.0,[[.24,0],[.235,.1],[.19,.2]],R,'matte',14);b.box(0,.42,.205,.09,.56,.02,'#f3efe6');b.slab([[-.13,0],[.13,0],[.15,.17],[0,.38],[-.15,.17]],-.06,.13,R).slab([[-.025,.02],[.025,.02],[.025,.3],[-.025,.3]],.075,.01,'#e3b545','gold').slab([[-.08,.16],[.08,.16],[.08,.2],[-.08,.2]],.075,.01,'#e3b545','gold')});
  b.at(-.55,1.33,.04,.12,()=>{b.slab([[-.13,0],[.13,0],[.16,.18],[0,.42],[-.16,.18]],-.08,.17,R).box(0,0,.0,.27,.04,.2,'#e3b545','gold').box(0,.05,.1,.035,.28,.012,'#e3b545','gold').box(0,.17,.1,.16,.035,.012,'#e3b545','gold')});
  // tub, steam, boots, crook
  b.lathe(-.5,0,.55,[[0,0],[.24,0],[.29,.26]],'#9aa3a6','metal',18);b.cyl(-.5,.2,.55,.27,.27,.012,'#a9cfdc','paint',18);for(let i=0;i<9;i++)b.sphere(-.5+Math.cos(i*2.1)*.18,.22,.55+Math.sin(i*2.1)*.17,.03+i%3*.012,'#f8fafa','paint',7);
  for(const s of[0,1])b.at(-1.35+s*.2,0,.5+s*.08,.2-s*.5,()=>{b.cyl(0,.05,0,.065,.075,.33,'#2a211c','paint',10);ell(b,0,.055,.07,.065,.055,.14,'#2a211c','paint',9);b.cyl(0,.36,0,.085,.085,.05,'#f3efe6','matte',10)});
  b.tube([[.22,0,-.05],[.22,1.6,-.12],[.22,1.85,-.12],[.34,2.0,-.12],[.47,1.88,-.12],[.38,1.75,-.12]],.022,'#e3b545','gold',8,true);
  beast(b,1.65,0,.15,-.35,'#8d8780',{ears:1,low:1,dark:'#6a645e',muzzle:'#e9e3d8'},.78);b.at(1.65,.95,.1,-.35,()=>{b.box(0,.08,0,.5,.05,.55,'#7a3b34');for(const s of[-1,1])ell(b,s*.33,-.08,0,.13,.24,.22,'#a98a5a')});
  ell(b,.75,.24,.55,.23,.27,.2,'#a98a5a');b.cyl(.75,.44,.55,.15,.11,.1,'#a98a5a','matte',12);for(let i=0;i<6;i++)b.sphere(.75+Math.cos(i*1.05)*.075,.55,.55+Math.sin(i*1.05)*.075,.045,'#e8862a','paint',8);for(let i=0;i<9;i++)b.sphere(.55+(i%3)*.12,.02,.86+Math.floor(i/3)*.07,.022,i%2?'#a06a38':'#c99a5a','matte',6);b.sphere(1.0,.045,.95,.045,'#e8862a','paint',8);return b}},

{id:'schwamendingen-zwerge',title:'Collective gnome bargaining',caption:'The garden gnomes of Aprikosenstrasse demand more garden, less wind and one apricot each.',hint:'A very short demonstration on Aprikosenstrasse.',x:2475.2-.55,z:-3716+.95,ry:-.61,build(kit){const b=make(kit);
  gnome(b,-1.35,0,.1,.25,{sign:'MEH\nGARTE',k:1.25,coat:'#3f7a48'});gnome(b,-.55,0,.5,.1,{fist:1,coat:'#c98a2c',hat:'#2f5d9c',k:1.15});gnome(b,.75,0,.45,-.1,{sign:'WENIGER\nWIND',k:1.2,ts:.08});gnome(b,1.6,0,.1,-.3,{sign:'APRIKOSE\nFÜR ALLI',k:1.25,coat:'#7a3b6a',hat:'#3f7a48',w:.52,ts:.08});
  b.at(.1,0,.05,0,()=>{crate(b,0,0,0,.6,.34,.42);b.box(0,.33,0,.62,.025,.44,'#a9814f','wood');gnome(b,0,.355,0,0,{coat:'#b3261e',hat:'#e0ae35',fist:1,k:1.35});b.at(.27,.62,.12,0,()=>b.cyl(0,0,0,.03,.03,.02,'#f2efe6','paint',10));b.at(.2,.8,.16,0,()=>b.cyl(0,0,0,.03,.1,.22,'#f2efe6','paint',14).cyl(0,.215,0,.103,.103,.02,'#c2322b','paint',14),1,PI/2)});
  for(let i=0;i<5;i++)b.sphere(-.2+i*.11,.045,1.0+(i%2)*.08,.045,'#eda04a','paint',9);
  // a snail, late again
  b.at(-1.1,0,1.05,PI/2,()=>{ell(b,0,.025,0,.035,.025,.12,'#b8a07a');ell(b,0,.085,-.02,.035,.06,.06,'#9a6034','paint');for(const s of[-1,1])b.tube([[s*.012,.04,.1],[s*.025,.1,.13]],.005,'#b8a07a','matte',4)});return b}},

{id:'schwamendingen-buesileiter',title:'Express and local',caption:'One cat ladder, two cats, no passing place. Someone will have to reverse.',hint:'Look up the wall on Stettbachstrasse.',x:2735.6,z:-3396,ry:2.72,build(kit){const b=make(kit);
  const P=(t)=>[-1.35+t*2.5,.15+t*2.35,.42];const a=Math.atan2(2.35,2.5);b.at(-.1,1.325,.42,0,()=>{b.box(0,-.02,0,3.45,.04,.26,'#a9814f','wood');for(let i=0;i<17;i++)b.box(-1.6+i*.2,.02,0,.035,.025,.26,'#7a5233','wood')},1,0,a);
  for(const t of[.3,.7]){const p=P(t);b.tube([[p[0],p[1]-.05,0],[p[0],p[1]-.05,.5]],.018,'#3b4144','metal',6);b.tube([[p[0],p[1]-.4,0],[p[0],p[1]-.05,.4]],.013,'#3b4144','metal',5)}
  b.box(1.4,2.45,.28,.7,.06,.5,'#8d683f','wood');b.window(1.4,2.52,.03,.62,.75,{});b.box(-1.5,-.3,.42,.7,.42,.4,'#8a857a','stone');
  const step=(t,col,f,white)=>{const p=P(t);b.at(p[0],p[1]+.03,.42,f>0?PI/2:-PI/2,()=>{cat(b,0,0,0,0,col,{white})})};step(.36,'#c98241',1);step(.66,'#3a3836',-1,'#f2ead9');cat(b,1.42,2.51,.38,-.4,'#a9a49a',{lie:1});
  b.box(-.75,2.5,.05,.95,.26,.03,'#f4f1e6').text('BITTE EINZELN',-.75,2.63,.07,{size:.085,color:'#23407a'});b.cyl(-1.62,.12,.42,.09,.075,.04,'#c2322b','paint',12).cyl(-1.62,.15,.42,.07,.07,.012,'#f6f2e4','paint',12);
  for(let i=0;i<3;i++){b.cyl(.6+i*.5,-.05,.3,.13,.1,.28,'#b0623c','matte',12);for(let k=0;k<6;k++)ell(b,.6+i*.5+Math.cos(k)*.08,.3+k%2*.07,.3+Math.sin(k)*.08,.06,.07,.06,k%3?'#4e8a3e':['#d8452e','#e8a0b8','#f2efe6'][i],'matte',7)}return b}},

{id:'schwamendingen-fuchs',title:'Night shift, wrong bag',caption:'In Zurich, rubbish goes in the paid-for Züri-Sack. The fox has read the rules and is waiting for you to break them.',hint:'By the bins at Heerenwiesen, an inspector with a tail.',x:2710,z:-3666.7,ry:-.48,build(kit){const b=make(kit);
  const bin=(x,c,lid=0)=>b.at(x,0,.45,0,()=>{b.lathe(0,.1,0,[[0,0],[.33,0],[.4,.92],[0,.92]],c,'paint',4);b.at(0,1.02,-.3,0,()=>b.box(0,0,.3,.64,.05,.66,c,'paint'),1,-lid);for(const s of[-1,1])b.at(s*.27,.1,-.26,0,()=>b.cyl(0,-.03,0,.1,.1,.06,'#1c1d1f','matte',12),1,0,PI/2)});
  bin(-1.35,'#3f6b45');bin(-.55,'#4a4e52',.9);
  const sack=(x,z,c,k=1)=>{ell(b,x,.27*k,z,.27*k,.29*k,.25*k,c,'paint',12);b.cyl(x,.5*k,z,.09*k,.035*k,.1*k,c,'paint',9).cyl(x,.59*k,z,.03*k,.1*k,.1*k,c,'paint',9);b.cyl(x,.575*k,z,.045*k,.045*k,.025*k,'#c2322b','paint',8)};sack(.25,.4,'#f4f5f2');sack(.72,.55,'#f4f5f2',.85);b.text('ZÜRI-SACK',.25,.3,.665,{size:.075,color:'#23407a'});sack(1.95,.5,'#26282b',1.1);b.box(1.95,.2,.79,.3,.22,.012,'#f7e36b').text('EHRLICH?',1.95,.31,.8,{size:.042,color:'#b3261e'});
  fox(b,1.2,0,.85,.35);b.at(1.2,0,.85,.35,()=>{b.box(.17,.24,.2,.17,.24,.015,'#8d683f','wood').box(.17,.25,.21,.14,.2,.006,'#f6f2e4');for(let i=0;i<4;i++)b.box(.17,.29+i*.035,.215,.1,.007,.003,'#6b655a');for(const s of[-1,1])b.torus(s*.042,.547,.15,.026,.004,'#2b2420','metal',10)});
  fox(b,-.02,0,1.15,-.6);b.at(-.75,.1,1.15,.3,()=>{for(let i=0;i<5;i++)b.box(-.1+i*.05,-.075,0,.006,.02,.1-Math.abs(i-2)*.015,'#efe9da');b.box(0,-.07,0,.26,.01,.01,'#efe9da').cone(.17,-.09,0,.035,.05,'#efe9da','matte',5)});
  b.box(.4,1.5,.03,1.5,.42,.03,'#f4f1e6').text('NUME MIT\nZÜRI-SACK!',.4,1.71,.05,{size:.14,color:'#23407a'});return b}},

{id:'schwamendingen-coiffeur',title:'Half a shave',caption:'The barber on Winterthurerstrasse only closed his eyes to concentrate. That was at ten.',hint:'A red-white-blue pole and a gentle snore on Winterthurerstrasse.',x:2596.4,z:-3471.2,ry:-2.55,build(kit){const b=make(kit);
  bay(b,2.9,2.1,1.25,.3,'#7b2d28','#cfe0dc',()=>{b.box(0,0,.62,2.8,.02,1.1,'#e9e2d0');for(let i=0;i<9;i++)b.box(-1.24+i*.31,.021,.35+(i%2)*.31,.3,.006,.3,'#3a3f44');
   b.box(-.65,.95,.1,.95,.75,.02,'#e3b545','gold').box(-.65,.99,.115,.87,.67,.02,'#a8c4cc','glass');b.box(-.65,.72,.2,1.1,.04,.24,'#f4f1e6');['#3f7a48','#c2322b','#2b57ad','#e0ae35'].forEach((c,i)=>b.cyl(-1.05+i*.13,.76,.2,.03,.03,.13,c,'paint',9).cyl(-1.05+i*.13,.89,.2,.012,.012,.04,'#d9d9d4','metal',6));
   // the customer, half in foam
   b.at(-.6,.02,.55,.25,()=>{b.cyl(0,0,.05,.2,.05,.06,'#aeb6ba','metal',14).cyl(0,.05,.05,.05,.05,.3,'#aeb6ba','metal',10).box(0,.34,.05,.52,.12,.5,'#8e1f27').box(0,.44,-.22,.5,.62,.1,'#8e1f27');person(b,0,-.03,0,0,{sit:1,coat:'#f4f5f2',hair:'#5a4030',hands:[[-.26,.88,.42],[.26,.88,.42]]});ell(b,-.045,1.14,.08,.07,.07,.07,'#ffffff');b.slab([[-.27,.72],[0,.7],[.27,.72],[.27,1.03],[0,1.01],[-.27,1.03]],.47,.012,'#efe9da').text('DORFBLATT\nNÜT PASSIERT',0,.89,.487,{size:.05,color:'#23261f'})});
   // the barber
   b.at(.75,.02,.5,-.2,()=>{b.box(0,0,0,.42,.44,.42,'#6f5030','wood').box(0,.44,-.2,.42,.6,.05,'#6f5030','wood');person(b,0,-.03,.04,0,{sit:1,coat:'#dfe9ee',legs:'#30343a',hair:'#8d8a84',beard:'#8d8a84',asleep:1,nod:.35,tilt:.25,hands:[[-.16,.62,.34],[.34,.5,.3]]});b.at(.36,.32,.32,0,()=>b.box(0,0,0,.02,.18,.03,'#2b2420').box(0,.18,0,.012,.12,.03,'#d9dde0','metal'),1,.2);b.text('z',.22,1.45,.1,{size:.12,color:'#23407a'}).text('Z',.36,1.62,.1,{size:.18,color:'#23407a'})})});
  b.at(1.72,1.15,.3,0,()=>{b.cyl(0,0,0,.09,.09,.9,'#f6f4ee','paint',16);for(const[c,o]of[['#c2322b',0],['#2b57ad',PI]]){const p=[];for(let i=0;i<=30;i++){const t=i/30;p.push([Math.cos(o+t*12)*.085,.04+t*.82,Math.sin(o+t*12)*.085])}b.tube(p,.022,c,'paint',5)}for(const y of[-.06,.9])b.cyl(0,y,0,.11,.11,.07,'#d9b24a','gold',14);b.sphere(0,1.02,0,.075,'#d9b24a','gold',10);b.box(0,.42,-.17,.05,.06,.3,'#3b4144','metal')});
  b.box(0,2.52,.72,1.9,.32,1.0,'#7b2d28','wood').text('COIFFEUR SCHNARCH',0,2.68,1.235,{size:.12,color:'#f6e3b0'});return b}},

{id:'schwamendingen-schach',title:'Check, since Tuesday',caption:'Table three on Schwamendingerplatz. White is thinking, Black is asleep, the pigeon is winning.',hint:'Two pensioners and a referee with feathers, in the middle of the square.',x:2557,z:-3541,ry:.7,build(kit){const b=make(kit);
  b.cyl(0,-.2,0,.09,.09,.86,'#8a857a','stone',12).cyl(0,0,0,.3,.26,.05,'#8a857a','stone',16).box(0,.66,0,.86,.07,.86,'#a39d90','stone');
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)b.box(-.315+i*.09,.73,-.315+j*.09,.089,.008,.089,(i+j)%2?'#3b332c':'#efe6cf');
  const pc=(i,j,w,k)=>{const c=w?'#f6f0de':'#2a2320',x=-.315+i*.09,z=-.315+j*.09;b.lathe(x,.738,z,[[0,0],[.032,0],[.03,.015],[.014,.03],[.012,.05+k*.012],[.024,.056+k*.013],[0,.075+k*.018]],c,'paint',9);if(k)b.sphere(x,.82+k*.018,z,.014,c,'paint',6);if(k>2)b.box(x,.835+k*.018,z,.03,.01,.01,c)};
  [[0,0,1,2],[1,1,1,0],[2,3,1,1],[1,5,1,0],[1,6,1,0],[0,6,1,3],[3,2,1,0],[2,6,1,0]].forEach(a=>pc(...a));[[7,0,0,2],[6,1,0,0],[5,4,0,1],[6,5,0,0],[6,6,0,0],[7,6,0,3],[4,3,0,0]].forEach(a=>pc(...a));
  for(const s of[-1,1])b.cyl(s*.95,-.2,0,.17,.19,.63,'#8a857a','stone',14);
  person(b,-.95,-.03,0,PI/2,{sit:1,coat:'#8a5a34',hat:'felt',hatCol:'#5a5240',beard:'#d9d5ca',hair:'#d9d5ca',nod:.18,hands:[[-.2,.78,.48],[.09,1.08,.22]]});person(b,.95,-.03,0,-PI/2,{sit:1,coat:'#3f5a48',bald:1,scarf:'#c2322b',asleep:1,nod:.3,tilt:-.2,hands:[[-.15,.6,.36],[.17,.6,.36]]});
  b.at(.0,.738,-.02,0,()=>{pigeon(b,0,0,0,.4,'#8d949c');b.torus(0,.165,.045,.035,.005,'#c2322b','paint',10)});pigeon(b,.5,0,.75,-.8);pigeon(b,-.2,0,.9,2.4,'#a59a90');
  b.cyl(-.36,.73,.37,.035,.03,.08,'#f6f4ee','paint',10);b.box(.33,.73,.38,.2,.09,.07,'#7a5233','wood');for(const s of[-1,1])b.at(.33+s*.045,.775,.417,0,()=>b.cyl(0,0,0,.034,.034,.006,'#f6f4ee','paint',12),1,PI/2);return b}},
];

const S=(x,z,name,kind,color,text='#fff',o={})=>({x,z,name,kind,color,text,...o});
/** a row of shops along one wall: middle of the wall, direction along it, outward angle, [offset, name, kind, colour, text, options] */
const row=(x,z,dx,dz,ry,L)=>L.map(([o,...a])=>S(+(x+dx*o+Math.sin(ry)*.9).toFixed(1),+(z+dz*o+Math.cos(ry)*.9).toFixed(1),...a));
const shops=[
 ...row(2593,-3468.9,.83,-.56,-2.55,[[-10.5,'Bäckerei Ährenfeld','bakery','#8a5a2c','#fff4d8',{awning:'#d9a441',width:5}],[-4.6,'Apotheke zum Glatttal','pharmacy','#1f7a4a','#fff',{blade:'+',width:5}],[11.6,'Kiosk Chäferli','kiosk','#c2322b','#fff',{width:3}]]),
 ...row(2573.1,-3455.4,.83,-.56,-2.54,[[-7,'Papeterie Tintenklecks','stationery','#2b57ad','#fff',{width:5}],[0,'Brillenatelier Durchblick','optician','#22343c','#cfe9ee',{width:5.4}],[7,'Reisebüro Fernweh','travel','#1d7a93','#fff',{width:4.6}]]),
 ...row(2558.7,-3448.7,.96,-.28,-2.86,[[-2.7,'Blumen Margritli','florist','#4e7a3e','#fff',{awning:'#8fb86a',width:4.4}],[2.8,'Café Tante Rösli','cafe','#7b2d48','#f8e3d0',{awning:'#a8506e',width:4.6}]]),
 ...row(2547.8,-3442.7,.79,-.61,-2.48,[[-3.6,'Anadolu Kebap','takeaway','#b3261e','#ffe08a',{awning:'#c94a3a',width:4.6}],[3.6,'Selam Injera','restaurant','#2f6b3a','#ffd84a',{width:4.4}]]),
 ...row(2536.3,-3433.8,.79,-.61,-2.48,[[-3.6,'Velo Sprintli','bicycles','#e0ae35','#22262a',{blade:'VELO',width:4.4}],[3.6,'Änderungsatelier Nadelöhr','tailor','#5a3f6b','#fff',{width:5.4}]]),
 ...row(2549.6,-3509.1,.77,.64,2.45,[[-8.5,'Pizzeria Da Zia Pina','restaurant','#2f7a4a','#fff',{awning:'#c2322b',width:5.6}],[0,'Buchhandlung Leseecke','books','#7a3b34','#f6e3b0',{width:5.6}],[8.4,'Zahnpraxis Schwamedinge','dentist','#dfe9ee','#1d5a73',{width:5.6}]]),
 ...row(2608.5,-3535.5,.02,1,-1.55,[[0,'Gelateria Bacio Freddo','icecream','#e8a0b8','#5a2338',{awning:'#f4d3dd',width:5.4}]]),
 ...row(2623.3,-3469.3,1,-.07,-3.07,[[-3.8,'Metzgerei Säuliamt','butcher','#8e1f27','#fff',{awning:'#c94a4a',width:4.8}],[3.8,'Chäs-Egge','cheese','#e3b545','#4a2f1c',{width:3.8}]]),
 ...row(2641.7,-3463.8,.87,.48,2.64,[[0,'Nähstube Fadegrad','sewing','#3d5a86','#fff',{width:4.8}]]),
 ...row(2662.4,-3439.8,.79,.62,2.47,[[-4.8,'Schlüssel & Schuhe Zack','cobbler','#30343a','#ffd84a',{width:5.2}],[4.6,'Yogaraum Chillchgass','yoga','#6f8f7a','#fff',{width:5}]]),
 ...row(2678.9,-3488.1,.9,.43,2.7,[[-3.4,'Barbershop Prishtina Cut','barber','#1d1f24','#fff',{blade:'✂',width:5.2}],[3.6,'Handy Doktor Ueli','phones','#2f6db5','#fff',{width:4.8}]]),
 ...row(2691.3,-3481.9,.89,.46,2.66,[[0,'Fahrschule Blinker','driving','#d8452e','#fff',{width:5}]]),
 ...row(2703.3,-3474.4,.82,.57,2.53,[[0,'Brocki Fundgrueb','secondhand','#6d4a2d','#f6e3b0',{width:4.8}]]),
 ...row(2431.1,-3459.7,.99,-.1,.1,[[7,'Hofladen Glattacher','farmshop','#4e7a3e','#fff',{width:4.8}]]),
 ...row(2668.8,-3485.7,.57,-.82,-2.17,[[-3.2,'Balkan Pekara Zora','bakery','#a8502c','#fff',{width:5}],[3.2,'Jaffna Spice Corner','grocery','#d9822b','#2b1a12',{awning:'#e8a94a',width:5}]]),
 ...row(2451.2,-3462.4,.99,-.17,.17,[[-6.6,'Mercado Saudade','grocery','#1f6b45','#ffe08a',{awning:'#c2322b',width:5}],[0,'Tierarztpraxis Pfötli','vet','#2f7a86','#fff',{width:5.2}]]),
];

export default{id:'q-schwamendingen',name:'Schwamendingen-Mitte',x:2548,z:-3527,finds,shops,lines:[
 'Grüezi! Willkomme z Schwamedinge.','Mir sind nöd am Rand, mir sind zmitzt im Grüene.','S Nüni chunnt grad, tüend Sie nöd jufle.','Ich bin im Zwölfi ufgwachse, das merkt mer, gäll?',
 'Früener isch da d Autobahn gsi. Jetzt gits obedruf Glace.','Treffed mer eus am Platz, bim Hirsche?','Wer hät scho wider de Waschchuchischlüssel?','Hier hatte früher jedes Haus seinen Pflanzblätz.',
 'Entschuldigung, fährt hier die Sieben Richtung Stettbach?','Von hier sind Sie schneller im Wald als in der Stadt.','You can walk on top of the motorway now. Really, there are trees.','Nobody visits Schwamendingen by accident. Well, except you. Welcome!']};
