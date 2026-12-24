// VBZ Be 6/8 "Flexity" (series 4001 ff., in service since 2020): one-directional low-floor tram, seven bodies on four bogies.
// Known data: 42.9 m long, 2.40 m wide, 3.7 m high, three motor bogies and one trailer bogie, wheelbase 1.85 m, wooden shell seats,
// light strips over the doors, front by Milani Design. Body lengths, door positions and the nose are drawn from memory.
// Section order: a (cab) b c b e b d (rear); b hangs between the bogie bodies and has the wide doors, all on the right; c carries the pantograph.
// Origin of a section = its middle on the rail top; front towards -z. Variant = line: use the same variant for a whole tram.
const LINES=[['2','Klusplatz',4007],['4','Bahnhof Altstetten Nord',4019],['11','Auzelg',4032],['13','Frankental',4041],['14','Seebach',4056],['17','Werdhölzli',4063],['7','Bahnhof Stettbach',4070],['2','Schlieren Geissweid',4024]];
const LEN={a:7.5,b:6.5,c:4.2,e:4.2,d:7.5};
const BLUE='#0f4c98',WHITE='#f3f5f5',BLACK='#0d1115',DARK='#22272b',TINT='#1a2830',WOOD='#a08362',GREY='#9aa1a5',YEL='#e3b52a';
// half cross-section: [half width, height, reach of the rounded end]
const K=[[1.07,.17,1.34],[1.15,.34,1.49],[1.19,.68,1.56],[1.2,1,1.5],[1.2,1.5,1.34],[1.19,2,1.17],[1.165,2.5,.99],[1.13,2.9,.83],[1.075,3.2,.68],[1.0,3.4,.53],[.9,3.5,.4]],TOP=K.length-1;
const P=v=>{v=Math.min(TOP-1e-6,Math.max(0,v));const i=Math.floor(v),f=v-i,g=j=>K[Math.min(TOP,Math.max(0,j))];return[0,1,2].map(k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))})};
const V=y=>{let a=0,b=TOP;for(let i=0;i<30;i++){const m=(a+b)/2;P(m)[1]<y?a=m:b=m}return a};
const Y={skirt:V(.33),belt:V(.98),head:V(2.5),band:V(2.62)};
let G3,inside;

function tools(kit){const{THREE}=kit,B=new kit.Builder(),dec={pos:[],nor:[],uv:[]},up=new THREE.Vector3(0,1,0);
 const rod=(a,b,r,col,mat='inside',n=4)=>{a=new THREE.Vector3(...a);b=new THREE.Vector3(...b);const d=b.clone().sub(a),l=d.length();B.geo(new THREE.CylinderGeometry(r,r,l,n,1,true),col,mat,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),new THREE.Vector3(1,1,1)))};
 /** grid over f(u,v)->[x,y,z], facing away from the tram's middle line (o.in: towards it); o.uv puts lettering on it */
 const patch=(f,u0,u1,nu,v0,v1,nv,col,mat,o={})=>{const S=(u,v)=>new THREE.Vector3(...f(u,v)),e=1e-3,g=[];
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=u0+(u1-u0)*i/nu,v=v0+(v1-v0)*j/nv,p=S(u,v),mu=u+(u<(u0+u1)/2?e:-e),mv=v+(v<(v0+v1)/2?e:-e);
   g.push({p,n:S(mu,v).sub(p).multiplyScalar(Math.sign((mu-u)*(u1-u0))).cross(S(u,mv).sub(p).multiplyScalar(Math.sign((mv-v)*(v1-v0)))).normalize(),q:[i/nu,j/nv]})}
  const at=(i,j)=>g[i*(nv+1)+j],m=at(nu>>1,nv>>1);let flip=m.n.x*m.p.x+m.n.y*(m.p.y-1.7)+m.n.z*(o.cz===undefined?0:m.p.z-o.cz)<0;if(o.in)flip=!flip;const pos=[],nor=[],uv=[],s=flip?-1:1;
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=at(i,j),b=at(i+1,j),d=at(i+1,j+1),h=at(i,j+1);for(const k of flip?[a,d,b,a,h,d]:[a,b,d,a,d,h]){pos.push(k.p.x,k.p.y,k.p.z);nor.push(k.n.x*s,k.n.y*s,k.n.z*s);uv.push(...k.q)}}
  if(o.uv){const[x,y,w,h]=o.uv;dec.pos.push(...pos);dec.nor.push(...nor);for(let i=0;i<uv.length;i+=2)dec.uv.push((x+(o.mirror?1-uv[i]:uv[i])*w)/1024,1-(y+(1-uv[i+1])*h)/1024);return}
  const G=new THREE.BufferGeometry(),A=(n,a)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,3));A('position',pos);A('normal',nor);B.geo(G,col,mat)};
 const side=(s,out=0)=>(z,v)=>{const p=P(v);return[s*(p[0]+out),p[1],z]};
 return{B,dec,rod,patch,side}}

