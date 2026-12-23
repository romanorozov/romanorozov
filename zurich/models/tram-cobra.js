// VBZ Be 5/6 "Cobra": one-directional low-floor tram, five bodies on three bogies, seven doors, all on the right.
// Known data: 35.93 m long, 2.40 m wide, 3.46 m high, floor 0.35 m, doors 1.30 m, wheelbase 3.25 m, wheels 0.56 m.
// Section order: a (cab) b c b d (panorama rear). Origin of each section = its middle on the rail top; front towards -z.
// Variant = line; use the same variant for every section of one tram.
const LINES=[['4','Bahnhof Tiefenbrunnen',3014],['11','Rehalp',3027],['13','Albisgütli',3041],['9','Heuried',3005],['7','Wollishofen',3062],['6','Zoo',3038],['3','Klusplatz',3056],['14','Seebach',3083]];
const LEN={a:10.3,b:4.7,c:6,d:10.3};
const BLUE='#0b4fa3',WHITE='#f1f3f2',BLACK='#10151a',DARK='#23282c',GREY='#9aa1a5',TINT='#1b2a33',STEEL='#c3c8ca';
// half cross-section [half width, height] and how far the rounded end reaches out at that height
const K=[[1.1,.14,1.62],[1.17,.35,1.75],[1.2,.8,1.85],[1.2,1.2,1.79],[1.185,1.8,1.58],[1.15,2.4,1.32],[1.09,2.8,1.1],[.98,3.06,.86],[.78,3.22,.58],[.4,3.3,.27],[0,3.32,0]];
const P=v=>{const n=K.length-1;v=Math.min(n-1e-6,Math.max(0,v));const i=Math.floor(v),f=v-i,g=j=>K[Math.min(n,Math.max(0,j))];return[0,1,2].map(k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))})};
const V=y=>{let a=0,b=K.length-1;for(let i=0;i<30;i++){const m=(a+b)/2;P(m)[1]<y?a=m:b=m}return a};
const TOP=K.length-1;

function builder(kit){
 const{THREE}=kit,B=new kit.Builder(),decals={pos:[],nor:[],uv:[]};
 // rods without end caps: half the triangles
 B.tube=(pts,r,col,mat,seg=5)=>{const n=mat==='inside'?Math.min(seg,4):Math.min(seg,5),up=new THREE.Vector3(0,1,0);for(let i=1;i<pts.length;i++){const a=new THREE.Vector3(...pts[i-1]),b=new THREE.Vector3(...pts[i]),d=b.clone().sub(a),l=d.length();if(l<1e-4)continue;B.geo(new THREE.CylinderGeometry(r,r,l,n,1,true),col,mat,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),new THREE.Vector3(1,1,1)))}return B};
 /** grid over a surface f(u,v)->[x,y,z]; always faces away from the tram's axis (or towards it with o.in) */
 const patch=(f,u0,u1,nu,v0,v1,nv,col,mat,o={})=>{const pos=[],nor=[],uv=[],e=1e-3,S=(u,v)=>new THREE.Vector3(...f(u,v));let flip=null;
  const node=(i,j)=>{const u=u0+(u1-u0)*i/nu,v=v0+(v1-v0)*j/nv,p=S(u,v),mu=u+(u<(u0+u1)/2?e:-e),mv=v+(v<(v0+v1)/2?e:-e);const du=S(mu,v).sub(p).multiplyScalar(Math.sign(mu-u)*Math.sign(u1-u0)),dv=S(u,mv).sub(p).multiplyScalar(Math.sign(mv-v)*Math.sign(v1-v0));return{p,n:du.cross(dv),q:[i/nu,j/nv]}};
  const G=[];for(let i=0;i<=nu;i++){G.push([]);for(let j=0;j<=nv;j++)G[i].push(node(i,j))}
  const c=G[nu>>1][nv>>1],m=c.n.lengthSq()>1e-20?c:G[nu>>1][0];flip=m.n.dot(new THREE.Vector3(m.p.x,m.p.y-1.7,o.cz===undefined?0:m.p.z-o.cz))<0;if(o.in)flip=!flip;
  const put=k=>{pos.push(k.p.x,k.p.y,k.p.z);const n=k.n.clone();n.lengthSq()<1e-20?n.set(0,1,0):n.normalize().multiplyScalar(flip?-1:1);nor.push(n.x,n.y,n.z);uv.push(...k.q)};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=G[i][j],b=G[i+1][j],d=G[i+1][j+1],h=G[i][j+1];for(const k of flip?[a,d,b,a,h,d]:[a,b,d,a,d,h])put(k)}
  if(o.uv){const[x,y,w,h]=o.uv;decals.pos.push(...pos);decals.nor.push(...nor);for(let i=0;i<uv.length;i+=2){const s=o.mirror?1-uv[i]:uv[i];decals.uv.push((x+s*w)/1024,1-(y+(1-uv[i+1])*h)/1024)}return}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));B.geo(g,col,mat)};
 const side=(s,out=0)=>(z,v)=>{const p=P(v);return[s*(p[0]+(p[0]>0?out:0)),p[1],z]};
 return{B,decals,patch,side}}

