// Figures and small props for the Alt-Wiedikon scenes. People and animals face +z.
const PI=Math.PI;
const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',s=10)=>{s=Math.max(rx,ry,rz)<.05?5:Math.max(6,Math.round(s*.8));const T=b.kitT;return b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,mat,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z))};
/** a builder with thriftier round shapes, to stay within a small scene's triangle budget */
const make=kit=>{const b=new kit.Builder(),T=b.kitT=kit.THREE,n=(s,f=.72)=>Math.max(5,Math.round(s*f)),{cyl,sphere,lathe,tube}=b;
  b.cyl=(x,y,z,r0,r1,h,c,m,s=16,o)=>cyl.call(b,x,y,z,r0,r1,h,c,m,n(s,Math.max(r0,r1)<.05?.6:.85),o);b.sphere=(x,y,z,r,c,m,s=14)=>sphere.call(b,x,y,z,r,c,m,r<.02?4:n(s));b.lathe=(x,y,z,p,c,m,s=20)=>lathe.call(b,x,y,z,p,c,m,n(s,.8));
  b.torus=(x,y,z,r,t,c,m,s=24)=>b.geo(new T.TorusGeometry(r,t,t<.015?4:6,s),c,m,new T.Matrix4().makeTranslation(x,y,z));
  b.tube=(p,r,c,m,s=6,smooth)=>smooth?b.geo(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),Math.max(6,Math.round(p.length*2)),r,r<.015?4:n(s)),c,m):tube.call(b,p,r,c,m,r<.015?4:n(s));return b};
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

/** a donkey facing +z, head up and braying */
function donkey(b,x,y,z,ry,col='#857d76'){const pale='#d9d1c4',dark='#4a433e';b.at(x,y,z,ry,()=>{
  ell(b,0,.88,0,.23,.26,.5,col,'matte',14);ell(b,0,.8,.02,.19,.2,.42,pale,'matte',12);ell(b,0,.92,-.32,.22,.25,.25,col,'matte',12);ell(b,0,.92,.32,.19,.25,.22,col,'matte',12);
  for(const s of[-1,1])for(const f of[-.34,.34]){b.tube([[s*.12,.8,f],[s*.13,.42,f+(f<0?-.04:.02)],[s*.13,.08,f]],.05,col,'matte',8);ell(b,s*.13,.42,f+(f<0?-.04:.02),.056,.07,.06,col,'matte',7);b.cyl(s*.13,-.1,f+.01,.06,.05,.18,dark,'matte',9)}
  b.tube([[0,.98,.36],[0,1.2,.52],[0,1.42,.62]],.12,col,'matte',10,true);b.tube([[0,1.12,.3],[0,1.34,.46],[0,1.58,.56]],.04,dark,'matte',6,true);
  b.at(0,1.46,.64,0,()=>{ell(b,0,.03,.03,.11,.12,.15,col,'matte',12);ell(b,0,.05,.21,.08,.075,.16,col,'matte',12);ell(b,0,.055,.33,.078,.066,.08,pale,'matte',10);b.at(0,-.05,.06,0,()=>{ell(b,0,-.02,.14,.055,.035,.14,pale,'matte',10);b.box(0,.008,.2,.06,.012,.1,'#b5605c')},1,.42);b.box(0,-.022,.34,.08,.02,.05,'#f4efdf');
   for(const s of[-1,1]){ell(b,s*.035,.075,.4,.014,.012,.012,dark,'matte',6);ell(b,s*.092,.08,.09,.018,.026,.032,pale,'matte',7);b.sphere(s*.103,.08,.095,.014,'#17110e','paint',6);b.at(s*.07,.12,-.05,0,()=>{ell(b,0,.15,0,.042,.17,.026,col,'matte',9);ell(b,0,.15,.016,.026,.13,.016,pale,'matte',8);ell(b,0,.3,0,.022,.03,.02,dark,'matte',6)},1,-.35,-s*.28)}},1,-.5);
  b.tube([[0,1,-.52],[0,.8,-.62],[.03,.55,-.62]],.02,col,'matte',6,true);ell(b,.03,.5,-.62,.035,.09,.035,dark,'matte',7)})}
