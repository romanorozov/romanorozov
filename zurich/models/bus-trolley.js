// VBZ buses: articulated battery trolleybus (Hess lighTram 19: 18.74 x 2.55 x 3.5 m, 4 doors, 3 axles), its double-articulated
// sister (24.7 m, 5 doors, 4 axles) and a 12 m battery bus with 3 doors. Doors on the right (+x), front towards -z.
// Section order: a (cab) [c] b (rear, carries the poles). Origin of each section = its middle on the road. Variant = line.
const LINES=[['31','Kienastenwies','205'],['32','Holzerhurd','207'],['33','Triemli','202'],['46','Rütihof','204'],['72','Morgental','208'],['66','Neubühl',''],['67','Dunkelhölzli','']];
const TROLLEY=5,LEN={a:10.3,b:8.44,c:6,s:12};
const BLUE='#0b4fa3',DEEP='#07336c',WHITE='#f1f3f2',BLACK='#0f1418',DARK='#202529',GREY='#9aa1a5',TINT='#1b2a33',STEEL='#c3c8ca',YEL='#e3b52a';
const WR=.48,AR=.57; // wheel and wheel-arch radius
// half cross-section [half width, height] and how far the front reaches out at that height
const K=[[1.2,.2,.75],[1.255,.36,.82],[1.275,.7,.85],[1.275,1.2,.83],[1.265,1.9,.75],[1.24,2.5,.64],[1.19,2.82,.54],[1.07,2.98,.42],[.8,3.05,.26],[.4,3.075,.12],[0,3.08,0]],TOP=K.length-1;
const P=v=>{const n=TOP;v=Math.min(n-1e-6,Math.max(0,v));const i=Math.floor(v),f=v-i,g=j=>K[Math.min(n,Math.max(0,j))];return[0,1,2].map(k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return Math.max(0,b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a))))})};
const V=y=>{let a=0,b=TOP;for(let i=0;i<26;i++){const m=(a+b)/2;P(m)[1]<y?a=m:b=m}return a};
const BELT=1.1,HEAD=2.5,ROOF=2.62;
let G3;

function tools(kit){
 const{THREE}=kit,B=new kit.Builder(),decals={pos:[],nor:[],uv:[]};
 // rods without end caps
 const rod=(pts,r,col,mat,seg=4)=>{const up=new THREE.Vector3(0,1,0);for(let i=1;i<pts.length;i++){const a=new THREE.Vector3(...pts[i-1]),b=new THREE.Vector3(...pts[i]),d=b.clone().sub(a),l=d.length();if(l<1e-4)continue;B.geo(new THREE.CylinderGeometry(r,r,l,seg,1,true),col,mat,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),new THREE.Vector3(1,1,1)))}};
 /** grid over f(u,v)->[x,y,z], facing away from the bus's axis (towards it with o.in) */
 const patch=(f,u0,u1,nu,v0,v1,nv,col,mat,o={})=>{const pos=[],nor=[],uv=[],e=1e-3,S=(u,v)=>new THREE.Vector3(...f(u,v));
  const node=(i,j)=>{const u=u0+(u1-u0)*i/nu,v=v0+(v1-v0)*j/nv,p=S(u,v),mu=u+(u<(u0+u1)/2?e:-e),mv=v+(v<(v0+v1)/2?e:-e);return{p,n:S(mu,v).sub(p).multiplyScalar(Math.sign(mu-u)*Math.sign(u1-u0)).cross(S(u,mv).sub(p).multiplyScalar(Math.sign(mv-v)*Math.sign(v1-v0))),q:[i/nu,j/nv]}};
  const G=[];for(let i=0;i<=nu;i++){G.push([]);for(let j=0;j<=nv;j++)G[i].push(node(i,j))}
  const c=G[nu>>1][nv>>1],m=c.n.lengthSq()>1e-20?c:G[nu>>1][0];let flip=m.n.dot(new THREE.Vector3(m.p.x,m.p.y-1.7,o.cz===undefined?0:m.p.z-o.cz))<0;if(o.in)flip=!flip;
  const put=k=>{pos.push(k.p.x,k.p.y,k.p.z);const n=k.n.clone();n.lengthSq()<1e-20?n.set(0,1,0):n.normalize().multiplyScalar(flip?-1:1);nor.push(n.x,n.y,n.z);uv.push(...k.q)};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=G[i][j],b=G[i+1][j],d=G[i+1][j+1],h=G[i][j+1];for(const k of flip?[a,d,b,a,h,d]:[a,b,d,a,d,h])put(k)}
  if(o.uv){const[x,y,w,h]=o.uv;decals.pos.push(...pos);decals.nor.push(...nor);for(let i=0;i<uv.length;i+=2)decals.uv.push((x+(o.mirror?1-uv[i]:uv[i])*w)/1024,1-(y+(1-uv[i+1])*h)/1024);return}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));B.geo(g,col,mat)};
 const side=(s,out=0)=>(z,v)=>{const p=P(v);return[s*Math.max(0,p[0]+(p[0]>.1?out:0)),p[1],z]};
 return{B,decals,rod,patch,side}}