/** straight flank from z0 to z1 on side s; openings: [from,to,'win'|'door'] */
function flank(T,s,z0,z1,open,bogie){const{B,patch,side}=T,F=side(s),I=side(s,-.07),belt=V(1.08),head=V(2.52),roof=V(2.62);
 const L=[...open].sort((a,b)=>a[0]-b[0]);let z=z0;const seg=[];for(const o of L){if(o[0]>z+1e-3)seg.push([z,o[0],'post']);seg.push(o);z=o[1]}if(z<z1-1e-3)seg.push([z,z1,'post']);
 patch(F,z0,z1,1,roof,TOP,8,WHITE,'paint');patch(F,z0,z1,1,head,roof,1,BLACK,'paint');patch(I,z0,z1,1,head,TOP,6,'#e8e8e2','inside',{in:1});
 for(const[a,b,k]of seg){
  if(k==='door'){const m=(a+b)/2,D=side(s,-.035),lo=V(.37);patch(side(s,-.05),a,b,1,0,lo,1,DARK,'matte');
   for(const[p,q]of[[a+.015,m-.008],[m+.008,b-.015]]){patch(D,p,q,1,lo,V(.6),1,BLUE,'paint');patch(D,p,q,1,V(2.36),head,1,BLUE,'paint');for(const[g,h]of[[p,p+.055],[q-.055,q]])patch(D,g,h,1,V(.6),V(2.36),3,BLUE,'paint');patch(D,p+.055,q-.055,1,V(.6),V(2.36),3,TINT,'pane');patch(I,p,q,1,lo,V(.6),1,GREY,'inside',{in:1})}
   B.box(s*1.13,.31,m,.16,.035,b-a-.05,STEEL,'metal');B.box(s*1.165,1.12,m+.05,.02,.1,.06,'#d9a916','paint').box(s*1.177,1.15,m+.05,.012,.035,.035,'#43d676','light');
   for(const e of[a,b])B.tube([[s*1.0,.36,e],[s*1.0,2.5,e]],.018,'#e3b52a','inside',6);B.box(s*1.02,2.36,m,.06,.05,b-a,'#fff3d8','light');continue}
  patch(F,a,b,1,bogie&&a<bogie[1]&&b>bogie[0]?V(.3):0,V(.36),1,DARK,'paint');patch(F,a,b,1,V(.36),belt,4,BLUE,'paint');patch(I,a,b,1,V(.36),belt,2,'#c9ccc8','inside',{in:1});
  if(k==='win'){patch(F,a,b,1,belt,head,4,TINT,'pane');patch(side(s,-.012),a,b,1,V(2.12),V(2.135),1,BLACK,'paint')}
  else{patch(F,a,b,1,belt,head,4,BLACK,'paint');patch(I,a,b,1,belt,head,2,'#d8d9d4','inside',{in:1})}}
 // dark frame closing the wall at both open ends
 for(const z of[z0,z1])for(const inn of[0,1])patch((u,v)=>{const p=P(v);return[s*Math.max(0,p[0]-u*.1),p[1],z]},0,1,1,0,TOP,6,'#15191c','matte',{in:inn});
 // thin panel joints and the lower edge
 for(const q of seg)if(q[2]!=='door'&&q[1]-q[0]>1.1)patch(side(s,.003),q[1]-.012,q[1],1,V(.36),belt,3,'#07336c','matte')}

