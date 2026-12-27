// Weinegg: the farm, the vineyard, the clinics and the oldest tram depot. Twelve small scenes, the shops of Forchstrasse and Hammerstrasse, and what people say there.
// Every scene looks to +z (the street); wall scenes have the wall at z=0.
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=10)=>{const T=b.kitT;return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
const make=kit=>{const b=new kit.Builder();b.kitT=kit.THREE;return b};
const limb=(b,p,r,col)=>{b.tube(p,r,col,'matte',7);for(let i=1;i<p.length-1;i++)b.sphere(...p[i],r,col,'matte',7)};
/** a person; o: sit, coat, legs, skin, hair, bald, hat, scarf, beard, apron, nod, hands [[x,y,z] left, right] */
function person(b,x,y,z,ry,o={}){const{sit,coat='#3d5a73',legs='#2c3038',skin='#dba987',hair='#4b3524',shoe='#2a211c',nod=0}=o,H=sit?.5:.9;b.at(x,y,z,ry,()=>{
  for(const s of[-1,1]){limb(b,sit?[[s*.09,H,0],[s*.11,H,.42],[s*.11,.09,.46]]:[[s*.09,H,0],[s*.1,.48,.02],[s*.1,.08,0]],.07,legs);ell(b,s*.11,.05,sit?.51:.05,.052,.05,.13,shoe,'matte',8)}
  b.lathe(0,H-.09,0,[[.0,0],[.17,.02],[.175,.12],[.16,.26],[.19,.46],[.17,.56],[.07,.62],[.05,.7]],coat,'matte',12);
  if(o.apron)b.box(0,H-.3,.17,.3,.62,.03,o.apron);
  const h=o.hands||[[-.27,H-.02,.06],[.27,H-.02,.06]];[-1,1].forEach((s,i)=>{const q=h[i],e=[(s*.2+q[0])/2+s*.07,(H+.45+q[1])/2-.09,q[2]/2-.03];limb(b,[[s*.18,H+.45,0],e,q],.052,coat);b.sphere(...q,.052,skin,'matte',8)});
  if(o.scarf){b.torus&&b.at(0,H+.56,0,0,()=>b.torus(0,0,0,.09,.045,o.scarf,'matte',12),1,PI/2);b.box(.07,H+.24,.17,.08,.32,.03,o.scarf)}
  b.at(0,H+.6,0,0,()=>{ell(b,0,.15,.01,.1,.125,.112,skin,'matte',12);ell(b,0,.14,.125,.018,.025,.025,skin,'matte',6);
   for(const s of[-1,1]){if(o.asleep)b.box(s*.04,.165,.108,.035,.008,.012,'#4a3026');else b.sphere(s*.04,.17,.105,.012,'#221a16','matte',6);ell(b,s*.1,.145,0,.018,.032,.022,skin,'matte',6)}
   if(!o.bald)ell(b,0,.19,-.022,.108,.108,.112,hair,'matte',10);if(o.beard)ell(b,0,.075,.07,.075,.07,.06,o.beard,'matte',8);
   if(o.hat==='wool'){b.dome(0,.19,0,.12,o.hatCol||'#b8322c','matte',12,1.1).sphere(0,.34,0,.035,'#f1ece0','matte',7).cyl(0,.17,0,.124,.124,.04,'#f1ece0','matte',12)}
   if(o.hat==='felt'){b.cyl(0,.2,0,.17,.17,.016,o.hatCol||'#30382c','matte',16).cyl(0,.21,0,.115,.09,.11,o.hatCol||'#30382c','matte',14)}},1,nod,o.tilt||0)})}
/** a cat facing +z, sitting or lying */
function cat(b,x,y,z,ry,col='#c98241',o={}){const w=o.white||'#f2ead9';b.at(x,y,z,ry,()=>{const lie=o.lie;
  if(lie){ell(b,0,.09,-.05,.1,.09,.2,col);b.tube([[.05,.05,-.22],[.15,.04,-.18],[.17,.04,.02]],.022,col,'matte',6,true)}
  else{ell(b,0,.13,-.05,.09,.13,.12,col);ell(b,0,.2,.02,.07,.13,.07,col);ell(b,0,.2,.06,.045,.09,.04,w,'matte',8);for(const s of[-1,1]){b.cyl(s*.035,0,.08,.02,.022,.17,col,'matte',7);ell(b,s*.035,.015,.1,.022,.016,.032,w,'matte',6)}b.tube([[0,.04,-.14],[.13,.03,-.12],[.15,.03,.04],[.09,.03,.12]],.02,col,'matte',6,true)}
  const h=lie?.15:.36,f=lie?.17:.06;ell(b,0,h,f,.07,.06,.062,col);ell(b,0,h-.018,f+.05,.034,.024,.022,w,'matte',8);b.sphere(0,h-.004,f+.073,.008,'#c26a66','matte',5);
  for(const s of[-1,1]){b.at(s*.042,h+.04,f-.005,0,()=>b.cone(0,0,0,.024,.06,col,'matte',5),1,0,-s*.2);b.sphere(s*.028,h+.012,f+.052,.011,'#a9c24a','paint',6);b.sphere(s*.028,h+.012,f+.061,.006,'#111','paint',5)}})}
const sausage=(b,x,y,z,ry,l=.2,col='#9c4a2c')=>b.at(x,y,z,ry,()=>{b.tube([[-l/2,0,.02],[-l/4,0,-.005],[l/4,0,-.005],[l/2,0,.02]],.022,col,'matte',7,true);b.sphere(-l/2,0,.02,.021,col,'matte',7).sphere(l/2,0,.02,.021,col,'matte',7)});
const table=(b,x,z,w,d,h,col='#7a5233')=>{b.box(x,h-.05,z,w,.05,d,col,'wood');for(const i of[-1,1])for(const j of[-1,1])b.box(x+i*(w/2-.06),-.4,z+j*(d/2-.06),.06,h+.35,.06,col,'wood')};
const crate=(b,x,y,z,w,h,d,col='#a9814f')=>{for(let i=0;i<3;i++)for(const s of[-1,1])b.box(x,y+i*h/3+.01,z+s*d/2,w,h/3-.03,.02,col,'wood').box(x+s*w/2,y+i*h/3+.01,z,.02,h/3-.03,d,col,'wood');b.box(x,y,z,w,.02,d,col,'wood')};
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.055,color:'#f4f1e6',bg:'#23407a',weight:600,...o});
const F='Georgia,serif';
/** a small round bird facing +z */
function bird(b,x,y,z,ry,col='#2b2a33',belly=col,s=1){b.at(x,y,z,ry,()=>{ell(b,0,.07,0,.045,.05,.075,col,'matte',8);ell(b,0,.06,.02,.036,.04,.06,belly,'matte',7);ell(b,0,.13,.045,.035,.035,.036,col,'matte',8);b.at(0,.13,.078,0,()=>b.cone(0,0,0,.01,.035,'#e2a335','matte',5),1,PI/2);b.box(0,.07,-.1,.03,.012,.08,col);for(const q of[-1,1]){b.sphere(q*.026,.14,.066,.007,'#0e0e10','paint',5);b.cyl(q*.018,0,.01,.004,.004,.04,'#b57a35','matte',4)}},s)}
function pony(b,x,z,ry,col='#8a5a34',mane='#ead9b5'){b.at(x,0,z,ry,()=>{ell(b,0,.76,0,.25,.25,.48,col,'matte',14);ell(b,0,.81,-.33,.24,.24,.24,col,'matte',12);ell(b,0,.8,.33,.21,.24,.22,col,'matte',12);
  for(const s of[-1,1])for(const f of[-1,1]){b.tube([[s*.13,.7,f*.36],[s*.135,.38,f*.38+(f<0?-.03:.01)],[s*.135,.08,f*.38]],.062,col,'matte',8);b.cyl(s*.135,0,f*.38+.01,.078,.06,.09,'#2f2722','matte',9);ell(b,s*.135,.13,f*.38,.075,.06,.075,mane,'matte',8)}
  for(let i=0;i<5;i++)ell(b,0,.88+i*.095,.42+i*.065,.12-.006*i,.15,.15-.008*i,col,'matte',10);
  b.at(0,1.33,.78,0,()=>{ell(b,0,0,.0,.095,.115,.16,col,'matte',12);ell(b,0,-.03,.16,.075,.08,.15,col,'matte',10);ell(b,0,-.045,.27,.072,.072,.075,'#d9c0a0','matte',10);for(const s of[-1,1]){b.sphere(s*.035,-.02,.335,.011,'#3a2a20','matte',5);b.sphere(s*.085,.035,.06,.021,'#17110e','paint',7);b.at(s*.055,.09,-.07,0,()=>b.cone(0,0,0,.034,.12,col,'matte',6),1,-.1,-s*.2)}
   ell(b,0,.1,.02,.06,.05,.11,mane,'matte',8);ell(b,.02,.07,.11,.05,.04,.06,mane,'matte',8)},1,.35);
  for(let i=0;i<8;i++)ell(b,.05+(i%2)*.03,1.36-i*.068,.64-i*.06,.07,.1,.06,mane,'matte',7);b.tube([[0,.95,-.52],[0,.86,-.66],[.02,.5,-.68],[.0,.22,-.62]],.06,mane,'matte',7,true)})}
