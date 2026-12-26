// Bathers of Zurich: people in swimwear (posed joint by joint on the graphics card, front to -z) and what they bring along:
// dry bags, paddle boards, towels. `Bathers` draws the people; the fleets swim_bag, sup_board, sup_paddle, bath_towel are plain models.
import * as THREE from 'three';
import * as K from '../js/kit.js';
// ps = pose of one copy: [shoulder L,R, spread L,R] [elbow L,R, hip L,R] [knee L,R, legs apart, head back] [waist forward, head turn, arms inward, -]
const POSE=`attribute vec2 kd;attribute mat4 ps;
void rX(inout vec3 p,inout vec3 n,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);p.y+=y;n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rY(inout vec3 p,inout vec3 n,float x,float a){float c=cos(a),s=sin(a);p.x-=x;p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);p.x+=x;n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
void rZ(inout vec3 p,inout vec3 n,vec2 o,float a){float c=cos(a),s=sin(a);p.xy-=o;p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c)+o;n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void pose(inout vec3 p,inout vec3 n){float k=kd.x,y=p.y,q=sign(k);bool R=k>0.;
 if(abs(k)==1.){rX(p,n,.5,smoothstep(.56,.44,y)*(R?ps[2].y:ps[2].x));rX(p,n,.92,R?ps[1].w:ps[1].z);rZ(p,n,vec2(q*.085,.92),q*ps[2].z);}
 else if(abs(k)==2.){rX(p,n,1.13,smoothstep(1.18,1.08,y)*(R?ps[1].y:ps[1].x));rX(p,n,1.395,R?ps[0].y:ps[0].x);rY(p,n,q*.17,q*ps[3].z);rZ(p,n,vec2(q*.17,1.395),q*(R?ps[0].w:ps[0].z));}
 else if(k==3.){rY(p,n,0.,ps[3].y);rX(p,n,1.47,ps[2].w);}
 if(abs(k)!=1.)rX(p,n,.98,-ps[3].x*smoothstep(.88,1.16,abs(k)>1.?1.3:y));}
`;
export const flesh=K.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:.8}),{vhead:POSE+'attribute vec3 suit;varying vec3 vS,vO;varying float vK;vec3 posed;\n',vert:'transformed=posed;vS=suit;vO=position;vK=kd.y;',head:'varying vec3 vS,vO;varying float vK;',
 color:`{int st=int(vK+.5);vec3 c=diffuseColor.rgb,o=vO;if(st==8){o=vec3(o.x/1.22,1.525+(o.y-1.525)/1.22,o.z/1.22);st=6;}float px=max(length(fwidth(o)),.0004),ax=abs(o.x),front=smoothstep(.01,-.02,o.z);
 #define L(d) (1.-smoothstep(0.,px,d))
 if(st==1){c=vS*(.86+.2*n3(o*24.));c=mix(c,vec3(.9),.8*L(abs(ax-.155)-.006)*step(o.y,.88));}
 else if(st==2)c*=.65+.6*n3(vec3(atan(o.x,o.z)*13.,o.y*9.,1.))*n3(o*90.)+.2;
 else if(st>=3&&st<=5){float s=0.;
  if(st==3)s=L(o.y-1.-.01*sin(ax*9.));
  else{float leg=.845+ax*(o.z<0.?.85:.55);s=L(leg-o.y);float neck=1.27+ax*ax*(o.z<0.?7.:3.);
   if(st==4)s*=max(L(o.y-min(neck,1.37)),L(abs(ax-.085)-.013)*step(o.y,1.5));
   else s*=max(L(o.y-.965),max(L(max(abs(o.y-1.275+.02*cos(ax*36.)*front)-.042+.02*(1.-front),-1.)),L(abs(ax-.085)-.008)*step(1.27,o.y)));}
  c*=1.-.13*front*exp(-pow(ax/.008,2.))*step(1.02,o.y)*step(o.y,1.36);c*=1.-.5*front*L(length(vec2(ax,o.y-1.045))-.006);
  if(st==3)c*=1.-.3*front*L(length(vec2(ax-.085,o.y-1.27))-.013);
  c=mix(c,vS*(.88+.16*n3(o*30.)),s);}
 else if(st==6&&o.z<-.02){float y=o.y;vec3 b=c;c*=1.-.22*exp(-pow((ax-.031)/.02,2.)-pow((y-1.645)/.014,2.));c=mix(c,c*vec3(1.08,.78,.74),.55*exp(-pow((ax-.045)/.02,2.)-pow((y-1.598)/.02,2.)));
  float e=length(vec2((ax-.031)/.0135,(y-1.643)/.0066));c=mix(c,vec3(.72,.7,.67),L((e-1.)*.007));c=mix(c,vec3(.05,.04,.035),L(max(length(vec2(ax-.031,y-1.6435))-.0062,(e-1.)*.007)));
  c=mix(c,b*.22,.85*L(max(abs(y-1.667+(ax-.034)*(ax-.034)*16.)-.0034,abs(ax-.034)-.0185)));c=mix(c,b*vec3(.72,.4,.38),.9*L(max(abs(y-1.578-ax*ax*5.)-.005,ax-.025)));}
 else if(st==9)c*=.72+.4*n3(o*70.);
 diffuseColor.rgb=c;}`});
{const f=flesh.onBeforeCompile;flesh.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nposed=position;pose(posed,objectNormal);');s.fragmentShader=s.fragmentShader.replace('*uSnow;diffuseColor.rgb=mix','*0.;diffuseColor.rgb=mix')};flesh.customProgramCacheKey=()=>'bather'}
const shade=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});shade.onBeforeCompile=s=>{s.vertexShader=POSE+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 nn=vec3(0.,1.,0.);pose(transformed,nn);}')};shade.customProgramCacheKey=()=>'bather-shade';

