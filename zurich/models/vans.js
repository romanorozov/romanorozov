// Post vans, delivery vans, 7.5 t box lorries and the refuse lorry. Bodies and cabs are one smooth skin: for every height a rounded plan
// outline (nose, side, tail), with wheel arches cut out and cells that are paint, plastic or glass. Metres; z runs from the nose (0)
// to the tail (L) in the specs, the front looks towards -z. First part = body paint. `*_off`: the same with the lights out, for parked ones.
const DARK='#15181a',TRIM='#24272a',INNER='#2b2d30',SEAT='#3c4045',STEEL='#b9bfc4',LAMP='#c3d0d8',RED='#b3131b',AMBER='#e88a1c',POST='#ffcc00',ORANGE='#f07a13',WHITE='#ffffff';
const PLATES=['987 412','972 385','964 218','991 067','958 734','983 196','975 540','996 823','949 361','962 905','974 158'];
const PI=Math.PI,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lin=(P,x,k=1)=>{let i=1;while(i<P.length-1&&x>P[i][0])i++;const a=P[i-1],b=P[i];return a[k]+(b[k]-a[k])*clamp((x-a[0])/(b[0]-a[0]),0,1)};
// places in the picture atlas (2048 x 2048): [x,y,w,h]
const AT={side:[[0,900,1020,390],[1026,900,1020,390],[0,1296,1020,390]],rear:[[1026,1296,336,390],[1366,1296,336,390],[1706,1296,336,390]],
 horn:[730,0,330,250],elec:[730,260,640,70],city:[1080,0,960,120],erz:[1080,130,960,110],zuri:[1400,250,300,300],stripe:[730,350,640,80],limit:[1720,250,150,150],sani:[0,1700,1020,250],wood:[1026,1700,1020,250],nr:[1900,250,140,70]};
