// Sechseläutenplatz: loose steel chairs you can nudge with your wheel, red oaks and tulip trees on gravel islands, the 6 m circle of ground jets (summer),
// the market huts round the tree (winter) and, all year at the edge near the opera, the Böögg on his unlit pyre. The quartzite itself is painted by the ground.
// Everything stands on the true terrain, so the content is laid out again when finer heights arrive or the season changes.
const PI=Math.PI,{sin,cos,hypot,atan2,max,min,round,floor}=Math,CX=631,CZ=804;
const JET=[4.2,-55.8],PYRE=[38,30],TREE=[27,-14],FACE=atan2(-.62,-.78);
const ISLES=[[[-27.6,-58.6],[-29.8,-54.5],[-24.4,-53.9],[-23.5,-51.6],[-26.6,-47.2],[-29.5,-42.9],[-25.1,-39.2],[-29.1,-37.3],[-33.7,-42.7],[-31.5,-46],[-34.1,-50.1]],
 [[55,-26.6],[58.2,-24.3],[51.6,-15.8],[47.1,-14.8],[44.7,-22.8],[47.4,-20],[53.4,-18.6],[52,-23.8],[50.5,-29.8],[46.6,-29.8]],
 [[-6.6,15.3],[-5.1,20.2],[-8.6,21.1],[-5.3,24.4],[-2,25.9],[-3.6,29.5],[-.4,31.1]],
 [[.1,-66.1],[-3.9,-68],[-1.1,-70.2],[-7,-73.3],[-8.5,-69.1],[-11.9,-73.4],[-7,-77.4],[-3.1,-76.6],[-.9,-80.4],[5.4,-79.2],[3.8,-75.9],[4.8,-71.4],[6.8,-66.9]]];
const OPEN=[[-20,-33],[2,-47],[30,-46],[40,-31],[41,-8],[60,6],[64,24],[52,44],[30,58],[21,50],[4,12],[-13,-8]];
const PATHS=[[-26,-39,59,91],[-31,46,69,-14],[9,-49,19,106]];   // where people cross
const inside=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const pathD=(x,z)=>min(...PATHS.map(([a,b,c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return hypot(x-a-u*t,z-b-v*t)}));
function hull(P){P=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=Q=>{const o=[];for(const p of Q){while(o.length>1){const a=o.at(-2),b=o.at(-1);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0)break;o.pop()}o.push(p)}o.pop();return o};return[...h(P),...h([...P].reverse())]}
/** soft outline r metres outside a group of trees, as n points round its middle */
function outline(P,r,n=48){const H=hull(P),cx=H.reduce((s,p)=>s+p[0],0)/H.length,cz=H.reduce((s,p)=>s+p[1],0)/H.length,R=[];for(let i=0;i<n;i++){const a=i/n*2*PI,u=sin(a),v=cos(a);R.push(max(...H.map(p=>{const d=(p[0]-cx)*u+(p[1]-cz)*v,q=(p[0]-cx)*v-(p[1]-cz)*u;return Math.abs(q)<r+1?d+Math.sqrt(max(0,(r+1)**2-q*q)):1.5})))}for(let k=0;k<4;k++)R.forEach((_,i)=>R[i]=(R.at(i-1)+R[i]*2+R[(i+1)%n])/4);return{cx,cz,p:R.map((d,i)=>[cx+sin(i/n*2*PI)*d,cz+cos(i/n*2*PI)*d])}}