/** one body, standing, arms down. o: skin, hair, suit 0 trunks 1 swimsuit 2 bikini, f, belly, kid, hat, robe, glasses */
function human(o){const P=[],C=[],D=[],I=[],H=o.kid?1.22:1,f=o.f?1:0,bel=o.belly||0,col=new THREE.Color(),SK=o.skin||'#d9a585';
 const loft=(R,n,c,bone,code,top=.01,bot=.01)=>{col.set(c);const base=P.length/3,v=(x,y,z)=>{P.push(x,y,z);C.push(col.r,col.g,col.b);D.push(bone,code)};
  R.forEach(([y,rx,rz=rx,x=0,z=0,tilt=0])=>{for(let i=0;i<n;i++){const a=i/n*6.2832,s=Math.sin(a),k=Math.cos(a);v(x+s*rx,y+k*tilt,z+k*rz)}});
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=base+j*n+i,b=base+j*n+(i+1)%n;I.push(a,b,b+n,a,b+n,a+n)}
  for(const[j,d,h]of[[0,-1,bot],[R.length-1,1,top]]){const q=R[j],m=P.length/3;v(q[3]||0,q[0]+d*h,q[4]||0);for(let i=0;i<n;i++){const a=base+j*n+i,b=base+j*n+(i+1)%n;d>0?I.push(a,b,m):I.push(b,a,m)}}};
 const hd=R=>R.map(([y,rx,rz,x,z,t])=>[1.525+(y-1.525)*H,rx*H,(rz??rx)*H,(x||0)*H,(z||0)*H,(t||0)*H]),suit=3+(o.suit||0),face=o.kid?8:6;
 for(const s of[-1,1]){const X=s*.085;
  loft([[.0,.04,.115,X*1.06,-.045],[.03,.044,.122,X*1.06,-.045],[.06,.038,.09,X*1.04,-.022],[.1,.034,.044,X,.004],[.2,.041,.047,X,.01],[.33,.052,.06,X,.016],[.44,.047,.054,X,.004],[.51,.05,.057,X,-.004],[.62,.06,.067,X,-.002],[.78,.074+f*.004,.083,X,.002],[.88,.078+f*.004,.09,X*.98,.008],[.95,.066,.082,X*.95,.012],[1,.03,.045,X*.8,.01]],9,SK,s,o.suit?suit:0);
  if(!o.suit&&!o.robe)loft([[o.long?.52:.66,.093,.1,X,0],[.8,.09,.1,X,.004],[.93,.082,.1,X*.92,.01],[1,.05,.07,X*.8,.01]],9,'#fff',s,1);
  const ax=s*(.183-f*.014),r=o.kid?.9:f?.88:1.04,arm=o.robe||SK,ac=o.robe?9:0,rb=o.robe?1.45:1;
  loft([[.72,.012,.022,ax,-.012],[.76,.019,.04,ax,-.012],[.83,.02,.038,ax,-.008],[.875,.021,.026,ax,-.002]],7,SK,s*2,0);
  loft([[.87,.023*r*rb,.026*r*rb,ax,0],[1.02,.034*r*rb,.037*r*rb,ax,0],[1.12,.033*r*rb,.037*r*rb,ax,.002],[1.25,.042*r*rb,.047*r*rb,ax,.002],[1.35,.048*r*rb,.056*r*rb,ax-s*.006,.002],[1.42,.044*r*rb,.05*r*rb,ax-s*.014,.002],[1.455,.022*r,.026*r,ax-s*.02,.002]],8,arm,s*2,ac)}
 // trunk
 const w=.136-f*.018+bel*.4,h=.15+f*.014;
 loft([[.835,.05,.055,0,.004],[.87,h*.8,.1,0,.012],[.93,h+.006,.118+bel*.4,0,.01-bel*.2],[1,h-.008,.108+bel*.8,0,.004-bel*.4],[1.09,w,.092+bel,0,-bel*.5],[1.18,w+.012,.098+bel*.8,0,-bel*.35],[1.275,.16-f*.014,.112+f*.016,0,-.004-f*.014],[1.37,.17-f*.018,.092,0,.004],[1.425,.135-f*.014,.07,0,.01],[1.46,.066,.054,0,.012]],14,SK,0,suit);
 if(o.robe){loft([[.42,.235,.2,0,0],[.7,.215,.18,0,.002],[.98,.178,.145,0,0],[1.02,.17,.138,0,0],[1.28,.192,.148,0,-.004],[1.4,.185,.115,0,.004],[1.47,.085,.075,0,.01]],14,o.robe,0,9);loft([[.99,.184,.151,0,0],[1.04,.18,.148,0,0]],14,o.belt||o.robe,0,9)}
 // head
 loft([[1.42,.056-f*.008,.058-f*.006,0,.012],[1.5,.048-f*.005,.05-f*.004,0,.01],[1.57,.047,.05,0,.01]],8,SK,3,0);
 loft(hd([[1.527,.03,.036,0,-.05],[1.548,.052,.066,0,-.022],[1.59,.066,.086,0,-.006],[1.645,.0735,.094,0,0],[1.7,.072,.092,0,.002],[1.74,.045,.06,0,.006]]),12,SK,3,face);
 loft(hd([[1.602,.014,.012,0,-.092],[1.625,.009,.012,0,-.092],[1.652,.005,.006,0,-.09]]),4,SK,3,0);for(const s of[-1,1])loft(hd([[1.615,.007,.012,s*.074,.008],[1.655,.009,.018,s*.077,.01],[1.67,.005,.01,s*.077,.01]]),5,SK,3,0);
 const k=o.hk||'short',hc=o.hair||'#4a3525',hat=o.hat;
 if(k!=='bald')loft(hd([[k==='long'?1.42:k==='bob'?1.54:1.6,.082,.075,0,.03,k==='short'?.03:0],[1.655,.084,.1,0,.012,.05],[1.71,.083,.102,0,.007],[1.752,.052,.068,0,.008]]),12,hc,3,2,.012);
 else loft(hd([[1.6,.0775,.075,0,.027,.01],[1.665,.079,.088,0,.016,.03]]),10,hc,3,2,-.01);
 if(k==='bun'||k==='tail')loft(hd(k==='bun'?[[1.71,.02,.02,0,.08],[1.745,.04,.04,0,.07],[1.785,.022,.022,0,.065]]:[[1.44,.01,.012,0,.125],[1.58,.024,.026,0,.13],[1.69,.02,.022,0,.1]]),7,hc,3,2);
 if(o.beard)loft(hd([[1.52,.034,.04,0,-.05],[1.55,.056,.071,0,-.0225],[1.588,.0685,.089,0,-.0058,-.0]]),12,hc,3,2);
 if(hat==='bobble'){loft(hd([[1.668,.09,.108,0,.006,.012],[1.7,.092,.11,0,.006,.006]]),12,o.hatT||'#f1ece0',3,9);loft(hd([[1.7,.088,.106,0,.006],[1.75,.077,.092,0,.008],[1.79,.04,.046,0,.01]]),12,o.hatC,3,9);loft(hd([[1.785,.018,.018,0,.01],[1.815,.034,.034,0,.01],[1.845,.018,.018,0,.01]]),8,o.hatT||'#f1ece0',3,9)}
 if(hat==='felt')loft(hd([[1.672,.125,.14,0,.004],[1.684,.094,.112,0,.006],[1.76,.07,.085,0,.01],[1.85,.022,.026,0,.02]]),12,o.hatC,3,9,.02);
 if(hat==='cap')loft(hd([[1.625,.0815,.098,0,.01,.042],[1.7,.082,.1,0,.005],[1.748,.052,.066,0,.006]]),12,o.hatC,3,7,.012);
 if(o.glasses)for(const s of[-1,1])loft(hd([[1.63,.013,.004,s*.031,-.094],[1.643,.021,.006,s*.033,-.095],[1.657,.02,.006,s*.033,-.094]]),7,'#15181c',3,7);
 const g=new THREE.BufferGeometry(),A=(n,a,k)=>g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),k));A('position',P,3);A('color',C,3);A('kd',D,2);g.setIndex(I);g.computeVertexNormals();return g}