/** straight flank from z0 to z1 on side s. open: [from,to,'win'|'door'], axles: z of the wheels */
function flank(T,s,z0,z1,open,axles){const{B,patch,side,rod}=T,F=side(s),I=side(s,-.07),belt=V(BELT),head=V(HEAD),roof=V(ROOF);
 const L=[...open].sort((a,b)=>a[0]-b[0]),seg=[];let z=z0;for(const o of L){if(o[0]>z+1e-3)seg.push([z,o[0],'post']);seg.push(o);z=o[1]}if(z<z1-1e-3)seg.push([z,z1,'post']);
 patch(F,z0,z1,1,roof,TOP,7,WHITE,'paint');patch(F,z0,z1,1,head,roof,1,BLACK,'paint');patch(I,z0,z1,1,head,TOP,4,'#e8e8e2','inside',{in:1});
 for(const[a,b,k]of seg){
  if(k==='door'){const m=(a+b)/2,D=side(s,-.03),lo=V(.37);patch(side(s,-.05),a,b,1,0,lo,1,DARK,'matte');
   for(const[p,q]of[[a+.015,m-.008],[m+.008,b-.015]]){patch(D,p,q,1,lo,V(.5),1,BLACK,'paint');patch(D,p,q,1,V(2.38),head,1,BLACK,'paint');for(const[g,h]of[[p,p+.05],[q-.05,q]])patch(D,g,h,1,V(.5),V(2.38),3,BLACK,'paint');patch(D,p+.05,q-.05,1,V(.5),V(2.38),3,TINT,'pane');
    rod([[s*1.17,.75,p+.1],[s*1.17,1.95,p+.1]],.016,YEL,'inside')}
   B.box(s*1.2,.31,m,.12,.03,b-a-.05,YEL,'paint').box(s*1.262,1.12,m-.05,.02,.09,.06,'#d9a916','paint').box(s*1.275,1.145,m-.05,.01,.035,.035,'#43d676','light').box(s*1.08,2.38,m,.06,.05,b-a,'#fff3d8','light');
   for(const e of[a,b])rod([[s*1.05,.36,e],[s*1.05,2.5,e]],.018,YEL,'inside');continue}
  patch(I,a,b,1,V(.36),belt,1,'#c9ccc8','inside',{in:1});
  if(k==='win')patch(F,a,b,1,belt,head,3,TINT,'pane');else{patch(F,a,b,1,belt,head,3,BLACK,'paint');patch(I,a,b,1,belt,head,1,'#d8d9d4','inside',{in:1})}}
 for(const[a,b,k]of open)if(k==='win'&&b-a>1.2)patch(side(s,.002),a+.04,b-.04,1,V(2.1),V(2.115),1,BLACK,'paint');
 // blue skirt with round wheel openings
 const cut=[...open.filter(o=>o[2]==='door'),...axles.map(a=>[a-AR,a+AR,a])].sort((a,b)=>a[0]-b[0]),run=[];z=z0;for(const c of cut){if(c[0]>z+.01)run.push([z,c[0]]);z=c[1]}if(z<z1-.01)run.push([z,z1]);
 for(const[a,b]of run){patch(F,a,b,1,0,V(.34),1,DARK,'paint');patch(F,a,b,1,V(.34),belt,4,BLUE,'paint');patch(side(s,.003),a,b,1,V(BELT-.045),belt,1,WHITE,'paint');for(let q=a+1.15;q<b-.5;q+=1.15)patch(side(s,.003),q,q+.012,1,V(.34),V(1.05),2,DEEP,'matte')}
 for(const c of axles){const H=t=>[c-AR*Math.cos(t),WR+AR*Math.sin(t)];
  patch((t,q)=>{const[zz,y]=H(t),p=P(V(y)+(belt-V(y))*q);return[s*p[0],p[1],zz]},0,Math.PI,12,0,1,2,BLUE,'paint');
  patch(side(s,.003),c-AR,c+AR,1,V(BELT-.045),belt,1,WHITE,'paint');
  patch((t,q)=>{const a=AR-.035+q*.05,y=WR+a*Math.sin(t);return[s*(P(V(y))[0]+.012),y,c-a*Math.cos(t)]},0,Math.PI,12,0,1,1,'#0b0e10','matte');
  // wheel housing
  const g=new G3.CylinderGeometry(AR,AR,.62,10,1,true,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).rotateY(Math.PI/2);const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}g.computeVertexNormals();B.geo(g,'#0d1012','matte',new G3.Matrix4().makeTranslation(s*.94,WR,c));
  B.box(s*.62,.2,c,.03,.9,AR*2,'#0d1012','matte').box(s*.9,.36,c,.56,.72,AR*2+.06,'#7d8488','inside');wheel(B,s,c)}
 for(const z of[z0,z1])for(const inn of[0,1])patch((u,v)=>{const p=P(v);return[s*Math.max(0,p[0]-u*.1),p[1],z]},0,1,1,0,TOP,5,'#15191c','matte',{in:inn})}

