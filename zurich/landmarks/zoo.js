// Zoo Zürich on the Zürichberg: Masoala rainforest hall (120 m, ten steel arches, foil cushions), Kaeng Krachan elephant house
// (timber shell, 271 skylights; measured roof), giraffe house and Lewa savanna, flamingos, the king penguins' winter walk, main entrance.
// x,z here are relative to X0,Z0; heights are relative to Y0.
import * as THREE from 'three';
import {ELE,GIR,HAL} from './zoo-data.js';
import {U} from '../js/kit.js';
import * as A from './zoo-animals.js';
const X0=3091,Z0=-1328,Y0=186.88,{sin,cos,PI,atan2,hypot,sqrt,min,max,abs,floor}=Math;
const AX=atan2(75.5,-97.5),CX=cos(AX),CZ=sin(AX);                      // long axis of the hall, u runs from north-east (-60) to south-west (63)
const uv=(x,z)=>[x*CX+z*CZ,-x*CZ+z*CX];
const PR=[[-48,-1.9],[-43,3.7],[-37,8.6],[-31,12.8],[-25,16.4],[-18,19.2],[-11,21.2],[-4,22.4],[4,22.6],[11,22.2],[18,20.9],[25,18.7],[32,15.8],[38,12.1],[44,7.7],[50,2.7]]; // measured section
const ARC=(n=>{const c=new THREE.CatmullRomCurve3(PR.map(p=>new THREE.Vector3(p[0],p[1],0))),P=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),d=c.getTangentAt(t);P.push({v:p.x,y:p.y,nv:-d.y,ny:d.x})}return P})(32);
const roofAt=v=>{for(let i=1;i<ARC.length;i++)if(ARC[i].v>=v){const a=ARC[i-1],b=ARC[i];return a.y+(b.y-a.y)*(v-a.v)/(b.v-a.v)}return 0};
const VOR=`vec3 vor(vec2 p){vec2 n=floor(p),f=fract(p);vec2 mr,mg;float md=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=.5+.38*sin(6.283*vec2(h31(vec3(n+g,1.)),h31(vec3(n+g,7.))));vec2 r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;id=h31(vec3(n+g,3.));}}md=9.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(i,j),o=.5+.38*sin(6.283*vec2(h31(vec3(n+g,1.)),h31(vec3(n+g,7.))));vec2 r=g+o-f;if(dot(mr-r,mr-r)>.0001)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return vec3(md,id,0.);}`;
function materials(kit){const M=kit.MAT;if(M.zooFoil)return;const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o}),OP={vhead:'varying vec3 op;\n',vert:'op=position;'};
 M.zooFoil=kit.patch(std({roughness:.22,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}),{color:'{float f=1.-abs(dot(normalize(cameraPosition-wp),wn));diffuseColor.a=mix(.5,.93,f);}',emit:'totalEmissiveRadiance+=vec3(.30,.42,.24)*uNight*.2;'});
 M.zooShell=kit.patch(std({roughness:.8}),{head:VOR,color:`vec3 vq=vor(wp.xz/4.2);float sky=step(.3,vq.y)*smoothstep(.13,.15,vq.x),rim=step(.3,vq.y)*smoothstep(.075,.09,vq.x)*(1.-sky);diffuseColor.rgb*=.82+.3*n3(wp*vec3(1.1,.4,1.1));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.29,.27),rim);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.68,.70)*(.8+.3*vq.x),sky);`,emit:'totalEmissiveRadiance+=vec3(1.,.72,.4)*uNight*.2*sky*(.7+.6*vq.x);',rough:'roughnessFactor=mix(roughnessFactor,.15,sky);'});
 M.zooSlat=kit.patch(std({roughness:.8,side:THREE.DoubleSide}),{color:`{float s=(abs(wn.x)>abs(wn.z)?wp.z:wp.x)*2.2,far=clamp(1.-length(wp-cameraPosition)/110.,0.,1.);float g=smoothstep(.55,.62,fract(s))*(1.-smoothstep(.93,1.,fract(s)));diffuseColor.rgb*=.8+.4*h31(vec3(floor(s),2.,5.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.09,.09),g*mix(.4,.9,far));}`,emit:'{float s=(abs(wn.x)>abs(wn.z)?wp.z:wp.x)*2.2;totalEmissiveRadiance+=vec3(1.,.66,.34)*uNight*.13*smoothstep(.55,.62,fract(s));}'});
 M.coat=kit.patch(std({roughness:.85}),{...OP,head:'varying vec3 op;\n'+VOR,color:'{vec3 q=vor(vec2(op.z*3.1+op.x*1.2,op.y*3.1-op.x*.7));diffuseColor.rgb=mix(vec3(.80,.70,.50),diffuseColor.rgb*(.8+.4*q.y),smoothstep(.05,.09,q.x));}'});
 M.stripe=kit.patch(std({roughness:.85}),{...OP,head:'varying vec3 op;',color:'{float k=op.y<.8?op.y*75.:(op.z*62.+op.y*14.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.045,.04),smoothstep(-.1,.35,sin(k)));}'});}