/** teddy bear or rabbit, seated at y=0, facing +z */
function plush(b,x,y,z,ry,col,o={}){b.at(x,y,z,ry,()=>{ell(b,0,.17,0,.13,.17,.12,o.coat||col,'matte',12);ell(b,0,.42,.01,.125,.115,.11,col,'matte',12);ell(b,0,.385,.1,.055,.045,.045,'#ecd9b8','matte',8);b.sphere(0,.4,.145,.017,'#2a1c16','paint',7);
  for(const s of[-1,1]){b.sphere(s*.047,.45,.1,.014,'#17110e','paint',6);if(o.rabbit){ell(b,s*.05,.63,-.01,.032,.15,.024,col,'matte',8);ell(b,s*.05,.63,.012,.018,.11,.012,'#e7b3ac','matte',7)}else{ell(b,s*.095,.52,0,.045,.045,.028,col,'matte',8);ell(b,s*.095,.52,.02,.026,.026,.016,'#ecd9b8','matte',7)}
   ell(b,s*.15,.2,.05,.045,.11,.05,o.coat||col,'matte',8);b.sphere(s*.155,.1,.07,.044,col,'matte',7);ell(b,s*.09,.05,.14,.055,.055,.12,col,'matte',8);ell(b,s*.09,.055,.25,.045,.05,.02,'#ecd9b8','matte',8)}},o.s||1)}
const hedgehog=(b,x,z,ry,s=1)=>b.at(x,0,z,ry,()=>{ell(b,0,.1,0,.1,.09,.14,'#5a4635','matte',10);ell(b,0,.075,.12,.055,.05,.07,'#d3b28a','matte',8);b.sphere(0,.08,.195,.014,'#17110e','paint',6);const r=kit0.rng('hog');for(let i=0;i<34;i++){const a=(r()-.5)*2.6,t=-.9+r()*1.5,q=[Math.sin(a)*.09*Math.cos(t*.8),.1+Math.cos(a)*.08*Math.cos(t*.7),t*.12-.01];b.at(...q,0,()=>b.cone(0,0,0,.009,.06,i%3?'#3a2c22':'#b59a74','matte',3),1,-.5,-a)}for(const q of[-1,1]){b.sphere(q*.028,.1,.16,.008,'#0e0e10','paint',5);ell(b,q*.05,.12,.09,.02,.022,.012,'#a8835e','matte',6);b.sphere(q*.05,.015,.07,.02,'#8d6c4c','matte',5).sphere(q*.05,.015,-.07,.02,'#8d6c4c','matte',5)}},s);
let kit0;const mk=kit=>{kit0=kit;return make(kit)};
const panel=(b,x,y,z,w,h,col='#f4eedd',post='#6f5030')=>b.box(x,y,z,w,h,.04,col,'wood').box(x-w/2+.06,-.3,z-.04,.06,y+h+.3,.05,post,'wood').box(x+w/2-.06,-.3,z-.04,.06,y+h+.3,.05,post,'wood');
const chair=(b,x,z,ry,col='#7a5233')=>b.at(x,0,z,ry,()=>{b.box(0,.39,.08,.42,.04,.42,col,'wood');for(const s of[-1,1]){b.box(s*.18,-.2,.26,.035,.6,.035,col,'wood').box(s*.18,-.2,-.12,.035,1.1,.035,col,'wood')}b.box(0,.62,-.12,.34,.09,.025,col,'wood').box(0,.8,-.12,.34,.09,.025,col,'wood')});