let mats;
function materials(kit){if(mats)return mats;const{THREE,patch,MAT}=kit,M=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d');g.textBaseline='middle';
 const F='"Helvetica Neue",Arial,sans-serif',T=(s,x,y,px,col,{w=700,a='left',f=F,max}={})=>{g.font=`${w} ${px}px ${f}`;g.textAlign=a;g.fillStyle=col;max?g.fillText(s,x,y,max):g.fillText(s,x,y)};
 const el=(x,y,a,b,col,r=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
 PLATES.forEach((n,i)=>{const y=i*80;for(const[x,w,rear]of[[0,410,1],[420,293,0]]){R(x,y,w,78,'#f4f4f0');g.strokeStyle='#33363a';g.lineWidth=3;g.strokeRect(x+3,y+3,w-6,72);T('ZH·'+n.replace(' ','\u2009'),x+w/2,y+42,rear?70:64,'#101214',{w:600,a:'center',max:w-(rear?136:26)});
  if(rear){R(x+13,y+16,42,48,'#d8232a');R(x+30,y+23,9,34,'#fff');R(x+18,y+35.5,33,9,'#fff');R(x+355,y+16,42,48,'#fff');poly([[x+355,y+16],[x+397,y+64],[x+355,y+64]],'#1d5fae');g.lineWidth=2;g.strokeStyle='#222';g.strokeRect(x+355,y+16,42,48)}}});
 // post horn: one coil, flared bell, mouthpiece and cord
 {const[x,y]=AT.horn;g.save();g.translate(x,y);g.strokeStyle='#17181a';g.lineCap='round';g.lineWidth=21;g.beginPath();g.arc(165,122,72,0,7);g.stroke();g.beginPath();g.moveTo(62,194);g.lineTo(200,194);g.stroke();
  g.fillStyle='#17181a';g.beginPath();g.moveTo(170,183);g.quadraticCurveTo(255,184,304,142);g.lineTo(310,246);g.quadraticCurveTo(255,206,170,205);g.fill();g.lineWidth=11;g.beginPath();g.moveTo(309,140);g.lineTo(315,247);g.stroke();
  R(36,182,18,25,'#17181a');g.lineWidth=7;g.beginPath();g.moveTo(112,70);g.quadraticCurveTo(165,8,218,70);g.stroke();g.restore()}
 T('elektrisch unterwegs',735,297,58,'#17181a',{w:500,max:625});
 T('Stadt Zürich',1085,62,104,'#1c2226',{max:950});T('Entsorgung + Recycling',1085,186,82,'#1c2226',{w:500,max:950});
 // side of a bag, blue print on white
 {const[x,y]=AT.zuri;R(x,y,300,300,'#f7f8f8');T('Züri-',x+150,y+92,88,'#1666ad',{w:800,a:'center'});T('Sack',x+150,y+176,88,'#1666ad',{w:800,a:'center'});R(x+30,y+240,240,10,'#1666ad')}
 {const[x,y,w,h]=AT.stripe;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();R(x,y,w,h,'#f4f4f2');for(let i=-1;i<9;i++)poly([[x+i*80,y+h],[x+i*80+40,y+h],[x+i*80+120,y],[x+i*80+80,y]],'#cf1f26');g.restore()}
 {const[x,y]=AT.limit;el(x+75,y+75,72,72,'#f4f4f2');g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.arc(x+75,y+75,71,0,7);g.stroke();T('80',x+75,y+80,82,'#111',{a:'center'})}
 T('E 17',1970,287,54,'#1c2226',{a:'center'});
 // lorry 1: removals with a marmot
 {const marm=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);el(0,70,62,82,'#8a5a33');el(0,86,40,60,'#d9b27c');el(0,-34,48,44,'#8a5a33');el(-36,-68,14,14,'#6d4526');el(36,-68,14,14,'#6d4526');el(0,-18,30,23,'#e2c092');el(0,-31,11,8,'#26190f');el(-19,-44,6,7,'#17110b');el(19,-44,6,7,'#17110b');R(-7,-10,14,15,'#fff');el(-30,148,28,12,'#5f3c20');el(30,148,28,12,'#5f3c20');R(-52,30,104,66,'#c99a5f');R(-52,30,104,8,'#b18147');R(-9,30,18,66,'#e6cf9c');el(-54,62,13,20,'#7a4e2b');el(54,62,13,20,'#7a4e2b');g.restore()};
  let[x,y,w,h]=AT.side[0];R(x,y,w,h,'#f6f6f3');poly([[x,y+300],[x+w,y+232],[x+w,y+h],[x,y+h]],'#1f5c99');poly([[x,y+286],[x+w,y+218],[x+w,y+230],[x,y+298]],'#f2b52c');marm(x+145,y+165,1.25);T('Zügel-Murmel',x+275,y+105,112,'#1f5c99',{w:800,max:710});T('Umzüge und Lager, von Stock zu Stock',x+280,y+188,40,'#2b3137',{w:500,max:690});T('Zürich-Wiedikon',x+w-40,y+330,54,'#fff',{a:'right'});
  [x,y,w,h]=AT.rear[0];R(x,y,w,h,'#f6f6f3');R(x,y+300,w,90,'#1f5c99');marm(x+168,y+135,.95);T('Zügel-Murmel',x+168,y+346,48,'#fff',{w:800,a:'center',max:310})}
 // lorry 2: vegetables
 {const rueb=(x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);for(const a of[-.5,-.2,.12,.42]){g.save();g.rotate(a);el(0,-92,11,50,'#6fb13a');g.restore()}g.fillStyle='#f0801e';g.beginPath();g.moveTo(-42,-42);g.quadraticCurveTo(0,-72,42,-42);g.quadraticCurveTo(40,40,0,150);g.quadraticCurveTo(-40,40,-42,-42);g.fill();g.strokeStyle='#c9600f';g.lineWidth=5;for(const[a,b,k]of[[-34,-6,-12],[8,34,18],[-24,2,52]]){g.beginPath();g.moveTo(a,k);g.lineTo(b,k+3);g.stroke()}g.restore()};
  let[x,y,w,h]=AT.side[1];R(x,y,w,h,'#2f6b3a');poly([[x,y+330],[x+w,y+330],[x+w,y+h],[x,y+h]],'#25562e');T('Rüebli & Co.',x+50,y+130,128,'#f8f3df',{w:800,f:'Georgia,serif',max:690});T('Gmües und Obscht für d’Stadt',x+54,y+232,50,'#f3c04a',{w:600,max:670});T('Frisch vom Feld, vor sieben am Herd',x+54,y+360,34,'#dfe9d4',{w:500});rueb(x+830,y+178,1.2,.35);rueb(x+930,y+190,1.05,-.25);
  [x,y,w,h]=AT.rear[1];R(x,y,w,h,'#2f6b3a');rueb(x+168,y+165,1,.2);T('Rüebli & Co.',x+168,y+352,54,'#f8f3df',{w:800,a:'center',f:'Georgia,serif',max:310})}
 // lorry 3: drinks
 {const rnd=kit.rng('sprudel'),bub=(x,y,w,h,n)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<n;i++){const a=x+rnd()*w,b=y+h-rnd()**1.7*h,r=6+rnd()*22;g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();g.arc(a,b,r,0,7);g.stroke();el(a-r*.35,b-r*.35,r*.2,r*.2,'#fff')}g.restore()},wave=(x,y,w,h,t,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+t);for(let i=0;i<=40;i++)g.lineTo(x+w*i/40,y+t+Math.sin(i/40*9)*16);g.lineTo(x+w,y+h);g.fill()};
  let[x,y,w,h]=AT.side[2];R(x,y,w,h,'#eef6f8');wave(x,y,w,h,232,'#7cc4d8');wave(x,y,w,h,268,'#1583a6');bub(x,y+215,w,h-215,46);T('Blöterliwasser',x+w/2,y+100,126,'#0f5a78',{w:800,a:'center',max:930});T('Getränke, Harasse, Hauslieferdienst',x+w/2,y+185,44,'#2b3d45',{w:500,a:'center'});
  [x,y,w,h]=AT.rear[2];R(x,y,w,h,'#eef6f8');wave(x,y,w,h,190,'#7cc4d8');wave(x,y,w,h,225,'#1583a6');bub(x,y+170,w,h-170,22);T('Blöterli-',x+168,y+60,68,'#0f5a78',{w:800,a:'center'});T('wasser',x+168,y+126,68,'#0f5a78',{w:800,a:'center'})}
 {const[x,y]=AT.sani;g.fillStyle='#1b78b5';g.beginPath();g.moveTo(x+95,y+18);g.bezierCurveTo(x+120,y+80,x+172,y+110,x+172,y+160);g.arc(x+95,y+160,77,0,PI);g.bezierCurveTo(x+18,y+110,x+70,y+80,x+95,y+18);g.fill();el(x+66,y+170,13,28,'#bfe2f5',.4);T('Tröpfli & Söhn',x+205,y+92,112,'#174a70',{w:800,max:790});T('Sanitär · Heizung · Boiler',x+210,y+190,62,'#30383e',{w:500,max:780})}
 {const[x,y]=AT.wood;g.strokeStyle='#e9c98f';g.lineWidth=13;g.lineCap='round';g.beginPath();for(let i=0;i<=70;i++){const a=i/70*PI*4.6,r=10+i*1.12;g.lineTo(x+105+Math.cos(a)*r,y+125+Math.sin(a)*r)}g.stroke();T('Hobelspan',x+225,y+95,122,'#f3e6cb',{w:700,f:'Georgia,serif',max:770});T('Schreinerei, Zürich-Altstetten',x+230,y+192,54,'#e9c98f',{w:500,max:770})}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 return mats={paint:patch(M({roughness:.27,metalness:.08}),{}),trim:patch(M({roughness:.66}),{}),metal:MAT.metal,
  lamp:patch(M({roughness:.14,metalness:.1}),{emit:'totalEmissiveRadiance+=vColor.rgb*uNight*2.4;'}),off:patch(M({roughness:.14,metalness:.1}),{rough:'roughnessFactor*=1.001;'}),
  beacon:patch(M({roughness:.2}),{emit:'totalEmissiveRadiance+=vColor.rgb*(.25+uNight)*3.*pow(max(0.,sin(uTime*7.+wp.x*2.)),6.);'}),
  deco:patch(M({map:t,roughness:.45,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{}),
  glass:patch(M({roughness:.04,metalness:.35,transparent:true,opacity:.6,depthWrite:false}),{rough:'diffuseColor.a=mix(diffuseColor.a,.95,pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(wn))),3.));'})}}

/** collects triangles per material; everything is mirrored to the other half unless both=false */
function mesher(kit,L){const{THREE}=kit,D={paint:[]},c=new THREE.Color(),Z=z=>z-L/2;
 const add=(mat,col,tris,both=true,uv)=>{c.set(col);const o={col:[c.r,c.g,c.b],p:[],uv:uv?[]:null};tris.forEach((t,i)=>{const[a,b,d]=t,u=b.map((v,k)=>v-a[k]),v=d.map((v,k)=>v-a[k]);if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<2e-6)return;o.p.push(t);if(uv)o.uv.push(uv[i]);if(both)o.p.push([a,d,b].map(q=>[-q[0],q[1],q[2]]))});(D[mat]??=[]).push(o)};
 /** columns front to back, points upwards: faces outwards on the right-hand side (x>0) */
 const sheet=(G,flip)=>{const T=[];for(let i=0;i+1<G.length;i++)for(let j=0;j+1<G[i].length;j++){const a=G[i][j],b=G[i][j+1],d=G[i+1][j+1],e=G[i+1][j];T.push(...(flip?[[a,d,b],[a,e,d]]:[[a,b,d],[a,d,e]]))}return T};
 const away=(T,ref)=>T.map(t=>{const[a,b,d]=t,u=b.map((v,k)=>v-a[k]),v=d.map((v,k)=>v-a[k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];return n.reduce((s,q,k)=>s+q*((a[k]+b[k]+d[k])/3-ref[k]),0)<0?[a,d,b]:t});
 const solid=(g,mat,col,m,both)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);const p=g.attributes.position.array,T=[];for(let i=0;i<p.length;i+=9)T.push([0,3,6].map(k=>[p[i+k],p[i+k+1],p[i+k+2]]));add(mat,col,T,both)};
 const E=(x,y,z,rx=0,ry=0,rz=0,s=[1,1,1])=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,Z(z)),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(...s));
 /** box: x,y,z = centre; off-centre ones are mirrored */
 const box=(x,y,z,w,h,d,col,mat='trim',both=x!==0,rx=0)=>solid(new THREE.BoxGeometry(w,h,d),mat,col,E(x,y,z,rx),both);
 const pod=(x,y,z,w,h,d,col,mat='trim',both=x!==0,a=8,b=6)=>solid(new THREE.SphereGeometry(1,a,b),mat,col,E(x,y,z,0,.2,0,[w/2,h/2,d/2]),both);
 const rod=(x,y,z,r,l,axis,col,mat='metal',both=x!==0,n=8)=>solid(new THREE.CylinderGeometry(r,r,l,n),mat,col,E(x,y,z,axis==='z'?PI/2:0,0,axis==='x'?PI/2:0),both);
 const uvq=([u,v,w,h])=>[[u,v+h],[u+w,v+h],[u+w,v],[u,v]].map(([a,b])=>[a/2048,1-b/2048]);
 /** flat picture facing forwards or backwards */
 const pic=(x,y,z,w,h,back,rect)=>{const s=back?1:-1,p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+s*a*w/2,y+b*h/2,Z(z)]),U=uvq(rect);add('deco',WHITE,[[0,1,2],[0,2,3]].map(i=>i.map(k=>p[k])),false,[[0,1,2],[0,2,3]].map(i=>i.map(k=>U[k])))};
 /** picture on both flanks, readable on each; X(y) = half width there */
 const flank=(z0,z1,y0,y1,rect,X)=>{const N=typeof X==='number'?1:4,[u,v,w,h]=rect;for(const s of[1,-1]){const T=[],V=[];for(let i=0;i<N;i++){const q=(a,j)=>{const y=mix(y0,y1,j/N);return[s*(typeof X==='number'?X:X(y)),y,Z(a?z1:z0)]},t=(a,j)=>[(u+(s>0?1-a:a)*w)/2048,1-(v+h*(1-j/N))/2048];for(const k of[[[0,i],[0,i+1],[1,i+1]],[[0,i],[1,i+1],[1,i]]]){const o=s>0?k:[k[0],k[2],k[1]];T.push(o.map(e=>q(...e)));V.push(o.map(e=>t(...e)))}}add('deco',WHITE,T,false,V)}};
 const plates=(i,yf,zf,yr,zr,xr=0)=>{box(0,yf,zf+.017,.32,.1,.03,DARK);pic(0,yf,zf,.3,.08,false,[420,i*80,293,78]);box(xr,yr,zr-.017,.52,.13,.03,DARK,'trim',false);pic(xr,yr,zr,.5,.11,true,[0,i*80,410,78])};
 /** wheel with its outer face at x=X; twin = two tyres, face set deep */
 const wheel=(X,z,R,w,{twin,rim=STEEL,seg=14}={})=>{const cir=(x,r,k)=>{const a=k/seg*PI*2;return[x,R+r*Math.cos(a),Z(z)+r*Math.sin(a)]},ring=p=>away(sheet(Array.from({length:seg+1},(_,k)=>p.map(([x,r])=>cir(x,r,k)))),[X-w*.5,R,Z(z)]),ri=R*.62,d=twin?.16:.05;
  add('trim','#17181a',ring([[X-.012,ri],[X,R*.84],[X-.03,R],[X-w,R]]));if(twin)add('trim','#131415',ring([[X-w-.05,R*.8],[X-w-.06,R],[X-2*w-.05,R]]));
  add('metal',rim,Array.from({length:seg},(_,k)=>[cir(X-.012,ri,k),cir(X-.012,ri,k+1),cir(X-d,ri*.86,k+1),cir(X-.012,ri,k),cir(X-d,ri*.86,k+1),cir(X-d,ri*.86,k)]).flatMap(q=>[[q[0],q[1],q[2]],[q[3],q[4],q[5]]]).map(t=>away([t],[X-w,R*3*0+t[0][1]*2-R,t[0][2]*2-Z(z)])[0]));
  const face=(a,ra,b,rb,mat,col)=>add(mat,col,away(sheet(Array.from({length:seg+1},(_,k)=>[cir(a,ra,k),cir(b,rb,k)])),[X-3,R,Z(z)]));
  face(X-d,ri*.87,X-d+.03,ri*.45,'metal',rim);face(X-d+.03,ri*.45,X-d+(twin?.1:.04),ri*.36,'metal',rim);face(X-d+(twin?.1:.04),ri*.36,X-d+(twin?.105:.045),0,'trim','#5b6166');
  const N=twin||R>.4?8:6,H=[];for(let k=0;k<N;k++){const a=(k+.5)/N*PI*2,rr=ri*.67,s=ri*.12,x=X-d+.026,y=R+rr*Math.cos(a),zz=Z(z)+rr*Math.sin(a);H.push([[x,y-s,zz-s],[x,y+s,zz-s],[x,y+s,zz+s]],[[x,y-s,zz-s],[x,y+s,zz+s],[x,y-s,zz+s]])}add('trim','#121314',H)};
 const parts=(M,off)=>Object.entries(D).filter(([,l])=>l.some(o=>o.p.length)).map(([k,l])=>{const pos=[],nor=[],col=[],uv=[],V=THREE.Vector3;for(const o of l){const N=[],at=new Map(),key=q=>q.map(v=>Math.round(v*2e3)).join();
   for(const t of o.p){const[a,b,d]=t.map(q=>new V(...q)),n=b.sub(a).cross(d.sub(a)),s=n.length();N.push({n,u:n.clone().divideScalar(s||1)});for(const q of t){const h=key(q);at.has(h)||at.set(h,[]);at.get(h).push(N.length-1)}}
   o.p.forEach((t,i)=>t.forEach((q,e)=>{const s=new V();for(const j of at.get(key(q)))if(N[j].u.dot(N[i].u)>.76)s.add(N[j].n);s.normalize();pos.push(...q);nor.push(s.x,s.y,s.z);col.push(...o.col);uv.push(...(o.uv?o.uv[i][e]:[0,0]))}))}
  const g=new THREE.BufferGeometry(),F=(a,n)=>new THREE.Float32BufferAttribute(a,n);g.setAttribute('position',F(pos,3));g.setAttribute('normal',F(nor,3));g.setAttribute('color',F(col,3));if(k==='deco')g.setAttribute('uv',F(uv,2));
  return{geometry:g,material:M[off&&(k==='lamp'||k==='beacon')?'off':k],mat:k==='glass'?'pane':k}});
 return{Z,add,sheet,away,solid,box,pod,rod,pic,flank,plates,wheel,parts,E}}

