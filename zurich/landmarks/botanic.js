// Botanical Garden of the University of Zurich: the three acrylic domes (1976/77), the pond, a Mediterranean bed and pot garden.
// Circles, radii and heights of the domes and the shore of the pond (27.68 m) are read from the federal surface model swissSURFACE3D (2024).
// Heights in this file are absolute (y:0); x,z are relative to X0,Z0.
import * as THREE from 'three';
const X0=1840,Z0=1650,{sin,cos,PI,hypot,min,max,atan2,sqrt}=Math;
// x,z, radius of the shell, height of its centre, height of the rim, radius of the concrete ring, geodesic detail, bearing of the door
const DOMES=[
 {k:'wet',x:1851.7,z:1667,R:13.5,c:32.9,rim:32.9,ring:14.2,g:32.25,d:5,door:-2.55},
 {k:'dry',x:1858,z:1637.4,R:11.9,c:27.4,rim:31.7,ring:11.9,g:31.2,d:4,door:-1.2},
 {k:'cloud',x:1823,z:1664,R:9.7,c:30.1,rim:32.95,ring:10,g:32.35,d:3,door:2.1}];
const POND=[[1802.3,1609.3],[1804.1,1604.3],[1806.6,1602.8],[1807.7,1597.8],[1802.1,1591.1],[1802.5,1586.6],[1805.2,1581.8],[1806.4,1575.3],[1807.7,1562.9],[1803.6,1558.2],[1799.0,1559.5],[1796.4,1562.6],[1792.7,1562.2],[1791.0,1556.7],[1784.2,1557.3],[1784.9,1569.1],[1791.9,1574.3],[1794.5,1579.5],[1792.2,1588.6],[1794.1,1596.3],[1797.6,1601.5],[1798.9,1609.7],[1800.2,1612.2]]; // shore as mapped; the city's own ground shader paints the water
function materials(kit){const M=kit.MAT;if(M.botPane)return;const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 M.botPane=kit.patch(std({roughness:.07,metalness:.3,envMapIntensity:1.5,transparent:true,depthWrite:false}),{color:'{float f=pow(1.-abs(dot(normalize(wn),normalize(cameraPosition-wp))),2.2);diffuseColor.a=mix(.3,.92,f)+uNight*.06;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,.98),f);}',emit:'totalEmissiveRadiance+=vec3(1.,.66,.28)*uNight*.75;'});
 M.botLeaf=kit.patch(std({roughness:.75,side:THREE.DoubleSide}),{color:'diffuseColor.rgb*=.7+.55*n3(wp*1.7);',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.45)*uNight*2.2;'});
 M.botOut=kit.patch(std({roughness:.85,side:THREE.DoubleSide}),{vert:'transformed.xz+=sin(uTime*1.6+position.yx*1.3+position.zz)*.025*uWind;',color:'diffuseColor.rgb*=.72+.5*n3(wp*2.3);'});
}
const V=(...a)=>new THREE.Vector3(...a);
// ---- plants: each is one list of triangles
const frond=(T,o,a,L,up,drop,w,n)=>{const d=[sin(a),cos(a)],s=[cos(a),-sin(a)],P=t=>[o[0]+d[0]*L*t*(1-.18*t),o[1]+up*t-drop*t*t,o[2]+d[1]*L*t*(1-.18*t)];
 for(let i=0;i<n;i++){const t=.12+.88*i/n,t1=t+.95/n,p=P(t),q=P(min(1,t1)),l=w*sin(PI*min(.96,.18+t*.8));for(const e of[-1,1])T.push(p,q,[q[0]+s[0]*l*e+d[0]*l*.35,q[1]-l*.42,q[2]+s[1]*l*e+d[1]*l*.35])}};
function palm(b,r,x,y,z,h,L,n,col,mat='botLeaf',trunk='#77654c'){const lx=(r()-.5)*h*.12,lz=(r()-.5)*h*.12,T=[];b.tube([[x,y-.3,z],[x+lx*.35,y+h*.5,z+lz*.35],[x+lx,y+h,z+lz]],.1+h*.008,trunk,'matte',6,true);
 for(let i=0;i<n;i++)frond(T,[x+lx,y+h,z+lz],i*2.4+r()*.3,L*(.8+r()*.3),L*(i<n/2?.75:.3)*(.8+r()*.4),L*(.75+r()*.3),L*.24,8);b.face(T,col,mat)}
function paddles(b,r,x,y,z,h,L,n,col,mat='botLeaf'){const T=[];if(h>.4)b.cyl(x,y-.2,z,.13,.08,h+.2,'#7f8a4b','matte',6);for(let i=0;i<n;i++){const a=i*2.4+r(),d=[sin(a),cos(a)],s=[cos(a),-sin(a)],l=L*(.7+r()*.5),u=l*(.5+r()*.6);let A=null;
  for(let k=0;k<=4;k++){const t=k/4,w=l*.17*sin(PI*(.08+.9*t)),p=[x+d[0]*l*t*.8,y+h+u*t-l*.65*t*t,z+d[1]*l*t*.8],B=[[p[0]-s[0]*w,p[1]+w*.4,p[2]-s[1]*w],p,[p[0]+s[0]*w,p[1]+w*.4,p[2]+s[1]*w]];if(A)for(const e of[0,1])T.push(A[e],A[e+1],B[e+1],A[e],B[e+1],B[e]);A=B}}b.face(T,col,mat)}
function bush(b,r,x,y,z,w,h,n,col,s=.3,mat='botLeaf'){const T=[];for(let i=0;i<n;i++){const a=r()*6.28,e=r()*1.5,R=.65+r()*.35,p=V(sin(a)*cos(e)*w*R,sin(e)*h*R,cos(a)*cos(e)*w*R),u=V(p.x+r()-.5,p.y*.6+r()*.8,p.z+r()-.5).normalize(),v=V(-u.z,r()-.5,u.x).normalize();p.add(V(x,y,z));
  const q=(f,g)=>[p.x+u.x*s*f+v.x*s*g,p.y+u.y*s*f+v.y*s*g,p.z+u.z*s*f+v.z*s*g];T.push(q(-1,0),q(0,.45),q(1.1,0),q(-1,0),q(1.1,0),q(0,-.45))}b.face(T,col,mat)}
function agave(b,r,x,y,z,s,col,n=16,mat='botLeaf'){const T=[];for(let i=0;i<n;i++){const a=i*2.4,e=.25+1.1*i/n,d=[sin(a)*cos(e),sin(e),cos(a)*cos(e)],v=[cos(a)*s*.1,0,-sin(a)*s*.1],m=[x+d[0]*s*.4,y+d[1]*s*.4,z+d[2]*s*.4],t=[x+d[0]*s,y+d[1]*s,z+d[2]*s],L=[m[0]-v[0],m[1]+.05*s,m[2]-v[2]],R=[m[0]+v[0],m[1]+.05*s,m[2]+v[2]];T.push([x,y,z],L,m,[x,y,z],m,R,L,t,m,m,t,R)}b.face(T,col,mat)}
function cactus(b,r,x,y,z,h,col='#5f7a4c'){const c=(X,Y,Z,R,H)=>b.lathe(X,Y,Z,[[R*.9,0],[R,H*.3],[R*.95,H*.85],[R*.55,H*.97],[0,H]],col,'botLeaf',8);c(x,y-.1,z,.17+h*.02,h);const n=h>2.5?2+(r()*2|0):0;for(let i=0;i<n;i++){const a=r()*6.28,q=.5+r()*.15,H=h*(.35+r()*.15);b.tube([[x,y+h*.35+i*.3,z],[x+sin(a)*q,y+h*.38+i*.3,z+cos(a)*q]],.12,col,'botLeaf',6);c(x+sin(a)*q,y+h*.35+i*.3,z+cos(a)*q,.14,H)}}
function tree(b,r,x,y,z,h,w,col,trunk,n,s,mat){for(let i=0;i<3;i++){const a=i*2.1+r();b.tube([[x,y-.2,z],[x+sin(a)*w*.15,y+h*.4,z+cos(a)*w*.15],[x+sin(a)*w*.55,y+h*.8,z+cos(a)*w*.55]],.025+h*.011,trunk,'matte',5,false)}bush(b,r,x,y+h*.45,z,w,h*.6,n,col,s,mat)}

// ---- one dome: geodesic net of aluminium tubes with cast nodes, and inside it the curved acrylic panes
function shell(b,D){const g=new THREE.IcosahedronGeometry(1,D.d).attributes.position,cut=D.rim-D.c,rc=sqrt(D.R*D.R-cut*cut),snap=D.R*.45/(D.d+1),x=D.x-X0,z=D.z-Z0,N=new Map(),E=new Map(),pane=[];
 const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.31,.4,.2));
 for(let i=0;i<g.count;i+=3){const P=[0,1,2].map(k=>V().fromBufferAttribute(g,i+k).applyQuaternion(q).multiplyScalar(D.R));if(P.every(p=>p.y<cut+snap))continue;
  for(const p of P)if(p.y<cut+snap){const l=hypot(p.x,p.z);p.set(p.x/l*rc,cut,p.z/l*rc)}
  const K=P.map(p=>p.toArray().map(v=>v.toFixed(1)).join());if(new Set(K).size<3)continue;K.forEach((k,j)=>N.has(k)||N.set(k,P[j]));
  for(let j=0;j<3;j++){const a=K[j],c=K[(j+1)%3],e=a<c?a+'|'+c:c+'|'+a;E.has(e)||E.set(e,[P[j],P[(j+1)%3]])}
  // pane: a gently pillowed triangle, its rim 16 cm inside the tubes
  const n=3,at=(u,v)=>{const w=1-u-v,p=V().addScaledVector(P[0],w).addScaledVector(P[1],u).addScaledVector(P[2],v),f=27*u*v*w;p.multiplyScalar(1-.16/D.R+f*.3/D.R);return p};
  for(let a=0;a<n;a++)for(let c=0;c<n-a;c++){const f=(i,j)=>at(i/n,j/n);pane.push(f(a,c),f(a+1,c),f(a,c+1));if(a+c<n-1)pane.push(f(a+1,c),f(a+1,c+1),f(a,c+1))}}
 b.at(x,D.c,z,0,()=>{for(const[p,o]of E.values()){const d=o.clone().sub(p),l=d.length();b.geo(new THREE.CylinderGeometry(.05,.05,l,5,1,true),'#c3c8ca','paint',new THREE.Matrix4().compose(p.clone().add(o).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)))};
  for(const p of N.values()){const m=p.clone().normalize(),e=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),m),c=new THREE.ConeGeometry(.17,.12,6,1,true);b.geo(c,'#d6d9da','paint',new THREE.Matrix4().compose(p.clone().addScaledVector(m,.045),e,V(1,1,1)))}
  // smooth normals on the panes: half way between sphere and flat
  const G=new THREE.BufferGeometry().setFromPoints(pane);G.computeVertexNormals();const nn=G.attributes.normal;for(let i=0;i<pane.length;i++){const s=pane[i].clone().normalize().multiplyScalar(.75).add(V().fromBufferAttribute(nn,i)).normalize();nn.setXYZ(i,s.x,s.y,s.z)}b.geo(G,'#dfe9e6','botPane')});
 // concrete ring, soil, path inside
 const r=D.ring,h=D.rim-D.g;b.lathe(x,D.g,z,[[r,-3],[r,h-.12],[r-.06,h],[rc-.35,h],[rc-.35,-.2]],'#a5a49c','stone',44);b.cyl(x,D.g-.5,z,rc-.3,rc-.3,.62,'#4a3b2b','matte',40);b.cyl(x,D.g-.4,z,rc*.66,rc*.66,.56,'#a39c8d','stone',36);b.cyl(x,D.g-.4,z,rc*.66-1.5,rc*.66-1.5,.62,'#4a3b2b','matte',36);
 b.torus&&b.at(x,D.rim+.07,z,0,()=>b.torus(0,0,0,rc,.07,'#b9bfc2','paint',56),1,PI/2);
 // glazed porch
 b.at(x,0,z,D.door,()=>{const Z=r+1,y=D.g,F='#8d9598';b.box(0,y-1.5,r-.2,2.7,1.56,3.4,'#a5a49c','stone');for(const e of[-1,1]){b.box(e*1.2,y,Z+.4,.09,2.45,.09,F,'paint');b.box(e*1.2,y,r-1.6,.09,2.45,.09,F,'paint');b.box(e*1.2,y+.1,r-.1,.03,2.3,2.9,'#dfe9e6','botPane');b.box(e*.03,y+.06,Z+.42,.05,2.2,.06,F,'paint');b.box(e*.6,y+.06,Z+.4,1.05,2.2,.03,'#cfe0de','botPane');b.box(e*.14,y+.95,Z+.48,.04,.4,.04,'#e8e8e4','paint')}
  b.box(0,y+2.4,r-.05,2.7,.14,3.3,'#c9cdce','paint');b.box(0,y+2.16,Z+.42,2.4,.07,.08,F,'paint');b.box(0,y+2.36,r-.1,.3,.04,.3,'#ffdca0','glow')})}