/** straight wall from z0 to z1 on side s. open: [from,to,'win'|'door']; what is left becomes a dark post in the window ribbon */
function flank(T,s,z0,z1,open,bogie){const{B,patch,side,rod}=T,F=side(s),I=side(s,-.07),{skirt,belt,head,band}=Y,seg=[];let z=z0;
 for(const o of[...open].sort((a,b)=>a[0]-b[0])){if(o[0]>z+1e-3)seg.push([z,o[0],'post']);seg.push(o);z=o[1]}if(z<z1-1e-3)seg.push([z,z1,'post']);
 patch(F,z0,z1,1,band,TOP,6,WHITE,'paint');patch(F,z0,z1,1,head,band,1,BLACK,'paint');patch(I,z0,z1,1,head,V(2.75),1,'#e8e8e2','inside',{in:1});
 for(const[a,b,k]of seg){if(k==='door'){const m=(a+b)/2,lv=b-a>1?[[a+.015,m-.008],[m+.008,b-.015]]:[[a+.015,b-.015]],D=side(s,-.03),t=V(2.36),u=V(.52);patch(side(s,-.05),a,b,1,0,skirt,1,DARK,'paint');
   for(const[p,q]of lv){patch(D,p,q,1,skirt,u,1,BLUE,'paint');patch(D,p,q,1,t,head,1,BLACK,'paint');for(const[g,h]of[[p,p+.05],[q-.05,q]])patch(D,g,h,1,u,t,3,BLUE,'paint');patch(D,p+.05,q-.05,1,u,t,3,TINT,'pane')}
   // opening button, sill, handrails, and the light strip that shows white while the doors may be used
   B.box(s*1.15,.29,m,.12,.035,b-a-.04,'#c3c8ca','paint').box(s*1.175,1.1,m+(b-a>1?.06:.3),.02,.1,.06,'#e3b52a','paint').box(s*1.187,1.13,m+(b-a>1?.06:.3),.01,.035,.035,'#43d676','light');
   patch(side(s,.004),a+.05,b-.05,1,V(2.53),V(2.56),1,'#f4f8ff','light');for(const e of[a,b])rod([s*1.02,.36,e],[s*1.02,2.5,e],.018,YEL);continue}
  patch(F,a,b,1,bogie&&a<bogie[1]&&b>bogie[0]?V(.27):0,skirt,1,DARK,'paint');patch(F,a,b,1,skirt,belt,3,BLUE,'paint');patch(I,a,b,1,skirt,belt,1,'#cfd2ce','inside',{in:1});
  patch(F,a,b,1,belt,head,3,k==='win'?TINT:BLACK,k==='win'?'pane':'paint');if(k!=='win')patch(I,a,b,1,belt,head,1,'#d8d9d4','inside',{in:1});
  if(b-a>1)patch(side(s,.003),b-.012,b,1,skirt,belt,2,'#06306a','paint')}
 patch(side(s,.004),z0,z1,1,V(.965),V(.99),1,WHITE,'paint');
 for(const z of[z0,z1])for(const inn of[0,1])patch((u,v)=>{const p=P(v);return[s*(p[0]-u*.1),p[1],z]},0,1,1,0,TOP,5,'#15191c','paint',{in:inn});
 B.box(s*.88,3.28,(z0+z1)/2,.04,.215,z1-z0,WHITE,'paint')}