/** skin of a van body or a cab. o: F nose z by height, B tail z by height, X half width by height, Df/Dr depth of the corners, rows heights,
 st extra stations along the side, ax wheel centres, R, Ra, cell(a,b,y0,y1) -> 'paint'|'trim'|'glass'; a,b = neighbouring stations */
function skin(M,o){const{Z,add,sheet,away}=M,m=2/2.9,mt=2/4;
 const zs=y=>lin(o.F,y)+o.Df,ze=y=>lin(o.B,y)-o.Dr,arch=z=>{for(const c of o.ax){const d=Math.abs(z-c);if(d<o.Ra)return o.R+Math.sqrt(o.Ra**2-d*d)}return 0};
 const at=(q,y)=>{const w=lin(o.X,y);if(q.f!==undefined){const a=q.f*PI/2;return[w*Math.sin(a)**m,zs(y)-o.Df*Math.max(0,Math.cos(a))**m]}if(q.r!==undefined){const a=q.r*PI/2;return[w*Math.sin(a)**mt,ze(y)+o.Dr*Math.max(0,Math.cos(a))**mt]}return[w,clamp(q.a!==undefined?zs(y)+q.a:q.z,zs(y),ze(y))]};
 const P=(q,y,out=0)=>{if(q.z!==undefined)y=Math.max(y,q.e??0);const[x,z]=at(q,y);if(!out)return[x,y,Z(z)];if(q.f===undefined&&q.r===undefined)return[x+out,y,Z(z)];const k=q.f!==undefined?'f':'r',s=k==='f'?1:-1,a=at({[k]:Math.max(0,q[k]-.02)},y),b=at({[k]:Math.min(1,q[k]+.02)},y),dx=(b[0]-a[0])*s,dz=(b[1]-a[1])*s,l=Math.hypot(dx,dz)||1;return[x+out*dz/l,y,Z(z-out*dx/l)]};
 const S=[0,.25,.45,.62,.8,.9,1].map(f=>({f}));S.push({a:o.aw??.07});const side=o.st.map(z=>({z,e:arch(z)||undefined})),ang=[0,.1,.22,.36,.5,.64,.78,.9,1];
 for(const c of o.ax){side.push({z:c-o.Ra-.001});for(const a of ang)side.push({z:c-o.Ra*Math.cos(a*PI),e:o.R+o.Ra*Math.sin(a*PI)});side.push({z:c+o.Ra+.001})}
 side.sort((a,b)=>a.z-b.z);S.push(...side,{r:1},{r:.86},{r:.5},{r:0});
 const Y=o.rows,bk={},put=(k,T)=>(bk[k]??=[]).push(...T);
 for(let i=0;i+1<S.length;i++)for(let j=0;j+1<Y.length;j++){const a=S[i],b=S[i+1],k=o.cell(a,b,Y[j],Y[j+1]),G=[a,b].map(q=>[P(q,Y[j]),P(q,Y[j+1])]);put(k,sheet(G));if(Y[j]>=o.belt&&k!=='glass'&&Math.min(G[0][0][2],G[1][0][2])<Z(o.back)-.02)put('in',sheet([a,b].map(q=>[P(q,Y[j],-.025),P(q,Y[j+1],-.025)]),true))}
 for(const k in bk)add(k==='in'?'trim':k,k==='paint'?o.paint:k==='glass'?'#26323a':k==='in'?INNER:TRIM,bk[k]);
 const top=Y.at(-1),cap=S.map(q=>P(q,top)),roof=(dy)=>cap.map(p=>[p,[p[0]*.55,top+.03,p[2]],[0,top+.04,p[2]]].map(v=>[v[0],v[1]+dy,v[2]]));add('paint',o.paint,sheet(roof(0)));add('trim','#8d8b86',sheet(cap.filter(p=>p[2]<Z(o.back)+.3).map(p=>[p,[0,p[1],p[2]]].map(v=>[v[0],v[1]-.03,v[2]])),true));
 // wheel wells, floor
 for(const c of o.ax){const rim=side.filter(q=>q.e&&Math.abs(q.z-c)<=o.Ra+.002).map(q=>P(q,0)),lo=Y[0],w=lin(o.X,o.R+o.Ra),xi=w-.42;rim.unshift([w,lo,Z(c-o.Ra)]);rim.push([w,lo,Z(c+o.Ra)]);add('trim','#101112',sheet(rim.map(p=>[p,[xi,p[1],p[2]]]),true));add('trim','#0c0d0e',away(rim.slice(1).map((p,i)=>[[xi,lo,Z(c)],[xi,p[1],p[2]],[xi,rim[i][1],rim[i][2]]]),[-9,o.R,Z(c)]));
  add(o.lip||'trim',o.lip?o.paint:TRIM,sheet(ang.map(a=>[[o.Ra-.004,.018],[o.Ra+.05,.004]].map(([r,x])=>{const y=o.R+r*Math.sin(a*PI);return[lin(o.X,y)+x,y,Z(c-r*Math.cos(a*PI))]}))))}
 add('trim','#0b0c0d',away(sheet([.2,lin(o.B,Y[0])-.05].map(z=>[[lin(o.X,Y[0])-.1,Y[0]+.02,Z(z)],[0,Y[0]+.02,Z(z)]])),[0,9,0]));
 // cab: dashboard, seats, wheel, back wall
 const yb=o.belt,z0=lin(o.F,yb)+o.Df*.6,wi=lin(o.X,yb)-.05,B=M.box;B(0,yb-.12,z0+.22,wi*1.9,.22,.55,DARK);B(0,yb-.62,(z0+o.back)/2,wi*1.95,.04,o.back-z0,'#1a1b1d');B(0,(yb-.6+top-.2)/2,o.back,lin(o.X,top-.2)*2-.07,top-yb+.4,.03,'#4a4d50');
 const sx=wi*.52,sz=o.back-.24;B(sx,yb-.3,sz-.25,.5,.16,.5,SEAT);B(sx,yb+.08,sz,.48,.66,.13,SEAT,'trim',true,-.12);B(sx,yb+.52,sz+.05,.26,.18,.1,SEAT);M.solid(new M.T.TorusGeometry(.2,.017,4,12),'trim',DARK,M.E(-sx,yb+.05,z0+.6,-.75),false);
 /** strip laid on the skin: q = stations, y as numbers or functions of 0..1 */
 const lay=(q,lo,hi,mat,col,out=.007)=>{const f=v=>typeof v==='function'?v:()=>v;lo=f(lo);hi=f(hi);const n=q.length-1;add(mat,col,sheet(q.map((s,i)=>{const a=lo(i/n),b=hi(i/n),ys=[a,...Y.filter(y=>y>a+.01&&y<b-.01),b];return Math.abs(lo(.5)-lo(0))+Math.abs(lo(1)-lo(0))+Math.abs(hi(.5)-hi(0))+Math.abs(hi(1)-hi(0))<.001?ys.map(y=>P(s,y,out)):[P(s,a,out),P(s,(a+b)/2,out),P(s,b,out)]})))};
 const f=(...v)=>v.map(f=>({f})),r=(...v)=>v.map(r=>({r})),zz=(...v)=>v.map(z=>({z}));
 const seam=(z,a,b)=>lay(zz(z,z+.011),a,b,'trim',DARK,.003);
 const wiper=(a,b,y0,y1)=>{const p=s=>{const q=P({f:Math.abs(s)},s===a?y0:y1,.02);return[s<0?-q[0]:q[0],q[1],q[2]]},A=p(a),C=p(b),u=.022;add('trim','#0a0b0c',[[A,[A[0],A[1]+u,A[2]],[C[0],C[1]+u,C[2]]],[A,[C[0],C[1]+u,C[2]],C]].map(t=>away([t],[0,1,9])[0]),false)};
 return{P,lay,seam,wiper,f,r,zz,X:y=>lin(o.X,y)}}

