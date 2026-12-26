// Figures and small props for the Schwamendingen scenes. People and animals face +z.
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

/** a cow, ox or donkey facing +z; o: horns, ears, patch, udder, muzzle, low (head down) */
function beast(b,x,y,z,ry,col,o={},k=1){b.at(x,y,z,ry,()=>{const d=o.dark||col;ell(b,0,1.02,0,.35,.38,.78,col,'matte',14);ell(b,0,1.1,.5,.32,.39,.38,col,'matte',12);ell(b,0,1.08,-.5,.34,.37,.4,col,'matte',12);
  for(const s of[-1,1])for(const f of[-.58,.55]){b.cyl(s*.2,.42,f,.075,.13,.5,col,'matte',9).cyl(s*.2,.08,f,.055,.07,.38,d,'matte',8).cyl(s*.2,0,f,.085,.07,.1,'#2b2420','matte',8)}
  if(o.patch)for(const[a,c,e,r]of[[.24,1.2,.1,.26],[-.24,1.16,-.3,.28],[.22,1.1,-.6,.2],[-.22,1.2,.5,.2]])ell(b,a,c,e,.14,r*.85,r,o.patch,'matte',10);
  if(o.udder){ell(b,0,.68,-.38,.17,.13,.2,'#e2a79b');for(const s of[-1,1])for(const t of[-.45,-.31])b.cyl(s*.07,.5,t,.018,.022,.09,'#d9958a','matte',6)}
  const hy=o.low?1.05:1.42,hz=1.18;b.tube([[0,1.2,.6],[0,(1.25+hy)/2,.86],[0,hy,hz-.08]],.17,col,'matte',9,true);
  b.at(0,hy,hz,0,()=>{ell(b,0,.02,0,.145,.17,.17,o.head||col,'matte',12);ell(b,0,-.06,.17,.105,.115,.2,o.head||col,'matte',10);ell(b,0,-.1,.31,.095,.085,.08,o.muzzle||'#d8a294','matte',9);
   for(const s of[-1,1]){b.sphere(s*.04,-.08,.385,.014,'#3a2723','matte',5);b.sphere(s*.118,.06,.1,.026,'#17120f','paint',7);if(o.ears)ell(b,s*.09,.34,-.05,.045,.2,.03,col,'matte',8);else b.at(s*.2,.08,-.04,0,()=>ell(b,0,0,0,.11,.045,.03,d,'matte',8),1,0,-s*.25);
    if(o.horns)b.tube([[s*.09,.14,-.03],[s*.25,.2,-.01],[s*.3,.38,.05]],.026,'#e8dfc6','matte',7,true)}},1,.25);
  b.tube([[0,1.25,-.86],[0,1.05,-.97],[0,.55,-.95]],.022,d,'matte',6,true);ell(b,0,.5,-.95,.045,.12,.045,o.dark||'#4a3426','matte',7)},k)}
/** a sitting fox facing +z */
function fox(b,x,y,z,ry){const c='#c4622a',w='#f3eadb',k='#2b211d';b.at(x,y,z,ry,()=>{ell(b,0,.17,-.07,.12,.17,.16,c);ell(b,0,.3,.02,.09,.18,.09,c);ell(b,0,.3,.075,.055,.14,.04,w);for(const s of[-1,1])b.cyl(s*.045,0,.1,.022,.028,.24,k,'matte',7);b.tube([[0,.06,-.18],[.2,.06,-.26],[.34,.12,-.12]],.06,c,'matte',8,true);ell(b,.36,.14,-.08,.05,.05,.08,w);
  ell(b,0,.52,.06,.095,.085,.09,c);b.at(0,.5,.12,0,()=>b.cone(0,0,0,.058,.15,c,'matte',9),1,PI/2);b.sphere(0,.5,.27,.018,k,'paint',6);for(const s of[-1,1]){ell(b,s*.05,.485,.1,.04,.04,.05,w,'matte',8);b.at(s*.06,.57,.03,0,()=>b.cone(0,0,0,.035,.11,k,'matte',5),1,0,-s*.15);b.sphere(s*.04,.545,.137,.012,'#15100e','paint',6)}})}
/** a garden gnome facing +z, .62 m high; hands as in person(), sign = text on a stick */
function gnome(b,x,y,z,ry,o={}){b.at(x,y,z,ry,()=>{for(const s of[-1,1])ell(b,s*.07,.04,.03,.055,.045,.09,'#3a2a20');b.lathe(0,.05,0,[[0,0],[.13,.01],[.155,.1],[.12,.24],[.05,.29]],o.coat||'#2f5d9c','paint',12);b.cyl(0,.13,0,.158,.152,.035,'#2b211d','paint',12).box(0,.128,.155,.05,.04,.012,'#d9b24a','gold');
  ell(b,0,.37,.01,.085,.085,.08,'#e2ab8b','paint');ell(b,0,.3,.065,.085,.1,.05,'#f3efe6','paint');ell(b,0,.365,.095,.024,.022,.024,'#d98d74','paint',7);for(const s of[-1,1])b.sphere(s*.035,.395,.08,.011,'#17120f','paint',5);
  b.at(0,.415,0,0,()=>b.cyl(0,-.01,0,.1,.092,.03,o.hat||'#c2322b','paint',12).cone(0,.015,0,.092,.25,o.hat||'#c2322b','paint',12),1,-.12);
  const up=!!o.sign;for(const s of[-1,1]){const h=s>0&&up?[.2,.36,.07]:o.fist&&s<0?[-.2,.44,.05]:[s*.19,.17,.07];b.tube([[s*.1,.27,0],[s*.18,.24,.04],h],.034,o.coat||'#2f5d9c','paint',7);b.sphere(...h,.036,'#e2ab8b','paint',7)}
  if(up){b.cyl(.2,0,.09,.011,.011,.8,'#b08a5a','wood',6).box(.2,.72,.09,o.w||.46,.26,.018,'#f4efe2','wood').text(o.sign,.2,.85,.107,{size:(o.ts||.085)*.8,color:o.tc||'#b3261e',weight:800})}},o.k||1)}
/** a small tree for models */
const mini=(b,x,y,z,k=1,c='#4e8a3e')=>{b.cyl(x,y,z,.008*k,.01*k,.07*k,'#6d4a2d','wood',5);ell(b,x,y+.1*k,z,.045*k,.055*k,.045*k,c,'matte',7)};
export{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,bay,plaque,beast,fox,gnome,mini};
