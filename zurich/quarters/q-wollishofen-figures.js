// Figures and props for the Wollishofen scenes: people, a cat, a cow, a fox, a rooster and one late mammoth. All look towards +z.
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=6)=>{const T=b.kitT;return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
const make=kit=>{const b=new kit.Builder();b.kitT=kit.THREE;return b};
const limb=(b,p,r,col)=>{b.tube(p,r,col,'matte',5);for(let i=1;i<p.length-1;i++)b.sphere(...p[i],r,col,'matte',5)};
function person(b,x,y,z,ry,o={}){const{sit,coat='#3d5a73',legs='#2c3038',skin='#dba987',hair='#4b3524',shoe='#2a211c',nod=0}=o,H=sit?.5:.9;b.at(x,y,z,ry,()=>{
  for(const s of[-1,1]){limb(b,sit?[[s*.09,H,0],[s*.11,H,.42],[s*.11,.09,.46]]:[[s*.09,H,0],[s*.1,.48,.02],[s*.1,.08,0]],.07,legs);ell(b,s*.11,.05,sit?.51:.05,.052,.05,.13,shoe,'matte',5)}
  b.lathe(0,H-.09,0,[[.0,0],[.17,.02],[.175,.12],[.16,.26],[.19,.46],[.17,.56],[.07,.62],[.05,.7]],coat,'matte',9);
  if(o.apron)b.box(0,H-.3,.17,.3,.62,.03,o.apron);
  const h=o.hands||[[-.27,H-.02,.06],[.27,H-.02,.06]];[-1,1].forEach((s,i)=>{const q=h[i],e=[(s*.2+q[0])/2+s*.07,(H+.45+q[1])/2-.09,q[2]/2-.03];limb(b,[[s*.18,H+.45,0],e,q],.052,coat);b.sphere(...q,.052,skin,'matte',5)});
  if(o.scarf){b.cyl(0,H+.51,0,.125,.1,.1,o.scarf,'matte',10);b.box(.07,H+.24,.17,.08,.32,.03,o.scarf)}
  b.at(0,H+.6,0,0,()=>{ell(b,0,.15,.01,.1,.125,.112,skin,'matte',9);ell(b,0,.14,.125,.018,.025,.025,skin,'matte',5);
   for(const s of[-1,1]){if(o.asleep)b.box(s*.04,.165,.108,.035,.008,.012,'#4a3026');else b.sphere(s*.04,.17,.105,.012,'#221a16','matte',4);ell(b,s*.1,.145,0,.018,.032,.022,skin,'matte',4)}
   if(!o.bald)ell(b,0,.19,-.022,.108,.108,.112,hair,'matte',8);if(o.beard){ell(b,0,.045,.05,.092,.085,.075,o.beard,'matte',7);b.at(0,.098,.122,0,()=>b.box(0,0,0,.085,.018,.02,o.beard))};
   if(o.hat==='wool'){b.dome(0,.19,0,.12,o.hatCol||'#b8322c','matte',8,1.1).sphere(0,.34,0,.035,'#f1ece0','matte',7).cyl(0,.17,0,.124,.124,.04,'#f1ece0','matte',12)}
   if(o.hat==='felt'){b.cyl(0,.2,0,.17,.17,.016,o.hatCol||'#30382c','matte',16).cyl(0,.21,0,.115,.09,.11,o.hatCol||'#30382c','matte',14)}},1,nod,o.tilt||0)})}
function cat(b,x,y,z,ry,col='#c98241',o={}){const w=o.white||'#f2ead9';b.at(x,y,z,ry,()=>{const lie=o.lie;
  if(lie){ell(b,0,.09,-.05,.1,.09,.2,col);b.tube([[.05,.05,-.22],[.15,.04,-.18],[.17,.04,.02]],.022,col,'matte',6,true)}
  else{ell(b,0,.13,-.05,.09,.13,.12,col);ell(b,0,.2,.02,.07,.13,.07,col);ell(b,0,.2,.06,.045,.09,.04,w,'matte',8);for(const s of[-1,1]){b.cyl(s*.035,0,.08,.02,.022,.17,col,'matte',7);ell(b,s*.035,.015,.1,.022,.016,.032,w,'matte',6)}b.tube([[0,.04,-.14],[.13,.03,-.12],[.15,.03,.04],[.09,.03,.12]],.02,col,'matte',6,true)}
  const h=lie?.15:.36,f=lie?.17:.06;ell(b,0,h,f,.07,.06,.062,col);ell(b,0,h-.018,f+.05,.034,.024,.022,w,'matte',8);b.sphere(0,h-.004,f+.073,.008,'#c26a66','matte',5);
  for(const s of[-1,1]){b.at(s*.042,h+.04,f-.005,0,()=>b.cone(0,0,0,.024,.06,col,'matte',5),1,0,-s*.2);b.sphere(s*.028,h+.012,f+.052,.011,'#a9c24a','paint',6);b.sphere(s*.028,h+.012,f+.061,.006,'#111','paint',5)}})}
/** a wheelbarrow, handles towards -z */
function barrow(b,x,y,z,ry,tilt=0){b.at(x,y,z,ry,()=>{b.at(0,.18,.55,PI/2,()=>b.torus(0,0,0,.15,.04,'#26282a','matte',12));b.face([[-.2,.3,.45],[.2,.3,.45],[.33,.62,.6],[-.33,.62,.6]],'#3f7d5a').box(0,.28,0,.42,.04,.8,'#3f7d5a','paint');for(const s of[-1,1])b.at(s*.27,.3,.05,0,()=>b.box(0,0,0,.03,.33,.95,'#3f7d5a','paint'),1,0,-s*.3).tube([[s*.1,.18,.55],[s*.24,.27,0],[s*.28,.5,-.85]],.022,'#8a6238','wood',6);ell(b,0,.55,.05,.27,.16,.42,'#6b4d33')},1,tilt)}
/** a signpost arrow board on a pole */
function board(b,str,x,z,h,o={}){const w=o.w||1.2,t=[].concat(str);b.cyl(x,-.6,z,.035,.035,h+.6,o.pole||'#6d5338','wood',7).box(x,h-t.length*.17-.1,z+.05,w,t.length*.17+.12,.04,o.bg||'#efe5cc','wood');t.forEach((s,i)=>b.text(s,x,h-.13-i*.17,z+.085,{size:o.size||.115,color:o.color||'#2b2a28',weight:700}))}
function cow(b,x,y,z,ry){b.at(x,y,z,ry,()=>{const c='#8b5e3c',d='#5d3e29';ell(b,0,.98,-.1,.36,.38,.82,c,'matte',10);ell(b,0,1.08,.5,.27,.32,.36,c,'matte',8);for(const s of[-1,1])for(const q of[-.68,.45])b.cyl(s*.22,-.3,q,.06,.09,1.05,c,'matte',7).cyl(s*.22,-.3,q,.075,.07,.36,'#2d241e','matte',7);
  limb(b,[[0,1.15,.6],[0,1.35,.95]],.19,c);ell(b,0,1.42,1.1,.16,.18,.25,c,'matte',9);ell(b,0,1.34,1.33,.12,.1,.1,'#e6d3bb','matte',8);for(const s of[-1,1]){b.sphere(s*.05,1.35,1.42,.018,d,'matte',5).sphere(s*.135,1.48,1.2,.026,'#17120f','paint',6);b.tube([[s*.1,1.56,1.02],[s*.26,1.62,1.04],[s*.3,1.78,1.06]],.028,'#e9dfc8','matte',6,true);ell(b,s*.26,1.47,1,.12,.05,.04,d)}
  b.cyl(0,.88,.92,.11,.07,.17,'#c79a3c','gold',9);b.tube([[0,1.2,-.88],[0,.95,-1.02],[.04,.5,-1]],.022,d,'matte',5);ell(b,.04,.45,-1,.05,.12,.05,d);ell(b,0,.62,-.42,.17,.13,.2,'#e0a994')})}
function fox(b,x,y,z,ry){b.at(x,y,z,ry,()=>{const c='#cc6428',w='#f4ead9',k='#2b211d';ell(b,0,.24,-.08,.13,.2,.17,c,'matte',9);ell(b,0,.36,.05,.1,.17,.1,c,'matte',9);ell(b,0,.34,.115,.065,.14,.05,w);for(const s of[-1,1]){b.cyl(s*.055,0,.12,.025,.032,.27,k,'matte',6);ell(b,s*.12,.1,-.05,.06,.11,.13,c)}
  ell(b,0,.6,.08,.105,.09,.1,c,'matte',9);b.at(0,.575,.15,0,()=>b.cone(0,0,0,.062,.17,w,'matte',8),1,PI/2);b.sphere(0,.578,.315,.02,k,'paint',6);for(const s of[-1,1]){b.at(s*.065,.655,.06,0,()=>b.cone(0,0,0,.043,.14,c,'matte',5).cone(0,.085,0,.02,.06,k,'matte',5),1,0,-s*.2);b.sphere(s*.045,.625,.165,.014,k,'paint',6)}
  b.tube([[0,.08,-.2],[.2,.08,-.3],[.36,.1,-.12],[.36,.12,.1]],.075,c,'matte',7,true);ell(b,.36,.13,.17,.07,.07,.12,w)})}
function rooster(b,x,y,z,ry){b.at(x,y,z,ry,()=>{ell(b,0,.3,0,.14,.15,.2,'#a8471f','matte',9);b.lathe(0,.36,.12,[[.12,0],[.085,.14],[.055,.26],[.0,.3]],'#e0a030','matte',9);ell(b,0,.66,.14,.06,.07,.07,'#e0a030');b.at(0,.66,.2,0,()=>b.cone(0,0,0,.025,.09,'#e6c14b','matte',5),1,1.2);for(let i=0;i<4;i++)ell(b,0,.75-Math.abs(i-1)*.012,.08+i*.035,.014,.045,.024,'#c8202a');ell(b,0,.57,.2,.02,.05,.025,'#c8202a');
  for(let i=0;i<6;i++){const s=(i-2.5)*.035;b.tube([[s*.4,.36,-.14],[s,.62-.02*i,-.26],[s*1.6,.6-.05*i,-.44],[s*1.8,.38-.04*i,-.52]],.03,i%2?'#1f4a45':'#26313d','matte',5,true)}for(const s of[-1,1]){b.sphere(s*.053,.68,.17,.013,'#111','paint',5).cyl(s*.06,0,.02,.012,.012,.18,'#d9a441','matte',5).box(s*.06,0,.05,.06,.015,.11,'#d9a441');ell(b,s*.13,.31,-.02,.03,.1,.15,'#7a2f18')}})}
function mammoth(b,x,y,z,ry,rnd){b.at(x,y,z,ry,()=>{const c='#6e4428',d='#543220',l='#85573a';ell(b,0,1.3,-.35,.62,.68,.95,c,'matte',12);ell(b,0,1.62,.02,.5,.52,.5,c,'matte',10);for(const s of[-1,1])for(const q of[-.85,.25]){b.cyl(s*.36,-.4,q,.2,.25,1.5,d,'matte',9);for(let i=-1;i<2;i++)ell(b,s*.36+i*.09,.05,q+.19,.045,.05,.03,'#cdbb9c')}
  ell(b,0,1.9,.62,.4,.46,.38,c,'matte',12);ell(b,0,2.32,.55,.25,.17,.24,l,'matte',9);b.tube([[0,1.85,.92],[0,1.45,1.16],[0,.98,1.2],[.1,.7,1.32],[.24,.74,1.48]],.115,l,'matte',9,true);
  for(const s of[-1,1]){b.tube([[s*.22,1.6,.86],[s*.36,1.22,1.15],[s*.42,1.12,1.5],[s*.28,1.38,1.78]],.055,'#f0e6cd','matte',8,true).sphere(s*.28,1.38,1.78,.055,'#f0e6cd','matte',7).sphere(s*.21,1.98,.925,.045,'#17110d','paint',8).sphere(s*.2,1.995,.965,.013,'#fff','paint',5);ell(b,s*.42,1.85,.5,.07,.24,.17,d)}
  for(let i=0;i<90;i++){const a=i*2.4,k=.25+rnd()*.7,zz=-.35+Math.cos(a)*.86*k**.3,xx=Math.sin(a)*.57*k**.3;b.at(xx,.78+rnd()*.35,zz,a,()=>b.cone(0,0,0,.085,.42,[c,d,l][i%3],'matte',4),1,PI)}for(let i=0;i<16;i++){const a=(i-7.5)*.17;b.at(Math.sin(a)*.27,2.4,.55+Math.cos(a)*.27,a,()=>b.cone(0,0,0,.06,.32,i%2?d:c,'matte',4),1,2.75)}
  b.at(0,1.5,.36,0,()=>b.torus(0,0,0,.5,.085,'#c8322c','matte',16),1,.5);b.at(.3,.75,.86,0,()=>b.box(0,0,0,.2,.55,.05,'#c8322c').box(0,.08,0,.21,.07,.06,'#f4efe2'),1,-.1)})}
export{PI,ell,make,limb,person,cat,barrow,board,cow,fox,rooster,mammoth};