const finds=[
{id:'weinegg-pony',title:'Management',caption:'Volunteers keep the Quartierhof Weinegg running, a working farm in the middle of Kreis 8. The pony keeps the volunteers running.',hint:'A straw hat is missing at the farm off Weineggstrasse.',x:2093.9,z:1645.1,ry:-2.48,build(kit){const b=mk(kit),r=kit.rng('hay');
  // fence
  for(let i=0;i<4;i++)b.box(-1.95+i*1.3,-.4,-.55,.09,1.5,.09,'#7d6446','wood');for(const y of[.35,.72])b.box(0,y,-.49,4.2,.11,.035,'#94784f','wood');
  pony(b,.75,.15,-1.05);
  // the hat, held by the brim
  b.at(-.2,1.17,.62,.3,()=>{b.cyl(0,0,0,.23,.23,.018,'#e6c878','wood',18).lathe(0,.015,0,[[.125,0],[.12,.09],[.09,.125],[0,.13]],'#e6c878','wood',16).cyl(0,.018,0,.129,.127,.035,'#b8322c','matte',16)},1,.5,.25);
  // the volunteer looks the other way, hand over the eyes
  person(b,-1.05,0,.75,-.75,{coat:'#4d7a4a',legs:'#35506e',hair:'#6b4326',shoe:'#33502f',hands:[[-.33,.92,.18],[.13,1.68,.19]]});
  b.at(-1.42,0,1.02,0,()=>{b.cyl(0,.3,0,.016,.016,1.15,'#a9814f','wood',7);b.box(0,.28,0,.2,.03,.02,'#5d6468','metal');for(let i=0;i<4;i++)b.box(-.085+i*.057,.01,0,.012,.28,.012,'#5d6468','metal')});
  // wheelbarrow
  b.at(1.55,0,1.0,-.5,()=>{b.at(0,.18,.62,0,()=>b.torus(0,0,0,.16,.04,'#25282b','matte',16),1,0,0,0);b.face([[-.22,.3,-.3],[.22,.3,-.3],[.22,.3,.35],[-.22,.3,.35]],'#3f7a52','paint');b.slab([[-.32,.62],[-.22,.3],[.22,.3],[.32,.62]],-.32,.02,'#3f7a52','paint').slab([[-.32,.62],[-.22,.3],[.22,.3],[.32,.62]],.38,.02,'#3f7a52','paint');for(const s of[-1,1]){b.face([[s*.22,.3,-.32],[s*.22,.3,.38],[s*.32,.62,.38],[s*.32,.62,-.32]],'#3f7a52','paint').face([[s*.32,.62,-.32],[s*.32,.62,.38],[s*.22,.3,.38],[s*.22,.3,-.32]],'#36694a','paint');b.tube([[s*.05,.18,.62],[s*.18,.3,.2],[s*.22,.42,-.4],[s*.24,.5,-.85]],.018,'#8b9094','metal',6);b.tube([[s*.2,.33,-.25],[s*.22,0,-.35]],.016,'#8b9094','metal',5)}
   for(let i=0;i<12;i++)ell(b,(r()-.5)*.36,.52+r()*.12,(r()-.5)*.45,.12,.08,.12,i%3?'#c9a24c':'#8a6a38','matte',6)});
  b.box(1.75,0,.0,.5,.36,.8,'#cfae5a','wood');for(const z of[-.22,.22])b.box(1.75,-.0,z,.51,.37,.02,'#b8322c');
  b.text('Vermisst: Strohhuet',-.65,.82,-.46,{size:.075,color:'#2c2a25',bg:'#f6efdc',font:F});return b}},

{id:'weinegg-reben',title:'The scarecrow has become a sommelier',caption:'The vineyard on the Burghölzli hill grows Räuschling, Riesling-Sylvaner and Blauburgunder, and rarer guests such as Kerner and Gewürztraminer.',hint:'A gentleman with very thin arms, by Südstrasse, below the Stephansburg.',x:1961.6,z:2034.7,ry:-1.07,build(kit,ctx){const b=mk(kit),r=kit.rng('reb'),winter=ctx?.time?.season==='winter';
  ['GEWÜRZTRAMINER','RÄUSCHLING'].forEach((name,k)=>{const z=-1.35+k*.95,x0=k?-.45:0;for(let i=0;i<4;i++){const x=-2.1+i*1.2+x0*.6;b.box(x,-.4,z,.07,1.95,.07,'#8d7452','wood')}for(const y of[.65,1.0,1.35])b.box(-.3+x0*.6,y,z,3.65,.012,.012,'#9aa0a2','metal');
   for(let i=0;i<3;i++){const x=-1.5+i*1.2+x0*.6;b.tube([[x,-.1,z],[x+.05,.3,z+.03],[x-.02,.62,z]],.032,'#5a4331','wood',6,true).tube([[x-.5,.68,z],[x,.6,z],[x+.5,.68,z]],.018,'#5a4331','wood',5,true);
    if(!winter){for(let j=0;j<9;j++)ell(b,x+(r()-.5)*1.05,.78+r()*.62,z+(r()-.5)*.16,.17,.14,.1,['#5f8f3a','#76a344','#4c7a34','#a3a83f'][j%4],'leaf',6);for(let g=0;g<2;g++){const gx=x-.25+g*.5,c=k?'#c3cf6b':'#b9786a';for(let q=0;q<8;q++)b.sphere(gx+(q%3-1)*.03,.62-Math.floor(q/3)*.045,z+.11+(q%2)*.025,.03,c,'paint',5)}}}
   plaque(b,name,-2.1+x0*.6+.33,.3,z+.07,{size:.06,bg:'#5b1f33',color:'#f1d9a0'});b.box(-2.1+x0*.6+.33,-.2,z+.02,.03,.52,.03,'#8d7452','wood')});
  // the sommelier
  b.at(.55,0,.55,-.12,()=>{b.box(0,-.3,0,.07,1.9,.07,'#8d7452','wood').box(0,1.25,0,1.5,.055,.055,'#8d7452','wood');b.lathe(0,.62,0,[[.22,0],[.2,.25],[.19,.5],[.16,.7],[.06,.76]],'#24262d','matte',12);b.box(0,.95,.185,.15,.4,.02,'#f4f1e6').box(0,.6,.21,.34,.42,.02,'#f4f1e6');for(const s of[-1,1])b.at(s*.055,1.29,.2,0,()=>b.cone(0,-.03,0,.04,.08,'#8c1f34','paint',5),1,0,s*PI/2);
   for(const s of[-1,1]){b.box(s*.42,1.2,0,.5,.14,.13,'#24262d').box(s*.68,1.215,0,.05,.115,.12,'#f4f1e6');for(let i=0;i<7;i++)b.at(s*.74,1.27,0,0,()=>b.box(0,0,0,.012,.16,.012,'#dcb95a'),1,(i-3)*.2,-s*(1.3+(i%2)*.3))}
   ell(b,0,1.58,0,.15,.17,.14,'#d9b27a','matte',12);b.torus&&b.at(0,1.43,0,0,()=>b.torus(0,0,0,.09,.018,'#a9814f','wood',10),1,PI/2);for(const s of[-1,1]){b.sphere(s*.055,1.62,.125,.02,'#1d1d22','paint',7)}b.at(0,1.57,.13,0,()=>b.cone(0,0,0,.022,.1,'#c9742e','matte',6),1,PI/2);b.tube([[-.07,1.51,.12],[0,1.485,.135],[.07,1.51,.12]],.009,'#4a3026','matte',5,true);
   b.cyl(0,1.68,0,.24,.24,.016,'#1d1d22','matte',16).cyl(0,1.69,0,.145,.135,.13,'#1d1d22','matte',14).cyl(0,1.695,0,.148,.147,.03,'#8c1f34','matte',14);bird(b,.03,1.82,0,.5,'#2b2a33','#4a4658',1.25);bird(b,-.55,1.305,.02,.3,'#2b2a33','#4a4658',1.2);
   b.at(.76,1.33,.03,0,()=>{b.cyl(0,0,0,.05,.05,.008,'#dfe8ea','paint',12).cyl(0,0,0,.006,.006,.12,'#dfe8ea','paint',5).lathe(0,.12,0,[[.006,0],[.055,.04],[.06,.08]],'#e6cf7a','paint',12).lathe(0,.2,0,[[.06,0],[.05,.05]],'#dfe8ea','glass',12)});b.box(-.6,1.0,.07,.2,.32,.012,'#f4f1e6')});
  // barrel with bottle and a tasting bird
  b.at(1.65,0,.85,0,()=>{b.lathe(0,-.02,0,[[.25,0],[.31,.2],[.33,.36],[.31,.52],[.25,.72],[0,.72]],'#8d683f','wood',16);for(const[y,q]of[[.1,.29],[.56,.312]])b.cyl(0,y,0,q,q,.045,'#4b4f52','metal',16);b.lathe(-.08,.7,.02,[[.045,0],[.045,.19],[.016,.25],[.016,.33],[0,.33]],'#2f4a2c','paint',12);b.box(-.08,.75,.066,.06,.08,.005,'#f4eedd');bird(b,.12,.7,.05,-.6,'#2b2a33','#4a4658',1.25)});return b}},

{id:'weinegg-tram',title:'Next stop: snack',caption:'The Burgwies depot of 1893 is the oldest surviving tram depot in Zurich, and the Tram-Museum has lived in it since 2007. The youngest vehicle is made of cardboard.',hint:'Someone rings a bell outside the old depot at Burgwies.',x:2537.2,z:1680.7,ry:-2.95,build(kit){const b=mk(kit),W='#f3efe2',B='#2a5fa8',cb='#b98f5c';
  b.at(-.35,0,.65,.25,()=>{for(const s of[-1,1]){b.box(s*.42,.18,-.1,.025,.42,1.5,B,'paint').box(s*.425,.6,-.1,.025,.1,1.5,W,'paint').box(s*.435,.42,-.1,.012,.03,1.5,W);for(let i=0;i<4;i++)b.box(s*.42,.7,-.78+i*.45,.02,.68,.05,cb,'wood');b.box(s*.42,1.36,-.1,.03,.09,1.5,W,'paint');for(const z of[-.55,.35]){b.at(s*.45,.15,z,PI/2,()=>b.at(0,0,0,0,()=>b.cyl(0,-.015,0,.13,.13,.03,'#3b3f42','matte',14),1,PI/2))}}
   b.box(0,.18,.65,.86,.52,.025,B,'paint').box(0,.6,.668,.86,.1,.012,W).box(0,1.36,.65,.86,.09,.03,W,'paint').box(0,.18,-.85,.86,.52,.025,B,'paint').box(0,1.36,-.85,.86,.09,.03,W,'paint');for(const s of[-1,1])b.box(s*.4,.68,.65,.05,.7,.025,cb,'wood');b.box(0,1.45,-.1,.95,.03,1.62,cb,'wood');b.box(0,1.48,.55,.4,.2,.04,W,'paint');b.text('ZNÜNI',0,1.58,.58,{size:.1,color:'#1d1d22',weight:700});
   b.at(0,.36,.67,0,()=>b.cyl(0,0,0,.085,.085,.03,'#ffe9bd','glow',14),1,PI/2);b.text('1893',-.27,.31,.675,{size:.08,color:'#f1d9a0',weight:700});b.text('1893',.27,.31,.675,{size:.08,color:'#f1d9a0',weight:700});b.box(0,.12,.75,.7,.07,.05,'#8b9094','paint');b.box(.36,.21,.68,.1,.004,.1,cb);
   b.at(0,0,.1,0,()=>person(b,0,0,0,0,{coat:'#243a5e',legs:'#35506e',hair:'#a8703a',shoe:'#c2322b',hands:[[-.18,1.12,.42],[.3,1.12,.42]]}),.64);b.at(0,1.1,.1,0,()=>{b.cyl(0,.03,0,.085,.09,.06,'#1f3354','matte',14).box(0,.03,.085,.13,.012,.07,'#111')});
   b.lathe(.2,.71,.6,[[.055,0],[.05,.03],[.03,.06],[0,.065]],'#d5a93c','gold',12)});
  // grandfather with ticket and a dachshund with one too
  person(b,.95,0,.35,-.5,{coat:'#7a5a3a',legs:'#4a4a48',hat:'felt',hair:'#c9c5bb',beard:'#d9d5cb',scarf:'#b8322c',hands:[[-.16,1.22,.34],[.3,.86,.06]]});b.at(.68,1.24,.72,-.5,()=>b.box(0,0,0,.12,.18,.008,'#f2d67a'));
  b.at(1.55,0,.75,-1.1,()=>{const C='#6b3f22';ell(b,0,.19,0,.09,.09,.3,C,'matte',10);for(const s of[-1,1])for(const f of[-1,1])b.cyl(s*.055,0,f*.2,.026,.03,.14,C,'matte',6);ell(b,0,.3,.3,.055,.1,.07,C);ell(b,0,.39,.36,.062,.06,.075,C);ell(b,0,.37,.46,.032,.032,.075,'#a8703a');b.sphere(0,.38,.535,.015,'#111','paint',6);for(const s of[-1,1]){ell(b,s*.065,.35,.33,.015,.07,.04,'#4a2a16');b.sphere(s*.03,.415,.415,.01,'#111','paint',5)}b.tube([[0,.22,-.28],[0,.34,-.45]],.017,C,'matte',5);b.box(0,.33,.5,.12,.07,.006,'#f2d67a')});
  // stop post
  b.cyl(-1.45,-.2,.3,.03,.03,2.3,'#8b9094','metal',8).box(-1.45,1.7,.33,.5,.34,.03,B,'paint');b.text('Znüni-Halt',-1.45,1.93,.35,{size:.085,color:'#ffffff',weight:700});b.text('alle 2 Guezli',-1.45,1.79,.35,{size:.055,color:'#f2d67a'});return b}},

{id:'weinegg-woerter',title:'Say the first thing you think',caption:'In the early 1900s, doctors at the Burghölzli read out words and timed the answers: the word-association test. “Zurich?” still gets “expensive” in under a second.',hint:'Two chairs and a stopwatch by the old main building of the Burghölzli.',x:2506.7,z:2247,ry:.87,build(kit){const b=mk(kit);
  table(b,-.35,.65,.95,.65,.74);chair(b,-1.2,.65,PI/2);chair(b,.5,.65,-PI/2);
  person(b,-1.14,0,.65,PI/2,{sit:1,coat:'#8a8272',legs:'#4c4a46',hair:'#5a3c26',beard:'#5a3c26',hands:[[-.16,.8,.42],[.14,.93,.4]]});
  person(b,.44,0,.65,-PI/2,{sit:1,coat:'#7a2f46',legs:'#3a2a35',hair:'#c79a4a',hands:[[-.12,1.02,.24],[.2,.8,.4]],nod:-.12});b.at(.46,1.1,.65,-PI/2,()=>ell(b,0,.33,-.13,.06,.06,.06,'#c79a4a'));
  // stopwatch, cards, notebook, water
  b.at(-.7,.96,.5,PI/2,()=>{b.at(0,0,0,0,()=>b.cyl(0,0,0,.055,.055,.02,'#d5a93c','gold',16).cyl(0,.02,0,.046,.046,.004,'#fbf8ee','paint',16).box(.0,.024,-.015,.006,.003,.035,'#b8322c').cyl(0,.008,-.065,.01,.01,.01,'#d5a93c','gold',6),1,PI/2)});
  b.box(-.42,.74,.72,.26,.02,.2,'#2d4a3e').box(-.42,.762,.72,.24,.004,.18,'#f6efdc');for(let i=0;i<5;i++)b.at(-.05,.742+i*.004,.48,i*.17,()=>b.box(0,0,0,.14,.003,.09,'#fbf6e6'));b.cyl(-.08,.74,.86,.032,.028,.1,'#dfe8ea','glass',10);
  // easel with the results
  b.at(1.42,0,.15,-.25,()=>{for(const s of[-1,1])b.tube([[s*.42,-.05,.1],[s*.12,1.95,-.05]],.022,'#8d683f','wood',6);b.tube([[0,-.05,-.5],[0,1.9,-.06]],.02,'#8d683f','wood',6);b.box(0,.66,.07,.98,.04,.08,'#8d683f','wood').box(0,.7,.06,.94,1.06,.03,'#26352f','wood');
   [['See','Badi'],['Frieda','Bahn'],['Käse','Gabel'],['Zürich','teuer']].forEach(([p,q],i)=>{b.text(p,-.24,1.6-i*.22,.095,{size:.1,color:'#f4f1e6',font:F});b.text(q,.21,1.6-i*.22,.095,{size:q.length>7?.075:.095,color:'#f2d67a',font:F});b.box(-.02,1.6-i*.22,.092,.05,.008,.004,'#f4f1e6')})});return b}},

{id:'weinegg-name',title:'One G to go',caption:'The quarter only got the name Weinegg in 1953. Before that, all of this was simply Riesbach, a village that joined the city in 1893.',hint:'A painter on a ladder in Weineggstrasse has not finished a word.',x:2099.1,z:1582.6,ry:2.73,build(kit){const b=mk(kit);
  b.box(0,2.05,.12,3.0,.78,.06,'#7a5233','wood').box(0,2.1,.15,2.88,.68,.03,'#23407a','paint');
  b.text('WEINEG',-.27,2.45,.19,{size:.4,color:'#ffffff',weight:700});b.text('G',1.13,2.45,.19,{size:.4,color:'#4f6ca6',weight:700});
  b.at(-.1,1.45,.16,0,()=>{b.box(0,0,0,1.7,.4,.04,'#d8cfb8','wood');b.text('RIESBACH',0,.2,.03,{size:.24,color:'#8b8470',weight:700});b.box(0,.185,.045,1.55,.035,.008,'#b8322c')},1,0,-.07);
  // ladder and painter
  b.at(1.12,0,0,0,()=>{for(const s of[-1,1])b.tube([[s*.24,-.1,1.05],[s*.2,2.9,.2]],.026,'#c9a05c','wood',7);for(let i=0;i<9;i++)b.box(0,.22+i*.3,.95-i*.086,.44,.03,.04,'#c9a05c','wood');});
  person(b,1.12,.84,.98,PI,{coat:'#f1efe8',legs:'#f1efe8',hair:'#5a3c26',shoe:'#6b4a30',hands:[[-.16,1.62,.46],[.24,1.1,.3]]});b.at(1.12,2.56,.98,0,()=>{b.lathe(0,-.0,0,[[.125,0],[.12,.03],[.06,.13],[0,.15]],'#efe3c0','matte',10)});
  b.at(1.29,2.44,.44,0,()=>b.cyl(0,0,0,.012,.012,.2,'#a9814f','wood',6).box(0,.2,0,.05,.07,.02,'#fff'),1,-.9);
  // paint pots, spills, critic
  for(const[x,z,c]of[[-.1,.7,'#ffffff'],[.2,.95,'#23407a']]){b.cyl(x,-.02,z,.11,.11,.22,'#b9bdc0','metal',14).cyl(x,.2,z,.1,.1,.006,c,'paint',14);b.tube([[x-.11,.17,z],[x,.32,z],[x+.11,.17,z]],.006,'#777','metal',4,true)}b.cyl(.62,.005,1.25,.13,.13,.008,'#fff','paint',12).cyl(.8,.006,1.35,.05,.05,.008,'#fff','paint',9);
  cat(b,-.95,0,.8,2.7,'#7b7f86');for(let i=0;i<4;i++)b.cyl(-.6+i*.16,.004,1.15+(i%2)*.09,.022,.022,.006,'#fff','paint',7);return b}},

{id:'weinegg-skelett',title:'Number 206, please',caption:'The city’s own portrait calls Weinegg the quarter of the clinics. He has been in the waiting room for a while, all 206 bones of him.',hint:'A very thin patient on a bench near the church at Balgrist.',x:2789.6,z:2010.2,ry:.76,build(kit){const b=mk(kit),O='#efe8d4';
  for(let i=0;i<4;i++)b.box(0,.42,.1+i*.12,2.2,.035,.1,'#8a6238','wood');for(let i=0;i<3;i++)b.box(0,.58+i*.15,-.02-i*.02,2.2,.11,.03,'#8a6238','wood');for(const s of[-1,1])b.box(s*.92,-.2,.28,.06,.62,.45,'#3b3f42','metal').box(s*.92,.4,-.05,.06,.62,.05,'#3b3f42','metal');
  b.at(-.2,.47,.22,0,()=>{const bone=(p,q,r=.018)=>b.tube([p,q],r,O,'matte',6).sphere(...p,r*1.6,O,'matte',6).sphere(...q,r*1.6,O,'matte',6);
   ell(b,0,.07,0,.13,.07,.07,O);for(let i=0;i<9;i++)b.cyl(0,.12+i*.058,-.02,.022,.022,.042,O,'matte',7);for(let i=0;i<6;i++)b.at(0,.32+i*.052,.02,0,()=>b.torus(0,0,0,.125-Math.abs(i-2.4)*.011,.011,O,'matte',14),1,PI/2+.15);b.box(0,.34,.135,.035,.25,.016,O);bone([-.18,.63,0],[.18,.63,0],.013);
   b.at(0,.68,0,.35,()=>{b.cyl(0,-.03,0,.02,.02,.08,O,'matte',6);ell(b,0,.17,-.01,.095,.1,.11,O,'matte',14);b.box(0,.055,.055,.1,.045,.07,O);b.box(0,.078,.092,.085,.008,.004,'#4a4238');for(const s of[-1,1]){ell(b,s*.037,.165,.085,.025,.027,.02,'#241f1a','matte',8)}ell(b,0,.12,.095,.012,.018,.012,'#241f1a','matte',6);b.dome(0,.2,0,.112,'#3f6b8f','matte',12,1.05).sphere(0,.33,0,.032,'#f1ece0','matte',7)},1,.15);
   // arms with magazine
   bone([-.19,.62,0],[-.27,.36,.08]);bone([-.27,.36,.08],[-.1,.37,.33],.014);bone([.19,.62,0],[.29,.36,.08]);bone([.29,.36,.08],[.12,.37,.33],.014);b.at(0,.36,.34,0,()=>{for(const s of[-1,1])b.face([[0,0,0],[s*.17,0,-.03],[s*.17,.24,-.06],[0,.24,-.03]],'#c2322b','paint').face([[s*.17,0,-.026],[0,0,.004],[0,.24,-.026],[s*.17,.24,-.056]],'#c2322b','paint')},1,-.25);
   // legs: one bare, one in plaster
   bone([-.09,.05,.02],[-.11,.05,.44],.021);bone([-.11,.05,.44],[-.11,-.4,.46],.017);ell(b,-.11,-.43,.54,.04,.028,.12,O);bone([.09,.05,.02],[.13,.06,.42],.021);b.tube([[.13,.07,.36],[.17,-.13,.85]],.075,'#fbfaf5','matte',12);ell(b,.18,-.1,.93,.065,.12,.07,'#fbfaf5');for(let i=0;i<4;i++)b.sphere(.15+i*.013,-.0,.93+.055,.017,O,'matte',5)});
  b.box(-.02,-.02,1.1,.4,.3,.34,'#c9d8d2','wood');
  for(const s of[0,1])b.at(.72+s*.16,0,.42,0,()=>{b.tube([[0,0,.12],[0,1.05,-.32]],.014,'#b9bdc0','metal',6);b.at(0,1.05,-.32,0,()=>b.box(0,0,0,.05,.04,.18,'#2f5f8f'));b.box(0,.7,-.2,.03,.03,.14,'#2f5f8f').cyl(0,-.02,.12,.022,.022,.05,'#222','matte',7)});
  b.cyl(-1.45,-.2,.0,.03,.03,2.0,'#8b9094','metal',8).box(-1.45,1.45,.03,.72,.52,.05,'#1d1d22','paint');b.text('JETZT DRAN',-1.45,1.86,.065,{size:.08,color:'#f4f1e6'});b.text('0 0 7',-1.45,1.64,.065,{size:.22,color:'#ff5a3c',weight:700,glow:true});
  b.box(-.72,.46,.34,.16,.004,.22,'#fff');b.text('206',-.72,.62,.22,{size:.1,color:'#1d1d22',bg:'#ffffff',weight:700});return b}},

{id:'weinegg-pflanze',title:'Please do not feed. She has eaten.',caption:'The Botanical Garden moved to Zollikerstrasse in 1977 and keeps the tropics under three domes. The gardener was last seen on Tuesday.',hint:'A rubber boot sticks out of something green below the glass domes.',x:1827.5,z:1688.7,ry:-.58,build(kit){const b=mk(kit),G='#5d9440';
  b.lathe(0,-.04,.35,[[.34,0],[.46,.5],[.52,.5],[.52,.62],[.46,.62],[.44,.55],[0,.55]],'#b5603a','matte',20);
  const trap=(x,y,z,ry,s,open,fn)=>b.at(x,y,z,ry,()=>{for(const q of[-1,1])b.at(0,0,0,0,()=>{ell(b,0,0,.2,.2,.045,.24,G,'matte',12);ell(b,0,q>0?-.018:.018,.2,.175,.036,.21,'#c2405a','matte',12);for(let i=0;i<9;i++){const a=-1.35+i*.3375;b.at(Math.sin(a)*.19,0,.2+Math.cos(a)*.23,a,()=>b.at(0,0,0,0,()=>b.cone(0,0,0,.013,.13,'#b9cf72','matte',4),1,q>0?1.9:PI/2-.33))}},1,-q*open-.25);fn&&fn()},s);
  const stem=(p)=>b.tube(p,.035,G,'matte',7,true);
  stem([[0,.5,.35],[-.05,1.0,.2],[0,1.45,.3]]);stem([[-.1,.5,.35],[-.5,.85,.4],[-.75,1.0,.5]]);stem([[.1,.5,.35],[.45,.75,.45],[.72,.85,.55]]);stem([[0,.5,.45],[-.12,.7,.7],[-.2,.72,.85]]);
  trap(0,1.45,.3,.05,1.5,.42,()=>{for(const s of[-1,1])b.at(s*.075,.03,.3,s*.25,()=>{b.tube([[0,0,-.1],[0,.03,.18]],.05,'#35506e','matte',8);b.tube([[0,.03,.16],[0,.05,.36]],.055,'#d9a92c','paint',9);ell(b,0,.1,.38,.05,.11,.045,'#d9a92c','paint',9);b.box(0,.0,.415,.08,.2,.014,'#6b4a20')},.8)});
  trap(-.75,1.0,.5,-.6,.8,.5);trap(.72,.85,.55,.6,.75,.12);trap(-.2,.72,.85,-.15,.6,.6);
  for(let i=0;i<7;i++)b.at(Math.sin(i*.9)*.2,.52,.35+Math.cos(i*.9)*.2,i*.9,()=>ell(b,0,.03,.2,.07,.018,.24,'#6fa548','matte',7),1,-.35);
  // hat, watering can still pouring, sign
  b.at(-1.15,0,.9,.4,()=>{b.cyl(0,.0,0,.24,.24,.018,'#e6c878','wood',18).lathe(0,.01,0,[[.13,0],[.12,.1],[.07,.135],[0,.14]],'#e6c878','wood',14).cyl(0,.014,0,.134,.13,.035,'#3f7a52','matte',14)},1,-.12);
  b.at(1.2,.14,.85,.5,()=>{b.cyl(0,-.13,0,.14,.14,.28,'#5d8f86','metal',16);b.tube([[.12,-.06,0],[.3,.1,0],[.42,.16,0]],.02,'#5d8f86','metal',7);b.at(.42,.16,0,0,()=>b.cone(0,0,0,.001,.001,'#5d8f86').cyl(0,-.01,0,.02,.06,.05,'#5d8f86','metal',12),1,0,-1.1);b.tube([[-.12,-.05,0],[-.26,.06,0],[-.15,.24,0],[0,.16,0]],.014,'#5d8f86','metal',6,true)},1,0,-1.35);b.cyl(1.55,.004,1.05,.26,.26,.006,'#7fa3ad','glass',14);
  b.box(-.98,-.2,.1,.05,1.05,.04,'#8d683f','wood').box(-.98,.62,.13,.86,.4,.03,'#f4eedd','wood');b.text('Bitte nicht füttern.',-.98,.9,.155,{size:.085,color:'#2f5f39',font:F});b.text('Sie hatte schon.',-.98,.76,.155,{size:.085,color:'#b8322c',font:F});return b}},

{id:'weinegg-fondue',title:'Whoever drops the bread',caption:'… pays for the wine, says the table. The cat on the pavement says the rule is fine as it is.',hint:'Look up: a thread of cheese hangs over Hammerstrasse.',x:2203.4,z:1469.4,ry:2.93,build(kit){const b=mk(kit);
  b.at(0,2.35,0,0,()=>{b.box(0,-.14,.62,2.9,.14,1.28,'#d9d4c8','stone');for(const s of[-1,1])b.slab([[-.0,-.14],[0,-.6],[.12,-.6],[.12,-.14]],.05,.5,'#c9c3b5','stone');for(const[p,q]of[[[-1.4,1.2],[1.4,1.2]],[[-1.4,.05],[-1.4,1.2]],[[1.4,.05],[1.4,1.2]]]){b.tube([[p[0],.92,p[1]],[q[0],.92,q[1]]],.024,'#2d3a34','metal',6).tube([[p[0],.08,p[1]],[q[0],.08,q[1]]],.015,'#2d3a34','metal',5);const n=Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.14);for(let i=0;i<=n;i++)b.box(p[0]+(q[0]-p[0])*i/n,.08,p[1]+(q[1]-p[1])*i/n,.012,.85,.012,'#2d3a34','metal')}
   for(const x of[-.75,.75]){b.box(x,.5,1.3,.8,.16,.18,'#8c4a2f','wood');for(let i=0;i<6;i++)ell(b,x-.32+i*.13,.72,1.31,.09,.1,.1,['#c2322b','#4c7a34','#d94f5c'][i%3],'leaf',6)}
   b.box(0,0,.03,.95,2.05,.05,'#6d8272','wood').box(0,.08,.06,.78,1.9,.02,'#ffdf9e','light');
   b.at(0,.14,0,0,()=>{b.box(0,.67,.62,.62,.05,.6,'#7a5233','wood').box(0,0,.62,.08,.67,.08,'#7a5233','wood').box(0,0,.62,.4,.03,.4,'#7a5233','wood');b.cyl(0,.72,.62,.11,.11,.02,'#333','metal',12).cyl(0,.75,.62,.04,.04,.03,'#ff9a3c','light',8);for(let i=0;i<3;i++)b.cyl(Math.cos(i*2.1)*.1,.73,.62+Math.sin(i*2.1)*.1,.006,.006,.1,'#333','metal',4);b.lathe(0,.82,.62,[[.09,0],[.145,.04],[.15,.11],[.135,.115],[0,.09]],'#b8322c','paint',16).cyl(0,.915,.62,.132,.132,.008,'#f0cf62','paint',16);b.at(.14,.88,.62,0,()=>b.cyl(0,0,0,.018,.018,.14,'#b8322c','paint',7),1,0,-1.4);
    person(b,-.82,0,.6,PI/2,{sit:1,coat:'#3f6b4a',hair:'#8a5a30',scarf:'#e3b545',hands:[[-.34,.98,.42],[.12,.86,.48]],nod:.1});person(b,.82,0,.6,-PI/2,{sit:1,coat:'#c25a3a',hair:'#2f2622',hands:[[-.1,.86,.42],[.42,1.02,.35]],nod:.35});for(const s of[-1,1])b.box(s*.86,0,.6,.36,.42,.36,'#8a6238','wood');b.tube([[.36,.86,.5],[.06,.96,.62]],.006,'#b9bdc0','metal',4)});
   b.at(-.4,1.12,1.02,0,()=>b.tube([[0,0,0],[.05,-.1,.42]],.006,'#b9bdc0','metal',4))});
  // the thread and the bread, just over the cat
  b.tube([[-.35,3.4,1.44],[-.36,2.2,1.46],[-.34,.92,1.46]],.009,'#f0cf62','paint',5,true);b.tube([[-.34,1.2,1.46],[-.34,.78,1.46]],.016,'#f0cf62','paint',6);b.box(-.34,.68,1.46,.1,.1,.09,'#d9a75c','wood').box(-.34,.74,1.46,.105,.05,.095,'#f0cf62','paint');
  b.at(-.34,0,1.3,.15,()=>{const c='#d98a3c',w='#f6efdc';ell(b,0,.26,-.02,.09,.22,.1,c);ell(b,0,.27,.045,.055,.17,.05,w);for(const s of[-1,1]){b.tube([[s*.06,.4,.03],[s*.09,.52,.09],[s*.07,.63,.13]],.024,c,'matte',6);b.sphere(s*.07,.64,.13,.03,w,'matte',6);ell(b,s*.06,.03,.05,.035,.03,.075,w)}b.tube([[0,.08,-.08],[.12,.03,-.2],[.25,.05,-.12],[.28,.14,-.05]],.022,c,'matte',6,true);b.at(0,.5,.01,0,()=>{ell(b,0,.03,.02,.078,.068,.07,c);ell(b,0,.01,.075,.036,.026,.024,w);b.sphere(0,.028,.1,.009,'#c26a66');for(const s of[-1,1]){b.at(s*.045,.075,.0,0,()=>b.cone(0,0,0,.026,.065,c,'matte',5),1,0,-s*.2);b.sphere(s*.031,.045,.078,.014,'#a9c24a','paint',6).sphere(s*.031,.047,.09,.008,'#111','paint',5)}},1,-.6)});
  b.at(.55,0,1.2,-.6,()=>b.cyl(0,0,0,.11,.08,.05,'#23407a','paint',14).cyl(0,.045,0,.09,.09,.008,'#f0cf62','paint',12));return b}},