/** panel van. H roof height; low vans have a lower windscreen */
function van(kit,s){const L=s.L,H=s.H,M=mesher(kit,L);M.T=kit.THREE;const{box,pod}=M,W=s.W/2,wt=H>2.2?1.98:1.66,b=1.16,z1=2.12,R=.345,ax=[1.0,1.0+s.wb],hi=H>2.2;
 const F=[[.2,.1],[.3,.02],[.45,0],[.68,.015],[.86,.07],[.98,.17],[1.07,.38],[1.16,.66],[1.22,.76],[wt,hi?1.5:1.38],[wt+.12,hi?1.65:1.62],[H-.13,hi?2.02:1.78],[H-.05,hi?2.3:2.0],[H,hi?2.65:2.3]];
 const X=[[.2,W-.07],[.32,W-.02],[.55,W],[.9,W],[b,W-.025],[wt,W-.13],[H-.16,W-.19],[H-.06,W-.25],[H,W-.37]],Bk=[[.2,L-.08],[.4,L-.01],[.9,L],[b,L-.01],[H-.16,L-.09],[H,L-.2]];
 const rows=[.2,.32,.45,.68,.77,.86,.98,1.07,b,1.23,mix(1.23,wt,.5),wt,wt+.12,H-.13,H-.05,H],isF=(a,b)=>a.f!==undefined&&b.f!==undefined;
 const S=skin(M,{F,B:Bk,X,Df:.36,Dr:.1,rows,ax,R,Ra:R+.065,st:[z1-.09,z1,mix(z1,L,.5)],belt:b,back:z1+.12,paint:s.paint,aw:.08,cell:(p,q,y0,y1)=>{if(y1<=.33||(y1<=.46&&(isF(p,q)||p.r!==undefined)))return'trim';if(isF(p,q))return y0>=1.22&&y1<=wt+.001&&q.f<=.81?'glass':'paint';if(y0>=b-.001&&y1<=wt+.001&&(p.a!==undefined||p.z!==undefined)&&q.z!==undefined&&q.z<=z1-.08&&p.f===undefined)return'glass';return'paint'}});
 const{lay,seam,f,r,zz,P,wiper}=S;
 lay(f(0,.25,.45,.62,.8,.9,1),1.16,1.225,'trim',DARK,.006);                                       // foot of the windscreen
 lay(f(.8,.9,1),b,wt,'trim',DARK,.003);lay(zz(z1-.09,z1),b,wt,'trim',DARK,.004);
 // face: grille, lamps, fog lamps
 lay(f(0,.25,.42),.7,.86,'trim',DARK,.008);for(const y of[.735,.79,.845])lay(f(0,.22,.4),y,y+.014,'metal','#8b9297',.014);lay(f(0,.25,.45),.36,.5,'trim',DARK,.008);
 lay(f(.5,.62,.8,.92),q=>.72+.05*q,q=>.9+.09*q,'off','#20262b',.01);lay(f(.53,.62,.7),q=>.75+.02*q,q=>.88+.03*q,'lamp',LAMP,.017);lay(f(.73,.8,.86),q=>.785,q=>.92+.02*q,'lamp',LAMP,.017);lay(f(.52,.62,.8,.91),q=>.727+.05*q,q=>.742+.05*q,'lamp',WHITE,.02);lay(f(.6,.75),.4,.47,'lamp','#aeb9bf',.01);
 // flanks: rub strip, doors, sliding door rail, handles, markers
 const a0=ax[0]+R+.12,a1=ax[1]-R-.12,yt=wt+.03;lay(zz(a0,a1),.6,.69,'trim',TRIM,.018);lay(zz(ax[1]+R+.12,L-.16),.6,.69,'trim',TRIM,.018);
 seam(a0+.02,.34,.6);seam(a0+.02,.69,b);seam(z1,.34,yt);const sd=Math.min(z1+1.22,a1+.3);seam(sd,.79,yt+.05);lay(zz(z1,sd),yt+.05,yt+.062,'trim',DARK,.003);lay(zz(sd,L-.34),1.13,1.165,'trim',DARK,.006);
 for(const z of[z1-.17,z1+.17])box(S.X(1.02)+.014,1.02,z,.03,.032,.2,TRIM);for(const z of[z1+.35,L-.3])lay(zz(z,z+.07),.5,.53,'lamp',AMBER,.008);
 // tail: tall lamps, two doors, handle, step
 lay(r(.97,.86,.62),.8,1.36,'lamp',RED,.012);lay(r(.95,.86,.66),1.17,1.25,'off',AMBER,.018);lay(r(.95,.86,.66),1.05,1.13,'off','#e4e2dc',.018);
 lay([{r:.00006},{r:0}],.5,H-.12,'trim',DARK,.006);lay(r(.52,.5),.5,H-.14,'trim',DARK,.006);if(s.glass)lay(r(.46,.3,.08),1.3,wt,'off','#1a2126',.008);
 box(0,.42,L+.03,W*1.7,.09,.12,TRIM);box(.09,1.0,L+.012,.05,.2,.03,DARK,'trim',false);box(0,H-.11,L-.13,.34,.035,.05,RED,'lamp');
 // mirrors
 {const y=1.36,z=lin(F,y)+.62,x=S.X(y);box(x+.05,y-.08,z,.16,.045,.09,DARK);pod(x+.17,y+.04,z-.02,.2,.34,.17,TRIM);box(x+.17,y+.04,z+.062,.14,.26,.012,'#93a5af','metal')}
 wiper(-.42,.05,1.235,1.3);wiper(.02,.5,1.235,1.3);
 for(const z of ax)M.wheel(W-.03,z,R,.23,{rim:s.rim||STEEL});M.plates(s.plate,.56,-.03,.62,L+.03);
 if(s.horn){const zc=mix(z1,L,.5)+.05,y=hi?1.5:1.24;M.flank(zc-.52,zc+.52,y,y+.79*(hi?1:.72),hi?AT.horn:[730,0,330,250].map(v=>v),y=>S.X(y)+.007);if(hi)M.flank(zc-.8,zc+.8,.88,1.055,AT.elec,y=>S.X(y)+.007);M.pic(-W*.45,hi?1.72:1.42,L+.002,.5,.38,true,AT.horn)}
 if(s.sign){const y=1.23,w=2.75,z=z1+.22;M.flank(z,z+w,y,y+w*250/1020,AT[s.sign],y=>S.X(y)+.007)}
 if(s.ladder){const x=W-.4,y=H+.17,za=z1+.55,zb=L-.5;for(const z of[za,mix(za,zb,.5),zb]){box(0,y-.03,z,W*1.62,.035,.05,'#33383c');box(W-.21,y-.12,z,.035,.2,.05,'#33383c')}
  for(const k of[0,.42])box(-x+k,y+.05,(za+zb)/2-.1,.035,.085,zb-za+1,'#c4c9cc','metal',false);for(let i=0;i<13;i++)M.rod(-x+.21,y+.05,za-.48+i*(zb-za+.8)/12,.014,.4,'x','#c4c9cc','metal',false,6);
  M.rod(x-.1,y+.06,(za+zb)/2,.075,zb-za+.3,'z','#d9772a','trim',false,10);M.rod(x-.32,y+.03,(za+zb)/2-.1,.035,zb-za+.7,'z','#8b6a45','trim',false)}
 return M}