function interior(b,kit){const G=['#3f6b2f','#4f7d35','#5d8a3a','#37602f','#6c9440'],pick=r=>G[r()*G.length|0];
 for(const D of DOMES){const r=kit.rng('bot'+D.k),x=D.x-X0,z=D.z-Z0,y=D.g+.15,rc=sqrt(D.R**2-(D.rim-D.c)**2);
  const spot=(lo,hi)=>{const a=r()*6.28,q=lo+(hi-lo)*sqrt(r());return[x+sin(a)*q,z+cos(a)*q]},inn=rc*.66-1.9,out0=rc*.66+.5,out1=rc-1.6;
  if(D.k==='wet'){for(const[a,q,h,L]of[[.3,1.5,8.6,3.3],[2.3,3.6,7.2,3.1],[4.2,3.8,6.6,3],[5.4,5.2,5,2.7],[1.4,5.4,5.6,2.6],[3.2,5.6,4.2,2.4]])palm(b,r,x+sin(a)*q,y,z+cos(a)*q,h,L,15,pick(r));
   for(let i=0;i<7;i++){const[u,v]=spot(1,inn);paddles(b,r,u,y,v,1.6+r()*1.6,2.7,8,'#6f9c3e')}for(let i=0;i<13;i++){const[u,v]=spot(out0,out1);i%3?bush(b,r,u,y,v,1.2,1.7+r(),34,pick(r),.42):paddles(b,r,u,y,v,.3,1.9,8,pick(r))}
   for(let i=0;i<9;i++){const[u,v]=spot(0,inn);bush(b,r,u,y,v,1.4,1.2+r()*1.4,32,pick(r),.4)}tree(b,r,x-2.5,y,z-1,9.2,3,'#4a7434','#6b5d49',190,.5,'botLeaf')}
  else if(D.k==='cloud'){for(const[a,q,h]of[[.5,1.6,4.2],[2.6,2.6,3.4],[4.6,2.4,2.9]])palm(b,r,x+sin(a)*q,y,z+cos(a)*q,h,2.4,18,'#5c8c3c','botLeaf','#3d3226');  // tree ferns
   for(let i=0;i<20;i++){const[u,v]=i<7?spot(0,inn):spot(out0,out1);bush(b,r,u,y,v,.95,1+r()*.9,38,i%6?pick(r):'#a4466a',.3)}for(let i=0;i<5;i++){const[u,v]=spot(0,inn);b.geo(new THREE.DodecahedronGeometry(.6+r()*.4),'#7b7c70','stone',new THREE.Matrix4().makeTranslation(u,y+.2,v))}}
  else{for(let i=0;i<13;i++){const[u,v]=i<6?spot(0,inn):spot(out0,out1);cactus(b,r,u,y,v,i<6?3+r()*2.4:1+r()*1.6,i%3?'#5f7a4c':'#71896a')}
   for(let i=0;i<16;i++){const[u,v]=i<6?spot(0,inn):spot(out0,out1);agave(b,r,u,y,v,.6+r()*.7,['#7d9a86','#6d8a5a','#93a78f'][i%3])}
   tree(b,r,x+1.5,y,z-2,5.2,2.3,'#7f8f4a','#8b7a62',110,.3,'botLeaf');for(let i=0;i<8;i++){const[u,v]=spot(0,inn);b.geo(new THREE.DodecahedronGeometry(.35+r()*.5),'#a08a68','stone',new THREE.Matrix4().makeTranslation(u,y+.1,v))}}
  b.at(x,0,z,0,()=>b.ring(6,rc-.9,()=>{b.cyl(0,D.g,0,.05,.05,.9,'#555','matte',5);b.sphere(0,D.g+1,0,.13,'#ffd89a','glow',6)}))}}