/** rounded end. dir -1 front, +1 rear; zb: where the straight walls begin */
function nose(T,dir,zb){const{B,patch,rod}=T,front=dir<0,H=Math.PI/2,E=.64,pw=(a,e)=>Math.sign(a)*Math.abs(a)**e,cz={cz:zb};
 const N=(out=0)=>(t,v)=>{const p=P(v);return[(p[0]+out)*pw(Math.sin(t),E),p[1],zb+dir*(p[2]+out)*Math.max(0,Math.cos(t))**E]},F=N(),I=N(-.07),gl=V(front?.93:1.12),dt=V(2.62),ds=V(2.92),A=.98,A2=A+.12;
 patch(F,-H,H,18,0,Y.skirt,1,DARK,'paint',cz);patch(F,-H,H,22,Y.skirt,gl,4,BLUE,'paint',cz);patch(I,-A,A,8,Y.skirt,gl,1,'#3c4146','inside',{in:1,cz:zb});
 // windscreen and display behind one dark mask, framed by the white arch that runs down from the roof
 patch(F,-A,A,14,gl,dt,6,TINT,'pane',cz);patch(F,-A,A,14,dt,ds,2,BLACK,'paint',cz);patch(F,-A,A,14,ds,TOP,4,WHITE,'paint',cz);
 for(const s of[-1,1]){patch(F,s*A,s*A2,2,gl,TOP,9,WHITE,'paint',cz);patch(I,s*A,s*A2,1,gl,dt,2,'#444','inside',{in:1,cz:zb});patch(F,s*A2,s*(H-.06),4,gl,Y.head,4,TINT,'pane',cz);patch(F,s*(H-.06),s*H,1,gl,Y.head,3,BLACK,'paint',cz);patch(F,s*A2,s*H,4,Y.head,Y.band,1,BLACK,'paint',cz);patch(F,s*A2,s*H,4,Y.band,TOP,4,WHITE,'paint',cz);
  // lamp cluster: dark glass, light strip bent round its upper outer corner, two lenses, indicator
  patch(N(.005),s*.4,s*1.1,7,V(.58),V(.84),1,'#0b0e11','paint',cz);const c=front?'#f6faff':'#ff1a14';patch(N(.013),s*.4,s*1.1,7,V(.805),V(.838),1,c,'light',cz);patch(N(.013),s*1.055,s*1.1,1,V(.6),V(.81),1,c,'light',cz);
  const on=(t,r,col,mat)=>{const p=N(.007)(t,V(.69));B.at(p[0],p[1],p[2],Math.atan2(Math.sin(t)*.8,dir*Math.cos(t)),()=>B.geo(new G3.SphereGeometry(r,10,2,0,7,0,H).rotateX(H).scale(1,1,.35),col,mat))};
  on(s*.6,.07,front?'#fff4dc':'#c91010','light');on(s*.8,.055,front?'#fff4dc':'#8b0d0d',front?'light':'paint');on(s*.97,.038,'#c06a12','glow')}
 patch((t,k)=>{const p=N()(t,TOP);return[p[0]*(1-k),3.5+.05*Math.sin(k*H),zb+(p[2]-zb)*(1-k)]},-H,H,14,0,.999,2,WHITE,'paint',cz);
 patch(N(.004),-A,A,14,gl-.05,gl,1,WHITE,'paint',cz);patch(N(.004),-.42,.42,6,V(.42),V(.43),1,'#06306a','paint',cz);for(const s of[-1,1])patch(N(.004),s*.42,s*.43,1,V(.2),V(.43),1,'#06306a','paint',cz);
 for(const[v,y,h,c]of[[Y.skirt,.22,.13,'#4d555a'],[dt,2.64,.04,'#d5d7d3']]){const pl=[];for(let i=0;i<=10;i++){const p=N(-.05)(-H+Math.PI*i/10,v);pl.push([p[0],p[2]])}B.prism(front?pl.reverse():pl,y,h,c,'inside')}
 const deco=(t0,t1,y0,y1,uv)=>patch((x,v)=>N(.012)(Math.asin(Math.abs(x)**(1/E))*Math.sign(x),v),t0,t1,12,V(y0),V(y1),2,0,0,{uv,cz:zb,mirror:front});deco(-.18,.18,.6,.86,[0,320,256,150]);
 if(front){deco(-.68,.68,2.66,2.89,[0,0,1024,150]);
  for(const s of[-1,1]){let q;for(let i=0;i<=3;i++){const p=N(.03)(s*(.06+.55*i/3),V(1+.5*i/3));if(q)rod(q,p,.012,'#0b0d0e','paint');q=p}const m=N()(s*1.3,V(2.6));rod(m,[m[0]+s*.2,2.62,m[2]-.1],.02,WHITE,'paint');B.box(m[0]+s*.2,2.42,m[2]-.11,.09,.24,.13,BLACK,'paint')}
  // driver's place
  B.box(0,.36,zb-1,1.6,.56,.4,'#33383c','inside').box(0,.92,zb-.95,1.75,.05,.55,'#262a2d','inside').box(.38,.97,zb-1.05,.32,.2,.05,'#1a2024','inside').box(.38,.99,zb-1.02,.27,.15,.01,'#5ba6d8','light').box(0,.36,zb-.2,.5,.48,.46,'#23364f','inside').box(0,.86,zb+.02,.46,.72,.09,'#23364f','inside');
  person(T,0,.86,zb-.2,'#1d3560','#c99676','#3a2a20',true);B.box(-.62,.36,zb+.13,1,.8,.04,WOOD,'inside').box(-.62,1.16,zb+.13,1,1.3,.02,TINT,'pane')}
 else{deco(-.115,.115,2.65,2.9,[0,160,160,150]);B.box(0,.36,zb+.4,1.9,.14,.8,'#6d7478','inside');for(const x of[-.72,-.24,.24,.72])seat(T,x,.44,zb+.55,1);person(T,-.24,.93,zb+.5,'#8c3b32','#b98262','#201a18',false,Math.PI)}}