/** measured mesh → geometry in metres, soft normals for roofs */
function survey(D,ix,soft,keep){const P=[],I=[],m=new Map();for(let i=0;i<ix.length;i+=3){const t=[ix[i],ix[i+1],ix[i+2]].map(k=>[D.v[k*3]/10,D.v[k*3+1]/10,D.v[k*3+2]/10]);if(keep&&!keep(t))continue;for(const p of t){const k=soft?p.join():I.length;if(!m.has(k)){m.set(k,P.length/3);P.push(...p)}I.push(m.get(k))}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();return g}
const edges=(D)=>{const E=new Map(),K=k=>D.v.slice(k*3,k*3+3).join();for(let i=0;i<D.r.length;i+=3)for(let e=0;e<3;e++){const a=D.r[i+e],b=D.r[i+(e+1)%3],k=[K(a),K(b)].sort().join('|');E.set(k,E.has(k)?null:[a,b])}return[...E.values()].filter(Boolean).map(q=>q.map(k=>[D.v[k*3]/10,D.v[k*3+1]/10,D.v[k*3+2]/10]))};
/** all lettering shares one texture and one mesh */
function sign(b,str,x,y,z,o){(b.zooSigns??=[]).push({str,o,m:b.m.clone().multiply(new THREE.Matrix4().makeTranslation(x,y,z))})}
function signs(b){const W=1024,c=document.createElement('canvas');c.width=c.height=W;const q=c.getContext('2d'),P=[],T=[],F=64;let y=4;q.textAlign='center';q.textBaseline='middle';
 for(const{str,o,m}of b.zooSigns){const L=str.split('\n');q.font=`${o.weight||700} ${F}px "Helvetica Neue",Arial,sans-serif`;const w=min(W-8,Math.ceil(max(...L.map(l=>q.measureText(l).width))+40)),h=Math.ceil(F*1.3*L.length),k=o.size/(F*.72);
  q.fillStyle=o.bg||o.on||'#2f6b3f';q.fillRect(0,y-3,W,h+6);q.fillStyle=o.color;L.forEach((l,i)=>q.fillText(l,w/2,y+F*1.3*(i+.52),w-20));
  const X=w*k/2,H=h*k/2,v=(a,e,s,t)=>{const p=new THREE.Vector3(a,e,0).applyMatrix4(m);P.push(p.x,p.y,p.z);T.push(s/W,1-t/W)},A1=[-X,-H,0,y+h],B=[X,-H,w,y+h],C=[X,H,w,y],D=[-X,H,0,y];for(const e of[A1,B,C,A1,C,D])v(...e);y+=h+8}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(T),2));g.computeVertexNormals();
 const mt=new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:0});const o=new THREE.Mesh(g,mt);o.name='signs';return o}