{id:'weinegg-igel',title:'School run, Südstrasse',caption:'Traffic is held in both directions. The snail had right of way and has agreed to waive it.',hint:'Someone very small holds up a very serious sign on Südstrasse.',x:1968.9,z:2047.9,ry:-1.07,build(kit){const b=mk(kit);
  b.at(1.15,0,.4,-.45,()=>{person(b,0,0,0,0,{coat:'#ff7a1a',legs:'#35506e',hair:'#c98a3c',shoe:'#23407a',hat:'wool',hatCol:'#e3b545',hands:[[-.42,1.42,.2],[.3,1.0,.3]]});b.box(0,1.12,.19,.36,.05,.012,'#f2f5c8','light')},.7);
  b.at(1.38,0,.6,-.2,()=>{b.cyl(0,.55,0,.014,.014,.85,'#a9814f','wood',6);b.at(0,1.5,0,0,()=>{b.at(0,0,0,0,()=>b.cyl(0,-.015,0,.19,.19,.03,'#c2322b','paint',22),1,PI/2);b.box(0,-.035,.02,.27,.07,.01,'#fff')})});
  hedgehog(b,.45,.95,-PI/2+.1,1.45);[0,1,2,3].forEach(i=>{hedgehog(b,-.05-i*-.0-i*.34,.95+Math.sin(i*1.4)*.08,-PI/2+PI+(i===2?-1.3:0),.75)});
  // tiny school bags
  [0,1,3].forEach(i=>b.at(-.05-i*.34,.125,.95+Math.sin(i*1.4)*.08,0,()=>b.box(-.02,0,0,.05,.06,.075,['#c2322b','#2a7fb8','','#e3b545'][i],'paint').box(.006,.012,0,.006,.03,.055,'#fff')));
  // zebra for the very small
  for(let i=0;i<8;i++)b.box(-1.35+i*.27,.004,.95,.14,.008,.5,'#f2c832');
  // snail waiting with its own number plate
  b.at(-1.55,0,1.4,2.2,()=>{b.tube([[0,.02,-.2],[0,.025,.05],[0,.05,.14],[0,.13,.19]],.03,'#c9b08a','matte',7,true);ell(b,0,.11,-.03,.055,.1,.1,'#b5764a','matte',12);for(const s of[-1,1]){b.at(s*.052,.11,-.03,0,()=>b.at(0,0,0,PI/2,()=>b.torus(0,0,0,.055,.012,'#7d4a2a','matte',14)));b.tube([[s*.012,.14,.19],[s*.03,.22,.23]],.005,'#c9b08a','matte',4);b.sphere(s*.03,.225,.232,.01,'#222','paint',5)}b.box(0,.03,-.235,.11,.035,.006,'#fff')},1.3);
  panel(b,-.55,.5,-.1,1.25,.42,'#17479e','#8b9094');b.text('Igel-Chindsgi',-.55,.77,-.07,{size:.13,color:'#ffffff',weight:700});b.text('im Gänsemarsch, bitte',-.55,.6,-.07,{size:.07,color:'#f2d67a'});return b}},