/** wooden shell seat: bent back and seat on a slim foot */
function seat({B},x,y,z,d=-1){B.box(x,y,z,.1,.38,.2,'#4a5054','inside').box(x,y+.38,z,.42,.04,.42,WOOD,'inside').at(x,y+.42,z-d*.2,0,()=>B.box(0,0,0,.42,.52,.035,WOOD,'inside'),1,d*.14)}
function person({B,rod},x,y,z,coat,skin,hair,drive,ry=0){const c=Math.cos(ry);B.at(x,y,z,ry,()=>{B.geo(new G3.CylinderGeometry(.13,.19,.54,7,1,true).scale(1,1,.72).translate(0,.27,0),coat,'inside').geo(new G3.SphereGeometry(.105,7,5).scale(.88,1.15,1).translate(0,.69,0),skin,'inside').geo(new G3.SphereGeometry(.114,7,3,0,7,0,1.6).scale(.95,1.1,1).rotateX(.55).translate(0,.71,.014),hair,'inside')});
 const W=(a,b,r,col)=>rod([x+c*a[0],y+a[1],z+c*a[2]],[x+c*b[0],y+b[1],z+c*b[2]],r,col);for(const s of[-1,1]){W([s*.18,.46,0],[s*.23,.24,-.1],.045,coat);W([s*.23,.24,-.1],[s*.13,drive?.28:.12,-.4],.04,coat);W([s*.09,.05,0],[s*.1,.04,-.42],.065,'#2a2e38');W([s*.1,.04,-.42],[s*.1,-.42,-.45],.055,'#2a2e38')}}