/** 7.5 t lorry with a box body */
function lorry(kit,s){const L=7.9,M=mesher(kit,L);M.T=kit.THREE;const{box,pod,rod}=M,W=1.09,R=.4,z0=1.98,ax=[1.14,5.45];
 const F=[[.36,.08],[.48,.01],[.95,0],[1.08,.03],[1.36,.06],[1.44,.08],[2.16,.27],[2.3,.35],[2.44,.55],[2.52,.8]],X=[[.36,W-.04],[.5,W],[1.4,W],[2.16,W-.07],[2.36,W-.11],[2.46,W-.18],[2.52,W-.3]],back=1.74;
 const S=skin(M,{F,B:[[.36,back],[2.3,back],[2.52,back-.08]],X,Df:.27,Dr:.05,rows:[.36,.48,.72,.95,1.08,1.22,1.36,1.44,1.8,2.16,2.3,2.44,2.52],ax:[ax[0]],R,Ra:.5,st:[1.42,1.5],belt:1.35,back:1.62,paint:s.paint,aw:.07,cell:(p,q,y0,y1)=>{if(y1<=.49)return'trim';if(p.f!==undefined&&q.f!==undefined)return y0>=1.43&&y1<=2.17&&q.f<=.81?'glass':'paint';if(y0>=1.35&&y1<=2.17&&p.f===undefined&&q.z!==undefined&&q.z<=1.43)return'glass';return'paint'}});
 const{lay,seam,f,zz}=S;lay(f(0,.25,.45,.62,.8),1.36,1.445,'trim',DARK,.006);lay(f(.8,.9,1),1.4,2.16,'trim',DARK,.003);
 lay(f(0,.25,.5),.99,1.3,'trim',DARK,.008);for(const y of[1.05,1.14,1.23])lay(f(0,.25,.48),y,y+.025,'metal','#7d858a',.02);lay(f(0,.25,.42),.52,.66,'trim',DARK,.008);
 lay(f(.5,.62,.8,.92),.7,.93,'off','#20262b',.01);lay(f(.53,.62,.7),.74,.9,'lamp',LAMP,.018);lay(f(.73,.8),.76,.89,'lamp',LAMP,.018);lay(f(.84,.9),.74,.9,'off',AMBER,.018);
 seam(1.5,1.0,2.24);seam(.42,.6,2.2);box(W+.014,1.24,1.36,.03,.035,.18,DARK);box(W-.06,.44,.5,.16,.05,.34,DARK);
 for(const[y,h]of[[1.95,.42],[1.62,.2]]){box(W+.24,y,.27,.19,h,.08,TRIM);pod(W+.24,y,.235,.19,h*.98,.13,TRIM);box(W+.24,y,.315,.15,h*.76,.012,'#93a5af','metal')}box(W+.1,2.13,.3,.3,.03,.03,DARK);box(W+.1,1.75,.3,.3,.03,.03,DARK);
 S.wiper(-.45,0,1.46,1.53);S.wiper(.03,.5,1.46,1.53);
 // wind deflector
 M.add('paint',s.paint,M.away(M.sheet([[[.8,2.5,M.Z(.75)],[.72,3.1,M.Z(1.6)]],[[0,2.54,M.Z(.68)],[0,3.18,M.Z(1.55)]]]),[0,2.4,3]));M.add('paint',s.paint,M.away([[[.8,2.5,M.Z(.75)],[.72,3.1,M.Z(1.6)],[.84,2.5,M.Z(1.65)]]],[0,2.6,M.Z(1.4)]));
 // box body: floor frame, panels, aluminium edges
 const w=1.23,y0=1.02,y1=3.4,zc=(z0+L)/2,D=L-z0;box(0,(y0+y1)/2,zc,w*2,y1-y0,D,s.box,'paint');
 for(const y of[y0+.04,y1-.03])box(w,y,zc,.03,.09,D+.02,'#c9ced1','metal');for(const z of[z0+.03,L-.03])box(w,(y0+y1)/2,z,.034,y1-y0,.08,'#c9ced1','metal');box(0,y1-.03,L,w*2,.1,.034,'#c9ced1','metal');box(w-.03,(y0+y1)/2,L,.08,y1-y0,.036,'#c9ced1','metal');box(0,y1-.03,z0,w*2,.09,.03,'#c9ced1','metal');
 M.flank(z0+.08,L-.08,y0+.1,y1-.09,AT.side[s.i],w+.006);M.pic(0,(y0+y1)/2+.1,L+.006,2.3,y1-y0-.34,true,AT.rear[s.i]);
 box(0,(y0+y1)/2+.1,L+.01,.018,y1-y0-.3,.014,DARK);for(const x of[.12,.75])rod(x,(y0+y1)/2+.05,L+.03,.016,y1-y0-.3,'y',STEEL);
 M.pic(.95,1.32,L+.014,.24,.24,true,AT.limit);
 // chassis, fuel tank, battery box, side guards, twin wheels, mudguards
 box(.4,.83,4.75,.09,.22,6.1,'#1b1d1f');box(0,.94,zc,w*1.9,.1,D-.1,'#26292b');rod(.82,.66,3.0,.24,.95,'z',STEEL,'metal',true,14);for(const y of[.55,.8])box(w-.06,y,4.1,.03,.09,1.15,STEEL,'metal');
 for(const z of[2.55,4.7,6.6])box(w+.004,1.0,z,.02,.045,.1,AMBER,'lamp');
 M.wheel(W-.02,ax[0],R,.24,{});M.wheel(w-.06,ax[1],R,.23,{twin:true});rod(0,R,ax[1],.07,1.7,'x','#1b1d1f','trim');rod(0,R,ax[1],.17,.4,'x','#1b1d1f','trim');
 M.add('trim','#17191b',(()=>{const G=Array.from({length:8},(_,k)=>{const a=(.08+.84*k/7)*PI,p=[M.Z(ax[1])-.5*Math.cos(a),R+.5*Math.sin(a)];return[[w-.03,p[1],p[0]],[w-.56,p[1],p[0]]]});return[...M.sheet(G),...M.sheet(G,true)]})());
 // tail lift folded under, bumper, lamps
 box(0,.72,L-.1,2.3,.13,.1,'#e9e9e6','paint');M.pic(0,.72,L-.045,2.1,.12,true,AT.stripe);for(const[x,c]of[[1.06,AMBER],[.93,RED],[.8,'#e4e2dc']])box(x,.9,L-.04,.12,.13,.06,c,c===RED?'lamp':'off');box(w-.09,y1-.06,L+.02,.09,.04,.03,RED,'lamp');box(.8,2.545,.86,.09,.05,.06,LAMP,'lamp');
 M.plates(s.plate,.6,-.035,.54,L-.03);return M}