{id:'weinegg-katzenleiter',title:'Equal access',caption:'Zurich builds ladders so its cats can come and go as they please. In Weineggstrasse the mouse handed in an application as well.',hint:'Two ladders on one wall in Weineggstrasse, one much smaller.',x:2212.2,z:1657.3,ry:2.63,build(kit){const b=mk(kit),w='#a9814f';
  // window with a flap
  b.box(1.05,2.35,.07,1.05,1.25,.1,'#f4f1ea','wood').box(1.05,2.43,.12,.85,1.08,.02,'#ffdf9e','light').box(1.05,2.43,.14,.04,1.08,.02,'#f4f1ea','wood').box(1.05,2.9,.14,.85,.04,.02,'#f4f1ea','wood').box(1.05,2.26,.2,1.3,.07,.36,'#c9c3b5','stone');for(const s of[-1,1]){b.box(1.05+s*.82,2.35,.08,.5,1.25,.05,'#4c7a5c','wood');for(let i=0;i<9;i++)b.box(1.05+s*.82,2.43+i*.125,.115,.4,.05,.02,'#5d8f6c','wood')}
  // zigzag ramp for the cat
  const ramp=(x0,y0,x1,y1,z)=>{const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>{b.box(0,-.02,0,L,.03,.22,w,'wood');const n=Math.floor(L/.16);for(let i=0;i<n;i++)b.box(-L/2+.08+i*.16,.01,0,.025,.02,.2,'#7d5932','wood')},1,0,a)};
  ramp(-1.05,-.02,.2,.78,.32);ramp(.2,.8,-.75,1.52,.32);ramp(-.75,1.54,.6,2.3,.32);for(const[x,y]of[[.25,.76],[-.84,1.5]]){b.box(x,y,.3,.34,.035,.42,w,'wood');b.tube([[x,y-.3,.02],[x,y,.42]],.014,'#4b4f52','metal',5)}
  // the cat, stuck on a decision
  b.at(-.27,1.18,.33,-1.35,()=>cat(b,0,0,0,0,'#6d6a68'));cat(b,1.2,2.33,.26,-.2,'#d98a3c',{lie:1});
  // mouse hole, ladder and mouse
  b.at(-1.35,0,.02,0,()=>{b.at(0,.62,.03,0,()=>{b.cyl(0,-.012,0,.095,.095,.03,'#e9dfc4','wood',14).cyl(0,.012,0,.07,.07,.014,'#1a1512','matte',14)},1,PI/2);b.box(0,.5,.08,.24,.02,.14,w,'wood');for(const s of[-1,1])b.tube([[s*.045,0,.4],[s*.04,.55,.12]],.008,w,'wood',5);for(let i=0;i<10;i++)b.box(0,.04+i*.05,.38-i*.0255,.09,.01,.012,w,'wood');
   b.at(0,.23,.31,PI,()=>{ell(b,0,.05,0,.035,.055,.035,'#a39a92','matte',8);ell(b,0,.12,.01,.028,.028,.036,'#a39a92','matte',8);for(const s of[-1,1]){b.sphere(s*.028,.147,0,.021,'#d9b3ab','matte',7);b.tube([[s*.025,.07,.01],[s*.03,.1,.05]],.007,'#a39a92','matte',4)}b.tube([[0,.01,-.03],[.05,-.05,-.06],[.02,-.12,-.05]],.005,'#d9b3ab','matte',4,true);b.box(0,.05,-.055,.055,.06,.04,'#c2322b','paint')});
   b.text('Familie Muus',0,.83,.03,{size:.065,color:'#f4f1e6',bg:'#23407a'})});
  b.text('Bewilligt',-1.35,1.12,.03,{size:.09,color:'#b8322c',bg:'#f6efdc',weight:700});b.text('Katze 1 · Maus 1',-1.35,1.0,.03,{size:.045,color:'#4a3a2a',bg:'#f6efdc'});
  b.cyl(-.35,.0,.75,.1,.075,.05,'#c2322b','paint',14).cyl(-.35,.046,.75,.082,.082,.006,'#f4f1e6','paint',12);return b}},