const COATS=['#8c2f2b','#27425c','#3f5a43','#c89a3c','#2b2d33','#6d4a6b','#b8b2a4','#33658a','#94553a','#d9d3c6'],SKIN=['#e3b594','#c98f68','#8a5a3e','#f0c8a8'],HAIR=['#3a281c','#1d1a19','#a5793f','#8c8781','#6b3d22'];
/** a small figure; o: sit, winter, mug, up (arms in the air) */
function person(b,x,y,z,ry,r,o={}){const pick=L=>L[r()*L.length|0],coat=pick(COATS),leg=pick(['#23272f','#3b4660','#5a5146','#2e2b2a']),skin=pick(SKIN),H=o.sit?.47:.86;b.at(x,y,z,ry,()=>{
 for(const s of[-1,1]){b.tube(o.sit?[[s*.09,H,0],[s*.1,H,.42],[s*.1,.06,.48]]:[[s*.09,H,0],[s*.1,.05,.01]],.068,leg,'matte',5);b.box(s*.1,0,o.sit?.53:.05,.09,.08,.24,'#2a2320')}
 b.lathe(0,H-.08,0,[[.01,0],[.17,.03],[.16,.22],[.19,.42],[.16,.53],[.06,.58],[.05,.66]],coat,'matte',7);const hy=H+.68;b.sphere(0,hy,.01,.108,skin,'matte',8);
 if(o.winter){b.dome(0,hy+.02,0,.122,pick(COATS),'matte',9,1).sphere(0,hy+.16,0,.035,'#eee','matte',4);b.cyl(0,H+.46,0,.125,.1,.11,pick(COATS),'matte',7)}else b.at(0,hy+.015,-.02,0,()=>b.dome(0,0,0,.12,pick(HAIR),'matte',9,.95),1,-.35);
 for(const s of[-1,1]){const h=o.up?[s*.3,H+1,.1]:o.mug&&s>0?[.12,H+.36,.3]:o.sit?[s*.12,H+.1,.32]:[s*.25,H-.05,.05],e=o.up?[s*.3,H+.62,.05]:[s*.27,H+.2,.02];b.tube([[s*.18,H+.44,0],e,h],.05,coat,'matte',4).box(h[0],h[1]-.045,h[2],.075,.09,.075,skin);if(o.mug&&s>0)b.cyl(.12,H+.36,.35,.04,.045,.1,'#a3262a','paint',7)}},o.s||1)}
function chairGeo(kit){const b=new kit.Builder(),c='#8f9797',t=(...p)=>b.tube(p,.011,c,'metal',4);for(const s of[-1,1]){t([s*.2,0,.21],[s*.2,.45,.19],[s*.2,.45,-.19],[s*.215,.84,-.29]);t([s*.205,0,-.27],[s*.2,.45,-.12]);t([s*.2,.64,-.24],[s*.24,.65,.12],[s*.2,.45,.17])}
 b.box(0,.448,.0,.4,.014,.4,'#a4abaa','metal');b.at(0,.6,-.232,0,()=>b.box(0,0,0,.41,.24,.012,'#a4abaa','metal'),1,-.25);return b.geometries().metal}