/** folded bellows from z towards d */
function bellows(T,z,d,len){const n=6,st=len/n;for(let i=0;i<n;i++){const a=z+d*st*i,b=a+d*st,p0=i%2?-.03:-.1,p1=i%2?-.1:-.03;for(const s of[-1,1])T.patch((q,v)=>{const p=P(v),k=(q-a)/(b-a);return[s*(p[0]+p0+(p1-p0)*k),p[1]-.06,q]},a,b,1,V(.3),TOP,5,i%2?'#2a2f32':'#3a4044','paint')}
 for(const s of[-1,1])T.patch((q,v)=>[s*(P(v)[0]-.12),P(v)[1]-.1,q],z,z+d*len,1,V(.3),V(2.8),2,'#6f7679','inside',{in:1});T.B.box(0,.3,z+d*len/2,1.9,.06,len,'#4c5256','inside').box(0,3.36,z+d*len/2,1.8,.05,len,'#2a2f32','paint')}
function bogie({B},z){for(const s of[-1,1]){for(const e of[-.925,.925]){B.at(s*.53,.28,z+e,0,()=>B.geo(new G3.CylinderGeometry(.28,.28,.09,14).rotateZ(Math.PI/2),'#77736e','metal').geo(new G3.CylinderGeometry(.12,.12,.16,7).rotateZ(Math.PI/2),'#2a2d2f','paint'));B.box(s*.82,.16,z+e,.26,.2,.42,'#1f2224','paint')}B.box(s*.76,.17,z,.14,.16,2,'#26292b','paint').box(s*.52,.05,z,.07,.08,.8,'#5a5550','metal')}}
function roof({B},z0,z1,units){B.box(0,3.26,(z0+z1)/2,1.76,.04,z1-z0,'#878e92','paint');for(const e of[z0+.02,z1-.02])B.box(0,3.28,e,1.78,.2,.04,WHITE,'paint');
 for(const[z,w,d,h,ac]of units){B.box(0,3.3,z,w,h,d,ac?'#d9dddd':'#aab0b3','paint');if(ac)for(const e of[-.25,.25])B.cyl(0,3.3+h,z+e*d,.2,.2,.025,'#2d3234','paint',9);else for(let i=0;i<3;i++)B.box(0,3.3+h,z+(i-1)*d*.25,w*.8,.02,.05,'#6f777b','paint')}}
function pantograph({B,rod},z){const R='#8d2f28',S='#3a3d3f';for(const s of[-1,1]){for(const e of[-.5,.5])B.cyl(s*.42,3.3,z+e,.05,.04,.26,'#8c4a35','paint',7);B.box(s*.42,3.56,z,.05,.05,1.05,S,'paint');rod([s*.34,3.6,z+.45],[s*.12,4.55,z-.72],.03,R,'paint',5);rod([s*.12,4.55,z-.72],[s*.3,5.42,z+.12],.02,R,'paint',5)}
 for(const e of[-.5,.5])B.box(0,3.56,z+e,.9,.05,.06,S,'paint');rod([0,3.6,z+.2],[0,4.47,z-.68],.016,S,'paint');B.box(0,4.52,z-.72,.36,.05,.05,R,'paint');for(const e of[0,.26]){rod([-.6,5.48,z+e],[.6,5.48,z+e],.022,S,'paint');for(const s of[-1,1])rod([s*.6,5.48,z+e],[s*.82,5.33,z+e],.022,S,'paint')}}