{id:'weinegg-teddy',title:'It was the button',caption:'The children’s hospital moved up to the Lengg in 2024. Teddies are seen without an appointment.',hint:'A very soft consultation near the new Kinderspital.',x:2657.2,z:2097.4,ry:.3,build(kit){const b=mk(kit);
  // bed
  b.at(-.35,0,.5,0,()=>{for(const x of[-.75,.75])for(const z of[-.32,.32]){b.cyl(x,.05,z,.018,.018,.45,'#b9bdc0','metal',7);b.at(x,.05,z,0,()=>b.cyl(0,-.015,0,.05,.05,.03,'#333','matte',10),1,PI/2)}b.box(0,.42,0,1.6,.05,.74,'#e8eaea','metal').box(0,.47,0,1.54,.13,.7,'#fbfaf5');b.box(.3,.5,0,.98,.13,.75,'#8fc4d9');for(let i=0;i<4;i++)b.box(-.05+i*.24,.51,0,.05,.13,.756,'#f4f1e6');b.at(-.6,.6,0,0,()=>ell(b,0,.08,0,.12,.17,.28,'#ffffff','matte',10),1,0,.3);for(const s of[-.8,.8])b.tube([[s,.4,-.34],[s,s<0?1.05:.78,-.34],[s,s<0?1.05:.78,.34],[s,.4,.34]],.02,'#b9bdc0','metal',7);
   plush(b,-.4,.6,.02,.75,'#b5804a',{s:1.25});b.at(-.4,.6,.02,.75,()=>{b.at(0,.61,0,0,()=>b.torus(0,0,0,.13,.028,'#fbfaf5','matte',14),1,PI/2,.2);b.box(.05,.17,.145,.12,.03,.02,'#f2c9a0').box(.05,.125,.146,.03,.12,.02,'#f2c9a0');b.tube([[.0,.44,.18],[.03,.44,.3]],.008,'#dfe8ea','paint',5)})});
  // rabbit doctor on a stool
  b.at(.95,0,.95,-1.1,()=>{b.cyl(0,.5,0,.19,.19,.05,'#3f6b8f','paint',16).cyl(0,.04,0,.025,.025,.47,'#b9bdc0','metal',8).cyl(0,0,0,.2,.17,.04,'#b9bdc0','metal',14);plush(b,0,.55,0,0,'#d8d2c8',{rabbit:1,coat:'#ffffff',s:1.25});b.tube([[-.09,.93,.1],[-.07,.8,.17],[.02,.74,.19],[.07,.82,.17],[.09,.93,.1]],.01,'#2a2a2e','matte',5,true).tube([[.02,.74,.19],[.03,.68,.2]],.01,'#2a2a2e','matte',5).sphere(.03,.66,.205,.026,'#b9bdc0','metal',7);b.box(.0,1.22,.09,.1,.05,.012,'#ffffff');b.at(0,1.23,.09,0,()=>b.cyl(0,0,0,.035,.035,.012,'#dfe8ea','metal',12),1,PI/2)});
  // honey drip
  b.at(-1.42,0,.25,0,()=>{b.cyl(0,-.05,0,.016,.016,1.85,'#b9bdc0','metal',7).cyl(0,0,0,.17,.17,.03,'#b9bdc0','metal',10).box(.08,1.76,0,.26,.018,.018,'#b9bdc0','metal');b.lathe(.17,1.42,0,[[.03,0],[.08,.04],[.08,.2],[.06,.24],[.06,.28],[0,.28]],'#e8a52a','paint',12).cyl(.17,1.7,0,.068,.068,.04,'#f4f1e6','paint',12);b.text('HUNG',.17,1.55,.085,{size:.055,color:'#4a3026',bg:'#f6efdc',weight:700});b.tube([[.17,1.42,0],[.2,1.1,.1],[.5,.75,.25],[.72,.86,.38]],.007,'#e8a52a','paint',5,true)});
  // light box with the X-ray
  b.at(.75,0,-.05,-.12,()=>{b.cyl(-.3,-.1,0,.02,.02,1.2,'#8b9094','metal',7).cyl(.3,-.1,0,.02,.02,1.2,'#8b9094','metal',7).box(0,1.0,0,.92,.84,.07,'#e8eaea','metal').box(0,1.05,.04,.82,.74,.012,'#1d3444','light');const C='#bfe6f2',z=.052;ell(b,0,1.6,z,.12,.11,.006,C,'light',12);for(const s of[-1,1]){ell(b,s*.1,1.69,z,.045,.045,.006,C,'light',8);ell(b,s*.2,1.36,z,.05,.11,.006,C,'light',8);ell(b,s*.1,1.14,z,.055,.07,.006,C,'light',8);b.sphere(s*.045,1.62,z+.008,.014,'#1d3444','matte',5)}ell(b,0,1.33,z,.14,.17,.006,'#7fb4c6','light',12);b.at(.03,1.33,z+.012,0,()=>b.cyl(0,0,0,.045,.045,.01,'#ffffff','light',14).cyl(-.013,.01,0,.007,.007,.004,'#1d3444','matte',5).cyl(.013,.01,0,.007,.007,.004,'#1d3444','matte',5),1,PI/2);b.tube([[.32,1.22,z+.01],[.12,1.31,z+.01]],.007,'#ff5a3c','light',4)});return b}},