/** refuse lorry: low-entry cab, three axles, white body, orange rear loader with bags in the hopper */
function bin(kit,s){const L=9.5,M=mesher(kit,L);M.T=kit.THREE;const{box,pod,rod,Z}=M,W=1.23,R=.5,ax=[1.72,5.35,6.7],back=2.42;
 const F=[[.3,.1],[.42,.02],[.9,0],[1.12,.02],[1.2,.035],[2.4,.2],[2.56,.27],[2.72,.45],[2.82,.75]],X=[[.3,W-.04],[.42,W],[1.6,W],[2.4,W-.06],[2.62,W-.1],[2.75,W-.18],[2.82,W-.32]];
 const S=skin(M,{F,B:[[.3,back],[2.6,back],[2.82,back-.08]],X,Df:.3,Dr:.05,rows:[.3,.42,.7,.9,1.0,1.12,1.2,1.56,2.0,2.4,2.56,2.72,2.82],ax:[ax[0]],R,Ra:.6,st:[1.0,1.08,1.3,2.0],belt:.99,back:2.2,paint:WHITE,aw:.08,cell:(p,q,y0,y1)=>{if(y1<=.43)return'trim';if(p.f!==undefined&&q.f!==undefined)return y0>=1.19&&y1<=2.41&&q.f<=.81?'glass':'paint';if(p.f===undefined&&q.z!==undefined&&y1<=2.41&&((y0>=.99&&q.z<=1.01)||(y0>=1.55&&p.z>=1.29&&q.z<=2.01)))return'glass';return'paint'}});
 const{lay,seam,f,zz}=S;lay(f(0,.25,.45,.62,.8),1.12,1.205,'trim',DARK,.006);lay(f(.8,.9,1),1.0,2.4,'trim',DARK,.003);lay(zz(1.0,1.08),1,2.4,'trim',DARK,.004);
 lay(f(0,.25,.45,.62,.8,.9,1),.9,1.0,'paint',ORANGE,.009);lay(f(0,.25,.45),.6,.82,'trim',DARK,.008);for(const y of[.66,.74])lay(f(0,.25,.43),y,y+.025,'metal','#8b9297',.016);
 lay(f(.52,.62,.8,.92),.56,.79,'off','#20262b',.01);lay(f(.55,.62,.71),.6,.76,'lamp',LAMP,.018);lay(f(.74,.8),.62,.75,'lamp',LAMP,.018);lay(f(.84,.9),.6,.76,'off',AMBER,.018);
 seam(1.09,.44,2.5);seam(.36,.44,2.5);box(W+.02,1.3,1.13,.03,.7,.03,'#e6b800','trim');
 for(const[y,h]of[[2.1,.46],[1.74,.2]]){box(W+.24,y,.235,.19,h,.08,TRIM);pod(W+.24,y,.2,.19,h*.98,.13,TRIM);box(W+.24,y,.28,.15,h*.76,.012,'#93a5af','metal')}box(W+.1,2.36,.27,.32,.035,.035,DARK);S.wiper(-.45,0,1.22,1.31);S.wiper(.03,.5,1.22,1.31);
 for(const x of[.72]){rod(x,2.92,.95,.075,.13,'y',ORANGE,'beacon',true,10);rod(x,2.85,.95,.09,.04,'y',DARK,'trim',true,10)}
 M.pic(0,1.055,-.022,.62,.078,false,AT.city);M.pic(.72,2.5,.205,.24,.12,false,AT.nr);
 // body: crowned section drawn along the lorry, ribs, orange band
 const sec=[[1.17,1.02],[1.24,1.14],[1.25,1.9],[1.24,2.85],[1.18,3.12],[1.02,3.27],[.5,3.33],[0,3.35]],b0=2.62,b1=7.55,run=(P,a,b,col,mat='paint')=>M.add(mat,col,M.sheet([a,b].map(z=>P.map(p=>[p[0],p[1],Z(z)]))));
 const cap=(P,z,front,col,mat='paint')=>M.add(mat,col,M.away(P.slice(1).map((p,i)=>[[0,P[0][1],Z(z)],[P[i][0],P[i][1],Z(z)],[p[0],p[1],Z(z)]]),[0,2,Z(z)+(front?1:-1)]));
 run(sec,b0,b1,WHITE);cap(sec,b0,true,'#e8e9e8');const out=d=>sec.map(([x,y])=>[x?x+d:0,y+(y>3?d:0)]);for(const z of[b0,4.25,5.9,b1-.1]){run(out(.035),z,z+.1,WHITE);cap(out(.035),z,true,WHITE);cap(out(.035),z+.1,false,WHITE)}
 for(const[a,b]of[[b0+.1,4.25],[4.35,5.9],[6,b1-.1]])run([[1.249,1.2],[1.257,1.42]],a,b,ORANGE);
 M.flank(3.0,5.72,2.42,2.76,AT.city,1.289);M.flank(3.0,5.72,2.04,2.352,AT.erz,1.289);
 // rear loader: cheeks with a notch for the opening, roof, tub, dark inside
 const ch=[[7.55,3.3],[8.35,3.3],[9.18,2.42],[9.18,2.2],[8.3,2.02],[8.3,1.5],[9.3,1.32],[9.42,1.2],[9.36,.78],[8.9,.62],[7.55,.9]],T=kit.THREE;
 {const sh=new T.Shape(ch.map(p=>new T.Vector2(-p[0],p[1]))),g=new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});M.solid(g,'paint',ORANGE,new T.Matrix4().makeRotationY(PI/2).setPosition(1.16,0,-L/2),true)}
 const pl=(pts,col,mat='paint',ref=[0,1.9,Z(8.2)],x=1.165)=>M.add(mat,col,M.away(M.sheet(pts.map(([z,y])=>[[x,y,Z(z)],[0,y,Z(z)]])),ref));
 pl([[7.55,3.28],[8.35,3.28],[9.16,2.42],[9.16,2.2]],ORANGE);pl([[9.3,1.32],[9.41,1.2],[9.35,.78],[8.9,.63],[7.55,.92]],ORANGE,'paint',[0,1.1,Z(8.3)]);
 pl([[9.16,2.2],[8.2,2.6],[7.75,2.5],[7.75,1.05],[8.3,.85],[9.0,.9],[9.3,1.32]],'#3b3e40','trim',[0,1.8,Z(11.5)]);pl([[9.16,2.2],[8.2,2.6],[7.75,2.5],[7.75,1.05],[8.3,.85],[9.0,.9],[9.3,1.32]].map(([z,y])=>[z+(z>8.9?0:.015),y]),'#4a4e50','trim',[0,-40,Z(-60)]);
 M.add('trim','#33373a',M.away([[7.75,2.5],[9.16,2.2],[9.3,1.32],[8.3,.85],[7.75,1.05]].map((p,i,a)=>[a[0],p,a[(i+1)%5]]).slice(1,4).map(t=>t.map(([z,y])=>[1.155,y,Z(z)])),[9,1.7,Z(8.4)]));
 box(0,2.05,8.32,2.3,.5,.08,'#6a7074','metal',false,.35);
 // Züri-Säcke
 const rnd=kit.rng('sack');for(let i=0;i<7;i++){const x=-.93+i*.31,z=8.72+(i%2)*.16,y=1.18+rnd()*.1;pod(x,y,z,.46,.5,.44,'#f3f5f5','trim',false,8,6);M.solid(new T.ConeGeometry(.07,.16,6),'trim','#e6eaea',M.E(x,y+.28,z,rnd()*.4,0,rnd()*.5-.25),false);if(i%2)M.pic(x,y+.07,z+.232,.17,.17,true,AT.zuri)}
 // lift arms for containers, grab rails, footboards, stripes
 for(const x of[.42,.95])box(x,1.12,9.47,.09,.5,.09,'#3a3f43');rod(0,1.3,9.5,.035,2.1,'x',STEEL);for(let i=0;i<9;i++)box(-.96+i*.24,1.35,9.5,.07,.07,.05,'#3a3f43','trim',false);
 rod(1.32,1.75,9.1,.02,.9,'y','#e6b800','trim');for(const y of[1.32,2.18])box(1.28,y,9.1,.1,.03,.03,'#e6b800');box(1.0,.47,9.4,.4,.04,.3,'#4a5054');for(const x of[.86,1.12])box(x,.58,9.27,.04,.24,.04,DARK);
 M.pic(0,1.0,9.41,1.2,.15,true,AT.stripe);for(const x of[1.0])M.pic(x,2.31,9.186,.3,.1,true,AT.stripe),M.pic(-x,2.31,9.186,.3,.1,true,AT.stripe);M.pic(0,2.31,9.186,1.36,.17,true,AT.city);
 for(const[x,c]of[[1.05,RED],[.92,AMBER],[.79,'#e4e2dc']])box(x,.78,9.37,.12,.12,.06,c,c===RED?'lamp':'off');for(const[y,c]of[[2.98,RED]])box(1.02,y,8.72,.12,.12,.06,c,c===RED?'lamp':'off');rod(1.0,3.36,8.0,.07,.13,'y',ORANGE,'beacon',true,10);
 // chassis, tanks, side guard, axles
 box(.42,.86,5.4,.1,.26,6.4,'#1b1d1f');box(0,1.0,5.05,2.2,.06,4.9,'#26292b');rod(.86,.72,3.25,.27,1.1,'z',STEEL,'metal',true,14);box(.92,.7,4.25,.5,.42,.55,'#3a3f43');for(const y of[.5,.8])box(1.2,y,3.75,.03,.09,1.75,STEEL,'metal');for(const z of[2.9,4.6,6.05])box(1.262,1.09,z,.02,.045,.1,AMBER,'lamp');
 M.wheel(W-.02,ax[0],R,.29,{});for(const z of ax.slice(1)){M.wheel(W-.02,z,R,.27,{twin:true});rod(0,R,z,.08,1.6,'x','#1b1d1f','trim');const G=Array.from({length:7},(_,k)=>{const a=(.12+.76*k/6)*PI,p=[Z(z)-.6*Math.cos(a),R+.56*Math.sin(a)];return[[W,p[1],p[0]],[W-.6,p[1],p[0]]]});M.add('trim','#17191b',[...M.sheet(G),...M.sheet(G,true)])}
 M.plates(s.plate,.5,-.04,.7,9.42);return M}