function wheel(B,s,z){B.at(s*1.08,WR,z,s*Math.PI/2,()=>{const L=(prof,col,mat,n=16)=>B.geo(new G3.LatheGeometry(prof.map(p=>new G3.Vector2(...p)),n).rotateX(Math.PI/2),col,mat);
 // profiles run outwards from the hub: [radius, how far out]
 L([[.485,-.14],[.485,.1],[.45,.135],[.31,.14],[.29,.1]].reverse(),'#17191a','matte',18);L([[.3,.11],[.275,.125],[.255,.03],[.17,-.01],[.155,.04],[.1,.05],[.09,.1],[.001,.105]].reverse(),'#aeb4b7','metal',16);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;B.box(Math.cos(a)*.205,Math.sin(a)*.205-.014,.02,.028,.028,.03,'#596065','metal')}})}

/** front (dir -1) or back (dir 1) of the body; zb = where the flanks end */
function nose(T,dir,zb,line,trolley){const{B,patch,rod}=T,front=dir<0,k=front?1:.5;
 // outline seen from above: gently bowed face, tight corner, short straight side
 const N=(out=0)=>(t,v)=>{const p=P(v),g=Math.sign(t),a=Math.abs(t),w=Math.max(0,p[0]+(p[0]>.1?out:0)),d=p[2]*k+(p[2]>.01?out:0),r=Math.min(front?.3:.2,w*.4,d*.66),b=Math.min(front?.12:.05,d*.2),xc=w-r,a0=Math.atan2(2*b,Math.max(xc,.01)),xs=xc+r*Math.sin(a0);let x,z;
  if(a<=.6){const q=a/.6;x=xs*q;z=d-b*q*q}else{const cz=d-b-r*Math.cos(a0),q=Math.min(1,(a-.6)/.3),h=a0+(Math.PI/2-a0)*q;x=xc+r*Math.sin(h);z=cz+r*Math.cos(h);if(a>.9)z=cz*(1-(a-.9)/.1)}
  return[g*x,p[1],zb+dir*z]};
 const F=N(),I=N(-.07),cz={cz:zb},lo=front?.98:1.35,gl=V(lo),dt=V(front?2.44:2.36),disp=V(2.82),A=.66,A2=.76;
 patch(F,-1,1,20,0,V(.34),1,DARK,'paint',cz);patch(F,-1,1,20,V(.34),gl,4,BLUE,'paint',cz);patch(I,-1,1,10,V(.36),gl,1,front?'#3c4146':'#c9ccc8','inside',{in:1,cz:zb});
 patch(F,-A,A,12,gl,dt,5,TINT,'pane',cz);for(const s of[-1,1]){patch(F,s*A,s*A2,1,gl,dt,4,BLACK,'paint',cz);patch(I,s*A,s*A2,1,gl,dt,1,'#444','inside',{in:1,cz:zb});patch(F,s*A2,s,3,gl,dt,4,front?TINT:BLACK,front?'pane':'paint',cz)}
 patch(F,-1,1,20,dt,disp,2,BLACK,'paint',cz);patch(F,-1,1,20,disp,TOP,6,WHITE,'paint',cz);patch(I,-1,1,10,dt,TOP,3,'#e8e8e2','inside',{in:1,cz:zb});
 const strip=(t0,t1,n,y0,y1,c,m,out=.006)=>patch(N(out),t0,t1,n,V(y0),V(y1),1,c,m,cz),deco=(t0,t1,y0,y1,uv,n=8)=>patch(N(.009),t0,t1,n,V(y0),V(y1),2,0,0,{uv,cz:zb,mirror:front});
 const lens=(t,y,r,c,m)=>{const p=N(.004)(t,V(y)),q=N(.004)(t+.004,V(y)),tx=q[0]-p[0],tz=q[2]-p[2];let nx=-tz,nz=tx;if(nz*dir<0&&Math.abs(nz)>1e-6||Math.abs(nz)<=1e-6&&nx*p[0]<0){nx=-nx;nz=-nz}B.at(...p,Math.atan2(nx,nz),()=>B.geo(new G3.SphereGeometry(r,10,2,0,7,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.3),c,m))};
 strip(-1,1,18,lo-.045,lo,WHITE,'paint',.004);strip(-.3,.3,4,.36,.372,DEEP,'matte',.004);
 // floor
 const pl=[];for(let i=0;i<=10;i++){const p=N(-.08)(-1+i/5,V(.36));pl.push([p[0],p[2]])}if(front)pl.reverse();B.prism(pl,.3,.06,'#5a6166','inside').prism(pl,.22,.07,'#1a1d1f');
 if(front){strip(-.58,.58,8,.62,.64,DEEP,'matte',.004);
  for(const s of[-1,1]){strip(s*.4,s*.82,6,.56,.82,'#0a0d10','paint');strip(s*.42,s*.8,6,.775,.8,'#f4f8ff','light',.011);lens(s*.47,.67,.07,'#fff6e2','light');lens(s*.56,.67,.06,'#fff1d0','light');lens(s*.68,.67,.05,'#b5651a','glow');lens(s*.6,.44,.04,'#cfd6d8','metal')}
  deco(-.52,.52,2.5,2.77,[0,0,1024,150]);deco(-.17,.17,.42,.53,[0,640,512,110],4);if(line[2])deco(.02,.2,.68,.87,[0,320,256,150],3);deco(-.27,-.05,.7,.87,[270,320,350,140],3);
  // wipers, mirrors on arms
  for(const s of[-1,1]){const pts=[];for(let i=0;i<=3;i++)pts.push(N(.03)(s*(.06+.42*i/3)-.06,V(1.02+.42*(i/3)**1.4)));rod(pts,.013,'#0b0d0e','matte');
   const m=N()(s*.74,V(2.72)),e=[m[0]+s*.12,2.62,m[2]-.3];rod([m,[m[0]+s*.05,2.76,m[2]-.2],e],.024,BLACK,'paint',5);B.at(e[0],2.12,e[2],s*.12,()=>B.box(0,0,0,.2,.5,.1,BLACK,'paint').box(0,.03,.052,.165,.3,.01,'#aebcc4','metal').box(0,.35,.052,.165,.12,.01,'#aebcc4','metal'))}
  // driver's place on the left
  const x=-.62;B.box(x,.36,zb-.42,1.05,.66,.36,'#33383c','inside').box(.25,.36,zb-.45,.7,.5,.3,'#33383c','inside').box(x+.1,1.02,zb-.36,.3,.18,.05,'#1a2024','inside').box(x+.1,1.04,zb-.33,.25,.13,.01,'#5ba6d8','light');
  B.at(x,1.12,zb-.05,0,()=>B.geo(new G3.TorusGeometry(.21,.016,3,14),'#16181a','inside'),1,-1.05);B.box(x,.36,zb+.5,.4,.42,.4,'#222','inside').box(x,.78,zb+.5,.46,.1,.46,'#27406b','inside').box(x,.88,zb+.73,.44,.75,.09,'#27406b','inside');
  person(T,x,.86,zb+.5,'#1d3560','#c99676','#3a2a20',true);
  B.box(x-.02,.36,zb+.9,1.15,1.1,.04,'#c2a071','inside').box(x-.02,1.46,zb+.9,1.15,.95,.02,TINT,'pane').box(-.05,.36,zb+.3,.04,.95,1.15,'#c2a071','inside')}
 else{strip(-.56,.56,6,.62,.632,DEEP,'matte',.004);strip(-.5,.5,6,.72,1.12,'#0a3f86','paint',.005);for(let i=0;i<5;i++)strip(-.46,.46,5,.77+i*.065,.79+i*.065,DEEP,'matte',.008);
  for(const s of[-1,1]){strip(s*.58,s*.78,4,.74,1.62,'#0a0d10','paint');strip(s*.6,s*.76,4,1.2,1.58,'#e01212','light',.012);strip(s*.6,s*.76,4,1.02,1.16,'#a85a10','glow',.012);strip(s*.6,s*.76,4,.9,.99,'#dfe3e4','paint',.012);strip(s*.6,s*.76,4,.78,.87,'#8c0f0f','light',.012);strip(s*.34,s*.42,1,.44,.5,'#a80f0f','paint',.008)}
  strip(-.12,.12,2,2.87,2.895,'#e01212','light',.012);deco(-.14,.14,2.46,2.78,[0,160,160,150],2);deco(-.17,.17,.42,.53,[0,640,512,110],2);deco(.22,.5,1.16,1.31,[270,320,line[2]?700:350,140],2);
  rod([N(.03)(-.1,V(1.42)),N(.03)(.18,V(1.6))],.012,'#0b0d0e','matte');
  if(trolley)for(const s of[-1,1]){const p=N(.07)(s*.42,V(1.02));B.box(p[0],.95,p[2],.2,.26,.13,'#2a2f33','paint');B.box(p[0],1.21,p[2],.05,.05,.05,STEEL,'metal')}
  B.box(0,.36,zb-.05,2.3,.42,.6,'#6d7478','inside');for(const x of[-.85,-.35,.35,.85])seat(T,x,.62,zb-.02);person(T,-.35,1.06,zb-.05,'#8c3b32','#b98262','#201a18')}}