function masoala(b,kit,g){const R=kit.rng('masoala'),st='#dfe3e2';
 b.at(0,0,0,-AX,()=>{
  // foil cushions, 30 strips from foot to foot
  const N=30,U0=-60,W=123/N,S=3,P=[],I=[],row=ARC.length,cols=N*S+1;for(let i=0;i<cols;i++){const f=(i%S)/S,bu=.5*sin(PI*f);for(const a of ARC)P.push(U0+i*W/S,a.y+a.ny*bu,a.v+a.nv*bu)}
  for(let i=0;i<cols-1;i++)for(let j=0;j<row-1;j++){const p=i*row+j,q=p+row;I.push(p,p+1,q,q,p+1,q+1)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setIndex(I);G.computeVertexNormals();b.geo(G,'#e9f1ec','zooFoil');
  for(let i=0;i<=N;i++){const u=U0+i*W;for(let j=0;j<row-1;j+=2)A.limb(b,[u,ARC[j].y+.05,ARC[j].v],[u,ARC[j+2].y+.05,ARC[j+2].v],.09,.09,'#c9cfcd','paint',3)}
  // ten Vierendeel arches outside: two chords and posts, no diagonals
  for(let k=0;k<10;k++){const u=-54+k*12.2,o=(a,d)=>[u,a.y+a.ny*d,a.v+a.nv*d];for(let j=0;j<row-1;j++){A.limb(b,o(ARC[j],.75),o(ARC[j+1],.75),.15,.15,st,'paint',5);A.limb(b,o(ARC[j],2.35),o(ARC[j+1],2.35),.17,.17,st,'paint',5)}
   for(let j=0;j<row;j++)A.limb(b,o(ARC[j],.1),o(ARC[j],2.35),.09,.09,st,'paint',4);for(const a of[ARC[0],ARC.at(-1)])b.box(u,-7,a.v,1.5,a.y+7.2,3.2,'#a8a69f','stone')}
  // end walls: glass between slender posts
  for(const[u,s]of[[-59.6,-1],[62.6,1]]){for(let v=-46;v<48;v+=4){const h=roofAt(v),h2=roofAt(v+4),q=[[u,-5,v],[u,-5,v+4],[u,h2,v+4],[u,h,v]];b.face(s>0?q.reverse():q,'#dfeae6','zooFoil');b.box(u,-5,v,.22,h+5,.16,st,'paint')}
   for(const y of[2,7,12,17]){const w=ARC.filter(a=>a.y>y);if(w.length>1)b.box(u,y,(w[0].v+w.at(-1).v)/2,.16,.14,w.at(-1).v-w[0].v,st,'paint')}}
  for(const v of[-48,50])b.box(1.5,-8,v,123,v<0?6.3:10.9,.6,'#9b9a92','stone');
  // the forest
  const leaf=['#1f4420','#2a5324','#386128','#1b3d22','#446d2b'];for(let i=0;i<70;i++){const u=-58+R()*118,v=(i%2?-1:1)*(20+R()*24),r=2+R()*1.8;b.geo(BLOB(),leaf[i%5],'leaf',new THREE.Matrix4().makeScale(r,r*.8,r).setPosition(u,min(roofAt(v)-r-.8,1+R()*3),v))}
  for(let i=0;i<150;i++){const u=-56+R()*114,v=-43+R()*88,top=roofAt(v)-2.5,h=min(top,4+R()*13);if(h<2)continue;const c=leaf[i%5];
   if(i%4===0){A.limb(b,[u,-5,v],[u+R()-.5,h,v],.16,.1,'#6d5f4c','wood',5);for(let k=0;k<9;k++){const a=k/9*6.28+R(),l=2+R();const x=cos(a),z=sin(a),e=.35;b.face([[u,h,v],[u+x*l*.5-z*e,h+.7,v+z*l*.5+x*e],[u+x*l,h-.5,v+z*l],[u+x*l*.5+z*e,h+.7,v+z*l*.5-x*e]],c,'leaf')}}
   else{A.limb(b,[u,-5,v],[u,h-1,v],.2,.12,'#5a4c3b','wood',5);for(let k=0;k<2;k++){const r=2.1+R()*1.7;b.geo(BLOB(),leaf[(i+k)%5],'leaf',new THREE.Matrix4().makeScale(r,r*.75,r).setPosition(u+(R()-.5)*3,h-1-k*1.6,v+(R()-.5)*3))}}}
  // canopy walk between two lattice towers
  for(const u of[-8,14]){for(const[x,z]of[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]])b.box(u+x,-5,z,.14,21,.14,'#8b8f8c','paint');for(let y=-1;y<17;y+=3)b.box(u,y,0,2.8,.12,2.8,'#777b76','paint')}
  b.box(3,12.8,0,20,.12,1.1,'#777b76','paint')});
 // entrance building at the south-west end, measured; its tall end strip is part of the hall
 const low=t=>t.every(p=>p[1]<6.5);b.geo(survey(HAL,HAL.w,false,low),'#8d6b48','zooSlat').geo(survey(HAL,HAL.r,false,low),'#6f716c','matte');
 b.at(-79.9,-2.2,60.75,atan2(-.79,.61),()=>{b.box(0,.2,.08,46,3.1,.12,'#3a4c50','glass');for(let i=0;i<=16;i++)b.box(-23+i*2.875,0,.18,.12,3.5,.14,'#5b4631','wood');b.box(0,3.55,.9,50,.28,2.4,'#5b5d58','paint');sign(b,'MASOALA REGENWALD',0,3.95,2.05,{size:.85,color:'#e9f3d8',bg:'#2c4a31',glow:.8})})}