/** rounded end. dir -1: front, +1: rear. zb = where the flanks begin */
function nose(T,dir,zb){const{B,patch}=T,front=dir<0,H=Math.PI/2,E=.78,pw=(a,e)=>Math.sign(a)*Math.abs(a)**e;
 const N=(out=0)=>(t,v)=>{const p=P(v),w=Math.max(0,p[0]+(p[0]>0?out:0)),d=p[2]+(p[2]>.01?out:0);return[w*pw(Math.sin(t),E),p[1],zb+dir*d*Math.max(0,Math.cos(t))**E]},F=N(),I=N(-.07),cz={cz:zb};
 const lo=front?.98:1.08,gl=V(lo),dt=V(2.56),disp=V(2.83),A=front?1.02:.86,A2=A+.09;
 patch(F,-H,H,20,0,V(.36),2,DARK,'paint',cz);patch(F,-H,H,22,V(.36),gl,5,BLUE,'paint',cz);patch(I,-H,H,12,V(.36),gl,1,front?'#3c4146':'#c9ccc8','inside',{in:1,cz:zb});
 patch(F,-A,A,14,gl,dt,7,TINT,'pane',cz);for(const s of[-1,1]){patch(F,s*A,s*A2,2,gl,dt,5,BLACK,'paint',cz);patch(I,s*A,s*A2,2,gl,dt,2,'#444','inside',{in:1,cz:zb});patch(F,s*A2,s*(H-.05),4,gl,dt,5,TINT,'pane',cz);patch(F,s*(H-.05),s*H,1,gl,dt,5,BLACK,'paint',cz)}
 patch(F,-H,H,20,dt,disp,2,BLACK,'paint',cz);patch(F,-H,H,20,disp,TOP,7,WHITE,'paint',cz);patch(I,-H,H,12,dt,TOP,4,'#e8e8e2','inside',{in:1,cz:zb});
 patch(N(.004),-H,H,20,gl-.05,gl,1,WHITE,'paint',cz);
 const on=(t,y,out,fn)=>{const p=N(out)(t,V(y));B.at(p[0],p[1],p[2],Math.atan2(Math.sin(t)*1.2,dir*Math.cos(t)),fn)};
 const deco=(t0,t1,y0,y1,uv)=>patch(N(.009),t0,t1,10,V(y0),V(y1),3,0,0,{uv,cz:zb,mirror:front});
 for(const s of[-1,1]){
  patch(N(.006),s*.56,s*1.06,6,V(.6),V(.82),2,'#0c0f12','glass',cz);
  if(front){on(s*.66,.71,.006,()=>B.geo(lens(.075),'#fff6e2','light'));on(s*.82,.71,.006,()=>B.geo(lens(.06),'#fff1d0','light'));on(s*.97,.71,.006,()=>B.geo(lens(.045),'#a85a10','glow'))}
  else{on(s*.66,.71,.006,()=>B.geo(lens(.07),'#e01212','light'));on(s*.82,.71,.006,()=>B.geo(lens(.055),'#7e0c0c','paint'));on(s*.97,.71,.006,()=>B.geo(lens(.045),'#a85a10','glow'))}}
 // coupling flap, joint line, buffer strip
 patch(N(.004),-.3,.3,6,V(.38),V(.39),1,'#07336c','matte',cz);for(const s of[-1,1])patch(N(.004),s*.3,s*.31,1,V(.16),V(.62),2,'#07336c','matte',cz);
 patch(N(.004),-.3,.3,6,V(.62),V(.63),1,'#07336c','matte',cz);patch(N(.03),-1.1,1.1,16,V(.26),V(.34),1,'#15181a','matte',cz);
 // floor following the plan
 const pl=[];for(let i=0;i<=12;i++){const p=N(-.08)(-H+Math.PI*i/12,V(.36));pl.push([p[0],p[2]])}if(!front)pl.reverse();B.prism(pl.reverse(),.3,.06,'#5a6166','inside').prism(pl,.2,.09,'#1a1d1f');
 if(front){deco(-.54,.54,2.61,2.8,[0,0,1024,150]);
  patch(N(.009),-.2,.2,4,V(.66),V(.92),2,0,0,{uv:[0,320,256,150],cz:zb,mirror:true});
  // wipers, mirror
  for(const s of[-1,1]){const pts=[];for(let i=0;i<=5;i++)pts.push(N(.025)(s*(.12+.5*i/5)-.1,V(1.04+.62*i/5)));B.tube(pts,.012,'#0b0d0e','matte',5)}
  const m=N()(1.25,V(2.5));B.tube([m,[m[0]+.16,2.52,m[2]-.12],[m[0]+.2,2.4,m[2]-.14]],.018,WHITE,'paint',6).box(m[0]+.2,2.04,m[2]-.15,.15,.34,.07,BLACK,'paint').box(m[0]+.2,2.06,m[2]-.11,.125,.3,.012,'#aebcc4','metal');
  // desk, seat, driver, partition
  B.box(0,.36,zb-1.12,1.5,.62,.4,'#33383c','inside').box(0,.98,zb-1.05,1.7,.05,.6,'#262a2d','inside').box(.35,1.03,zb-1.12,.3,.2,.05,'#1a2024','inside').box(.35,1.05,zb-1.09,.25,.15,.01,'#5ba6d8','light');
  B.at(0,1.12,zb-.78,0,()=>B.geo(new B_.TorusGeometry(.17,.016,3,12),'#16181a','inside'),1,-1.05);
  B.box(0,.36,zb-.3,.12,.42,.12,'#222','inside').box(0,.78,zb-.3,.46,.1,.46,'#27406b','inside').box(0,.88,zb-.08,.44,.7,.09,'#27406b','inside');
  person(B,0,.86,zb-.28,'#1d3560','#c99676','#3a2a20',true);
  B.box(-.72,.36,zb+.06,.8,1.0,.04,'#c2a071','inside').box(-.2,.36,zb+.06,.05,2.3,.05,GREY,'inside').box(-.72,1.36,zb+.06,.84,1.1,.02,TINT,'pane')}
 else{deco(-.17,.17,2.6,2.81,[0,160,160,150]);patch(N(.009),-.2,.2,4,V(.68),V(.9),2,0,0,{uv:[0,320,256,150],cz:zb});
  // raised seats in the panorama end
  B.box(0,.36,zb+.35,2.1,.2,.9,'#6d7478','inside');for(const x of[-.75,-.27,.27,.75])seat(B,x,.56,zb+.55,1);person(B,-.27,1.0,zb+.5,'#8c3b32','#b98262','#201a18',false,Math.PI)}}