function seat(T,x,y,z,d=-1){const{B}=T;B.box(x,y,z,.3,.34,.26,'#4a5054','inside').box(x,y+.34,z,.42,.1,.42,'#2b57a0','inside');B.at(x,y+.4,z-d*.2,0,()=>B.box(0,0,0,.42,.52,.04,'#2b57a0','inside').box(0,.44,0,.3,.06,.055,YEL,'inside'),1,d*.12)}
function person(T,x,y,z,coat,skin,hair,drive,ry=0){const{B,rod}=T;B.at(x,y,z,ry,()=>{B.geo(new G3.CylinderGeometry(.13,.19,.54,6,1,true).scale(1,1,.72).translate(0,.27,0),coat,'inside').geo(new G3.SphereGeometry(.105,7,5).scale(.88,1.15,1).translate(0,.7,0),skin,'inside').geo(new G3.SphereGeometry(.112,7,3,0,7,0,1.55).scale(.95,1.1,1).rotateX(.55).translate(0,.72,.014),hair,'inside');
 for(const s of[-1,1]){rod([[s*.18,.46,0],[s*.23,.24,-.1],[s*.13,drive?.3:.12,-.42]],.045,coat,'inside');rod([[s*.09,.05,0],[s*.1,.04,-.42],[s*.1,-.4,-.45]],.065,'#2a2e38','inside')}})}