function pyre(b,kit){const r=kit.rng('boeoegg'),T=kit.THREE,bark=['#6b5038','#7a5c41','#5a4330','#86684a','#745a45'],cut=['#d6b483','#c9a26e','#e0c394','#bf9460'];
 // stacked round wood, cut ends outwards, 7 m wide at the foot and 10 m high
 const N=25,R=k=>3.45*(1-k)**.75+.85*k+.12;b.lathe(0,-.3,0,[[3.25,0],[3.1,1],[2.4,4],[1.5,7.5],[.75,10]],'#2f241b','wood',14);
 for(let k=0;k<N;k++){const y=.2+k*.4,q=R(k/N),n=round(2*PI*q/.42);for(let i=0;i<n;i++){const a=(i+(k&1)*.5)/n*2*PI,o=q+(r()-.5)*.24,w=.185+r()*.035,L=1.1;b.at(sin(a)*o,y,cos(a)*o,a+(r()-.5)*.12,()=>{b.geo(new T.CylinderGeometry(w,w,L,6,1,true),bark[r()*5|0],'wood',new T.Matrix4().makeRotationX(PI/2).setPosition(0,0,-L/2));b.geo(new T.CircleGeometry(w,6),cut[r()*4|0],'wood')})}}
 for(let i=0;i<70;i++){const k=r(),a=r()*2*PI,q=R(k)-.1,y=k*9.6+.3,l=.5+r()*.7;b.at(sin(a)*q,y,cos(a)*q,a,()=>b.tube([[0,0,0],[(r()-.5)*.7,.15+r()*.5,l]],.012+r()*.014,bark[i%5],'wood',3))}
 for(let i=0;i<15;i++){const a=(i+r()*.4)/15*2*PI,h=3.5+r()*2.6,q=R(h/10)+.12;b.tube([[sin(a)*4.05,-.1,cos(a)*4.05],[sin(a)*q,h,cos(a)*q]],.055,bark[i%5],'wood',6)}
 // the Böögg, 3.4 m, on his pole
 b.cyl(0,9.4,0,.13,.1,1.6,'#8a6c4c','wood',8);const W='#f4f3ee',W2='#e9e8e2',K='#1b1a1c';b.at(0,10.1,0,0,()=>{
  const e=(x,y,z,a,c,d,col,s=16)=>b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),col,'matte',new T.Matrix4().makeScale(a,c,d).setPosition(x,y,z));
  for(const s of[-1,1]){b.tube([[s*.3,.55,0],[s*.38,.1,.1]],.2,W2,'matte',10);e(s*.39,.03,.2,.2,.14,.32,K,10)}
  e(0,1.02,0,.72,.74,.66,W,20);e(0,1.68,0,.52,.5,.48,W,18);for(let i=0;i<4;i++){const y=.75+i*.33,z=[.63,.655,.585,.475][i];e(0,y,z,.062,.062,.04,K,8)}
  e(0,2.42,0,.42,.42,.41,W,20);b.at(0,2.02,0,0,()=>b.torus(0,0,0,.36,.09,'#b3262b','matte',18),1,PI/2);b.at(.2,1.98,.36,0,()=>b.box(0,-.62,.06,.17,.66,.05,'#b3262b'),1,.05,.12);
  for(const s of[-1,1])e(s*.15,2.52,.37,.05,.06,.04,K,8);b.at(0,2.41,.38,0,()=>b.cone(0,0,0,.065,.36,'#e0762a','matte',9),1,PI/2);
  b.tube([[-.17,2.27,.36],[-.07,2.22,.4],[.08,2.22,.4],[.17,2.28,.36]],.02,K,'matte',5);
  b.tube([[.1,2.22,.4],[.24,2.13,.6],[.27,2.15,.66]],.02,'#3a2416','wood',6);b.cyl(.27,2.12,.68,.05,.075,.17,'#6b3d1e','wood',9);
  b.at(0,2.7,-.02,.2,()=>{b.cyl(0,0,0,.52,.52,.045,K,'matte',22).cyl(0,.04,0,.33,.37,.56,K,'matte',20).cyl(0,.05,0,.345,.35,.1,'#b3262b','matte',20)},1,-.04,.07);
  // left arm waves, right arm holds the broom
  b.tube([[-.42,1.85,0],[-.85,1.95,.12],[-1.08,2.32,.2]],.15,W,'matte',9);e(-.85,1.95,.12,.15,.15,.15,W,9);e(-1.1,2.4,.21,.17,.19,.17,K,10);
  b.tube([[.42,1.85,0],[.82,1.55,.16],[1,1.5,.42]],.15,W,'matte',9);e(.82,1.55,.16,.15,.15,.15,W,9);e(1.02,1.5,.46,.17,.17,.17,K,10);
  b.at(1.02,.3,.5,0,()=>{b.cyl(0,0,0,.03,.03,2.35,'#a98254','wood',7).cyl(0,2.3,0,.06,.1,.16,'#8a5a33','wood',9);for(let i=0;i<34;i++){const a=i*2.4,q=.05+.22*Math.sqrt(i/34);b.tube([[sin(a)*.05,2.4,cos(a)*.05],[sin(a)*q,3.05+r()*.12,cos(a)*q]],.011,i%3?'#7a5433':'#94683f','wood',3)}},1,0,-.08)})}

function hut(b,r,i,bulb){const w=3,d=2.2,h=2.25,wood=['#8a6340','#7b5636','#966e49','#6f4d31'][i%4],trim='#4a3322';b.box(0,-.35,0,w,.5,d,trim,'mwood').box(0,.15,-d/2+.05,w,h,.09,wood,'mwood');for(const s of[-1,1])b.box(s*(w/2-.045),.15,0,.09,h,d-.02,wood,'mwood').box(s*(w/2-.06),.15,d/2,.13,h,.13,trim,'mwood');
 b.box(0,.15,d/2-.05,w-.1,.88,.09,wood,'mwood').box(0,1.03,d/2+.06,w+.06,.06,.5,'#b48a5d','mwood').box(0,h-.02,d/2+.02,w+.1,.34,.1,trim,'mwood').gable(0,h+.14,0,w,.95,d,'#5a3d28','mwood',.34,wood);
 b.box(0,1.15,-d/2+.13,w-.3,.95,.03,'#8f4f1c','glow').box(0,1.45,-d/2+.24,w-.3,.04,.22,trim,'mwood');const G=[['#a3262a','#d9d3c6','#7a1f22'],['#e2b14a','#d98f2f','#f0d38a'],['#5d3a22','#8a5a33','#c08a55'],['#3f7d5a','#c23b3b','#e8e2d2'],['#6fa0b8','#e8e2d2','#c9a26e']][i%5];
 for(let k=0;k<7;k++){const x=-1.15+k*.38,s=.1+r()*.1;k%2?b.cyl(x,1.09,d/2+.04,s*.8,s*.7,s*1.5,G[k%3],'mmatte',7):b.box(x,1.09,d/2+.05,s*2.2,s*1.1,.24,G[k%3],'mmatte')}for(let k=0;k<6;k++)b.cyl(-1.05+k*.42,1.49,-d/2+.25,.07,.05,.14+r()*.14,G[(k+1)%3],'mmatte',6);
 b.at(0,h-.08,d/2+.2,0,()=>{for(let k=0;k<11;k++){const u=(k-5)/5;b.cone(u*1.6,.24+.09*Math.abs(sin(k*1.57)),.24,.11,.18,k%2?'#2f5a34':'#264c2c','mmatte',4);bulb(u*1.6,.2+.09*Math.abs(sin(k*1.57)),.3,.035)}});for(let k=0;k<8;k++)bulb(-1.6+k*.457,h-.12-.05*(k&1),-d/2-.36,.04)}