let B_;
const lens=r=>new B_.SphereGeometry(r,12,2,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.35);
function seat(B,x,y,z,d=-1){B.box(x,y,z,.3,.34,.26,'#4a5054','inside').box(x,y+.34,z,.42,.11,.42,'#2b57a0','inside');B.at(x,y+.4,z-d*.2,0,()=>B.box(0,0,0,.42,.5,.035,'#b98a55','inside').box(0,.06,d*.03,.36,.38,.03,'#2b57a0','inside'),1,d*.12)}
function person(B,x,y,z,coat,skin,hair,drive,ry=0){B.at(x,y,z,ry,()=>{B.geo(new B_.CylinderGeometry(.13,.19,.54,7,1,true).scale(1,1,.72).translate(0,.27,0),coat,'inside').geo(new B_.SphereGeometry(.105,8,6).scale(.88,1.15,1).translate(0,.7,0),skin,'inside').geo(new B_.SphereGeometry(.112,8,3,0,7,0,1.55).scale(.95,1.1,1).rotateX(.55).translate(0,.72,.014),hair,'inside');
 for(const s of[-1,1]){B.tube([[s*.18,.46,0],[s*.23,.24,-.1],[s*.13,drive?.3:.12,-.42]],.045,coat,'inside',5);B.tube([[s*.09,.05,0],[s*.1,.04,-.42],[s*.1,-.4,-.45]],.065,'#2a2e38','inside',5)}})}

/** folded bellows on the open end of a body: from z to z+d*len */
function bellows(T,z,d,len){const n=5,{patch,B}=T,st=len/n/2;for(let i=0;i<n*2;i++){const a=z+d*st*i,b=a+d*st,ia=i%2?-.02:-.09,ib=i%2?-.09:-.02;for(const s of[-1,1]){const f=(q,v)=>{const p=P(v),k=(q-a)/(b-a);return[s*Math.max(0,p[0]+(p[0]>.1?ia+(ib-ia)*k:0)),p[1]-.05,q]};patch(f,a,b,1,V(.3),TOP,9,i%2?'#2c3134':'#383e42','matte');}}
 for(const s of[-1,1])patch((q,v)=>{const p=P(v);return[s*Math.max(0,p[0]-.1),p[1]-.1,q]},z,z+d*len,1,V(.3),TOP,5,'#6f7679','inside',{in:1});B.box(0,.31,z+d*len/2,1.9,.05,len,'#4c5256','inside')}