function elephants(b,kit,g){b.geo(survey(ELE,ELE.w,false),'#94714c','zooSlat').geo(survey(ELE,ELE.r,true),'#7d6a55','zooShell');
 for(const[p,q]of edges(ELE))if(hypot(p[0]-q[0],p[2]-q[2])>.2)A.limb(b,p,q,.34,.34,'#8b8479','paint',6);
 for(const[x,z,r,s,sw,t]of[[-150,-376,1.2,1.05,.6,1],[-144,-383,1.9,1,-.4],[-137.6,-373.6,2.5,.5,.4],[-124,-375,-1.9,.96,.2],[-116,-390.5,1.5,.98,-.7],[-108,-373,-.6,.9,.5]])b.at(x,g(x,z)-.04,z,r,()=>A.elephant(b,{sw,tusk:!!t}),s);
 const R=kit.rng(4);for(let i=0;i<14;i++){const x=-158+i*4.6+R()*2,z=-365.5+R()*1.6,s=.45+R()*.6;b.at(x,g(x,z)-.3,z,R()*6,()=>b.geo(new THREE.DodecahedronGeometry(1,0),'#8b8271','stone',new THREE.Matrix4().makeScale(s*1.4,s,s)))}
 for(const[x,z]of[[-131,-390.5],[-155,-389]]){const y=g(x,z);A.limb(b,[x,y-.3,z],[x+.4,y+4.2,z],.34,.22,'#7a6650','wood');A.limb(b,[x+.2,y+2.6,z],[x+1.6,y+4.5,z+.6],.16,.08,'#7a6650','wood')}}
function lewa(b,kit,g){b.geo(survey(GIR,GIR.w,false),'#a07c52','zooSlat').geo(survey(GIR,GIR.r,true),'#c9d3cf','paint');for(const[p,q]of edges(GIR))A.limb(b,p,q,.2,.2,'#6b5a45','paint',5);
 // artificial baobabs
 const R=kit.rng('lewa');for(const[x,z,s]of[[34,-425,1.15],[-4,-528,1],[-6,-438,.85]])b.at(x,g(x,z)-.4,z,R()*6,()=>{b.lathe(0,0,0,[[2.7,0],[2.1,.8],[1.9,3],[2,5],[1.7,7],[1.1,8.4],[.2,9]],'#9a8468','stone',12);for(let i=0;i<9;i++){const a=i*.7+R()*.3,l=2.4+R()*1.6,x=cos(a),z=sin(a),p=[x*l,8.6+R()*1.4,z*l];A.limb(b,[x*.8,7.2,z*.8],p,.55,.2,'#9a8468','stone',6);for(let k=0;k<3;k++){const e=a+(k-1)*.7,q=[p[0]+cos(e)*1.3,p[1]+.5+R()*.7,p[2]+sin(e)*1.3];A.limb(b,p,q,.17,.05,'#8d785e','stone',4);b.geo(new THREE.IcosahedronGeometry(.6+R()*.3,0),'#6d7f3c','leaf',new THREE.Matrix4().makeScale(1.3,.5,1.3).setPosition(...q))}}},s);
 for(const[x,z,r]of[[86,-409,.9],[80,-411,2.6],[20,-512,1.8]])b.at(x,g(x,z)-.03,z,r,()=>A.rhino(b));
 // chestnut paling along the Klosterfeldweg
 const T=[[150,-358],[117,-385],[99.5,-399],[81,-419.5],[72.8,-429.6],[63.6,-444],[-1,-556],[-20,-587]];for(let i=1;i<T.length;i++){const[a,c]=[T[i-1],T[i]],l=hypot(c[0]-a[0],c[1]-a[1]),n=Math.ceil(l/3);for(let k=0;k<n;k++){const p=[0,1].map(e=>{const t=(k+e)/n,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;return[x,g(x,z),z]});b.box(p[0][0],p[0][1]-.4,p[0][2],.13,1.75,.13,'#75604a','wood');for(const h of[.45,1.15])A.limb(b,[p[0][0],p[0][1]+h,p[0][2]],[p[1][0],p[1][1]+h,p[1][2]],.045,.045,'#8a7358','wood',3)}}
 b.at(77.5,g(77.5,-434)+0,-434,atan2(.86,-.5)-PI/2+PI/2,()=>{for(const x of[-.9,.9])b.box(x,-.3,0,.12,2.3,.12,'#5f4c38','wood');b.box(0,1,.02,1.9,.95,.08,'#6b4a2c','wood');sign(b,'Lewa Savanne',0,1.62,.08,{size:.2,color:'#f3e3bd',on:'#6b4a2c'});sign(b,'Netzgiraffe  ·  Grevyzebra\nBreitmaulnashorn',0,1.25,.08,{size:.1,color:'#f3e3bd',on:'#6b4a2c',weight:500})})}