/** half of a folded joint, from z towards d */
function bellows(T,z,d,len){const n=5,{patch,B}=T,st=len/n/2;for(let i=0;i<n*2;i++){const a=z+d*st*i,b=a+d*st,ia=i%2?-.03:-.11,ib=i%2?-.11:-.03;for(const s of[-1,1])patch((q,v)=>{const p=P(v),k=(q-a)/(b-a);return[s*Math.max(0,p[0]+(p[0]>.15?ia+(ib-ia)*k:0)),p[1]-.05,q]},a,b,1,V(.34),TOP,7,i%2?'#2a2f32':'#3b4246','matte')}
 for(const s of[-1,1])patch((q,v)=>{const p=P(v);return[s*Math.max(0,p[0]-.13),p[1]-.1,q]},z,z+d*len,1,V(.34),TOP,4,'#6f7679','inside',{in:1});B.box(0,.31,z+d*len/2,2,.05,len,'#4c5256','inside').box(0,.2,z+d*len/2,1.5,.1,len,'#1a1d1f')}

/** roof cover with sloping ends */
function pod(T,z0,z1,w,h,col=WHITE,e=.3){const{patch}=T,y=2.98,c=(z0+z1)/2,p=[[w,0,0],[w-.03,h*.6,.6],[w-.13,h*.93,.93],[w-.3,h,1],[0,h+.01,1]],f=v=>{const i=Math.min(3,Math.floor(v)),t=v-i;return[0,1,2].map(k=>p[i][k]+(p[i+1][k]-p[i][k])*t)};
 for(const s of[-1,1]){patch((u,v)=>{const q=f(v),a=z0+e*q[2],b=z1-e*q[2];return[s*q[0],y+q[1],a+(b-a)*u]},0,1,1,0,4,4,col,'paint');
  for(const[z,d]of[[z0,1],[z1,-1]])patch((u,v)=>{const q=f(v);return[s*q[0]*u,y+q[1],z+d*e*q[2]]},0,1,1,0,4,4,col,'paint',{cz:c})}}