/** a dachshund facing +z */
function dachshund(b,x,y,z,ry,col='#6f3d22'){const tan='#b9783f';b.at(x,y,z,ry,()=>{ell(b,0,.17,-.02,.085,.085,.3,col,'matte',12);ell(b,0,.19,.22,.09,.1,.11,col,'matte',10);for(const s of[-1,1])for(const f of[-.2,.2]){b.cyl(s*.06,0,f,.024,.026,.14,col,'matte',7);ell(b,s*.06,.018,f+.02,.028,.02,.04,tan,'matte',7)}
  b.tube([[0,.2,.26],[0,.31,.32]],.055,col,'matte',8);ell(b,0,.36,.34,.06,.062,.075,col,'matte',10);ell(b,0,.345,.43,.03,.03,.09,tan,'matte',8);b.sphere(0,.36,.515,.017,'#1a1412','paint',7);for(const s of[-1,1]){ell(b,s*.064,.33,.31,.014,.07,.045,'#4d2816','matte',8);b.sphere(s*.034,.385,.4,.01,'#120d0b','paint',6)}
  b.tube([[0,.2,-.3],[0,.27,-.4],[0,.36,-.44]],.015,col,'matte',6,true);b.at(0,.25,.285,0,()=>b.torus(0,0,0,.06,.012,'#c2322b','matte',12),1,PI/2-.5)})}
/** a fox asleep, curled up, nose on its tail */
function foxCurl(b,x,y,z,ry){const c='#c8662a',w='#f3ead9';b.at(x,y,z,ry,()=>{ell(b,0,.11,0,.26,.12,.18,c,'matte',14);ell(b,-.16,.12,.02,.13,.12,.15,c,'matte',10);b.tube([[-.27,.07,.02],[-.2,.07,.18],[0,.07,.23],[.14,.07,.2]],.06,c,'matte',9,true);ell(b,.17,.07,.18,.08,.05,.05,w,'matte',8);
  b.at(.17,.15,.1,.5,()=>{ell(b,0,.02,0,.085,.07,.08,c,'matte',10);ell(b,0,-.005,.085,.035,.03,.07,w,'matte',8);b.sphere(0,.005,.155,.014,'#1a1412','paint',6);for(const s of[-1,1]){b.at(s*.05,.065,-.01,0,()=>{b.cone(0,0,0,.032,.085,c,'matte',5);b.cone(0,.055,0,.014,.034,'#2a1c16','matte',5)},1,0,-s*.2);ell(b,s*.045,-.012,.04,.03,.03,.04,w,'matte',7);b.box(s*.036,.028,.069,.026,.006,.008,'#2a1c16')}},1,.15)})}
/** a snail creeping towards +x, about 30 cm long so that a cyclist can see it */
function snail(b,x,y,z,shell,num){b.at(x,y,z,0,()=>{const s='#c9b58e';b.tube([[-.16,.02,0],[-.05,.03,0],[.09,.03,0],[.14,.07,0]],.028,s,'matte',8,true);ell(b,.15,.085,0,.03,.03,.026,s,'matte',8);for(const k of[-1,1]){b.tube([[.16,.1,k*.012],[.19,.16,k*.03]],.005,s,'matte',5);b.sphere(.19,.163,k*.03,.009,'#2a211a','paint',6)}
  ell(b,-.03,.12,0,.09,.09,.05,shell,'paint',12);const p=[];for(let i=0;i<=22;i++){const a=i*.55,r=.078*(1-i/24);p.push([-.03+Math.cos(a)*r,.12+Math.sin(a)*r,.046+i*.0006])}b.tube(p,.007,'#4a3020','matte',5);b.cyl(-.03,.2,0,.004,.004,.1,'#777','metal',4);b.text(num,.02,.285,0,{size:.06,color:'#222',bg:'#fff'})})}
/** a bicycle wheel standing in the xy plane, centre at x,y,z */
function wheel(b,x,y,z,r=.33){b.torus(x,y,z,r,.022,'#1d1d1f','matte',28);b.torus(x,y,z,r-.028,.01,'#c5cacc','metal',28);for(let i=0;i<16;i++){const a=i*PI/8;b.tube([[x,y,z+(i%2?.02:-.02)],[x+Math.cos(a)*(r-.03),y+Math.sin(a)*(r-.03),z]],.002,'#c5cacc','metal',4)}b.sphere(x,y,z,.028,'#9aa1a4','metal',8)}
export{PI,ell,make,limb,person,cat,pigeon,glass,table,crate,bay,plaque,donkey,dachshund,foxCurl,snail,wheel};