{id:'weinegg-ente',title:'The lake, two ways',caption:'The waterworks in the Lengg turns water from Lake Zurich into drinking water. He has tried both and takes the bath.',hint:'A bathtub with an occupant, close to the Seewasserwerk Lengg.',x:2680.5,z:2603.1,ry:-2.69,build(kit){const b=mk(kit);
  // tub
  b.at(.1,0,.55,0,()=>{const N=24,R=(y,k)=>Array.from({length:N},(_,i)=>{const a=i/N*2*PI;return[Math.cos(a)*k,y,Math.sin(a)*k*.46]}),L=[[.12,.6],[.2,.74],[.42,.82],[.6,.86],[.62,.93],[.59,.93]].map(q=>R(...q));for(let j=0;j<5;j++)for(let i=0;i<N;i++){const n=(i+1)%N;b.face([L[j][n],L[j][i],L[j+1][i],L[j+1][n]],j>2?'#ffffff':'#f1efe6','paint')}const I=[R(.62,.88),R(.45,.8)];for(let i=0;i<N;i++){const n=(i+1)%N;b.face([L[5][n],L[5][i],I[0][i],I[0][n]],'#fff','paint').face([I[0][i],I[0][n],I[1][n],I[1][i]].reverse(),'#e8eef0','paint')}
   b.prism(R(0,.84).map(p=>[p[0],p[2]]),.5,.03,'#6fb0bf','paint');for(const s of[-1,1])for(const f of[-1,1]){b.tube([[s*.5,.2,f*.22],[s*.58,.1,f*.26],[s*.56,.02,f*.28]],.03,'#d5a93c','gold',7);b.sphere(s*.56,.03,f*.28,.045,'#d5a93c','gold',8)}
   const r=kit.rng('foam');for(let i=0;i<16;i++)b.sphere(.3+(r()-.3)*.7,.53,(r()-.5)*.5,.04+r()*.05,'#ffffff','matte',7);
   // drake with towel turban off, green head
   b.at(-.18,.53,.02,.45,()=>{ell(b,0,.07,0,.13,.11,.22,'#b9b4aa','matte',12);ell(b,0,.09,.14,.1,.1,.1,'#6b4430','matte',10);ell(b,0,.12,-.2,.07,.05,.1,'#2f2f33');b.tube([[0,.14,.17],[0,.26,.2]],.045,'#1f6b4a','matte',8);b.cyl(0,.16,.18,.052,.052,.02,'#f4f1ea','matte',10);ell(b,0,.31,.21,.062,.06,.07,'#1f6b4a','paint',12);ell(b,0,.295,.3,.034,.014,.06,'#e3b02c','paint',8);for(const s of[-1,1]){b.sphere(s*.045,.33,.245,.011,'#111','paint',6);ell(b,s*.12,.09,-.03,.03,.07,.15,'#a39d92')}b.lathe(0,.345,.2,[[.066,0],[.075,.03],[.05,.075],[0,.085]],'#d94f5c','matte',10)},1.25);
   // rubber duck, his equal
   b.at(.42,.55,.12,-1.3,()=>{ell(b,0,.05,0,.06,.05,.075,'#ffd23c','paint',9);b.sphere(0,.12,.035,.042,'#ffd23c','paint',9);ell(b,0,.115,.08,.02,.008,.022,'#e8702c','paint',6);for(const s of[-1,1])b.sphere(s*.02,.13,.068,.007,'#111','paint',5)})});
  // the pipe from the lake with wheel, gauge and tap
  b.at(1.28,0,.45,0,()=>{b.tube([[0,-.2,0],[0,1.0,0]],.075,'#2a6fa8','paint',12);b.sphere(0,1.0,0,.076,'#2a6fa8','paint',12);b.tube([[0,1.0,0],[-.45,1.0,0]],.05,'#2a6fa8','paint',10);b.sphere(-.45,1.0,0,.05,'#2a6fa8','paint',10).tube([[-.45,1.0,0],[-.45,.88,0]],.04,'#d5a93c','gold',9);b.tube([[-.45,.89,0],[-.45,.53,.02]],.018,'#a9d8e4','paint',6);for(const y of[.2,.75])b.cyl(0,y,0,.12,.12,.04,'#24598a','paint',12);b.at(0,1.2,0,0,()=>{b.cyl(0,-.15,0,.015,.015,.15,'#8b9094','metal',6);b.at(0,0,0,0,()=>b.torus(0,0,0,.13,.018,'#c2322b','paint',16),1,PI/2);b.box(0,-.01,0,.26,.018,.018,'#c2322b').box(0,-.01,0,.018,.018,.26,'#c2322b')});b.at(0,.5,.08,0,()=>b.cyl(0,0,0,.09,.09,.04,'#d5a93c','gold',16).cyl(0,.04,0,.078,.078,.004,'#fff','paint',16).box(.02,.045,-.02,.008,.004,.07,'#c2322b'),1,PI/2)});
  // stool with a glass, menu
  b.at(-1.05,0,.85,0,()=>{b.cyl(0,.42,0,.18,.18,.04,'#a9814f','wood',14);for(let i=0;i<3;i++)b.tube([[Math.cos(i*2.1)*.1,.42,Math.sin(i*2.1)*.1],[Math.cos(i*2.1)*.17,-.05,Math.sin(i*2.1)*.17]],.016,'#a9814f','wood',5);b.cyl(.02,.46,0,.045,.038,.14,'#bfe0e8','paint',12).cyl(.02,.6,0,.046,.045,.02,'#eef6f8','paint',12);b.box(-.09,.46,.02,.1,.02,.14,'#f4f1e6')});
  panel(b,-1.05,.85,.12,1.15,.62);b.text('Züri-Wasser',-1.05,1.33,.145,{size:.13,color:'#17479e',weight:700});b.text('Jahrgang: hüt',-1.05,1.15,.145,{size:.09,color:'#4a3a2a',font:F});b.text('mit Seeblick',-1.05,1.0,.145,{size:.08,color:'#4a3a2a',font:F});
  bird(b,-1.4,1.47,.12,.6,'#7b8794','#e9e3d2',1.2);return b}},
];
// shop signs: [wall x, wall z, wall heading, name, trade, board, letters, awning]; hung one metre in front so the right wall is found
const C='#f7f0dc',S=[
// Hegibachplatz end of Forchstrasse
[1890.4,1364.8,2.96,'Tabak Glimmstängel','Kiosk','#23407a','#ffd23c'],[1909.8,1368.2,2.97,'Beck Hefezopf','Bäckerei','#e8c98a','#5a3018','#f3e2c0'],[1927.7,1370.4,2.96,'Apotheke zum Reiherbein','Apotheke','#2f7a4a',C],[1945.1,1375,2.97,'Trattoria Zia Nives','Ristorante','#7a1f2b','#f1d9a0','#2f6b45'],[1992.4,1383.3,2.97,'Velo Schlauchlos','Velowerkstatt','#1f5a6b','#ffd98a'],[2011.2,1386.6,2.97,'Coiffeur Scheitelpunkt','Coiffeur','#d9d2e4','#4a2f5c'],[2029.1,1388.6,2.93,'Blueme Mohnblick','Blumen','#c94f3f',C,'#f6e3da'],[2046.8,1391.9,2.93,'Optik Schärfer','Optiker','#ffffff','#1d1d22'],
[2077.7,1396.5,2.85,'Kafi Forchzit','Café','#5a3a22','#f1d9a0','#e9dcc4'],[2107.8,1397.9,3.05,'Orthopädie Guter Schritt','Orthopädie','#e9eef0','#23506e'],[2142.3,1401.8,3.04,'Momo Lhasa','Tibetische Küche','#8c2f28','#ffd23c'],[2176,1404.8,3.09,'Buchhandlung Randnotiz','Buchhandlung','#2d4a3e',C],[2198.8,1404.1,-3.1,'Reinigung Fleckweg','Chemische Reinigung','#cfe3ea','#1f4a6b'],[2239.4,1403.6,-3.13,'Papeterie Eselsöhrli','Papeterie','#e3b545','#2c2a25'],[2278.6,1401.9,3.13,'Metzgerei Sunntigsbraate','Metzgerei','#a92b32',C,'#f3efe2'],[2322.1,1408.7,2.85,'Tandoor Safran','Indisches Restaurant','#d4622a','#fff3cf'],
[2386.7,1444.9,2.37,'Änderungsatelier Saumselig','Schneiderei','#5c4a7a','#f2e6f5'],[2418.9,1476.7,2.38,'Brocki Zweitläbe','Brockenhaus','#7a5233',C],
// towards Burgwies and Balgrist
[2452.5,1509.4,2.33,'Quartierlädeli Rüebli','Lebensmittel','#e07b28','#ffffff','#f3efe2'],[2484.4,1541.1,2.4,'Zur letzten Schiene','Beiz','#23407a','#f1d9a0'],[2513.7,1564.4,2.4,'Modellbahn Spur H-Null','Modellbau','#2c3a2f','#ffd98a'],[2674.5,1718.2,2.34,'Gelateria Due Palline','Gelateria','#f2c9d0','#7a2f46','#ffffff'],[2703.6,1752.5,2.22,'Musikhaus Kammerton','Musikinstrumente','#1d1d22','#e3b545'],[2748.6,1850.5,1.97,'Blumen Baldgesund','Blumen','#4c7a5c',C,'#e6eef0'],[2780.6,1912.4,2.18,'Café Gipsbein','Café','#f4f1e6','#b8322c','#cfe0ea'],
// Hammerstrasse
[1907,1405.8,2.93,'Weinhandlung Kerner & Kern','Weinhandlung','#5b1f33','#f1d9a0'],[1930.4,1410.9,2.93,'Nagelprobe','Eisenwaren','#3b4448','#ffb84a'],[1975.3,1402.2,-.21,'Töpferei Scherbeglück','Keramik','#b5663f',C],[2005,1427.8,2.93,'Hammer & Amboss','Kunstschmiede','#26282b','#e07b28'],[2044.2,1417.3,-.22,'Yoga Hinterhof','Yogastudio','#dfe8d8','#3f5f45'],[2086.9,1446.6,2.92,'Käserei Lochfrei','Käserei','#e3b545','#3a2414','#f3e2a8'],[2140.6,1440,-.21,'Kinderhort Chnopf','Hort','#6fb0bf','#ffffff'],[2242.8,1478.4,2.92,'Tierpraxis Pfötli','Tierarzt','#ffffff','#2f7a4a'],
// Zollikerstrasse
[1781,1874,2.21,'Galerie Weitwinkel','Galerie','#f4f1e6','#1d1d22'],[1838.1,1982.8,-1.74,'Confiserie Trüffelzwerg','Confiserie','#4a2a35','#f2d5d8','#f2d5d8'],[1828.9,2081.5,1.78,'Antiquariat Goldschnitt','Antiquariat','#3f3a5a','#e3c878']];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-weinegg',name:'Weinegg',x:2402,z:2091,finds,shops,lines:[
'Gahsch no uf de Hof? D Ponys warted nöd.',
'Mir säged immer no Riesbach. Mir sind halt vo da.',
'De Elfer chunnt grad. Oder isch das d Frieda?',
'Bim Balgrist bitte langsam, da lauft jede Zweit a Chrucke.',
'Obe bi de Räbe isch d Ussicht gratis. De Wii nöd.',
'S Büsi a de Weineggstrass hät en eigeni Leitere. Ich han kei Lift.',
'Im Botanischen Garten ist heute Tropenwetter. Draussen leider auch.',
'Drei Kuppeln, und trotzdem findet mein Mann den Eingang nicht.',
'Entschuldigung, welche Klinik suchen Sie? Wir hätten einige.',
'Is this still the city? I just heard a pony.',
'They built the domes in the seventies. My flat too, but nobody photographs it.',
'I only came for the tram museum. That was three hours ago.']};