// ---- printed plates share one picture: [Latin, German, family]
const PL=[['Olea europaea','Ölbaum','Oleaceae'],['Lavandula angustifolia','Echter Lavendel','Lamiaceae'],['Cupressus sempervirens','Mittelmeer-Zypresse','Cupressaceae'],['Salvia rosmarinus','Rosmarin','Lamiaceae'],['Cistus albidus','Weissliche Zistrose','Cistaceae'],['Agave americana','Amerikanische Agave','Asparagaceae'],['Citrus limon','Zitrone','Rutaceae'],['Nerium oleander','Oleander','Apocynaceae'],['Laurus nobilis','Lorbeer','Lauraceae'],['Nymphaea alba','Weisse Seerose','Nymphaeaceae'],['Iris pseudacorus','Gelbe Schwertlilie','Iridaceae']];
function plates(b,list,board){const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');g.fillStyle='#f3f1e8';g.fillRect(0,0,1024,1024);
 PL.forEach((p,i)=>{const X=(i%3)*341,Y=(i/3|0)*128;g.strokeStyle='#2f4a36';g.lineWidth=5;g.strokeRect(X+7,Y+7,327,114);g.fillStyle='#1c1f1c';g.textAlign='left';g.font='italic 700 27px Georgia,serif';g.fillText(p[0],X+20,Y+45,300);g.font='24px Arial,sans-serif';g.fillText(p[1],X+20,Y+78,300);g.fillStyle='#5b645c';g.font='19px Arial,sans-serif';g.fillText(p[2],X+20,Y+106,300)});
 g.fillStyle='#23482f';g.fillRect(0,512,1024,512);g.fillStyle='#fff';g.font='700 74px Arial,sans-serif';g.fillText('Botanischer Garten',46,620);g.font='44px Arial,sans-serif';g.fillText('Universität Zürich',46,682);g.fillStyle='#d6e4c8';g.fillRect(46,716,932,4);g.font='700 50px Arial,sans-serif';g.fillText('Schauhäuser',46,790);g.font='42px Arial,sans-serif';g.fillText('Grosse Kuppel: Tropenhaus, Tieflandregenwald',46,850);g.fillText('Bitte Türen schliessen',46,906);g.beginPath();for(let i=0;i<3;i++){const R=[86,64,48][i],X=[850,690,960][i];g.moveTo(X+R,650);g.arc(X,650,R,0,PI,true)}g.lineWidth=6;g.strokeStyle='#d6e4c8';g.stroke();
 const P=[],U=[],Q=(m,w,h,u0,v0,u1,v1)=>{const k=[[-w/2,-h/2,u0,v0],[w/2,-h/2,u1,v0],[w/2,h/2,u1,v1],[-w/2,h/2,u0,v1]];for(const i of[0,1,2,0,2,3]){const p=V(k[i][0],k[i][1],0).applyMatrix4(m);P.push(p.x,p.y,p.z);U.push(k[i][2],k[i][3])}};
 const M=(x,y,z,ry,rx)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,0,'YXZ')),V(1,1,1));
 for(const[i,x,y,z,ry]of list){Q(M(x,y+.5,z,ry,-.6),.34,.13,(i%3)*341/1024,1-((i/3|0)+1)/8,((i%3)*341+341)/1024,1-(i/3|0)/8);b.at(x,y,z,ry,()=>{b.box(0,-.4,-.03,.025,.88,.025,'#4d5350','paint');b.at(0,.49,-.02,0,()=>b.box(0,-.07,0,.36,.15,.012,'#4d5350','paint'),1,-.6)})}
 {const[x,y,z,ry]=board;Q(M(x,y+1.55,z,ry,0),1.8,.9,0,0,1,.5);b.at(x,y,z,ry,()=>{b.box(0,1.06,-.05,1.88,.98,.06,'#4d5350','paint');for(const e of[-.8,.8])b.box(e,-.5,-.1,.07,2.5,.07,'#4d5350','paint')})}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.computeVertexNormals();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(G,new THREE.MeshStandardMaterial({map:t,roughness:.6}));m.receiveShadow=true;return m}