/** two wheel pairs with frame, magnetic brake and side covers */
function bogie(B,z){for(const e of[-1.625,1.625])for(const s of[-1,1]){B.at(s*.53,.28,z+e,0,()=>{B.geo(new B_.CylinderGeometry(.28,.28,.09,14).rotateZ(Math.PI/2),'#6d6a66','metal').geo(new B_.CylinderGeometry(.13,.13,.14,7).rotateZ(Math.PI/2),'#2a2d2f')});B.box(s*.85,.17,z+e,.3,.2,.5,'#1f2224')}
 for(const s of[-1,1])B.box(s*.72,.2,z,.14,.14,3.2,'#26292b').box(s*.5,.05,z,.07,.09,1.1,'#5a5550','metal')}
function roof(T,z0,z1,units){const{B}=T,l=z1-z0,m=(z0+z1)/2;for(const s of[-1,1]){B.at(s*.8,3.19,m,0,()=>B.box(0,0,0,.035,.27,l,WHITE,'paint'),1,0,s*.16);}
 for(const e of[z0+.04,z1-.04])B.box(0,3.2,e,1.58,.25,.03,WHITE,'paint');
 B.box(0,3.3,m,1.3,.03,l,'#8b9296','matte');for(const[z,w,d,h,k]of units){B.box(0,3.32,z,w,h,d,k==='ac'?'#d5d9da':'#aeb4b7','paint');if(k==='ac')for(const e of[-.25,.25])B.cyl(0,3.32+h,z+e*d*1,.2,.2,.025,'#2d3234','matte',10);else for(let i=0;i<4;i++)B.box(0,3.32+h,z-d*.3+i*d*.2,w*.8,.02,.04,'#767d81')}}
function pantograph(B,z){const y=3.5;for(const s of[-1,1])for(const e of[-.5,.5])B.cyl(s*.42,3.33,z+e,.05,.04,.17,'#8c4a35','paint',8);B.box(0,y,z-.5,.95,.05,.06,DARK,'metal').box(0,y,z+.5,.95,.05,.06,DARK,'metal');for(const s of[-1,1])B.box(s*.42,y,z,.05,.05,1.05,DARK,'metal').tube([[s*.34,y+.05,z+.45],[s*.12,4.5,z-.72]],.03,'#a33227','paint',6).tube([[s*.12,4.5,z-.72],[s*.3,5.42,z+.12]],.02,'#a33227','paint',6);
 B.tube([[0,y+.05,z+.2],[0,4.42,z-.68]],.016,DARK,'metal',5).box(0,4.47,z-.72,.36,.05,.05,'#a33227','paint');for(const e of[0,.26])B.tube([[-.82,5.33,z+e],[-.6,5.48,z+e],[.6,5.48,z+e],[.82,5.33,z+e]],.022,'#3a3d3f','metal',5);for(const s of[-1,1])B.box(s*.3,5.42,z+.13,.03,.03,.3,DARK,'metal')}