function fir(b,r,H,bulb){b.cyl(0,-.3,0,.3,.22,2.2,'#4b3727','mwood',9).cyl(0,-.2,0,1.5,1.5,.75,'#5a3d28','mwood',16);const L=17,G=['#1f4a2c','#255434','#1a4027','#2c5d38'];
 for(let k=0;k<L;k++){const t=k/L,y=1.7+(H-1.9)*t,q=(1-t)**.9*3.9+.22,n=max(9,round(q*9)),up=(H-1.9)/L*1.75,F=[];for(let i=0;i<n;i++){const a=(i+(k%3)/3+r()*.35)/n*2*PI,w=PI/n*1.25,o=q*(.82+r()*.3),dy=-.12*o-r()*.12,m=o*.55;const P=(A,R,Y)=>[sin(A)*R,y+Y,cos(A)*R],top=[0,y+up,0],tip=P(a,o,dy),l=P(a-w,m,up*.18),rr=P(a+w,m,up*.18);F.push(top,l,tip,top,tip,rr,l,rr,tip)}b.face(F,G[k%4],'mfir');
  const m=round(q*5);for(let i=0;i<m;i++){const a=(i+r())/m*2*PI,o=q*.86;bulb(sin(a)*o,y+.03,cos(a)*o,.075);if(i%3===0)b.sphere(sin(a+.2)*o*.96,y-.16,cos(a+.2)*o*.96,.11,['#b3262b','#d9a63a','#b3262b','#dfe3e6'][(i/3+k)%4|0],'paint',7)}}
 for(let i=0;i<8;i++){const a=i*PI/4;b.at(0,H+.35,0,a%PI,()=>b.at(0,0,0,0,()=>b.spire(0,.05,0,.1,.55,'#ffd98a','light',4),1,0,i*PI/4))}}

