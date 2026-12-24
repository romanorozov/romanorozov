// Figures and small props for the Oerlikon scenes. People and animals face +z.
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

/** a dachshund facing +z */
function dachshund(b,x,y,z,ry,col='#6f3d22'){const tan='#b9783f';b.at(x,y,z,ry,()=>{ell(b,0,.17,-.02,.085,.085,.3,col,'matte',12);ell(b,0,.19,.22,.09,.1,.11,col,'matte',10);for(const s of[-1,1])for(const f of[-.2,.2]){b.cyl(s*.06,0,f,.024,.026,.14,col,'matte',7);ell(b,s*.06,.018,f+.02,.028,.02,.04,tan,'matte',7)}
  b.tube([[0,.2,.26],[0,.31,.32]],.055,col,'matte',8);ell(b,0,.36,.34,.06,.062,.075,col,'matte',10);ell(b,0,.345,.43,.03,.03,.09,tan,'matte',8);b.sphere(0,.36,.515,.017,'#1a1412','paint',7);for(const s of[-1,1]){ell(b,s*.064,.33,.31,.014,.07,.045,'#4d2816','matte',8);b.sphere(s*.034,.385,.4,.01,'#120d0b','paint',6)}
  b.tube([[0,.2,-.3],[0,.27,-.4],[0,.36,-.44]],.015,col,'matte',6,true);b.at(0,.25,.285,0,()=>b.torus(0,0,0,.06,.012,'#c2322b','matte',12),1,PI/2-.5)})}
/** a snail creeping towards +x, about 30 cm long so that a cyclist can see it */
function snail(b,x,y,z,shell,num){b.at(x,y,z,0,()=>{const s='#c9b58e';b.tube([[-.16,.02,0],[-.05,.03,0],[.09,.03,0],[.14,.07,0]],.028,s,'matte',8,true);ell(b,.15,.085,0,.03,.03,.026,s,'matte',8);for(const k of[-1,1]){b.tube([[.16,.1,k*.012],[.19,.16,k*.03]],.005,s,'matte',5);b.sphere(.19,.163,k*.03,.009,'#2a211a','paint',6)}
  ell(b,-.03,.12,0,.09,.09,.05,shell,'paint',12);const p=[];for(let i=0;i<=22;i++){const a=i*.55,r=.078*(1-i/24);p.push([-.03+Math.cos(a)*r,.12+Math.sin(a)*r,.046+i*.0006])}b.tube(p,.007,'#4a3020','matte',5);b.cyl(-.03,.2,0,.004,.004,.1,'#777','metal',4);b.text(num,.02,.285,0,{size:.06,color:'#222',bg:'#fff'})})}
/** a bicycle wheel standing in the xy plane, centre at x,y,z */
function wheel(b,x,y,z,r=.33){b.torus(x,y,z,r,.022,'#1d1d1f','matte',28);b.torus(x,y,z,r-.028,.01,'#c5cacc','metal',28);for(let i=0;i<16;i++){const a=i*PI/8;b.tube([[x,y,z+(i%2?.02:-.02)],[x+Math.cos(a)*(r-.03),y+Math.sin(a)*(r-.03),z]],.002,'#c5cacc','metal',4)}b.sphere(x,y,z,.028,'#9aa1a4','metal',8)}
/** a fox facing +z, sitting up */
function fox(b,x,y,z,ry){const c='#c8662a',w='#f3ead9',k='#2a1c16';b.at(x,y,z,ry,()=>{ell(b,0,.2,-.08,.12,.19,.17,c,'matte',12);ell(b,0,.34,.03,.09,.2,.09,c);ell(b,0,.34,.085,.06,.14,.06,w);
  for(const s of[-1,1]){b.cyl(s*.05,0,.12,.022,.03,.28,k,'matte',7);ell(b,s*.05,.02,.145,.03,.02,.045,k,'matte',7)}b.tube([[0,.07,-.2],[.2,.07,-.24],[.36,.1,-.08]],.065,c,'matte',9,true);ell(b,.38,.11,-.02,.06,.06,.09,w);
  ell(b,0,.56,.05,.095,.08,.09,c,'matte',12);ell(b,0,.535,.15,.04,.035,.09,w);ell(b,0,.557,.14,.03,.025,.08,c);b.sphere(0,.55,.24,.017,k,'paint',7);
  for(const s of[-1,1]){b.sphere(s*.045,.58,.125,.012,k,'paint',6);b.at(s*.06,.61,.03,0,()=>{b.cone(0,0,0,.038,.12,c,'matte',5);b.cone(0,.075,0,.016,.048,k,'matte',5)},1,0,-s*.2)}})}