const sheets=new Map();
/** lettering of one line: displays (lit), car number with the Zurich arms, VBZ mark */
function sheet(kit,k){if(sheets.has(k))return sheets.get(k);const{THREE}=kit,[no,to,car]=LINES[k],c=document.createElement('canvas'),e=document.createElement('canvas');c.width=c.height=e.width=e.height=1024;const g=c.getContext('2d'),h=e.getContext('2d');h.fillRect(0,0,1024,1024);
 const F='"Helvetica Neue",Arial,sans-serif';for(const q of[g,h]){const bg=q===g?'#0a0c0e':'#000';q.textBaseline='middle';q.fillStyle=bg;q.fillRect(0,0,1024,310);q.fillStyle='#ffc65a';q.font=`700 138px ${F}`;q.textAlign='left';q.fillText(no,24,82);const nw=q.measureText(no).width+64;q.font=`600 104px ${F}`;q.fillText(to,nw,82,1000-nw);q.textAlign='center';q.font=`700 ${no.length>1?120:142}px ${F}`;q.fillText(no,80,240);
  q.textAlign='left';q.font=`700 118px ${F}`;q.fillText(no,190,240);const w=q.measureText(no).width+218;q.font=`600 84px ${F}`;q.fillText(to,w,240,1006-w)}
 const arms=(x,y,s)=>{g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x+s,y+s*.62);g.quadraticCurveTo(x+s*.95,y+s*1.02,x+s/2,y+s*1.2);g.quadraticCurveTo(x+s*.05,y+s*1.02,x,y+s*.62);g.closePath();g.fillStyle='#fff';g.fill();g.clip();g.fillStyle='#1273c4';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*1.2);g.lineTo(x,y+s*1.2);g.fill();g.restore();g.strokeStyle='#fff';g.lineWidth=5;g.stroke()};
 arms(100,326,54);g.fillStyle='#fff';g.textAlign='center';g.font=`700 64px ${F}`;g.fillText(car,128,434);
 arms(290,330,96);g.textAlign='left';g.font=`700 104px ${F}`;g.fillText('VBZ',412,396);g.font=`700 72px ${F}`;g.fillText(car,690,396);
 g.fillStyle='#0b4fa3';g.textAlign='center';g.font=`700 96px ${F}`;g.fillText('Mit em Tram an See.',512,560,1000);
 const mk=q=>{const t=new THREE.CanvasTexture(q);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
 const m=new THREE.MeshStandardMaterial({map:mk(c),alphaTest:.4,roughness:.45,emissive:'#ffffff',emissiveMap:mk(e),emissiveIntensity:1.1,polygonOffset:true,polygonOffsetFactor:-2});sheets.set(k,m);return m}
let inside;