function units(T,y,L){const{B}=T;for(const[z,w,d,k]of L){B.box(0,y,z,w,.05,d,k==='ac'?'#c9ced0':'#a4abaf','paint');if(k==='ac')for(const e of[-.26,.26])for(const x of[-.35,.35])B.cyl(x*w,y+.05,z+e*d*.95,.19,.19,.02,'#2d3234','matte',10);else for(let i=0;i<4;i++)B.box(0,y+.05,z-d*.33+i*d*.22,w*.85,.015,.05,'#767d81')}}
/** the two current-collector poles: base at z, shoes on the wire 5.5 m up, .6 m apart, trailing backwards */
function poles(T,z,rear){const{B,rod}=T,y=3.42,tip=z+5.75;B.box(0,3.0,z+.1,1.3,.3,1.3,'#8b9296','paint').box(0,3.3,z,1.05,.1,.75,'#3a4044','paint');
 for(const s of[-1,1]){const x=s*.29,a=[x,y+.13,z],b=[s*.3,5.36,tip];B.cyl(x,3.4,z,.12,.09,.12,'#8c4a35','paint',8).box(x,y+.06,z,.13,.16,.34,'#a33227','paint');
  const m=[x,y+.13+1.8*.45,z+5.75*.45];rod([a,m],.034,'#d9b13a','paint',6);rod([m,b],.025,'#2b3033','paint',6);
  rod([[x-.07,y+.06,z-.42],[x-.05,y+.32,z+.55]],.024,STEEL,'metal');rod([[x+.07,y+.06,z-.42],[x+.05,y+.32,z+.55]],.024,STEEL,'metal');B.box(x,y,z-.42,.24,.08,.08,DARK,'paint');
  // head and carbon shoe
  rod([b,[s*.3,5.44,tip+.1]],.02,STEEL,'metal');B.box(s*.3,5.42,tip+.1,.05,.07,.26,'#7a5a34','metal').box(s*.3,5.475,tip+.1,.03,.02,.2,'#2b2b2b','matte');
  // rope down to the catcher on the back
  rod([[s*.3,5.34,tip-.12],[s*.62,3.1,rear+.02],[s*.78,1.25,rear+.13]],.007,'#c9c2ac','matte',3);
  // rest hook
  rod([[s*.29,3.05,rear-.5],[s*.29,3.5,rear-.5]],.02,DARK,'metal');rod([[s*.29-.1,3.62,rear-.5],[s*.29,3.5,rear-.5],[s*.29+.1,3.62,rear-.5]],.018,DARK,'metal')}}

const sheets=new Map();
/** lettering of one line: displays (lit), car number with the Zurich arms, VBZ mark, number plate, door signs */
function sheet(kit,k){if(sheets.has(k))return sheets.get(k);const{THREE}=kit,[no,to,car]=LINES[k],c=document.createElement('canvas'),e=document.createElement('canvas');c.width=c.height=e.width=e.height=1024;const g=c.getContext('2d'),h=e.getContext('2d');h.fillRect(0,0,1024,1024);
 const F='"Helvetica Neue",Arial,sans-serif';for(const q of[g,h]){q.textBaseline='middle';q.fillStyle=q===g?'#0a0c0e':'#000';q.fillRect(0,0,1024,310);q.fillStyle='#ffc65a';q.textAlign='left';q.font=`700 136px ${F}`;q.fillText(no,24,82);const nw=q.measureText(no).width+70;q.font=`600 104px ${F}`;q.fillText(to,nw,82,1000-nw);
  q.textAlign='center';q.font=`700 122px ${F}`;q.fillText(no,80,240);q.textAlign='left';q.font=`700 118px ${F}`;q.fillText(no,190,240);const w=q.measureText(no).width+220;q.font=`600 88px ${F}`;q.fillText(to,w,240,1006-w)}
 const arms=(x,y,s,edge='#fff')=>{g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x+s,y+s*.62);g.quadraticCurveTo(x+s*.95,y+s*1.02,x+s/2,y+s*1.2);g.quadraticCurveTo(x+s*.05,y+s*1.02,x,y+s*.62);g.closePath();g.fillStyle='#fff';g.fill();g.clip();g.fillStyle='#1273c4';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*1.2);g.lineTo(x,y+s*1.2);g.fill();g.restore();g.strokeStyle=edge;g.lineWidth=5;g.stroke()};
 g.fillStyle='#fff';g.textAlign='center';g.font=`700 120px ${F}`;g.fillText(car,128,400);
 arms(290,330,96);g.fillStyle='#fff';g.textAlign='left';g.font=`700 104px ${F}`;g.fillText('VBZ',412,396);g.font=`700 72px ${F}`;g.fillText(car,700,396);
 g.fillStyle='#0b4fa3';g.textAlign='center';g.font=`700 96px ${F}`;g.fillText('Elektrisch durch Zürich.',512,560,1000);
 g.fillStyle='#f6f6f2';g.fillRect(0,640,512,110);g.strokeStyle='#111';g.lineWidth=5;g.strokeRect(3,643,506,104);g.fillStyle='#111';g.font=`700 82px ${F}`;g.fillText('ZH·730 '+(210+k*17),264,698,360);g.fillStyle='#d8232a';g.fillRect(14,660,52,62);g.fillStyle='#fff';g.fillRect(35,669,10,44);g.fillRect(19,686,42,10);arms(446,662,50,'#111');
 // pram and wheelchair signs
 for(const x of[575,695]){g.fillStyle='#1668b8';g.beginPath();g.arc(x,695,53,0,7);g.fill();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=7;g.stroke()}
 g.beginPath();g.moveTo(575,690);g.arc(575,690,27,Math.PI,Math.PI*1.5);g.lineTo(575,690);g.fill();g.beginPath();g.arc(575,690,27,0,Math.PI);g.fill();g.beginPath();g.moveTo(600,690);g.lineTo(611,668);g.stroke();for(const x of[560,592]){g.beginPath();g.arc(x,727,7,0,7);g.fill()}
 g.beginPath();g.arc(690,662,8,0,7);g.fill();g.beginPath();g.moveTo(690,674);g.lineTo(692,700);g.lineTo(712,700);g.lineTo(720,722);g.stroke();g.beginPath();g.arc(692,706,21,.6,Math.PI*1.35);g.stroke();
 const mk=q=>{const t=new THREE.CanvasTexture(q);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
 const m=new THREE.MeshStandardMaterial({map:mk(c),alphaTest:.4,roughness:.45,emissive:'#ffffff',emissiveMap:mk(e),emissiveIntensity:1.1,polygonOffset:true,polygonOffsetFactor:-2});sheets.set(k,m);return m}