function flamingos(b,kit,g){const x=-303,z=-122,R=kit.rng('flamingo');   // they wade in the pond that is on the city map
 for(let i=0;i<25;i++){const a=R()*6.28,r=sqrt(R()),X=x+cos(a)*6*r,Z=z+sin(a)*10*r;b.at(X,g(X,Z)-.06,Z,R()*6.28,()=>A.flamingo(b,i),.92+R()*.16)}
 for(let i=0;i<9;i++){const a=i*.7,X=x+cos(a)*(9+R()*2),Z=z+sin(a)*(14+R()*3),y=g(X,Z);for(let k=0;k<16;k++){const e=R()*6.3,q=R()*.7,h=.8+R()*.8,u=X+cos(e)*q,v=Z+sin(e)*q;b.face([[u-.04,y-.2,v],[u+.04,y-.2,v],[u+cos(e)*.3,y+h,v+sin(e)*.3]],'#7d9447','leaf')}}}
function entrance(b,g){const x=-362,z=80.5;b.at(x,g(x,z),z,.5,()=>{const wd='#8a5f38';
  for(const s of[-6.4,-2.2,2.2,6.4])b.box(s,-1.5,0,.34,5.5,.34,wd,'wood');for(const s of[-6.4,6.4])b.box(s,-1.5,-3.4,.34,5.5,.34,wd,'wood');b.box(0,4,-1.6,15,.35,5.6,'#4d5650','paint').box(0,3.95,-1.6,14.6,.06,5.2,wd,'wood');
  sign(b,'ZOO ZÜRICH',0,5.05,.95,{size:1.05,color:'#ffffff',glow:1});b.box(0,4.35,.86,10.2,1.5,.12,'#2f6b3f','paint');
  for(const s of[-4.3,4.3]){b.box(s,-.5,-1.5,2.7,1.55,2.2,wd,'wood').box(s,1.05,-1.5,2.6,1.5,2.1,'#3a4a50','glass').box(s,2.55,-1.5,2.8,.2,2.3,'#4d5650','paint');sign(b,'Kasse',s,2.62,-.33,{size:.24,color:'#fff',bg:'#2f6b3f'})}
  for(const s of[-1.4,0,1.4]){b.box(s,-.3,-1.2,.22,1.3,.7,'#b9bfbd','paint');b.box(s+.45,.75,-1.2,.7,.05,.05,'#b9bfbd','paint')}
  [['MASOALA','#2f7a45'],['LEWA','#c27a2c'],['PANTANAL','#2f7f97'],['KAENG KRACHAN','#8c4a38']].forEach(([t,c],i)=>{const s=[-9.6,-8,8,9.6][i];b.cyl(s,-1.5,1.2,.05,.04,7.7,'#c5cac8','paint',8);b.box(s+.45,2.3,1.2,.75,3.6,.03,c,'matte');b.at(s+.45,4.1,1.23,0,()=>sign(b,t,0,0,0,{size:.3,color:'#fff',on:c}),1,0,PI/2)})})}