function make(kit,name,variant=0){const w=name.slice(-1),T=builder(kit),{B,patch,side}=T;B_=kit.THREE;const R=kit.rng('cobra'+w),L=LEN[w];
 const D=(s,z0,z1,y0,y1,uv,out=.009)=>patch(side(s,out),z0,z1,1,V(y0),V(y1),2,0,0,{uv,mirror:s>0});
 const seats=(s,list)=>{for(const z of list){seat(B,s*.9,.36,z);if(s<0)seat(B,s*.46,.36,z);if(R()<.42)person(B,s*.9,.8,z,['#7a2f36','#2f4d42','#c7b38a','#39404f','#6d6a75'][R()*5|0],['#d6a583','#8a5a3e','#c28e6c'][R()*3|0],['#2a201b','#6b4a2c','#b9b2a6'][R()*3|0])}};
 const pole=(...q)=>{for(const[x,z]of q)B.tube([[x,.36,z],[x,2.62,z]],.018,'#e3b52a','inside',6)};
 const common=(z0,z1)=>{const l=z1-z0,m=(z0+z1)/2;B.box(0,.3,m,2.24,.06,l,'#5a6166','inside').box(0,.2,m,2.1,.09,l,'#1a1d1f').box(0,2.66,m,1.7,.04,l,'#eeeeea','inside');for(const s of[-1,1])B.box(s*.5,2.63,m,.12,.03,l-.3,'#fff3d8','light').tube([[s*.72,2.12,z0+.1],[s*.72,2.12,z1-.1]],.014,'#e3b52a','inside',5)};
 if(w==='a'||w==='d'){const q=w==='a'?1:-1,m=l=>l.map(o=>q>0?o:[-o[1],-o[0],o[2]]),end=[-3.3,4.86],z=q>0?end:[-4.86,3.3];
  flank(T,1,...z,m([[-3.2,-1.9,'door'],[-1.8,-.42,'win'],[-.34,1.16,'win'],[1.24,2.62,'win'],[2.7,4,'door'],[4.08,4.8,'win']]),q>0?[-1.4,2.55]:[-2.55,1.4]);
  flank(T,-1,...z,m([[-3.22,-1.86,'win'],[-1.78,-.32,'win'],[-.24,1.22,'win'],[1.3,2.76,'win'],[2.84,4.8,'win']]),q>0?[-1.4,2.55]:[-2.55,1.4]);
  nose(T,-q,-3.3*q);common(...z);bellows(T,4.86*q,q,.37);bogie(B,.575*q);
  seats(-1,(q>0?[-2.3,-1.4,-.6,.2,1,1.8,2.6,3.4,4.2]:[2.3,1.5,.7,-.1,-.9,-1.7,-2.5,-3.3,-4.1]));seats(1,q>0?[-1.4,-.6,.2,1,1.8]:[1.4,.6,-.2,-1,-1.8]);pole([.1,-2.5*q],[.1,3.35*q],[.35,-1.75*q],[.35,2.55*q]);
  roof(T,...(q>0?[-2.9,4.8]:[-4.8,2.9]),q>0?[[-1.9,1.2,1.5,.16,'ac'],[.2,1.1,1.6,.13],[2.3,1.2,1.7,.16,'ac'],[4,1,.9,.11]]:[[1.9,1.2,1.5,.16,'ac'],[-.2,1.1,1.6,.13],[-2.3,1.2,1.7,.16,'ac'],[-4,1,.9,.11]]);
  const sd=q>0?[-1.72,-.5]:[.5,1.72];D(1,...sd,2.2,2.41,[170,160,854,150]);D(-1,q>0?-2.9:2.5,q>0?-2.68:2.72,2.18,2.4,[0,160,160,150]);
  for(const s of[-1,1])D(s,q>0?-.3:-1.2,q>0?1.2:.3,.72,.95,[270,320,700,140]);if(q>0)B.box(.0,3.36,-2.6,.05,.3,.05,DARK)}
 else if(w==='b'){flank(T,1,-1.98,1.98,[[-1.92,-.73,'win'],[-.65,.65,'door'],[.73,1.92,'win']]);flank(T,-1,-1.98,1.98,[[-1.92,-.04,'win'],[.04,1.92,'win']]);common(-1.98,1.98);bellows(T,-1.98,-1,.45);bellows(T,1.98,1,.45);seats(-1,[-1.4,-.6,1.4]);seats(1,[-1.35,1.35]);pole([.1,0],[.3,-.75],[.3,.75]);roof(T,-1.9,1.9,[[-.95,1.1,1.4,.13],[.85,1.2,1.6,.16,'ac']]);}
 else{const o=[-2.75,2.75],bg=[-2,2];flank(T,1,-2.67,2.67,[[-2.6,-.73,'win'],[-.65,.65,'door'],[.73,2.6,'win']],bg);flank(T,-1,-2.67,2.67,[[-2.6,-.9,'win'],[-.82,.82,'win'],[.9,2.6,'win']],bg);common(-2.67,2.67);bellows(T,-2.67,-1,.41);bellows(T,2.67,1,.41);bogie(B,0);seats(-1,[-2,-1.2,-.4,.4,1.2,2]);seats(1,[-2.1,-1.3,1.3,2.1]);pole([.1,0],[.3,-.75],[.3,.75]);
  roof(T,-2.6,2.6,[[-2,1.1,.8,.13]]);pantograph(B,.7);D(1,.82,2.04,2.2,2.41,[170,160,854,150]);for(const s of[-1,1])D(s,s>0?-2.4:-.75,s>0?-.9:.75,.72,.95,[270,320,700,140])}
 // advertising on the roof edge
 if(w!=='b')for(const s of[-1,1])patch((z,v)=>[s*(.826-(v*.27)*.16),3.2+v*.25,z],w==='c'?-1.6:-1.4,w==='c'?1.6:1.8,1,0,1,1,0,0,{uv:[0,490,1024,140],mirror:s>0});
 inside??=kit.patch(new B_.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.1+uNight*.75);'});
 const g=B.geometries(),order=['paint','inside',...Object.keys(g).filter(k=>!['paint','inside','pane'].includes(k)),'pane'];
 const parts=order.filter(k=>g[k]).map(k=>({geometry:g[k],material:k==='inside'?inside:kit.MAT[k]||kit.MAT.matte,mat:k}));
 if(T.decals.pos.length){const d=new B_.BufferGeometry(),A=(n,a,s)=>d.setAttribute(n,new B_.Float32BufferAttribute(a,s));A('position',T.decals.pos,3);A('normal',T.decals.nor,3);A('uv',T.decals.uv,2);parts.push({geometry:d,material:sheet(kit,((variant%LINES.length)+LINES.length)%LINES.length),mat:'sign'})}
 return{parts}}
const S=k=>({model:'tram_cobra_'+k,length:LEN[k]}),n=LINES.length;
export default{id:'tram-cobra',provides:['tram_cobra_a','tram_cobra_b','tram_cobra_c','tram_cobra_d'],variants:{tram_cobra_a:n,tram_cobra_b:1,tram_cobra_c:n,tram_cobra_d:n},lines:LINES.map(l=>l.slice(0,2)),
 sets:{tram_cobra:{sections:[S('a'),S('b'),S('c'),S('b'),S('d')],speed:9}},make};