export default{id:'botanic',name:'Botanischer Garten',x:X0,y:0,z:Z0,radius:900,hide:[{id:'9B104B70'},{id:'B0306140'}],
clear:[...DOMES.map(d=>({x:d.x,z:d.z,r:d.ring+2})),{x:1797,z:1592,r:5},{x:1800,z:1577,r:5},{x:1817,z:1649,r:5}],
build(ctx,kit){materials(kit);const b=new kit.Builder(),r=kit.rng('botanic'),summer=ctx.time?.season!=='winter',H=(x,z)=>ctx.world.terrain(x,z),L=[];
 for(const D of DOMES)shell(b,D);interior(b,kit);
 // glazed passage between the two larger domes
 {const A=DOMES[0],B=DOMES[1],a=atan2(B.x-A.x,B.z-A.z),d=hypot(B.x-A.x,B.z-A.z),z0=A.ring-.9,z1=d-B.ring+.9,m=(z0+z1)/2,l=z1-z0;b.at(A.x-X0,0,A.z-Z0,a,()=>{b.box(0,30,m,2.6,2.3,l,'#a5a49c','stone');for(const e of[-1,1]){b.box(e*1.2,32.3,m,.04,2.1,l,'#dfe9e6','botPane');for(let i=0;i<=3;i++)b.box(e*1.2,32.3,z0+l*i/3,.08,2.15,.08,'#8d9598','paint')}b.box(0,34.4,m,2.7,.12,l,'#c9cdce','paint')})}
 // retaining wall on the uphill side, three metres above the service lane
 {const W=[[1867,1648],[1873.4,1670.5],[1868.4,1672.4],[1871.6,1683.5]];for(let i=1;i<W.length;i++){const[p,q]=[W[i-1],W[i]],l=hypot(q[0]-p[0],q[1]-p[1]);b.at((p[0]+q[0])/2-X0,0,(p[1]+q[1])/2-Z0,atan2(q[0]-p[0],q[1]-p[1]),()=>b.box(0,27.5,0,.3,5.05,l+.28,'#a5a49c','stone'))}b.railing(W.map(p=>[p[0]-X0,32.5,p[1]-Z0]),1,'#6d7678')}
 // pond: water, lilies, reeds and yellow flags, shore stones
 {const wy=27.72,S=[];const cv=new THREE.CatmullRomCurve3(POND.map(p=>V(p[0]-X0,0,p[1]-Z0)),true).getPoints(110);
  for(let i=0;i<cv.length-1;i++){const p=cv[i],q=cv[i+1],t=atan2(q.x-p.x,q.z-p.z),s=r();if(i%3===0)b.geo(new THREE.DodecahedronGeometry(.24+s*.2),s>.5?'#8f8d80':'#7c7b70','stone',new THREE.Matrix4().compose(V(p.x,wy-.03,p.z),new THREE.Quaternion().setFromEuler(new THREE.Euler(s,t,0)),V(1,.6,1.5)));
   const n=sin(i*.33)+sin(i*.13+1);if(n>.35){const T=[];for(let k=0;k<11;k++){const x=p.x+(r()-.5)*1.3,z=p.z+(r()-.5)*1.3,h=.7+r()*.9,a=r()*6.28,w=.028;T.push([x-cos(a)*w,wy-.1,z+sin(a)*w],[x+cos(a)*w,wy-.1,z-sin(a)*w],[x+(r()-.5)*.35,wy+h,z+(r()-.5)*.35])}b.face(T,summer?(i%2?'#5f8a3c':'#4d7634'):'#b39d68','botOut');if(summer&&i%2)S.push([p.x+(r()-.5),wy+.95+r()*.3,p.z+(r()-.5)])}}
  if(summer){for(const s of S)b.geo(new THREE.OctahedronGeometry(.075),'#e8c62c','matte',new THREE.Matrix4().makeTranslation(...s));
   for(const[x,z,n]of[[1798.5,1583,26],[1800.5,1566,30],[1799,1598,18]])for(let i=0;i<n;i++){const a=r()*6.28,q=sqrt(r())*2.6,X=x-X0+sin(a)*q,Z=z-Z0+cos(a)*q,w=.17+r()*.14,g=new THREE.CircleGeometry(w,9,.25,5.8).rotateX(-PI/2);b.geo(g.rotateY(r()*6),i%4?'#4b7a3a':'#6a8a44','matte',new THREE.Matrix4().makeTranslation(X,wy+.025+i*.0006,Z));if(i%5===0){b.cone(X+.1,wy+.03,Z,.1,.12,'#fbf3f0','matte',7);b.sphere(X+.1,wy+.11,Z,.035,'#e9c33d','matte',5)}}}
  L.push([9,1802.9,1589.5,PI/2],[10,1804.6,1605.4,.9])}
 // Mediterranean bed: three dry-stone steps below the small dome
 for(let j=0;j<3;j++){const z=1646.6+j*2.1,x0=1813.6-j*1.4,x1=1822.6-j*.3,n=18,C=4,y=H((x0+x1)/2,z)+.3;const st=(x,Z,g,w,d)=>{const h=(y-g+.42)/C;for(let k=0;k<C;k++)b.box(x-X0+(r()-.5)*.05,g-.35+k*h,Z-Z0+(r()-.5)*.05,w*(.9+r()*.12),h-.012,d,['#b5a888','#a3967a','#c2b699','#97896d'][r()*4|0],'stone')};for(const x of[x0+.1,x1-.1])for(let i=0;i<4;i++)st(x,z+.4+i*.42,min(H(x,z+.4+i*.42),y),.3,.42);for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n,g=H(x,z);st(x,z,min(g,y),(x1-x0)/n,.4)}
  b.box((x0+x1)/2-X0,y-1.1,z+1.1-Z0,x1-x0-.1,1.08,1.9,'#8d7c5f','matte');
  for(let i=0;i<8;i++){const x=x0+.7+i*(x1-x0-1.4)/7,Z=z+.75+r()*.5,k=(i+j*3)%5;if(k===0||k===3){bush(b,r,x-X0,y-.05,Z-Z0,.46,.5,95,'#8a9a80',.11,'botOut');if(summer)for(let q=0;q<20;q++){const a=r()*6.28,s=r()*.5;b.box(x-X0+sin(a)*s,y+.4+r()*.2,Z-Z0+cos(a)*s,.022,.13,.022,'#8570b8','matte')}}
   else if(k===1)bush(b,r,x-X0,y-.05,Z-Z0,.5,.65,100,'#56704e',.1,'botOut');else if(k===2)agave(b,r,x-X0,y-.05,Z-Z0,.65,'#8aa39a',14,'botOut');else{bush(b,r,x-X0,y-.05,Z-Z0,.5,.6,95,'#8a9a72',.12,'botOut');if(summer)for(let q=0;q<6;q++)b.sphere(x-X0+(r()-.5)*.8,y+.45+r()*.2,Z-Z0+(r()-.5)*.8,.06,'#d77fa8','matte',5)}
   if(i%3===1)L.push([k===2?5:k===1?3:k===4?4:1,x,z+.36,PI,y])}
  if(j===2)for(const x of[1812.4,1815.1]){b.lathe(x-X0,y-.1,z+1.2-Z0,[[.08,0],[.34,.5],[.42,1.6],[.3,3.4],[0,5]],'#33502f','botOut',9);bush(b,r,x-X0,y+.4,z+1.2-Z0,.46,4,250,'#41603a',.2,'botOut')}
  if(j===1){tree(b,r,1819.4-X0,y,z+1-Z0,3.4,1.35,'#8f9f82','#8a7d68',390,.14,'botOut');L.push([0,1819.4,z+.36,PI,y])}if(j===2)L.push([2,1813.6,z+.36,PI,y])}
 // pots stand out in the warm months only
 if(summer)for(let j=0;j<3;j++)for(let i=0;i<5;i++){const x=1825.5+i*2.3+j*.5,z=1679+j*2.3,y=H(x,z),X=x-X0,Z=z-Z0,k=(i+j*2)%4;b.lathe(X,y-.05,Z,[[.24,0],[.36,.55],[.41,.55],[.41,.66],[.34,.66],[.32,.6],[0,.6]],'#b0633f','matte',9);
  if(k===3){palm(b,r,X,y+.6,Z,1.2,1.1,13,'#6d8f4c','botOut')}else{tree(b,r,X,y+.6,Z,1.7,.6,['#4d7a3a','#5b7f4a','#3f6235'][k],'#7d6a50',110,.14,'botOut');if(k<2)for(let q=0;q<8;q++){const a=q*.8;b.geo(new THREE.OctahedronGeometry(.075),k?'#dd6d92':'#ecc834','matte',new THREE.Matrix4().makeTranslation(X+sin(a)*.55,y+1.6+r()*.5,Z+cos(a)*.55))}}if(j===0&&i%2===0)L.push([[6,7,8][k%3],x-.1,z-.6,PI])}
 // benches by the pond and below the domes
 const bench=(x,z,ry)=>b.at(x-X0,H(x,z),z-Z0,ry,()=>{for(const e of[-.75,.75]){b.box(e,-.2,0,.08,.62,.42,'#55595a','paint');b.box(e,.4,-.22,.08,.45,.06,'#55595a','paint')}for(let i=0;i<4;i++)b.box(0,.42,-.16+i*.12,2,.04,.1,'#8b6a45','wood');for(const y of[.58,.74])b.box(0,y,-.18,2,.1,.035,'#8b6a45','wood')});
 bench(1806.4,1590,-PI/2);bench(1808.4,1575,-PI/2);bench(1833.6,1646,-2.6);
 const board=[1808.6-X0,H(1808.6,1661),1661-Z0,-PI/2];
 const pl=plates(b,L.map(([i,x,z,ry,y])=>[i,x-X0,y??H(x,z),z-Z0,ry]),board),o=b.build();o.traverse(m=>{if(m.isMesh&&(m.material===kit.MAT.botPane)){m.castShadow=false;if(m.material===kit.MAT.botPane)m.renderOrder=3}});o.add(pl);return o}};