const BIG={L:5.93,W:2.02,H:2.62,wb:3.66},LOW={L:5.14,W:1.93,H:1.93,wb:3.2};
const SPEC={van_post:[{...BIG,paint:POST,horn:1,plate:0},{...LOW,paint:POST,horn:1,plate:1}],
 van:[{...BIG,paint:WHITE,plate:2},{...LOW,paint:'#2a2f35',glass:1,plate:3},{...BIG,paint:WHITE,sign:'sani',ladder:1,glass:1,plate:4},{...BIG,paint:'#23463a',sign:'wood',ladder:1,plate:5},{...LOW,paint:'#b7bdc2',glass:1,plate:6}],
 truck:[{i:0,paint:'#1f5c99',box:'#f2f2ef',plate:7},{i:1,paint:'#f4f4f0',box:'#2f6b3a',plate:8},{i:2,paint:'#1583a6',box:'#eef6f8',plate:9}],bin_lorry:[{plate:10}]};
const MAKE={van_post:van,van,truck:lorry,bin_lorry:bin},names=Object.keys(SPEC);
export default{id:'vans',provides:['van_post','van','truck','bin_lorry','van_post_off','van_off','truck_off'],variants:{van_post:2,van:5,truck:3,bin_lorry:1,van_post_off:2,van_off:5,truck_off:3},
 make(kit,name,v=0){const off=name.endsWith('_off'),n=name.replace('_off',''),S=SPEC[n];return{parts:MAKE[n](kit,S[v%S.length]).parts(materials(kit),off)}}};