let inside;

function make(kit,name,variant=0){G3=kit.THREE;const city=name==='bus_city',w=city?'s':name.slice(-1),T=tools(kit),{B,patch,side,rod}=T,R=kit.rng('bus'+w+(city?variant:'')),L=LEN[w],H=L/2;
 const li=city?TROLLEY+((variant%2)+2)%2:((variant%TROLLEY)+TROLLEY)%TROLLEY,line=LINES[li],J=.45; // J: half joint
 const z0=w==='a'||w==='s'?-H+.85:-H+J,z1=w==='b'||w==='s'?H-.425:H-J;
 const Q={a:{ax:[-2.4,3.4],r:[[-4.2,-3.06,'door'],[-2.98,-1.72,'win'],[-1.64,-.72,'win'],[-.64,.27,'win'],[.35,1.65,'door'],[1.73,3.1,'win'],[3.18,4.62,'win']],l:[[-4.2,-3.05,'win'],[-2.97,-1.6,'win'],[-1.52,-.1,'win'],[-.02,1.4,'win'],[1.48,2.95,'win'],[3.03,4.62,'win']]},
  b:{ax:[.85],r:[[-3.7,-2.83,'win'],[-2.75,-1.45,'door'],[-1.37,.3,'win'],[.38,1.92,'win'],[2,3.3,'door']],l:[[-3.7,-2,'win'],[-1.92,-.2,'win'],[-.12,1.6,'win'],[1.68,3.7,'win']]},
  c:{ax:[1.1],r:[[-2.47,-1.6,'win'],[-1.52,-.22,'door'],[-.14,1.1,'win'],[1.18,2.47,'win']],l:[[-2.47,-.85,'win'],[-.77,.85,'win'],[.93,2.47,'win']]},
  s:{ax:[-3.25,2.65],r:[[-5.05,-3.91,'door'],[-3.83,-2.4,'win'],[-2.32,-.98,'win'],[-.9,.4,'door'],[.48,1.95,'win'],[2.03,3.42,'win'],[3.5,4.8,'door']],l:[[-5.05,-3.85,'win'],[-3.77,-2.3,'win'],[-2.22,-.7,'win'],[-.62,.9,'win'],[.98,2.5,'win'],[2.58,4,'win'],[4.08,5.48,'win']]}}[w];
 flank(T,1,z0,z1,Q.r,Q.ax);flank(T,-1,z0,z1,Q.l,Q.ax);
 // floor, underside, ceiling with light bands and grab rails
 const l=z1-z0,m=(z0+z1)/2;B.box(0,.3,m,2.3,.06,l,'#5a6166','inside').box(0,.22,m,1.2,.07,l,'#15181a').box(0,2.62,m,1.7,.04,l,'#eeeeea','inside');for(const s of[-1,1]){B.box(s*.55,2.59,m,.12,.03,l-.3,'#fff3d8','light');rod([[s*.72,2.1,z0+.9],[s*.72,2.1,z1-.1]],.014,YEL,'inside')}
 if(w==='a'||w==='s')nose(T,-1,z0,line);else bellows(T,z0,-1,J+.05);
 if(w==='b'||w==='s')nose(T,1,z1,line,!city);else bellows(T,z1,1,J+.05);
 // seats, standing poles, passengers
 const doors=Q.r.filter(o=>o[2]==='door'),near=(z,a)=>Q.ax.some(x=>Math.abs(x-z)<a);
 for(const s of[-1,1])for(let z=z0+(w==='a'||w==='s'?1.6:.5);z<z1-.5;z+=.82){if(s>0&&doors.some(d=>z>d[0]-.35&&z<d[1]+.35)||s<0&&!city&&w==='a'&&Math.abs(z-1)<.7)continue;const y=near(z,.75)?.74:.36,x=s*.95;seat(T,x,y,z);if(s<0&&!near(z,.75)&&R()<.7)seat(T,s*.5,y,z);
  if(R()<.42)person(T,x,y+.44,z,['#7a2f36','#2f4d42','#c7b38a','#39404f','#6d6a75'][R()*5|0],['#d6a583','#8a5a3e','#c28e6c'][R()*3|0],['#2a201b','#6b4a2c','#b9b2a6'][R()*3|0])}
 for(const d of doors)rod([[.42,.36,d[1]-.1],[.42,2.6,d[1]-.1]],.018,YEL,'inside');
 // roof
 if(w==='a'){pod(T,-3.5,4.45,1.02,.42);units(T,3.4,[[-2.2,1.35,1.5,'ac'],[-.2,1.3,1.5],[1.6,1.3,1.5],[3.3,1.35,1.4,'ac']])}
 else if(w==='c'){pod(T,-2.4,2.4,1.02,.42);units(T,3.4,[[-1,1.3,1.4],[.9,1.35,1.4,'ac']])}
 else if(w==='b'){pod(T,-3.6,-2.3,1.02,.32);units(T,3.3,[[-2.95,1.2,.6]]);poles(T,-1.35,H);pod(T,-.45,2.7,.9,.2,'#dfe3e4',.2);units(T,3.18,[[1.1,1.1,1.8,'ac']])}
 else{pod(T,-4.4,4.9,1.02,.4);units(T,3.38,[[-3,1.35,1.5,'ac'],[-1,1.3,1.6],[.9,1.3,1.6],[2.9,1.35,1.6,'ac']])}
 if(w==='a'||w==='s')B.cone(.3,3,z0+.35,.05,.16,DARK,'paint',6);
 // lettering
 const D=(s,a,b,y0,y1,uv,out=.009)=>patch(side(s,out),a,b,1,V(y0),V(y1),2,0,0,{uv,mirror:s>0}),lab=[270,320,line[2]?700:350,140],lw=line[2]?1.3:.65;
 if(w==='a'){D(1,-2.93,-1.77,2.22,2.42,[170,160,854,150]);D(-1,1.0,1.0+lw,.66,.92,lab);D(1,-1.5,-1.5+lw,.66,.92,lab);D(1,1.78,2.22,1.16,1.38,[520,640,240,110])}
 if(w==='c'){D(-1,-1.9,-1.9+lw,.66,.92,lab)}
 if(w==='b'){D(1,-1.3,-.14,2.22,2.42,[170,160,854,150]);D(-1,-2.4,-2.4+lw,.66,.92,lab);D(1,-1.25,-.81,1.16,1.38,[520,640,240,110]);D(-1,3.2,3.42,2.22,2.42,[0,160,160,150])}
 if(w==='s'){D(1,-3.75,-2.59,2.22,2.42,[170,160,854,150]);for(const s of[-1,1])D(s,-2,-1.35,.66,.92,lab);D(1,.53,.97,1.16,1.38,[520,640,240,110]);D(-1,4.9,5.12,2.22,2.42,[0,160,160,150])}
 if(w!=='b')for(const s of[-1,1]){const c=w==='s'?1:w==='a'?.6:0;patch((z,q)=>[s*(1.028-.027*q),3.03+q*.2,z],c-.75,c+.75,1,0,1,1,0,0,{uv:[0,490,1024,140],mirror:s>0})}
 // side markers and indicators
 for(const s of[-1,1])for(const z of[z0+.05,z1-.12])B.box(s*1.262,.5,z,.02,.04,.09,'#b5651a','glow');
 inside??=kit.patch(new G3.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.1+uNight*.75);'});
 const g=B.geometries(),order=['paint','inside',...Object.keys(g).filter(k=>!['paint','inside','pane'].includes(k)),'pane'];
 const parts=order.filter(k=>g[k]).map(k=>({geometry:g[k],material:k==='inside'?inside:kit.MAT[k]||kit.MAT.matte,mat:k}));
 if(T.decals.pos.length){const d=new G3.BufferGeometry(),A=(n,a,s)=>d.setAttribute(n,new G3.Float32BufferAttribute(a,s));A('position',T.decals.pos,3);A('normal',T.decals.nor,3);A('uv',T.decals.uv,2);parts.push({geometry:d,material:sheet(kit,li),mat:'sign'})}
 return{parts}}
const S=k=>({model:'bus_trolley_'+k,length:LEN[k]});
export default{id:'bus-trolley',provides:['bus_trolley_a','bus_trolley_b','bus_trolley_c','bus_city'],variants:{bus_trolley_a:TROLLEY,bus_trolley_b:TROLLEY,bus_trolley_c:TROLLEY,bus_city:2},lines:LINES.map(l=>l.slice(0,2)),
 sets:{bus_trolley:{sections:[S('a'),S('b')],speed:12},bus_lightram:{sections:[S('a'),S('c'),S('b')],speed:12}},make};