export const FOLK=[ // size and build
 {size:1.04,hair:'#4a3525',glasses:1},{f:1,suit:1,size:.96,hair:'#8b6238',hk:'tail'},{f:1,suit:2,size:.97,skin:'#a9744f',hair:'#1d1512',hk:'bun'},{kid:1,size:.74,hair:'#c8a266',skin:'#e0ae90'},
 {size:1,belly:.045,hk:'bald',hair:'#c9c5be',skin:'#d8a083'},{f:1,suit:1,size:.95,hair:'#b9b2a8',skin:'#dcaa8f',hat:'cap',hatC:'#e8e4da'},{size:1.05,skin:'#6d432d',hair:'#15100d',long:1},{f:1,suit:2,size:.98,hair:'#c39a5c',hk:'bob',glasses:1},
 {size:1.02,hair:'#6b4a2c',beard:1,skin:'#e0a08a',hat:'bobble',hatC:'#b8322c'},{f:1,suit:1,size:.96,hair:'#7a5533',hk:'long',skin:'#e6ab98',hat:'bobble',hatC:'#e0a52a'},{f:1,size:.96,hair:'#c39a5c',hk:'bob',skin:'#e0a690',robe:'#eeeae0',hat:'felt',hatC:'#a89a80'},{size:1.02,hair:'#8d8a86',beard:1,skin:'#dfa48c',robe:'#5f7f86',belt:'#4d6a70',hat:'felt',hatC:'#7d8a72'}];