// the penguins' round, metres relative to X0,Z0
const WAY=[[-350,18],[-361,21.5],[-375,18.5],[-388,20.5],[-400,18.5],[-414,21],[-416,18],[-400,14.5],[-388,16.5],[-375,14.5],[-362,17]],LEN=WAY.map((p,i)=>{const q=WAY[(i+1)%WAY.length];return hypot(q[0]-p[0],q[1]-p[1])}),TOT=LEN.reduce((a,b)=>a+b,0);
const way=s=>{s=((s%TOT)+TOT)%TOT;let i=0;while(s>LEN[i]){s-=LEN[i];i++}const p=WAY[i],q=WAY[(i+1)%WAY.length],t=s/LEN[i];return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,atan2(q[0]-p[0],q[1]-p[1])]};
const O=new THREE.Object3D();
const BLOB=()=>new THREE.SphereGeometry(1,6,4);
export default{id:'zoo',name:'Zoo Zürich',x:X0,z:Z0,y:Y0,radius:900,
 hide:['B954FD49','AD230E4F','A319D497','0A6EF4EE'].map(id=>({id})),
 clear:[{x:X0-303,z:Z0-128,r:15},{x:X0-362,z:Z0+81,r:9},{x:X0+34,z:Z0-425,r:8},{x:X0-135,z:Z0-375,r:26}],
 open:[[X0-359.5,Z0+85,X0-366.5,Z0+72,1.6]],
 async build(ctx,kit){materials(kit);for(const[x,z]of[[-362,80],[60,-430],[-132,-428]])await ctx.world.exact(X0+x,Z0+z);
  const g=(x,z)=>ctx.world.terrain(X0+x,Z0+z)-Y0,b=new kit.Builder();masoala(b,kit,g);elephants(b,kit,g);lewa(b,kit,g);[[66,-428,.9,1],[69,-424,2.2,1],[60,-421,-.5,.95],[28,-486,2,1],[63,-433,1.6,1],[72,-419,.4,.95],[31,-490,.9,1]].forEach(([x,z,r,s],i)=>b.at(x,g(x,z)-.03,z,r,()=>A.zebra(b,i>3),s));flamingos(b,kit,g);entrance(b,g);
  const G=b.build();G.add(signs(b));const inst=(fn,n)=>{const q=new kit.Builder();fn(q);const o=[];for(const[k,geo]of Object.entries(q.geometries())){const m=new THREE.InstancedMesh(geo,kit.MAT[k],n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.add(m);o.push(m)}return o};
  G.traverse(o=>{if(o.material===kit.MAT.zooFoil){o.castShadow=false;o.renderOrder=2}});
  const put=(L,x,z,r,s=1,rx=0,rz=0,i=0)=>{O.position.set(x,g(x,z),z);O.rotation.set(rx,r,rz,'YXZ');O.scale.setScalar(s);O.updateMatrix();for(const m of L)m.setMatrixAt(i,O.matrix)};
  const gs=[[63,-437.5,2.3,1],[54,-452,1.2,.94],[70,-425,-.7,1.02],[14,-520,1.7,.97],[8,-514,2.6,.6]],gir=inst(A.giraffe,gs.length);
  G.userData.zoo={g,put,gir,gs,pen:inst(A.penguin,13),keep:inst(A.keeper,1),t:0};return G},
 update(dt,ctx,G){const Z=G.userData.zoo;if(!Z)return;const f=ctx.focus,far=(x,z,r)=>hypot(f.x-X0-x,f.z-Z0-z)>r;Z.t+=dt;(Z.sg??=G.getObjectByName('signs')).material.emissiveIntensity=.75*U.night.value;const t=Z.t,first=!Z.done;Z.done=true;
  if(first||!far(30,-470,260)){Z.gs.forEach((q,i)=>Z.put(Z.gir,q[0],q[1],q[2]+.12*sin(t*.13+i*2),q[3],.02*sin(t*.5+i*1.7),0,i));Z.gir.forEach(m=>m.instanceMatrix.needsUpdate=true)}
  if(first||!far(-380,18,200)){const h=ctx.time.hour,walk=ctx.time.season==='winter'&&h>=13&&h<16;  // walk below 10 degrees, starting at half past one
   for(let i=0;i<13;i++){if(walk){const p=way(t*.32-i*.72-(i%3)*.18),s=(i%2-.5)*.75+.15*sin(i*5);Z.put(Z.pen,p[0]+cos(p[2])*s,p[1]-sin(p[2])*s,p[2]+.1*sin(t*2+i),.95+.02*(i%5),.04,.13*sin(t*5.5+i*1.9),i)}
    else{const a=i*2.4,r=.55*sqrt(i+.4);Z.put(Z.pen,-376+cos(a)*r,9+sin(a)*r,a*1.7+.3*sin(t*.3+i),.95+.02*(i%5),0,.02*sin(t*.8+i),i)}}
   const k=walk?way(t*.32+1.8):[-373.2,10.5,-2];Z.put(Z.keep,k[0],k[1],k[2],1,0,walk?.02*sin(t*3):0,0);[...Z.pen,...Z.keep].forEach(m=>m.instanceMatrix.needsUpdate=true)}}};
