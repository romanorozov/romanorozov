// Small figures and furniture for the Albisrieden scenes (people, cat, pigeon as in q-rathaus; cow, hen, fox, window are its own).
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
function pigeon(b,x,y,z,ry,col='#7c8590'){b.at(x,y,z,ry,()=>{ell(b,0,.13,0,.06,.065,.11,col);ell(b,0,.21,.08,.035,.045,.035,'#4e6a63');b.at(0,.21,.11,0,()=>b.cone(0,0,0,.011,.035,'#39332c','matte',5),1,PI/2);b.box(0,.12,-.16,.06,.02,.12,'#565e68');for(const s of[-1,1]){b.cyl(s*.025,0,.01,.006,.006,.09,'#b5564a','matte',4);b.sphere(s*.027,.22,.1,.007,'#d4702c','paint',5)}})}
const sausage=(b,x,y,z,ry,l=.2,col='#9c4a2c')=>b.at(x,y,z,ry,()=>{b.tube([[-l/2,0,.02],[-l/4,0,-.005],[l/4,0,-.005],[l/2,0,.02]],.022,col,'matte',7,true);b.sphere(-l/2,0,.02,.021,col,'matte',7).sphere(l/2,0,.02,.021,col,'matte',7)});
const glass=(b,x,y,z,wine='#e6cf7a')=>b.cyl(x,y,z,.03,.03,.008,'#cfd8da','paint',10).cyl(x,y,z,.005,.005,.08,'#cfd8da','paint',5).lathe(x,y+.075,z,[[.005,0],[.034,.025],[.035,.06]],wine,'paint',10);
const table=(b,x,z,w,d,h,col='#7a5233')=>{b.box(x,h-.05,z,w,.05,d,col,'wood');for(const i of[-1,1])for(const j of[-1,1])b.box(x+i*(w/2-.06),-.4,z+j*(d/2-.06),.06,h+.35,.06,col,'wood')};
const crate=(b,x,y,z,w,h,d,col='#a9814f')=>{for(let i=0;i<3;i++)for(const s of[-1,1])b.box(x,y+i*h/3+.01,z+s*d/2,w,h/3-.03,.02,col,'wood').box(x+s*w/2,y+i*h/3+.01,z,.02,h/3-.03,d,col,'wood');b.box(x,y,z,w,.02,d,col,'wood')};
/** an open window you can look into, hung in front of the wall */
function bay(b,w,h,d,y,frame,inside,fn){b.box(0,-1,d/2,w,y+1,d,frame,'wood').box(0,y,.06,w,h,.05,inside);for(const s of[-1,1])b.box(s*(w/2-.03),y,d/2+.02,.06,h,d-.04,frame,'wood');b.box(0,y+h,d/2,w+.16,.1,d+.12,frame,'wood').box(0,y+h-.05,d/2,w*.6,.03,.1,'#ffd79a','light');b.box(0,y,d-.02,w,.05,.05,frame,'wood').box(0,y+h-.3,d-.02,w,.04,.04,frame,'wood');b.at(0,y,0,0,fn)}
const plaque=(b,s,x,y,z,o={})=>b.text(s,x,y,z,{size:.055,color:'#f4f1e6',bg:'#23407a',weight:600,...o});

/** brown cow, front +z */
function cow(b,x,y,z,ry,col='#8a5a3a'){b.at(x,y,z,ry,()=>{const lt='#c9a98a';
  ell(b,0,.98,0,.3,.34,.68,col,'matte',14);ell(b,0,.88,-.42,.27,.3,.3,col,'matte',12);ell(b,0,.66,-.3,.15,.12,.17,'#d9a596');
  for(const s of[-1,1])for(const q of[-1,1]){b.cyl(s*.17,.06,q*.45,.05,.085,.75,col,'matte',9);b.cyl(s*.17,-.1,q*.45,.062,.055,.17,'#2c2420','matte',9)}
  b.tube([[0,1.05,.5],[0,1.22,.72],[0,1.35,.86]],.16,col,'matte',10,true);ell(b,0,1.4,.95,.13,.15,.17,col,'matte',12);b.at(0,1.3,1.08,0,()=>{ell(b,0,0,0,.1,.1,.17,col);ell(b,0,-.03,.12,.1,.085,.075,'#efe2d0');for(const s of[-1,1])b.sphere(s*.04,-.02,.19,.014,'#3a2a26','matte',6)},1,.35);
  for(const s of[-1,1]){b.sphere(s*.115,1.43,1.05,.024,'#17110e','paint',8);b.at(s*.2,1.45,.9,0,()=>{ell(b,0,0,0,.1,.05,.035,col);ell(b,0,0,.02,.07,.03,.03,lt)},1,0,-s*.25);b.tube([[s*.07,1.5,.9],[s*.17,1.57,.92],[s*.19,1.7,.96]],.022,'#e8dcc0','matte',7,true)}
  b.tube([[0,1.2,-.62],[0,1.05,-.76],[0,.55,-.74]],.022,col,'matte',6,true);ell(b,0,.48,-.74,.05,.11,.05,'#3a2a20');
  b.at(0,1.12,.74,0,()=>b.torus(0,0,0,.205,.022,'#5b2f1c','matte',16),1,.85);b.lathe(0,.72,.83,[[.0,0],[.105,.0],[.1,.08],[.07,.16],[.0,.18]],'#c79a3c','gold',14)})}