export class Bathers{
 constructor(scene,cap=44){this.cap=cap;this.O=new THREE.Object3D();this.O.rotation.order='YXZ';this.V=new THREE.Vector3();this.C=new THREE.Color();this.m=FOLK.map((o,i)=>{const g=human(o),a=(n,z)=>{const q=new THREE.InstancedBufferAttribute(new Float32Array(cap*z),z);q.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,q)};a('ps',16);a('suit',3);const m=new THREE.InstancedMesh(g,flesh,cap);m.count=0;m.visible=m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.customDepthMaterial=shade;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.name='bather'+i;scene.add(m);return m});this.base=FOLK.map(()=>0)}
 /** start again: all, or only behind the ones that keep still */
 begin(all){this.m.forEach((m,i)=>m.count=all?0:this.base[i])}
 keep(){this.base=this.m.map(m=>m.count)}
 /** the point py (and pz) of the standing body comes to lie at x,y,z */
 add(v,x,y,z,ry,rx,rz,py,pz,pose,suit){const m=this.m[v],i=m.count;if(i>=this.cap)return;m.count++;const O=this.O,s=FOLK[v].size;O.rotation.set(rx,ry,rz);O.scale.setScalar(s);const q=this.V.set(0,py*s,pz*s).applyEuler(O.rotation);O.position.set(x-q.x,y-q.y,z-q.z);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.geometry.attributes.ps.array.set(pose,i*16);const c=this.C.set(suit);m.geometry.attributes.suit.setXYZ(i,c.r,c.g,c.b)}
 end(){for(const m of this.m){m.visible=m.count>0;if(m.visible){m.instanceMatrix.needsUpdate=m.geometry.attributes.ps.needsUpdate=m.geometry.attributes.suit.needsUpdate=true}}}
}
const TW=['#d8452f','#f0c537','#2f7fb8','#f4f1e6','#3f9a76'];
export default{id:'river-swimmers',provides:['swim_bag','sup_board','sup_paddle','bath_towel'],variants:{swim_bag:1,sup_board:2,sup_paddle:1,bath_towel:3},make(kit,name,v){const b=new kit.Builder();
 if(name==='swim_bag'){ // roll-top dry bag, lying on the water, the origin at the waterline
  b.at(0,0,0,0,()=>b.lathe(0,-.3,0,[[0,0],[.12,.01],[.17,.07],[.185,.2],[.175,.36],[.12,.5],[.075,.56],[0,.57]],'#ffffff','paint',12),1,Math.PI/2-.12);b.box(0,.06,.3,.2,.035,.07,'#23282c','matte');for(const s of[-1,1])b.tube([[s*.07,.13,-.18],[s*.075,.2,0],[s*.05,.12,.24]],.011,'#23282c','matte',5);b.box(0,.175,-.03,.12,.012,.1,'#f4f1e6','matte')}
 else if(name==='sup_board'){const n=18,L=1.6,o=[];for(let i=0;i<=n;i++){const t=i/n,z=-L+2*L*t,w=.39*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,.04+t*.93))),.5);o.push([w,z])}
  const ol=s=>[...o.map(([w,z])=>[w*s,z*(.97+.03*s)]),...[...o].reverse().map(([w,z])=>[-w*s,z*(.97+.03*s)])];b.prism(ol(1),-.05,.11,'#ffffff','paint');b.prism(ol(.8).map(([x,z])=>[x,z*.62+.25]),.062,.014,v?'#e9e4d4':'#3b4449','matte');for(const s of[-1,1])b.tube([[s*.2,.075,-1.2],[-s*.2,.085,-.8]],.01,'#23282c','matte',4);b.box(0,.07,.1,.05,.03,.2,'#23282c','matte')}
 else if(name==='sup_paddle'){b.cyl(0,.4,0,.014,.014,1.6,'#22272b','metal',6).box(0,1.98,0,.12,.03,.03,'#22272b','matte');b.prism([[-.045,-.012],[-.045,.012],[.045,.012],[.045,-.012]],.32,.12,'#e8622c','paint');b.box(0,0,0,.18,.36,.02,'#e8622c','paint')}
 else{b.box(0,.004,0,.82,.022,1.75,'#ffffff','paint');const d=TW[v*2%5];for(const q of v===1?[-.7,.7]:[-.6,-.36,-.12,.12,.36,.6])b.box(0,.012,q,.825,.02,v===1?.2:.09,d,'matte');if(v===0)b.box(.64,0,-.5,.3,.26,.2,'#2f7fb8','matte').torus(.64,.28,-.5,.09,.012,'#2f7fb8','matte',10);if(v===1){b.cyl(.58,0,-.3,.035,.035,.2,'#8fc6d6','matte',8);b.box(-.58,0,.5,.1,.03,.26,d,'matte').box(-.72,0,.46,.1,.03,.26,d,'matte')}if(v===2)b.sphere(.66,.15,.5,.15,'#f0c537','matte',10).box(-.62,0,-.5,.16,.035,.23,'#f4f1e6','matte')}
 return b}};