const sheets=new Map();
/** lettering of one line: lit displays, car number with the city arms, VBZ mark */
function sheet({THREE},k){if(sheets.has(k))return sheets.get(k);const[no,to,car]=LINES[k],cv=()=>{const c=document.createElement('canvas');c.width=c.height=1024;return c},c=cv(),e=cv(),g=c.getContext('2d'),h=e.getContext('2d'),F='"Helvetica Neue",Arial,sans-serif';h.fillRect(0,0,1024,1024);
 for(const q of[g,h]){q.textBaseline='middle';q.fillStyle=q===g?'#0a0c0e':'#000';q.fillRect(0,0,1024,310);q.fillStyle='#ffd27c';q.textAlign='left';q.font=`700 138px ${F}`;q.fillText(no,24,82);let w=q.measureText(no).width+64;q.font=`600 104px ${F}`;q.fillText(to,w,82,1000-w);
  q.font=`700 118px ${F}`;q.fillText(no,190,240);w=q.measureText(no).width+218;q.font=`600 84px ${F}`;q.fillText(to,w,240,1006-w);q.textAlign='center';q.font=`700 ${no.length>1?120:142}px ${F}`;q.fillText(no,80,240)}
 const arms=(x,y,s)=>{g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x+s,y+s*.62);g.quadraticCurveTo(x+s*.95,y+s*1.02,x+s/2,y+s*1.2);g.quadraticCurveTo(x+s*.05,y+s*1.02,x,y+s*.62);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.clip();g.fillStyle='#1273c4';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*1.2);g.lineTo(x,y+s*1.2);g.fill();g.restore()};
 g.textAlign='center';g.fillStyle='#fff';arms(100,326,54);g.fillStyle='#fff';g.font=`700 64px ${F}`;g.fillText(car,128,434);arms(290,334,92);g.fillStyle='#fff';g.textAlign='left';g.font=`700 104px ${F}`;g.fillText('VBZ',412,396);g.font=`700 72px ${F}`;g.fillText(car,690,396);
 g.fillStyle='#0a50a6';g.textAlign='center';g.font=`700 120px ${F}`;g.fillText('VBZ',512,562);
 const mk=q=>{const t=new THREE.CanvasTexture(q);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
 const m=new THREE.MeshStandardMaterial({map:mk(c),alphaTest:.4,roughness:.45,emissive:'#ffffff',emissiveMap:mk(e),emissiveIntensity:1.1,polygonOffset:true,polygonOffsetFactor:-2});sheets.set(k,m);return m}