/** a crocodile lying along x, its nose towards +x, about 2 m long */
function crocodile(b,x,y,z,ry){const g='#5f7d3c',d='#46602c',p='#c9c98e';b.at(x,y,z,ry,()=>{ell(b,-.05,.19,0,.5,.15,.23,g,'matte',14);ell(b,-.03,.12,0,.46,.1,.2,p,'matte',12);ell(b,.42,.2,0,.24,.12,.15,g,'matte',12);
  b.tube([[-.42,.17,0],[-.7,.13,.06]],.11,g,'matte',9,true);b.tube([[-.68,.13,.06],[-.95,.09,-.02]],.07,g,'matte',8,true);b.tube([[-.93,.09,-.02],[-1.22,.06,-.16]],.035,g,'matte',7,true);
  for(let i=0;i<13;i++){const t=i/12,X=.35-t*1.4;b.at(X,(t<.55?.32-t*.05:.29-(t-.55)*.38),t>.6?.05-(t-.6)*.25:0,0,()=>b.cone(0,0,0,.035,.08,d,'matte',4))}
  for(const s of[-1,1])for(const X of[-.28,.3]){b.tube([[X,.16,s*.17],[X+.04,.14,s*.31],[X+.07,.03,s*.32]],.05,g,'matte',7);for(const f of[-.04,0,.04])ell(b,X+.13,.018,s*.32+f,.05,.018,.016,d,'matte',5)}
  b.at(.62,.2,0,0,()=>{b.box(.25,-.06,0,.52,.05,.17,p);ell(b,.03,.0,0,.13,.1,.14,g,'matte',10);for(let i=0;i<6;i++)for(const s of[-1,1])b.cone(.12+i*.07,-.01,s*.07,.013,.045,'#fffbe8','paint',4);
   b.at(.02,.05,0,0,()=>{b.box(.25,0,0,.5,.06,.17,g);ell(b,.49,.045,0,.05,.04,.075,g,'matte',8);for(let i=0;i<6;i++)for(const s of[-1,1])b.box(.12+i*.07,-.035,s*.07,.02,.04,.014,'#fffbe8','paint');for(const s of[-1,1]){b.sphere(.02,.1,s*.075,.045,g,'matte',8).sphere(.045,.115,s*.095,.027,'#f0d34a','paint',8).sphere(.06,.12,s*.112,.013,'#111','paint',6)}},1,0,.3)})})}
/** a racing cyclist of 1912, riding towards +x, seen from the side */
function racer(b,x,y,z,rx,jersey,o={}){b.at(x,y,z,0,()=>{const T=(p,r,c,m='paint')=>b.tube(p,r,c,m,6),F=o.frame||'#27323b';wheel(b,-.5,.34,0,.32);wheel(b,.52,.34,0,.32);
  T([[-.5,.34,0],[0,.3,0],[-.17,.84,0],[-.5,.34,0]],.016,F);T([[0,.3,0],[.36,.74,0],[-.15,.78,0]],.017,F);T([[.34,.84,0],[.4,.62,0],[.52,.34,0]],.016,F);T([[.34,.84,0],[.46,.88,0],[.52,.8,0],[.46,.7,0]],.014,'#c9ced0','metal');ell(b,-.18,.87,0,.13,.028,.06,'#5b3520','matte',8);b.torus(0,.3,.05,.09,.01,'#c9ced0','metal',16);
  const s='#dba987';for(const k of[-1,1]){const u=k>0?.13:-.13;limb(b,[[-.14,.95,k*.07],[.16,.72+u*.6,k*.08]],.07,'#23262b');limb(b,[[.16,.72+u*.6,k*.08],[u*.5,.32+u,k*.09]],.045,s);ell(b,u*.5+.05,.29+u,k*.09,.1,.035,.04,'#1c1715','matte',7);limb(b,[[.26,1.2,k*.15],[.34,1,k*.19],[.5,.87,k*.07]],.043,s)}
  b.tube([[-.16,.96,0],[.06,1.17,0],[.27,1.22,0]],.145,jersey,'matte',10,true);ell(b,-.17,.95,0,.14,.13,.15,'#23262b');ell(b,.27,1.22,0,.14,.13,.17,jersey);
  b.text(o.num||'7',.05,1.1,.165,{size:.17,color:'#20242a',bg:'#f6f1e2'});b.tube([[.32,1.25,0],[.4,1.34,0]],.055,s,'matte',7);ell(b,.44,1.42,0,.11,.115,.095,s,'matte',10);ell(b,.42,1.46,0,.12,.1,.105,o.cap||'#6e4427','matte',10);b.sphere(.55,1.41,0,.022,s,'matte',6);for(const k of[-1,1]){b.sphere(.525,1.44,k*.045,.012,'#1a1412','paint',5);b.tube([[.545,1.375,0],[.52,1.37,k*.05],[.5,1.395,k*.085]],.013,'#3a2416','matte',5)}},1,rx)}
/** striped market awning: width, front and back height, depth */
function awning(b,w,yf,yb,zf,zb,c1,c2){const n=Math.round(w/.27),s=w/n;for(let i=0;i<n;i++){const x=-w/2+i*s,c=i%2?c1:c2;b.face([[x,yf,zf],[x+s,yf,zf],[x+s,yb,zb],[x,yb,zb]],c).face([[x+s,yf-.02,zf],[x,yf-.02,zf],[x,yb-.02,zb],[x+s,yb-.02,zb]],c).box(x+s/2,yf-.17,zf+.01,s,.18,.015,c)}}
export{PI,ell,make,limb,person,cat,pigeon,sausage,glass,table,crate,bay,plaque,dachshund,snail,wheel,fox,crocodile,racer,awning};