const SIGNS=['Glühwein','Raclette','Heissi Marroni','Magenbrot','Kerzen','Fondue','Lebkuchen','Holzspielzeug','Wollmützen','Gebrannte Mandeln','Punsch','Tirggel','Christbaumschmuck','Chnoblibrot','Honig','Filzfinken'];
function signs(kit,list){const T=kit.THREE,c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');SIGNS.forEach((s,i)=>{g.fillStyle=['#3a2417','#5c1a1c','#20392a','#2b2430'][i%4];g.fillRect(0,i*64,512,64);g.strokeStyle='#d9b16a';g.lineWidth=2;g.strokeRect(5,i*64+5,502,54);g.fillStyle='#ffe3ac';g.font='600 38px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,i*64+34,480)});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const P=[],U=[],O=new T.Object3D(),v=new T.Vector3();for(const[x,y,z,ry,i]of list){O.position.set(x,y,z);O.rotation.y=ry;O.updateMatrix();const k=i%16,a=1-(k+1)/16+.001,e=1-k/16-.001;for(const[u,w]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){v.set((u-.5)*2.5,2.27+w*.31,1.21).applyMatrix4(O.matrix);P.push(v.x,v.y,v.z);U.push(u,w?e:a)}}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.computeVertexNormals();return new T.Mesh(G,new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.25,roughness:.7}))}

/** a sheet lying on the ground: rings from the middle out to points p */
function sheet(kit,O,Y,lift,mat,n=5){const T=kit.THREE,P=[],C=[],I=[];for(const o of[O].flat()){const m=o.p.length,B=P.length/3;for(let k=0;k<=n;k++)o.p.forEach(q=>{const x=o.cx+(q[0]-o.cx)*k/n,z=o.cz+(q[1]-o.cz)*k/n;P.push(x,Y(x,z)+lift,z);C.push(1,1,1)});for(let k=0;k<n;k++)for(let i=0;i<m;i++){const a=B+k*m+i,b=B+k*m+(i+1)%m;I.push(a,a+m,b,b,a+m,b+m)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const M=new T.Mesh(g,mat);M.receiveShadow=true;return M}
const disc=(x,z,r)=>({cx:x,cz:z,p:Array.from({length:40},(_,i)=>[x+sin(i/20*PI)*r,z+cos(i/20*PI)*r])});
let MATS;const mats=kit=>MATS??=(()=>{const T=kit.THREE,lit=(roughness,color,e=.42)=>kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness}),{color,emit:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*${e}*(.6+.4*wn.y+.35*n3(wp*.8));`}),S=o=>new T.MeshStandardMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...o});return{
 gravel:kit.patch(S({color:'#a59a83',roughness:1}),{color:'{float f=clamp(1.3-length(fwidth(wp.xz))*20.,0.,1.);diffuseColor.rgb*=.82+.22*n3(wp*.7)+f*(.5*n3(wp*42.)-.25)+.1*n3(wp*6.);float lf=smoothstep(.74,.8,n3(vec3(wp.xz*5.,3.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.1,.05),lf*.5*f);}'}),
 wet:kit.patch(S({color:'#12181a',roughness:.08,transparent:true,opacity:.62,depthWrite:false}),{color:'{float d=length(wp.xz-vec2(635.2,748.2));diffuseColor.a*=smoothstep(4.6,3.,d+1.4*n3(vec3(wp.xz*1.6,1.)));}'}),
 pool:new T.MeshBasicMaterial({color:'#ff9a3c',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3}),
 water:kit.patch(new T.MeshStandardMaterial({color:'#e9f4f7',roughness:.15,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide}),{vhead:'varying float vH;\n',head:'varying float vH;',vert:'vH=position.y;transformed.xz*=1.+.5*sin(uTime*7.+position.y*9.+position.x*40.)*position.y;',color:'diffuseColor.a*=(1.-.55*vH)*smoothstep(1.,.8,vH+.5*n3(vec3(wp.xz*30.,uTime*4.))-.12)*(.3+1.*smoothstep(.3,.65,n3(vec3(wp.x*34.,wp.y*6.-uTime*9.,wp.z*34.))));',emit:'totalEmissiveRadiance+=vec3(.55,.72,.85)*(.12+.5*uNight);'}),
 // market wood and wares, lit warmly by all the bulbs after dark
 mfir:lit(.95,'diffuseColor.rgb*=.7+.5*n3(wp*5.);',.2),mwood:lit(.8,'diffuseColor.rgb*=.82+.3*n3(wp*vec3(9.,1.2,9.));'),mmatte:lit(.88,'diffuseColor.rgb*=.93+.1*n3(wp*2.3);'),
 drop:kit.patch(new T.MeshStandardMaterial({color:'#f3fafc',roughness:.1}),{emit:'totalEmissiveRadiance+=vec3(.5,.65,.75)*(.15+.4*uNight);'})}})();

/** builds the square bit by bit, so that no frame has to wait for all of it */
function* fill(ctx,kit,root){const T=kit.THREE,M=mats(kit),winter=ctx.time.season==='winter',w=ctx.world,by=root.position.y,Y=(x,z)=>w.terrain(CX+x,CZ+z)-by,b=new kit.Builder(),r=kit.rng('sechselaeuten'),S={blocks:[],chairs:[],jets:[]};
 const at=(x,z,ry,f,s)=>b.at(x,Y(x,z),z,ry,f,s),bulb=(x,y,z,q)=>b.geo(new T.OctahedronGeometry(q,0),'#ffd38a','light',new T.Matrix4().makeTranslation(x,y,z));
 // tree islands: gravel, a flat steel edge, timber benches looking out over the square
 const isles=[];for(const P of ISLES){yield;const o=outline(P,1.4);isles.push(o);b.tube([...o.p,o.p[0]].map(([x,z])=>[x,Y(x,z)+.012,z]),.035,'#4c5151','metal',4);
  for(const k of[6,20,34]){const p=o.p[k],q=o.p[k+1],m=[(p[0]*.9+o.cx*.1),(p[1]*.9+o.cz*.1)];at(m[0],m[1],atan2(p[0]-o.cx,p[1]-o.cz),()=>{for(let i=0;i<4;i++)b.box(0,.42,-.21+i*.14,2.2,.05,.115,'#a07a52','wood');for(const s of[-1,1])b.box(s*.85,0,0,.07,.42,.46,'#4c5151','metal')});}}
 yield;root.add(sheet(kit,isles,Y,.03,M.gravel));yield;
 // the water play: a 6 m circle of nozzles flush with the stone
 {const N=[[0,0]];for(let i=0;i<6;i++)N.push([sin(i*PI/3)*1.25,cos(i*PI/3)*1.25]);for(let i=0;i<12;i++)N.push([sin(i*PI/6)*2.5,cos(i*PI/6)*2.5]);for(const[x,z]of N){const X=JET[0]+x,Z=JET[1]+z;b.cyl(X,Y(X,Z)-.03,Z,.13,.13,.045,'#6d7575','metal',14).cyl(X,Y(X,Z)-.02,Z,.04,.04,.042,'#15191a','matte',8);S.jets.push([X,Y(X,Z),Z,hypot(x,z)])}
  const c=[];for(let i=0;i<=40;i++){const X=JET[0]+sin(i/20*PI)*3,Z=JET[1]+cos(i/20*PI)*3;c.push([X,Y(X,Z)-.004,Z])}b.tube(c,.022,'#4c5151','metal',4);
  if(!winter){root.add(sheet(kit,disc(...JET,4.6),Y,.02,M.wet));const g=new T.CylinderGeometry(.075,.022,1,9,8,true).translate(0,.5,0);S.water=new T.InstancedMesh(g,M.water,N.length);S.water.frustumCulled=false;S.drops=new T.InstancedMesh(new T.OctahedronGeometry(.017,0),M.drop,N.length*26);S.drops.frustumCulled=false;root.add(S.water,S.drops);
   for(const[x,z,ry]of[[-1.75,-.4,1.3],[1.9,1.1,-2],[.5,-1.9,.3]])at(JET[0]+x,JET[1]+z,ry,()=>person(b,0,0,0,0,r,{up:x<1,s:.68}))}}
 // the pyre and its board
 yield;at(...PYRE,FACE,()=>{pyre(b,kit);b.at(3.1,0,5.2,.12,()=>{for(const s of[-1,1])b.box(s*.62,-.2,0,.06,1.35,.06,'#4c5151','metal');b.at(0,1.12,.05,0,()=>{b.box(0,0,-.03,1.4,.86,.04,'#1d3f73','paint').text('Der Böögg',0,.7,.0,{size:.13,color:'#fff'}).text('Am Sechseläuten, abends um sechs, wird er verbrannt.\nJe schneller sein Kopf explodiert,\ndesto schöner wird der Sommer. Sagt man.',0,.43,0,{size:.05,color:'#e9eef6',weight:500}).text('Kürzeste Zeit: 5 min 07 s (1974)\nLängste Zeit: 57 min (2023)',0,.15,0,{size:.045,color:'#ffd98a',weight:500})},1,-.3)})});
 S.blocks.push([...PYRE,4.3]);yield;
 const chair=(x,z,ry)=>S.chairs.push([x,z,ry]),who=(x,z,ry)=>{chair(x,z,ry);at(x,z,ry,()=>person(b,0,0,0,0,r,{sit:1,winter}))};
 // café tables beside the pavilion; the parasols are folded in winter
 const ex=[.31,.95],nx=[.95,-.31];for(let i=0;i<4;i++)for(let j=0;j<2;j++){yield;const u=(i-1.5)*3.3,v=3+j*3.3,x=15+ex[0]*u+nx[0]*v,z=35+ex[1]*u+nx[1]*v;at(x,z,r(),()=>{b.cyl(0,.71,0,.37,.37,.025,'#d8d6cf','paint',18).cyl(0,0,0,.025,.025,.71,'#4c5151','metal',6).cyl(0,0,0,.24,.2,.03,'#4c5151','metal',12);if(!winter)b.cyl(.1,.735,.08,.03,.035,.1,'#c98f3a','pane',7).cyl(-.12,.735,-.05,.05,.05,.02,'#f4f3ee','paint',9);
   if((i+j)%2===0){b.cyl(0,0,.75,.3,.28,.09,'#5b6161','stone',14).cyl(0,.05,.75,.024,.024,2.5,'#c9ccc8','metal',7);b.at(0,0,.75,0,()=>winter?b.lathe(0,1.2,0,[[.02,0],[.13,.1],[.1,.9],[.03,1.35]],'#ece7d9','matte',8):b.geo(new T.CylinderGeometry(.04,1.65,.52,8,1,true),'#efe9da','leaf',new T.Matrix4().makeTranslation(0,2.4,0)))}});
   for(let k=0;k<3;k++){const a=k*2.1+i+j*.7,X=x+sin(a)*.78,Z=z+cos(a)*.78,f=a+PI+(r()-.5)*.4;(winter?r()<.12:r()<.42)?who(X,Z,f):chair(X,Z,f)}}
 b.at(15.25,Y(15,35)+3.35,35,atan2(nx[0],nx[1]),()=>b.text('Kafi Quarzit',0,0,.12,{size:.42,color:'#fff4dc',weight:600,glow:.7}));
 // the loose chairs: small groups, half turned to each other, some alone facing the sun
 const inMarket=(x,z)=>winter&&hypot(x-TREE[0],z-TREE[1])<29,free=(x,z)=>inside(OPEN,x,z)&&!inMarket(x,z)&&hypot(x-PYRE[0],z-PYRE[1])>7&&hypot(x-11,z-36)>15&&hypot(x+4,z-24)>10&&hypot(x-JET[0],z-JET[1])>5.5;
 for(let g=0,t=0;g<(winter?12:44)&&t<900;t++){if(t%4===3)yield;const x=-25+r()*92,z=-50+r()*112;if(!free(x,z)||S.chairs.some(c=>hypot(c[0]-x,c[1]-z)<3.6))continue;g++;const n=1+(r()*r()*5|0)+(r()<.55?1:0),sun=r()<.4,a0=r()*2*PI;for(let i=0;i<n;i++){let X,Z,f;if(sun){X=x+(i-(n-1)/2)*.8+r()*.2;Z=z+r()*.3;f=-.9+(r()-.5)*.6}else{const a=a0+i/max(n,2.6)*2*PI,q=.75+n*.09;X=x+sin(a)*q;Z=z+cos(a)*q;f=a+PI+(r()-.5)*.8}!winter&&r()<.2?who(X,Z,f):chair(X,Z,f)}}
 if(winter){at(...TREE,0,()=>fir(b,r,15,bulb));S.blocks.push([...TREE,3.4]);const L=[],trees=ISLES.flat();let i=0;
  for(const[q,n,out]of[[9.6,13,0],[14.6,21,1],[22.5,33,0]])for(let k=0;k<n;k++){yield;const a=(k+.5)/n*2*PI,x=TREE[0]+sin(a)*q,z=TREE[1]+cos(a)*q;if(pathD(x,z)<4.2||k%7===3&&q>10||trees.some(t=>hypot(t[0]-x,t[1]-z)<2.6)||(q<12&&k%4===1))continue;const ry=a+(out?0:PI);at(x,z,ry,()=>hut(b,r,i,bulb));L.push([x,Y(x,z),z,ry,i*7+(i>>3)]);S.blocks.push([x,z,1.75]);
    if(i%2===0)for(let m=0;m<(i%6?1:2);m++){const o=2.1+m*.7,X=x+sin(ry)*o+cos(ry)*(m-.4),Z=z+cos(ry)*o-sin(ry)*(m-.4);at(X,Z,ry+(m?r()*6:PI+(r()-.5)),()=>person(b,0,0,0,0,r,{winter:1,mug:r()<.7}))}
    if(q<12||(q>20&&i%3===0)){const A=[TREE[0],Y(...TREE)+(q<12?11:8.5),TREE[1]],B=[x,Y(x,z)+3.25,z],p=[],N=q<12?8:14,s0=q<12?.09:.12;for(let j=0;j<=N;j++){const u=s0+(1-s0)*j/N,s=q<12?.7:1.4;p.push([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u-4*s*u*(1-u),A[2]+(B[2]-A[2])*u]);bulb(...p[j],.07)}b.tube(p,.009,'#222','matte',3)}i++}
  yield;root.add(signs(kit,L));yield;for(const[x,z]of[[22.5,-9.2],[31,-18.8],[31.4,-9.6]]){at(x,z,0,()=>{b.cyl(0,0,0,.05,.05,1.05,'#4c5151','metal',7).cyl(0,1.05,0,.4,.4,.04,'#b48a5d','wood',16).cyl(.12,1.09,.1,.04,.045,.1,'#a3262a','paint',7).cyl(-.1,1.09,0,.03,.03,.12,'#ffd38a','light',6)});for(let k=0;k<2;k++){const a=k*2.4+x;at(x+sin(a)*.7,z+cos(a)*.7,a+PI,()=>person(b,0,0,0,0,r,{winter:1,mug:1}))}}
  const o=disc(...TREE,27),P=sheet(kit,o,Y,.05,M.pool,6),c=P.geometry.attributes.color;for(let k=0;k<=6;k++)for(let j=0;j<40;j++){const v=(1-k/6)**1.3;c.setXYZ(k*40+j,v,v,v)}M.pool.vertexColors=true;P.receiveShadow=false;S.pool=P;root.add(P)}
 yield;const G=b.build();yield;Object.keys(b.p).forEach((k,i)=>{if(M[k])G.children[i].material=M[k]});root.add(G);
 S.seats=new T.InstancedMesh(S.geo=chairGeo(kit),kit.MAT.metal,S.chairs.length);S.seats.castShadow=S.seats.receiveShadow=true;S.seats.frustumCulled=false;const O=S.O=new T.Object3D();S.Y=Y;S.put=i=>{const[x,z,f]=S.chairs[i];O.position.set(x,Y(x,z),z);O.rotation.set(0,f,0);O.scale.setScalar(1);O.updateMatrix();S.seats.setMatrixAt(i,O.matrix);S.seats.instanceMatrix.needsUpdate=true};S.chairs.forEach((_,i)=>S.put(i));root.add(S.seats);S.kit=kit;return S}
const sig=(ctx,o)=>[[0,0],PYRE,TREE,JET,[-28,-48],[52,-23],[-4,24],[18,34]].map(p=>ctx.world.terrain(CX+p[0],CZ+p[1]).toFixed(2)).join()+ctx.time.season+o.position.y.toFixed(2);
function lay(o,n,S){for(const c of[...o.children]){o.remove(c);c.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material?.map){m.material.map.dispose();m.material.dispose()}m.isInstancedMesh&&m.dispose()})}o.add(...n.children);o.userData.S=S;o.updateMatrixWorld(true)}

export default{id:'sechselaeutenplatz',name:'Sechseläutenplatz',x:CX,z:CZ,radius:900,clear:[{x:CX+JET[0],z:CZ+JET[1],r:2.5}],
 build(ctx,kit){const o=new kit.THREE.Group();o.userData.kit=kit;return o},
 update(dt,ctx,o){const u=o.userData;u.t=(u.t??9)+dt;if(u.t>1){u.t=0;const s=sig(ctx,o);if(s!==u.sig){u.sig=s;u.n=new u.kit.THREE.Group();u.n.position.copy(o.position);u.job=fill(ctx,u.kit,u.n)}}
  if(u.job){const t0=performance.now();let q;do q=u.job.next();while(!q.done&&performance.now()-t0<4);if(q.done){u.job=null;lay(o,u.n,q.value)}}
 const S=u.S;if(!S)return;const U=u.kit.U,t=U.time.value,p=ctx.player?.pos;
  if(S.pool){MATS.pool.opacity=U.night.value*.34;S.pool.visible=U.night.value>.02}
  if(p){const x=p.x-CX,z=p.z-CZ;if(hypot(x-20,z)<75){for(const[a,b,r]of S.blocks){const d=hypot(x-a,z-b),R=r+.35;if(d<R&&d>.01){p.x+=(x-a)/d*(R-d);p.z+=(z-b)/d*(R-d)}}
    // a chair in the way slides aside
    for(let i=0;i<S.chairs.length;i++){const c=S.chairs[i],a=c[0]-x,b=c[1]-z,d=hypot(a,b);if(d<.62&&d>.01){c[0]+=a/d*(.62-d);c[1]+=b/d*(.62-d);c[2]+=(.62-d)*(i%2?2:-2);S.put(i)}}}}
  if(S.water&&hypot(ctx.camera.position.x-CX,ctx.camera.position.z-CZ)<350){const O=S.O;S.jets.forEach(([x,y,z,q],i)=>{const h=.35+max(0,sin(t*.55-q*1.1))*1.5+(q<.1?1.1:.35)*(.5+.5*sin(t*.23+1));O.rotation.set(0,i,0);O.position.set(x,y,z);O.scale.set(1,h*(1+.03*sin(t*13+i)),1);O.updateMatrix();S.water.setMatrixAt(i,O.matrix);
    for(let k=0;k<26;k++){const s=(t*.9/Math.sqrt(h)+k*.618+i*.37)%1,a=k*2.4+i,sp=.12+.3*((k*.37)%1);O.position.set(x+sin(a)*sp*s,y+h*max(0,1-s*s*1.02)*(.82+.3*((k*.71)%1)),z+cos(a)*sp*s);O.scale.setScalar(.7+(k%3)*.35);O.updateMatrix();S.drops.setMatrixAt(i*26+k,O.matrix)}});S.water.instanceMatrix.needsUpdate=S.drops.instanceMatrix.needsUpdate=true}}};