/** hen, front +z */
function hen(b,x,y,z,ry,col='#a5562c'){b.at(x,y,z,ry,()=>{ell(b,0,.2,0,.09,.1,.14,col);ell(b,0,.31,.1,.045,.09,.05,col);ell(b,0,.3,-.13,.03,.09,.07,'#46301f');for(const s of[-1,1]){ell(b,s*.075,.21,-.01,.03,.065,.1,'#8a4522');b.cyl(s*.035,0,.01,.007,.007,.12,'#e0a030','matte',5);b.box(s*.035,0,.03,.045,.01,.06,'#e0a030');b.sphere(s*.038,.355,.125,.008,'#111','paint',5)}
  for(let i=0;i<3;i++)b.sphere(0,.4-.006*i,.13-i*.025,.017,'#c9261f','matte',6);ell(b,0,.29,.155,.012,.025,.012,'#c9261f','matte',6);b.at(0,.34,.14,0,()=>b.cone(0,0,0,.015,.045,'#e0a030','matte',6),1,PI/2)})}
/** sitting fox, front +z */
function fox(b,x,y,z,ry){const c='#c8622a',w='#f4ead8',k='#2b211d';b.at(x,y,z,ry,()=>{ell(b,0,.19,-.07,.12,.19,.16,c,'matte',12);ell(b,0,.31,.03,.09,.17,.09,c,'matte',12);ell(b,0,.32,.085,.055,.12,.05,w);for(const s of[-1,1]){b.cyl(s*.05,.02,.11,.024,.03,.26,k,'matte',8);ell(b,s*.05,.02,.135,.028,.02,.045,k)}
  b.tube([[0,.06,-.18],[.18,.06,-.2],[.3,.08,-.04],[.3,.09,.12]],.065,c,'matte',9,true);ell(b,.29,.095,.2,.055,.055,.1,w);
  ell(b,0,.54,.06,.095,.08,.09,c,'matte',12);ell(b,0,.505,.13,.06,.035,.07,w);b.at(0,.515,.13,0,()=>b.cone(0,0,0,.048,.15,c,'matte',9),1,PI/2);b.sphere(0,.52,.275,.016,'#111','paint',7);for(const s of[-1,1]){b.at(s*.06,.6,.04,0,()=>b.cone(0,0,0,.038,.12,k,'matte',6).cone(0,.0,.012,.026,.09,w,'matte',6),1,0,-s*.2);b.sphere(s*.045,.56,.135,.012,'#e8b23a','paint',7).sphere(s*.045,.56,.144,.007,'#111','paint',5)}})}
const bucket=(b,x,y,z,col='#aeb4b6')=>{b.lathe(x,y,z,[[.1,0],[.14,.26],[.15,.265],[.135,.25],[.1,.02]],col,'metal',14);b.cyl(x,y+.2,z,.128,.128,.008,'#6fa3b5','glass',14)};
const sack=(b,x,y,z,s='')=>{ell(b,x,y+.26,z,.21,.28,.16,'#d9c8a2','matte',12);b.cyl(x,y+.48,z,.06,.1,.12,'#d9c8a2','matte',10);b.cyl(x,y+.51,z,.075,.075,.025,'#8a6b3f','matte',10);if(s)b.text(s,x,y+.28,z+.165,{size:.07,color:'#6b4a2a'})};
export{PI,ell,make,limb,person,cat,pigeon,table,crate,bay,plaque,cow,hen,fox,bucket,sack,glass};