function make(kit,name,variant=0){G3=kit.THREE;const w=name.slice(-1),T=tools(kit),{B,patch,side,rod}=T,R=kit.rng('flexity'+w),h=LEN[w]/2;
 const D=(s,z0,z1,y0,y1,uv)=>patch(side(s,.01),z0,z1,1,V(y0),V(y1),2,0,0,{uv,mirror:s>0});
 const pick=a=>a[R()*a.length|0],seats=(s,list,o=.3)=>{for(const z of list){seat(T,s*.92,.36,z);if(s<0)seat(T,s*.46,.36,z);if(R()<o)person(T,s*.92,.8,z,pick(['#7a2f36','#2f4d42','#c7b38a','#39404f','#6d6a75']),pick(['#d6a583','#8a5a3e','#c28e6c']),pick(['#2a201b','#6b4a2c','#b9b2a6']))}};
 const poles=(...q)=>{for(const[x,z]of q)rod([x,.36,z],[x,2.6,z],.018,YEL)};
 const common=(z0,z1)=>{const l=z1-z0,m=(z0+z1)/2;B.box(0,.22,m,2.24,.13,l,'#4d555a','inside').box(0,2.64,m,2.2,.04,l,'#eeeeea','inside');for(const s of[-1,1]){B.box(s*.5,2.61,m,.12,.03,l-.2,'#fff3d8','light');rod([s*.72,2.12,z0+.1],[s*.72,2.12,z1-.1],.014,YEL)}};
 const wide=()=>[270,320,700,140];
 if(w==='a'||w==='d'){const q=w==='a'?1:-1,M=l=>l.map(o=>q>0?o:[-o[1],-o[0],o[2]]),zb=-2.15,E=q>0?[zb,3.45]:[-3.45,-zb],bz=q>0?[.1,2.6]:[-2.6,-.1];
  flank(T,1,...E,M([[-2.08,-1.2,'door'],[-1.12,.35,'win'],[.43,1.88,'win'],[1.96,3.38,'win']]),bz);flank(T,-1,...E,M([[-2.08,-1.2,'win'],[-1.12,.35,'win'],[.43,1.88,'win'],[1.96,3.38,'win']]),bz);
  nose(T,-q,zb*q);common(...E);bellows(T,3.45*q,q,.3);bogie(T,1.35*q);seats(-1,[-1.1,-.3,.5,1.3,2.1,2.9].map(z=>z*q));seats(1,[-.6,.3,1.1,1.9,2.7].map(z=>z*q));poles([.3,-1.65*q],[.1,-.9*q]);
  roof(T,...E,[[-1.1*q,1.4,1.5,.16,1],[1*q,1.3,1.7,.2],[2.65*q,1.2,1,.14]]);
  D(1,...(q>0?[-1.05,.25]:[-.25,1.05]),2.24,2.44,[170,160,854,150]);D(-1,...(q>0?[-1.05,-.82]:[.82,1.05]),2.22,2.44,[0,160,160,150]);for(const s of[-1,1])D(s,...(q>0?[.45,1.85]:[-1.85,-.45]),.6,.86,wide())}
 else if(w==='b'){const o=[[-2.88,-1.55,'door'],[-1.47,-.04,'win'],[.04,1.47,'win'],[1.55,2.88,'door']];flank(T,1,-2.95,2.95,o);flank(T,-1,-2.95,2.95,[[-2.88,-1.47,'win'],[-1.39,-.04,'win'],[.04,1.39,'win'],[1.47,2.88,'win']]);
  common(-2.95,2.95);bellows(T,-2.95,-1,.3);bellows(T,2.95,1,.3);seats(-1,[-2.4,-1.6,-.8,.8,1.6,2.4]);seats(1,[-.95,-.1,.75]);poles([.1,-2.2],[.1,2.2],[.35,-1.35],[.35,1.35]);roof(T,-2.95,2.95,[[-1.6,1.4,1.9,.18,1],[.7,1.2,1.6,.14],[2.2,1.1,.8,.12]]);
  D(1,-1.35,-.1,2.24,2.44,[170,160,854,150])}
 else{const o=[[-1.78,-.04,'win'],[.04,1.78,'win']];for(const s of[-1,1]){flank(T,s,-1.85,1.85,o,[-1.3,1.3]);D(s,-.7,.7,.6,.86,wide());D(s,-1.3,1.3,2.9,3.18,[190,490,644,140])}
  common(-1.85,1.85);bellows(T,-1.85,-1,.25);bellows(T,1.85,1,.25);bogie(T,0);seats(-1,[-1.4,-.6,.5,1.3]);seats(1,[-1.3,-.5,.6,1.4]);if(w==='c'){roof(T,-1.85,1.85,[[-1.35,1.1,.7,.14]]);pantograph(T,.55)}else roof(T,-1.85,1.85,[[-.8,1.4,1.5,.2],[.95,1.3,1.5,.16,1]])}
 inside??=kit.patch(new G3.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.1+uNight*.75);'});
 const g=B.geometries(),parts=['paint','inside',...Object.keys(g).filter(k=>!['paint','inside','pane'].includes(k)),'pane'].filter(k=>g[k]).map(k=>({geometry:g[k],material:k==='inside'?inside:kit.MAT[k]||kit.MAT.matte,mat:k}));
 if(T.dec.pos.length){const d=new G3.BufferGeometry(),A=(n,a,s)=>d.setAttribute(n,new G3.Float32BufferAttribute(a,s));A('position',T.dec.pos,3);A('normal',T.dec.nor,3);A('uv',T.dec.uv,2);const n=LINES.length;parts.push({geometry:d,material:sheet(kit,((variant%n)+n)%n),mat:'sign'})}
 return{parts}}
const S=k=>({model:'tram_flexity_'+k,length:LEN[k]}),n=LINES.length;
export default{id:'tram-flexity',provides:['tram_flexity_a','tram_flexity_b','tram_flexity_c','tram_flexity_d','tram_flexity_e'],variants:{tram_flexity_a:n,tram_flexity_b:n,tram_flexity_c:n,tram_flexity_d:n,tram_flexity_e:n},lines:LINES.map(l=>l.slice(0,2)),
 sets:{tram_flexity:{sections:[S('a'),S('b'),S('c'),S('b'),S('e'),S('b'),S('d')],speed:10}},make};
